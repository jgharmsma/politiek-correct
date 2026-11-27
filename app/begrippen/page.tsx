import type { Metadata } from "next";
import { BEGRIPPEN, type Begrip } from "@/lib/begrippen";

export const metadata: Metadata = {
  title: "Begrippen",
  description: "Uitleg van de begrippen en afkortingen op PolitiekCorrect.com, in gewone taal.",
  alternates: { canonical: "/begrippen" },
};

const GROEPEN: { soort: Begrip["soort"]; titel: string }[] = [
  { soort: "schaal", titel: "De drie schalen" },
  { soort: "methode", titel: "Hoe we rekenen" },
  { soort: "regeling", titel: "Regelingen" },
  { soort: "afkorting", titel: "Instanties en afkortingen" },
];

export default function BegrippenPagina() {
  return (
    <div className="pagina min-h-full py-12 space-y-10" style={{ background: "var(--background)" }}>
      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-bold" style={{ color: "var(--foreground)" }}>
          Begrippen
        </h1>
        <p className="leading-relaxed" style={{ color: "var(--muted)" }}>
          Wat de woorden en afkortingen op deze site betekenen. Op de pagina&apos;s zelf zie je een gestippelde lijn onder een
          begrip: klik of tik erop voor dezelfde uitleg.
        </p>
      </header>
      {GROEPEN.map((g) => (
        <section key={g.soort} className="space-y-4" aria-labelledby={`kop-${g.soort}`}>
          <h2 id={`kop-${g.soort}`} className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
            {g.titel}
          </h2>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BEGRIPPEN.filter((b) => b.soort === g.soort)
              .sort((a, b) => (g.soort === "schaal" ? 0 : a.term.localeCompare(b.term, "nl")))
              .map((b) => (
                <div
                  key={b.id}
                  id={b.id}
                  className="scroll-mt-24 rounded-xl p-5"
                  style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
                >
                  <dt className="font-semibold" style={{ color: "var(--foreground)" }}>
                    {b.term}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    {b.uitleg}
                  </dd>
                </div>
              ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
