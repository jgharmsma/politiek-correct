import type { Metadata } from "next";
import Link from "next/link";
import { STAPPEN } from "@/lib/stappen";
import { METHODIEK_VERSIE } from "@/lib/site";
import { SubNav } from "../components/SubNav";
import { GRENZEN_TEKST, VerbeterMeter } from "../components/scoretaal";

export const metadata: Metadata = {
  title: "Methodiek",
  description:
    "Hoe PolitiekCorrect de verbeterruimte van het huidige beleid berekent: doelen, meetlat, beoordeling van maatregelen, harde regels, waarborgen en waardekeuzes.",
  alternates: { canonical: "/methodiek" },
};

// Houd deze pagina gelijk met docs/methodiek.md. Gewone taal; het jargon staat alleen in het volledige document.
const VASTGESTELD = "27 november 2026";

// Laatste versies; de volledige geschiedenis staat in docs/methodiek.md.
const CHANGELOG: [string, string, string][] = [
  ["1.17.2", "27 november 2026", "De verbeterruimte staat als meter in vier stappen, met daaronder wat er concreet verandert; de punten zijn een detail."],
  ["1.17.1", "27 november 2026", "Bezoekers kunnen ideeën insturen; die gaan in het ideeënregister, met dezelfde regels als andere ideeën."],
  ["1.17", "26 november 2026", "Ideeënregister met een wekelijkse zoektocht naar ideeën, systeemalternatieven en ideeën die de AI zelf bedenkt."],
  ["1.16", "26 november 2026", "Eerst verkennen, eerst één proefonderdeel per thema, vaste varianten en een marge per maatregel."],
  ["1.15", "15 november 2026", "Publieke argumententoets: toetsbare argumenten uit het debat worden onderzocht."],
  ["1.14", "10 november 2026", "Regels over hoger recht en over kosten die van een andere maatregel afhangen."],
  ["1.13", "9 november 2026", "Het hoofdgetal is de verbeterruimte in punten, met vaste woorden op de voorzichtige schatting."],
];

const IN_1_MINUUT: string[] = [
  "Per onderwerp kiezen we meetbare doelen en meten we hoe Nederland ervoor staat, op een schaal van 0 tot 100.",
  "We verzamelen alle serieuze maatregelen: van het kabinet, alle partijen, planbureaus, het buitenland en ingestuurde ideeën.",
  "AI beoordeelt elke maatregel blind, zonder te weten van wie hij komt. Een rekenmodel, geen mens, kiest het beste pakket.",
  "De verbeterruimte zegt hoeveel beter dat pakket uitpakt dan het huidige beleid, met een marge en een voorzichtige schatting.",
  "Harde regels beschermen kwetsbare groepen, wet en verdragen, en de begroting. Bronnen worden in code nagelopen en een onafhankelijke toetser keurt alles goed of af.",
];

const NAV: { href: string; label: string }[] = [
  { href: "#minuut", label: "In 1 minuut" },
  { href: "#stappen", label: "Stappen" },
  { href: "#argumenten", label: "Argumenten" },
  { href: "#beleidsscore", label: "Het getal" },
  { href: "#kaders", label: "Kaders" },
  { href: "#harde-regels", label: "Harde regels" },
  { href: "#doelen", label: "Doelen" },
  { href: "#waarborgen", label: "Waarborgen" },
  { href: "#verdieping", label: "Verdieping" },
];

const DOELEN: { code: string; titel: string; zin: string }[] = [
  { code: "D1", titel: "Bestaanszekerheid en welvaart", zin: "Inkomen, koopkracht, werk, vaste lasten en belastingdruk." },
  { code: "D2", titel: "Gezondheid en welbevinden", zin: "Lichamelijke en mentale gezondheid, tevredenheid met het leven." },
  { code: "D3", titel: "Veiligheid", zin: "Veilig op straat, online en als land." },
  { code: "D4", titel: "Gelijke kansen", zin: "Toegang tot onderwijs, zorg, wonen en werk, ongeacht achtergrond." },
  { code: "D5", titel: "Vrijheid en rechtsstaat", zin: "Grondrechten, rechtszekerheid, eigendom, keuzevrijheid en regeldruk." },
  { code: "D6", titel: "Samenhang en vertrouwen", zin: "Vertrouwen in elkaar en in de overheid, democratische en nationale zeggenschap." },
  { code: "D7", titel: "Leefomgeving, natuur en klimaat", zin: "Schone lucht en water, natuur, klimaat en ruimte." },
  { code: "D8", titel: "Houdbaar voor later", zin: "Gezonde overheidsfinanciën en geen rekening doorschuiven naar volgende generaties." },
];

