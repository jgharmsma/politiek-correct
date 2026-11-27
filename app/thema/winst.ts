// Wat het voorstel concreet verandert, in de eigen eenheid van elk meetpunt (v1.17.2). Gebruikt onder de meter van de
// verbeterruimte, zodat bezoekers niet alleen punten zien. Geen nieuwe berekening: alleen de waarden uit het rekenmodel.
import { standSubdoelen, type SubthemaPublicatie } from "@/lib/data/publicatie";
import { fmt } from "@/app/components/scoretaal";
import { SUBDOEL } from "./wonen/onderdelen";

const opRand = (n: number) => Math.round(n) <= 0 || Math.round(n) >= 100;

export function concreteWinst(s: SubthemaPublicatie, max = 3): string[] {
  const regels = standSubdoelen(s)
    .filter((d) => d.waardeVoorstel != null && d.waardeHuidigBeleid != null)
    .map((d) => ({ d, verschil: d.aiVoorstel.p50 - d.huidigBeleid.p50 }))
    .filter(({ d, verschil }) => Math.abs(verschil) >= 0.5 && !(opRand(d.aiVoorstel.p50) && opRand(d.huidigBeleid.p50)))
    .sort((a, b) => Math.abs(b.verschil) - Math.abs(a.verschil))
    .slice(0, max)
    .map(({ d, verschil }) => {
      let w = d.waardeVoorstel! - d.waardeHuidigBeleid!;
      let maat = d.eenheid.startsWith("%") ? "procentpunt" : d.eenheid;
      // "x 1.000 personen" en dergelijke: omrekenen naar een gewoon aantal.
      const keer = maat.match(/^x\s?1[ .]?000\s+(.*)$/);
      if (keer) {
        w *= 1000;
        maat = keer[1];
      }
      const voorbij = opRand(d.aiVoorstel.p50) || opRand(d.huidigBeleid.p50) ? "minstens " : "";
      const getal = keer ? `ongeveer ${fmt(Math.round(Math.abs(w) / 100) * 100)}` : fmt(Math.abs(w), Math.abs(w) < 10 ? 1 : 0);
      return `${SUBDOEL[d.id] ?? d.indicator}: ${voorbij}${getal} ${maat} ${w < 0 ? "lager" : "hoger"}, ${verschil > 0 ? "beter" : "slechter"} dan met het huidige beleid`;
    });
  const k = s.kostenPerHuishouden.p50;
  regels.push(
    Math.abs(k) < 0.5
      ? "Kosten voor de samenleving: vrijwel gelijk aan het huidige beleid"
      : `Kosten voor de samenleving: ongeveer ${fmt(Math.abs(k))} euro per huishouden per jaar ${k < 0 ? "minder" : "meer"}`,
  );
  return regels;
}
