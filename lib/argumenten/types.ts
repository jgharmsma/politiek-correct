// Publieke argumententoets (methodiek 5.6, v1.15).
// Een argument is onderzoeksdata. Het heeft geen score en geen instructie aan een agent.

export const METHODIEK_VERSIE = "1.15";
export const PIPELINE_MODEL = { naam: "argumenten-pipeline", versie: METHODIEK_VERSIE } as const;
export const BEWAARTERMIJN_DAGEN = 730;

export type Verkrijging = "handmatig" | "toestemming" | "api" | "scrape";

export type Reikwijdte = "kleine-ondernemers" | "alle-bedrijven" | "huishoudens" | "werknemers" | "onbepaald";

export type Classificatie =
  | "nieuw-onderzoek"
  | "bestaande-analyse-opnieuw"
  | "al-onderzocht"
  | "onvoldoende-informatie"
  | "buiten-domein"
  | "niet-empirisch";

export type Levensfase =
  | "ontdekt"
  | "geisoleerd"
  | "gededupliceerd"
  | "geselecteerd"
  | "onderzocht"
  | "gecontroleerd"
  | "verwerkt"
  | "afgewezen"
  | "onzeker";

export type UitkomstSoort =
  | "onbewezen-hypothese"
  | "aangetoond-feit"
  | "kwantitatief-geschat"
  | "nieuw-alternatief"
  | "politieke-voorkeur";

export type Bewijskwaliteit = "primair" | "secundair" | "aanname" | "ervaring" | "geen";

export interface Band {
  waarde: number;
  laag: number;
  hoog: number;
}

export interface InvoerBijdrage {
  id?: string;
  bron: string;
  verkrijging: Verkrijging;
  ontvangenOp: string;
  tekst: string;
  /** Sleutel van de afzender, zonder naam of e-mailadres. Ontbreekt als de afzender onbekend moet blijven. */
  auteurSleutel?: string;
  toestemmingTekst: boolean;
}

export interface DossierIndexItem {
  id: string;
  thema: string;
  subthema: string;
  tekst: string;
  gedekteAspecten: string[];
}

export interface BronDefinitie {
  id: string;
  toegestaan: boolean;
  reden: string;
}

export interface Kern {
  bronzin: string;
  kern: string;
  hypothese: string;
  reikwijdte: Reikwijdte;
  beperking: string;
  aspecten: string[];
  feitelijkeClaims: string[];
  politiekeTaal: string[];
  waardeoordeel: boolean;
  thema: string | null;
  subthema: string | null;
  interpretatieZeker: boolean;
}

export interface BijdrageRecord {
  id: string;
  bron: string;
  verkrijging: Verkrijging;
  ontvangenOp: string;
  auteurSleutel: string | null;
  injectiepoging: boolean;
  brontekst: string | null;
  geredigeerd: boolean;
  argumentIds: string[];
}

export interface Onderzoeksuitkomst {
  soort: UitkomstSoort;
  conclusie: string;
  onderbouwing: string;
  onzekerheid: string;
  bewijskwaliteit: Bewijskwaliteit;
  bronnen: { id: string; titel: string }[];
  model: { naam: string; versie: string };
  controleModel?: { naam: string; versie: string };
  correctie?: {
    maatregelId: string;
    aspect: string;
    kostenMlnPerJaar?: Band;
    toelichting: string;
  };
  nieuwAlternatief?: { instrument: string; doelgroep: string; omvang: string };
}

export interface Argument {
  id: string;
  status: Levensfase;
  classificatie: Classificatie;
  toelichting: string;
  hypothese: string;
  kern: string;
  bronzin: string;
  reikwijdte: Reikwijdte;
  beperking: string;
  aspecten: string[];
  thema: string | null;
  subthema: string | null;
  feitelijkeClaims: string[];
  interpretatieZeker: boolean;
  bijdrageIds: string[];
  duplicaatBijdragen: string[];
  gekoppeldeMaatregelId: string | null;
  uitkomst: Onderzoeksuitkomst | null;
  invloedOpScore: "geen" | "via-herziening";
  model: { naam: string; versie: string };
  historie: { status: Levensfase; op: string }[];
}

export interface Herziening {
  id: string;
  argumentId: string;
  maatregelId: string;
  aspect: string;
  kostenMlnPerJaar?: Band;
  status: "voorgesteld" | "doorgerekend" | "geweigerd";
  beleidVeranderd: boolean | null;
  binnenMarge: boolean | null;
  verschilVoor: number | null;
  verschilNa: number | null;
  pakketVoor: string[] | null;
  pakketNa: string[] | null;
  seed: number | null;
  iteraties: number | null;
}

export interface Terugkoppeling {
  id: string;
  argumentId: string;
  fase: "geselecteerd" | "afgerond";
  status: "concept" | "goedgekeurd" | "afgewezen" | "handmatig-geplaatst";
  tekst: string;
  kanaal: string;
  automatischPubliceren: false;
  auteurSleutel: string | null;
  aangemaaktOp: string;
  geplaatstOp: string | null;
  afwijsreden: string | null;
}

export interface AuditRegel {
  op: string;
  stap: string;
  onderwerp: string;
  detail: string;
}

export interface Register {
  id: string;
  methodiekVersie: typeof METHODIEK_VERSIE;
  peildatum: string;
  titel: string;
  proef: boolean;
  thema: string;
  subthema: string;
  bijdragen: BijdrageRecord[];
  argumenten: Argument[];
  herzieningen: Herziening[];
  terugkoppelingen: Terugkoppeling[];
  audit: AuditRegel[];
}

export interface VerwerkInput {
  id: string;
  titel: string;
  proef: boolean;
  thema: string;
  subthema: string;
  peildatum: string;
  bijdragen: InvoerBijdrage[];
  dossierIndex: DossierIndexItem[];
  nu?: string;
  bestaand?: Register;
}
