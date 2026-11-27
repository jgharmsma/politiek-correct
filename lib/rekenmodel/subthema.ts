// Rekenmodel per subthema (methodiek H4 en H6, uitwerking in H11).
// Pure functies: zelfde kader + dossier + seed geeft altijd dezelfde uitkomst.

import { rekenFormule } from "./expressie";
import { maakRng, mediaan, percentiel, trekBand, trekKosten, verdeling } from "./kans";
import {
  Dossier,
  Effect,
  HORIZONNEN,
  Kader,
  SCORE_WAARDE,
  ScoringRun,
  Subdoel,
  Verdeling,
} from "./types";

/** Extra maatschappelijke kosten per huishouden per jaar (euro) die 50 punten kosten op het kosten-subdoel (methodiek 4.4). */
export const KOSTEN_EURO_PER_50_PUNTEN = 500;
/** Grootteklassen voor indicatieve effecten, als deel van de schaal (P90 - P10). "zeer-groot" sinds v1.12 (5.3), alleen met bron voor die orde van grootte. */
export const INDICATIEF_KLASSE = { klein: 0.02, middel: 0.05, groot: 0.1, "zeer-groot": 0.2 } as const;
/**
 * Bijeffecten (H11.56, v1.12): stap 1 op de schaal -2..+2 is een klein effect, stap 2 een groot effect, als deel van de
 * schaal van een gemeten doel (5.3), en het weegt even zwaar als zo'n effect op één onderdeel van de pakketwaarde (subdoelen
 * plus kostensubdoel). De band is 0 tot 2x de waarde, zoals bij een indicatief effect.
 */
export const BIJEFFECT_STAP = { 1: INDICATIEF_KLASSE.klein, 2: INDICATIEF_KLASSE.groot } as const;

/** Punten op de 0-100-schaal van een bijeffect met score s (mediaan over runs; tussenwaarden lineair). */
export function bijeffectPunten(s: number): number {
  const a = Math.min(2, Math.abs(s));
  const w = a <= 1 ? a * BIJEFFECT_STAP[1] : BIJEFFECT_STAP[1] + (a - 1) * (BIJEFFECT_STAP[2] - BIJEFFECT_STAP[1]);
  return Math.sign(s) * w * 100;
}
/**
 * Duiding van de ruimte voor beter beleid (H4.3, v1.13), op de voorzichtige schatting uit de controle. Grenzen in punten
 * op de meetlat van één doel: 10 is één groot effect of 100 euro per huishouden per jaar, 25 en 50 een kwart en de helft
 * van de afstand tussen het zwakste en het beste tiende van Europa. Vastgelegd vóór de herziening onder 1.12.
 */
export const DUIDING_GRENZEN = [10, 25, 50] as const;
export type Duiding = "geen" | "klein" | "beperkt" | "duidelijk" | "veel";
export function duidingVan(voorzichtig: number | null): Duiding {
  if (voorzichtig === null || voorzichtig <= 0) return "geen";
  if (voorzichtig < DUIDING_GRENZEN[0]) return "klein";
  if (voorzichtig < DUIDING_GRENZEN[1]) return "beperkt";
  if (voorzichtig < DUIDING_GRENZEN[2]) return "duidelijk";
  return "veel";
}
/** Tot dit aantal maatregelen worden alle combinaties doorgerekend; daarboven alleen vooraf samengestelde pakketten. */
export const VOLLEDIG_ZOEKEN_MAX = 10;
/** Voorzichtige schatting: dit percentiel van de verbetering ten opzichte van huidig beleid. */
export const VOORZICHTIG_PERCENTIEL = 0.2;
/** Afbouw van een geschrapte regeling (H11.55): lineair vanaf dit jaar, standaard over zoveel jaar. */
export const AFBOUW_VANAF = 2026;
export const AFBOUW_STANDAARD_JAREN = 10;

const CHECK_DOEL = { klimaat: "D7", vrijheidRegeldruk: "D5", houdbaarheid: "D8" } as const;

export type SchaalVariant = "p10p90" | "p25p75";

export interface Opties {
  iteraties?: number;
  seed?: number;
  schaal?: SchaalVariant;
  zonderSubdoel?: string;
  gevoeligheid?: boolean;
  /** Alleen dit pakket naast huidig beleid beoordelen (voor de controle met nieuwe trekkingen). */
  vastPakket?: string[];
  controle?: boolean;
  /** v1.16: subdoelen ook in de pakketwaarde begrenzen op de schaal (0-100); alleen voor de vaste variant. */
  begrensPakket?: boolean;
}

export interface Pakket {
  maatregelIds: string[];
  toegevoegd: string[];
  geschrapt: string[];
  /** Geschrapte regelingen die worden afgebouwd, met de afbouwtermijn in jaren (H11.55). */
  afgebouwd: { id: string; jaren: number }[];
}

export interface SubthemaResultaat {
  thema: string;
  subthema: string;
  iteraties: number;
  seed: number;
  nu: number | null;
  huidigBeleid: Verdeling;
  aiVoorstel: Verdeling;
  verschil: Verdeling;
  verschilAantoonbaar: boolean;
  /** 100 min de achterstand, begrensd op 0-100 (tot v1.12 het hoofdgetal; sinds v1.13 alleen ter vergelijking). */
  beleidsscore: Verdeling;
  /** Maat van de achterstand (v1.13): som over de onderdelen, in punten op de meetlat van één doel. */
  maat: "som";
  /** Aantal onderdelen van de pakketwaarde: meetellende subdoelen plus het kostensubdoel. */
  onderdelen: number;
  /** Duiding in woorden op de voorzichtige achterstand uit de controle (v1.13). */
  duiding: Duiding;
  /** Achterstand in punten pakketwaarde (subdoelen, kosten, neveneffecten). */
  achterstand: Verdeling;
  voorstel: Pakket;
  kostenPerHuishouden: Verdeling;
  breedte: { positief: number; negatief: number; neutraal: number; perGroep: { groep: string; netto: number }[] };
  subdoelen: { id: string; nu: number | null; huidigBeleid: Verdeling; aiVoorstel: Verdeling }[];
  robuust: boolean | null;
  gevoeligheid: { variant: string; voorstel: string[]; overlap: number; beter: boolean }[];
  /** Het gekozen pakket opnieuw doorgerekend met onafhankelijke trekkingen (toevalstreffer-controle). */
  controle: { voorzichtig: number; verwacht: number } | null;
  /** Aandeel gemeten of afgeleide effecten bij de maatregelen die het voorstel verandert (v1.5, H4.3). */
  bewijs: { aandeelGekwantificeerd: number; label: "sterk" | "gemiddeld" | "zwak" };
  aantalPakkettenBekeken: number;
  /** Per geldig pakket: voorzichtige (P20) en verwachte (P50) verbetering ten opzichte van huidig beleid. */
  kandidaten: { maatregelIds: string[]; voorzichtig: number; verwacht: number }[];
  uitgesloten: { maatregelIds: string[]; reden: string }[];
  /** Maatregelen waarvan het hoofddoel buiten het subthema ligt; vast op huidig beleid (H11.54). */
  buitenBeoordeling: string[];
  waarschuwingen: string[];
  /** Score van het vaste pakket (opties.vastPakket), of null als het pakket een harde regel schendt. */
  vastPakketScore?: { voorzichtig: number; verwacht: number } | null;
}

