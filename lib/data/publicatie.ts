// Gepubliceerde subthema's (methodiek H10). De JSON-bestanden maakt scripts/publicatie.py uit resultaat.json,
// dossier.json, ijkpunt.json en publiek.json; hier wordt niets berekend behalve het gemiddelde voor de themascore (4.3).
import huur from "./publicatie/wonen-betaalbaarheid-huur.json";
import woningbouw from "./publicatie/wonen-woningbouw-aanbod.json";
import koopmarkt from "./publicatie/wonen-koopmarkt-starters.json";
import dakloosheid from "./publicatie/wonen-dakloosheid-sociale-huur.json";
import verduurzaming from "./publicatie/wonen-verduurzaming-woningvoorraad.json";
import minimuminkomen from "./publicatie/bestaanszekerheid-minimuminkomen-armoede.json";
import toeslagen from "./publicatie/bestaanszekerheid-toeslagenstelsel.json";
import schulden from "./publicatie/bestaanszekerheid-schulden.json";
import arbeidsongeschiktheid from "./publicatie/bestaanszekerheid-arbeidsongeschiktheid.json";
import aowOuderen from "./publicatie/bestaanszekerheid-aow-ouderen.json";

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
  /** v1.16 (H11.64): punten die de wijziging kan dragen voordat zij uit het pakket valt; randje onder één klein bijeffect. */
  marge?: number | null;
  randje?: boolean;
}

export interface SubdoelPublicatie {
  id: string;
  rol: string;
  eenheid: string;
  indicator: string;
  huidig: { waarde: number | null; jaar: number } | null;
  /** Meetlat (4.2): eu27, anker (vast ijkpunt) of nl-25jaar (Nederland in eerdere jaren). */
  schaalBasis: string | null;
  /** Posities op de meetlat 0-100; alleen bij subdoelen die meetellen. */
  nu?: number | null;
  huidigBeleid?: Band;
  aiVoorstel?: Band;
  /** Mediane positie terugvertaald naar de eenheid van de indicator (v1.13). */
  waardeHuidigBeleid?: number;
  waardeVoorstel?: number;
}

export interface SubthemaPublicatie {
  thema: string;
  subthema: string;
  naam: string;
  peildatum: string;
  methodiek: string;
  beleidsscore: Band;
  /** v1.13: "som" (ruimte voor beter beleid in punten op één meetlat); oudere resultaten "gemiddelde". */
  maat: "som" | "gemiddelde";
  onderdelen?: number | null;
  achterstand: Band;
  duiding?: "geen" | "klein" | "beperkt" | "duidelijk" | "veel" | null;
  /** Mediane achterstand en het deel uit meetcijfers, kosten en bijeffecten (rekenmodel uitsplitsing). */
  uitsplitsing?: { totaal: number; meetcijfers: number; kosten: number; bijeffecten: number } | null;
  /** v1.16 (H11.63): het gekozen pakket met subdoelen begrensd op de schaal, en zonder bijeffecten. */
  varianten?: {
    begrensd: { achterstand: Band; voorzichtig: number | null; duiding: "geen" | "klein" | "beperkt" | "duidelijk" | "veel" };
    zonderBijeffecten: { achterstand: Band };
  } | null;
  bewijs: { aandeelGekwantificeerd: number; label: string };
  nuEuropa: number | null;
  verschilAantoonbaar: boolean;
  robuust: boolean | null;
  controle: { voorzichtig: number; verwacht: number } | null;
  kostenPerHuishouden: Band;
  subdoelen: SubdoelPublicatie[];
  breedte: { positief: number; negatief: number; neutraal: number; perGroep?: { groep: string; netto: number }[] };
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

// Overige thema's (v1.17): per thema de berekende subthema's in de volgorde van het kader. Wonen heeft eigen pagina's.
const THEMAS: Record<string, { naam: string; subthemas: SubthemaPublicatie[] }> = {
  bestaanszekerheid: {
    naam: "Bestaanszekerheid",
    subthemas: [minimuminkomen, toeslagen, schulden, arbeidsongeschiktheid, aowOuderen] as unknown as SubthemaPublicatie[],
  },
};

export function themaNaam(thema: string): string | undefined {
  return thema === "wonen" ? "Wonen" : THEMAS[thema]?.naam;
}

/** Subthema's met goedgekeurde publiekstekst van een thema (niet Wonen). */
export function getSubthemas(thema: string): SubthemaPublicatie[] {
  return (THEMAS[thema]?.subthemas ?? []).filter((s) => s.publiek);
}

export function getSubthema(thema: string, id: string): SubthemaPublicatie | undefined {
  return getSubthemas(thema).find((s) => s.subthema === id);
}

export function getThemasMetSubthemas(): string[] {
  return Object.keys(THEMAS).filter((t) => getSubthemas(t).length > 0);
}

/** Subdoelen met een positie op de meetlat: die bepalen de stand van zaken (methodiek H10, v1.11.1). */
export function standSubdoelen(s: SubthemaPublicatie): (SubdoelPublicatie & { nu: number; huidigBeleid: Band; aiVoorstel: Band })[] {
  return s.subdoelen.filter((d): d is SubdoelPublicatie & { nu: number; huidigBeleid: Band; aiVoorstel: Band } =>
    typeof d.nu === "number" && !!d.huidigBeleid && !!d.aiVoorstel
  );
}

/** Ruimte voor beter beleid per thema (4.3, v1.13): gemiddelde achterstand, alleen als alle subthema's de som-maat hebben. */
export function themaRuimte(subthemas: SubthemaPublicatie[]): Band | null {
  if (!subthemas.length || subthemas.some((s) => s.maat !== "som")) return null;
  const gem = (k: keyof Band) => subthemas.reduce((a, s) => a + s.achterstand[k], 0) / subthemas.length;
  return { p10: gem("p10"), p50: gem("p50"), p90: gem("p90") };
}

/** Themascore: gemiddelde van de subthema's met gelijke gewichten (4.3), per kengetal van de band. */
export function themaScore(subthemas: SubthemaPublicatie[]): Band | null {
  if (!subthemas.length) return null;
  const gem = (k: keyof Band) => subthemas.reduce((a, s) => a + s.beleidsscore[k], 0) / subthemas.length;
  return { p10: gem("p10"), p50: gem("p50"), p90: gem("p90") };
}
