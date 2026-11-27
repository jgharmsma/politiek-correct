// Consistentiecontrole op de gepubliceerde themadata, draait vóór elke build (npm run build -> prebuild).
// Faalt (exitcode 1) bij een FOUT; een WAARSCHUWING laat de build door maar staat in de uitvoer.
//
// Controles:
//  1. Label (duiding) klopt met de vaste grenzen op de voorzichtige schatting (methodiek 4.3), berekend in code.
//  2. De verdeling vooruit/achteruit/neutraal telt op tot 100% en het effect per groep ligt tussen -2 en +2.
//  3. Een label-woord in de publiekstekst ("duidelijk beter beleid" enz.) hoort bij het eigen label of de begrensde variant.
//  4. Tellingen in de publiekstekst ("N van de M wijzigingen") kloppen met het aantal wijzigingen.
//  5. Percentages die in één zin samen een verdeling vormen, tellen niet op tot boven de 100.
//  6. Hetzelfde getal met dezelfde eenheid en hetzelfde onderwerp staat niet met verschillende waarden in één tekst.
//  7. Methodiekversie: lib/site.ts gelijk aan de laatste versie in docs/methodiek.md; elke analyse noemt een bestaande versie.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { duidingVan } from "../lib/rekenmodel/subthema";
import { METHODIEK_VERSIE } from "../lib/site";

type Band = { p10: number; p50: number; p90: number };
type Pub = {
  subthema: string;
  methodiek: string;
  maat: string;
  duiding?: string | null;
  controle: { voorzichtig: number } | null;
  achterstand: Band;
  varianten?: { begrensd: { duiding: string } } | null;
  breedte: { positief: number; negatief: number; neutraal: number; perGroep?: { groep: string; netto: number }[] };
  wijzigingen: unknown[];
  publiek: Record<string, unknown> | null;
};

const fouten: string[] = [];
const waarschuwingen: string[] = [];
const map = path.join(process.cwd(), "lib/data/publicatie");

const LABELZIN: Record<string, RegExp> = {
  veel: /\bveel beter beleid\b/i,
  duidelijk: /\bduidelijk beter beleid\b/i,
  beperkt: /\bbeperkt beter beleid\b/i,
  klein: /\bklein verschil met het beste\b/i,
  geen: /\bgeen aantoonbaar beter beleid\b/i,
};

const methodiekMd = readFileSync(path.join(process.cwd(), "docs/methodiek.md"), "utf8");
const versies = [...methodiekMd.matchAll(/^\| (\d+\.\d+(?:\.\d+)?) \| \d{4}-\d{2}-\d{2} \|/gm)].map((m) => m[1]);
const laatste = versies[versies.length - 1];
if (laatste !== METHODIEK_VERSIE) fouten.push(`lib/site.ts METHODIEK_VERSIE ${METHODIEK_VERSIE}, docs/methodiek.md laatste versie ${laatste}`);

function teksten(x: unknown): string[] {
  if (typeof x === "string") return [x];
  if (Array.isArray(x)) return x.flatMap(teksten);
  if (x && typeof x === "object") return Object.values(x).flatMap(teksten);
  return [];
}

