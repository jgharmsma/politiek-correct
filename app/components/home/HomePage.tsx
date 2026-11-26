"use client";

import Link from "next/link";
import type { HomepageThema } from "@/lib/data";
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

const STATUS_LABEL: Record<HomepageThema["status"], string> = {
  "nog-niet-geanalyseerd": "Nog niet geanalyseerd",
  "in-onderzoek": "In onderzoek",
  gepubliceerd: "Gepubliceerd",
};

function StatusBadge({ status }: { status: HomepageThema["status"] }) {
  const actief = status === "in-onderzoek";
  return (
    <span
      className="inline-block whitespace-nowrap text-xs font-semibold px-2.5 py-1 rounded-full"
      style={{
        color: actief ? "var(--badge-active-text)" : "var(--subtle)",
        background: actief ? "var(--notice-bg)" : "var(--background)",
        border: `1px solid ${actief ? "var(--notice-border)" : "var(--card-border)"}`,
      }}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}

function ThemaKaart({ thema, index }: { thema: HomepageThema; index: number }) {
  return (
    <FadeInCard index={index}>
      <div
        className="flex h-full flex-col rounded-xl p-6"
        style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
      >
        <div className="mb-3">
          <StatusBadge status={thema.status} />
        </div>
        <h2 className="text-base sm:text-lg font-semibold leading-snug mb-2" style={{ color: "var(--foreground)" }}>
          {thema.naam}
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          {thema.subthemas.join(" · ")}
        </p>
        {thema.pagina ? (
          <div className="mt-auto pt-4">
            <Link href={thema.pagina} className="text-sm font-semibold text-link">
              {thema.status === "in-onderzoek" ? "Bekijk het eerste onderdeel →" : "Bekijk de analyse →"}
            </Link>
          </div>
        ) : thema.archiefSlug ? (
          <div className="mt-auto pt-4">
            <Link href={`/thema/${thema.archiefSlug}`} className="text-sm font-semibold text-link">
              Bekijk proefversie v0.1 →
            </Link>
          </div>
        ) : (
          <div className="mt-auto pt-4 flex items-center gap-2 text-xs sm:text-sm" style={{ color: "var(--subtle)" }}>
            <SlotIcoon className="shrink-0 opacity-80" />
            <span>Nog geen analyse</span>
          </div>
        )}
      </div>
    </FadeInCard>
  );
}

export function HomePage({ themas }: { themas: HomepageThema[] }) {
  return (
    <div className="min-h-full" style={{ background: "var(--background)" }}>
      {/* Hero */}
      <section className="pagina pt-10 sm:pt-14 pb-10">
        <h1
          className="text-3xl sm:text-5xl font-bold leading-tight mb-3"
          style={{ color: "var(--foreground)" }}
        >
          Stel: AI was een politieke partij
          <br />
          die alleen uitkomsten telt
        </h1>
        <p className="text-base sm:text-lg max-w-2xl mb-8" style={{ color: "var(--muted)" }}>
          AI rekent het best verdedigbare beleid uit, voor iedere bevolkingslaag. Hoe
          scoort Nederland ten opzichte van het AI-beleid?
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
            className="inline-flex justify-center items-center rounded-lg px-5 py-3 text-sm font-semibold border-2 transition hover:bg-[var(--hover-bg)]"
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
        style={{ background: "var(--band-bg)", borderColor: "var(--card-border)" }}
      >
        <div className="pagina">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-10" style={{ color: "var(--foreground)" }}>
            Wat je per thema te zien krijgt
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="text-center md:text-left">
              <div className="mb-3 flex justify-center md:justify-start" aria-hidden>
                <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--icon)" }}>
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--foreground)" }}>
                De score
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                Per thema: hoe scoort Nederland ten opzichte van het AI-beleid?
              </p>
            </div>
            <div className="text-center md:text-left">
              <div className="mb-3 flex justify-center md:justify-start" aria-hidden>
                <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--icon)" }}>
                  <path d="M4 6h16M4 12h16M4 18h10" strokeLinecap="round" />
                  <rect x="15" y="15" width="5" height="5" rx="1" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--foreground)" }}>
                Per bevolkingslaag
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                Wie gaat erop vooruit, wie levert in? Inzichtelijk per maatregel.
              </p>
            </div>
            <div className="text-center md:text-left">
              <div className="mb-3 flex justify-center md:justify-start" aria-hidden>
                <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--icon)" }}>
                  <path d="M8 4h8l4 4v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
                  <path d="M9 12h6M9 16h4" strokeLinecap="round" />
                  <circle cx="16" cy="16" r="3.5" />
                  <path d="M18.5 18.5L21 21" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--foreground)" }}>
                Open onderbouwing
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                Bronnen, doorrekeningen en kennislacunes. Alles navolgbaar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistieken */}
      <section
        className="py-8 sm:py-10"
        style={{ background: "var(--stat-bg)", color: "#f8fafc" }}
      >
        <div className="pagina">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl sm:text-4xl font-bold tabular-nums">14</p>
              <p className="text-sm mt-1 opacity-90">thema&apos;s</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold tabular-nums">{themas.filter((t) => t.status === "in-onderzoek").length}</p>
              <p className="text-sm mt-1 opacity-90">in onderzoek</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold tabular-nums">{themas.filter((t) => t.status === "gepubliceerd").length}</p>
              <p className="text-sm mt-1 opacity-90">gepubliceerd</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold tabular-nums">v1.11</p>
              <p className="text-sm mt-1 opacity-90">methodiek</p>
            </div>
          </div>
        </div>
      </section>

      {/* Kaarten */}
      <main id="thema-kaarten" className="pagina pt-12 pb-8 scroll-mt-24">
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
        style={{ background: "var(--band-bg)", borderColor: "var(--card-border)" }}
      >
        <div className="pagina space-y-6">
          <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
            Waarom PolitiekCorrect.com?
          </h2>
          <p className="text-base leading-relaxed max-w-none" style={{ color: "var(--muted)" }}>
            Politiek is zelden zwart-wit. Maar veel beleid is aantoonbaar suboptimaal, niet vanwege slechte
            bedoelingen, maar door coalitielogica, kennisgebrek en gebrek aan transparantie over wie de prijs
            betaalt. AI brengt dat in beeld. AI analyseert, jij beslist.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-base leading-relaxed" style={{ color: "var(--muted)" }}>
            <li
              className="flex gap-3 rounded-xl p-4"
              style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
            >
              <span className="text-[var(--ok)] font-bold shrink-0">✓</span>
              <span>Geen partijkleur, geen adverteerders</span>
            </li>
            <li
              className="flex gap-3 rounded-xl p-4"
              style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
            >
              <span className="text-[var(--ok)] font-bold shrink-0">✓</span>
              <span>Elke persoon telt even zwaar</span>
            </li>
            <li
              className="flex gap-3 rounded-xl p-4"
              style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
            >
              <span className="text-[var(--ok)] font-bold shrink-0">✓</span>
              <span>Onzekerheid wordt altijd benoemd</span>
            </li>
          </ul>
        </div>
      </section>

    </div>
  );
}
