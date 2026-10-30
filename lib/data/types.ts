// Vijfpuntsschaal conform scoringsmodel §9.1
export type RuweScore = "++" | "+" | "0" | "-" | "--" | "?";

// Numerieke waarden per score
export const SCORE_WAARDE: Record<RuweScore, number> = {
  "++": 2,
  "+": 1,
  "0": 0,
  "-": -1,
  "--": -2,
  "?": 0, // telt als 0, maar markeert kennislacune
};

// Zeven globale doelen (§2)
export type GlobalDoel = "G1" | "G2" | "G3" | "G4" | "G5" | "G6" | "G7";

export const GLOBALE_DOELEN: Record<GlobalDoel, string> = {
  G1: "Welzijn van inwoners",
  G2: "Economische stabiliteit",
  G3: "Gelijke kansen",
  G4: "Leefbaarheid en natuur",
  G5: "Toekomstbestendigheid",
  G6: "Uitvoerbaarheid",
  G7: "Transparantie",
};

// Standaard belangengroepen (§5)
export type BelangGroepId =
  | "huurders_laag"
  | "huurders_midden"
  | "woningzoekenden"
  | "uitkeringsgerechtigden"
  | "arbeidsongeschikten"
  | "koopwoningeigenaren"
  | "bouwbedrijven"
  | "installateurs"
  | "corporaties"
  | "particuliere_verhuurders"
  | "grondeigenaren"
  | "gemeenten"
  | "rijksoverheid"
  | "toekomstige_generaties"
  | "natuur_leefomgeving"
  | "daklozen_kwetsbaar"
  | "zzp_mkb"
  | "gepensioneerden"
  | "jongeren_starters";

export const BELANGENGROEPEN: Record<BelangGroepId, string> = {
  huurders_laag: "Huurders laag inkomen",
  huurders_midden: "Huurders midden inkomen",
  woningzoekenden: "Woningzoekenden / starters",
  uitkeringsgerechtigden: "Uitkeringsgerechtigden",
  arbeidsongeschikten: "Arbeidsongeschikten / kwetsbare huurders",
  koopwoningeigenaren: "Koopwoningeigenaren",
  bouwbedrijven: "Bouwbedrijven",
  installateurs: "Bouwbedrijven / installateurs",
  corporaties: "Corporaties",
  particuliere_verhuurders: "Particuliere verhuurders",
  grondeigenaren: "Particuliere grondeigenaren",
  gemeenten: "Gemeenten",
  rijksoverheid: "Rijksoverheid",
  toekomstige_generaties: "Toekomstige generaties",
  natuur_leefomgeving: "Natuur en leefomgeving",
  daklozen_kwetsbaar: "Daklozen en kwetsbare huurders",
  zzp_mkb: "ZZP / MKB",
  gepensioneerden: "Gepensioneerden",
  jongeren_starters: "Jongeren en starters",
};

// Score voor een specifieke groep binnen een maatregel
export interface GroepsScore {
  groepId: BelangGroepId;
  // Vrije label voor gevallen waarbij de standaard groepsnaam te generiek is
  groepLabel?: string;
  score: RuweScore;
  toelichting: string;
}

// Aanvullende indicatoren per maatregel (§9.1)
export type Uitvoerbaarheid = "Hoog" | "Midden" | "Laag";
export type Tijdshorizon = "Kort" | "Middellang" | "Lang";
export type Databeschikbaarheid = "Hoog" | "Midden" | "Laag";

export interface Maatregel {
  id: string;
  naam: string;
  // Geanalyseerde variant (bv. "Uitbreiding huurprijsbescherming middensegment")
  geanalyseerdVariant: string;
  beschrijving?: string;
  groepsScores: GroepsScore[];
  klimaatScore: RuweScore;
  klimaatToelichting: string;
  uitvoerbaarheid: Uitvoerbaarheid;
  tijdshorizon: Tijdshorizon;
  databeschikbaarheid: Databeschikbaarheid;
  // Vlag als een kwetsbare groep "--" scoort
  kwetsbaarheidsvlag: boolean;
  kwetsbaarheidsNotitie?: string;
  // Groeps-IDs die een "?" score hebben = kennislacunes
  kennislacunes?: string[];
  // Gewogen totaalscore (berekend via scoringsmodel)
  totaalscore?: number;
}

export interface Subthema {
  id: string;
  nummer: string; // bv. "6.1"
  naam: string;
  beschrijving: string;
  beleidsvraagstukken: string[];
  beschikbareMaatregelen: string[];
  geanalyseerdeMaatregel: Maatregel;
}

export type ThemaStatus = "Kritiek" | "Matig" | "Redelijk" | "Goed";

export interface Thema {
  slug: string;
  naam: string;
  score: number; // 0-100
  status: ThemaStatus;
  tagline: string;
  aiAdvies: string;
  subthemas: Subthema[];
}