const HARDE_REGELS: { titel: string; tekst: string }[] = [
  {
    titel: "Kwetsbare groepen",
    tekst:
      "Een groep met weinig financiële buffer mag er niet sterk op achteruitgaan, tenzij het voorstel dat zelf compenseert. De 20% huishoudens met de laagste inkomens valt daar altijd onder.",
  },
  {
    titel: "Wet en verdragen",
    tekst:
      "Een voorstel mag niet in strijd zijn met de Grondwet, Europees recht of verdragen. Vraagt het een wetswijziging, dan staat dat erbij.",
  },
  {
    titel: "Alles is betaald",
    tekst: "Elk voorstel is betaald. Wie zegt wat het kost, zegt ook wie dat betaalt.",
  },
  {
    titel: "Geen tegenstrijdigheden",
    tekst: "Maatregelen in één voorstel mogen elkaar niet tegenspreken.",
  },
  {
    titel: "Afbouwen, niet afpakken",
    tekst:
      "Schrapt het voorstel een regeling waarop mensen langlopende verplichtingen hebben gebaseerd, zoals een hypotheek of een erfpachtcontract, dan wordt die geleidelijk afgebouwd, standaard in tien jaar. Dat kost het voorstel een deel van zijn winst, en dat is bewust.",
  },
  {
    titel: "Niet schrappen wat we niet meten",
    tekst:
      "Dient een maatregel vooral een doel van een ander thema, zoals zorg en begeleiding, dan blijft hij staan zoals hij is. We zien hier alleen wat hij kost en niet wat hij oplevert, dus mogen we er niet over oordelen.",
  },
];

const WAARBORGEN: { titel: string; tekst: string }[] = [
  {
    titel: "Verschillende makers",
    tekst:
      "Het onderzoek wordt gedaan door een AI van xAI, de controle door een AI van OpenAI, en de regie door een AI van Anthropic. Zo is de kans kleiner dat ze dezelfde fouten maken. Bij Wonen deed een apart Claude-model (Anthropic) een deel van de controles, toen het tegoed bij OpenAI op was. Welk model elke controle deed, staat in het dossier.",
  },
  {
    titel: "Bronnen worden in code nagelopen",
    tekst:
      "Elke bewering heeft een bron met een letterlijk citaat. Een script haalt elke bron op en controleert of het citaat er echt staat, en of een getal eenduidig is.",
  },
  {
    titel: "Een omgekeerde test",
    tekst:
      "Dezelfde maatregelen worden ook beoordeeld in bewoordingen van de andere politieke kant. Komt daar iets anders uit, dan telt dat als onzekerheid.",
  },
  {
    titel: "Elke stroming aan het woord",
    tekst:
      "Per onderwerp schrijven we het sterkste argument op van zes politieke stromingen, in woorden die hun eigen aanhangers herkennen.",
  },
  {
    titel: "Voorzichtig kiezen",
    tekst:
      "Het AI-beleid wijkt alleen af van het huidige beleid als het met ruime marge beter uitkomt. Bewezen maatregelen gaan voor veelbelovende maar onbewezen ideeën.",
  },
  {
    titel: "Vergelijken met de planbureaus",
    tekst:
      "We zoeken wat planbureaus en adviesraden over dezelfde maatregelen concluderen. Wijkt onze uitkomst daarvan af, dan leggen we uit waarom.",
  },
  {
    titel: "Geen toevalstreffer",
    tekst:
      "Het gekozen voorstel rekenen we opnieuw door met nieuwe, onafhankelijke trekkingen. Blijft het daar niet overeind, dan noemen we het verschil niet aantoonbaar.",
  },
  {
    titel: "Eerlijk over schattingen",
    tekst:
      "Bestaat er geen raming, dan schatten we met een ruime marge en zeggen we erbij dat het een schatting is. De controleur keurt af om fouten, niet omdat iets onzeker is.",
  },
  {
    titel: "Wat mensen zelf ervaren",
    tekst:
      "Per thema zoeken we welke problemen mensen en organisaties van alle kanten zelf noemen, en of ons onderzoek die ziet. Publieke discussies leveren daarnaast onderzoeksvragen, ook als de deelnemers niet representatief zijn. We halen de emotie en de politieke formulering eraf en toetsen de hypothese. Zo'n bijdrage volgt de publieke opinie niet en verandert zelf de berekening niet. Een probleem dat breed gevoeld wordt en nergens in de berekening zit, moet eerst een plek krijgen.",
  },
  {
    titel: "Hangt het af van een keuze?",
    tekst:
      "We rekenen alles opnieuw door met andere redelijke instellingen. Wisselt dan het beste voorstel, dan noemen we geen winnaar maar laten we zien waar het van afhangt.",
  },
];

