import type { Metadata } from "next";
import Link from "next/link";
import data from "@/lib/data/publicatie/wonen-betaalbaarheid-huur.json";

// Proefpagina (methodiek H10): eerste subthema met een goedgekeurd dossier. Alle getallen komen uit
// lib/data/publicatie/wonen-betaalbaarheid-huur.json, gemaakt door scripts/publicatie.py uit resultaat.json en dossier.json.
export const metadata: Metadata = {
  title: "Proef: betaalbaarheid van de huur",
  description: "Proefversie van de eerste beoordeling volgens methodiek v1.6.",
  robots: { index: false, follow: false },
};

type Wijziging = (typeof data.wijzigingen)[number];

const GROEP: Record<string, string> = {
  "eigenaar-bewoner": "Eigenaar-bewoners",
  "huur-met-huurtoeslag": "Huurders met huurtoeslag",
  "huur-zonder-huurtoeslag": "Huurders zonder huurtoeslag",
  institutioneel: "Bewoners van instellingen",
  "dak-en-thuisloos": "Dak- en thuislozen",
  "overig-particulier": "Overige inwoners",
  "particuliere-verhuurders": "Particuliere verhuurders",
};

// Publiekstaal (methodiek 8.6): korte naam en beschrijving zonder jargon. Het volledige instrument staat in het dossier.
const PUBLIEK: Record<string, { naam: string; tekst: string }> = {
  "m-huurtoeslag-normhuur": {
    naam: "Huurtoeslag op basis van een vaste standaardhuur",
    tekst: "De huurtoeslag hangt niet meer af van de huur die je echt betaalt, maar van een vaste standaardhuur min een eigen bijdrage die meegroeit met je inkomen. Ook huurders met een huur boven de grens voor de vrije sector kunnen in aanmerking komen. De bedragen verschillen per soort huishouden. Wie goedkoper woont, houdt het verschil; wie duurder woont, betaalt het verschil zelf.",
  },
  "m-passend-toewijzen-grens-verhogen": {
    naam: "Hogere huurgrens bij toewijzen aan lage inkomens",
    tekst: "Huishoudens met huurtoeslag krijgen nu alleen een sociale huurwoning onder een bepaalde huur. Die grens gaat omhoog, zodat corporaties hun woningen voor iets meer kunnen verhuren. Hoeveel hoger is in het voorstel niet vastgelegd.",
  },
  "m-sociale-huur-inflatievolgend": {
    naam: "Sociale huur stijgt hoogstens met de inflatie",
    tekst: "De maximale jaarlijkse huurverhoging in de sociale huur wordt gelijk aan de inflatie, zonder extra opslag.",
  },
  "m-huurtoeslag-onzelfstandig": {
    naam: "Huurtoeslag ook voor kamers",
    tekst: "Wie een kamer of andere woonruimte met gedeelde voorzieningen huurt, krijgt ook recht op huurtoeslag.",
  },
  "m-woz-cap-loslaten": {
    naam: "Woningwaarde telt weer volledig mee in de maximale huur",
    tekst: "De maximale huur hangt af van een puntenstelsel. Nu telt de waarde van de woning voor hoogstens een derde van de punten mee. Die grens vervalt, zodat dure woningen een hogere maximale huur krijgen.",
  },
  "m-huurverlaging-slecht-label": {
    naam: "Geen huurverhoging tot de woning geïsoleerd is",
    tekst: "Verhuurders moeten hun woningen isoleren. Tot dat gebeurd is, mag de huur niet omhoog.",
  },
  "m-inkomensgrens-sociale-huur-hoger": {
    naam: "Sociale huur open voor alle inkomens behalve de hoogste 25%",
    tekst: "De inkomensgrens gaat omhoog, zodat iedereen behalve de hoogste 25% van de inkomens op grond van inkomen in aanmerking komt voor een sociale huurwoning.",
  },
  "m-iah-verplicht": {
    naam: "Verplichte extra huurverhoging voor hogere inkomens in de sociale huur",
    tekst: "Corporaties moeten huurders met een hoger inkomen elk jaar 50 of 100 euro per maand meer laten betalen, tot de maximale huur. Het gaat om ongeveer 177.000 huishoudens (telling uit 2024). De beoogde ingang is 2028.",
  },
  "m-ovb-investeerders-7": {
    naam: "Lagere belasting bij aankoop van huurwoningen door beleggers",
    tekst: "De belasting die beleggers betalen als ze een woning kopen, gaat van 8% naar 7%.",
  },
  "m-vermogenstoets-sociale-huur": {
    naam: "Vermogenstoets bij een nieuwe sociale huurwoning van een corporatie",
    tekst: "Bij een nieuwe toewijzing door een corporatie krijgen huishoudens onder de inkomensgrens voor sociale huur ook een vermogenstoets. Tussen ongeveer 119.000 en 237.000 euro vermogen geldt een hogere beginhuur. Die mag niet hoger zijn dan de maximale huur volgens het puntenstelsel en ook niet hoger dan de grens voor sociale huur. Boven ongeveer 237.000 euro volgt geen toewijzing door de corporatie. Deze grenzen gelden voor alle huishoudens en zijn gebaseerd op bedragen uit 2026.",
  },
  "m-wbh-optimalisatie": {
    naam: "Aanpassingen in het puntenstelsel voor de maximale huur",
    tekst: "Drie aanpassingen: een opslag op de maximale huur van woningen waar de invloed van de woningwaarde op de huurpunten nu is begrensd, geen aftrek meer voor ontbrekende buitenruimte, en meer punten voor kleine monumenten die door het Rijk zijn beschermd. Bij de opslag blijft de woning onder de wettelijke huurprijsregels vallen. Een voorbeeld: ongeveer 95 euro per maand meer maximale huur.",
  },
};

