import type { Kern } from "./types";
import {
  aspectenVan,
  beperkingVan,
  beleidswoorden,
  heeftEffect,
  isBelediging,
  isWaardeoordeel,
  neutraliseer,
  politiekeTaal,
  REIKWIJDTE_ZIN,
  reikwijdteVan,
  themaVan,
  zinnen,
} from "./tekst";

function hypotheseVan(zin: string): { hypothese: string; zeker: boolean } | null {
  const s = zin.toLowerCase();
  const aspecten = aspectenVan(zin);
  const reikwijdte = reikwijdteVan(zin);
  const groep = `${REIKWIJDTE_ZIN[reikwijdte]}${beperkingVan(zin) === "grensstreek" ? " in de grensstreek" : ""}`;
  const stijgt = /omhoog|hoger|verhoog|stijg/.test(s);
  if (aspecten.includes("alternatief-instrument") && aspecten.includes("tarief")) {
    return {
      hypothese: `Een alternatief voor een hoger tarief in de vennootschapsbelasting is een staffel of vrijstelling voor ${groep}.`,
      zeker: true,
    };
  }
  if (aspecten.includes("nalevingskosten") && aspecten.includes("tarief") && stijgt) {
    return {
      hypothese: `Een hoger tarief in de vennootschapsbelasting leidt tot hogere nalevingskosten voor ${groep}.`,
      zeker: true,
    };
  }
  if (aspecten.includes("tarief") && stijgt) {
    return { hypothese: `Een hoger tarief in de vennootschapsbelasting geldt voor ${groep}.`, zeker: true };
  }
  if (beleidswoorden(zin) >= 2 && heeftEffect(zin)) {
    const neutraal = neutraliseer(zin).replace(/[.?!]+$/, "");
    return { hypothese: neutraal.endsWith(".") ? neutraal : `${neutraal}.`, zeker: neutraal.length > 20 && neutraal.length < 180 };
  }
  return null;
}

/** Haalt toetsbare zinnen uit een bijdrage. Emotie en politieke labels blijven buiten de hypothese. */
export function isoleerTekst(tekst: string): Kern[] {
  const kernen: Kern[] = [];
  const waarde: string[] = [];
  for (const zin of zinnen(tekst)) {
    if (isBelediging(zin)) continue;
    const gebouwd = hypotheseVan(zin);
    if (gebouwd) {
      const thema = themaVan(zin);
      kernen.push({
        bronzin: zin,
        kern: neutraliseer(zin),
        hypothese: gebouwd.hypothese,
        reikwijdte: reikwijdteVan(zin),
        beperking: beperkingVan(zin),
        aspecten: aspectenVan(zin),
        feitelijkeClaims: /\d/.test(zin) ? [neutraliseer(zin)] : [],
        politiekeTaal: politiekeTaal(zin),
        waardeoordeel: false,
        thema: thema?.thema ?? null,
        subthema: thema?.subthema || null,
        interpretatieZeker: gebouwd.zeker,
      });
      continue;
    }
    if (isWaardeoordeel(zin) && beleidswoorden(zin) >= 1) waarde.push(zin);
  }
  if (kernen.length > 0) return dedupKernen(kernen);
  if (waarde.length > 0) {
    const zin = waarde[0];
    const thema = themaVan(zin);
    return [
      {
        bronzin: zin,
        kern: neutraliseer(zin),
        hypothese: neutraliseer(zin).replace(/[.?!]+$/, "") + ".",
        reikwijdte: "onbepaald",
        beperking: "",
        aspecten: [],
        feitelijkeClaims: [],
        politiekeTaal: politiekeTaal(zin),
        waardeoordeel: true,
        thema: thema?.thema ?? null,
        subthema: thema?.subthema || null,
        interpretatieZeker: true,
      },
    ];
  }
  return [
    {
      bronzin: "",
      kern: "",
      hypothese: "Geen toetsbare beleidsclaim gevonden.",
      reikwijdte: "onbepaald",
      beperking: "",
      aspecten: [],
      feitelijkeClaims: [],
      politiekeTaal: politiekeTaal(tekst),
      waardeoordeel: false,
      thema: null,
      subthema: null,
      interpretatieZeker: true,
    },
  ];
}

function dedupKernen(kernen: Kern[]): Kern[] {
  const gezien = new Set<string>();
  const uit: Kern[] = [];
  for (const kern of kernen) {
    const sleutel = `${kern.hypothese}|${kern.reikwijdte}|${kern.beperking}`;
    if (gezien.has(sleutel)) continue;
    gezien.add(sleutel);
    uit.push(kern);
  }
  return uit;
}
