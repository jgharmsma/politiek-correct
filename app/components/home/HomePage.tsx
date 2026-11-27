"use client";

import Link from "next/link";
import type { ReactNode } from "react";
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

export type ThemaSamenvatting = { verdeling: { stap: number; tekst: string; aantal: number }[]; conclusie: string };

function Stappen({ n }: { n: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-hidden>
      {[1, 2, 3, 4].map((i) => (
        <span key={i} className="h-2.5 w-5 rounded-sm" style={{ background: i <= n ? "var(--link)" : "var(--band-bg)", border: "1px solid var(--card-border)" }} />
      ))}
    </span>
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

// Zes rijen per kaart, via CSS subgrid gedeeld met de buurkaarten: badge, naam, conclusie, verdeling per label, onderdelen, link.
// Zo staan conclusie, verdeling en onderdelen in alle kaarten op dezelfde hoogte, ook bij een naam over twee regels.
function ThemaKaart({ thema, index, samen }: { thema: HomepageThema; index: number; samen?: ThemaSamenvatting | null }) {
  return (
    <FadeInCard index={index} className="row-span-6 grid grid-rows-subgrid gap-y-0">
      <div
        className="row-span-6 grid grid-rows-subgrid gap-y-2 rounded-xl p-6"
        style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
      >
        <div className="mb-1">
          <StatusBadge status={thema.status} />
        </div>
        <h3 className="text-lg sm:text-xl font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
          {thema.naam}
        </h3>
        {samen ? (
          <>
            <p className="self-end text-sm font-semibold" style={{ color: "var(--foreground)" }}>
              {samen.conclusie}
            </p>
            <ul className="min-w-0 space-y-1.5 text-sm" aria-label="Hoeveel beter het kan, per onderdeel">
              {samen.verdeling.map((v) => (
                <li
                  key={v.tekst}
                  className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2"
                  style={{ color: "var(--muted)" }}
                >
                  <Stappen n={v.stap} />
                  <span className="min-w-0 leading-snug">{v.tekst.replace(" gevonden", "")}</span>
                  <span className="shrink-0 tabular-nums">{v.aantal}</span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <p className="self-end text-sm" style={{ color: "var(--muted)" }}>
              {thema.status === "in-onderzoek" ? "Wordt nu onderzocht. De verbeterruimte volgt bij publicatie." : "Nog niet geanalyseerd."}
            </p>
            <span aria-hidden />
          </>
        )}
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          {thema.subthemas.join(" · ")}
        </p>
        <div className="self-end pt-2">
          {thema.pagina ? (
            <Link href={thema.pagina} className="text-sm font-semibold text-link">
              Bekijk de analyse<span className="sr-only"> van {thema.naam}</span> →
            </Link>
          ) : (
            <span className="text-sm" style={{ color: "var(--subtle)" }}>
              Analyse volgt
            </span>
          )}
        </div>
      </div>
    </FadeInCard>
  );
}

export function HomePage({
  themas,
  samenvatting,
  methodiek,
  uitleg,
}: {
  themas: HomepageThema[];
  samenvatting: Record<string, ThemaSamenvatting | null>;
  methodiek: string;
  uitleg: ReactNode;
}) {
  const uitgelicht = themas.filter((t) => t.status !== "nog-niet-geanalyseerd");
  const rest = themas.filter((t) => t.status === "nog-niet-geanalyseerd");
  const tellers = [
    { getal: String(themas.length), label: "thema's" },
    { getal: String(themas.filter((t) => t.status === "gepubliceerd").length), label: "gepubliceerd" },
    { getal: String(themas.filter((t) => t.status === "in-onderzoek").length), label: "in onderzoek" },
  ].filter((x) => x.getal !== "0");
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
          Per thema: hoeveel beter het beleid kan, en wie erop vooruit of achteruit gaat. De AI rekent het uit, met bronnen en
          marges erbij.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href="#thema-kaarten"
            className="inline-flex justify-center items-center rounded-lg px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
            style={{ background: "linear-gradient(180deg, #b45309 0%, #92400e 100%)" }}
          >
            Bekijk de analyses
          </a>
          <Link
            href="/werkwijze"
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
                Verbeterruimte
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                Per onderdeel: hoeveel beter het beste beleid dat de AI vond uitpakt dan het huidige, in vier stappen, met wat er
                concreet verandert.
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
                Effect per groep
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                Wie gaat erop vooruit, wie levert in? Per maatregel en voor het hele voorstel.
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
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {tellers.map((x) => (
              <div key={x.label}>
                <p className="text-3xl sm:text-4xl font-bold tabular-nums">{x.getal}</p>
                <p className="text-sm mt-1 opacity-90">{x.label}</p>
              </div>
            ))}
            <div>
              <p className="text-3xl sm:text-4xl font-bold tabular-nums">v{methodiek}</p>
              <p className="text-sm mt-1 opacity-90">
                <Link href="/methodiek" className="underline underline-offset-2">
                  methodiek
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Zo lees je een analyse */}
      <section className="pagina pt-12" aria-labelledby="kop-zo-lees-je">
        <h2 id="kop-zo-lees-je" className="text-2xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
          Zo lees je een analyse
        </h2>
        <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>
          Elke analyse gebruikt dezelfde drie schalen. De getallen hieronder zijn een voorbeeld.{" "}
          <Link href="/begrippen" className="text-link">
            Alle begrippen
          </Link>
        </p>
        {uitleg}
      </section>

      {/* Kaarten */}
      <main id="thema-kaarten" className="pagina pt-12 pb-8 scroll-mt-24">
        <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
          Thema&apos;s
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-4">
          {uitgelicht.map((thema, i) => (
            <ThemaKaart key={thema.slug} thema={thema} index={i} samen={samenvatting[thema.slug]} />
          ))}
        </div>
        {rest.length ? (
          <div className="mt-8">
            <h3 className="mb-3 text-base font-semibold" style={{ color: "var(--foreground)" }}>
              Nog niet geanalyseerd
            </h3>
            <ul className="flex flex-wrap gap-2">
              {rest.map((t) => (
                <li
                  key={t.slug}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm"
                  style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)", color: "var(--muted)" }}
                  title={t.subthemas.join(", ")}
                >
                  <SlotIcoon className="shrink-0 opacity-70" />
                  {t.naam}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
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
