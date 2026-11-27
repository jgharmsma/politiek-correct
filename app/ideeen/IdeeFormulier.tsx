"use client";

import { useEffect, useState } from "react";

type Limieten = Record<"instrument" | "probleem" | "mechanisme" | "bron", { min: number; max: number }>;
type Velden = { thema: string; instrument: string; probleem: string; mechanisme: string; bron: string; website: string };

const LEEG: Velden = { thema: "", instrument: "", probleem: "", mechanisme: "", bron: "", website: "" };

const VRAGEN: { veld: keyof Limieten; label: string; hulp: string; rijen: number }[] = [
  {
    veld: "instrument",
    label: "Wat moet de overheid doen?",
    hulp: "Zo concreet mogelijk: welke regel, welk bedrag, voor wie. Bijvoorbeeld: verlaag het eigen risico naar 200 euro voor mensen met een chronische ziekte.",
    rijen: 4,
  },
  {
    veld: "probleem",
    label: "Welk probleem lost het op, en voor wie?",
    hulp: "Wat gaat er nu mis, en wie merkt dat?",
    rijen: 4,
  },
  {
    veld: "mechanisme",
    label: "Waarom zou het werken? (mag leeg)",
    hulp: "Waarom verwacht je dat het helpt? Werkt het al ergens anders?",
    rijen: 3,
  },
  {
    veld: "bron",
    label: "Bron of link (mag leeg)",
    hulp: "Een artikel, onderzoek of voorbeeld uit een ander land, als je dat hebt.",
    rijen: 2,
  },
];

const veldStijl = {
  background: "var(--card-bg)",
  border: "1px solid var(--card-border)",
  color: "var(--foreground)",
} as const;

