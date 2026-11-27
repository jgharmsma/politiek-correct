import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import fotoJaap from "../images/jaap-harmsma.jpg";

export const metadata: Metadata = {
  title: "Over",
  description:
    "PolitiekCorrect.com: onafhankelijke beleidsdoorrekening, gebouwd door Jaap Harmsma met autonome AI-orchestration via Claude, Codex, Cursor, Openclaw en OpenRouter.",
  alternates: { canonical: "/over" },
};

const CAPABILITIES: { titel: string; tekst: string }[] = [
  {
    titel: "Taken verdelen en aansturen",
    tekst:
      "Agents met vaste taken (regie, onderzoek, toets, review) die werk aan elkaar overdragen binnen de methodiek.",
  },
  {
    titel: "Lange onderzoekruns",
    tekst:
      "Meerdaagse trajecten zonder dat elk tussenresultaat handmatig hoeft: van bronnen tot beoordeelde maatregelen.",
  },
  {
    titel: "Automatische verwerking",
    tekst:
      "Resultaten landen in dossiers, berekeningen en publicatieklare content, met controle in code waar het kan.",
  },
  {
    titel: "Dashboard en optimalisatie",
    tekst:
      "Aansturing en monitoring via een eigen dashboard (Mission Control), met continue optimalisatie van de workflow.",
  },
];

const PLATFORM_LAYERS: { titel: string; tekst: string }[] = [
  {
    titel: "Orchestratie",
    tekst: "Openclaw zet taken uit, coördineert agents en koppelt resultaten terug.",
  },
  {
    titel: "Uitvoering",
    tekst:
      "Specialist Runner draait geïsoleerde agent-runs met vaste pipelines en multi-model routes.",
  },
  {
    titel: "Besturing",
    tekst: "Mission Control is het dashboard voor status, transcripts, gebruik en optimalisatie.",
  },
];

const PLATFORM_PUNTEN: { titel: string; tekst: string }[] = [
  {
    titel: "Geïsoleerde runtime",
    tekst: "Uitvoering in een afgeschermde runtime met vaste rechtengrenzen en policy in code.",
  },
  {
    titel: "Pipelines met reviewlussen",
    tekst: "Werkstroomsjablonen met kwaliteits- en security-review, afgedwongen in software.",
  },
  {
    titel: "Multi-provider routing",
    tekst: "Cursor, Claude, Codex en OpenRouter, met automatische terugval bij uitval.",
  },
  {
    titel: "Betrouwbaarheid in code",
    tekst: "Parallelle worktrees, timeouts, hervatting, herstel na herstart. Statussen niet door een LLM beslist.",
  },
];

const STACK = ["Claude", "Codex", "Cursor", "Openclaw (custom)", "OpenRouter"];

