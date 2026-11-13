import type { Metadata } from "next";
import Link from "next/link";
import { getWonenAlle, getWonenSubthemas, standSubdoelen, themaRuimte } from "@/lib/data/publicatie";
import { Blok, DUIDING, fmt, Kaart, Label, LeesRuimte, standWoord, SUBDOEL, Tekst } from "./onderdelen";

// Themapagina Wonen (methodiek H10, laag 1). Ruimte voor beter beleid per thema = gemiddelde van de subthema's (4.3, v1.13).

const BESCHRIJVING = "Hoe dicht zit het huidige woonbeleid bij het best verdedigbare beleid? Vijf onderdelen, door AI onderzocht en doorgerekend.";

export const metadata: Metadata = {
  title: "Wonen",
  description: BESCHRIJVING,
  alternates: { canonical: "/thema/wonen" },
  openGraph: { title: "Wonen | PolitiekCorrect.com", description: BESCHRIJVING, url: "/thema/wonen" },
};

/** Kleur van een stand op de meetlat (0-100): rood bij de zwakste, groen bij de beste. */
const standKleur = (n: number) =>
  n < 20 ? "var(--score-kritiek)" : n < 40 ? "var(--score-matig)" : n < 80 ? "var(--score-redelijk)" : "var(--score-goed)";

const klem = (n: number) => Math.min(100, Math.max(0, n));

/** Verbeterruimte met plusteken, zodat hij niet als cijfer van 100 leest. */
const plus = (n: number) => (Math.round(n) > 0 ? `+${fmt(n)}` : fmt(n));

/** Balk van 0 tot max (standaard 100), met optioneel de marge als lichtere band. */
function Balk({ waarde, kleur, marge, max = 100 }: { waarde: number; kleur: string; marge?: { van: number; tot: number }; max?: number }) {
  const pct = (n: number) => `${klem((n / max) * 100)}%`;
  return (
    <div className="relative h-2.5 w-full rounded-full" style={{ background: "var(--band-bg)", border: "1px solid var(--card-border)" }} aria-hidden>
      {marge ? (
        <div
          className="absolute inset-y-0 rounded-full opacity-30"
          style={{ left: pct(marge.van), width: `${klem((marge.tot / max) * 100) - klem((marge.van / max) * 100)}%`, background: kleur }}
        />
      ) : null}
      <div className="absolute inset-y-0 left-0 rounded-full" style={{ width: pct(waarde), background: kleur }} />
    </div>
  );
}

/** Volgorde van de duiding (methodiek 4.3, v1.13), van meeste naar minste ruimte voor beter beleid. */
const DUIDING_VOLGORDE = ["veel", "duidelijk", "beperkt", "klein", "geen"];

function Kopje({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--subtle)" }}>
      {children}
    </p>
  );
}