/** Schaalscore. Met begrens=false loopt de score door buiten 0-100, zodat effecten buiten de schaal meetellen (H11.15). */
export function schaalScore(waarde: number, sd: Subdoel, variant: SchaalVariant = "p10p90", begrens = true): number {
  const [lo, hi] =
    variant === "p25p75" && sd.schaalAlternatief
      ? [sd.schaalAlternatief.p25, sd.schaalAlternatief.p75]
      : [sd.schaal!.p10, sd.schaal!.p90];
  if (hi === lo) return 50;
  const f = sd.richting === "hoger-beter" ? (waarde - lo) / (hi - lo) : (hi - waarde) / (hi - lo);
  return begrens ? Math.max(0, Math.min(100, f * 100)) : f * 100;
}

/** Houdt een indicatorwaarde binnen het fysieke bereik (H11.23). */
export function binnenBereik(waarde: number, sd: Subdoel): number {
  const b = sd.bereik ?? (sd.eenheid?.trim().startsWith("%") ? { min: 0, max: 100 } : null);
  return b ? Math.max(b.min, Math.min(b.max, waarde)) : waarde;
}

function telMee(sd: Subdoel): boolean {
  return (sd.rol === "doel" || sd.rol === "verdeling" || sd.rol === "vrijheid") && !!sd.schaal && !!sd.basislijn;
}

/**
 * Bewijslabel (4.3, 5.3; v1.10): een effect telt als gekwantificeerd bewijs als het direct gemeten is, of afgeleid uit
 * minstens één variabele met bron, en geen aanname is. Een "afleiding" zonder variabelen met bron (bijv. formule "0")
 * is een benoemde waarde, geen afleiding uit een bron, en telt voor het label als aanname. De berekening zelf verandert niet.
 */
export function telAlsBewijs(e: Effect): boolean {
  if (e.aanname || e.soort === "indicatief") return false;
  if (e.soort === "direct-gemeten") return true;
  const vars = Object.values(e.afleiding?.variabelen ?? {}) as { bron?: unknown }[];
  return vars.some((v) => v && v.bron && (typeof v.bron !== "object" || Object.keys(v.bron as object).length > 0));
}

/** Gedeeld deel van de onzekerheid (H11.58, v1.12): zo middelt een schattingsfout over veel maatregelen niet weg. */
export const GEDEELDE_ONZEKERHEID = 0.5;

function trekEffect(e: Effect, sd: Subdoel, h: (typeof HORIZONNEN)[number], rng: () => number, gedeeld: number): number {
  if (e.soort === "indicatief") {
    // Klasse "geen" is een expliciete 0. Een onbekende of ontbrekende klasse telt ook als 0, maar de voorcheck meldt die als fout.
    if (!sd.schaal || !e.klasse || e.klasse === "geen" || !(e.klasse in INDICATIEF_KLASSE)) return 0;
    const k = INDICATIEF_KLASSE[e.klasse as keyof typeof INDICATIEF_KLASSE] * Math.abs(sd.schaal.p90 - sd.schaal.p10);
    let waarde: number;
    if (e.richting === "positief" || e.richting === "negatief") {
      // Kwantiel deels gedeeld over alle indicatieve effecten in deze trekking (H11.58).
      const f = GEDEELDE_ONZEKERHEID * gedeeld + (1 - GEDEELDE_ONZEKERHEID) * rng();
      // H11.57: een richting op het mechanisme (richtingOnzeker) trekt uit -1x tot 2x de klasse, anders 0 tot 2x.
      const grootte = e.richtingOnzeker ? (-1 + 3 * f) * k : 2 * f * k;
      waarde = e.richting === "positief" ? grootte : -grootte;
    } else if (e.richting === "?") {
      // v1.12: "?" met klasse is een effect van die grootte met onbekend teken, symmetrisch van -1x tot 1x.
      waarde = (-1 + 2 * rng()) * k;
    } else return 0;
    return sd.richting === "hoger-beter" ? waarde : -waarde;
  }
  if (e.soort === "afgeleid" && e.afleiding) {
    const vars: Record<string, number> = {};
    for (const [naam, band] of Object.entries(e.afleiding.variabelen)) vars[naam] = trekBand(band, rng);
    return rekenFormule(h === "2030" ? e.afleiding.formule2030 : e.afleiding.formule2035, vars);
  }
  const band = e[h];
  return band ? trekBand(band, rng) : 0;
}

function deelverzamelingen(ids: string[]): string[][] {
  const uit: string[][] = [];
  for (let mask = 0; mask < 1 << ids.length; mask++) uit.push(ids.filter((_, i) => mask & (1 << i)));
  return uit;
}

