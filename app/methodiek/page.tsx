import type { Metadata } from "next";
import Link from "next/link";
import { GLOBALE_DOELEN, type GlobalDoel } from "@/lib/data/types";

export const metadata: Metadata = {
  title: "Methodiek | PolitiekCorrect.com",
  description:
    "Hoe beoordeelt PolitiekCorrect.com politieke maatregelen? Uitleg over de scoringsmethode, belangengroepen en onpartijdigheidsprincipes.",
};

const ZEVEN_DOELEN_BESCHRIJVING: Record<GlobalDoel, string> = {
  G1: "Kwaliteit van leven, gezondheid en veiligheid van alle burgers",
  G2: "Gezonde overheidsfinanciën, werkgelegenheid en koopkracht",
  G3: "Toegang tot onderwijs, zorg en wonen ongeacht achtergrond",
  G4: "Bescherming van leefomgeving en biodiversiteit",
  G5: "Beleid werkt niet ten koste van toekomstige generaties",
  G6: "Politiek, juridisch en praktisch haalbaar",
  G7: "Burgers begrijpen waarom een keuze is gemaakt",
};

const SCORE_LEGENDE: {
  sym: string;
  bg: string;
  text: string;
  label: string;
}[] = [
  { sym: "++", bg: "#166534", text: "#f0fdf4", label: "Sterk positief, goed onderbouwd" },
  { sym: "+", bg: "#2e86ab", text: "#f0f9ff", label: "Positief, richting duidelijk" },
  { sym: "0", bg: "#64748b", text: "#f8fafc", label: "Neutraal of geen effect" },
  { sym: "-", bg: "#ea580c", text: "#fff7ed", label: "Negatief effect" },
  { sym: "--", bg: "#b91c1c", text: "#fef2f2", label: "Sterk negatief, goed onderbouwd" },
  { sym: "?", bg: "#7c3aed", text: "#faf5ff", label: "Onvoldoende data, kennislacune" },
];

const KWETSBARE_PILLS = [
  "Laag inkomen",
  "Bijstand",
  "Beperking",
  "Schulden",
  "Eenoudergezin",
  "Kinderen in armoede",
];

function IconDatabase() {
  return (
    <svg className="h-10 w-10 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
      <path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
    </svg>
  );
}

function IconScale() {
  return (
    <svg className="h-10 w-10 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M12 3v18M5 21h14" strokeLinecap="round" />
      <path d="M7 14l5-8 5 8" strokeLinejoin="round" />
    </svg>
  );
}

function IconCompass() {
  return (
    <svg className="h-10 w-10 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="m12 7 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5z" strokeLinejoin="round" />
    </svg>
  );
}

function IconWarning() {
  return (
    <svg className="h-8 w-8 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M12 9v4M12 17h.01" strokeLinecap="round" />
      <path d="M10.3 3.3 2.6 18a2 2 0 0 0 1.8 2.8h15.2a2 2 0 0 0 1.8-2.8L13.7 3.3a2 2 0 0 0-3.4 0z" strokeLinejoin="round" />
    </svg>
  );
}

function IconLeaf() {
  return (
    <svg className="h-8 w-8 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M12 22c-4-4-7-9-7-14a7 7 0 0 1 14 0c0 5-3 10-7 14z" strokeLinejoin="round" />
      <path d="M12 22V12" strokeLinecap="round" />
    </svg>
  );
}

function IconLimitation() {
  return (
    <svg className="h-5 w-5 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M15 9l-6 6M9 9l6 6" strokeLinecap="round" />
    </svg>
  );
}

