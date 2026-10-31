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

// Uitlegplicht ijkpunt (methodiek 4.3, v1.5): waarom het voorstel afwijkt van planbureaus en adviesraden.
// Gebaseerd op de mediane neveneffecten in de drie normale scoringsruns (dossier.json).
const AFWIJKING: Record<string, string> = {
  "m-woz-cap-loslaten":
    "De beoordelaars zien weinig effect op de woonlasten, maar wel minder regels voor verhuurders (vrijheid en regeldruk +1). Dat geeft hier de doorslag. Het CPB ziet geen verbetering van betaalbaarheid of aanbod. Wie regeldruk minder zwaar laat wegen, komt hier anders uit.",
  "m-ovb-investeerders-7":
    "De verlaging kost de overheid ongeveer 140 miljoen euro per jaar. De beoordelaars zien daar weinig effect op huurders tegenover (overheidsfinanciën -1). Het IBO ziet de verlaging als verbetering van het investeringsklimaat, maar heeft het verschil tussen 8 en 7 procent niet apart doorgerekend.",
  "m-wbh-optimalisatie":
    "De beoordelaars zien weinig effect op de woonlasten en tellen de extra regels zwaarder (vrijheid en regeldruk -1). De Raad van State had geen bezwaar tegen de aanpassing. Het is geen effectstudie: daarom weegt dit oordeel niet zwaar in de berekening.",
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
  return (
    <div className="flex h-full flex-col gap-3 rounded-xl p-5" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
      <div className="space-y-1">
        <Label>{w.actie === "toevoegen" ? "Toevoegen" : "Schrappen"}</Label>
        <h3 className="text-lg font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
          {w.naam}
        </h3>
      </div>
      <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        {w.instrument?.instrument} {w.instrument?.omvang}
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
            Kosten voor de samenleving
          </dt>
          <dd>
            {kosten === 0 ? "geen" : `${fmt(kosten)} mln per jaar`}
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
            Het huidige beleid zit ongeveer {fmt(100 - bs.p50)} punten onder het beste pakket dat de AI vond. Een score van 100
            zou betekenen dat het huidige beleid al het beste is wat we konden vinden.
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
          Twee cijfers van Eurostat, de Europese statistiekdienst: het aandeel mensen met een laag inkomen dat meer dan 40% van
          het inkomen kwijt is aan wonen, en hetzelfde voor huurders met een huur tegen marktprijs. Op de Europese meetlat haalt
          Nederland nu {fmt(lage?.nu ?? 0)} van 100 voor lage inkomens en {fmt(markt?.nu ?? 0)} voor huurders tegen marktprijs:
          bij die laatste groep hoort Nederland bij de slechtste landen van Europa. Met het huidige beleid verwachten we rond
          2030-2035 voor lage inkomens {fmt(lage?.huidigBeleid?.p50 ?? 0)}, met het voorstel {fmt(lage?.aiVoorstel?.p50 ?? 0)}.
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
          Van alle inwoners gaat {fmt(data.breedte.positief * 100)}% er per saldo op vooruit en {fmt(data.breedte.negatief * 100)}%
          achteruit; de rest merkt weinig verschil. Huurders zonder huurtoeslag gaan er het meest op vooruit. De laagste
          inkomens gaan er licht op vooruit.{" "}
          {extraGeraakt
            .filter((g) => g.netto < 0)
            .map((g) => `${GROEP[g.id]} gaan er licht op achteruit.`)
            .join(" ")}{" "}
          {data.uitgesloten} pakketten die op papier beter scoorden, vielen af omdat een kwetsbare groep er sterk op achteruit
          zou gaan.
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
                  {w.actie === "toevoegen" ? "Toevoegen" : "Schrappen"}: {w.naam}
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
            een andere meetlat of zonder een van de twee cijfers blijft het voorstel beter dan het huidige beleid en grotendeels
            hetzelfde.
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