export function berekenSubthema(kader: Kader, dossier: Dossier, opties: Opties = {}): SubthemaResultaat {
  const N = opties.iteraties ?? 1000;
  const seed = opties.seed ?? 20261030;
  const variant = opties.schaal ?? "p10p90";
  const waarschuwingen: string[] = [];

  const st = kader.subthemas.find((s) => s.id === dossier.subthema);
  if (!st) throw new Error(`Subthema ${dossier.subthema} ontbreekt in kader ${kader.thema}`);

  const subdoelen = st.subdoelen.filter((sd) => telMee(sd) && sd.id !== opties.zonderSubdoel);
  if (subdoelen.length === 0) throw new Error(`Subthema ${st.id} heeft geen subdoelen die meetellen`);
  if (variant === "p25p75" && subdoelen.some((sd) => !sd.schaalAlternatief))
    throw new Error("Schaalvariant p25p75 vraagt schaalAlternatief bij elk subdoel");
  const heeftKosten = st.subdoelen.some((sd) => sd.rol === "kosten");
  if (!heeftKosten) waarschuwingen.push("Geen kosten-subdoel in kader; kosten tellen niet mee in de pakketkeuze.");

  const runs: ScoringRun[] = dossier.scoringen.filter((r) => r.run.soort === "normaal");
  // H11.40: de spiegelrun telt mee als extra onzekerheid in de effecten (niet in groepseffecten of harde regels).
  const effectRuns: ScoringRun[] = [...runs, ...dossier.scoringen.filter((r) => r.run.soort === "spiegel")];
  if (runs.length === 0) throw new Error("Dossier heeft geen normale scoringsrun");

  const ids = dossier.maatregelen.map((m) => m.id);
  const idx = new Map(ids.map((id, i) => [id, i]));
  const huidig = new Set(dossier.maatregelen.filter((m) => m.onderdeelHuidigBeleid).map((m) => m.id));
  const groepen = kader.groepsindeling.groepen;
  // H11.34: groepen uit de extra indeling tellen mee voor de harde regel (6.2.1), niet voor de breedte.
  const extra = kader.groepsindeling.extraIndeling;
  const beschermd = [...groepen, ...(extra && extra.teltMeeVoorHardeRegel !== false ? extra.groepen : [])];

  // Samenvatten over runs: groepseffecten (mediaan), juridische strijdigheid (meerderheid, gelijk = strijdig),
  // conflicten (meerderheid van de runs, v1.10), overlap (hoogste factor), neveneffecten (mediaan per doel).
  const groepNetto = new Map<string, Map<string, number>>();
  const inkomenLaag = new Map<string, number>();
  const strijdig = new Set<string>();
  const conflicten = new Set<string>();
  const conflictRuns = new Map<string, Set<number | string>>();
  const overlap = new Map<string, number>();
  const neven = new Map<string, Map<string, number>>();
  const sleutel = (a: string, b: string) => [a, b].sort().join("|");

  for (const id of ids) {
    const perGroep = new Map<string, number>();
    for (const g of beschermd) {
      const vals = runs.map((r) => {
        const s = r.maatregelen.find((m) => m.id === id)?.groepseffecten.find((x) => x.groep === g.id)?.score;
        return s ? SCORE_WAARDE[s] : 0;
      });
      perGroep.set(g.id, mediaan(vals));
    }
    groepNetto.set(id, perGroep);
    inkomenLaag.set(
      id,
      mediaan(runs.map((r) => SCORE_WAARDE[r.maatregelen.find((m) => m.id === id)?.inkomenseffecten?.laag ?? "0"]))
    );

    const oordelen = runs.map((r) => r.maatregelen.find((m) => m.id === id)?.toetsen.juridisch);
    if (oordelen.filter((o) => o === "strijdig").length * 2 >= oordelen.length) strijdig.add(id);

    const perDoel = new Map<string, number[]>();
    for (const r of runs) {
      const m = r.maatregelen.find((x) => x.id === id);
      if (!m) {
        waarschuwingen.push(`Maatregel ${id} ontbreekt in run ${r.run.nummer}.`);
        continue;
      }
      for (const c of m.conflicteertMet ?? []) {
        const k = sleutel(id, c);
        conflictRuns.set(k, (conflictRuns.get(k) ?? new Set()).add(r.run.nummer));
      }
      for (const o of m.overlapMet ?? []) {
        const k = `${sleutel(id, o.maatregel)}|${o.subdoel}`;
        overlap.set(k, Math.max(overlap.get(k) ?? 0, Math.max(0, Math.min(1, o.factor))));
      }
      const doelen = new Map<string, number>();
      for (const n of m.neveneffecten ?? []) doelen.set(n.uitkomstdoel, n.score);
      for (const [check, doel] of Object.entries(CHECK_DOEL)) {
        const c = m.checks?.[check as keyof typeof CHECK_DOEL];
        if (c) doelen.set(doel, c.score);
      }
      for (const [doel, score] of doelen) perDoel.set(doel, [...(perDoel.get(doel) ?? []), score]);
    }
    const perUitkomst = new Map<string, number>();
    for (const [doel, scores] of perDoel) {
      // H11.6 (v1.2): neveneffecten tellen altijd; de scorer scoort alleen het deel dat geen subdoel al meet.
      while (scores.length < runs.length) scores.push(0);
      perUitkomst.set(doel, mediaan(scores));
    }
    neven.set(id, perUitkomst);
  }
  // Een conflict telt als een meerderheid van de normale runs het noemt; een los conflict uit één run is ruis (v1.10).
  for (const [k, rs] of conflictRuns) if (rs.size * 2 > runs.length) conflicten.add(k);
  // Een maatregel die voor zijn dekking een ander instrument nodig heeft, mag alleen samen met dat instrument (v1.10).
  const vereist = new Map(dossier.maatregelen.map((m) => [m.id, (m.dekking?.vereist ?? []).filter((x) => x !== m.id)]));
  // Een variant die een huidige maatregel vervangt (v1.10, H11.52e), is gescoord als de verandering ten opzichte van die
  // maatregel. In de berekening blijft de vervangen maatregel daarom staan; in het voorstel geldt hij als geschrapt.
  // Twee varianten van dezelfde maatregel sluiten elkaar uit.
  const vervangt = new Map(
    dossier.maatregelen
      .map((m): [string, string[]] => [m.id, [m.vervangt ?? []].flat().filter((h) => h !== m.id)])
      .filter(([, hs]) => hs.length)
  );
  for (const [a, hs] of vervangt) for (const [b, hs2] of vervangt) if (a < b && hs.some((h) => hs2.includes(h))) conflicten.add(sleutel(a, b));
  // Vaste conflicten uit de inventaris (v1.13) tellen altijd, los van de runs.
  for (const m of dossier.maatregelen) for (const c of m.conflicteertMet ?? []) if (c !== m.id) conflicten.add(sleutel(m.id, c));
  const rekenSet = (set: string[]) => {
    const extra = set.flatMap((id) => vervangt.get(id) ?? []).filter((h) => !set.includes(h));
    return extra.length ? [...set, ...new Set(extra)] : set;
  };
  // H11.55 (v1.11): een geschrapte regeling met afbouw telt per horizon nog voor het deel dat nog niet is afgebouwd.
  const afbouwJaren = new Map(
    dossier.maatregelen
      .filter((m) => m.afbouw && m.onderdeelHuidigBeleid)
      .map((m) => {
        const jaren = m.afbouw!.jaren ?? AFBOUW_STANDAARD_JAREN;
        if (!(jaren > 0)) throw new Error(`Maatregel ${m.id}: afbouw.jaren moet groter dan 0 zijn (${jaren})`);
        return [m.id, jaren];
      })
  );
  const afbouwRest = new Map(
    [...afbouwJaren].map(([id, jaren]) => [id, HORIZONNEN.map((h) => 1 - Math.min(1, (Number(h) - AFBOUW_VANAF) / jaren))])
  );
  const VOL = HORIZONNEN.map(() => 1);
  /** Maatregelen die in de berekening meetellen, met hun gewicht per horizon. */
  const gewogen = (voorstelSet: string[]): [string, number[]][] => {
    const set = rekenSet(voorstelSet);
    const rest = [...afbouwRest].filter(([id]) => !set.includes(id));
    return [...set.map((id): [string, number[]] => [id, VOL]), ...rest];
  };
  const gemiddeldGewicht = (w: number[]) => w.reduce((a, b) => a + b, 0) / w.length;

  // Trekkingen (gemeenschappelijk voor alle pakketten, zodat verschillen zuiver zijn).
  const rng = maakRng(seed);
  const S = subdoelen.length;
  const M = ids.length;
  const basis: number[][][] = [];
  const eff: number[][][][] = [];
  const kost: number[][] = [];
  const nevenU: number[][] = [];
  for (let i = 0; i < N; i++) {
    const gedeeldEffect = rng();
    const gedeeldKosten = rng();
    const mix = (g: number) => GEDEELDE_ONZEKERHEID * g + (1 - GEDEELDE_ONZEKERHEID) * rng();
    basis.push(subdoelen.map((sd) => HORIZONNEN.map((h) => binnenBereik(trekBand(sd.basislijn![h], rng), sd))));
    eff.push(
      ids.map((id) => {
        const run = effectRuns[Math.floor(rng() * effectRuns.length)];
        const m = run.maatregelen.find((x) => x.id === id);
        return subdoelen.map((sd) => {
          const e = m?.effecten.find((x) => x.subdoel === sd.id);
          return HORIZONNEN.map((h) => (e ? trekEffect(e, sd, h, rng, gedeeldEffect) : 0));
        });
      })
    );
    // H11.58: geschatte kosten delen een deel van hun kwantiel en worden bij een brede band in log-ruimte getrokken.
    kost.push(dossier.maatregelen.map((m) => (m.kostenStatus === "geschat" ? trekKosten(m.kosten, mix(gedeeldKosten)) : trekBand(m.kosten, rng))));
    nevenU.push(ids.map(() => 2 * mix(gedeeldEffect)));
  }

  /** Trekt hoogstens `grootte` af van wat er van effect k nog over is, met het teken van dat effect. */
  function aftrek(rest: number[], k: number, grootte: number): number {
    const d = Math.sign(rest[k]) * Math.min(grootte, Math.abs(rest[k]));
    rest[k] -= d;
    return d;
  }

  function effectSom(i: number, voorstelSet: string[], s: number, h: number): number {
    const lijst = gewogen(voorstelSet);
    const set = lijst.map(([id]) => id);
    const waarden = lijst.map(([id, w]) => eff[i][idx.get(id)!][s][h] * w[h]);
    let som = waarden.reduce((a, b) => a + b, 0);
    // Elk effect wordt over alle paren samen hoogstens één keer volledig afgetrokken (v1.10); anders keert
    // meervoudige overlap het teken om en lijkt schrappen van een gunstige maatregel een verbetering.
    const rest = [...waarden];
    for (let a = 0; a < set.length; a++)
      for (let b = a + 1; b < set.length; b++) {
        const f = overlap.get(`${sleutel(set[a], set[b])}|${subdoelen[s].id}`);
        if (!f) continue;
        som -= aftrek(rest, Math.abs(waarden[a]) < Math.abs(waarden[b]) ? a : b, f * Math.min(Math.abs(waarden[a]), Math.abs(waarden[b])));
      }
    return som;
  }

  const huidigLijst = ids.filter((id) => huidig.has(id));
  const effHuidig = Array.from({ length: N }, (_, i) =>
    subdoelen.map((_, s) => HORIZONNEN.map((_, h) => effectSom(i, huidigLijst, s, h)))
  );

  function subdoelScores(i: number, set: string[], begrens = true): number[] {
    return subdoelen.map((sd, s) => {
      const per = HORIZONNEN.map((_, h) => {
        const waarde = binnenBereik(basis[i][s][h] - effHuidig[i][s][h] + effectSom(i, set, s, h), sd);
        return schaalScore(waarde, sd, variant, begrens);
      });
      return per.reduce((a, b) => a + b, 0) / per.length;
    });
  }

  // H11.60 (v1.14): een kostendeel dat afhangt van een andere maatregel telt naar rato van diens aanwezigheid.
  const afhankelijk = new Map(dossier.maatregelen.filter((m) => m.kostenAfhankelijkVan).map((m) => [m.id, m.kostenAfhankelijkVan!]));
  const totaalKosten = (i: number, set: string[]) => {
    const g = gewogen(set);
    const aanwezig = new Map(g.map(([id, w]) => [id, gemiddeldGewicht(w)]));
    return g.reduce((a, [id, w]) => {
      const af = afhankelijk.get(id);
      const terug = af ? -af.mlnPerJaar * (1 - (aanwezig.get(af.id) ?? 0)) : 0;
      return a + (kost[i][idx.get(id)!] + terug) * gemiddeldGewicht(w);
    }, 0);
  };
  const kostenPerHh = (i: number, set: string[]) =>
    ((totaalKosten(i, set) - totaalKosten(i, huidigLijst)) * 1e6) / kader.huishoudens.aantal;

  // H11.45 (v1.6): overlap geldt ook voor neveneffecten. Per paar de hoogste overlapfactor over de subdoelen,
  // toegepast per uitkomstdoel dat beide maatregelen raken: bij gelijk teken telt het kleinste effect voor die factor niet mee.
  const paarOverlap = new Map<string, number>();
  for (const [k, f] of overlap) {
    const paar = k.slice(0, k.lastIndexOf("|"));
    paarOverlap.set(paar, Math.max(paarOverlap.get(paar) ?? 0, f));
  }
  // H11.56 en v1.13: de pakketwaarde is de som van de onderdelen; een bijeffect telt als een effect van dezelfde
  // grootte op één onderdeel, dus zonder deling.
  const onderdelen = subdoelen.length + (heeftKosten ? 1 : 0);
  function nevenSom(i: number, voorstelSet: string[]): number {
    const lijst = gewogen(voorstelSet);
    const set = lijst.map(([id]) => id);
    const rest = new Map<string, number[]>();
    const w = lijst.map(([id, g]) => {
      const u = nevenU[i][idx.get(id)!] * gemiddeldGewicht(g);
      return new Map([...neven.get(id)!].map(([doel, score]) => [doel, bijeffectPunten(score) * u]));
    });
    let som = w.reduce((a, m) => a + [...m.values()].reduce((x, y) => x + y, 0), 0);
    for (let a = 0; a < set.length; a++)
      for (let b = a + 1; b < set.length; b++) {
        const f = paarOverlap.get(sleutel(set[a], set[b]));
        if (!f) continue;
        for (const [doel, wa] of w[a]) {
          const wb = w[b].get(doel);
          if (wb === undefined || wa * wb <= 0) continue;
          if (!rest.has(doel)) rest.set(doel, w.map((m) => m.get(doel) ?? 0));
          som -= aftrek(rest.get(doel)!, Math.abs(wa) < Math.abs(wb) ? a : b, f * Math.min(Math.abs(wa), Math.abs(wb)));
        }
      }
    return som;
  }
  const nevenHuidig = Array.from({ length: N }, (_, i) => nevenSom(i, huidigLijst));

  function pakketwaarde(i: number, set: string[]): number {
    const scores = subdoelScores(i, set, opties.begrensPakket === true);
    if (heeftKosten) scores.push(50 - (kostenPerHh(i, set) / KOSTEN_EURO_PER_50_PUNTEN) * 50);
    // v1.13: som, niet gemiddelde. Eén punt is één punt op de meetlat van één doel; de keuze verandert niet.
    const som = scores.reduce((a, b) => a + b, 0);
    return som + nevenSom(i, set) - nevenHuidig[i];
  }

  function groepsVerschil(voorstelSet: string[], lijst = groepen): { groep: string; netto: number }[] {
    const set = rekenSet(voorstelSet);
    return lijst.map((g) => {
      let n = 0;
      for (const id of set) if (!huidig.has(id)) n += groepNetto.get(id)!.get(g.id)!;
      for (const id of huidigLijst) if (!set.includes(id)) n -= groepNetto.get(id)!.get(g.id)!;
      return { groep: g.id, netto: Math.max(-2, Math.min(2, n)) };
    });
  }

  // Kandidaten en harde regels.
  let kandidaten: string[][];
  // v1.17: de sleutel van het vaste pakket zoals het werkelijk wordt doorgerekend (met bevroren maatregelen erbij),
  // zodat controle, varianten en marges het terugvinden, ook als het voorstel een bevroren regeling vervangt.
  let vastSleutel = opties.vastPakket ? [...opties.vastPakket].sort().join("|") : null;
  if (opties.vastPakket) kandidaten = [huidigLijst, opties.vastPakket];
  else if (M <= VOLLEDIG_ZOEKEN_MAX) kandidaten = deelverzamelingen(ids);
  else {
    if (!dossier.pakketten?.length) throw new Error(`Meer dan ${VOLLEDIG_ZOEKEN_MAX} maatregelen zonder vooraf samengestelde pakketten`);
    // v1.13: een pakket uit een bron is meestal een aanpassing van het huidige beleid, geen vervanging ervan. Elk pakket
    // telt daarom ook als aanvulling: huidig beleid plus het pakket, zonder de huidige maatregelen die ermee conflicteren.
    const aanvulling = (pakket: string[]) => [
      ...pakket,
      ...huidigLijst.filter((h) => !pakket.includes(h) && !pakket.some((p) => conflicten.has(sleutel(h, p)) || vervangt.get(p)?.includes(h))),
    ];
    // Een pakket dat een variant noemt naast de huidige maatregel die hij vervangt, bedoelt de variant (H11.52e, v1.14).
    const pakketten = dossier.pakketten.map((p) => p.maatregelIds.filter((id) => !p.maatregelIds.some((v) => vervangt.get(v)?.includes(id))));
    const alle = [huidigLijst, ...pakketten, ...pakketten.map(aanvulling)];
    kandidaten = [...new Map(alle.map((k) => [[...k].sort().join("|"), k])).values()];
  }
  // H11.46 (v1.6): maatregelen met onbekende kosten blijven in elk pakket in de stand van het huidige beleid.
  // H11.54 (v1.11): net zo voor maatregelen waarvan het hoofddoel buiten het subthema ligt.
  const kostenOnbekend = new Set(dossier.maatregelen.filter((m) => m.kostenStatus === "onbekend").map((m) => m.id));
  const buitenBeoordeling = dossier.maatregelen.filter((m) => m.doelBuitenSubthema).map((m) => m.id);
  // 6.2 regel 2 (v1.14): wat hoger recht verplicht, schrapt of wijzigt het voorstel niet.
  const verplicht = dossier.maatregelen.filter((m) => m.verplichtDoor && m.onderdeelHuidigBeleid).map((m) => m.id);
  // Een variant van een bevroren maatregel (H11.52e) is ook bevroren; anders zou de variant hem alsnog wijzigen.
  const bevroren = new Set([...kostenOnbekend, ...buitenBeoordeling, ...verplicht]);
  for (const [v, hs] of vervangt) if (hs.some((h) => bevroren.has(h))) bevroren.add(v);
  if (bevroren.size) {
    const vast = (set: string[]) => [
      ...set.filter((id) => !bevroren.has(id)),
      ...huidigLijst.filter((id) => bevroren.has(id)),
    ];
    const uniek = new Map(kandidaten.map(vast).map((k) => [[...k].sort().join("|"), k]));
    kandidaten = [...uniek.values()];
    if (opties.vastPakket) vastSleutel = [...vast(opties.vastPakket)].sort().join("|");
  }
  if (kostenOnbekend.size) waarschuwingen.push(`Kosten onbekend, stand vast op huidig beleid: ${[...kostenOnbekend].join(", ")}.`);
  if (verplicht.length) waarschuwingen.push(`Verplicht door hoger recht, stand vast op huidig beleid: ${verplicht.join(", ")}.`);
  if (buitenBeoordeling.length)
    waarschuwingen.push(`Hoofddoel buiten het subthema, stand vast op huidig beleid: ${buitenBeoordeling.join(", ")}.`);
  const uitgesloten: { maatregelIds: string[]; reden: string }[] = [];
  function redenVan(set: string[]): string | null {
    const zelfdeAlsHuidig = set.length === huidigLijst.length && set.every((id) => huidig.has(id));
    if (zelfdeAlsHuidig) return null;
    for (const id of set) {
      const mist = vereist.get(id)?.find((x) => !set.includes(x));
      if (mist) return `dekking: ${id} vereist ${mist}`;
    }
    const nieuwStrijdig = set.find((id) => strijdig.has(id) && !huidig.has(id));
    if (nieuwStrijdig) return `strijdig met hoger recht: ${nieuwStrijdig}`;
    for (let a = 0; a < set.length; a++)
      for (let b = a + 1; b < set.length; b++)
        // H6.2 regel 4: een conflict tussen twee maatregelen die al allebei huidig beleid zijn, is een gegeven; het voorstel mag geen nieuw conflict toevoegen.
        if (conflicten.has(sleutel(set[a], set[b])) && !(huidig.has(set[a]) && huidig.has(set[b]))) return `conflict: ${set[a]} en ${set[b]}`;
    const kwetsbaar = groepsVerschil(set, beschermd).find((g) => g.netto <= -2 && beschermd.find((x) => x.id === g.groep)?.kwetsbaar);
    if (kwetsbaar) return `kwetsbare groep ${kwetsbaar.groep} gaat er sterk op achteruit`;
    // Methodiek H11.13: de laagste inkomensgroep geldt altijd als kwetsbaar.
    let laag = 0;
    const rs = rekenSet(set);
    for (const id of rs) if (!huidig.has(id)) laag += inkomenLaag.get(id)!;
    for (const id of huidigLijst) if (!rs.includes(id)) laag -= inkomenLaag.get(id)!;
    if (laag <= -2) return "laagste inkomensgroep gaat er sterk op achteruit";
    return null;
  }
  const geldig = kandidaten.filter((set) => {
    const reden = redenVan(set);
    if (reden) uitgesloten.push({ maatregelIds: set, reden });
    return !reden;
  });

  // Keuze: hoogste voorzichtige verbetering ten opzichte van huidig beleid.
  const waardeHuidig = Array.from({ length: N }, (_, i) => pakketwaarde(i, huidigLijst));
  const kandidaatScores: { maatregelIds: string[]; voorzichtig: number; verwacht: number }[] = [];
  let vastScore: { voorzichtig: number; verwacht: number } | null = null;
  let beste = huidigLijst;
  let besteVoorzichtig = 0;
  let besteKosten = 0;
  function beoordeel(set: string[]): boolean {
    const d = Array.from({ length: N }, (_, i) => pakketwaarde(i, set) - waardeHuidig[i]);
    const voorzichtig = percentiel(d, VOORZICHTIG_PERCENTIEL);
    kandidaatScores.push({ maatregelIds: set, voorzichtig, verwacht: mediaan(d) });
    if (vastSleutel && [...set].sort().join("|") === vastSleutel) vastScore = { voorzichtig, verwacht: mediaan(d) };
    const kosten = mediaan(Array.from({ length: N }, (_, i) => kostenPerHh(i, set)));
    if (voorzichtig > besteVoorzichtig + 1e-9 || (Math.abs(voorzichtig - besteVoorzichtig) <= 1e-9 && kosten < besteKosten)) {
      beste = set;
      besteVoorzichtig = voorzichtig;
      besteKosten = kosten;
      return true;
    }
    return false;
  }
  for (const set of geldig) beoordeel(set);

  // H11.42: bij vooraf samengestelde pakketten ook lokaal zoeken: vanuit het beste pakket één maatregel erbij of eraf,
  // zolang de voorzichtige verbetering stijgt. Zo blijft "huidig beleid plus of min één maatregel" niet onbekeken.
  if (M > VOLLEDIG_ZOEKEN_MAX && !opties.vastPakket) {
    const gezien = new Set(kandidaten.map((k) => [...k].sort().join("|")));
    for (let stap = 0; stap < 15; stap++) {
      let verbeterd = false;
      const vertrek = beste;
      for (const id of ids) {
        if (bevroren.has(id)) continue;
        const set = vertrek.includes(id) ? vertrek.filter((x) => x !== id) : [...vertrek, id];
        const k = [...set].sort().join("|");
        if (gezien.has(k)) continue;
        gezien.add(k);
        if (redenVan(set)) continue;
        if (beoordeel(set)) verbeterd = true;
      }
      if (!verbeterd) break;
    }
  }

  // In het voorstel geldt een vervangen huidige maatregel als geschrapt (H11.52e); de berekening blijft gelijk.
  beste = beste.filter((id) => ![...beste].some((v) => vervangt.get(v)?.includes(id)));
  const gemiddeld = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const achterstand = Array.from({ length: N }, (_, i) => pakketwaarde(i, beste) - waardeHuidig[i]);
  const scoreHuidig = Array.from({ length: N }, (_, i) => subdoelScores(i, huidigLijst));
  const scoreAi = Array.from({ length: N }, (_, i) => subdoelScores(i, beste));
  const thHuidig = scoreHuidig.map(gemiddeld);
  const thAi = scoreAi.map(gemiddeld);
  // Verschil zonder begrenzing: ook verbetering buiten de schaal telt (H11.15).
  const ongebondenHuidig = Array.from({ length: N }, (_, i) => gemiddeld(subdoelScores(i, huidigLijst, false)));
  const verschil = verdeling(
    Array.from({ length: N }, (_, i) => gemiddeld(subdoelScores(i, beste, false)) - ongebondenHuidig[i])
  );

  // Voorcheck (v1.14): een subdoel ver voorbij het beste tiende van Europa wijst meestal op opgestapelde effecten.
  // v1.17: gemeten vanaf het hoogste van 100 en de huidige stand; staat Nederland al voorbij de schaal, dan zegt een
  // score boven 110 op zich niets over opgestapelde effecten (pilot bestaanszekerheid, armoedekloof nu 106).
  subdoelen.forEach((sd, s) => {
    const m = mediaan(Array.from({ length: N }, (_, i) => subdoelScores(i, beste, false)[s]));
    const nu = mediaan(Array.from({ length: N }, (_, i) => subdoelScores(i, huidigLijst, false)[s]));
    if (m > Math.max(100, nu) + 10)
      waarschuwingen.push(`Subdoel ${sd.id} komt in het voorstel onbegrensd op ${Math.round(m)} (huidig beleid ${Math.round(nu)}): controleer samenloop van effecten.`);
  });

  const nuScores = subdoelen.map((sd) => (sd.huidig ? schaalScore(sd.huidig.waarde, sd, variant) : null));
  const nu = nuScores.every((x) => x !== null) ? gemiddeld(nuScores as number[]) : null;

  const perGroep = groepsVerschil(beste);
  const totaal = groepen.reduce((a, g) => a + g.aantalPersonen, 0) || 1;
  const aandeel = (f: (n: number) => boolean) =>
    perGroep.reduce((a, g) => a + (f(g.netto) ? groepen.find((x) => x.id === g.groep)!.aantalPersonen : 0), 0) / totaal;

  // Bewijskwaliteit: aandeel direct gemeten of afgeleide effecten bij de maatregelen die het voorstel verandert.
  const veranderd = new Set([...beste.filter((id) => !huidig.has(id)), ...huidigLijst.filter((id) => !beste.includes(id))]);
  const bekeken = veranderd.size ? veranderd : new Set(ids);
  const meetellend = new Set(subdoelen.map((sd) => sd.id));
  let gekwantificeerd = 0;
  let effectenTotaal = 0;
  for (const r of runs)
    for (const m of r.maatregelen)
      if (bekeken.has(m.id))
        for (const e of m.effecten) {
          // Alleen effecten op meetellende subdoelen (geen kostenrij of context) bepalen het bewijslabel (v1.10).
          if (!meetellend.has(e.subdoel)) continue;
          effectenTotaal++;
          if (telAlsBewijs(e)) gekwantificeerd++;
        }
  const aandeelBewijs = effectenTotaal ? gekwantificeerd / effectenTotaal : 0;

  const resultaat: SubthemaResultaat = {
    thema: kader.thema,
    subthema: st.id,
    iteraties: N,
    seed,
    nu,
    huidigBeleid: verdeling(thHuidig),
    aiVoorstel: verdeling(thAi),
    verschil,
    verschilAantoonbaar: verschil.p10 > 0 || verschil.p90 < 0,
    beleidsscore: verdeling(achterstand.map((a) => Math.max(0, Math.min(100, 100 - a)))),
    achterstand: verdeling(achterstand),
    maat: "som",
    onderdelen,
    duiding: "geen",
    voorstel: {
      maatregelIds: beste,
      toegevoegd: beste.filter((id) => !huidig.has(id)),
      geschrapt: huidigLijst.filter((id) => !beste.includes(id)),
      afgebouwd: huidigLijst
        .filter((id) => !beste.includes(id) && afbouwRest.has(id) && !rekenSet(beste).includes(id))
        .map((id) => ({ id, jaren: afbouwJaren.get(id)! })),
    },
    kostenPerHuishouden: verdeling(Array.from({ length: N }, (_, i) => kostenPerHh(i, beste))),
    breedte: { positief: aandeel((n) => n > 0), negatief: aandeel((n) => n < 0), neutraal: aandeel((n) => n === 0), perGroep },
    subdoelen: subdoelen.map((sd, s) => ({
      id: sd.id,
      nu: nuScores[s],
      huidigBeleid: verdeling(scoreHuidig.map((x) => x[s])),
      aiVoorstel: verdeling(scoreAi.map((x) => x[s])),
    })),
    robuust: null,
    gevoeligheid: [],
    controle: null,
    bewijs: { aandeelGekwantificeerd: aandeelBewijs, label: aandeelBewijs >= 0.6 ? "sterk" : aandeelBewijs >= 0.3 ? "gemiddeld" : "zwak" },
    aantalPakkettenBekeken: kandidaatScores.length,
    kandidaten: [...kandidaatScores].sort((a, b) => b.verwacht - a.verwacht).slice(0, 15),
    uitgesloten,
    buitenBeoordeling,
    waarschuwingen: [...new Set(waarschuwingen)],
    vastPakketScore: vastScore,
  };

  if (opties.gevoeligheid !== false) {
    const varianten: { naam: string; opties: Opties }[] = [];
    if (st.subdoelen.filter(telMee).every((sd) => sd.schaalAlternatief))
      varianten.push({ naam: "schaal P25-P75", opties: { schaal: "p25p75" } });
    else resultaat.waarschuwingen.push("Gevoeligheid schaal P25-P75 niet mogelijk: schaalAlternatief ontbreekt.");
    if (subdoelen.length > 1)
      for (const sd of subdoelen) varianten.push({ naam: `zonder subdoel ${sd.id}`, opties: { zonderSubdoel: sd.id } });
    // Robuust (v1.5, H11.43): in elke variant blijft het voorstel beter dan huidig beleid en grotendeels hetzelfde.
    const wijziging = (set: string[]) =>
      new Set([...set.filter((id) => !huidig.has(id)).map((id) => `+${id}`), ...huidigLijst.filter((id) => !set.includes(id)).map((id) => `-${id}`)]);
    const hoofd = wijziging(beste);
    for (const v of varianten) {
      const r = berekenSubthema(kader, dossier, { ...opties, ...v.opties, gevoeligheid: false, controle: false });
      const w = wijziging(r.voorstel.maatregelIds);
      const unie = new Set([...hoofd, ...w]);
      const overlap = unie.size ? [...hoofd].filter((x) => w.has(x)).length / unie.size : 1;
      resultaat.gevoeligheid.push({ variant: v.naam, voorstel: r.voorstel.maatregelIds, overlap, beter: r.achterstand.p50 > 0 || hoofd.size === 0 });
    }
    resultaat.robuust = resultaat.gevoeligheid.every((g) => g.beter && g.overlap >= 0.5);
  }

  // Controle op toevalstreffer: het gekozen pakket opnieuw beoordelen met onafhankelijke trekkingen.
  if (opties.controle !== false && !opties.vastPakket && resultaat.voorstel.toegevoegd.length + resultaat.voorstel.geschrapt.length > 0) {
    const r = berekenSubthema(kader, dossier, { ...opties, seed: seed + 7919, vastPakket: beste, gevoeligheid: false, controle: false });
    const k = r.vastPakketScore ?? null;
    resultaat.controle = k ? { voorzichtig: k.voorzichtig, verwacht: k.verwacht } : null;
    if (!k || k.voorzichtig <= 0) {
      resultaat.verschilAantoonbaar = false;
      resultaat.waarschuwingen.push("Controle met nieuwe trekkingen: het voorstel is daar niet met voldoende zekerheid beter; verschil niet aantoonbaar.");
    }
  }
  resultaat.duiding = duidingVan(resultaat.controle?.voorzichtig ?? null);

  return resultaat;
}

