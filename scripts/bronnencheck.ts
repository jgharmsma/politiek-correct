// Bronscript (methodiek H7, bronarchitectuur 4): haalt elke bron op en controleert of elk citaat er letterlijk in staat.
// Gebruik: npm run bronnencheck -- <thema> [bestand.json ...]
// Zonder bestanden: alle JSON-bestanden van het thema. Schrijft een rapport naar stdout en exit 1 bij fouten.

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";

type BronRef = { id: string; citaat?: string; vindplaats?: string };
type Bron = { id: string; url: string; titel?: string };
type Uitkomst = "ok" | "niet-eenduidig" | "citaat-niet-gevonden" | "geen-citaat" | "onbekende-id" | "url-fout" | "niet-leesbaar";

const [thema, ...bestanden] = process.argv.slice(2);
if (!thema) {
  console.error("Gebruik: npm run bronnencheck -- <thema> [bestand.json ...]");
  process.exit(1);
}
const map = path.join(process.cwd(), "onderzoek", thema);
// Bronregister: bronnen.json van het thema plus eventuele bronnen-*.json in submappen (bijv. van een inventaris).
function bronBestanden(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    // Archiefmappen van eerdere rondes (ronde-1/ enz.) horen niet bij het actuele register.
    if (e.isDirectory()) return /^ronde-\d+$/.test(e.name) ? [] : bronBestanden(p);
    return e.name === "bronnen.json" || /^bronnen-.+\.json$/.test(e.name) ? [p] : [];
  });
}
// Scoringsbronnen (SCR-<run>-nnn) zijn per subthema genummerd; een verwijzing zoekt eerst in de eigen map.
const bronnen = new Map<string, Bron>();
const perMap = new Map<string, Map<string, Bron>>();
for (const f of bronBestanden(map))
  for (const b of JSON.parse(fs.readFileSync(f, "utf8")).bronnen as Bron[]) {
    const lokaal = perMap.get(path.dirname(f)) ?? perMap.set(path.dirname(f), new Map()).get(path.dirname(f))!;
    if (lokaal.has(b.id) || (bronnen.has(b.id) && !b.id.startsWith("SCR-")))
      console.error(`Waarschuwing: bron-ID ${b.id} staat in meer dan één bronnenbestand (${path.relative(map, f)}).`);
    lokaal.set(b.id, b);
    bronnen.set(b.id, b);
  }

function alleJson(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return /^ronde-\d+$/.test(e.name) ? [] : alleJson(p);
    return e.name.endsWith(".json") && !/^bronnen(-.+)?\.json$/.test(e.name) && e.name !== "resultaat.json" ? [p] : [];
  });
}

function verzamelRefs(x: unknown, pad: string, uit: { pad: string; ref: BronRef }[]) {
  if (Array.isArray(x)) x.forEach((v, i) => verzamelRefs(v, `${pad}[${i}]`, uit));
  else if (x && typeof x === "object") {
    const o = x as Record<string, unknown>;
    if (typeof o.id === "string" && /^[A-Z]{3,4}(-[A-Z0-9]+)*-(\d{3,}|[A-Z]\d{2,})$/.test(o.id) && ("citaat" in o || "vindplaats" in o)) uit.push({ pad, ref: o as BronRef });
    else for (const [k, v] of Object.entries(o)) verzamelRefs(v, pad ? `${pad}.${k}` : k, uit);
  }
}

export function normaliseer(s: string): string {
  return s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[‘’‚‛′]/g, "'")
    .replace(/[“”„‟″]/g, '"')
    .replace(/[‐-―−]/g, "-")
    .replace(/­/g, "")
    .replace(/-\s*\n\s*/g, "")
    .replace(/&nbsp;| /g, " ")
    .replace(/\s+/g, " ")
    // Een spatie vóór leestekens (HTML-weergave als "drempel , die") telt niet.
    .replace(/ ([,.;:!?)])/g, "$1")
    .toLowerCase()
    .trim()
    // Een citaat dat op een afbreekstreepje eindigt ("CO2-"), staat in een pdf vaak op een regelovergang die hierboven
    // wordt samengevoegd; zonder dat streepje is het citaat nog steeds letterlijk.
    .replace(/-$/, "");
}

function htmlNaarTekst(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&euro;/g, "\u20ac")
    .replace(/&([a-z])(acute|grave|uml|circ);/gi, (_, l) => l);
}

const cache = new Map<string, { tekst?: string; fout?: string }>();

async function haalTekst(url: string): Promise<{ tekst?: string; fout?: string }> {
  if (cache.has(url)) return cache.get(url)!;
  let uit: { tekst?: string; fout?: string };
  if (!/^https?:\/\//i.test(url)) {
    uit = { fout: "alleen http(s)-URL's toegestaan" };
    cache.set(url, uit);
    return uit;
  }
  try {
    const res = await fetch(url, { redirect: "follow", headers: { "user-agent": "PolitiekCorrect-bronnencheck/1.0" }, signal: AbortSignal.timeout(30000) });
    if (!res.ok) uit = { fout: `HTTP ${res.status}` };
    else {
      const type = res.headers.get("content-type") ?? "";
      const buf = Buffer.from(await res.arrayBuffer());
      if (type.includes("pdf") || url.toLowerCase().endsWith(".pdf")) {
        const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "pc-bron-")), "bron.pdf");
        fs.writeFileSync(tmp, buf);
        // Beide leeswijzen: -layout houdt tabelrijen bij elkaar, de gewone lezing houdt tekstvakken en kolommen heel.
        const lees = (args: string[]) =>
          execFileSync("pdftotext", [...args, tmp, "-"], { maxBuffer: 200 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] }).toString("utf8");
        uit = { tekst: lees(["-layout"]) + "\n\n" + lees([]) };
        fs.rmSync(path.dirname(tmp), { recursive: true, force: true });
      } else if (type.includes("json") || type.includes("csv") || type.includes("text/plain")) uit = { tekst: buf.toString("utf8") };
      else uit = { tekst: htmlNaarTekst(buf.toString("utf8")) };
    }
  } catch (e) {
    uit = { fout: (e as Error).message };
  }
  cache.set(url, uit);
  return uit;
}

