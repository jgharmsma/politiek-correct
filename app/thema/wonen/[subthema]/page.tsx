import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArgumentenBlok } from "@/app/components/ArgumentenBlok";
import { argumentenVoorSubthema, type PubliekBestand } from "@/lib/argumenten/publiek";
import argumentenBestand from "@/lib/data/argumenten/proef.json";
import { getWonenSubthema, getWonenSubthemas, standSubdoelen, SubthemaPublicatie, Wijziging } from "@/lib/data/publicatie";
import { Alineas, Blok, DUIDING, fmt, GROEP, Kaart, Label, LeesRuimte, LeesUitleg, meetlatUitleg, plus, standWoord, SUBDOEL, Tekst, wordtHerzien } from "../onderdelen";

// Subthemapagina (methodiek H10, laag 2). Getallen uit lib/data/publicatie/wonen-<subthema>.json (scripts/publicatie.py),
// teksten uit het veld `publiek` (onderzoek/wonen/<subthema>/publiek.json, getoetst door de toetser, controle 9).

export function generateStaticParams() {
  return getWonenSubthemas().map((s) => ({ subthema: s.subthema }));
}

export async function generateMetadata({ params }: { params: Promise<{ subthema: string }> }): Promise<Metadata> {
  const s = getWonenSubthema((await params).subthema);
  if (!s?.publiek) return { title: "Niet gevonden" };
  const pad = `/thema/wonen/${s.subthema}`;
  return {
    title: `${s.publiek.naam} | Wonen`,
    description: s.publiek.vraag.slice(0, 155),
    alternates: { canonical: pad },
    openGraph: { title: `${s.publiek.naam} | PolitiekCorrect.com`, description: s.publiek.vraag.slice(0, 155), url: pad },
  };
}

/** Verschil per doel in de eigen eenheid (v1.13): richting uit de waarde, beter of slechter uit de score. */
function verschilTekst(score: number, waarde: number, eenheid: string, voorbij = false): string {
  if (Math.abs(score) < 0.5) return "Door het voorstel: vrijwel geen verschil.";
  const maat = eenheid.startsWith("%") ? "procentpunt" : eenheid;
  return `Door het voorstel: ${voorbij ? "minstens " : ""}${fmt(Math.abs(waarde), Math.abs(waarde) < 10 ? 1 : 0)} ${maat} ${waarde < 0 ? "lager" : "hoger"}, ${score > 0 ? "beter" : "slechter"}.`;
}

/** Score 0 of 100 is de rand van de schaal; de waarde daarachter is afgekapt op de schaalgrens (H11.15). */
const opRand = (score: number) => Math.round(score) <= 0 || Math.round(score) >= 100;
const metWaarde = (score: number, tekst: string) => (opRand(score) ? ` (schaal stopt bij ${tekst}, de uitkomst ligt daar voorbij)` : ` (${tekst})`);

const PLANBUREAU: Record<string, string> = { ja: "zelfde richting", nee: "andere conclusie", gemengd: "gemengd", onbekend: "geen oordeel gevonden" };
const teken = (n: number) => (n > 0 ? "vooruit" : n < 0 ? "achteruit" : "geen verschil");

function actieLabel(w: Wijziging, s: SubthemaPublicatie): string {
  if (w.actie === "toevoegen") return w.vervangt ? "Vervangt huidige regeling" : "Toevoegen";
  if (s.wijzigingen.some((x) => x.actie === "toevoegen" && x.vervangt === w.id)) return "Wordt vervangen";
  return w.afbouwJaren ? `Afbouwen in ${w.afbouwJaren} jaar` : "Schrappen";
}