/**
 * Waar de achterstand vandaan komt (H10, uitleg bij de beleidsscore): het gekozen pakket opnieuw doorgerekend
 * zonder neveneffecten en checks, en daarna ook zonder kosten. De verschillen in mediane achterstand zijn het deel
 * uit bijeffecten en uit kosten; de rest komt uit de meetcijfers (subdoelen). Verandert de keuze niet.
 */
export function uitsplitsing(
  kader: Kader,
  dossier: Dossier,
  voorstel: string[],
  opties: Opties = {}
): { totaal: number; meetcijfers: number; kosten: number; bijeffecten: number } {
  const opt: Opties = { ...opties, gevoeligheid: false, controle: false, vastPakket: voorstel };
  const ach = (d: Dossier) => berekenSubthema(kader, d, opt).achterstand.p50;
  const zonderNeven: Dossier = structuredClone(dossier);
  for (const r of zonderNeven.scoringen) for (const m of r.maatregelen) { m.neveneffecten = []; m.checks = {}; }
  const zonderKosten: Dossier = structuredClone(zonderNeven);
  for (const m of zonderKosten.maatregelen) { m.kosten = { waarde: 0 }; delete m.kostenAfhankelijkVan; }
  const totaal = ach(dossier);
  const a = ach(zonderNeven);
  const b = ach(zonderKosten);
  return { totaal, meetcijfers: b, kosten: a - b, bijeffecten: totaal - a };
}

