import type { Metadata } from "next";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import fotoJaap from "../images/jaap-harmsma.jpg";
import { STAPPEN } from "@/lib/stappen";
import { SubNav } from "../components/SubNav";

export const metadata: Metadata = {
  title: "Hoe de AI werkt",
  description:
    "Welke AI-agents het onderzoek doen, welke modellen ze gebruiken, wat de mens wel en niet beslist, en welke controles er zijn.",
  alternates: { canonical: "/werkwijze" },
};

type Persoon = { naam: string; foto: StaticImageData; linkedin: string };
type Rol = { naam: string; wie: string; model: string; doet: string; persoon?: Persoon };

// Houd deze lijst gelijk met docs/methodiek.md hoofdstuk 7 en de agentbestanden in .claude/agents/.
const ROLLEN: Rol[] = [
  {
    naam: "Eigenaar",
    wie: "Mens",
    model: "Geen",
    doet:
      "Heeft de methodiek en de waardekeuzes één keer vastgesteld en zet het onderzoek aan. Kiest geen getallen, maatregelen of uitkomsten.",
    persoon: { naam: "Jaap Harmsma", foto: fotoJaap, linkedin: "https://www.linkedin.com/in/jaapharmsma/" },
  },
  {
    naam: "Hoofdagent",
    wie: "AI",
    model: "Claude Opus (Anthropic)",
    doet:
      "Heeft de methodiek opgesteld, verdeelt het werk over de andere agents, herschrijft maatregelen in neutrale taal, draait het rekenmodel en schrijft de teksten op deze site.",
  },
  {
    naam: "Onderzoeker",
    wie: "AI",
    model: "Grok 4.7 (xAI)",
    doet:
      "Zoekt cijfers, doelen en alle maatregelen op en schat hun effecten in, elke bewering met letterlijk citaat. Draait afgeschermd, zodat verborgen instructies op een webpagina de rest van het systeem niet kunnen bereiken.",
  },
  {
    naam: "Toetser",
    wie: "AI",
    model: "GPT-6 Luna (OpenAI)",
    doet:
      "Controleert het werk van de onderzoeker en de teksten op deze site: kloppen de bronnen, ontbreken er opties of groepen, en wordt elke politieke kant even streng beoordeeld? Keurt goed of af.",
  },
  {
    naam: "Architectuurreviewer",
    wie: "AI",
    model: "Claude Opus (Anthropic)",
    doet:
      "Beoordeelt de methodiek kritisch voordat die wordt vastgesteld, en zoekt naar zwakke plekken en ingebouwde politieke voorkeuren.",
  },
  {
    naam: "Bronscript",
    wie: "Code",
    model: "Geen AI",
    doet:
      "Haalt elke bron op en controleert of het geciteerde fragment er letterlijk in staat. Zo vallen verzonnen of verkeerd overgenomen bronnen op.",
  },
  {
    naam: "Rekenmodel",
    wie: "Code",
    model: "Geen AI",
    doet:
      "Berekent alle getallen, marges en het beste pakket maatregelen. Geen agent of mens vult een getal in. Elke uitkomst is met dezelfde gegevens opnieuw te berekenen.",
  },
];

const BEPERKINGEN: string[] = [
  "Een AI-model kan een voorkeur hebben die het uit zijn trainingsdata heeft overgenomen. Blind beoordelen, meerdere rondes, de omgekeerde-bewoordingstoets en controles in code verkleinen dat risico, maar nemen het niet volledig weg.",
  "Hoofdagent (Anthropic), onderzoeker (xAI) en toetser (OpenAI) komen van drie verschillende makers, zodat ze minder snel dezelfde fouten maken. De eerste toetsrondes zijn nog door Claude gedaan; welk model elke toets deed, staat in het dossier. De controles in code wegen het zwaarst.",
  "Valt het onderzoeksmodel tijdelijk uit, dan neemt een ander model het werk over. Welk model elk stuk onderzoek heeft gedaan, staat in het dossier.",
  "Effecten van beleid in de toekomst zijn schattingen. Elk getal heeft daarom een marge. Is het verschil kleiner dan de marge, dan staat er dat het verschil niet aantoonbaar is.",
  "Sommige keuzes zijn niet neutraal te maken, bijvoorbeeld dat elke persoon even zwaar telt. Die keuzes staan allemaal benoemd in de methodiek.",
  "Een groot deel van de effecten is een onderbouwde schatting, geen meting. Bij elk onderdeel staat wat geschat is en hoe breed de marge is.",
];

