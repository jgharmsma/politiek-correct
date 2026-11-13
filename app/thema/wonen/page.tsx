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
const pct = (n: number) => `${klem(n)}%`;

/** Balk op een schaal van 0 tot 100, met optioneel de marge als lichtere band. */
function Balk({ waarde, kleur, marge, grenzen = false }: { waarde: number; kleur: string; marge?: { van: number; tot: number }; grenzen?: boolean }) {
  return (
    <div className="relative h-2.5 w-full rounded-full" style={{ background: "var(--band-bg)", border: "1px solid var(--card-border)" }} aria-hidden>
      {marge ? (
        <div
          className="absolute inset-y-0 rounded-full opacity-30"
          style={{ left: pct(marge.van), width: pct(klem(marge.tot) - klem(marge.van)), background: kleur }}
        />
      ) : null}
      <div className="absolute inset-y-0 left-0 rounded-full" style={{ width: pct(waarde), background: kleur }} />
      {grenzen
        ? ZONES.slice(1).map((z) => (
            <div key={z.woord} className="absolute -inset-y-1 w-px" style={{ left: pct(z.van), background: "var(--subtle)" }} />
          ))
        : null}
    </div>
  );
}

/** Vaste grenzen van de duiding (methodiek 4.3, v1.13); de schaal loopt door boven 100, de balk stopt daar. */
const ZONES = [
  { van: 0, tot: 10, woord: "klein" },
  { van: 10, tot: 25, woord: "beperkt" },
  { van: 25, tot: 50, woord: "duidelijk" },
  { van: 50, tot: 100, woord: "veel" },
];

/** Schaal voor de ruimte voor beter beleid: zones met de duidingswoorden, een streep op het getal en de marge. */
function RuimteSchaal({ p10, p50, p90 }: { p10: number; p50: number; p90: number }) {
  return (
    <div className="space-y-1.5">
      <div className="relative h-4 w-full overflow-hidden rounded-md" style={{ border: "1px solid var(--card-border)" }} aria-hidden>
        {ZONES.map((z, i) => (
          <div
            key={z.woord}
            className="absolute inset-y-0"
            style={{ left: pct(z.van), width: pct(z.tot - z.van), background: "var(--link)", opacity: 0.1 + i * 0.12 }}
          />
        ))}
        <div className="absolute inset-y-0" style={{ left: pct(p10), width: pct(klem(p90) - klem(p10)), background: "var(--link)", opacity: 0.45 }} />
        <div className="absolute -inset-y-px w-1 -translate-x-1/2 rounded" style={{ left: pct(p50), background: "var(--foreground)" }} />
      </div>
      <div className="relative h-4 text-xs" style={{ color: "var(--subtle)" }}>
        {ZONES.map((z) => (
          <span key={z.woord} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: pct((z.van + z.tot) / 2) }}>
            {z.woord}
          </span>
        ))}
      </div>
    </div>
  );
}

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
  const meetpunten = gepubliceerd.flatMap(standSubdoelen);
  const slecht = meetpunten.filter((d) => d.nu < 20).length;

  return (
    <div className="pagina min-h-full py-12 space-y-14" style={{ background: "var(--background)" }}>
      <header className="grid gap-6 md:grid-cols-5 md:items-center">
        <div className="space-y-4 md:col-span-3">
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
          <Tekst>
            Het getal per onderdeel is de <strong style={{ color: "var(--foreground)" }}>ruimte voor beter beleid</strong>: hoeveel
            beter die combinatie uitpakt dan het huidige beleid. Hoe hoger, hoe meer er te winnen valt.
          </Tekst>
        </div>
        {ruimte ? (
          <Kaart className="md:col-span-2 space-y-2">
            <p className="text-sm font-semibold" style={{ color: "var(--muted)" }}>
              Ruimte voor beter beleid, Wonen
            </p>
            <p className="flex items-baseline gap-2">
              <span className="text-6xl font-bold tabular-nums" style={{ color: "var(--foreground)" }}>
                {fmt(ruimte.p50)}
              </span>
              <span className="text-lg" style={{ color: "var(--muted)" }}>
                punten
              </span>
            </p>
            <p className="text-sm" style={{ color: "var(--muted)" }}>
              gemiddeld over {gepubliceerd.length} onderdelen, marge {fmt(ruimte.p10)} tot {fmt(ruimte.p90)}
            </p>
            <div className="pt-2">
              <RuimteSchaal {...ruimte} />
            </div>
            <p className="text-sm leading-relaxed pt-1" style={{ color: "var(--muted)" }}>
              <strong style={{ color: "var(--foreground)" }}>Geen cijfer van 100.</strong> Hoe hoger, hoe meer het huidige beleid laat
              liggen. Bij 0 vonden we geen beter beleid. Het getal kan boven de 100 uitkomen.
            </p>
          </Kaart>
        ) : (
          <Kaart className="md:col-span-2 space-y-2">
            <p className="font-semibold" style={{ color: "var(--foreground)" }}>
              Nog geen getal voor heel Wonen
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              Niet alle onderdelen zijn volgens dezelfde regels berekend. Zolang dat zo is, middelen we ze niet tot één getal.
            </p>
          </Kaart>
        )}
      </header>

      <Blok titel="De onderdelen in één oogopslag">
        <Kaart className="space-y-5">
          {onderdelen.map((s) => (
            <Link key={s.subthema} href={`/thema/wonen/${s.subthema}`} className="block space-y-1.5 group">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-semibold group-hover:underline" style={{ color: "var(--foreground)" }}>
                  {s.publiek!.naam}
                </span>
                <span className="shrink-0 tabular-nums">
                  <span className="text-xl font-bold" style={{ color: "var(--foreground)" }}>
                    {fmt(s.maat === "som" ? s.achterstand.p50 : s.beleidsscore.p50)}
                  </span>{" "}
                  <span className="text-sm" style={{ color: "var(--muted)" }}>
                    {s.maat === "som" ? "punten" : "oude score"}
                  </span>
                </span>
              </div>
              {s.maat === "som" ? (
                <Balk waarde={s.achterstand.p50} kleur="var(--link)" marge={{ van: s.achterstand.p10, tot: s.achterstand.p90 }} grenzen />
              ) : null}
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                {s.maat === "som" ? DUIDING[s.duiding ?? "geen"] : "oude berekening, wordt herzien"}
                {s.robuust ? "" : ", gevoelig voor keuzes"}
              </p>
            </Link>
          ))}
          <p className="text-xs pt-1" style={{ color: "var(--subtle)" }}>
            Hoe langer de balk, hoe meer het huidige beleid laat liggen. De streepjes zijn de grenzen 10, 25 en 50 tussen klein,
            beperkt, duidelijk en veel; de lichte band is de marge. Het woord hoort bij de voorzichtige kant van de marge, niet bij het
            getal zelf; daarom kan een balk voorbij een streepje lopen en toch het lagere woord krijgen. Klik op een onderdeel voor de
            onderbouwing.
          </p>
        </Kaart>
      </Blok>

      <Blok titel="Hoe het ervoor staat">
        <Tekst>
          Los van het beleid: op <strong style={{ color: "var(--foreground)" }}>{slecht} van de {meetpunten.length}</strong>{" "}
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
                    <span className="font-semibold tabular-nums" style={{ color: "var(--foreground)" }}>
                      {fmt(d.nu)}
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
                      {fmt(s.maat === "som" ? s.achterstand.p50 : s.beleidsscore.p50)}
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
              Dat is iets anders dan perfect beleid. Hoe het in Nederland gaat, staat apart bij &quot;Hoe het ervoor staat&quot;. De AI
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
