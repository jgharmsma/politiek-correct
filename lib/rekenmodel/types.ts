// Typen voor het rekenmodel. Volgen de formaten in onderzoek/README.md.

export type Score = "++" | "+" | "0" | "-" | "--" | "?";

export const SCORE_WAARDE: Record<Score, number> = {
  "++": 2,
  "+": 1,
  "0": 0,
  "-": -1,
  "--": -2,
  "?": 0,
};

export type Horizon = "2030" | "2035";
export const HORIZONNEN: Horizon[] = ["2030", "2035"];

export interface BronRef {
  id: string;
  citaat?: string;
  vindplaats?: string;
}

export interface Band {
  waarde: number;
  laag?: number;
  hoog?: number;
}

export type SubdoelRol = "doel" | "verdeling" | "kosten" | "vrijheid" | "context";

export interface Subdoel {
  id: string;
  rol: SubdoelRol;
  omschrijving?: string;
  indicator?: string;
  eenheid?: string;
  // Fysiek bereik van de indicator (H11.23); standaard 0-100 bij eenheid "%".
  bereik?: { min: number; max: number };
  richting: "hoger-beter" | "lager-beter";
  huidig?: { waarde: number; jaar?: number; bron?: BronRef };
  schaal?: { p10: number; p90: number; basis?: string };
  schaalAlternatief?: { p25: number; p75: number };
  basislijn?: Record<Horizon, Band> & { methode?: string };
  uitkomstdoelen?: string[];
}

export interface Groep {
  id: string;
  naam: string;
  aantalPersonen: number;
  kwetsbaar: boolean;
}

export interface Kader {
  thema: string;
  versie?: number;
  status: string;
  peildatum?: string;
  huishoudens: { aantal: number };
  // extraIndeling (H11.34): telt mee voor de harde regel over kwetsbare groepen, niet voor de breedte.
  groepsindeling: { dimensie?: string; groepen: Groep[]; extraIndeling?: { teltMeeVoorHardeRegel?: boolean; groepen: Groep[] } };
  subthemas: { id: string; naam: string; subdoelen: Subdoel[] }[];
}

export interface Afleiding {
  variabelen: Record<string, Band>;
  formule2030: string;
  formule2035: string;
}

export interface Effect {
  subdoel: string;
  soort: "direct-gemeten" | "afgeleid" | "indicatief";
  "2030"?: Band;
  "2035"?: Band;
  /** "geen" is een expliciete 0 (27-11); een ontbrekende klasse is onvolledig. */
  klasse?: "geen" | "klein" | "middel" | "groot" | "zeer-groot";
  richting?: "positief" | "negatief" | "?";
  /** v1.12 (H11.57): richting gekozen op het mechanisme, niet uit een bron; trekt uit -1x tot 2x de klasse. */
  richtingOnzeker?: boolean;
  afleiding?: Afleiding;
  // v1.6 (5.3): een parameter volgt niet letterlijk uit de bron maar is een benoemde aanname.
  // De berekening telt mee; voor het bewijslabel geldt het effect als indicatief.
  aanname?: boolean;
}

export interface ScoringMaatregel {
  id: string;
  effecten: Effect[];
  overlapMet?: { maatregel: string; subdoel: string; factor: number }[];
  conflicteertMet?: string[];
  groepseffecten: { groep: string; score: Score }[];
  inkomenseffecten?: { laag: Score; midden: Score; hoog: Score };
  neveneffecten?: { uitkomstdoel: string; score: number }[];
  checks?: {
    klimaat?: { score: number };
    vrijheidRegeldruk?: { score: number };
    houdbaarheid?: { score: number };
  };
  toetsen: { juridisch: "past" | "wetswijziging" | "strijdig"; uitvoerbaarheid?: string };
}

export interface ScoringRun {
  run: { nummer: number | string; soort: "normaal" | "spiegel" };
  maatregelen: ScoringMaatregel[];
}

export interface DossierMaatregel {
  id: string;
  naam?: string;
  onderdeelHuidigBeleid: boolean;
  // Maatschappelijke kosten (methodiek 4.4) in miljoen euro per jaar: uitgaven plus verplichte private kosten,
  // min besparingen. Belastingen, premies en toeslagen tellen niet (overdrachten). Positief = kost geld.
  kosten: Band;
  // Effect op de overheidsbegroting, alleen voor dekking en begrotingsoverzicht; telt niet in de score.
  budgettair?: Band;
  // v1.6 (4.4): herkomst van de kostenband. Bij "onbekend" blijft de maatregel in de stand van het huidige beleid (H11.46).
  kostenStatus?: "bron" | "geschat" | "onbekend";
  // vervangt: huidige maatregel(en) waarvan deze een variant is; de variant is ten opzichte daarvan gescoord (v1.10).
  // Een lijst als de variant meer huidige maatregelen tegelijk wijzigt (v1.13).
  vervangt?: string | string[];
  // Vaste conflicten uit de inventaris (v1.13): deze maatregelen komen nooit samen in een pakket, ook als geen scoringsrun ze noemt.
  conflicteertMet?: string[];
  // vereist: instrumenten die voor de eigen dekking in hetzelfde pakket moeten zitten (v1.10).
  dekking?: { eigen: boolean; omschrijving?: string; vereist?: string[] };
  // Hoofddoel ligt buiten het subthema: blijft in de stand van het huidige beleid (v1.11, H11.54).
  doelBuitenSubthema?: { reden: string; thema?: string; bron?: BronRef };
  // Regeling waarop mensen langlopende verplichtingen baseren: bij schrappen afbouw vanaf 2027 (v1.11, H11.55).
  afbouw?: { reden: string; jaren?: number; bron?: BronRef };
  // Verplicht door hoger recht (EU-recht, verdrag, Grondwet): blijft in de stand van het huidige beleid (6.2 regel 2, v1.14).
  verplichtDoor?: { reden: string; bron?: BronRef };
  // Deel van de kosten (meestal een besparing, negatief) dat alleen bestaat zolang maatregel `id` in het pakket zit,
  // bijvoorbeeld minder opvanggebruik terwijl de opvang zelf geschrapt kan worden (v1.14, H11.60).
  kostenAfhankelijkVan?: { id: string; mlnPerJaar: number; reden: string };
}

export interface Dossier {
  thema: string;
  subthema: string;
  status: string;
  /** Methodiekversie waaronder inventaris en scoring zijn gemaakt (v1.12); ontbreekt = 1.11 of ouder. */
  methodiekVersie?: string;
  maatregelen: DossierMaatregel[];
  scoringen: ScoringRun[];
  pakketten?: { id: string; maatregelIds: string[] }[];
}

export interface Verdeling {
  p10: number;
  p50: number;
  p90: number;
}