// Uitlegplicht ijkpunt (methodiek 4.3, v1.5): waarom het voorstel afwijkt van planbureaus en adviesraden.
// Gebaseerd op de mediane neveneffecten in de drie normale scoringsruns (dossier.json).
const AFWIJKING: Record<string, string> = {
  "m-woz-cap-loslaten":
    "De beoordelaars zien een klein nadelig effect op de woonlasten, maar wel minder regels voor verhuurders. Dat geeft hier de doorslag. Het CPB beschrijft dat maar een klein aantal woningen wordt geraakt en dat hogere huren tot iets meer huurtoeslag leiden. In de geraadpleegde bronnen is geen berekende verbetering van betaalbaarheid of aanbod gevonden. De uitkomst kan dus afhangen van hoe zwaar minder regels weegt tegenover een klein effect op de woonlasten.",
  "m-ovb-investeerders-7":
    "De verlaging kost de overheid ongeveer 140 miljoen euro per jaar. De beoordelaars zien daar weinig effect op huurders tegenover. Het IBO ziet de verlaging als verbetering van het investeringsklimaat, maar heeft het verschil tussen 8 en 7 procent niet apart doorgerekend.",
  "m-wbh-optimalisatie":
    "De Raad van State had geen opmerkingen over de aanpassing en adviseerde haar in te voeren. Dat advies is geen effectstudie en wordt niet in het rekenmodel gebruikt. De beoordelaars schatten kleine nadelige effecten op de woonlasten en extra regels door de aangepaste puntentelling. Daarom komt de berekening uit op schrappen.",
};

const fmt = (n: number, d = 0) => n.toLocaleString("nl-NL", { maximumFractionDigits: d, minimumFractionDigits: d });
const teken = (n: number) => (n > 0 ? "vooruit" : n < 0 ? "achteruit" : "geen verschil");

function Blok({ titel, children }: { titel: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
        {titel}
      </h2>
      {children}
    </section>
  );
}

function Tekst({ children }: { children: React.ReactNode }) {
  return (
    <p className="leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
      {children}
    </p>
  );
}

function Label({ children, toon = "neutraal" }: { children: React.ReactNode; toon?: "plus" | "min" | "neutraal" }) {
  const kleur = toon === "plus" ? "var(--foreground)" : toon === "min" ? "var(--foreground)" : "var(--muted)";
  return (
    <span
      className="inline-flex text-xs font-semibold px-2 py-0.5 rounded-full"
      style={{ color: kleur, background: "var(--background)", border: "1px solid var(--card-border)" }}
    >
      {children}
    </span>
  );
}

