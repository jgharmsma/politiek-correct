import Link from "next/link";
import { ArgumentenBlok } from "@/app/components/ArgumentenBlok";
import { duidingLabel, EffectUitleg, fmt, GroepEffect, plus, StandMeter, StandUitleg, Verbeterruimte, VerbeterMeter, DUIDING } from "@/app/components/scoretaal";
import { concreteWinst } from "../winst";
import { Term } from "@/app/components/Term";
import { argumentenVoorSubthema, type PubliekBestand } from "@/lib/argumenten/publiek";
import argumentenBestand from "@/lib/data/argumenten/proef.json";
import { getSubthemas, getWonenSubthemas, standSubdoelen, SubthemaPublicatie, Wijziging } from "@/lib/data/publicatie";
import { maakTermen } from "@/lib/termen";
import { Blok, GROEP, Kaart, Label, meetlatUitleg, standWoord, SUBDOEL, Tekst } from "./onderdelen";
import { VoorstelTabs } from "./VoorstelTabs";
import { jsonLd, onderdeelSchema } from "@/lib/seo";

// Inhoud van een onderdeelpagina (methodiek H10, laag 2), voor elk thema. Getallen uit
// lib/data/publicatie/<thema>-<subthema>.json (scripts/publicatie.py), teksten uit het veld `publiek`
// (onderzoek/<thema>/<subthema>/publiek.json, getoetst door de toetser). Volgorde: in het kort, stand, verbeterruimte,
// achtergrond, voorstel, wie merkt er wat van, kosten, verantwoording. Geen inhoud weglaten, alleen ordenen.

/** Verschil per doel in de eigen eenheid (v1.13): richting uit de waarde, beter of slechter uit de stand. */
function verschilTekst(stand: number, waarde: number, eenheid: string, voorbij = false): string {
  if (Math.abs(stand) < 0.5) return "Door het voorstel: vrijwel geen verschil.";
  const maat = eenheid.startsWith("%") ? "procentpunt" : eenheid;
  return `Door het voorstel: ${voorbij ? "minstens " : ""}${fmt(Math.abs(waarde), Math.abs(waarde) < 10 ? 1 : 0)} ${maat} ${waarde < 0 ? "lager" : "hoger"}, ${stand > 0 ? "beter" : "slechter"}.`;
}

/** Stand 0 of 100 is de rand van de schaal; de waarde daarachter is afgekapt op de schaalgrens (H11.15). */
const opRand = (n: number) => Math.round(n) <= 0 || Math.round(n) >= 100;
const metWaarde = (n: number, tekst: string) => (opRand(n) ? ` (schaal stopt bij ${tekst}, de uitkomst ligt daar voorbij)` : ` (${tekst})`);

const PLANBUREAU: Record<string, string> = { ja: "zelfde richting", nee: "andere conclusie", gemengd: "gemengd", onbekend: "geen oordeel gevonden" };

function actieLabel(w: Wijziging, s: SubthemaPublicatie): string {
  if (w.actie === "toevoegen") return w.vervangt ? "Vervangt huidige regeling" : "Toevoegen";
  if (s.wijzigingen.some((x) => x.actie === "toevoegen" && x.vervangt === w.id)) return "Wordt vervangen";
  return w.afbouwJaren ? `Afbouwen in ${w.afbouwJaren} jaar` : "Schrappen";
}

/** Effect van de wijziging zelf voor een groep: bij schrappen is het teken omgekeerd ten opzichte van de maatregel. */
const effectVan = (w: Wijziging, netto: number) => (w.actie === "schrappen" ? -netto : netto);

