// Rekent een thema door: leest kader.json en elk <subthema>/dossier.json en schrijft <subthema>/resultaat.json.
// Gebruik: npm run reken -- <thema> [<subthema>] [--concept]   (--concept rekent ook niet-goedgekeurde bestanden, alleen voor de pilot)

import fs from "node:fs";
import path from "node:path";
import { berekenSubthema, Dossier, Kader, marges, uitsplitsing, varianten } from "../lib/rekenmodel";

const [thema, ...vlaggen] = process.argv.slice(2);
if (!thema) {
  console.error("Gebruik: npm run reken -- <thema> [--concept]");
  process.exit(1);
}
const concept = vlaggen.includes("--concept");
// Versie van de rekenregels (kop van docs/methodiek.md) en van het dossier; een mengvorm wordt niet gepubliceerd (v1.12).
const methodiek = /\(v([\d.]+)\)/.exec(fs.readFileSync(path.join(process.cwd(), "docs", "methodiek.md"), "utf8").split("\n")[0])![1];
const versieGetal = (v: string) => v.split(".").map(Number).reduce((a, x, i) => a + x / 1000 ** i, 0);
const alleen = vlaggen.find((v) => !v.startsWith("--"));
const map = path.join(process.cwd(), "onderzoek", thema);
const kader = JSON.parse(fs.readFileSync(path.join(map, "kader.json"), "utf8")) as Kader;
if (kader.status !== "goedgekeurd" && !concept) {
  console.error(`Kader ${thema} is niet goedgekeurd (status ${kader.status}).`);
  process.exit(1);
}

for (const st of kader.subthemas) {
  if (alleen && st.id !== alleen) continue;
  const dossierPad = path.join(map, st.id, "dossier.json");
  if (!fs.existsSync(dossierPad)) continue;
  const dossier = JSON.parse(fs.readFileSync(dossierPad, "utf8")) as Dossier;
  if (dossier.status !== "goedgekeurd" && !concept) {
    console.log(`${st.id}: overgeslagen (status ${dossier.status})`);
    continue;
  }
  const r = berekenSubthema(kader, dossier);
  const u = uitsplitsing(kader, dossier, r.voorstel.maatregelIds);
  // v1.16: vaste varianten en marge per wijziging, zodat publieksteksten die uit datavelden kunnen halen.
  const v = varianten(kader, dossier, r.voorstel.maatregelIds);
  const mg = marges(kader, dossier, r.voorstel);
  const dossierMethodiek = dossier.methodiekVersie ?? "1.11";
  const mengvorm = versieGetal(methodiek) >= versieGetal("1.12") && versieGetal(dossierMethodiek) < versieGetal("1.12");
  if (mengvorm) console.log(`${st.id}: dossier onder methodiek ${dossierMethodiek}, gerekend met ${methodiek}: mengvorm, niet publiceerbaar`);
  const uit = { ...r, uitsplitsing: u, varianten: v, marges: mg, berekend: new Date().toISOString(), kaderVersie: kader.versie, methodiek, dossierMethodiek, mengvorm, concept: kader.status !== "goedgekeurd" || dossier.status !== "goedgekeurd" };
  fs.writeFileSync(path.join(map, st.id, "resultaat.json"), JSON.stringify(uit, null, 2) + "\n");
  const f = (v: { p10: number; p50: number; p90: number }) => `${v.p50.toFixed(0)} (${v.p10.toFixed(0)}-${v.p90.toFixed(0)})`;
  console.log(
    `${st.id}: beleidsscore ${f(r.beleidsscore)} | Europa nu ${r.nu?.toFixed(0) ?? "?"} | huidig beleid ${f(r.huidigBeleid)} | AI-voorstel ${f(r.aiVoorstel)} | ` +
      `verschil ${r.verschilAantoonbaar ? "aantoonbaar" : "niet aantoonbaar"} | robuust ${r.robuust} | ` +
      `toegevoegd [${r.voorstel.toegevoegd.join(", ")}] geschrapt [${r.voorstel.geschrapt.join(", ")}]`
  );
}