export default function MethodiekPagina() {
  const doelenLijst = (Object.keys(GLOBALE_DOELEN) as GlobalDoel[]).map((code) => ({
    code,
    titel: GLOBALE_DOELEN[code],
    zin: ZEVEN_DOELEN_BESCHRIJVING[code],
  }));

  return (
    <div className="min-h-full" style={{ background: "var(--background)" }}>
      {/* Hero */}
      <section className="border-b" style={{ borderColor: "var(--card-border)", background: "var(--card-bg)" }}>
        <div className="max-w-5xl mx-auto px-4 pt-8 pb-10 sm:pt-12 sm:pb-14">
          <p className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold border-2 transition hover:bg-[#ecf2fb]"
              style={{ borderColor: "var(--card-border)", color: "var(--foreground)" }}
            >
              <span aria-hidden className="text-base leading-none">
                ←
              </span>
              Terug naar overzicht
            </Link>
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4" style={{ color: "var(--foreground)" }}>
            Hoe werkt PolitiekCorrect.com?
          </h1>
          <p className="text-lg sm:text-xl max-w-3xl leading-relaxed" style={{ color: "var(--muted)" }}>
            Geen meningen, geen agenda. Alleen data, doorrekeningen en eerlijke afwegingen.
          </p>
          <p
            className="mt-6 max-w-3xl rounded-lg px-4 py-3 text-sm leading-relaxed"
            style={{ background: "var(--notice-bg)", color: "var(--notice-text)", border: "1px solid var(--notice-border)" }}
          >
            Deze pagina beschrijft nog de proefversie v0.1. Inmiddels is een nieuwe methodiek (v1.1) vastgesteld, met
            onder meer acht uitkomstdoelen, veertien thema&apos;s, vergelijking met de Europese top, verplichte
            kostendekking en onafhankelijke toetsing van elk onderzoek. Deze uitleg wordt binnenkort vervangen.
          </p>
        </div>
      </section>

      {/* Korte achtergrond (bestaande tekst) */}
      <section className="max-w-3xl mx-auto px-4 pt-2 pb-8 sm:pb-10">
        <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
          Wat is PolitiekCorrect.com?
        </h2>
        <div className="space-y-3 text-sm sm:text-base leading-relaxed" style={{ color: "var(--muted)" }}>
          <p>
            PolitiekCorrect.com is een onpartijdig beleidsanalyseplatform. Het platform beoordeelt
            concrete politieke maatregelen op hun feitelijke impact per belangengroep. De naam
            verwijst niet naar de politiek-correcte beweging, maar naar de letterlijke betekenis:
            politiek dat correct is, feitelijk en aantoonbaar.
          </p>
          <p>
            De aanleiding is simpel. Veel politieke beslissingen zijn aantoonbaar suboptimaal, niet
            per se door slechte bedoelingen, maar door structurele oorzaken: coalitielogica,
            kortetermijndenken, gebrek aan inhoudelijke expertise en een gebrek aan transparantie
            over wie de prijs betaalt voor welk besluit.
          </p>
          <p>
            Het platform vervangt geen democratische besluitvorming. Het maakt de kwaliteit van die
            besluitvorming inzichtelijker.
          </p>
        </div>
      </section>

      {/* Drie stappen */}
      <section className="max-w-5xl mx-auto px-4 py-10 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          <div
            className="rounded-2xl p-6 sm:p-7 flex flex-col h-full shadow-sm"
            style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
          >
            <div className="flex items-start gap-4 mb-4">
              <span
                className="text-2xl font-bold tabular-nums shrink-0 w-9 h-9 flex items-center justify-center rounded-full"
                style={{ background: "var(--band-bg)", color: "var(--foreground)" }}
              >
                1
              </span>
              <IconDatabase />
            </div>
            <h2 className="text-lg font-bold mb-2" style={{ color: "var(--foreground)" }}>
              Data verzamelen
            </h2>
            <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--muted)" }}>
              CPB-rapporten, parlementaire stukken en openbare onderzoeksdata vormen de basis.
              Politieke opvattingen zijn geen bron.
            </p>
          </div>

          <div
            className="rounded-2xl p-6 sm:p-7 flex flex-col h-full shadow-sm"
            style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
          >
            <div className="flex items-start gap-4 mb-4">
              <span
                className="text-2xl font-bold tabular-nums shrink-0 w-9 h-9 flex items-center justify-center rounded-full"
                style={{ background: "var(--band-bg)", color: "var(--foreground)" }}
              >
                2
              </span>
              <IconScale />
            </div>
            <h2 className="text-lg font-bold mb-2" style={{ color: "var(--foreground)" }}>
              Impact doorrekenen
            </h2>
            <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--muted)" }}>
              Elke maatregel wordt gescoord per belangengroep op een schaal van -- tot ++. Onzekerheid
              wordt altijd benoemd, nooit ingevuld met aannames.
            </p>
          </div>

          <div
            className="rounded-2xl p-6 sm:p-7 flex flex-col h-full shadow-sm"
            style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
          >
            <div className="flex items-start gap-4 mb-4">
              <span
                className="text-2xl font-bold tabular-nums shrink-0 w-9 h-9 flex items-center justify-center rounded-full"
                style={{ background: "var(--band-bg)", color: "var(--foreground)" }}
              >
                3
              </span>
              <IconCompass />
            </div>
            <h2 className="text-lg font-bold mb-2" style={{ color: "var(--foreground)" }}>
              Advies formuleren
            </h2>
            <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--muted)" }}>
              De hoogste totaalscore bepaalt het advies. Een compromis is een valide uitkomst.
              Kwetsbare groepen krijgen altijd een expliciete vangnetcheck.
            </p>
          </div>
        </div>
      </section>

      {/* Drie informatielagen (zelfde inhoud als voorheen) */}
      <section className="max-w-5xl mx-auto px-4 pb-10 sm:pb-12">
        <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
          Drie informatielagen op de site
        </h2>
        <p className="text-sm sm:text-base mb-6 max-w-3xl" style={{ color: "var(--muted)" }}>
          Dezelfde analyse wordt op drie detailniveaus gepresenteerd. Jij kiest hoe diep je gaat.
          Laag 3 is de databron; laag 1 en 2 zijn vereenvoudigde weergaven. Er wordt niets weggelaten
          of afgezwakt.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              laag: "Laag 1",
              naam: "Een oogopslag",
              omschrijving:
                "Visuele score per thema. Geen uitleg, geen context. Puur de uitkomst vertaald naar een getal en kleur.",
            },
            {
              laag: "Laag 2",
              naam: "Vertel me meer",
              omschrijving:
                "Impact-matrix per maatregel: welke groepen worden geraakt en hoe? Kort AI-advies op basis van de scores.",
            },
            {
              laag: "Laag 3",
              naam: "Volledige onderbouwing",
              omschrijving:
                "Alle bronnen, doorrekeningen, kennislacunes en de stapsgewijze redenering. Downloadbaar voor journalisten en onderzoekers.",
            },
          ].map((item) => (
            <div
              key={item.laag}
              className="rounded-xl p-5 h-full"
              style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
            >
              <p className="text-xs font-mono font-bold mb-1" style={{ color: "var(--subtle)" }}>
                {item.laag}
              </p>
              <h3 className="text-base font-bold mb-2" style={{ color: "var(--foreground)" }}>
                {item.naam}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {item.omschrijving}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Scoringslegenda */}
      <section className="border-y py-10 sm:py-12" style={{ background: "var(--band-bg)", borderColor: "var(--card-border)" }}>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8" style={{ color: "var(--foreground)" }}>
            Zo lees je de scores
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {SCORE_LEGENDE.map((item) => (
              <div
                key={item.sym}
                className="rounded-xl p-4 min-h-[120px] flex flex-col justify-between shadow-sm"
                style={{ background: item.bg, color: item.text }}
              >
                <span className="text-2xl sm:text-3xl font-bold font-mono">{item.sym}</span>
                <span className="text-xs sm:text-sm font-medium leading-snug opacity-95">{item.label}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-sm mt-6 max-w-2xl mx-auto" style={{ color: "var(--muted)" }}>
            De groepsscores worden gewogen op basis van de zeven globale doelen en opgeteld tot een
            totaalscore per maatregel. De hoogste score leidt tot de aanbeveling, met expliciete
            vermelding van afwegingen.
          </p>
        </div>
      </section>

      {/* Twee checks */}
      <section className="max-w-5xl mx-auto px-4 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div
            className="rounded-2xl p-6 sm:p-7"
            style={{
              background: "var(--card-bg)",
              border: "2px solid #fecaca",
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            }}
          >
            <div className="flex gap-4 mb-4" style={{ color: "#b45309" }}>
              <IconWarning />
              <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>
                Kwetsbaarheidsvlag
              </h2>
            </div>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
              Als een maatregel voor de gemiddelde burger positief uitpakt maar voor kwetsbare groepen
              significant negatief, wordt dat expliciet gemarkeerd. Een vangnetbepaling is dan
              verplicht onderdeel van het advies.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {KWETSBARE_PILLS.map((label) => (
                <span
                  key={label}
                  className="text-xs font-medium px-2.5 py-1 rounded-full"
                  style={{
                    color: "#9a3412",
                    background: "#ffedd5",
                    border: "1px solid #fdba74",
                  }}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div
            className="rounded-2xl p-6 sm:p-7"
            style={{
              background: "var(--card-bg)",
              border: "2px solid #86efac",
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            }}
          >
            <div className="flex gap-4 mb-4" style={{ color: "#15803d" }}>
              <IconLeaf />
              <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>
                Klimaatcheck
              </h2>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              Klimaat is geen apart thema maar een dwarsverband. Bij elke maatregel: verhoogt of
              verlaagt het de CO₂-uitstoot? Welke economische risico&apos;s ontstaan op 10–30 jaar
              als klimaateffecten worden genegeerd? Effecten worden gekwantificeerd waar data
              beschikbaar is; negeren van klimaat leidt tot een &apos;incompleet&apos;-markering.
            </p>
          </div>
        </div>
      </section>

      {/* Zeven doelen */}
      <section className="border-t py-10 sm:py-14" style={{ borderColor: "var(--card-border)", background: "var(--background)" }}>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-2" style={{ color: "var(--foreground)" }}>
            Zeven doelen die altijd meewegen
          </h2>
          <p className="text-center text-base max-w-2xl mx-auto mb-8 sm:mb-10" style={{ color: "var(--muted)" }}>
            Elke analyse wordt getoetst aan deze kaders. Ze gelden voor elk thema en elke maatregel.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {doelenLijst.slice(0, 4).map((d, i) => (
              <div
                key={d.code}
                className="rounded-xl p-5 h-full"
                style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
              >
                <p className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color: "var(--subtle)" }}>
                  {d.code}
                </p>
                <h3 className="text-base font-bold mb-2" style={{ color: "var(--foreground)" }}>
                  {d.titel}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {d.zin}
                </p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4 max-w-5xl lg:mx-auto">
            {doelenLijst.slice(4, 7).map((d) => (
              <div
                key={d.code}
                className="rounded-xl p-5 h-full"
                style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
              >
                <p className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color: "var(--subtle)" }}>
                  {d.code}
                </p>
                <h3 className="text-base font-bold mb-2" style={{ color: "var(--foreground)" }}>
                  {d.titel}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {d.zin}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Belangengroepen - kort, uit originele pagina */}
      <section className="max-w-3xl mx-auto px-4 pb-10">
        <h2 className="text-xl font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Belangengroepen
        </h2>
        <div className="space-y-3 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          <p>
            Bij elke maatregel wordt de impact beoordeeld voor een standaardset belangengroepen. De
            lijst is een vertrekpunt en kan per thema worden uitgebreid met specifieke subgroepen.
          </p>
          <p>
            Groepen worden beschreven op basis van hun situatie en belang, zonder waardeoordeel over
            die situatie. Groepen overlappen in de praktijk: iemand in de bijstand is ook huurder,
            ook burger, ook potentieel arbeidsmarktdeelnemer. De impact wordt gescoord vanuit de rol
            die relevant is voor de betreffende maatregel.
          </p>
          <p>
            De verhouding tussen werkenden en mensen met een uitkering is politiek gevoelig. Het
            platform neemt geen normatieve positie in. Wat het platform wel doet is de feitelijke
            situatie transparant doorrekenen: netto inkomensverschillen, financiële prikkels en
            meetbare effecten van beleidswijzigingen op beide groepen.
          </p>
        </div>
      </section>

      {/* Accordion principes */}
      <section className="border-t py-10 sm:py-14" style={{ borderColor: "var(--card-border)", background: "var(--band-bg)" }}>
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
            Onze principes
          </h2>
          <p className="text-base mb-8" style={{ color: "var(--muted)" }}>
            Dit platform heeft geen politieke kleur, geen achterban en geen belang bij een bepaalde
            uitkomst. De onderstaande principes zijn bindend voor alle analyses.
          </p>
          <div className="space-y-3">
            <details
              className="group rounded-xl overflow-hidden"
              style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
            >
              <summary className="cursor-pointer list-none px-5 py-4 font-semibold flex items-center justify-between gap-3 [&::-webkit-details-marker]:hidden" style={{ color: "var(--foreground)" }}>
                Bronnen boven meningen
                <span className="text-lg transition-transform group-open:rotate-180" aria-hidden>
                  ▼
                </span>
              </summary>
              <div className="px-5 pb-4 pt-0 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                Elke conclusie is herleidbaar naar data, onderzoek of modellen. Politieke opvattingen,
                ook breed gedragen, zijn geen bron.
              </div>
            </details>

            <details
              className="group rounded-xl overflow-hidden"
              style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
            >
              <summary className="cursor-pointer list-none px-5 py-4 font-semibold flex items-center justify-between gap-3 [&::-webkit-details-marker]:hidden" style={{ color: "var(--foreground)" }}>
                Geen sturende taal
                <span className="text-lg transition-transform group-open:rotate-180" aria-hidden>
                  ▼
                </span>
              </summary>
              <div className="px-5 pb-4 pt-0 text-sm leading-relaxed">
                Begrippen als eerlijk of rechtvaardig worden alleen gebruikt als ze vooraf zijn
                gedefinieerd. Framing via woordkeuze is niet toegestaan.
              </div>
            </details>

            <details
              className="group rounded-xl overflow-hidden"
              style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
            >
              <summary className="cursor-pointer list-none px-5 py-4 font-semibold flex items-center justify-between gap-3 [&::-webkit-details-marker]:hidden" style={{ color: "var(--foreground)" }}>
                Onzekerheid is een uitkomst
                <span className="text-lg transition-transform group-open:rotate-180" aria-hidden>
                  ▼
                </span>
              </summary>
              <div className="px-5 pb-4 pt-0 text-sm leading-relaxed">
                Als beschikbare data onvoldoende is om een conclusie te trekken, is dat het advies.
                Het systeem speculeert niet om toch een antwoord te produceren.
              </div>
            </details>

            <details
              className="group rounded-xl overflow-hidden"
              style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
            >
              <summary className="cursor-pointer list-none px-5 py-4 font-semibold flex items-center justify-between gap-3 [&::-webkit-details-marker]:hidden" style={{ color: "var(--foreground)" }}>
                Alle groepen wegen gelijk
                <span className="text-lg transition-transform group-open:rotate-180" aria-hidden>
                  ▼
                </span>
              </summary>
              <div className="px-5 pb-4 pt-0 text-sm leading-relaxed">
                Geen enkele belangengroep krijgt vooraf meer gewicht. Afwijkingen zijn alleen
                toegestaan als de doelenboom dat expliciet bepaalt.
              </div>
            </details>

            <details
              className="group rounded-xl overflow-hidden"
              style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
            >
              <summary className="cursor-pointer list-none px-5 py-4 font-semibold flex items-center justify-between gap-3 [&::-webkit-details-marker]:hidden" style={{ color: "var(--foreground)" }}>
                Compromis is valide
                <span className="text-lg transition-transform group-open:rotate-180" aria-hidden>
                  ▼
                </span>
              </summary>
              <div className="px-5 pb-4 pt-0 text-sm leading-relaxed">
                Een advies mag uitkomen op een compromisoplossing. De afweging die daartoe leidt
                wordt altijd volledig inzichtelijk gemaakt.
              </div>
            </details>

            <details
              className="group rounded-xl overflow-hidden"
              style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
            >
              <summary className="cursor-pointer list-none px-5 py-4 font-semibold flex items-center justify-between gap-3 [&::-webkit-details-marker]:hidden" style={{ color: "var(--foreground)" }}>
                Extra bronvermelding bij gevoelige topics
                <span className="text-lg transition-transform group-open:rotate-180" aria-hidden>
                  ▼
                </span>
              </summary>
              <div className="px-5 pb-4 pt-0 text-sm leading-relaxed">
                Bij politiek beladen onderwerpen worden alle bronnen expliciet benoemd en is de
                redenering stap voor stap traceerbaar.
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* Beperkingen */}
      <section className="py-10 sm:py-12">
        <div className="max-w-3xl mx-auto px-4 rounded-2xl p-6 sm:p-8" style={{ background: "var(--band-bg)" }}>
          <h2 className="text-xl sm:text-2xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
            Wat dit platform niet is
          </h2>
          <ul className="space-y-4">
            {[
              "Scores worden niet automatisch bijgewerkt. De analysedatum is altijd zichtbaar.",
              "Politieke haalbaarheid is een aparte indicator, geen onderdeel van de totaalscore.",
              "Groepsimpacts zijn gemiddelden. Binnen een groep bestaan grote verschillen.",
              "Laag 3 met volledige bronnen is nog in ontwikkeling.",
            ].map((tekst) => (
              <li key={tekst} className="flex gap-3 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                <span className="shrink-0" style={{ color: "#64748b" }}>
                  <IconLimitation />
                </span>
                <span>{tekst}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm" style={{ color: "var(--subtle)" }}>
            Scores met een ? markeren kennislacunes: onderwerpen waarover onvoldoende betrouwbare
            data beschikbaar is. Deze worden niet ingevuld met aannames.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16" style={{ background: "var(--stat-bg)", color: "#f8fafc" }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Klaar om te beginnen?</h2>
          <Link
            href="/"
            className="inline-flex justify-center items-center rounded-lg px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
            style={{ background: "linear-gradient(180deg, #f59e0b 0%, #d97706 100%)" }}
          >
            Bekijk de analyses
          </Link>
        </div>
      </section>

      <footer className="border-t" style={{ borderColor: "var(--card-border)", background: "var(--card-bg)" }}>
        <div className="max-w-5xl mx-auto px-4 py-5">
          <p className="text-sm" style={{ color: "var(--subtle)" }}>
            {new Date().getFullYear()} PolitiekCorrect.com. Geen partijpolitieke affiliatie.
          </p>
        </div>
      </footer>
    </div>
  );
}
