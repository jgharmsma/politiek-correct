// Eén scoretaal voor de hele site: drie schalen, elk met een vaste naam, kleur, richting en uitleg.
//   1. Stand van Nederland: 0-100, hoger is beter (meter met markers voor nu, kabinetsbeleid en voorstel).
//   2. Verbeterruimte: "+X punten", open schaal, hoger is meer te verbeteren; label op de voorzichtige schatting.
//   3. Effect per groep: vijf stappen van sterk achteruit tot sterk vooruit.
// Gebruik deze componenten overal; schrijf geen eigen weergave van deze getallen.
import { duidingVan, DUIDING_GRENZEN } from "@/lib/rekenmodel/subthema";
import { begrip } from "@/lib/begrippen";
import { Uitleg } from "./Uitleg";

export const fmt = (n: number, d = 0) => {
  const r = Math.round(n * 10 ** d) / 10 ** d;
  return (Object.is(r, -0) ? 0 : r).toLocaleString("nl-NL", { maximumFractionDigits: d, minimumFractionDigits: d });
};

/** Verbeterruimte met plusteken, zodat hij niet als cijfer van 100 leest. */
export const plus = (n: number) => (Math.round(n) > 0 ? `+${fmt(n)}` : fmt(n));

const klem = (n: number, max = 100) => Math.min(max, Math.max(0, n));

// ---------- 1. Stand van Nederland ----------

/** Kleur op de meetlat (0-100): rood bij de zwakste, groen bij de beste. */
export const standKleur = (n: number) =>
  n < 20 ? "var(--score-kritiek)" : n < 40 ? "var(--score-matig)" : n < 80 ? "var(--score-redelijk)" : "var(--score-goed)";

function Marker({ waarde, label, kleur }: { waarde: number; label: string; kleur: string }) {
  return (
    <span className="absolute -top-1 -bottom-1 w-0.5" style={{ left: `calc(${klem(waarde)}% - 1px)`, background: kleur }} aria-hidden>
      <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[10px] font-bold leading-none" style={{ color: kleur }}>
        {label}
      </span>
    </span>
  );
}

export function StandUitleg() {
  return (
    <Uitleg label="Stand van Nederland" titel="Stand van Nederland">
      {begrip("stand").uitleg}
    </Uitleg>
  );
}

/**
 * Stand van Nederland op één meetpunt. `nu` is de stand nu; `kabinet` en `voorstel` zijn de verwachte stand in 2030-2035
 * met het huidige beleid en met het voorstel. Waarden buiten 0-100 worden op de rand getekend.
 */
