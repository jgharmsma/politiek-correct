"use client";

import Link from "next/link";
import { getHomepagePillsForSlug } from "@/lib/data/homepage-pills";
import type { HomepageThema } from "@/lib/data";
import { themaScoreKleur } from "@/lib/data/scores";
import { FadeInCard } from "./FadeInCard";

function SlotIcoon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" strokeLinecap="round" />
    </svg>
  );
}

function ScoreBalk({ score }: { score: number }) {
  const kleur = themaScoreKleur(score);
  return (
    <div className="mt-3 mb-1">
      <div className="flex items-baseline gap-1 mb-2">
        <span className="text-xl font-bold tabular-nums" style={{ color: kleur }}>
          {score}
        </span>
        <span className="text-sm font-medium" style={{ color: "var(--subtle)" }}>
          /100
        </span>
      </div>
      <div className="h-1.5 w-full rounded-full" style={{ background: "var(--card-border)" }}>
        <div
          className="h-1.5 rounded-full"
          style={{ width: `${score}%`, background: kleur, opacity: 0.85 }}
        />
      </div>
    </div>
  );
}

function StatusBadge({ status, score }: { status: string; score: number }) {
  const kleur = themaScoreKleur(score);
  return (
    <span
      className="inline-block text-sm font-semibold px-2.5 py-1 rounded-full shrink-0"
      style={{
        color: kleur,
        background: kleur + "18",
        border: `1px solid ${kleur}40`,
      }}
    >
      {status}
    </span>
  );
}

function ImpactPills({ slug }: { slug: string }) {
  const pills = getHomepagePillsForSlug(slug);
  if (pills.length === 0) return null;
  return (
    <div className="mt-3 flex flex-wrap gap-1.5">
      {pills.map((p) => (
        <span
          key={p.label}
          className="text-xs font-medium px-2 py-0.5 rounded-full"
          style={
            p.tone === "neg"
              ? {
                  color: "#991b1b",
                  background: "#fee2e2",
                  border: "1px solid #fecaca",
                }
              : {
                  color: "#166534",
                  background: "#dcfce7",
                  border: "1px solid #bbf7d0",
                }
          }
        >
          {p.label}
        </span>
      ))}
    </div>
  );
}

function ThemaKaart({ thema, index }: { thema: HomepageThema; index: number }) {
  const kleur = themaScoreKleur(thema.score);
  const isKlikbaar = thema.isUitgewerkt;

  const kaartInhoud = (
    <div className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-3 mb-1">
        <h2 className="text-base sm:text-lg font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
          {thema.naam}
        </h2>
        <StatusBadge status={thema.status} score={thema.score} />
      </div>

      <ScoreBalk score={thema.score} />

      <p className="text-sm leading-relaxed mt-3" style={{ color: "var(--muted)" }}>
        {thema.tagline}
      </p>

      <ImpactPills slug={thema.slug} />

      {thema.isUitgewerkt ? (
        <div className="mt-auto pt-5">
          <span
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold border-2 shadow-sm transition group-hover:brightness-[0.97] group-hover:shadow"
            style={{
              color: kleur,
              borderColor: `${kleur}55`,
              background: `${kleur}14`,
            }}
          >
            Bekijk analyse
            <span aria-hidden className="text-base leading-none">
              →
            </span>
          </span>
        </div>
      ) : (
        <div
          className="mt-auto pt-4 flex items-center gap-2 text-xs sm:text-sm font-normal"
          style={{ color: "var(--subtle)" }}
        >
          <SlotIcoon className="shrink-0 opacity-80" />
          <span>Analyse in voorbereiding</span>
        </div>
      )}
    </div>
  );

  const shellClass =
    "group block h-full rounded-xl p-6 transition-colors duration-150 hover:bg-[#ecf2fb]";

  return (
    <FadeInCard index={index}>
      {isKlikbaar ? (
        <Link
          href={`/thema/${thema.slug}`}
          className={shellClass}
          style={{
            background: "var(--card-bg)",
            border: "1px solid var(--card-border)",
          }}
        >
          {kaartInhoud}
        </Link>
      ) : (
        <div
          className={shellClass}
          style={{
            background: "var(--card-bg)",
            border: "1px solid var(--card-border)",
          }}
        >
          {kaartInhoud}
        </div>
      )}
    </FadeInCard>
  );
}