export default function WonenPagina() {
  const gepubliceerd = getWonenSubthemas();
  const nogNiet = getWonenAlle().filter((s) => !s.publiek);
  // v1.13: een themagetal alleen als alle onderdelen met dezelfde maat zijn berekend.
  const ruimte = themaRuimte(gepubliceerd);
  const onderdelen = [...gepubliceerd].sort((a, b) => b.achterstand.p50 - a.achterstand.p50);
  const groepen = DUIDING_VOLGORDE.map((d) => [d, gepubliceerd.filter((s) => s.maat === "som" && (s.duiding ?? "geen") === d)] as const).filter(
    ([, lijst]) => lijst.length
  );
  const metBeter = gepubliceerd.filter((s) => s.maat === "som" && (s.duiding ?? "geen") !== "geen").length;
  const meetpunten = gepubliceerd.flatMap(standSubdoelen);
  // De balken voor verbeterruimte lopen tot boven de grootste marge: de punten tellen op en hebben geen maximum van 100.
  const schaalMax = Math.max(100, Math.ceil(Math.max(...gepubliceerd.map((s) => s.achterstand.p90)) / 20) * 20);
  const slecht = meetpunten.filter((d) => d.nu < 20).length;

  return (
    <div className="pagina min-h-full py-12 space-y-14" style={{ background: "var(--background)" }}>
      <header className="space-y-4">
        <p className="text-sm font-semibold" style={{ color: "var(--subtle)" }}>
          Thema
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold" style={{ color: "var(--foreground)" }}>
          Wonen
        </h1>
        <Tekst>
          Huur, nieuwbouw, kopen, verduurzamen en dakloosheid. Per onderdeel zocht de AI uit hoe het nu gaat, wat het kabinet doet
          en welke combinatie van maatregelen volgens de cijfers het meeste oplevert.
        </Tekst>
      </header>

      <Kaart className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <p className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
            Kan het woonbeleid beter?
          </p>
          <p className="text-xl font-semibold" style={{ color: "var(--foreground)" }}>
            {metBeter === gepubliceerd.length
              ? `Ja, bij alle ${gepubliceerd.length} onderdelen.`
              : `Bij ${metBeter} van de ${gepubliceerd.length} onderdelen.`}
          </p>
          <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <strong style={{ color: "var(--foreground)" }}>Waarmee we vergelijken.</strong> De AI zocht per onderdeel de beste
            combinatie van maatregelen die met cijfers te onderbouwen is, en zette die naast wat het kabinet nu doet. Hoe groter het
            verschil, hoe meer het huidige beleid laat liggen. Er kan nog beter beleid bestaan dan wat de AI vond; dan is het echte
            verschil groter.
          </p>
        </div>
        <div className="space-y-3">
          {groepen.map(([duiding, lijst]) => (
            <div key={duiding} className="space-y-0.5">
              <p className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                {DUIDING[duiding].charAt(0).toUpperCase() + DUIDING[duiding].slice(1)}
              </p>
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                {lijst.map((s) => s.publiek!.naam).join(", ")}
              </p>
            </div>
          ))}
          {ruimte ? (
            <p className="text-sm leading-relaxed pt-2" style={{ color: "var(--muted)", borderTop: "1px solid var(--card-border)" }}>
              <span className="block pt-3">
                Gemiddelde verbeterruimte: <strong style={{ color: "var(--foreground)" }}>{plus(ruimte.p50)} punten</strong> (marge{" "}
                {fmt(ruimte.p10)} tot {fmt(ruimte.p90)}). Dit is geen rapportcijfer: bij 0 vond de AI niets beters, en hoe hoger het
                getal, hoe meer er te winnen valt.
              </span>
            </p>
          ) : null}
        </div>
      </Kaart>

      <Blok titel="Hoeveel beter kan het, per onderdeel">
        <Tekst>
          <strong style={{ color: "var(--foreground)" }}>Verbeterruimte</strong>: hoeveel beter het beste beleid dat de AI vond uitpakt
          dan het huidige beleid. Hoger betekent meer te verbeteren. Het is geen cijfer van 100: de punten van doelen, kosten en
          bijeffecten tellen op en kunnen boven de 100 uitkomen.
        </Tekst>
        <Kaart className="space-y-5">
          {onderdelen.map((s) => (
            <Link key={s.subthema} href={`/thema/wonen/${s.subthema}`} className="block space-y-1.5 group">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-semibold group-hover:underline" style={{ color: "var(--foreground)" }}>
                  {s.publiek!.naam}
                </span>
                <span className="shrink-0 tabular-nums">
                  <span className="text-xl font-bold" style={{ color: "var(--foreground)" }}>
                    {s.maat === "som" ? plus(s.achterstand.p50) : fmt(s.beleidsscore.p50)}
                  </span>{" "}
                  <span className="text-sm" style={{ color: "var(--muted)" }}>
                    {s.maat === "som" ? "punten" : "oude score"}
                  </span>
                </span>
              </div>
              {s.maat === "som" ? (
                <Balk waarde={s.achterstand.p50} kleur="var(--link)" marge={{ van: s.achterstand.p10, tot: s.achterstand.p90 }} max={schaalMax} />
              ) : null}
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                {s.maat === "som" ? DUIDING[s.duiding ?? "geen"] : "oude berekening, wordt herzien"}
                {s.robuust ? "" : ", gevoelig voor keuzes"}
              </p>
              {s.maat === "som" && s.uitsplitsing ? (
                <p className="text-xs" style={{ color: "var(--subtle)" }}>
                  Uit doelen {fmt(s.uitsplitsing.meetcijfers)}, lagere kosten {fmt(s.uitsplitsing.kosten)} en bijeffecten{" "}
                  {fmt(s.uitsplitsing.bijeffecten)} punten (afgerond)
                </p>
              ) : null}
            </Link>
          ))}
          <p className="text-xs pt-1" style={{ color: "var(--subtle)" }}>
            De balk loopt tot {schaalMax} punten; de lichte band is de marge. Het woord eronder is voorzichtig gekozen: het hoort bij
            de onderkant van de marge. Klik op een onderdeel voor de onderbouwing.
          </p>
        </Kaart>
      </Blok>

      <Blok titel="Hoe het nu gaat">
        <Tekst>
          Een ander getal: elk meetpunt staat op een schaal van <strong style={{ color: "var(--foreground)" }}>0 tot 100, hoger is
          beter</strong>. Op <strong style={{ color: "var(--foreground)" }}>{slecht} van de {meetpunten.length}</strong>{" "}
          meetpunten staat Nederland er slecht voor, met minder dan 20 van de 100. Dat is bij de zwakste landen van Europa, ver van
          het doel of bij de slechtste jaren.
        </Tekst>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {gepubliceerd.map((s) => (
            <Kaart key={s.subthema} className="space-y-3">
              <Kopje>{s.publiek!.naam}</Kopje>
              {standSubdoelen(s).map((d) => (
                <div key={d.id} className="space-y-1">
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span style={{ color: "var(--foreground)" }} className="font-semibold">
                      {SUBDOEL[d.id] ?? d.id}
                    </span>
                    <span className="shrink-0 tabular-nums" style={{ color: "var(--muted)" }}>
                      <strong style={{ color: "var(--foreground)" }}>{fmt(d.nu)}</strong> van 100
                    </span>
                  </div>
                  <Balk waarde={d.nu} kleur={standKleur(d.nu)} />
                  <p className="text-xs" style={{ color: "var(--muted)" }}>
                    {standWoord(d.nu, d.schaalBasis)}
                  </p>
                </div>
              ))}
            </Kaart>
          ))}
        </div>
      </Blok>

      <Blok titel="Per onderdeel">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {onderdelen.map((s) => (
            <Kaart key={s.subthema} className="flex h-full flex-col gap-4">
              <div className="space-y-2">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-lg font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
                    {s.publiek!.naam}
                  </h3>
                  <span className="shrink-0 text-right tabular-nums">
                    <span className="text-3xl font-bold" style={{ color: "var(--foreground)" }}>
                      {s.maat === "som" ? plus(s.achterstand.p50) : fmt(s.beleidsscore.p50)}
                    </span>{" "}
                    <span className="text-sm" style={{ color: "var(--muted)" }}>
                      {s.maat === "som" ? "punten" : "oude score"}
                    </span>
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {s.maat === "som" ? <Label>{DUIDING[s.duiding ?? "geen"]}</Label> : <Label>oude berekening, wordt herzien</Label>}
                  <Label>{s.verschilAantoonbaar ? "op de meetcijfers aantoonbaar" : "op de meetcijfers niet aantoonbaar"}</Label>
                  <Label>{s.robuust ? "robuust" : "gevoelig voor keuzes"}</Label>
                </div>
              </div>
              <div className="space-y-1">
                <Kopje>Hoe het nu gaat</Kopje>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {s.publiek!.situatie}
                </p>
              </div>
              <div className="space-y-1">
                <Kopje>Wat het voorstel doet</Kopje>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {s.publiek!.kernzin}
                </p>
              </div>
              <div className="mt-auto pt-1">
                <Link href={`/thema/wonen/${s.subthema}`} className="text-sm font-semibold text-link">
                  Lees de onderbouwing →
                </Link>
              </div>
            </Kaart>
          ))}
        </div>
        {nogNiet.length ? (
          <Tekst>Nog niet gepubliceerd: {nogNiet.map((s) => s.naam).join(", ")}. Die tellen nog niet mee in het getal.</Tekst>
        ) : null}
      </Blok>

      <Blok titel="Hoe lees je dit">
        <div className="grid gap-4 md:grid-cols-2 md:items-start">
          <LeesRuimte thema />
          <Kaart className="space-y-2">
            <p className="font-semibold" style={{ color: "var(--foreground)" }}>
              Wat de getallen niet zeggen
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              0 betekent dat we geen combinatie van maatregelen vonden die met voldoende zekerheid beter is dan het huidige beleid.
              Dat is iets anders dan perfect beleid. Hoe het in Nederland gaat, staat apart bij &quot;Hoe het nu gaat&quot;. De AI
              is geen partij en vergelijkt alleen met het huidige kabinetsbeleid.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              Grond en ruimte is geen apart onderdeel: het tekort en de bouwtijd die daarbij horen, zijn dezelfde cijfers als bij
              woningbouw. Grondbeleid zit daar als maatregel in.
            </p>
            <p className="text-sm">
              <Link href="/methodiek" className="text-link font-semibold">
                Zo rekenen we →
              </Link>
            </p>
          </Kaart>
        </div>
      </Blok>
    </div>
  );
}
