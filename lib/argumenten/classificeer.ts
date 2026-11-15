import type { Classificatie, DossierIndexItem, Kern, Levensfase } from "./types";
import { jaccard, tokens } from "./tekst";

export interface Oordeel {
  classificatie: Classificatie;
  status: Levensfase;
  toelichting: string;
  maatregelId: string | null;
}

function verwant(kern: Kern, item: DossierIndexItem): boolean {
  if (kern.subthema && item.subthema !== kern.subthema) return false;
  const gedeeld = kern.aspecten.some((a) => item.gedekteAspecten.includes(a));
  return gedeeld || jaccard(tokens(kern.hypothese), tokens(item.tekst)) >= 0.72;
}

/** Kiest een klasse op inhoud. Populariteit en toon spelen geen rol. */
export function classificeer(kern: Kern, index: DossierIndexItem[]): Oordeel {
  if (!kern.thema || kern.hypothese === "Geen toetsbare beleidsclaim gevonden.") {
    return {
      classificatie: "buiten-domein",
      status: "afgewezen",
      toelichting: "De bijdrage noemt geen beleidsonderwerp uit de veertien thema's.",
      maatregelId: null,
    };
  }
  if (kern.waardeoordeel) {
    return {
      classificatie: "niet-empirisch",
      status: "afgewezen",
      toelichting: "Dit is een morele of politieke voorkeur zonder toetsbaar effect. Die telt niet mee in de score.",
      maatregelId: null,
    };
  }
  if (!kern.interpretatieZeker) {
    return {
      classificatie: "onvoldoende-informatie",
      status: "onzeker",
      toelichting: "De hypothese is niet eenduidig genoeg om te onderzoeken.",
      maatregelId: null,
    };
  }
  if (kern.aspecten.includes("alternatief-instrument")) {
    return {
      classificatie: "nieuw-onderzoek",
      status: "geselecteerd",
      toelichting: "De bijdrage beschrijft een ander instrument dan de maatregelen in de index. Dat wordt als nieuwe hypothese onderzocht, blind voor de afzender.",
      maatregelId: null,
    };
  }
  const kandidaten = index.filter((item) => verwant(kern, item));
  const beste = kandidaten
    .map((item) => ({ item, score: jaccard(tokens(kern.hypothese), tokens(item.tekst)) }))
    .sort((a, b) => b.score - a.score)[0];
  const ongedekt = kern.aspecten.filter((a) => !beste || !beste.item.gedekteAspecten.includes(a));
  if (beste && ongedekt.length === 0 && beste.score >= 0.72) {
    return {
      classificatie: "al-onderzocht",
      status: "verwerkt",
      toelichting: `De hypothese valt samen met maatregel ${beste.item.id} in de aangeleverde index. Er volgt geen nieuwe berekening en de score verandert niet.`,
      maatregelId: beste.item.id,
    };
  }
  if (beste && ongedekt.length > 0) {
    return {
      classificatie: "bestaande-analyse-opnieuw",
      status: "geselecteerd",
      toelichting: `Maatregel ${beste.item.id} in de index dekt ${beste.item.gedekteAspecten.join(", ")}. Niet gedekt: ${ongedekt.join(", ")}. De hypothese staat klaar voor aanvullend onderzoek. Er is nog geen nieuwe berekening. Populariteit speelt geen rol.`,
      maatregelId: beste.item.id,
    };
  }
  if (kern.aspecten.length > 0) {
    return {
      classificatie: "nieuw-onderzoek",
      status: "geselecteerd",
      toelichting: "De hypothese is toetsbaar en staat nog niet in de index.",
      maatregelId: null,
    };
  }
  return {
    classificatie: "onvoldoende-informatie",
    status: "onzeker",
    toelichting: "Er is geen mechanisme of maatregel om te toetsen.",
    maatregelId: null,
  };
}