function WijzigingKaart({ w, s }: { w: Wijziging; s: SubthemaPublicatie }) {
  const tekst = s.publiek!.maatregelen[w.id];
  const geraakt = w.groepen.filter((g) => g.netto !== 0);
  const kosten = w.kosten.waarde;
  const vervanger = s.wijzigingen.find((x) => x.vervangt === w.id);
  return (
    <Kaart className="flex h-full flex-col gap-3">
      <div className="space-y-1">
        <div className="flex flex-wrap gap-1.5">
          <Label>{actieLabel(w, s)}</Label>
          {w.randje ? <Label>Op het randje</Label> : null}
        </div>
        <h3 className="text-lg font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
          {tekst?.naam ?? w.naam}
        </h3>
      </div>
      <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        {tekst?.tekst}
      </p>
      {w.randje ? (
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          Deze keuze staat op het randje: een klein extra nadeel, minder dan het kleinste effect dat we meten, kan haar omdraaien.
        </p>
      ) : null}
      {vervanger ? (
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          In plaats daarvan: {s.publiek!.maatregelen[vervanger.id]?.naam ?? vervanger.naam}.
        </p>
      ) : null}
      <div className="flex flex-wrap gap-1.5">
        {geraakt.length === 0 ? <Label>Geen groep merkbaar anders</Label> : null}
        {geraakt.map((g) => (
          <Label key={g.groep}>
            {GROEP[g.groep] ?? g.groep}: {w.actie === "schrappen" ? teken(-g.netto) : teken(g.netto)}
          </Label>
        ))}
      </div>
      <dl className="mt-auto grid grid-cols-2 gap-2 text-sm" style={{ color: "var(--muted)" }}>
        <div>
          <dt className="font-semibold" style={{ color: "var(--foreground)" }}>
            {w.actie !== "schrappen" || kosten === 0
              ? "Kosten voor de samenleving"
              : kosten > 0
                ? "Besparing door schrappen"
                : "Extra kosten door schrappen"}
          </dt>
          <dd>
            {kosten === 0
              ? "geen"
              : `${Math.abs(kosten) < 0.5 ? "minder dan 1" : `ongeveer ${fmt(Math.abs(kosten))}`} miljoen euro per jaar${kosten < 0 && w.actie !== "schrappen" ? " minder" : ""}`}
            {w.kostenStatus === "geschat" && kosten !== 0 ? " (geschat)" : ""}
          </dd>
        </div>
        <div>
          <dt className="font-semibold" style={{ color: "var(--foreground)" }}>
            Planbureaus
          </dt>
          <dd>{w.ijkpunt ? PLANBUREAU[w.ijkpunt.overeenstemming] ?? w.ijkpunt.overeenstemming : "nog niet vergeleken"}</dd>
        </div>
      </dl>
    </Kaart>
  );
}