function WijzigingKaart({ w, s }: { w: Wijziging; s: SubthemaPublicatie }) {
  const tekst = s.publiek!.maatregelen[w.id];
  const geraakt = w.groepen.filter((g) => g.netto !== 0);
  const kosten = w.kosten.waarde;
  const vervanger = s.wijzigingen.find((x) => x.vervangt === w.id);
  return (
    <details className="uitklap rounded-xl p-5" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
      <summary className="space-y-2">
        <span className="flex flex-wrap items-center gap-1.5">
          <Label>{actieLabel(w, s)}</Label>
          {w.randje ? <Label>Kleine marge</Label> : null}
        </span>
        <span className="flex items-start gap-2">
          <span className="pijl mt-0.5 text-lg leading-none" aria-hidden style={{ color: "var(--muted)" }}>
            ›
          </span>
          <span className="text-lg font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
            {tekst?.naam ?? w.naam}
          </span>
        </span>
        <span className="flex flex-col gap-1 pl-5">
          {geraakt.length === 0 ? (
            <span className="text-sm" style={{ color: "var(--muted)" }}>
              Geen groep merkbaar anders
            </span>
          ) : (
            geraakt.map((g) => (
              <span key={g.groep} className="flex flex-wrap items-center gap-x-2 text-sm" style={{ color: "var(--muted)" }}>
                <span className="min-w-[11rem]">{GROEP[g.groep] ?? g.groep}</span>
                <GroepEffect netto={effectVan(w, g.netto)} />
              </span>
            ))
          )}
        </span>
      </summary>
      <div className="mt-4 space-y-3 pl-5">
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          {tekst?.tekst}
        </p>
        {w.randje ? (
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            Het voorstel kiest hier met een kleine marge: een iets ander oordeel over één effect, kleiner dan het kleinste effect dat we meten, kan deze keuze omdraaien.
          </p>
        ) : null}
        {vervanger ? (
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            In plaats daarvan: {s.publiek!.maatregelen[vervanger.id]?.naam ?? vervanger.naam}.
          </p>
        ) : null}
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm" style={{ color: "var(--muted)" }}>
          <div>
            <dt className="font-semibold" style={{ color: "var(--foreground)" }}>
              {w.actie !== "schrappen" || kosten === 0 ? "Kosten voor de samenleving" : kosten > 0 ? "Besparing door schrappen" : "Extra kosten door schrappen"}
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
            <dd>{w.ijkpunt ? (PLANBUREAU[w.ijkpunt.overeenstemming] ?? w.ijkpunt.overeenstemming) : "nog niet vergeleken"}</dd>
          </div>
        </dl>
      </div>
    </details>
  );
}

const SECTIES = [
  { id: "kort", titel: "In het kort" },
  { id: "stand", titel: "Hoe het nu gaat" },
  { id: "ruimte", titel: "Hoeveel beter kan het" },
  { id: "meten", titel: "Wat we meten" },
  { id: "ervaren", titel: "Wat mensen ervaren" },
  { id: "kabinet", titel: "Wat het kabinet nu doet" },
  { id: "voorstel", titel: "Het voorstel" },
  { id: "wie", titel: "Wie merkt er wat van" },
  { id: "kosten", titel: "Wat het kost" },
  { id: "verantwoording", titel: "Verantwoording" },
];

function Sectie({ id, titel, children }: { id: string; titel: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`kop-${id}`} className="scroll-mt-24 space-y-4">
      <h2 id={`kop-${id}`} className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
        {titel}
      </h2>
      {children}
    </section>
  );
}

