// Gepubliceerde subthema's (methodiek H10). De JSON-bestanden maakt scripts/publicatie.py uit resultaat.json,
// dossier.json, ijkpunt.json en publiek.json; hier wordt niets berekend behalve het gemiddelde voor de themascore (4.3).
import huur from "./publicatie/wonen-betaalbaarheid-huur.json";
import woningbouw from "./publicatie/wonen-woningbouw-aanbod.json";
import koopmarkt from "./publicatie/wonen-koopmarkt-starters.json";
import dakloosheid from "./publicatie/wonen-dakloosheid-sociale-huur.json";
import verduurzaming from "./publicatie/wonen-verduurzaming-woningvoorraad.json";

export interface Band {
  p10: number;
  p50: number;
  p90: number;
}

export interface Publiek {
  subthema: string;
  naam: string;
  vraag: string;
  situatie: string;
  kernzin: string;
  watWeMeten: string[];
  watMensenErvaren: { probleem: string; id?: string; inBerekening: string }[];
  watHetKabinetDoet: string[];
  maatregelen: Record<string, { naam: string; tekst: string }>;
  afwijking: Record<string, string>;
  wieMerktIets: string[];
  kosten: string[];
  zekerheid: { titel: string; tekst: string }[];
  totstandkoming: string;
}

export interface Wijziging {
  id: string;
  actie: "toevoegen" | "schrappen";
  naam: string | null;
  kosten: { waarde: number; laag?: number; hoog?: number };
  kostenStatus?: string | null;
  budgettair?: { waarde: number } | null;
  groepen: { groep: string; netto: number }[];
  ijkpunt: { overeenstemming: string; toelichting?: string | null } | null;
  vervangt?: string | null;
  afbouwJaren?: number | null;
}

export interface SubthemaPublicatie {
  thema: string;
  subthema: string;
  naam: string;
  peildatum: string;
  methodiek: string;
  beleidsscore: Band;
  /** Mediane achterstand en het deel uit meetcijfers, kosten en bijeffecten (rekenmodel uitsplitsing). */
  uitsplitsing?: { totaal: number; meetcijfers: number; kosten: number; bijeffecten: number } | null;
  bewijs: { aandeelGekwantificeerd: number; label: string };
  nuEuropa: number | null;
  verschilAantoonbaar: boolean;
  robuust: boolean | null;
  controle: { voorzichtig: number; verwacht: number } | null;
  kostenPerHuishouden: Band;
  breedte: { positief: number; negatief: number; neutraal: number };
  groepen: { id: string; naam: string; aantalPersonen: number; kwetsbaar: boolean }[];
  wijzigingen: Wijziging[];
  aantalMaatregelen: number;
  aantalPakketten: number;
  uitgesloten: number;
  buitenBeoordeling: { id: string; naam: string | null; thema: string | null; reden: string | null }[];
  publiek: Publiek | null;
}

// Volgorde van het kader (onderzoek/wonen/kader.json).
const WONEN = [huur, woningbouw, koopmarkt, verduurzaming, dakloosheid] as unknown as SubthemaPublicatie[];

/** Alle berekende subthema's, ook zonder publiekstekst (voor de lijst op de themapagina). */
export function getWonenAlle(): SubthemaPublicatie[] {
  return WONEN;
}

/** Alleen subthema's met goedgekeurde publiekstekst worden getoond. */
export function getWonenSubthemas(): SubthemaPublicatie[] {
  return WONEN.filter((s) => s.publiek);
}

export function getWonenSubthema(id: string): SubthemaPublicatie | undefined {
  return getWonenSubthemas().find((s) => s.subthema === id);
}

/** Themascore: gemiddelde van de subthema's met gelijke gewichten (4.3), per kengetal van de band. */
export function themaScore(subthemas: SubthemaPublicatie[]): Band | null {
  if (!subthemas.length) return null;
  const gem = (k: keyof Band) => subthemas.reduce((a, s) => a + s.beleidsscore[k], 0) / subthemas.length;
  return { p10: gem("p10"), p50: gem("p50"), p90: gem("p90") };
}