export default async function SubthemaPagina({ params }: { params: Promise<{ subthema: string }> }) {
  const s = getWonenSubthema((await params).subthema);
  if (!s?.publiek) notFound();
  const publiekeArgumenten = argumentenVoorSubthema(argumentenBestand as PubliekBestand, "wonen", s.subthema);
  const p = s.publiek;
  const bs = s.beleidsscore;
  const toevoegen = s.wijzigingen.filter((w) => w.actie === "toevoegen");
  const schrappen = s.wijzigingen.filter((w) => w.actie === "schrappen");
  // Uitlegplicht (4.3): elke maatregel met ijkpunt "nee", en elke andere waarvoor de tekst uitlegt waarom het voorstel afwijkt.
  const afwijkend = s.wijzigingen.filter((w) => w.ijkpunt?.overeenstemming === "nee" || p.afwijking[w.id]);
  const stand = standSubdoelen(s);
  const gemeten = s.bewijs.aandeelGekwantificeerd;
  // v1.13: ruimte voor beter beleid (som) als hoofdgetal; oudere berekeningen houden de beleidsscore.
  const som = s.maat === "som";
  const ach = s.achterstand;
  // Wat de punten vooral draagt (H10, v1.13): het grootste deel van de uitsplitsing.
  const drager = s.uitsplitsing
    ? [
        ["de meetcijfers", s.uitsplitsing.meetcijfers],
        ["lagere kosten", s.uitsplitsing.kosten],
        ["bijeffecten op andere doelen", s.uitsplitsing.bijeffecten],
      ].sort((a, b) => (b[1] as number) - (a[1] as number))[0][0]
    : null;
  const eenheid = (w: number, e: string) => `${fmt(w, Math.abs(w) < 100 ? 1 : 0)}${e.startsWith("%") ? "" : " "}${e}`;

  return (
    <div className="pagina min-h-full py-12 space-y-12" style={{ background: "var(--background)" }}>
      <header className="space-y-4">
        <p className="text-sm font-semibold" style={{ color: "var(--subtle)" }}>
          <Link href="/thema/wonen" className="text-link">
            Wonen
          </Link>{" "}
          · subthema
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold" style={{ color: "var(--foreground)" }}>
          {p.naam}
        </h1>
        <Tekst>{p.vraag}</Tekst>
      </header>

      <Blok titel="Hoe het nu gaat">
        <Tekst>{p.situatie}</Tekst>
        <p className="text-sm" style={{ color: "var(--subtle)" }}>
          Elk meetpunt staat op een schaal van 0 tot 100: hoger is beter.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {stand.map((d) => (
            <Kaart key={d.id} className="flex h-full flex-col gap-2">
              <p className="font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
                {SUBDOEL[d.id] ?? d.indicator}
              </p>
              <p className="flex items-baseline gap-2">
                <span className="text-4xl font-bold" style={{ color: "var(--foreground)" }}>
                  {fmt(d.nu)}
                </span>
                <span className="text-sm" style={{ color: "var(--muted)" }}>
                  van 100: {standWoord(d.nu, d.schaalBasis)}
                </span>
              </p>
              <div className="h-2 rounded-full" style={{ background: "var(--card-border)" }} aria-hidden>
                <div className="h-2 rounded-full" style={{ width: `${Math.max(2, Math.min(100, d.nu))}%`, background: "var(--foreground)" }} />
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {d.huidig?.waarde != null ? `Gemeten: ${fmt(d.huidig.waarde, Number.isInteger(d.huidig.waarde) ? 0 : 1)}${d.eenheid.startsWith("%") ? "" : " "}${d.eenheid}${d.huidig.jaar ? ` (${d.huidig.jaar})` : ""}. ` : ""}
                Met het huidige beleid in 2030 en 2035: {fmt(d.huidigBeleid.p50)}
                {d.waardeHuidigBeleid != null ? metWaarde(d.huidigBeleid.p50, eenheid(d.waardeHuidigBeleid, d.eenheid)) : ""}. Met het voorstel:{" "}
                {fmt(d.aiVoorstel.p50)}
                {d.waardeVoorstel != null
                  ? opRand(d.aiVoorstel.p50) && opRand(d.huidigBeleid.p50)
                    ? " (ook voorbij de schaalgrens)"
                    : metWaarde(d.aiVoorstel.p50, eenheid(d.waardeVoorstel, d.eenheid))
                  : ""}.
              </p>
              {d.waardeVoorstel != null && d.waardeHuidigBeleid != null && !(opRand(d.aiVoorstel.p50) && opRand(d.huidigBeleid.p50)) ? (
                <p className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                  {verschilTekst(d.aiVoorstel.p50 - d.huidigBeleid.p50, d.waardeVoorstel - d.waardeHuidigBeleid, d.eenheid, opRand(d.aiVoorstel.p50) || opRand(d.huidigBeleid.p50))}
                </p>
              ) : null}
              <p className="mt-auto text-xs" style={{ color: "var(--subtle)" }}>
                Schaal 0 tot 100, {meetlatUitleg(d.schaalBasis)}.
              </p>
            </Kaart>
          ))}
        </div>
      </Blok>

      <Blok titel="Hoeveel beter kan het">
        <section className="grid gap-4 md:grid-cols-3 md:items-start">
          {som ? (
            <Kaart className="md:col-span-1">
              <p className="text-sm font-semibold" style={{ color: "var(--muted)" }}>
                Verbeterruimte
              </p>
              <p className="flex items-baseline gap-2">
                <span className="text-6xl font-bold" style={{ color: "var(--foreground)" }}>
                  {plus(ach.p50)}
                </span>
                <span className="text-lg" style={{ color: "var(--muted)" }}>
                  punten
                </span>
              </p>
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                hoger is meer te verbeteren; geen cijfer van 100
              </p>
              {s.duiding ? (
                <p className="font-semibold" style={{ color: "var(--foreground)" }}>
                  {DUIDING[s.duiding]}
                </p>
              ) : null}
              {drager && ach.p50 > 0.5 ? (
                <p className="text-sm mb-1" style={{ color: "var(--muted)" }}>
                  vooral door {drager}
                  {s.verschilAantoonbaar ? "" : "; op de meetcijfers alleen niet aantoonbaar"}
                </p>
              ) : null}
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                marge {fmt(ach.p10)} tot {fmt(ach.p90)}, opgeteld over doelen, kosten en bijeffecten
              </p>
            </Kaart>
          ) : (
            <Kaart className="md:col-span-1">
              <p className="text-sm font-semibold" style={{ color: "var(--muted)" }}>
                Beleidsscore
              </p>
              <p className="text-6xl font-bold" style={{ color: "var(--foreground)" }}>
                {fmt(bs.p50)}
              </p>
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                hoe dicht het huidige beleid bij het beste gevonden alternatief zit · marge {fmt(bs.p10)} tot {fmt(bs.p90)}
              </p>
            </Kaart>
          )}
          <div className="space-y-3 md:col-span-2">
            <Tekst>
              {(som ? ach.p50 <= 0.5 : bs.p50 >= 99.5)
                ? "We vonden geen pakket dat met voldoende zekerheid beter is dan het huidige beleid. Dat betekent niet dat het beleid perfect is."
                : som
                  ? `Het huidige beleid laat ongeveer ${fmt(ach.p50)} punten liggen ten opzichte van het beste pakket dat de AI vond, opgeteld over de doelen van dit onderdeel en de kosten.`
                  : `Het huidige beleid zit ongeveer ${fmt(ach.p50)} punten onder het beste pakket dat de AI vond. Bij 100 hadden we geen alternatief gevonden dat met voldoende zekerheid beter is.`}{" "}
              {s.verschilAantoonbaar
                ? ""
                : s.controle && s.controle.voorzichtig > 0
                  ? `Op de cijfers die we meten, is het verschil tussen het voorstel en het huidige beleid niet met voldoende zekerheid aan te tonen. De voorsprong van het voorstel komt vooral ${
                      !s.uitsplitsing ? "uit kosten of bijeffecten" : s.uitsplitsing.bijeffecten >= s.uitsplitsing.kosten ? "uit bijeffecten op andere doelen" : "uit lagere kosten"
                    }.`
                  : "Het verschil tussen het voorstel en het huidige beleid is niet met voldoende zekerheid aan te tonen."}
            </Tekst>
            {s.uitsplitsing && s.uitsplitsing.totaal >= 0.5 ? (
              <Tekst>
                <strong style={{ color: "var(--foreground)" }}>Waar de punten vandaan komen:</strong> ongeveer{" "}
                {fmt(s.uitsplitsing.meetcijfers)} uit de cijfers die we meten, {fmt(s.uitsplitsing.kosten)} uit kosten en{" "}
                {fmt(s.uitsplitsing.bijeffecten)} uit bijeffecten op andere doelen, zoals regeldruk of inkomen. Bijeffecten zijn inschattingen
                van richting en grootte, geen metingen. Een negatief getal werkt in het nadeel van het voorstel.
              </Tekst>
            ) : null}
            {s.varianten && s.duiding && s.varianten.begrensd.duiding !== s.duiding ? (
              <Tekst>
                <strong style={{ color: "var(--foreground)" }}>Als het deel voorbij de schaal niet meetelt:</strong> een deel van de
                winst ligt voorbij het beste tiende van Europa. Telt dat deel niet mee, dan is de verbeterruimte ongeveer{" "}
                {plus(s.varianten.begrensd.achterstand.p50)} punten: {DUIDING[s.varianten.begrensd.duiding]}.
              </Tekst>
            ) : null}
            {s.wijzigingen.some((w) => w.randje) ? (
              <Tekst>
                <strong style={{ color: "var(--foreground)" }}>Op het randje:</strong>{" "}
                {s.wijzigingen.filter((w) => w.randje).length === 1 ? "één wijziging staat" : `${s.wijzigingen.filter((w) => w.randje).length} wijzigingen staan`}{" "}
                met een kleine marge in het voorstel. Een iets ander oordeel over een effect kan die keuze omdraaien. Ze zijn bij de
                maatregelen gemarkeerd.
              </Tekst>
            ) : null}
            {som ? <LeesRuimte /> : <LeesUitleg herzien={wordtHerzien(s.methodiek)} />}
          </div>
        </section>
      </Blok>

      <Blok titel="Wat we meten">
        <Alineas teksten={p.watWeMeten} />
      </Blok>

      {p.watMensenErvaren.length ? (
        <Blok titel="Wat mensen ervaren">
          <Tekst>
            Problemen die mensen en organisaties zelf noemen, en waar ze in de berekening zitten. Ze veranderen de score niet.
          </Tekst>
          <ul className="space-y-3">
            {p.watMensenErvaren.map((e, i) => (
              <li key={e.id ?? i}>
                <Kaart>
                  <p className="font-semibold" style={{ color: "var(--foreground)" }}>
                    {e.probleem}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    {e.inBerekening}
                  </p>
                </Kaart>
              </li>
            ))}
          </ul>
        </Blok>
      ) : null}

      {publiekeArgumenten ? <ArgumentenBlok dossier={publiekeArgumenten} /> : null}

      <Blok titel="Wat het kabinet nu doet">
        <Alineas teksten={p.watHetKabinetDoet} />
      </Blok>

      <Blok titel={`Het voorstel: ${toevoegen.length} ${toevoegen.length === 1 ? "maatregel" : "maatregelen"} erbij, ${schrappen.length} eraf`}>
        <Tekst>
          De AI vergeleek {s.aantalMaatregelen} maatregelen van het kabinet, alle partijen in de Tweede Kamer, planbureaus,
          adviesraden en het buitenland, en bekeek {fmt(s.aantalPakketten)} combinaties. Hieronder staat de combinatie die met een
          voorzichtige schatting het beste uitkwam. De overige maatregelen van het huidige beleid blijven staan.
          {schrappen.some((w) => w.afbouwJaren)
            ? " Regelingen waarop mensen langlopende verplichtingen hebben gebaseerd, worden niet in één keer geschrapt maar geleidelijk afgebouwd. Bij de maatregel staat in hoeveel jaar."
            : ""}
        </Tekst>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[...toevoegen, ...schrappen].map((w) => (
            <WijzigingKaart key={w.id} w={w} s={s} />
          ))}
        </div>
        {s.buitenBeoordeling.length ? (
          <Kaart>
            <p className="font-semibold" style={{ color: "var(--foreground)" }}>
              Buiten de beoordeling
            </p>
            {s.buitenBeoordeling.map((b) => (
              <p key={b.id} className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                <strong style={{ color: "var(--foreground)" }}>{p.maatregelen[b.id]?.naam ?? b.naam}.</strong>{" "}
                {p.maatregelen[b.id]?.tekst} Deze maatregel blijft staan zoals hij is. Hij dient vooral een doel dat bij een ander
                thema hoort{b.thema ? ` (${b.thema})` : ""}, en dat meten we hier niet.
              </p>
            ))}
          </Kaart>
        ) : null}
      </Blok>

      <Blok titel="Wie merkt er wat van">
        <Tekst>
          In de indeling naar woonsituatie vallen groepen met samen {fmt(s.breedte.positief * 100)}% van de inwoners positief uit en{" "}
          {fmt(s.breedte.negatief * 100)}% negatief; voor de overige groepen is het effect per saldo neutraal. Dat betekent niet dat
          ieder individu niets merkt.
          {s.uitgesloten ? ` ${s.uitgesloten} combinaties vielen af omdat ze een harde regel schonden, bijvoorbeeld omdat een kwetsbare groep er sterk op achteruit zou gaan.` : ""}
        </Tekst>
        <Alineas teksten={p.wieMerktIets} />
      </Blok>

      <Blok titel="Wat het kost">
        <Tekst>
          {Math.abs(s.kostenPerHuishouden.p50) < 0.5
            ? "Maatschappelijke kosten van het voorstel: vrijwel gelijk aan het huidige beleid, minder dan 1 euro per huishouden per jaar."
            : `Maatschappelijke kosten van het voorstel: ongeveer ${fmt(Math.abs(s.kostenPerHuishouden.p50))} euro per huishouden per jaar ${s.kostenPerHuishouden.p50 < 0 ? "minder" : "meer"} dan het huidige beleid (marge ${fmt(s.kostenPerHuishouden.p10)} tot ${fmt(s.kostenPerHuishouden.p90)}; een negatief bedrag is een besparing).`}
        </Tekst>
        <Alineas teksten={p.kosten} />
      </Blok>

      {afwijkend.length ? (
        <Blok titel="Waar we anders uitkomen dan de planbureaus">
          <Tekst>
            We hebben het voorstel naast de conclusies van planbureaus en adviesraden gelegd. Op {afwijkend.length}{" "}
            {afwijkend.length === 1 ? "punt" : "punten"} komen we geheel of deels anders uit. Dat verandert de berekening niet, maar je
            moet het weten.
          </Tekst>
          <ul className="space-y-3">
            {afwijkend.map((w) => (
              <li key={w.id}>
                <Kaart>
                  <p className="font-semibold" style={{ color: "var(--foreground)" }}>
                    {actieLabel(w, s)}: {p.maatregelen[w.id]?.naam ?? w.naam}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    {p.afwijking[w.id] ?? "Uitleg volgt."}
                  </p>
                </Kaart>
              </li>
            ))}
          </ul>
        </Blok>
      ) : null}

      <Blok titel="Hoe zeker is dit">
        <ul className="space-y-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          <li>
            · <strong style={{ color: "var(--foreground)" }}>Gemeten en geschat.</strong>{" "}
            {gemeten > 0
              ? `Van de effecten van de maatregelen die veranderen, is ${fmt(gemeten * 100)}% gemeten of zonder eigen aanname uit onderzoek afgeleid. De rest is een onderbouwde schatting van richting en grootte, met een marge.`
              : "Voor de maatregelen die veranderen, bestaat geen directe meting van het effect. Het zijn onderbouwde schattingen van richting en grootte, deels berekend uit onderzoek met benoemde aannames, met een marge."}
          </li>
          {s.controle ? (
            <li>
              · <strong style={{ color: "var(--foreground)" }}>{s.controle.voorzichtig > 0 ? "Geen toevalstreffer." : "Mogelijk toeval."}</strong>{" "}
              {s.controle.voorzichtig > 0
                ? "Opnieuw doorgerekend met nieuwe trekkingen blijft het voorstel als geheel beter dan het huidige beleid, met kosten en bijeffecten meegeteld."
                : "Opnieuw doorgerekend met nieuwe trekkingen is het voorstel niet met voldoende zekerheid beter."}
            </li>
          ) : null}
          <li>
            · <strong style={{ color: "var(--foreground)" }}>{s.robuust ? "Robuust." : "Gevoelig voor keuzes."}</strong>{" "}
            {s.robuust
              ? "Met een andere meetlat of zonder een van de cijfers blijft het voorstel beter dan het huidige beleid, en minstens de helft van de wijzigingen blijft gelijk."
              : "Met een andere meetlat of zonder een van de cijfers verandert de keuze merkbaar. Lees het voorstel als een van de verdedigbare richtingen."}
          </li>
          {p.zekerheid.map((z) => (
            <li key={z.titel}>
              · <strong style={{ color: "var(--foreground)" }}>{z.titel}.</strong> {z.tekst}
            </li>
          ))}
        </ul>
      </Blok>

      <Blok titel="Hoe dit tot stand kwam">
        <Tekst>
          {p.totstandkoming} Het rekenmodel koos het voorstel; geen mens of AI vulde een score in. Berekend volgens{" "}
          <Link href="/methodiek" className="text-link">
            methodiek {s.methodiek}
          </Link>
          .{" "}
          <Link href="/werkwijze" className="text-link">
            Zo werkt de AI
          </Link>
          .
        </Tekst>
      </Blok>
    </div>
  );
}
