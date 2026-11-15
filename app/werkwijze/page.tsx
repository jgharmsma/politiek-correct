import type { Metadata } from "next";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import fotoJaap from "../images/jaap-harmsma.jpg";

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
      "Heeft de methodiek en de waardekeuzes één keer vastgesteld en zet het onderzoek aan. Kiest geen scores, maatregelen of uitkomsten.",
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
    model: "GPT-6.1 Sol (OpenAI)",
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
      "Berekent alle scores, onzekerheidsmarges en het beste pakket maatregelen. Geen agent of mens vult een score in. Elke uitkomst is met dezelfde gegevens opnieuw te berekenen.",
  },
];

const STAPPEN: { titel: string; tekst: string }[] = [
  {
    titel: "Kader",
    tekst:
      "Per thema legt de onderzoeker vast wat er gemeten wordt: subthema's, meetbare doelen, hoe Nederland er nu voor staat en waar het beste en zwakste deel van Europa zit.",
  },
  {
    titel: "Inventaris",
    tekst:
      "Per subthema: wat doet het kabinet nu, en welke andere maatregelen liggen er, van alle partijen in de Tweede Kamer, planbureaus, adviesraden en het buitenland. Ook het sterkste argument van elke politieke stroming wordt opgeschreven. Toetsbare argumenten uit het publieke debat komen hierbij, zonder de afzender. Die veranderen de score pas als het rekenmodel een effect opnieuw vaststelt.",
  },
  {
    titel: "Neutraal herschrijven",
    tekst:
      "De hoofdagent schrijft elke maatregel opnieuw op in een vast format: wat, voor wie, hoeveel, wat kost het. Zonder partijnaam en zonder politieke woordkeus.",
  },
  {
    titel: "Blind beoordelen",
    tekst:
      "Drie aparte beoordelingsrondes schatten de effecten in, zonder te weten van wie een maatregel komt of of het huidig beleid is. Een vierde ronde test dezelfde maatregelen in omgekeerde politieke bewoordingen.",
  },
  {
    titel: "Toetsen",
    tekst:
      "Eerst controleert het bronscript alle citaten, daarna beoordeelt de toetser het geheel. Na twee afgekeurde rondes wordt een onderwerp niet gepubliceerd, met de reden erbij.",
  },
  {
    titel: "Rekenen",
    tekst:
      "Het rekenmodel vergelijkt huidig beleid met alle combinaties van maatregelen, inclusief kosten. Het voorstel wijkt alleen af van het huidige beleid als het met ruime marge beter uitkomt. Daarna wordt gecontroleerd of de uitkomst blijft staan bij andere redelijke keuzes.",
  },
  {
    titel: "Uitleggen",
    tekst:
      "De hoofdagent schrijft de uitkomst in gewone taal op: wat verandert er, wie gaat erop vooruit en wie levert in. De toetser controleert of die tekst klopt met de berekening.",
  },
];

const BEPERKINGEN: string[] = [
  "Een AI-model kan een voorkeur hebben die het uit zijn trainingsdata heeft overgenomen. Blind beoordelen, meerdere rondes, de omgekeerde-bewoordingstoets en controles in code verkleinen dat risico, maar nemen het niet volledig weg.",
  "Hoofdagent (Anthropic), onderzoeker (xAI) en toetser (OpenAI) komen van drie verschillende makers, zodat ze minder snel dezelfde fouten maken. De eerste toetsrondes zijn nog door Claude gedaan; welk model elke toets deed, staat in het dossier. De controles in code wegen het zwaarst.",
  "Valt het onderzoeksmodel tijdelijk uit, dan neemt een ander model het werk over. Welk model elk stuk onderzoek heeft gedaan, staat in het dossier.",
  "Effecten van beleid in de toekomst zijn schattingen. Elke score heeft daarom een marge. Is het verschil kleiner dan de marge, dan staat er dat het verschil niet aantoonbaar is.",
  "Sommige keuzes zijn niet neutraal te maken, bijvoorbeeld dat elke persoon even zwaar telt. Die keuzes staan allemaal benoemd in de methodiek.",
  "Wonen is het eerste thema dat volgens deze werkwijze is gepubliceerd. Een groot deel van de effecten is een onderbouwde schatting, geen meting; bij elk onderdeel staat wat geschat is en hoe breed de marge is.",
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
          Van vraag tot uitkomst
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
          versienummer en wordt door de eigenaar vastgesteld.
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
