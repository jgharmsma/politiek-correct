import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Methodiek",
  description:
    "Hoe PolitiekCorrect het huidige beleid vergelijkt met het best verdedigbare alternatief: doelen, meetlat, beoordeling van maatregelen, harde regels, waarborgen en waardekeuzes.",
  alternates: { canonical: "/methodiek" },
};

// Houd deze pagina gelijk met docs/methodiek.md (v1.4). Gewone taal; het jargon staat alleen in het volledige document.
const VERSIE = "1.4";
const VASTGESTELD = "31 oktober 2026";

const STAPPEN: { titel: string; tekst: string }[] = [
  {
    titel: "Meten hoe Nederland ervoor staat",
    tekst:
      "Per onderwerp kiezen we een paar meetbare doelen, bijvoorbeeld hoeveel huishoudens met een laag inkomen te veel aan huur kwijt zijn. We vergelijken Nederland met de rest van Europa en schatten waar we in 2030 en 2035 uitkomen als het huidige beleid doorloopt.",
  },
  {
    titel: "Alle opties verzamelen",
    tekst:
      "We verzamelen wat het kabinet nu doet, en alle serieuze alternatieven: uit de programma's van alle partijen in de Tweede Kamer, van planbureaus en adviesraden, en wat in andere landen werkt of juist niet.",
  },
  {
    titel: "Blind beoordelen",
    tekst:
      "Elke maatregel wordt opnieuw opgeschreven zonder partijnaam en zonder politieke woordkeus. Daarna schatten drie aparte beoordelingsrondes de effecten in, zonder te weten van wie een maatregel komt of of het huidig beleid is.",
  },
  {
    titel: "Rekenen",
    tekst:
      "Een rekenmodel, geen mens en geen AI, vergelijkt het huidige beleid met alle combinaties van maatregelen, inclusief wat ze kosten en wie dat betaalt. Het best verdedigbare pakket is het AI-voorstel.",
  },
  {
    titel: "De beleidsscore",
    tekst:
      "De beleidsscore laat zien hoeveel het huidige beleid laat liggen ten opzichte van dat AI-voorstel. Daarbij staat altijd wie erop vooruitgaat, wie inlevert en wat het kost.",
  },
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

const HARDE_REGELS: string[] = [
  "Een groep met weinig financiële buffer mag er niet sterk op achteruitgaan, tenzij het voorstel dat zelf compenseert. De 20% huishoudens met de laagste inkomens valt daar altijd onder.",
  "Een voorstel mag niet in strijd zijn met de Grondwet, Europees recht of verdragen. Vraagt het een wetswijziging, dan staat dat erbij.",
  "Elk voorstel is betaald. Wie zegt wat het kost, zegt ook wie dat betaalt.",
  "Maatregelen in één voorstel mogen elkaar niet tegenspreken.",
];

const WAARBORGEN: { titel: string; tekst: string }[] = [
  {
    titel: "Verschillende makers",
    tekst:
      "Het onderzoek wordt gedaan door een AI van xAI, de controle door een AI van OpenAI, en de regie door een AI van Anthropic. Zo is de kans kleiner dat ze dezelfde fouten maken.",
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
      "Het AI-voorstel wijkt alleen af van het huidige beleid als het met ruime marge beter uitkomt. Bewezen maatregelen gaan voor veelbelovende maar onbewezen ideeën.",
  },
  {
    titel: "Hangt het af van een keuze?",
    tekst:
      "We rekenen alles opnieuw door met andere redelijke instellingen. Wisselt dan het beste voorstel, dan noemen we geen winnaar maar laten we zien waar het van afhangt.",
  },
];

const WAARDEKEUZES: string[] = [
  "De doelen volgen de Brede Welvaart-monitor van het CBS, aangevuld met vrijheid en rechtsstaat.",
  "Het hoofdoordeel is hoeveel het huidige beleid laat liggen ten opzichte van het best verdedigbare alternatief, niet hoe Nederland in Europa scoort. Europa dient wel als meetlat, omdat je verschillende doelen anders niet tegen elkaar kunt afwegen.",
  "De meetlat loopt van het zwakste tiende tot het beste tiende van de EU-landen. Het doel dat de politiek zelf stelt, tonen we ernaast.",
  "Alle doelen binnen een onderwerp wegen even zwaar, en elke persoon telt even zwaar.",
  "Bescherming van kwetsbare groepen loopt via een harde regel, niet via een extra gewicht. Is niet bekend of een groep kwetsbaar is, dan gaan we ervan uit van wel.",
  "Een cijfer waarvan politiek omstreden is of meer of minder beter is (bijvoorbeeld hoeveel mensen een eigen huis hebben), tonen we wel maar telt niet mee.",
  "We kijken naar 2030 en 2035, en die wegen even zwaar.",
  "Geld heeft een prijs: 500 euro extra kosten per huishouden per jaar, samen ongeveer 4 miljard euro, weegt even zwaar als een flinke achteruitgang op één doel.",
  "Belastingen, premies en toeslagen tellen niet als kosten of opbrengst: het is geld dat van de ene groep naar de andere gaat. Wat telt, is wie erop vooruitgaat, wie inlevert en wat het betekent voor later. Zo weegt een belastingverhoging even zwaar als een even grote verlaging.",
  "Een voorstel zonder eigen dekking rekenen we door met zowel hogere lasten als bezuinigen elders.",
  "Klimaat, vrijheid en regeldruk, houdbaarheid en kwetsbaarheid worden bij elke maatregel apart gecontroleerd.",
];

const NIET: string[] = [
  "Geen stemadvies. We vergelijken met het beleid van het kabinet, niet met individuele partijen.",
  "Geen perfect beleid. Het AI-voorstel is het beste pakket uit de onderzochte opties. Een beleidsscore van 100 betekent dat we geen aantoonbaar beter alternatief vonden.",
  "Geen voorspelling met zekerheid. Effecten zijn schattingen; elke score heeft een marge, en is het verschil kleiner dan die marge, dan zeggen we dat.",
  "Niet alles is meetbaar. Wat we niet kunnen meten, staat erbij als kennislacune.",
];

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

function Kaart({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl p-5" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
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
    <div className="pagina leestekst min-h-full py-12 space-y-12" style={{ background: "var(--background)" }}>
      <header className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold" style={{ color: "var(--foreground)" }}>
          Hoe we beleid beoordelen
        </h1>
        <p className="text-lg leading-relaxed max-w-3xl" style={{ color: "var(--muted)" }}>
          PolitiekCorrect vergelijkt per onderwerp het huidige beleid met het best verdedigbare alternatief dat een AI
          kan onderbouwen met openbare cijfers en onderzoek. Hieronder staat hoe dat gaat, welke regels gelden en welke
          keuzes we daarbij hebben gemaakt.
        </p>
        <p className="text-sm" style={{ color: "var(--subtle)" }}>
          Methodiek versie {VERSIE}, vastgesteld op {VASTGESTELD}. Wie wat doet staat op{" "}
          <Link href="/werkwijze" className="text-link">
            Hoe de AI werkt
          </Link>
          .
        </p>
      </header>

      <Sectie titel="In vijf stappen">
        <ol className="space-y-4">
          {STAPPEN.map((s, i) => (
            <li key={s.titel} className="flex gap-4">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)", color: "var(--foreground)" }}
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold" style={{ color: "var(--foreground)" }}>
                  {s.titel}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {s.tekst}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Sectie>

      <Sectie titel="De beleidsscore" id="beleidsscore">
        <Kaart>
          <p className="leading-relaxed mb-3" style={{ color: "var(--muted)" }}>
            De beleidsscore loopt van 0 tot 100. <strong style={{ color: "var(--foreground)" }}>100</strong> betekent dat
            we geen alternatief vonden dat met voldoende zekerheid beter is dan het huidige beleid. Elke punt eronder is
            een punt die het huidige beleid laat liggen, met kosten en bijeffecten meegerekend.
          </p>
          <p className="leading-relaxed mb-3" style={{ color: "var(--muted)" }}>
            Een voorbeeld: <em>beleidsscore 88 (tussen 83 en 94)</em>. Het huidige beleid laat ongeveer 12 punten liggen.
            De getallen tussen haakjes geven de onzekerheid aan.
          </p>
          <p className="leading-relaxed" style={{ color: "var(--muted)" }}>
            Hoe Nederland in Europa scoort, verandert de beleidsscore niet. Een land dat er goed voor staat, kan nog
            steeds veel laten liggen, en andersom. Waar Nederland in Europa staat, laten we apart zien, als achtergrond.
          </p>
        </Kaart>
      </Sectie>

      <Sectie titel="Acht doelen">
        <p className="leading-relaxed" style={{ color: "var(--muted)" }}>
          Beleid moet uiteindelijk iets opleveren voor mensen. Deze acht doelen zijn de basis voor elk onderwerp. Ze
          volgen de Brede Welvaart-monitor van het CBS, aangevuld met vrijheid en rechtsstaat, omdat een afweging
          zonder die waarden vanzelf richting meer overheidsingrijpen schuift.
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

      <Sectie titel="Hoe we meten">
        <Lijst
          items={[
            "Elk onderwerp heeft een paar meetbare doelen, met een officiële bron, bijvoorbeeld van het CBS of Eurostat.",
            "Er is altijd een doel dat laat zien hoe het mensen met een laag inkomen vergaat, en een doel voor de kosten. Gaat een maatregel over geboden of verboden, dan meten we ook de regeldruk. Bestaan er na grondig zoeken geen cijfers per inkomen, dan zeggen we dat erbij, en blijven de laagste inkomens beschermd door de harde regels.",
            "Meten we alleen de onderkant, bijvoorbeeld hoeveel leerlingen laag presteren, dan kijken we ook naar de bovenkant, of zeggen we dat die ontbreekt.",
            "Meten de doelen alleen hoe het gaat met mensen die ergens al gebruik van maken, zoals zittende huurders, dan kijken we ook naar wie er nog buiten staat, zoals woningzoekenden.",
            "Zijn er geen Europese cijfers, dan vergelijken we Nederland met zichzelf over de afgelopen jaren. Dat telt alleen mee als er minstens tien vergelijkbare metingen zijn; anders staat het erbij als kennislacune.",
            "We tellen de uitkomst, niet het middel. Niet hoeveel zonnepanelen er zijn, maar hoeveel uitstoot er overblijft. Zo krijgt elke route naar hetzelfde resultaat een eerlijke kans.",
          ]}
        />
      </Sectie>

      <Sectie titel="Hoe we maatregelen beoordelen">
        <Lijst
          items={[
            "We kijken naar alle serieuze opties, van marktgericht tot overheidsgericht en van behoudend tot vernieuwend. Ontbreekt een kant, dan wordt het onderzoek afgekeurd.",
            "Per maatregel schatten we het effect op elk doel, met een marge. Is er geen goed onderzoek, dan geven we alleen de richting en een grove grootte aan, met een brede marge.",
            "Kosten zijn verplicht, en ook wie ze betaalt. We tellen wat een maatregel de samenleving werkelijk kost: uitgaven van de overheid, maar ook kosten die bij huishoudens en bedrijven terechtkomen, zoals eigen bijdragen en regeldruk. Kosten voor bedrijven, corporaties of gemeenten rekenen we door naar de mensen bij wie ze uiteindelijk terechtkomen.",
            "We kijken per groep mensen wie erop vooruitgaat en wie inlevert. Iedereen valt in precies één groep, en elke persoon telt even zwaar.",
            "Elke maatregel wordt ook gecontroleerd op gevolgen voor klimaat, vrijheid en regeldruk, de staatsschuld en mensen met weinig buffer.",
          ]}
        />
      </Sectie>

      <Sectie titel="Harde regels">
        <p className="leading-relaxed" style={{ color: "var(--muted)" }}>
          Een voorstel dat een van deze regels schendt, kan nooit het AI-voorstel worden, hoe goed het verder ook
          scoort:
        </p>
        <Lijst items={HARDE_REGELS} />
      </Sectie>

      <Sectie titel="Waarborgen tegen vooringenomenheid">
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

      <Sectie titel="Keuzes die niet neutraal te maken zijn">
        <p className="leading-relaxed" style={{ color: "var(--muted)" }}>
          Wie doelen kiest of afwegingen maakt, maakt keuzes. We doen niet alsof die er niet zijn, maar zetten ze hier
          neer, zodat iedereen kan zien waar de uitkomst van afhangt. De eigenaar van het platform heeft ze vastgesteld;
          daarna kiest hij geen uitkomsten meer.
        </p>
        <Lijst items={WAARDEKEUZES} />
      </Sectie>

      <Sectie titel="Wat dit niet is">
        <Lijst items={NIET} />
      </Sectie>

      <div className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
        <Link href="/werkwijze" className="text-link">
          Hoe de AI werkt
        </Link>
        <Link href="/" className="text-link">
          ← Terug naar home
        </Link>
      </div>
    </div>
  );
}