function WijzigingKaart({ w }: { w: Wijziging }) {
  const geraakt = w.groepen.filter((g) => g.netto !== 0);
  const kosten = w.kosten.waarde;
  const publiek = PUBLIEK[w.id];
  return (
    <div className="flex h-full flex-col gap-3 rounded-xl p-5" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
      <div className="space-y-1">
        <Label>{w.actie === "toevoegen" ? "Toevoegen" : "Schrappen"}</Label>
        <h3 className="text-lg font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
          {publiek?.naam ?? w.naam}
        </h3>
      </div>
      <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        {publiek?.tekst ?? `${w.instrument?.instrument} ${w.instrument?.omvang}`}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {geraakt.length === 0 ? <Label>Geen groep merkbaar anders</Label> : null}
        {geraakt.map((g) => (
          <Label key={g.groep} toon={g.netto > 0 ? "plus" : "min"}>
            {GROEP[g.groep] ?? g.groep}: {w.actie === "schrappen" ? teken(-g.netto) : teken(g.netto)}
          </Label>
        ))}
      </div>
      <dl className="mt-auto grid grid-cols-2 gap-2 text-sm" style={{ color: "var(--muted)" }}>
        <div>
          <dt className="font-semibold" style={{ color: "var(--foreground)" }}>
            {w.actie === "schrappen" && kosten !== 0 ? "Besparing door schrappen" : "Kosten voor de samenleving"}
          </dt>
          <dd>
            {kosten === 0 ? "geen" : `ongeveer ${fmt(kosten)} miljoen euro per jaar`}
            {w.kostenStatus === "geschat" ? " (geschat)" : ""}
          </dd>
        </div>
        <div>
          <dt className="font-semibold" style={{ color: "var(--foreground)" }}>
            Planbureaus
          </dt>
          <dd>
            {w.ijkpunt
              ? { ja: "zelfde richting", nee: "andere conclusie", gemengd: "gemengd", onbekend: "geen oordeel gevonden" }[w.ijkpunt.overeenstemming] ?? w.ijkpunt.overeenstemming
              : "nog niet vergeleken"}
          </dd>
        </div>
      </dl>
    </div>
  );
}