/**
 * Vaste modelvarianten (v1.16, H11.63): het gekozen pakket opnieuw doorgerekend met subdoelen begrensd op de schaal
 * (het deel voorbij het beste tiende van Europa telt niet), en zonder bijeffecten. Zo komen terugkerende vragen van
 * toetsers uit de data in plaats van uit een eigen herberekening. Verandert de keuze niet.
 */
export function varianten(
  kader: Kader,
  dossier: Dossier,
  voorstel: string[],
  opties: Opties = {}
): { begrensd: { achterstand: Verdeling; voorzichtig: number | null; duiding: Duiding }; zonderBijeffecten: { achterstand: Verdeling } } {
  const opt: Opties = { ...opties, gevoeligheid: false, controle: false, vastPakket: voorstel };
  const voorzichtigVan = (r: SubthemaResultaat) => r.vastPakketScore?.voorzichtig ?? null;
  const b = berekenSubthema(kader, dossier, { ...opt, begrensPakket: true });
  const zonderNeven: Dossier = structuredClone(dossier);
  for (const r of zonderNeven.scoringen) for (const m of r.maatregelen) { m.neveneffecten = []; m.checks = {}; }
  const z = berekenSubthema(kader, zonderNeven, opt);
  const vb = voorzichtigVan(b);
  return { begrensd: { achterstand: b.achterstand, voorzichtig: vb, duiding: duidingVan(vb) }, zonderBijeffecten: { achterstand: z.achterstand } };
}