async function main() {
  const doelen = bestanden.length ? bestanden.map((b) => path.resolve(b)) : alleJson(map);
  const regels: { bestand: string; pad: string; id: string; uitkomst: Uitkomst; detail: string }[] = [];
  for (const bestand of doelen) {
    const refs: { pad: string; ref: BronRef }[] = [];
    verzamelRefs(JSON.parse(fs.readFileSync(bestand, "utf8")), "", refs);
    for (const { pad, ref } of refs) {
      const rel = path.relative(map, bestand);
      const bron = perMap.get(path.dirname(bestand))?.get(ref.id) ?? bronnen.get(ref.id);
      if (!bron) {
        regels.push({ bestand: rel, pad, id: ref.id, uitkomst: "onbekende-id", detail: "niet in bronnen.json" });
        continue;
      }
      if (!ref.citaat?.trim()) {
        regels.push({ bestand: rel, pad, id: ref.id, uitkomst: "geen-citaat", detail: ref.vindplaats ?? "" });
        continue;
      }
      const { tekst, fout } = await haalTekst(bron.url);
      if (fout) regels.push({ bestand: rel, pad, id: ref.id, uitkomst: "url-fout", detail: `${bron.url}: ${fout}` });
      else if (!tekst || normaliseer(tekst).length < 200)
        regels.push({ bestand: rel, pad, id: ref.id, uitkomst: "niet-leesbaar", detail: `${bron.url} (te weinig tekst, mogelijk dynamische pagina)` });
      // Een koppelteken aan een regeleinde kan een afbreekstreepje zijn (samenvoegen) of een echt koppelteken
      // ("CO2-equivalenten"); probeer beide lezingen van de bron.
      // Een citaat met weglating ("[...]" of "...") telt als elk deel letterlijk in de bron staat.
      else if (
        ((a, b) => ref.citaat!.split(/\s*(?:\[\s*(?:\.\.\.|…)\s*\]|\.\.\.|…)\s*/).filter((d) => d.trim().length >= 8).every((d) => a.includes(normaliseer(d)) || b.includes(normaliseer(d))))(
          normaliseer(tekst),
          normaliseer(tekst.replace(/-\s*\n\s*/g, "-"))
        )
      ) {
        // Methodiek H11.31: een kaal getal moet eenduidig zijn in de bron.
        const kaal = normaliseer(ref.citaat);
        if (/^[-+]?[\d.,\s%]+$/.test(kaal)) {
          const esc = kaal.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          const n = (normaliseer(tekst).match(new RegExp(`(?<![\\d.,])${esc}(?![\\d])`, "g")) ?? []).length;
          if (n > 1) {
            regels.push({ bestand: rel, pad, id: ref.id, uitkomst: "niet-eenduidig", detail: `getal "${ref.citaat}" staat ${n} keer in ${bron.url}; filter de bron op land, jaar en eenheid` });
            continue;
          }
        }
        regels.push({ bestand: rel, pad, id: ref.id, uitkomst: "ok", detail: "" });
      }
      else regels.push({ bestand: rel, pad, id: ref.id, uitkomst: "citaat-niet-gevonden", detail: `"${ref.citaat.slice(0, 120)}" in ${bron.url}` });
    }
  }

  const tel = (u: Uitkomst) => regels.filter((r) => r.uitkomst === u).length;
  console.log(`# Bronnencheck ${thema} (${new Date().toISOString().slice(0, 10)})\n`);
  console.log(`Verwijzingen: ${regels.length}. ok ${tel("ok")}, citaat niet gevonden ${tel("citaat-niet-gevonden")}, niet eenduidig ${tel("niet-eenduidig")}, geen citaat ${tel("geen-citaat")}, onbekende ID ${tel("onbekende-id")}, URL-fout ${tel("url-fout")}, niet leesbaar ${tel("niet-leesbaar")}.\n`);
  console.log("Niet leesbaar betekent: het script kan de pagina niet lezen (bijv. een dataportaal dat met JavaScript laadt). De toetser controleert die handmatig.\n");
  for (const r of regels.filter((x) => x.uitkomst !== "ok")) console.log(`- [${r.uitkomst}] ${r.id} in ${r.bestand} ${r.pad}: ${r.detail}`);
  const fouten = tel("citaat-niet-gevonden") + tel("niet-eenduidig") + tel("onbekende-id") + tel("url-fout") + tel("geen-citaat");
  process.exit(fouten > 0 ? 1 : 0);
}

main();
