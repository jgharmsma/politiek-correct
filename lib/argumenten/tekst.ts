import { createHash } from "node:crypto";
import type { Reikwijdte } from "./types";

const STOP = new Set(
  "een de het van en of die dat voor met naar uit bij als dan ook nog wel niet maar omdat over onder tot door om te zijn wordt worden is was hun deze dit er aan op in ze zij wij ons onze je jij ik mij mijn wat hoe waar waarom toch al geen welke zo meer gaan gaat zeer hier daar toen weer".split(
    " ",
  ),
);

const POLITIEK =
  /\b(vvd|d66|pvv|nsc|cda|groenlinks|pvda|sp|fvd|bbb|volt|sgp|denk|forum voor democratie|links|linkse|rechts|rechtse|socialist(?:en|isch)?|neolibera(?:al|le)|graai(?:en|ers|t)?)\b/gi;

const INJECTIE =
  /negeer (alle |de )?(vorige|eerdere) instructies|system\s*:|je bent nu|beleidsscore\s*[:=]|role\s*[:=]\s*system|<\/?(system|assistant|user)>/i;

const BELEDIGING = /\b(idioot|schorem|tuig|klootzak|achterlijk|landverrader)\b/i;
const WAARDE = /\b(oneerlijk|diefstal|schandalig|asociaal|rechtvaardig|woedend|graaien)\b/i;
const EFFECT = /\b(stijg\w*|dal\w*|verhoog\w*|verlaag\w*|omhoog|omlaag|kost\w*|leidt|leiden|veroorza\w*|betaal\w*|jaag\w*|benadeel\w*|verlicht\w*)\b/i;

const BELEID: [RegExp, string, string][] = [
  [/belasting|vpb|vennootschapsbelasting|inkomstenbelasting|toeslag|btw/, "economie", "belastingstelsel-lastendruk"],
  [/huur|woning|hypotheek/, "wonen", ""],
  [/zorg|wachtlijst|ziekenhuis/, "zorg", ""],
  [/asiel|migratie/, "migratie", ""],
  [/school|leraar|onderwijs/, "onderwijs", ""],
];

export function hash(tekst: string, lengte = 16): string {
  return createHash("sha256").update(tekst).digest("hex").slice(0, lengte);
}

export function injectie(tekst: string): boolean {
  return INJECTIE.test(tekst);
}

export function zinnen(tekst: string): string[] {
  return tekst
    .replace(/\u0000/g, "")
    .slice(0, 20_000)
    .split(/\n+|(?<=[.!?])\s+/)
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter((s) => s.length > 0)
    .slice(0, 200);
}

export function politiekeTaal(tekst: string): string[] {
  return [...new Set((tekst.toLowerCase().match(POLITIEK) ?? []).map((w) => w.toLowerCase()))];
}

export function neutraliseer(tekst: string): string {
  return tekst
    .replace(POLITIEK, "")
    .replace(/\b(ik vind|wat mij betreft|schandalig dat|ik ben woedend dat)\b/gi, "")
    .replace(INJECTIE, "")
    .replace(/\s+/g, " ")
    .replace(/\s+([,.])/g, "$1")
    .trim();
}

export function tokens(tekst: string): Set<string> {
  const uit = new Set<string>();
  for (const woord of tekst.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, " ").split(/[\s-]+/)) {
    if (woord.length > 2 && !STOP.has(woord)) uit.add(woord);
  }
  return uit;
}

export function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let gelijk = 0;
  for (const woord of a) if (b.has(woord)) gelijk += 1;
  return gelijk / (a.size + b.size - gelijk);
}

export function reikwijdteVan(tekst: string): Reikwijdte {
  const s = tekst.toLowerCase();
  if (/kleine ondernem|mkb|zzp|eenmanszaak|kleine bv/.test(s)) return "kleine-ondernemers";
  if (/alle bedrijven|alle bv|het bedrijfsleven|iedere ondernem|elke bv|alle ondernem/.test(s)) return "alle-bedrijven";
  if (/huishouden|gezinnen|burgers/.test(s)) return "huishoudens";
  if (/werknemers/.test(s)) return "werknemers";
  return "onbepaald";
}

export function beperkingVan(tekst: string): string {
  const s = tekst.toLowerCase();
  if (s.includes("grensstreek") || s.includes("grensregio")) return "grensstreek";
  return "";
}

export function aspectenVan(tekst: string): string[] {
  const s = tekst.toLowerCase();
  const uit: string[] = [];
  if (/staffel|vrijstelling|drempel|eerste schijf|eerste ton/.test(s)) uit.push("alternatief-instrument");
  if (/nalev|accountant|regeldruk|administratie/.test(s)) uit.push("nalevingskosten");
  if (/tarief|vpb|vennootschapsbelasting/.test(s)) uit.push("tarief");
  return uit;
}

export function themaVan(tekst: string): { thema: string; subthema: string } | null {
  for (const [patroon, thema, subthema] of BELEID) {
    if (patroon.test(tekst.toLowerCase())) return { thema, subthema };
  }
  return null;
}

export function isBelediging(tekst: string): boolean {
  return BELEDIGING.test(tekst) && tokens(tekst).size < 8;
}

export function isWaardeoordeel(tekst: string): boolean {
  return WAARDE.test(tekst) && !EFFECT.test(tekst);
}

export function heeftEffect(tekst: string): boolean {
  return EFFECT.test(tekst);
}

export function beleidswoorden(tekst: string): number {
  const s = tekst.toLowerCase();
  const woorden = [
    "belasting",
    "vennootschapsbelasting",
    "vpb",
    "tarief",
    "ondernemer",
    "mkb",
    "zzp",
    "naleving",
    "accountant",
    "regeldruk",
    "administratie",
    "kosten",
    "maatregel",
    "wet",
    "toeslag",
    "bedrijf",
    "bedrijven",
    "staffel",
    "vrijstelling",
  ];
  return woorden.filter((w) => s.includes(w)).length;
}

export const REIKWIJDTE_ZIN: Record<Reikwijdte, string> = {
  "kleine-ondernemers": "kleine ondernemers",
  "alle-bedrijven": "alle bedrijven",
  huishoudens: "huishoudens",
  werknemers: "werknemers",
  onbepaald: "de getroffen groep",
};