export default function OverPage() {
  return (
    <div className="pagina min-h-full py-12 space-y-10" style={{ background: "var(--background)" }}>
      <header className="space-y-4">
        <h1 className="text-3xl font-bold" style={{ color: "var(--foreground)" }}>
          Over PolitiekCorrect.com
        </h1>
        <p className="leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
          PolitiekCorrect.com rekent overheidsbeleid door: hoeveel beter het kan, en wie erop vooruit of achteruit gaat. We
          gebruiken alleen openbare bronnen en een openbare methodiek. We zijn niet verbonden aan een partij of
          belangenorganisatie, en we geven geen stemadvies.
        </p>
      </header>

      <div
        className="rounded-xl p-5 sm:p-6"
        style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
      >
        <p
          className="text-xs font-semibold uppercase tracking-wide mb-2 leading-snug"
          style={{ color: "var(--subtle)" }}
        >
          Eigenaar en ontwikkelaar
        </p>
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <Image
            src={fotoJaap}
            alt="Foto van Jaap Harmsma"
            width={72}
            height={72}
            className="h-[72px] w-[72px] rounded-full object-cover shrink-0"
            style={{ border: "1px solid var(--card-border)" }}
          />
          <div className="min-w-0 space-y-2">
            <p className="text-lg font-semibold" style={{ color: "var(--foreground)" }}>
              Jaap Harmsma
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
              Bouwer van PolitiekCorrect.com. Ontwerpt methodiek, orchestration en waarborgen, en zet onderzoekruns aan.
              Kiest geen getallen, maatregelen of uitkomsten: die komen uit AI-onderzoek en het rekenmodel.
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
              <a
                href="https://www.linkedin.com/in/jaapharmsma/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/jgharmsma"
                target="_blank"
                rel="noopener noreferrer me"
                className="text-link"
              >
                GitHub
              </a>
              <a
                href="https://jaapharmsma.nl"
                target="_blank"
                rel="noopener noreferrer author"
                className="text-link"
              >
                jaapharmsma.nl
              </a>
              <Link href="/werkwijze" className="text-link">
                Hoe de rollen werken
              </Link>
              <Link href="/methodiek" className="text-link">
                Methodiek
              </Link>
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-3" aria-labelledby="kop-correcties">
        <h2 id="kop-correcties" className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          Fouten en correcties
        </h2>
        <p className="leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
          Elke bewering op deze site heeft een bron met een letterlijk citaat, en elk getal komt uit het rekenmodel. Vinden we of
          iemand anders een fout, dan rekenen we het onderdeel opnieuw door. De vorige versie blijft bewaard, en bij het onderdeel
          staat met welke versie van de methodiek het is berekend.
        </p>
      </section>

      <section className="space-y-3" aria-labelledby="kop-financiering">
        <h2 id="kop-financiering" className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          Financiering
        </h2>
        <p className="leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
          PolitiekCorrect.com is een privéproject van Jaap Harmsma. Hij betaalt alle kosten zelf, zoals de AI-modellen, de servers
          en de domeinnaam. Er zijn geen andere geldgevers: geen subsidies, sponsors, donateurs of opdrachtgevers. Het project
          verdient niets: geen advertenties, geen betaalde rapporten, geen adviesopdrachten. Er is geen band met een bedrijf.
        </p>
        <p className="leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
          Later kunnen we een bijdrage aannemen om de kosten te dekken, in geld of als gedoneerde AI-capaciteit. Een bijdrage
          geeft nooit invloed op de methodiek, de onderwerpen of de uitkomsten. Neemt PolitiekCorrect ooit geld of capaciteit aan,
          dan staat hier van wie.
        </p>
      </section>

      <section id="contact" className="scroll-mt-24 space-y-3" aria-labelledby="kop-contact">
        <h2 id="kop-contact" className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          Contact
        </h2>
        <p className="leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
          Een vast contactadres volgt. Heb je een idee voor beter beleid, stuur het dan in via{" "}
          <Link href="/ideeen" className="text-link">
            ideeën insturen
          </Link>
          . Vragen over hoe we rekenen, staan meestal beantwoord in de{" "}
          <Link href="/methodiek" className="text-link">
            methodiek
          </Link>{" "}
          en bij de{" "}
          <Link href="/begrippen" className="text-link">
            begrippen
          </Link>
          .
        </p>
      </section>

      <details className="uitklap rounded-xl p-5 sm:p-6" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
        <summary className="flex items-center gap-2 text-xl font-bold" style={{ color: "var(--foreground)" }}>
          <span className="pijl" aria-hidden>
            ›
          </span>
          Technische achtergrond
        </summary>
        <div className="mt-6 space-y-10">
      <section className="space-y-4">
        <h3 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>
          Autonome AI-orchestration
        </h3>
        <p className="leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
          PolitiekCorrect.com is een productie-casus van hoe ik autonome AI-agents inzet op serieuze, meerdaagse
          onderzoekstaken: van bronnen verzamelen tot doorrekenen en publicatieklare output, met vaste methodiek en
          controle in code. Een gestuurd systeem van taken en modellen op een zelfgebouwd operationsplatform.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CAPABILITIES.map((item) => (
            <div
              key={item.titel}
              className="rounded-xl p-5"
              style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
            >
              <p className="font-semibold mb-1" style={{ color: "var(--foreground)" }}>
                {item.titel}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
                {item.tekst}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>
          Platformarchitectuur
        </h3>
        <p className="leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
          Onder PolitiekCorrect ligt een eigen AI-operationsstack in drie lagen:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {PLATFORM_LAYERS.map((laag, i) => (
            <div
              key={laag.titel}
              className="rounded-xl p-5"
              style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
            >
              <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "var(--subtle)" }}>
                Laag {i + 1}
              </p>
              <p className="font-semibold mb-1" style={{ color: "var(--foreground)" }}>
                {laag.titel}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
                {laag.tekst}
              </p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PLATFORM_PUNTEN.map((item) => (
            <div
              key={item.titel}
              className="rounded-xl p-5"
              style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
            >
              <p className="font-semibold mb-1" style={{ color: "var(--foreground)" }}>
                {item.titel}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
                {item.tekst}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>
          Modellen en platforms
        </h3>
        <p className="leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
          Deze stack stuurt het onderzoek achter PolitiekCorrect aan. Openclaw is de eigen orchestration-gateway;
          welk model welke taak deed, blijft traceerbaar in het dossier.
        </p>
        <div className="flex flex-wrap gap-2">
          {STACK.map((label) => (
            <span
              key={label}
              className="rounded-full px-3 py-1.5 text-sm font-semibold"
              style={{
                color: "var(--foreground)",
                background: "var(--card-bg)",
                border: "1px solid var(--card-border)",
              }}
            >
              {label}
            </span>
          ))}
        </div>
      </section>

        </div>
      </details>

      <section
        className="rounded-xl p-5 sm:p-6 space-y-2"
        style={{ background: "var(--band-bg)", border: "1px solid var(--card-border)" }}
      >
        <h2 className="text-lg font-bold" style={{ color: "var(--foreground)" }}>
          Mijn rol versus het systeem
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
          Ik heb de waardekeuzes vastgesteld en beheer de orchestration. Nieuwe versies van de methodiek stelt de hoofdagent vast;
          ik denk mee, maar beslis niet. Het AI-onderzoek en het rekenmodel bepalen
          welke pakketten verdedigbaar zijn en hoeveel beter het kan. Zo blijft het platform onpartijdig, en blijft
          zichtbaar waar menselijke verantwoordelijkheid stopt.
        </p>
      </section>
    </div>
  );
}