for (const f of readdirSync(map).filter((x) => x.endsWith(".json"))) {
  const s = JSON.parse(readFileSync(path.join(map, f), "utf8")) as Pub;
  const naam = f.replace(/\.json$/, "");
  if (!s.publiek) continue;

  // 1. Label op de voorzichtige schatting
  if (s.maat === "som") {
    const verwacht = duidingVan(s.controle?.voorzichtig ?? null);
    if (s.duiding !== verwacht) fouten.push(`${naam}: label ${s.duiding}, maar de voorzichtige schatting ${s.controle?.voorzichtig?.toFixed(1)} geeft ${verwacht}`);
  }

  // 2. Verdeling en effect per groep
  const som = s.breedte.positief + s.breedte.negatief + s.breedte.neutraal;
  if (Math.abs(som - 1) > 0.01) fouten.push(`${naam}: vooruit + achteruit + neutraal is ${(som * 100).toFixed(1)}%, niet 100%`);
  for (const g of s.breedte.perGroep ?? []) {
    if (!Number.isInteger(g.netto) || g.netto < -2 || g.netto > 2) fouten.push(`${naam}: effect voor ${g.groep} is ${g.netto}, buiten -2 tot +2`);
  }

  const alle = teksten(s.publiek);

  // 3. Label-woorden in de tekst
  const toegestaan = new Set([s.duiding ?? "", s.varianten?.begrensd.duiding ?? ""]);
  for (const t of alle) {
    for (const [d, re] of Object.entries(LABELZIN)) {
      if (re.test(t) && !toegestaan.has(d)) fouten.push(`${naam}: tekst noemt "${t.match(re)![0]}", maar het label is ${s.duiding}: "${t.slice(0, 90)}..."`);
    }
  }

  // 4. Tellingen van wijzigingen
  for (const t of alle) {
    for (const m of t.matchAll(/\b(\d+) van de (\d+) wijzigingen\b/g)) {
      if (Number(m[2]) !== s.wijzigingen.length) fouten.push(`${naam}: tekst zegt "${m[0]}", maar er zijn ${s.wijzigingen.length} wijzigingen`);
      if (Number(m[1]) > Number(m[2])) fouten.push(`${naam}: "${m[0]}" telt meer dan het totaal`);
    }
  }

  // 5. Percentages in één zin
  for (const t of alle) {
    for (const zin of t.split(/(?<=[.!?])\s+/)) {
      const pct = [...zin.matchAll(/(\d+(?:,\d+)?)\s?(?:%|procent)(?! ?punt)/g)].map((m) => Number(m[1].replace(",", ".")));
      if (pct.length >= 3 && /\b(en|of)\b/.test(zin) && /verdeel|van de|deel|groep|vooruit|achteruit/i.test(zin)) {
        const tot = pct.reduce((a, b) => a + b, 0);
        if (tot > 100.5) waarschuwingen.push(`${naam}: percentages in één zin tellen op tot ${tot.toFixed(1)}%: "${zin.slice(0, 100)}..."`);
      }
    }
  }

  // 6. Zelfde onderwerp, verschillend getal (bijv. "zocht gemiddeld 28 maanden" en elders "29 maanden" bij hetzelfde werkwoord)
  const gezien = new Map<string, string>();
  for (const t of alle) {
    for (const m of t.matchAll(/\b(\w+(?: \w+)?) (\d+(?:,\d+)?) (maanden|jaar|weken|dagen)\b/g)) {
      const sleutel = `${m[1].toLowerCase()} ${m[3]}`;
      const vorig = gezien.get(sleutel);
      if (vorig && vorig !== m[2] && /gemiddeld|zocht|wacht/.test(m[1])) fouten.push(`${naam}: "${m[1]} ${vorig} ${m[3]}" en "${m[1]} ${m[2]} ${m[3]}"`);
      gezien.set(sleutel, m[2]);
    }
    if (/\(een kop noemt \d+\)/.test(t)) fouten.push(`${naam}: tegenstrijdig getal in de tekst: "${t.match(/.{40}\(een kop noemt \d+\)/)![0]}"`);
  }

  // 7. Methodiekversie van de analyse bestaat
  if (!versies.includes(s.methodiek)) fouten.push(`${naam}: methodiek ${s.methodiek} staat niet in de versietabel van docs/methodiek.md`);
}

for (const w of waarschuwingen) console.log("WAARSCHUWING", w);
for (const f of fouten) console.log("FOUT", f);
console.log(`consistentie: ${readdirSync(map).filter((x) => x.endsWith(".json")).length} analyses, ${fouten.length} fouten, ${waarschuwingen.length} waarschuwingen`);
process.exit(fouten.length ? 1 : 0);
