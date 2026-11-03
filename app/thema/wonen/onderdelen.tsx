// Gedeelde bouwstenen voor de Wonen-pagina's (methodiek H10, laag 1 en 2).

export const GROEP: Record<string, string> = {
  "eigenaar-bewoner": "Eigenaar-bewoners",
  "huur-met-huurtoeslag": "Huurders met huurtoeslag",
  "huur-zonder-huurtoeslag": "Huurders zonder huurtoeslag",
  institutioneel: "Bewoners van instellingen",
  "dak-en-thuisloos": "Dak- en thuislozen",
  "overig-particulier": "Overige inwoners",
  "particuliere-verhuurders": "Particuliere verhuurders",
};

export const fmt = (n: number, d = 0) => {
  // Afronden vóór opmaak, zodat -0,3 niet als "-0" verschijnt.
  const r = Math.round(n * 10 ** d) / 10 ** d;
  return (Object.is(r, -0) ? 0 : r).toLocaleString("nl-NL", { maximumFractionDigits: d, minimumFractionDigits: d });
};

export function Blok({ titel, children }: { titel: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
        {titel}
      </h2>
      {children}
    </section>
  );
}

export function Tekst({ children }: { children: React.ReactNode }) {
  return (
    <p className="leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
      {children}
    </p>
  );
}

export function Alineas({ teksten }: { teksten: string[] }) {
  return (
    <>
      {teksten.map((t, i) => (
        <Tekst key={i}>{t}</Tekst>
      ))}
    </>
  );
}

export function Label({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex text-xs font-semibold px-2 py-0.5 rounded-full"
      style={{ color: "var(--muted)", background: "var(--background)", border: "1px solid var(--card-border)" }}
    >
      {children}
    </span>
  );
}

export function Kaart({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl p-5 ${className}`} style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
      {children}
    </div>
  );
}