const WAARDEKEUZES: string[] = [
  "De doelen volgen de Brede Welvaart-monitor van het CBS, aangevuld met vrijheid en rechtsstaat.",
  "Het hoofdoordeel is de verbeterruimte: hoeveel beter het AI-beleid uitpakt dan het huidige beleid, niet waar Nederland in Europa staat. Europa dient wel als meetlat, omdat je verschillende doelen anders niet tegen elkaar kunt afwegen.",
  "De meetlat loopt van het zwakste tiende tot het beste tiende van de EU-landen. Het doel dat de politiek zelf stelt, tonen we ernaast.",
  "Alle doelen binnen een onderwerp wegen even zwaar, en elke persoon telt even zwaar.",
  "Bescherming van kwetsbare groepen loopt via een harde regel, niet via een extra gewicht. Is niet bekend of een groep kwetsbaar is, dan gaan we ervan uit van wel.",
  "Een cijfer waarvan politiek omstreden is of meer of minder beter is (bijvoorbeeld hoeveel mensen een eigen huis hebben), tonen we wel maar telt niet mee.",
  "We kijken naar 2030 en 2035, en die wegen even zwaar.",
  "Geld heeft een prijs: 500 euro extra kosten per huishouden per jaar, samen ongeveer 4 miljard euro, weegt even zwaar als een flinke achteruitgang op één doel.",
  "Belastingen, premies en toeslagen tellen niet als kosten of opbrengst: het is geld dat van de ene groep naar de andere gaat. Wat telt, is wie erop vooruitgaat, wie inlevert en wat het betekent voor later. Zo weegt een belastingverhoging even zwaar als een even grote verlaging.",
  "Een voorstel zonder eigen dekking rekenen we door met zowel hogere lasten als bezuinigen elders.",
  "Een realistische schatting met een ruime marge is beter dan geen oordeel. Daarom krijgt elk goedgekeurd onderzoek een verbeterruimte, ook als een deel van de effecten of kosten geschat is. Bij elk getal leggen we uit wat geschat is, en de marge laat zien hoe zeker we zijn.",
  "Klimaat, vrijheid en regeldruk, houdbaarheid en kwetsbaarheid worden bij elke maatregel apart gecontroleerd.",
  "Wie op een regeling heeft gebouwd, krijgt tijd: het voorstel bouwt zo'n regeling af in plaats van haar direct af te schaffen.",
];

const NIET: { titel: string; tekst: string }[] = [
  {
    titel: "Geen stemadvies",
    tekst: "We vergelijken met het beleid van het kabinet, niet met individuele partijen.",
  },
  {
    titel: "Geen perfect beleid",
    tekst:
      "Het AI-beleid is het beste pakket uit de onderzochte opties. Een verbeterruimte van 0 betekent dat we geen aantoonbaar beter alternatief vonden, niet dat het beleid perfect is. Er kan beter beleid bestaan dat we niet onderzochten.",
  },
  {
    titel: "Geen zekerheid",
    tekst: "Effecten zijn schattingen; elk getal heeft een marge. Is het verschil kleiner dan die marge, dan zeggen we dat.",
  },
  {
    titel: "Niet alles meetbaar",
    tekst: "Wat we niet kunnen meten, staat erbij als kennislacune.",
  },
];