export default function ProefPagina() {
  const bs = data.beleidsscore;
  const toevoegen = data.wijzigingen.filter((w) => w.actie === "toevoegen");
  const schrappen = data.wijzigingen.filter((w) => w.actie === "schrappen");
  const afwijkend = data.wijzigingen.filter((w) => w.ijkpunt?.overeenstemming === "nee");
  const budget = data.wijzigingen.reduce((a, w) => a + (w.budgettair?.waarde ?? 0) * (w.actie === "toevoegen" ? 1 : -1), 0);
  const lage = data.subdoelen.find((s) => s.id === "overbelasting-lage-inkomens");
  const markt = data.subdoelen.find((s) => s.id === "overbelasting-huur-marktprijs");
  const extraGeraakt = data.extraGroepen.map((id) => ({
    id,
    netto: data.wijzigingen.reduce((a, w) => a + (w.groepen.find((g) => g.groep === id)?.netto ?? 0) * (w.actie === "toevoegen" ? 1 : -1), 0),
  }));

  return (
    <div className="pagina min-h-full py-12 space-y-12" style={{ background: "var(--background)" }}>
      <div className="rounded-xl p-4 text-sm" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)", color: "var(--muted)" }}>
        <strong style={{ color: "var(--foreground)" }}>Proefversie.</strong> Dit is de eerste beoordeling volgens{" "}
        <Link href="/methodiek" className="text-link">
          methodiek {data.methodiek}
        </Link>
        . De pagina is nog niet openbaar gemaakt en wordt niet door zoekmachines gevonden.
      </div>

      <header className="space-y-4">
        <p className="text-sm font-semibold" style={{ color: "var(--subtle)" }}>
          Wonen · subthema
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold" style={{ color: "var(--foreground)" }}>
          Betaalbaarheid van de huur
        </h1>
        <Tekst>
          Hoeveel huishoudens geven te veel van hun inkomen uit aan wonen? En welk beleid helpt daar het meest tegen, tegen
          redelijke kosten en zonder dat kwetsbare groepen erop achteruitgaan?
        </Tekst>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl p-6 md:col-span-1" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
          <p className="text-sm font-semibold" style={{ color: "var(--muted)" }}>
            Voorlopige beleidsscore
          </p>
          <p className="text-6xl font-bold" style={{ color: "var(--foreground)" }}>
            {fmt(bs.p50)}
          </p>
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            marge {fmt(bs.p10)} tot {fmt(bs.p90)} · bewijs <strong style={{ color: "var(--foreground)" }}>{data.bewijs.label}</strong>
          </p>
        </div>
        <div className="space-y-3 md:col-span-2">
          <Tekst>
            Het huidige beleid zit ongeveer {fmt(100 - bs.p50)} punten onder het beste pakket dat de AI vond. Bij 100 hadden we
            geen alternatief gevonden dat met voldoende zekerheid beter is.
          </Tekst>
          <Tekst>
            Het is een <strong style={{ color: "var(--foreground)" }}>voorlopige</strong> score. Van de effecten van de maatregelen
            die veranderen, is maar {fmt(data.bewijs.aandeelGekwantificeerd * 100)}% uit onderzoek afgeleid zonder eigen aanname. De
            rest is een onderbouwde inschatting van richting en grootte. Wat je hieronder leest, is daarom een richting, geen
            precieze voorspelling.
          </Tekst>
        </div>
      </section>

      <Blok titel="Wat we meten">
        <Tekst>
          Twee cijfers van Eurostat, de Europese statistiekdienst. In {lage?.huidig?.jaar} besteedde{" "}
          {fmt(lage?.huidig?.waarde ?? 0, 1)}% van de mensen met een laag inkomen meer dan 40% van het inkomen aan wonen. Onder
          huurders met een huur tegen marktprijs was dat {fmt(markt?.huidig?.waarde ?? 0, 1)}%. Op de Europese meetlat is dat
          respectievelijk {fmt(lage?.nu ?? 0)} en {fmt(markt?.nu ?? 0)} van 100 punten. Voor huurders tegen marktprijs hoort
          Nederland daarmee bij de slechtst presterende landen van de EU. Met het huidige beleid verwachten we rond 2030-2035
          op de meetlat voor lage inkomens {fmt(lage?.huidigBeleid?.p50 ?? 0)}, met het voorstel {fmt(lage?.aiVoorstel?.p50 ?? 0)}.
          Voor huurders tegen marktprijs verandert het beeld met geen van beide veel.
        </Tekst>
        <Tekst>
          Of mensen met een laag inkomen überhaupt een huurwoning kúnnen vinden, meten we nog niet: daarvoor is geen bruikbare
          Europese of Nederlandse reeks gevonden. Maatregelen die vooral de toegang raken, worden daardoor minder goed beoordeeld.
        </Tekst>
      </Blok>

      <Blok titel={`Het voorstel: ${toevoegen.length} maatregelen erbij, ${schrappen.length} eraf`}>
        <Tekst>
          De AI vergeleek {data.aantalMaatregelen} maatregelen van het kabinet, alle partijen in de Tweede Kamer, planbureaus,
          adviesraden en het buitenland, en bekeek {data.aantalPakketten} combinaties. Wat hieronder staat, is de combinatie die
          met een voorzichtige schatting het beste uitkwam. De overige maatregelen van het huidige beleid blijven staan.
        </Tekst>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[...toevoegen, ...schrappen].map((w) => (
            <WijzigingKaart key={w.id} w={w} />
          ))}
        </div>
      </Blok>

      <Blok titel="Wie merkt er wat van">
        <Tekst>
          In de indeling naar woonsituatie vallen groepen met samen {fmt(data.breedte.positief * 100)}% van de inwoners positief
          uit en {fmt(data.breedte.negatief * 100)}% negatief; voor de overige groepen is het effect per saldo neutraal. Dat
          betekent niet dat ieder individu niets merkt. Huurders zonder huurtoeslag gaan er het meest op vooruit. De laagste
          inkomens gaan er licht op vooruit.{" "}
          {extraGeraakt
            .filter((g) => g.netto < 0)
            .map((g) => `Daarnaast gaan ${GROEP[g.id].toLowerCase()}, apart bekeken, er licht op achteruit.`)
            .join(" ")}{" "}
          {data.uitgesloten} vooraf samengestelde pakketten vielen af omdat een kwetsbare groep er sterk op achteruit zou gaan.
        </Tekst>
        <Tekst>
          Maatschappelijke kosten: ongeveer {fmt(data.kostenPerHuishouden.p50)} euro per huishouden per jaar (
          {fmt(data.kostenPerHuishouden.p10)} tot {fmt(data.kostenPerHuishouden.p90)}), vooral door het isoleren van
          huurwoningen. Voor de overheidsbegroting kost het voorstel ongeveer {fmt(budget / 1000, 1)} miljard euro per jaar extra,
          vooral door huurtoeslag voor kamers. Dat geld moet ergens vandaan komen: via hogere lasten naar draagkracht of via
          lagere uitgaven elders. Wie dat betaalt, is meegenomen in de groepen hierboven.
        </Tekst>
      </Blok>

      {afwijkend.length ? (
        <Blok titel="Waar we anders uitkomen dan de planbureaus">
          <Tekst>
            We hebben het voorstel naast de conclusies van het CPB, het IBO Huursector, de Raad van State en de Rli gelegd. Op{" "}
            {afwijkend.length} punten komen we anders uit. Dat verandert de berekening niet, maar je moet het weten.
          </Tekst>
          <ul className="space-y-3">
            {afwijkend.map((w) => (
              <li key={w.id} className="rounded-xl p-4" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
                <p className="font-semibold" style={{ color: "var(--foreground)" }}>
                  {w.actie === "toevoegen" ? "Toevoegen" : "Schrappen"}: {PUBLIEK[w.id]?.naam ?? w.naam}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {AFWIJKING[w.id] ?? "Uitleg volgt."}
                </p>
              </li>
            ))}
          </ul>
        </Blok>
      ) : null}

      <Blok titel="Hoe zeker is dit">
        <ul className="space-y-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          <li>
            · <strong style={{ color: "var(--foreground)" }}>Bewijs {data.bewijs.label}.</strong> Er zijn geen directe metingen van
            deze effecten. Een deel is berekend uit onderzoek met benoemde aannames, de rest is een inschatting van richting en
            grootte. Geschatte kosten staan bij de maatregel.
          </li>
          <li>
            · <strong style={{ color: "var(--foreground)" }}>Geen toevalstreffer.</strong> Opnieuw doorgerekend met nieuwe trekkingen
            blijft het voorstel beter dan het huidige beleid.
          </li>
          <li>
            · <strong style={{ color: "var(--foreground)" }}>{data.robuust ? "Robuust." : "Gevoelig voor keuzes."}</strong> Met
            een andere meetlat of zonder een van de twee cijfers blijft het voorstel beter dan het huidige beleid, en minstens de
            helft van de wijzigingen blijft gelijk.
          </li>
          <li>
            · <strong style={{ color: "var(--foreground)" }}>Toegang niet gemeten.</strong> Zie hierboven.
          </li>
        </ul>
      </Blok>

      <Blok titel="Hoe dit tot stand kwam">
        <Tekst>
          Een AI-onderzoeker (Grok) zocht de cijfers en maatregelen op. Drie aparte beoordelingsrondes schatten de effecten in
          zonder te weten van wie een maatregel kwam of of het huidig beleid is; een vierde ronde kreeg dezelfde maatregelen in
          politiek omgekeerde bewoordingen. Een toetser van een andere maker (GPT van OpenAI) keurde het dossier twee keer af en
          de derde keer goed. Een bronscript controleerde ruim 2.100 citaten letterlijk in de bron. Het rekenmodel koos het
          voorstel; geen mens of AI vulde een score in.{" "}
          <Link href="/werkwijze" className="text-link">
            Zo werkt de AI
          </Link>
          .
        </Tekst>
      </Blok>
    </div>
  );
}