export function IdeeFormulier({ themas, limieten }: { themas: { slug: string; naam: string }[]; limieten: Limieten }) {
  const [waarden, setWaarden] = useState<Velden>(LEEG);
  const [token, setToken] = useState<string | null>(null);
  const [bezig, setBezig] = useState(false);
  const [melding, setMelding] = useState<string | null>(null);
  const [fouten, setFouten] = useState<Record<string, string>>({});
  const [code, setCode] = useState<string | null>(null);
  const [gekopieerd, setGekopieerd] = useState(false);

  async function haalToken() {
    try {
      const r = await fetch("/api/idee", { cache: "no-store" });
      setToken((await r.json()).token);
    } catch {
      setMelding("Het formulier kon niet laden. Probeer het later opnieuw.");
    }
  }

  useEffect(() => {
    haalToken();
  }, []);

  async function verstuur(e: React.FormEvent) {
    e.preventDefault();
    setBezig(true);
    setMelding(null);
    setFouten({});
    try {
      const r = await fetch("/api/idee", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...waarden, token }),
      });
      const d = await r.json();
      if (d.ok) {
        setCode(d.code);
        setWaarden(LEEG);
      } else {
        setMelding(d.melding ?? "Er ging iets mis.");
        setFouten(d.velden ?? {});
        if (r.status === 400) haalToken();
      }
    } catch {
      setMelding("Er ging iets mis bij het versturen. Probeer het later opnieuw.");
    } finally {
      setBezig(false);
    }
  }

  if (code) {
    return (
      <div className="rounded-xl p-5 space-y-3" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }} role="status">
        <p className="font-semibold" style={{ color: "var(--foreground)" }}>
          Bedankt, je idee is ontvangen.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="rounded-lg px-4 py-2 font-mono text-2xl font-bold tracking-wider"
            style={{ background: "var(--band-bg)", border: "1px solid var(--card-border)", color: "var(--foreground)" }}
          >
            {code}
          </span>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(code);
                setGekopieerd(true);
              } catch {
                setGekopieerd(false);
              }
            }}
            className="rounded-lg px-4 py-2 text-sm font-semibold"
            style={{ border: "1px solid var(--card-border)", color: "var(--foreground)", background: "var(--card-bg)" }}
          >
            {gekopieerd ? "Gekopieerd" : "Kopieer code"}
          </button>
          <span aria-live="polite" className="sr-only">
            {gekopieerd ? "Code gekopieerd" : ""}
          </span>
        </div>
        <p className="leading-relaxed" style={{ color: "var(--muted)" }}>
          Bewaar deze code. Daarmee zie je onderaan deze pagina wat er met je idee gebeurde. De status verschijnt na de
          eerstvolgende verwerking, meestal binnen een à twee weken.
        </p>
        <button
          type="button"
          onClick={() => {
            setCode(null);
            setGekopieerd(false);
            haalToken();
          }}
          className="text-sm font-semibold text-link"
        >
          Nog een idee insturen
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={verstuur} className="space-y-5 rounded-xl p-5" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }} noValidate>
      <div className="space-y-1.5">
        <label htmlFor="idee-thema" className="block font-semibold" style={{ color: "var(--foreground)" }}>
          Over welk thema gaat je idee?
        </label>
        <select
          id="idee-thema"
          required
          value={waarden.thema}
          onChange={(e) => setWaarden({ ...waarden, thema: e.target.value })}
          className="w-full rounded-lg px-3 py-2"
          style={veldStijl}
          aria-invalid={!!fouten.thema}
          aria-describedby={fouten.thema ? "fout-thema" : undefined}
        >
          <option value="">Kies een thema</option>
          {themas.map((t) => (
            <option key={t.slug} value={t.slug}>
              {t.naam}
            </option>
          ))}
          <option value="anders">Weet ik niet of past nergens</option>
        </select>
        {fouten.thema ? (
          <p id="fout-thema" className="text-sm" style={{ color: "var(--score-kritiek)" }}>
            {fouten.thema}
          </p>
        ) : null}
      </div>

      {VRAGEN.map((v) => {
        const lengte = waarden[v.veld].length;
        const { max } = limieten[v.veld];
        return (
          <div key={v.veld} className="space-y-1.5">
            <label htmlFor={`idee-${v.veld}`} className="block font-semibold" style={{ color: "var(--foreground)" }}>
              {v.label}
            </label>
            <p id={`hulp-${v.veld}`} className="text-sm" style={{ color: "var(--subtle)" }}>
              {v.hulp}
            </p>
            <textarea
              id={`idee-${v.veld}`}
              rows={v.rijen}
              maxLength={max}
              value={waarden[v.veld]}
              onChange={(e) => setWaarden({ ...waarden, [v.veld]: e.target.value })}
              className="w-full rounded-lg px-3 py-2 leading-relaxed"
              style={veldStijl}
              aria-invalid={!!fouten[v.veld]}
              aria-describedby={`hulp-${v.veld}${fouten[v.veld] ? ` fout-${v.veld}` : ""}`}
            />
            <div className="flex justify-between gap-3 text-xs" style={{ color: "var(--subtle)" }}>
              <span id={`fout-${v.veld}`} style={{ color: "var(--score-kritiek)" }}>
                {fouten[v.veld] ?? ""}
              </span>
              <span className="tabular-nums">
                {lengte} / {max}
              </span>
            </div>
          </div>
        );
      })}

      {/* Verborgen veld tegen bots. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="idee-website">Website</label>
        <input
          id="idee-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={waarden.website}
          onChange={(e) => setWaarden({ ...waarden, website: e.target.value })}
        />
      </div>

      {melding ? (
        <p className="text-sm font-semibold" style={{ color: "var(--score-kritiek)" }} role="alert">
          {melding}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={bezig || !token}
        className="rounded-lg px-5 py-2.5 font-semibold disabled:opacity-60"
        style={{ background: "var(--link)", color: "var(--card-bg)" }}
      >
        {bezig ? "Bezig met versturen..." : "Idee insturen"}
      </button>
    </form>
  );
}