export function SubthemaInhoud({ s, thema, themaNaam }: { s: SubthemaPublicatie; thema: string; themaNaam: string }) {
  const publiekeArgumenten = argumentenVoorSubthema(argumentenBestand as PubliekBestand, thema, s.subthema);
  const p = s.publiek!;
  const t = maakTermen();
  const toevoegen = s.wijzigingen.filter((w) => w.actie === "toevoegen");
  const schrappen = s.wijzigingen.filter((w) => w.actie === "schrappen");
  // Uitlegplicht (4.3): elke maatregel met ijkpunt "nee", en elke andere waarvoor de tekst uitlegt waarom het voorstel afwijkt.
  const afwijkend = s.wijzigingen.filter((w) => w.ijkpunt?.overeenstemming === "nee" || p.afwijking[w.id]);
  const stand = standSubdoelen(s);
  const slecht = stand.filter((d) => d.nu < 20).length;
  const gemeten = s.bewijs.aandeelGekwantificeerd;
  const ach = s.achterstand;
  const label = duidingLabel(s.controle?.voorzichtig);
  const drager = s.uitsplitsing
    ? [
        ["de meetcijfers", s.uitsplitsing.meetcijfers],
        ["lagere kosten", s.uitsplitsing.kosten],
        ["bijeffecten op andere doelen", s.uitsplitsing.bijeffecten],
      ].sort((a, b) => (b[1] as number) - (a[1] as number))[0][0]
    : null;
  const eenheid = (w: number, e: string) => `${fmt(w, Math.abs(w) < 100 ? 1 : 0)}${e.startsWith("%") ? "" : " "}${e}`;
  const perGroep = (s.breedte.perGroep ?? []).map((g) => ({ ...g, info: s.groepen.find((x) => x.id === g.groep) }));
  const extraGroepen = s.groepen.filter((g) => !perGroep.some((x) => x.groep === g.id));
  const vooruit = perGroep.filter((g) => g.netto > 0).map((g) => GROEP[g.groep] ?? g.groep);
  const achteruit = perGroep.filter((g) => g.netto < 0).map((g) => GROEP[g.groep] ?? g.groep);
  const kph = s.kostenPerHuishouden;
  const kostenZin =
    Math.abs(kph.p50) < 0.5
      ? "vrijwel gelijk aan het huidige beleid"
      : `ongeveer ${fmt(Math.abs(kph.p50))} euro per huishouden per jaar ${kph.p50 < 0 ? "minder" : "meer"} dan het huidige beleid`;
  const alle = thema === "wonen" ? getWonenSubthemas() : getSubthemas(thema);
  const index = alle.findIndex((x) => x.subthema === s.subthema);
  const vorige = index > 0 ? alle[index - 1] : null;
  const volgende = index >= 0 && index < alle.length - 1 ? alle[index + 1] : null;
  const secties = SECTIES.filter((x) => x.id !== "ervaren" || p.watMensenErvaren.length);

  const inhoudsopgave = (
    <ol className="space-y-1.5 text-sm">
      {secties.map((x) => (
        <li key={x.id}>
          <a href={`#${x.id}`} className="text-link">
            {x.titel}
          </a>
        </li>
      ))}
      {publiekeArgumenten ? (
        <li>
          <a href={`#${publiekeArgumenten.id}`} className="text-link">
            Publieke argumenten
          </a>
        </li>
      ) : null}
    </ol>
  );

  return (
    <div className="pagina min-h-full py-12" style={{ background: "var(--background)" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(onderdeelSchema({ thema, themaNaam, subthema: s.subthema, naam: p.naam, vraag: p.vraag, peildatum: s.peildatum, methodiek: s.methodiek })),
        }}
      />
      <nav aria-label="Kruimelpad" className="mb-6 text-sm" style={{ color: "var(--subtle)" }}>
        <Link href="/" className="text-link">
          Home
        </Link>{" "}
        ›{" "}
        <Link href={`/thema/${thema}`} className="text-link">
          {themaNaam}
        </Link>{" "}
        › <span aria-current="page">{p.naam}</span>
      </nav>

      <header className="mb-10 space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold" style={{ color: "var(--foreground)" }}>
          {p.naam}
        </h1>
        <Tekst>{t(p.vraag)}</Tekst>
        <p className="text-xs" style={{ color: "var(--subtle)" }}>
          Berekend met{" "}
          <Link href="/methodiek" className="text-link">
            methodiek {s.methodiek}
          </Link>
          , peildatum {new Date(s.peildatum).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" })}.
        </p>
      </header>

      <div className="lg:grid lg:grid-cols-[13rem_1fr] lg:gap-10">
        <aside className="mb-8 lg:mb-0">
          <details className="uitklap rounded-xl p-4 lg:hidden" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
            <summary className="flex items-center gap-2 font-semibold" style={{ color: "var(--foreground)" }}>
              <span className="pijl" aria-hidden>
                ›
              </span>
              Inhoud
            </summary>
            <nav aria-label="Inhoud van deze pagina" className="mt-3">
              {inhoudsopgave}
            </nav>
          </details>
          <nav aria-label="Inhoud van deze pagina" className="sticky top-6 hidden lg:block">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--subtle)" }}>
              Inhoud
            </p>
            {inhoudsopgave}
          </nav>
        </aside>

        <div className="min-w-0 space-y-14">
          <Sectie id="kort" titel="In het kort">
            <Kaart>
              <ul className="space-y-2 leading-relaxed" style={{ color: "var(--muted)" }}>
                <li>
                  <strong style={{ color: "var(--foreground)" }}>Stand van Nederland:</strong>{" "}
                  {slecht
                    ? `op ${slecht} van de ${stand.length} meetpunten staat Nederland er slecht voor (minder dan 20 van de 100).`
                    : `op geen van de ${stand.length} meetpunten staat Nederland er slecht voor.`}
                </li>
                <li>
                  <strong style={{ color: "var(--foreground)" }}>Wat het voorstel verandert:</strong> {p.kernzin}
                </li>
                <li className="flex flex-wrap items-center gap-x-2">
                  <strong style={{ color: "var(--foreground)" }}>Hoeveel beter kan het:</strong> <VerbeterMeter voorzichtig={s.controle?.voorzichtig ?? null} grootte="klein" />
                </li>
                <li>
                  <strong style={{ color: "var(--foreground)" }}>Wie gaat erop vooruit of achteruit:</strong>{" "}
                  {vooruit.length ? `vooruit: ${vooruit.join(", ")}` : "geen groep per saldo vooruit"}
                  {"; "}
                  {achteruit.length ? `achteruit: ${achteruit.join(", ")}` : "geen groep per saldo achteruit"}.
                </li>
                <li>
                  <strong style={{ color: "var(--foreground)" }}>Kosten voor de samenleving:</strong> {kostenZin}.
                </li>
              </ul>
            </Kaart>
          </Sectie>

          <Sectie id="stand" titel="Hoe het nu gaat">
            <Tekst>{t(p.situatie)}</Tekst>
            <p className="text-sm" style={{ color: "var(--subtle)" }}>
              Elk meetpunt staat op een schaal van 0 tot 100: hoger is beter. K is de verwachte stand met het huidige kabinetsbeleid in
              2030-2035, V die met het voorstel.
              <StandUitleg />
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {stand.map((d) => (
                <Kaart key={d.id} className="flex h-full flex-col gap-2">
                  <h3 className="font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
                    {SUBDOEL[d.id] ?? d.indicator}
                  </h3>
                  <p className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold" style={{ color: "var(--foreground)" }}>
                      {fmt(d.nu)}
                    </span>
                    <span className="text-sm" style={{ color: "var(--muted)" }}>
                      van 100: {standWoord(d.nu, d.schaalBasis)}
                    </span>
                  </p>
                  <StandMeter naam={SUBDOEL[d.id] ?? d.indicator} nu={d.nu} kabinet={d.huidigBeleid.p50} voorstel={d.aiVoorstel.p50} />
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    {d.huidig?.waarde != null
                      ? `Gemeten: ${fmt(d.huidig.waarde, Number.isInteger(d.huidig.waarde) ? 0 : 1)}${d.eenheid.startsWith("%") ? "" : " "}${d.eenheid}${d.huidig.jaar ? ` (${d.huidig.jaar})` : ""}. `
                      : ""}
                    Met het huidige beleid in 2030 en 2035: {fmt(d.huidigBeleid.p50)}
                    {d.waardeHuidigBeleid != null ? metWaarde(d.huidigBeleid.p50, eenheid(d.waardeHuidigBeleid, d.eenheid)) : ""}. Met het voorstel:{" "}
                    {fmt(d.aiVoorstel.p50)}
                    {d.waardeVoorstel != null
                      ? opRand(d.aiVoorstel.p50) && opRand(d.huidigBeleid.p50)
                        ? " (ook voorbij de schaalgrens)"
                        : metWaarde(d.aiVoorstel.p50, eenheid(d.waardeVoorstel, d.eenheid))
                      : ""}
                    .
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
          </Sectie>

          <Sectie id="ruimte" titel="Hoeveel beter kan het">
            <div className="grid gap-4 md:grid-cols-3 md:items-start">
              <Kaart className="md:col-span-1">
                <Verbeterruimte band={ach} voorzichtig={s.controle?.voorzichtig ?? null} winst={concreteWinst(s)} />
                {drager && ach.p50 > 0.5 ? (
                  <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
                    Vooral door {drager}
                    {s.verschilAantoonbaar ? "" : "; op de meetcijfers alleen niet aantoonbaar"}.
                  </p>
                ) : null}
              </Kaart>
              <div className="space-y-3 md:col-span-2">
                <Tekst>
                  {ach.p50 <= 0.5
                    ? "We vonden geen pakket dat met voldoende zekerheid beter is dan het huidige beleid. Dat betekent niet dat het beleid perfect is."
                    : `${label.tekst}. Het huidige beleid laat ongeveer ${fmt(ach.p50)} punten liggen ten opzichte van het beste pakket dat de AI vond. De punten van de doelen van dit onderdeel, de kosten en de bijeffecten tellen daarvoor bij elkaar op; ze hebben geen maximum.`}{" "}
                  {s.verschilAantoonbaar ? (
                    ""
                  ) : s.controle && s.controle.voorzichtig > 0 ? (
                    <>
                      Op de cijfers die we meten, is het verschil tussen het voorstel en het huidige beleid niet <Term id="aantoonbaar" tekst="aantoonbaar" />.
                      De voorsprong van het voorstel komt vooral{" "}
                      {!s.uitsplitsing ? "uit kosten of bijeffecten" : s.uitsplitsing.bijeffecten >= s.uitsplitsing.kosten ? "uit bijeffecten op andere doelen" : "uit lagere kosten"}.
                    </>
                  ) : (
                    "Het verschil tussen het voorstel en het huidige beleid is niet met voldoende zekerheid aan te tonen."
                  )}
                </Tekst>
                {s.uitsplitsing && s.uitsplitsing.totaal >= 0.5 ? (
                  <Tekst>
                    <strong style={{ color: "var(--foreground)" }}>Waar de punten vandaan komen:</strong> ongeveer {fmt(s.uitsplitsing.meetcijfers)} uit de
                    cijfers die we meten, {fmt(s.uitsplitsing.kosten)} uit kosten en {fmt(s.uitsplitsing.bijeffecten)} uit{" "}
                    <Term id="bijeffecten" tekst="bijeffecten" /> op andere doelen, zoals regeldruk of inkomen. Bijeffecten zijn inschattingen van richting
                    en grootte, geen metingen. Een negatief getal werkt in het nadeel van het voorstel.
                  </Tekst>
                ) : null}
                {s.varianten && s.duiding && s.varianten.begrensd.duiding !== label.duiding ? (
                  <Tekst>
                    <strong style={{ color: "var(--foreground)" }}>Als het deel voorbij de schaal niet meetelt:</strong> een deel van de winst ligt voorbij het
                    beste tiende van Europa. Telt dat deel niet mee, dan wordt het oordeel {DUIDING[s.varianten.begrensd.duiding].toLowerCase()} (ongeveer{" "}
                    {plus(s.varianten.begrensd.achterstand.p50)} punten).
                  </Tekst>
                ) : null}
                {s.wijzigingen.some((w) => w.randje) ? (
                  <Tekst>
                    <strong style={{ color: "var(--foreground)" }}>Kleine marges:</strong> bij {s.wijzigingen.filter((w) => w.randje).length} van de{" "}
                    {s.wijzigingen.length} wijzigingen is het verschil klein: een iets ander oordeel over één effect kan die keuze omdraaien. Ze zijn bij de
                    maatregelen gemarkeerd.
                  </Tekst>
                ) : null}
              </div>
            </div>
          </Sectie>

          <Sectie id="meten" titel="Wat we meten">
            {p.watWeMeten.map((x, i) => (
              <Tekst key={i}>{t(x)}</Tekst>
            ))}
          </Sectie>

          {p.watMensenErvaren.length ? (
            <Sectie id="ervaren" titel="Wat mensen ervaren">
              <Tekst>Problemen die mensen en organisaties zelf noemen, en waar ze in de berekening zitten. Ze veranderen de verbeterruimte niet.</Tekst>
              <ul className="space-y-3">
                {p.watMensenErvaren.map((e, i) => (
                  <li key={e.id ?? i}>
                    <Kaart>
                      <p className="font-semibold" style={{ color: "var(--foreground)" }}>
                        {e.probleem}
                      </p>
                      <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                        {t(e.inBerekening)}
                      </p>
                    </Kaart>
                  </li>
                ))}
              </ul>
            </Sectie>
          ) : null}

          {publiekeArgumenten ? <ArgumentenBlok dossier={publiekeArgumenten} /> : null}

          <Sectie id="kabinet" titel="Wat het kabinet nu doet">
            {p.watHetKabinetDoet.map((x, i) => (
              <Tekst key={i}>{t(x)}</Tekst>
            ))}
          </Sectie>

          <Sectie id="voorstel" titel={`Het voorstel: ${toevoegen.length} ${toevoegen.length === 1 ? "maatregel" : "maatregelen"} erbij, ${schrappen.length} eraf`}>
            <Tekst>
              De AI vergeleek {s.aantalMaatregelen} maatregelen van het kabinet, alle partijen in de Tweede Kamer, <Term id="planbureau" tekst="planbureaus" />,
              adviesraden en het buitenland, en bekeek {fmt(s.aantalPakketten)} combinaties. Hieronder staat de combinatie die met een voorzichtige schatting het
              beste uitkwam. De overige maatregelen van het huidige beleid blijven staan.
              {schrappen.some((w) => w.afbouwJaren)
                ? " Regelingen waarop mensen langlopende verplichtingen hebben gebaseerd, worden niet in één keer geschrapt maar geleidelijk afgebouwd. Bij de maatregel staat in hoeveel jaar."
                : ""}{" "}
              Klik op een maatregel voor de uitleg, de kosten en het oordeel van de planbureaus.
              <EffectUitleg />
            </Tekst>
            <VoorstelTabs
              tabs={[
                ...(toevoegen.length
                  ? [
                      {
                        id: "toevoegen",
                        label: `Erbij (${toevoegen.length})`,
                        inhoud: (
                          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-start">
                            {toevoegen.map((w) => (
                              <WijzigingKaart key={w.id} w={w} s={s} />
                            ))}
                          </div>
                        ),
                      },
                    ]
                  : []),
                ...(schrappen.length
                  ? [
                      {
                        id: "schrappen",
                        label: `Eraf (${schrappen.length})`,
                        inhoud: (
                          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-start">
                            {schrappen.map((w) => (
                              <WijzigingKaart key={w.id} w={w} s={s} />
                            ))}
                          </div>
                        ),
                      },
                    ]
                  : []),
              ]}
            />
            {s.buitenBeoordeling.length ? (
              <Kaart>
                <p className="font-semibold" style={{ color: "var(--foreground)" }}>
                  Buiten de beoordeling
                </p>
                {s.buitenBeoordeling.map((b) => (
                  <p key={b.id} className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    <strong style={{ color: "var(--foreground)" }}>{p.maatregelen[b.id]?.naam ?? b.naam}.</strong> {p.maatregelen[b.id]?.tekst} Deze maatregel
                    blijft staan zoals hij is. Hij dient vooral een doel dat bij een ander thema hoort{b.thema ? ` (${b.thema})` : ""}, en dat meten we hier niet.
                  </p>
                ))}
              </Kaart>
            ) : null}
          </Sectie>

          <Sectie id="wie" titel="Wie merkt er wat van">
            {perGroep.length ? (
              <div className="overflow-x-auto rounded-xl" style={{ border: "1px solid var(--card-border)" }}>
                <table className="w-full text-sm" style={{ background: "var(--card-bg)" }}>
                  <caption className="sr-only">Effect van het hele voorstel per groep, met het aantal mensen in de groep</caption>
                  <thead>
                    <tr style={{ borderBottom: "1px solid var(--card-border)" }}>
                      <th scope="col" className="p-3 text-left font-semibold" style={{ color: "var(--foreground)" }}>
                        Groep
                      </th>
                      <th scope="col" className="p-3 text-right font-semibold" style={{ color: "var(--foreground)" }}>
                        Aantal mensen
                      </th>
                      <th scope="col" className="p-3 text-left font-semibold" style={{ color: "var(--foreground)" }}>
                        Effect van het voorstel, per saldo
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {perGroep.map((g) => (
                      <tr key={g.groep} style={{ borderTop: "1px solid var(--card-border)" }}>
                        <th scope="row" className="p-3 text-left font-normal" style={{ color: "var(--foreground)" }}>
                          {GROEP[g.groep] ?? g.info?.naam ?? g.groep}
                          {g.info?.kwetsbaar ? <span style={{ color: "var(--subtle)" }}> (kwetsbaar)</span> : null}
                        </th>
                        <td className="p-3 text-right tabular-nums" style={{ color: "var(--muted)" }}>
                          {g.info ? (g.info.aantalPersonen >= 1e6 ? `${fmt(g.info.aantalPersonen / 1e6, 1)} miljoen` : fmt(g.info.aantalPersonen)) : "onbekend"}
                        </td>
                        <td className="p-3">
                          <GroepEffect netto={g.netto} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
            <Tekst>
              Per saldo betekent: alle maatregelen van het voorstel samen, voor de groep als geheel. Groepen met samen {fmt(s.breedte.positief * 100)}% van de
              inwoners gaan erop vooruit, {fmt(s.breedte.negatief * 100)}% achteruit, en voor {fmt(s.breedte.neutraal * 100)}% is het per saldo neutraal. Dat
              betekent niet dat ieder individu niets merkt.
              {extraGroepen.length
                ? ` ${extraGroepen.map((g) => GROEP[g.id] ?? g.naam).join(" en ")} ${extraGroepen.length === 1 ? "valt" : "vallen"} buiten deze indeling, maar ${extraGroepen.length === 1 ? "wordt" : "worden"} wel beschermd door de harde regel.`
                : ""}
              {s.uitgesloten ? (
                <>
                  {" "}
                  {s.uitgesloten} combinaties vielen af omdat ze een <Term id="harde-regel" tekst="harde regel" /> schonden, bijvoorbeeld omdat een kwetsbare groep
                  er sterk op achteruit zou gaan.
                </>
              ) : null}
            </Tekst>
            {p.wieMerktIets.map((x, i) => (
              <Tekst key={i}>{t(x)}</Tekst>
            ))}
          </Sectie>

          <Sectie id="kosten" titel="Wat het kost">
            <Tekst>
              {Math.abs(kph.p50) < 0.5
                ? "Maatschappelijke kosten van het voorstel: vrijwel gelijk aan het huidige beleid, minder dan 1 euro per huishouden per jaar."
                : `Maatschappelijke kosten van het voorstel: ${kostenZin} (marge ${fmt(kph.p10)} tot ${fmt(kph.p90)}; een negatief bedrag is een besparing).`}
            </Tekst>
            {p.kosten.map((x, i) => (
              <Tekst key={i}>{t(x)}</Tekst>
            ))}
          </Sectie>

          <Sectie id="verantwoording" titel="Verantwoording">
            <Tekst>Hoe zeker de uitkomst is, waar we anders uitkomen dan de planbureaus, en hoe dit tot stand kwam.</Tekst>
            <details className="uitklap rounded-xl p-5" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
              <summary className="flex items-center gap-2 font-semibold" style={{ color: "var(--foreground)" }}>
                <span className="pijl" aria-hidden>
                  ›
                </span>
                Hoe zeker is dit
              </summary>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                <li>
                  <strong style={{ color: "var(--foreground)" }}>Gemeten en geschat.</strong>{" "}
                  {gemeten > 0
                    ? `Van de effecten van de maatregelen die veranderen, is ${fmt(gemeten * 100)}% gemeten of zonder eigen aanname uit onderzoek afgeleid. De rest is een onderbouwde schatting van richting en grootte, met een marge.`
                    : "Voor de maatregelen die veranderen, bestaat geen directe meting van het effect. Het zijn onderbouwde schattingen van richting en grootte, deels berekend uit onderzoek met benoemde aannames, met een marge."}
                </li>
                {s.controle ? (
                  <li>
                    <strong style={{ color: "var(--foreground)" }}>{s.controle.voorzichtig > 0 ? "Geen toevalstreffer." : "Mogelijk toeval."}</strong>{" "}
                    {s.controle.voorzichtig > 0
                      ? "Opnieuw doorgerekend met nieuwe trekkingen blijft het voorstel als geheel beter dan het huidige beleid, met kosten en bijeffecten meegeteld."
                      : "Opnieuw doorgerekend met nieuwe trekkingen is het voorstel niet met voldoende zekerheid beter."}
                  </li>
                ) : null}
                <li>
                  <strong style={{ color: "var(--foreground)" }}>
                    {s.robuust ? <Term id="robuust" tekst="Robuust" /> : <Term id="gevoelig" tekst="Gevoelig voor keuzes" />}.
                  </strong>{" "}
                  {s.robuust
                    ? "Met een andere meetlat of zonder een van de cijfers blijft het voorstel beter dan het huidige beleid, en minstens de helft van de wijzigingen blijft gelijk."
                    : "Met een andere meetlat of zonder een van de cijfers verandert de keuze merkbaar. Lees het voorstel als een van de verdedigbare richtingen."}
                </li>
                {p.zekerheid.map((z) => (
                  <li key={z.titel}>
                    <strong style={{ color: "var(--foreground)" }}>{z.titel}.</strong> {t(z.tekst)}
                  </li>
                ))}
              </ul>
            </details>
            {afwijkend.length ? (
              <details className="uitklap rounded-xl p-5" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
                <summary className="flex items-center gap-2 font-semibold" style={{ color: "var(--foreground)" }}>
                  <span className="pijl" aria-hidden>
                    ›
                  </span>
                  Waar we anders uitkomen dan de planbureaus ({afwijkend.length})
                </summary>
                <div className="mt-3 space-y-3">
                  <Tekst>
                    We hebben het voorstel naast de conclusies van planbureaus en adviesraden gelegd. Op {afwijkend.length} {afwijkend.length === 1 ? "punt" : "punten"}{" "}
                    komen we geheel of deels anders uit. Dat verandert de berekening niet, maar je moet het weten.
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
                </div>
              </details>
            ) : null}
            <details className="uitklap rounded-xl p-5" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
              <summary className="flex items-center gap-2 font-semibold" style={{ color: "var(--foreground)" }}>
                <span className="pijl" aria-hidden>
                  ›
                </span>
                Hoe dit tot stand kwam
              </summary>
              <p className="mt-3 leading-relaxed" style={{ color: "var(--muted)" }}>
                {p.totstandkoming} Het rekenmodel koos het voorstel; geen mens of AI vulde een cijfer in. Berekend volgens{" "}
                <Link href="/methodiek" className="text-link">
                  methodiek {s.methodiek}
                </Link>
                .{" "}
                <Link href="/werkwijze" className="text-link">
                  Zo werkt de AI
                </Link>
                .
              </p>
            </details>
          </Sectie>

          <nav aria-label="Andere onderdelen" className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:justify-between" style={{ borderColor: "var(--card-border)" }}>
            {vorige ? (
              <Link href={`/thema/${thema}/${vorige.subthema}`} className="text-link text-sm font-semibold">
                ← {vorige.publiek!.naam}
              </Link>
            ) : (
              <span />
            )}
            <Link href={`/thema/${thema}`} className="text-link text-sm font-semibold">
              Alle onderdelen van {themaNaam}
            </Link>
            {volgende ? (
              <Link href={`/thema/${thema}/${volgende.subthema}`} className="text-link text-sm font-semibold">
                {volgende.publiek!.naam} →
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </div>
      </div>
    </div>
  );
}
