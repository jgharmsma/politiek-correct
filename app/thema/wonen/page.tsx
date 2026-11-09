import type { Metadata } from "next";
import Link from "next/link";
import { getWonenAlle, getWonenSubthemas, standSubdoelen, themaRuimte, themaScore } from "@/lib/data/publicatie";
import { Blok, DUIDING, fmt, Kaart, Label, LeesRuimte, LeesUitleg, standWoord, SUBDOEL, Tekst, wordtHerzien } from "./onderdelen";

// Themapagina Wonen (methodiek H10, laag 1). Themascore = gemiddelde van de gepubliceerde subthema's (4.3).

const BESCHRIJVING = "Hoe dicht zit het huidige woonbeleid bij het best verdedigbare beleid? Vijf onderdelen, door AI onderzocht en doorgerekend.";

export const metadata: Metadata = {
  title: "Wonen",
  description: BESCHRIJVING,
  alternates: { canonical: "/thema/wonen" },
  openGraph: { title: "Wonen | PolitiekCorrect.com", description: BESCHRIJVING, url: "/thema/wonen" },
};

export default function WonenPagina() {
  const gepubliceerd = getWonenSubthemas();
  const nogNiet = getWonenAlle().filter((s) => !s.publiek);
  // v1.13: een themagetal alleen als alle onderdelen met dezelfde maat zijn berekend.
  const metSom = gepubliceerd.filter((s) => s.maat === "som").length;
  const ruimte = themaRuimte(gepubliceerd);
  const score = metSom === 0 ? themaScore(gepubliceerd) : null;
  const gemengd = metSom > 0 && !ruimte;
  const meetpunten = gepubliceerd.flatMap(standSubdoelen);
  const slecht = meetpunten.filter((d) => d.nu < 20).length;

  return (
    <div className="pagina min-h-full py-12 space-y-12" style={{ background: "var(--background)" }}>
      <header className="space-y-4">
        <p className="text-sm font-semibold" style={{ color: "var(--subtle)" }}>
          Thema
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold" style={{ color: "var(--foreground)" }}>
          Wonen
        </h1>
        <Tekst>
          Huur, nieuwbouw, kopen, verduurzamen en dakloosheid. Per onderdeel zocht de AI uit hoe het nu gaat, wat het kabinet
          doet en welke combinatie van maatregelen volgens de cijfers het meeste oplevert. Per onderdeel tonen we hoeveel ruimte er
          is voor beter beleid: hoeveel beter die combinatie uitpakt dan het huidige beleid. Onderdelen die nog volgens de oude
          regels zijn berekend, tonen tijdelijk een beleidsscore van 0 tot 100. Geen van beide getallen zegt hoe goed het in
          Nederland gaat: dat staat hieronder eerst.
        </Tekst>
      </header>

      <Blok titel="Hoe het ervoor staat">
        <Tekst>
          Op {slecht} van de {meetpunten.length} meetpunten staat Nederland er slecht voor, met minder dan 20 van de 100: bij de
          zwakste landen van Europa, ver van het doel of bij de slechtste jaren. Per onderdeel staat welke meetlat we gebruiken.
        </Tekst>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
          {meetpunten.map((d) => (
            <p key={d.id} className="flex items-baseline justify-between gap-3 text-sm" style={{ color: "var(--muted)" }}>
              <span>
                <strong style={{ color: "var(--foreground)" }}>{SUBDOEL[d.id] ?? d.id}</strong>: {standWoord(d.nu, d.schaalBasis)}
              </span>
              <span className="font-semibold tabular-nums" style={{ color: "var(--foreground)" }}>
                {fmt(d.nu)}
              </span>
            </p>
          ))}
        </div>
      </Blok>

      {score ? (
        <section className="grid gap-4 md:grid-cols-3 md:items-start">
          <Kaart className="md:col-span-1">
            <p className="text-sm font-semibold" style={{ color: "var(--muted)" }}>
              Beleidsscore Wonen (oude berekening)
            </p>
            <p className="text-6xl font-bold" style={{ color: "var(--foreground)" }}>
              {fmt(score.p50)}
            </p>
            <p className="text-sm" style={{ color: "var(--muted)" }}>
              marge {fmt(score.p10)} tot {fmt(score.p90)}
            </p>
          </Kaart>
          <div className="space-y-3 md:col-span-2">
            <Tekst>
              Het gemiddelde van {gepubliceerd.length} onderdelen, die even zwaar tellen. Het huidige beleid laat gemiddeld ongeveer{" "}
              {fmt(100 - score.p50)} punten liggen ten opzichte van het beste pakket dat de AI per onderdeel vond. De marge is het
              gemiddelde van de marges per onderdeel.
            </Tekst>
            <LeesUitleg herzien={gepubliceerd.some((s) => wordtHerzien(s.methodiek))} />
          </div>
        </section>
      ) : null}

      {ruimte ? (
        <section className="grid gap-4 md:grid-cols-3 md:items-start">
          <Kaart className="md:col-span-1">
            <p className="text-sm font-semibold" style={{ color: "var(--muted)" }}>
              Ruimte voor beter beleid, Wonen
            </p>
            <p className="flex items-baseline gap-2">
              <span className="text-6xl font-bold" style={{ color: "var(--foreground)" }}>
                {fmt(ruimte.p50)}
              </span>
              <span className="text-lg" style={{ color: "var(--muted)" }}>
                punten
              </span>
            </p>
            <p className="text-sm" style={{ color: "var(--muted)" }}>
              gemiddeld over {gepubliceerd.length} onderdelen · marge {fmt(ruimte.p10)} tot {fmt(ruimte.p90)}
            </p>
          </Kaart>
          <div className="md:col-span-2">
            <LeesRuimte thema />
          </div>
        </section>
      ) : null}

      {gemengd ? (
        <section className="grid gap-4 md:grid-cols-2 md:items-start">
          <Kaart>
            <p className="font-semibold" style={{ color: "var(--foreground)" }}>
              Nog geen getal voor heel Wonen
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              We hebben de manier van schatten en van uitdrukken herzien. {metSom} van de {gepubliceerd.length} onderdelen zijn
              volgens de nieuwe regels berekend; de andere worden opnieuw onderzocht en stellen het huidige beleid waarschijnlijk te
              gunstig voor. Zolang de onderdelen verschillend zijn berekend, middelen we ze niet tot één getal.
            </p>
          </Kaart>
          <LeesRuimte thema />
        </section>
      ) : null}

      <Blok titel="De onderdelen">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {gepubliceerd.map((s) => (
            <Kaart key={s.subthema} className="flex h-full flex-col gap-3">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
                  {s.publiek!.naam}
                </h3>
                {s.maat === "som" ? (
                  <span className="text-right">
                    <span className="text-3xl font-bold" style={{ color: "var(--foreground)" }}>
                      {fmt(s.achterstand.p50)}
                    </span>{" "}
                    <span className="text-sm" style={{ color: "var(--muted)" }}>
                      punten
                    </span>
                  </span>
                ) : (
                  <span className="text-right">
                    <span className="block text-2xl font-bold" style={{ color: "var(--subtle)" }}>
                      {fmt(s.beleidsscore.p50)}
                    </span>
                    <span className="block text-xs" style={{ color: "var(--subtle)" }}>
                      oude beleidsscore, van 100
                    </span>
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {s.maat === "som" ? <Label>{DUIDING[s.duiding ?? "geen"]}</Label> : <Label>oude berekening, wordt herzien</Label>}
                <Label>{s.verschilAantoonbaar ? "op de meetcijfers aantoonbaar" : "op de meetcijfers niet aantoonbaar"}</Label>
                <Label>{s.robuust ? "robuust" : "gevoelig voor keuzes"}</Label>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                <strong style={{ color: "var(--foreground)" }}>Hoe het nu gaat:</strong> {s.publiek!.situatie}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {s.publiek!.kernzin}
              </p>
              <div className="mt-auto pt-2">
                <Link href={`/thema/wonen/${s.subthema}`} className="text-sm font-semibold text-link">
                  Lees de onderbouwing →
                </Link>
              </div>
            </Kaart>
          ))}
        </div>
        {nogNiet.length ? (
          <Tekst>Nog niet gepubliceerd: {nogNiet.map((s) => s.naam).join(", ")}. Die tellen nog niet mee in de score.</Tekst>
        ) : null}
        <div className="pt-2" />
        <Tekst>
          Grond en ruimte is geen apart onderdeel: het tekort en de bouwtijd die daarbij horen, zijn dezelfde cijfers als bij
          woningbouw. Grondbeleid zit daar als maatregel in.
        </Tekst>
      </Blok>

      <Blok titel="Hoe lees je dit">
        <Tekst>
          Bij de ruimte voor beter beleid betekent 0 dat we geen combinatie van maatregelen vonden die met voldoende zekerheid
          beter is dan het huidige beleid; hoe hoger het getal, hoe meer beter beleid er volgens de cijfers bestaat. Bij de oude
          beleidsscore van 0 tot 100 is het omgekeerd: 100 betekent geen beter beleid gevonden. Geen van beide betekent perfect
          beleid. De AI is geen partij en vergelijkt alleen met het huidige kabinetsbeleid.{" "}
          <Link href="/methodiek" className="text-link">
            Zo rekenen we
          </Link>
          .
        </Tekst>
      </Blok>
    </div>
  );
}
