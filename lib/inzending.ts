// Ideeën insturen via de website (methodiek H11.66, v1.17.1). Alleen server-side gebruiken.
//
// Een inzending gaat als één JSON-regel naar `${PC_DATA_DIR}/inzendingen.jsonl` (standaard ./data). Er wordt geen
// IP-adres, e-mailadres of naam bewaard. Bescherming tegen misbruik: een verborgen veld, een ondertekend tijdstempel
// (formulier moet minstens enkele seconden open staan en mag niet te oud zijn), een limiet per IP in het geheugen,
// een daglimiet voor de hele site en een maximale lengte per veld. Het aantal inzendingen telt nergens mee: de
// ideeënradar voegt dubbele ideeën samen.
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { getHomepageThemas } from "@/lib/data";

const GEHEIM = process.env.PC_FORM_SECRET || randomBytes(32).toString("hex");
const MIN_MS = 4_000;
const MAX_MS = 6 * 60 * 60 * 1000;
const PER_IP_PER_UUR = 5;
const PER_DAG = 300;

export const LIMIETEN = {
  instrument: { min: 20, max: 800 },
  probleem: { min: 20, max: 1200 },
  mechanisme: { min: 0, max: 1200 },
  bron: { min: 0, max: 500 },
} as const;

export type Veld = keyof typeof LIMIETEN;

export const THEMA_SLUGS: string[] = [...getHomepageThemas().map((t) => t.slug), "anders"];

function teken(t: string): string {
  return createHmac("sha256", GEHEIM).update(t).digest("hex").slice(0, 32);
}

export function nieuwFormulierToken(nu = Date.now()): string {
  const t = String(nu);
  return `${t}.${teken(t)}`;
}

export function controleerToken(token: unknown, nu = Date.now()): string | null {
  if (typeof token !== "string" || !/^\d{10,16}\.[0-9a-f]{32}$/.test(token)) return "Het formulier is verlopen. Laad de pagina opnieuw.";
  const [t, h] = token.split(".");
  const verwacht = Buffer.from(teken(t));
  if (!timingSafeEqual(verwacht, Buffer.from(h))) return "Het formulier is verlopen. Laad de pagina opnieuw.";
  const leeftijd = nu - Number(t);
  if (leeftijd < MIN_MS) return "Dat ging erg snel. Wacht een paar seconden en verstuur opnieuw.";
  if (leeftijd > MAX_MS) return "Het formulier is verlopen. Laad de pagina opnieuw.";
  return null;
}

const perIp = new Map<string, number[]>();
let dag = { datum: "", aantal: 0 };

export function binnenLimiet(ip: string, nu = Date.now()): string | null {
  const vandaag = new Date(nu).toISOString().slice(0, 10);
  if (dag.datum !== vandaag) dag = { datum: vandaag, aantal: 0 };
  if (dag.aantal >= PER_DAG) return "Er komen vandaag erg veel ideeën binnen. Probeer het morgen opnieuw.";
  const sleutel = createHmac("sha256", GEHEIM).update(ip).digest("hex");
  const recent = (perIp.get(sleutel) ?? []).filter((x) => nu - x < 3_600_000);
  if (recent.length >= PER_IP_PER_UUR) return "Je hebt het afgelopen uur al een paar ideeën ingestuurd. Probeer het later opnieuw.";
  recent.push(nu);
  perIp.set(sleutel, recent);
  if (perIp.size > 10_000) perIp.clear();
  dag.aantal++;
  return null;
}

/** Tekst opschonen: stuurtekens weg, witruimte samenvoegen, randen trimmen. */
export function schoon(x: unknown): string {
  if (typeof x !== "string") return "";
  return x
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]|[\u{E0000}-\u{E007F}]/gu, "")
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export interface Inzending {
  code: string;
  ontvangen: string;
  thema: string;
  instrument: string;
  probleem: string;
  mechanisme: string;
  bron: string;
}

export function valideer(invoer: Record<string, unknown>): { fouten: Partial<Record<Veld | "thema", string>>; waarden: Omit<Inzending, "code" | "ontvangen"> } {
  const fouten: Partial<Record<Veld | "thema", string>> = {};
  const thema = schoon(invoer.thema);
  if (!THEMA_SLUGS.includes(thema)) fouten.thema = "Kies een thema.";
  const waarden = { thema, instrument: "", probleem: "", mechanisme: "", bron: "" };
  for (const v of Object.keys(LIMIETEN) as Veld[]) {
    const tekst = schoon(invoer[v]);
    const { min, max } = LIMIETEN[v];
    if (tekst.length < min) fouten[v] = min ? `Schrijf minstens ${min} tekens.` : undefined;
    if (tekst.length > max) fouten[v] = `Maximaal ${max} tekens.`;
    waarden[v] = tekst;
  }
  for (const k of Object.keys(fouten) as (keyof typeof fouten)[]) if (!fouten[k]) delete fouten[k];
  return { fouten, waarden };
}

const ALFABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function nieuweCode(): string {
  const b = randomBytes(6);
  return "PC-" + Array.from(b, (x) => ALFABET[x % ALFABET.length]).join("");
}

export async function bewaar(waarden: Omit<Inzending, "code" | "ontvangen">): Promise<Inzending> {
  const map = process.env.PC_DATA_DIR || path.join(process.cwd(), "data");
  await mkdir(map, { recursive: true });
  const inzending: Inzending = { code: nieuweCode(), ontvangen: new Date().toISOString(), ...waarden };
  await appendFile(path.join(map, "inzendingen.jsonl"), JSON.stringify(inzending) + "\n", { encoding: "utf8", mode: 0o660 });
  return inzending;
}