export function StandMeter({
  naam,
  nu,
  kabinet,
  voorstel,
  toelichting,
}: {
  naam: string;
  nu: number;
  kabinet?: number;
  voorstel?: number;
  toelichting?: string;
}) {
  const aria = `${naam}: stand nu ${fmt(nu)} van 100${kabinet != null ? `, met het huidige beleid ${fmt(kabinet)}` : ""}${voorstel != null ? `, met het voorstel ${fmt(voorstel)}` : ""}. Hoger is beter.`;
  const markers = kabinet != null || voorstel != null;
  return (
    <div className="space-y-1.5">
      <div role="img" aria-label={aria} className={`relative h-2.5 w-full rounded-full ${markers ? "mt-5" : ""}`} style={{ background: "var(--band-bg)", border: "1px solid var(--card-border)" }}>
        <div className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${Math.max(1.5, klem(nu))}%`, background: standKleur(nu) }} />
        {kabinet != null ? <Marker waarde={kabinet} label="K" kleur="var(--muted)" /> : null}
        {voorstel != null ? <Marker waarde={voorstel} label="V" kleur="var(--link)" /> : null}
      </div>
      {markers ? (
        <p className="text-xs tabular-nums" style={{ color: "var(--subtle)" }} aria-hidden>
          Nu {fmt(nu)}
          {kabinet != null ? ` · K = kabinetsbeleid ${fmt(kabinet)}` : ""}
          {voorstel != null ? ` · V = voorstel ${fmt(voorstel)}` : ""}
        </p>
      ) : null}
      {toelichting ? (
        <p className="text-xs" style={{ color: "var(--muted)" }}>
          {toelichting}
        </p>
      ) : null}
    </div>
  );
}

// ---------- 2. Verbeterruimte ----------

export type Duiding = "geen" | "klein" | "beperkt" | "duidelijk" | "veel";

export const DUIDING: Record<Duiding, string> = {
  geen: "Geen aantoonbaar beter beleid gevonden",
  klein: "Klein verschil met het beste gevonden beleid",
  beperkt: "Beperkt beter beleid gevonden",
  duidelijk: "Duidelijk beter beleid gevonden",
  veel: "Veel beter beleid gevonden",
};

/** Label van de verbeterruimte, in code berekend uit de vaste grenzen op de voorzichtige schatting (methodiek 4.3). */
export function duidingLabel(voorzichtig: number | null | undefined): { duiding: Duiding; tekst: string } {
  const d = duidingVan(voorzichtig ?? null) as Duiding;
  return { duiding: d, tekst: DUIDING[d] };
}

export const GRENZEN_TEKST = `onder ${DUIDING_GRENZEN[0]} klein verschil, ${DUIDING_GRENZEN[0]} tot ${DUIDING_GRENZEN[1]} beperkt, ${DUIDING_GRENZEN[1]} tot ${DUIDING_GRENZEN[2]} duidelijk, vanaf ${DUIDING_GRENZEN[2]} veel beter`;

export function RuimteUitleg() {
  return (
    <Uitleg label="Verbeterruimte" titel="Verbeterruimte">
      {begrip("verbeterruimte").uitleg} Het woord erbij hoort bij de voorzichtige schatting: {GRENZEN_TEKST}.
    </Uitleg>
  );
}

type Band = { p10: number; p50: number; p90: number };

/**
 * Verbeterruimte: "+X punten" met vaste subregel, label en marge. `schaalMax` tekent een balk met de marge als band.
 * `voorzichtig` is de voorzichtige schatting (controle.voorzichtig); daarop is het label gebaseerd.
 */
export function Verbeterruimte({
  band,
  voorzichtig,
  grootte = "groot",
  schaalMax,
  uitleg = true,
  subregel = true,
  titel = "Verbeterruimte",
}: {
  titel?: string;
  band: Band;
  voorzichtig: number | null | undefined;
  grootte?: "groot" | "middel" | "klein";
  schaalMax?: number;
  uitleg?: boolean;
  subregel?: boolean;
}) {
  // Zonder voorzichtige schatting (bijvoorbeeld een themagemiddelde) geen label: de woorden horen bij één onderdeel.
  const label = voorzichtig === undefined ? null : duidingLabel(voorzichtig).tekst;
  const cijfer = grootte === "groot" ? "text-5xl sm:text-6xl" : grootte === "middel" ? "text-3xl" : "text-xl";
  return (
    <div className="space-y-1.5">
      <p className="text-sm font-semibold" style={{ color: "var(--muted)" }}>
        {titel}
        {uitleg ? <RuimteUitleg /> : null}
      </p>
      <p className="flex items-baseline gap-2 tabular-nums">
        <span className={`${cijfer} font-bold`} style={{ color: "var(--foreground)" }}>
          {plus(band.p50)}
        </span>
        <span className={grootte === "klein" ? "text-sm" : "text-lg"} style={{ color: "var(--muted)" }}>
          punten
        </span>
      </p>
      {subregel ? (
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          Hoe hoger, hoe meer het huidige beleid kan verbeteren. Geen rapportcijfer.
        </p>
      ) : null}
      {schaalMax ? <RuimteBalk band={band} max={schaalMax} /> : null}
      <p className="text-sm" style={{ color: "var(--muted)" }}>
        Marge {fmt(band.p10)} tot {fmt(band.p90)} punten
      </p>
      {label ? (
        <p className="font-semibold" style={{ color: "var(--foreground)" }}>
          {label}
        </p>
      ) : null}
      {voorzichtig != null ? (
        <p className="text-xs" style={{ color: "var(--subtle)" }}>
          Op basis van de voorzichtige schatting: {fmt(voorzichtig)} punten
        </p>
      ) : null}
    </div>
  );
}

/** Balk voor verbeterruimte van 0 tot `max`, met de marge als lichtere band. */
export function RuimteBalk({ band, max }: { band: Band; max: number }) {
  const pct = (n: number) => (klem(n, max) / max) * 100;
  return (
    <div
      role="img"
      aria-label={`Verbeterruimte ${fmt(band.p50)} punten, marge ${fmt(band.p10)} tot ${fmt(band.p90)}, op een balk tot ${max} punten.`}
      className="relative h-2.5 w-full rounded-full"
      style={{ background: "var(--band-bg)", border: "1px solid var(--card-border)" }}
    >
      <div className="absolute inset-y-0 rounded-full opacity-30" style={{ left: `${pct(band.p10)}%`, width: `${pct(band.p90) - pct(band.p10)}%`, background: "var(--link)" }} />
      <div className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${Math.max(1, pct(band.p50))}%`, background: "var(--link)" }} />
    </div>
  );
}

// ---------- 3. Effect per groep ----------

export const EFFECT_TEKST: Record<string, string> = {
  "-2": "sterk achteruit",
  "-1": "achteruit",
  "0": "geen verschil",
  "1": "vooruit",
  "2": "sterk vooruit",
};

const effectKleur = (n: number) => (n > 0 ? "var(--score-goed)" : n < 0 ? "var(--score-kritiek)" : "var(--subtle)");

export function EffectUitleg() {
  return (
    <Uitleg label="Effect per groep" titel="Effect per groep">
      {begrip("effect-per-groep").uitleg}
    </Uitleg>
  );
}

/** Effect per groep in vijf stappen (-2 tot +2), met tekstlabel naast de stappen. */
export function GroepEffect({ netto, metGetal = false }: { netto: number; metGetal?: boolean }) {
  const n = Math.max(-2, Math.min(2, Math.round(netto)));
  const tekst = EFFECT_TEKST[String(n)];
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span className="inline-flex gap-0.5" role="img" aria-label={`Effect: ${tekst}`}>
        {[-2, -1, 0, 1, 2].map((s) => {
          const aan = n === 0 ? s === 0 : (n > 0 && s > 0 && s <= n) || (n < 0 && s < 0 && s >= n);
          return (
            <span
              key={s}
              className="h-2.5 w-3 rounded-sm"
              style={{ background: aan ? effectKleur(n) : "var(--band-bg)", border: "1px solid var(--card-border)" }}
            />
          );
        })}
      </span>
      <span className="text-sm" style={{ color: "var(--foreground)" }}>
        {tekst}
        {metGetal ? ` (${n > 0 ? "+" : ""}${n})` : ""}
      </span>
    </span>
  );
}