export function HomePage({ themas }: { themas: HomepageThema[] }) {
  return (
    <div className="min-h-full" style={{ background: "var(--background)" }}>
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 pt-10 sm:pt-14 pb-10">
        <h1
          className="text-3xl sm:text-5xl font-bold leading-tight mb-3"
          style={{ color: "var(--foreground)" }}
        >
          Wat doet de politiek
          <br />
          echt voor jou?
        </h1>
        <p className="text-base sm:text-lg max-w-2xl mb-8" style={{ color: "var(--muted)" }}>
          AI rekent het door. Zonder agenda, zonder partijkleur.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href="#thema-kaarten"
            className="inline-flex justify-center items-center rounded-lg px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
            style={{ background: "linear-gradient(180deg, #f59e0b 0%, #d97706 100%)" }}
          >
            Bekijk de analyses
          </a>
          <Link
            href="/methodiek"
            className="inline-flex justify-center items-center rounded-lg px-5 py-3 text-sm font-semibold border-2 transition hover:bg-white/60"
            style={{ borderColor: "var(--card-border)", color: "var(--foreground)" }}
          >
            Hoe werkt dit?
          </Link>
        </div>
      </section>

      {/* Drie lagen */}
      <section
        id="uitleg-drie-lagen"
        className="border-y py-10 sm:py-12"
        style={{ background: "#e8edf5", borderColor: "var(--card-border)" }}
      >
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-10" style={{ color: "var(--foreground)" }}>
            Van scorebord tot bronnenrapport
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="text-center md:text-left">
              <div className="mb-3 flex justify-center md:justify-start" aria-hidden>
                <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "#334155" }}>
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--foreground)" }}>
                Één oogopslag
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                Zie per thema hoe het beleid scoort voor alle Nederlanders.
              </p>
            </div>
            <div className="text-center md:text-left">
              <div className="mb-3 flex justify-center md:justify-start" aria-hidden>
                <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "#334155" }}>
                  <path d="M4 6h16M4 12h16M4 18h10" strokeLinecap="round" />
                  <rect x="15" y="15" width="5" height="5" rx="1" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--foreground)" }}>
                Groepsimpact
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                Wie profiteert? Wie betaalt de prijs? Per maatregel inzichtelijk gemaakt.
              </p>
            </div>
            <div className="text-center md:text-left">
              <div className="mb-3 flex justify-center md:justify-start" aria-hidden>
                <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "#334155" }}>
                  <path d="M8 4h8l4 4v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
                  <path d="M9 12h6M9 16h4" strokeLinecap="round" />
                  <circle cx="16" cy="16" r="3.5" />
                  <path d="M18.5 18.5L21 21" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--foreground)" }}>
                Volledige onderbouwing
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                Alle bronnen, doorrekeningen en kennislacunes. Transparant en downloadbaar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistieken */}
      <section
        className="py-8 sm:py-10"
        style={{ background: "#1e293b", color: "#f8fafc" }}
      >
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl sm:text-4xl font-bold tabular-nums">10</p>
              <p className="text-sm mt-1 opacity-90">thema&apos;s geanalyseerd</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold tabular-nums">13</p>
              <p className="text-sm mt-1 opacity-90">belangengroepen</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold tabular-nums">47</p>
              <p className="text-sm mt-1 opacity-90">maatregelen doorgerekend</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold tabular-nums">100%</p>
              <p className="text-sm mt-1 opacity-90">AI-analyse</p>
            </div>
          </div>
        </div>
      </section>

      {/* Kaarten */}
      <main id="thema-kaarten" className="max-w-5xl mx-auto px-4 pt-12 pb-8 scroll-mt-24">
        <h2 className="text-xl font-semibold mb-6" style={{ color: "var(--foreground)" }}>
          Thema&apos;s
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {themas.map((thema, i) => (
            <ThemaKaart key={thema.slug} thema={thema} index={i} />
          ))}
        </div>
      </main>

      {/* Waarom blok */}
      <section
        className="border-t py-10 sm:py-14"
        style={{ background: "#e8edf5", borderColor: "var(--card-border)" }}
      >
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
            Waarom PolitiekCorrect.com?
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            <p className="text-base leading-relaxed" style={{ color: "var(--muted)" }}>
              Politiek is zelden zwart-wit. Maar veel beleid is aantoonbaar suboptimaal, niet vanwege
              slechte bedoelingen, maar door coalitielogica, kennisgebrek en gebrek aan transparantie
              over wie de prijs betaalt. AI brengt dat in beeld. AI analyseert, jij beslist.
            </p>
            <ul className="text-base leading-relaxed space-y-4" style={{ color: "var(--muted)" }}>
              <li className="flex gap-3">
                <span className="text-green-700 font-bold shrink-0">✓</span>
                <span>Geen partijkleur, geen adverteerders</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-700 font-bold shrink-0">✓</span>
                <span>Alle groepen wegen even zwaar</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-700 font-bold shrink-0">✓</span>
                <span>Onzekerheid wordt altijd benoemd</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t" style={{ borderColor: "var(--card-border)", background: "var(--card-bg)" }}>
        <div className="max-w-5xl mx-auto px-4 py-8 space-y-4">
          <p className="text-sm max-w-3xl" style={{ color: "var(--subtle)" }}>
            PolitiekCorrect.com is onafhankelijk en niet gelieerd aan politieke partijen of
            belangenorganisaties. Analyses zijn gebaseerd op openbare data.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            <Link href="/methodiek" className="text-link">
              Methodiek
            </Link>
            <Link href="/over" className="text-link">
              Over
            </Link>
            <Link href="/contact" className="text-link">
              Contact
            </Link>
          </div>
          <p className="text-xs" style={{ color: "var(--subtle)" }}>
            {new Date().getFullYear()} PolitiekCorrect.com. Scores zijn indicatief.
          </p>
        </div>
      </footer>
    </div>
  );
}