const LAGEN = ["Jong", "Oud", "Laag inkomen", "Hoog inkomen", "Huurders", "Kopers"];

function Sectie({ titel, children, id }: { titel: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="space-y-4 scroll-mt-24">
      <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
        {titel}
      </h2>
      {children}
    </section>
  );
}

function Kaart({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-xl p-5 ${className}`}
      style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
    >
      {children}
    </div>
  );
}

function Lijst({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3 leading-relaxed" style={{ color: "var(--muted)" }}>
          <span aria-hidden className="shrink-0 font-bold" style={{ color: "var(--subtle)" }}>
            ·
          </span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default function MethodiekPagina() {
  return (
    <div className="pagina min-h-full py-12 space-y-12" style={{ background: "var(--background)" }}>
      <SubNav groep="werkt" actief="/methodiek" />
      <header className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold" style={{ color: "var(--foreground)" }}>
          Hoe we beleid beoordelen
        </h1>
        <p className="text-lg leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
          AI rekent het best verdedigbare beleid uit, voor iedere bevolkingslaag. De ruimte voor beter beleid laat
          zien hoeveel beter dat AI-beleid uitpakt dan het huidige beleid. Hieronder: hoe dat werkt, welke harde regels gelden,
          en welke keuzes vastliggen.
        </p>
        <p className="text-sm" style={{ color: "var(--subtle)", maxWidth: "none" }}>
          Methodiek versie {METHODIEK_VERSIE}, vastgesteld op {VASTGESTELD}. Elke analyse vermeldt met welke versie ze is
          berekend. Wie wat doet staat op{" "}
          <Link href="/werkwijze" className="text-link">
            Hoe de AI werkt
          </Link>
          .
        </p>
        <nav aria-label="Op deze pagina" className="flex flex-wrap gap-2 pt-1">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1 text-sm font-semibold transition hover:opacity-90"
              style={{
                color: "var(--foreground)",
                background: "var(--card-bg)",
                border: "1px solid var(--card-border)",
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <Sectie titel="Methodiek in 1 minuut" id="minuut">
        <ul className="space-y-3">
          {IN_1_MINUUT.map((t) => (
            <li key={t} className="flex gap-3 leading-relaxed" style={{ color: "var(--muted)" }}>
              <span aria-hidden className="shrink-0 font-bold" style={{ color: "var(--subtle)" }}>
                ·
              </span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </Sectie>

      <Sectie titel={`In ${STAPPEN.length} stappen`} id="stappen">
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {STAPPEN.map((s, i) => (
            <li key={s.titel} className="rounded-xl p-4" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
              <p className="text-xs font-semibold" style={{ color: "var(--subtle)" }}>
                Stap {i + 1}
              </p>
              <h3 className="font-semibold" style={{ color: "var(--foreground)" }}>
                {s.titel}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {s.kort}
              </p>
            </li>
          ))}
        </ol>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          Wat er in elke stap gebeurt en welke AI het doet:{" "}
          <Link href="/werkwijze" className="text-link">
            Werkwijze
          </Link>
          . De woorden bij de verbeterruimte volgen vaste grenzen: {GRENZEN_TEKST}.
        </p>
      </Sectie>

      <Sectie titel="Publieke argumenten" id="argumenten">
        <p className="leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
          Als er over een wet, een belasting of een kabinetsplan wordt gepraat, kan daar een bruikbaar argument in zitten.
          We gebruiken dat debat als bron van onderzoeksvragen. We volgen er de publieke opinie niet mee.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            ["Geen peiling", "Deelnemers hoeven niet representatief te zijn. Hoe vaak een argument terugkomt, telt niet."],
            ["Geen personen", "Politieke achtergrond en identiteit spelen geen rol. We onderzoeken het argument, niet de auteur."],
            ["Eerst neutraliseren", "De AI haalt emotie en politieke formulering eraf en houdt de inhoudelijke claim over."],
            ["Geen directe invloed", "Een bijdrage zet zelf geen punten. Alleen een vastgesteld effect of een gecorrigeerde aanname kan de berekening veranderen."],
            ["Ook als het niet klopt", "Een serieus onderzocht argument levert kennis op, ook wanneer het wordt weerlegd."],
            ["Zelfde regels", "De acht doelen, de gewichten en de harde regels blijven. Nieuwe inzichten gaan door het bestaande onderzoek."],
          ].map(([titel, tekst]) => (
            <Kaart key={titel}>
              <p className="font-semibold mb-1" style={{ color: "var(--foreground)" }}>
                {titel}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {tekst}
              </p>
            </Kaart>
          ))}
        </div>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
          De eerste proef, over een belastingmaatregel, staat op{" "}
          <Link href="/argumenten" className="text-link">
            Publieke argumenten
          </Link>
          . Daar is te zien wat er is onderzocht en wat dat heeft opgeleverd. Zonder gegevens tonen we geen aantallen.
        </p>
        <details className="rounded-xl p-5" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
          <summary className="cursor-pointer font-semibold" style={{ color: "var(--foreground)" }}>
            Hoe een argument wordt verwerkt
          </summary>
          <div className="mt-4">
            <Lijst
              items={[
                "We koppelen een beleidsontwikkeling aan een bestaand dossier, of noteren een kandidaat voor een nieuw dossier. Wat er is voorgesteld of besloten, komt uit een primaire bron.",
                "Bijdragen komen alleen binnen via een toegestane weg: handmatig aangeleverd, met toestemming ingestuurd, of later via een koppeling die de gebruiksvoorwaarden toestaat. Automatisch pagina's uitlezen of reageren op sociale media doen we niet.",
                "Uit een lang bericht halen we de toetsbare zin. Beledigingen en politieke labels blijven buiten de hypothese. Een praktijkverhaal kan wel een reëel probleem beschrijven.",
                "Gelijke argumenten worden samengevoegd. Een verschil in reikwijdte, bijvoorbeeld alleen kleine ondernemers of alle bedrijven, blijft apart. Eén uniek argument is genoeg om te onderzoeken.",
                "Een hypothese wordt nieuw onderzoek, een herbeoordeling, al onderzocht, te mager, buiten het domein, of niet empirisch toetsbaar. Die klasse is na te lezen.",
                "Klopt een inzicht, dan herberekent het rekenmodel het dossier. De vorige versie blijft staan. Een onbewezen hypothese of een morele voorkeur verandert de berekening niet.",
                "Een bericht aan de auteur is een onderzoeksupdate, wordt door een mens gecontroleerd en handmatig geplaatst. We noemen de auteur niet in het openbaar zonder grondslag.",
              ]}
            />
          </div>
        </details>
      </Sectie>

      <Sectie titel="Wat het getal betekent" id="beleidsscore">
        <Kaart className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "var(--subtle)" }}>
                Voorbeeld
              </p>
              <VerbeterMeter duiding="duidelijk" />
              <p className="text-sm mt-2" style={{ color: "var(--muted)" }}>
                Bijvoorbeeld: 8 procentpunt minder lage inkomens met te hoge woonlasten, en ongeveer 20 euro per huishouden per jaar
                goedkoper. In punten: +40 (marge 31 tot 51).
              </p>
            </div>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm max-w-sm" style={{ color: "var(--muted)" }}>
              {[
                ["0", "geen aantoonbaar beter beleid gevonden"],
                ["onder 10", "klein verschil met het beste gevonden beleid"],
                ["10 tot 25", "beperkt beter beleid gevonden"],
                ["25 tot 50", "duidelijk beter beleid gevonden"],
                ["50 of meer", "veel beter beleid gevonden"],
              ].map(([g, w]) => (
                <div key={g} className="contents">
                  <dt className="font-semibold tabular-nums" style={{ color: "var(--foreground)" }}>
                    {g}
                  </dt>
                  <dd>{w}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="space-y-3">
            <p className="leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
              De meter zegt in vier stappen hoeveel beter het AI-beleid uitpakt dan het huidige beleid; daaronder staat wat er
              concreet verandert. Achter de meter zit een puntentotaal: hoeveel beter het AI-beleid uitpakt, opgeteld over de doelen van een onderwerp,
              met kosten en bijeffecten meegerekend. <strong style={{ color: "var(--foreground)" }}>Eén punt</strong> is één punt op
              de meetlat van één doel. Ter vergelijking: een klein effect op één doel is 2 punten, een groot effect 10, en 100 euro
              per huishouden per jaar ook 10. <strong style={{ color: "var(--foreground)" }}>0</strong> betekent dat we geen
              alternatief vonden dat met voldoende zekerheid beter is. Dat is iets anders dan perfect beleid.
            </p>
            <p className="leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
              De stap op de meter volgt vaste grenzen in punten, op de voorzichtige schatting (zie de tabel). We tonen de punten niet
              als hoofdgetal, omdat een totaal zonder maximum toch als rapportcijfer gelezen wordt. Die grenzen liggen vast en schuiven niet mee met de
              uitkomsten. Waar Nederland in Europa staat, verandert het getal niet. Daarom staat bij elk onderwerp eerst hoe het
              ervoor staat.
            </p>
            <p className="leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
              Voor veel maatregelen bestaat geen doorrekening van een planbureau. Dan schatten we richting en grootte van het
              effect zelf, zo eerlijk mogelijk en met een marge. Bij elk onderwerp staat welk deel van de effecten gemeten is en
              welk deel geschat. Tot november 2026 toonden we een beleidsscore van 0 tot 100; die las als een rapportcijfer en kwam
              bijna altijd boven de 80 uit, ook als er duidelijk beter beleid bestond.
            </p>
          </div>
        </Kaart>
      </Sectie>

      <section id="kaders" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          Kaders in één oogopslag
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div
            className="rounded-xl p-5 space-y-3"
            style={{ background: "var(--notice-bg)", border: "1px solid var(--notice-border)" }}
          >
            <p className="font-semibold" style={{ color: "var(--foreground)" }}>
              Wat dit niet is
            </p>
            <ul className="space-y-3">
              {NIET.map((item) => (
                <li key={item.titel}>
                  <p className="font-semibold text-sm" style={{ color: "var(--foreground)" }}>
                    {item.titel}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    {item.tekst}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Kaart>
              <p
                className="text-xs font-semibold uppercase tracking-wide mb-2 leading-snug min-h-[2.5rem]"
                style={{ color: "var(--subtle)" }}
              >
                Vastgelegd door de eigenaar
              </p>
              <p className="font-semibold mb-2" style={{ color: "var(--foreground)" }}>
                Methodiek en waardekeuzes
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                Doelen, gewichten, harde regels en meetlat. Eenmaal vastgesteld kiest de eigenaar geen uitkomsten,
                getallen of maatregelen meer.
              </p>
            </Kaart>
            <Kaart>
              <p
                className="text-xs font-semibold uppercase tracking-wide mb-2 leading-snug min-h-[2.5rem]"
                style={{ color: "var(--subtle)" }}
              >
                Uitgevoerd door AI en rekenmodel
              </p>
              <p className="font-semibold mb-2" style={{ color: "var(--foreground)" }}>
                Onderzoek en uitkomst
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                AI verzamelt en beoordeelt blind. Het rekenmodel, geen mens, bepaalt welk pakket het AI-beleid is en hoe
                groot de verbeterruimte is.
              </p>
            </Kaart>
            <Kaart className="sm:col-span-2">
              <p className="font-semibold mb-2" style={{ color: "var(--foreground)" }}>
                Iedere bevolkingslaag telt mee
              </p>
              <p className="text-sm leading-relaxed mb-3" style={{ color: "var(--muted)" }}>
                Elke persoon telt even zwaar. Per maatregel laten we zien wie erop vooruitgaat en wie inlevert. Dat is
                geen belofte dat iedereen wint; wel dat niemand onzichtbaar blijft.
              </p>
              <div className="flex flex-nowrap gap-1.5 overflow-x-auto">
                {LAGEN.map((label) => (
                  <span
                    key={label}
                    className="shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap"
                    style={{
                      color: "var(--foreground)",
                      background: "var(--background)",
                      border: "1px solid var(--card-border)",
                    }}
                  >
                    {label}
                  </span>
                ))}
              </div>
            </Kaart>
          </div>
        </div>
      </section>

      <Sectie titel="Harde regels" id="harde-regels">
        <p className="leading-relaxed" style={{ color: "var(--muted)" }}>
          Een voorstel dat een van deze regels schendt, kan nooit het AI-beleid worden, hoe goed het verder ook uitpakt:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {HARDE_REGELS.map((regel) => (
            <Kaart key={regel.titel}>
              <p className="font-semibold mb-1" style={{ color: "var(--foreground)" }}>
                {regel.titel}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {regel.tekst}
              </p>
            </Kaart>
          ))}
        </div>
      </Sectie>

      <Sectie titel="Acht doelen" id="doelen">
        <p className="leading-relaxed" style={{ color: "var(--muted)" }}>
          Beleid moet uiteindelijk iets opleveren voor mensen. Deze acht doelen zijn de basis voor elk onderwerp. Ze
          volgen de Brede Welvaart-monitor van het CBS, aangevuld met vrijheid en rechtsstaat, omdat een afweging zonder
          die waarden vanzelf richting meer overheidsingrijpen schuift.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {DOELEN.map((d) => (
            <Kaart key={d.code}>
              <p className="font-semibold mb-1" style={{ color: "var(--foreground)" }}>
                {d.titel}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {d.zin}
              </p>
            </Kaart>
          ))}
        </div>
        <p className="text-sm leading-relaxed" style={{ color: "var(--subtle)" }}>
          De 14 onderwerpen staan op de{" "}
          <Link href="/" className="text-link">
            homepage
          </Link>
          . Samen dekken ze de hele rijksbegroting, zodat geen onderwerp ongemerkt kan worden weggelaten.
        </p>
      </Sectie>

      <Sectie titel="Waarborgen tegen vooringenomenheid" id="waarborgen">
        <p className="leading-relaxed" style={{ color: "var(--muted)" }}>
          Ook een AI kan een voorkeur hebben, bijvoorbeeld uit de teksten waarmee hij is getraind. Daarom vertrouwen we
          niet op één oordeel:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {WAARBORGEN.map((w) => (
            <Kaart key={w.titel}>
              <p className="font-semibold mb-1" style={{ color: "var(--foreground)" }}>
                {w.titel}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {w.tekst}
              </p>
            </Kaart>
          ))}
        </div>
      </Sectie>

      <Sectie titel="Verdieping" id="verdieping">
        <p className="leading-relaxed" style={{ color: "var(--muted)" }}>
          De details hieronder zijn voor wie dieper wil lezen. Ze veranderen niets aan het hoofdordeel: de verbeterruimte van
          het huidige beleid ten opzichte van het AI-beleid.
        </p>

        <details
          className="rounded-xl p-5 group"
          style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
        >
          <summary className="cursor-pointer font-semibold list-none flex items-center justify-between gap-3" style={{ color: "var(--foreground)" }}>
            Hoe we meten
            <span className="text-sm font-normal" style={{ color: "var(--subtle)" }}>
              open
            </span>
          </summary>
          <div className="mt-4">
            <Lijst
              items={[
                "Elk onderwerp heeft een paar meetbare doelen, met een officiële bron, bijvoorbeeld van het CBS of Eurostat.",
                "Er is altijd een doel dat laat zien hoe het mensen met een laag inkomen vergaat, en een doel voor de kosten. Gaat een maatregel over geboden of verboden, dan meten we ook de regeldruk. Bestaan er na grondig zoeken geen cijfers per inkomen, dan zeggen we dat erbij, en blijven de laagste inkomens beschermd door de harde regels.",
                "Meten we alleen de onderkant, bijvoorbeeld hoeveel leerlingen laag presteren, dan kijken we ook naar de bovenkant, of zeggen we dat die ontbreekt.",
                "Meten de doelen alleen hoe het gaat met mensen die ergens al gebruik van maken, zoals zittende huurders, dan kijken we ook naar wie er nog buiten staat, zoals woningzoekenden.",
                "Zijn er geen Europese cijfers, dan vergelijken we Nederland met zichzelf over de afgelopen jaren. Dat telt alleen mee als er minstens tien vergelijkbare metingen zijn.",
                "Is er ook die reeks niet, maar wel een duidelijk beste waarde met een bron, dan loopt de meetlat van die waarde tot de slechtste gemeten of verwachte waarde. Bij het woningtekort is de beste waarde geen tekort, bij dakloosheid niemand dakloos. Lukt ook dat niet, dan staat het erbij als kennislacune.",
                "We tellen de uitkomst, niet het middel. Niet hoeveel zonnepanelen er zijn, maar hoeveel uitstoot er overblijft. Zo krijgt elke route naar hetzelfde resultaat een eerlijke kans.",
              ]}
            />
          </div>
        </details>

        <details
          className="rounded-xl p-5"
          style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
        >
          <summary className="cursor-pointer font-semibold list-none flex items-center justify-between gap-3" style={{ color: "var(--foreground)" }}>
            Hoe we maatregelen beoordelen
            <span className="text-sm font-normal" style={{ color: "var(--subtle)" }}>
              open
            </span>
          </summary>
          <div className="mt-4">
            <Lijst
              items={[
                "We kijken naar alle serieuze opties, van marktgericht tot overheidsgericht en van behoudend tot vernieuwend. Ontbreekt een kant, dan wordt het onderzoek afgekeurd.",
                "Per maatregel schatten we het effect op elk doel, met een marge. Is er geen goed onderzoek, dan geven we alleen de richting en een grove grootte aan, met een brede marge.",
                "Kosten zijn verplicht, en ook wie ze betaalt. We tellen wat een maatregel de samenleving werkelijk kost: uitgaven van de overheid, maar ook kosten die bij huishoudens en bedrijven terechtkomen, zoals eigen bijdragen en regeldruk. Kosten voor bedrijven, corporaties of gemeenten rekenen we door naar de mensen bij wie ze uiteindelijk terechtkomen.",
                "We kijken per groep mensen wie erop vooruitgaat en wie inlevert. Iedereen valt in precies één groep, en elke persoon telt even zwaar.",
                "Elke maatregel wordt ook gecontroleerd op gevolgen voor klimaat, vrijheid en regeldruk, de staatsschuld en mensen met weinig buffer.",
              ]}
            />
          </div>
        </details>

        <details
          className="rounded-xl p-5"
          style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
        >
          <summary className="cursor-pointer font-semibold list-none flex items-center justify-between gap-3" style={{ color: "var(--foreground)" }}>
            Keuzes die niet neutraal te maken zijn
            <span className="text-sm font-normal" style={{ color: "var(--subtle)" }}>
              open
            </span>
          </summary>
          <div className="mt-4 space-y-4">
            <p className="leading-relaxed" style={{ color: "var(--muted)" }}>
              Wie doelen kiest of afwegingen maakt, maakt keuzes. We doen niet alsof die er niet zijn. De eigenaar van
              het platform heeft ze vastgesteld; daarna kiest hij geen uitkomsten meer.
            </p>
            <Lijst items={WAARDEKEUZES} />
          </div>
        </details>
        <details className="uitklap rounded-xl p-5" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
          <summary className="flex items-center gap-2 font-semibold" style={{ color: "var(--foreground)" }}>
            <span className="pijl" aria-hidden>
              ›
            </span>
            Versiegeschiedenis
          </summary>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            {CHANGELOG.map(([v, d, t]) => (
              <li key={v}>
                <strong style={{ color: "var(--foreground)" }}>
                  {v}
                </strong>{" "}
                ({d}): {t}
              </li>
            ))}
          </ul>
        </details>
      </Sectie>

    </div>
  );
}