function Kaart({ rol }: { rol: Rol }) {
  const badge = rol.model === "Geen" ? rol.wie : `${rol.wie} · ${rol.model}`;

  return (
    <div
      className="flex h-full flex-col rounded-xl p-5"
      style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
    >
      <div className="mb-3 space-y-1">
        <h3 className="text-lg font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
          {rol.naam}
        </h3>
        <span
          className="inline-flex max-w-full text-xs font-semibold px-2 py-0.5 rounded-full"
          style={{ color: "var(--muted)", background: "var(--background)", border: "1px solid var(--card-border)" }}
        >
          {badge}
        </span>
      </div>
      <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--muted)" }}>
        {rol.doet}
      </p>
      {rol.persoon ? (
        <div className="mt-4 flex items-center gap-3">
          <Image
            src={rol.persoon.foto}
            alt={`Foto van ${rol.persoon.naam}`}
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-cover"
            style={{ border: "1px solid var(--card-border)" }}
          />
          <div className="leading-tight">
            <p className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
              {rol.persoon.naam}
            </p>
            <a
              href={rol.persoon.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link text-sm"
            >
              LinkedIn
            </a>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default function WerkwijzePagina() {
  return (
    <div className="pagina min-h-full py-12 space-y-12" style={{ background: "var(--background)" }}>
      <SubNav groep="werkt" actief="/werkwijze" />
      <header className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold" style={{ color: "var(--foreground)" }}>
          Hoe de AI werkt
        </h1>
        <p className="text-lg leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
          Het onderzoek op deze site wordt gedaan door een team van AI-agents, elk met een eigen taak. Een mens zet het
          werk aan, maar beslist niet wat eruit komt. Op deze pagina staat wie wat doet, welke modellen we gebruiken en
          waar de grenzen liggen.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          Wie doet wat
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {ROLLEN.map((r) => (
            <Kaart key={r.naam} rol={r} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          Van vraag tot uitkomst, in {STAPPEN.length} stappen
        </h2>
        <ol className="space-y-4" style={{ maxWidth: "none" }}>
          {STAPPEN.map((s, i) => (
            <li key={s.titel} className="flex gap-4">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)", color: "var(--foreground)" }}
              >
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold" style={{ color: "var(--foreground)" }}>
                  {s.titel}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
                  {s.tekst}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          Hoe de methodiek tot stand kwam
        </h2>
        <p className="leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
          De eerste opzet (versie 0.1, maart 2026) was een werkdocument. In oktober 2026 heeft de hoofdagent daarop een
          nieuwe methodiek gebaseerd. Die volgt waar mogelijk bestaande kaders, zoals de Brede Welvaart-monitor van het
          CBS. Een aparte reviewagent heeft hem kritisch beoordeeld, en de verbeteringen zijn overgenomen. Op 30
          oktober 2026 heeft de eigenaar versie 1.1 vastgesteld, inclusief de waardekeuzes die niet neutraal te maken
          zijn. Na de eerste toetsrondes en een eerste proefberekening is hij verder aangescherpt, en daarna in versie 1.6
          werkbaarder gemaakt: schattingen mogen, als ze eerlijk benoemd zijn. Elke wijziging krijgt een nieuw
          versienummer. Sinds versie 1.11.1 stelt de hoofdagent nieuwe versies vast; de eigenaar denkt mee maar beslist niet.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          Grenzen van deze aanpak
        </h2>
        <ul className="space-y-3" style={{ maxWidth: "none" }}>
          {BEPERKINGEN.map((b) => (
            <li key={b} className="flex gap-3 leading-relaxed" style={{ color: "var(--muted)" }}>
              <span aria-hidden className="shrink-0 font-bold" style={{ color: "var(--subtle)" }}>
                ·
              </span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </section>

    </div>
  );
}