/** Een maatregel staat "op het randje" (v1.16, H11.64) als zijn marge kleiner is dan één klein bijeffect (2 punten). */
export const MARGE_RANDJE = BIJEFFECT_STAP[1] * 100;

/**
 * Marge per wijziging van het voorstel (v1.16, H11.64): hoeveel de voorzichtige verbetering daalt als een toegevoegde
 * maatregel eruit gaat of een geschrapte maatregel terugkomt. Dat is het extra nadeel dat de maatregel kan dragen
 * voordat hij uit het pakket valt (de omslagpunt-proef van huur, 2026-11-17). Null als de verandering een harde regel
 * of een vereiste dekking schendt; dan is de keuze geen afweging.
 */
export function marges(
  kader: Kader,
  dossier: Dossier,
  voorstel: Pakket,
  opties: Opties = {}
): { id: string; wijziging: "toegevoegd" | "geschrapt"; marge: number | null; randje: boolean; reden?: string }[] {
  const opt: Opties = { ...opties, gevoeligheid: false, controle: false };
  const voorzichtig = (set: string[]): { v: number | null; reden?: string } => {
    const r = berekenSubthema(kader, dossier, { ...opt, vastPakket: set });
    if (r.vastPakketScore) return { v: r.vastPakketScore.voorzichtig };
    return { v: null, reden: r.uitgesloten.find((u) => u.maatregelIds.length === set.length && u.maatregelIds.every((id) => set.includes(id)))?.reden };
  };
  const basis = voorzichtig(voorstel.maatregelIds).v;
  const uit: ReturnType<typeof marges> = [];
  const lijst: [string, "toegevoegd" | "geschrapt", string[]][] = [
    ...voorstel.toegevoegd.map((id): [string, "toegevoegd", string[]] => [id, "toegevoegd", voorstel.maatregelIds.filter((x) => x !== id)]),
    ...voorstel.geschrapt.map((id): [string, "geschrapt", string[]] => [id, "geschrapt", [...voorstel.maatregelIds, id]]),
  ];
  // Een geschrapte maatregel die een variant in het voorstel vervangt (H11.52e), is geen losse keuze.
  const variantVan = (id: string) => dossier.maatregelen.find((m) => voorstel.maatregelIds.includes(m.id) && [m.vervangt ?? []].flat().includes(id))?.id;
  for (const [id, wijziging, set] of lijst) {
    const v = wijziging === "geschrapt" ? variantVan(id) : undefined;
    if (v) {
      uit.push({ id, wijziging, marge: null, randje: false, reden: `vervangen door variant ${v}` });
      continue;
    }
    const a = voorzichtig(set);
    const marge = basis === null || a.v === null ? null : basis - a.v;
    uit.push({ id, wijziging, marge, randje: marge !== null && marge < MARGE_RANDJE, ...(a.reden ? { reden: a.reden } : {}) });
  }
  return uit;
}
