// Omslagpunt-proef (stappenplan taak 1, 2026-11-17): hoe groot moet een extra nadeel voor woningzoekenden zijn
// voordat het gekozen pakket verandert? Het dossier blijft gelijk. Elke maatregel met een negatief bijeffect op
// gelijke kansen (D4, toegang tot wonen) krijgt er een extra nadeel van P punten bij, met dezelfde onzekerheid als een
// bijeffect. Tien punten is één groot effect op één doel (H11.56). Schrijft niets weg in het dossier of de publicatie.
// Gebruik: npx tsx scripts/omslagpunt.ts <thema> <subthema> <P> [iteraties]

import fs from "node:fs";
import path from "node:path";
import { berekenSubthema, Dossier, Kader } from "../lib/rekenmodel";

const [thema, subthema, pArg, itArg] = process.argv.slice(2);
const P = Number(pArg);
if (!thema || !subthema || !Number.isFinite(P) || P < 0) {
  console.error("Gebruik: npx tsx scripts/omslagpunt.ts <thema> <subthema> <P> [iteraties]");
  process.exit(1);
}
const map = path.join(process.cwd(), "onderzoek", thema);
const kader = JSON.parse(fs.readFileSync(path.join(map, "kader.json"), "utf8")) as Kader;
const dossier = JSON.parse(fs.readFileSync(path.join(map, subthema, "dossier.json"), "utf8")) as Dossier;

// Maatregelen met een negatief D4-bijeffect in de mediaan over de normale runs (zoals het rekenmodel het telt).
const normaal = dossier.scoringen.filter((r) => r.run.soort === "normaal");
const mediaan = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};
const geraakt = dossier.maatregelen
  .map((m) => m.id)
  .filter((id) => {
    const scores = normaal.map((r) => r.maatregelen.find((m) => m.id === id)?.neveneffecten?.find((n) => n.uitkomstdoel === "D4")?.score ?? 0);
    return mediaan(scores) < 0;
  });

// Het extra nadeel als bijeffecten op aparte proefdoelen: score -2 is 10 punten, een rest lineair (bijeffectPunten).
const proefNeven: { uitkomstdoel: string; score: number }[] = [];
for (let rest = P, j = 0; rest > 1e-9; j++, rest -= 10) {
  const punten = Math.min(10, rest);
  proefNeven.push({ uitkomstdoel: `PROEF-WZ-${j}`, score: punten <= 2 ? -punten / 2 : -(1 + (punten - 2) / 8) });
}
for (const r of dossier.scoringen)
  for (const m of r.maatregelen) if (geraakt.includes(m.id)) m.neveneffecten = [...(m.neveneffecten ?? []), ...proefNeven];

const r = berekenSubthema(kader, dossier, itArg ? { iteraties: Number(itArg) } : {});
const uit = {
  thema,
  subthema,
  extraNadeelPunten: P,
  geraakt,
  achterstand: r.achterstand,
  duiding: r.duiding,
  pakket: [...r.voorstel.maatregelIds].sort(),
  toegevoegd: r.voorstel.toegevoegd,
  geschrapt: r.voorstel.geschrapt,
};
console.log(JSON.stringify(uit));
