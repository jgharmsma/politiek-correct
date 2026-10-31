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
      "Resultaten landen in dossiers, scores en publicatieklare content, met controle in code waar het kan.",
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
          PolitiekCorrect.com is een onafhankelijk platform dat overheidsbeleid analyseert en doorrekent op impact per
          belangengroep, op basis van openbare bronnen en transparante methodiek.
        </p>
        <p className="leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
          Wij zijn niet gelieerd aan politieke partijen of belangenorganisaties. De analyses zijn bedoeld om burgers en
          professionals te informeren, niet om te sturen op stemgedrag.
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
              Kiest geen scores, maatregelen of uitkomsten: die komen uit AI-onderzoek en het rekenmodel.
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

      <section className="space-y-4">
        <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          Autonome AI-orchestration
        </h2>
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
        <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          Platformarchitectuur
        </h2>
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
        <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          Modellen en platforms
        </h2>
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

      <section
        className="rounded-xl p-5 sm:p-6 space-y-2"
        style={{ background: "var(--band-bg)", border: "1px solid var(--card-border)" }}
      >
        <h2 className="text-lg font-bold" style={{ color: "var(--foreground)" }}>
          Mijn rol versus het systeem
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
          Ik leg methodiek en waardekeuzes vast en beheer de orchestration. Het AI-onderzoek en het rekenmodel bepalen
          welke pakketten verdedigbaar zijn en hoe Nederland daarop scoort. Zo blijft het platform onpartijdig, en blijft
          zichtbaar waar menselijke verantwoordelijkheid stopt.
        </p>
      </section>
    </div>
  );
}
