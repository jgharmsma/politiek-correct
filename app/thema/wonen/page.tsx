import type { Metadata } from "next";
import Link from "next/link";
import { getWonenAlle, getWonenSubthemas, themaScore } from "@/lib/data/publicatie";
import { Blok, fmt, Kaart, Label, Tekst } from "./onderdelen";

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
  const score = themaScore(gepubliceerd);
  const voorlopig = gepubliceerd.some((s) => s.bewijs.label === "zwak");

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
          doet en welke combinatie van maatregelen volgens de cijfers het meeste oplevert. De beleidsscore zegt hoe dicht het
          huidige beleid bij die combinatie zit. Het zegt niet hoe goed het in Nederland gaat: dat staat er steeds apart bij.
        </Tekst>
      </header>

      {score ? (
        <section className="grid gap-4 md:grid-cols-3">
          <Kaart className="md:col-span-1">
            <p className="text-sm font-semibold" style={{ color: "var(--muted)" }}>
              {voorlopig ? "Voorlopige beleidsscore Wonen" : "Beleidsscore Wonen"}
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
            {voorlopig ? (
              <Tekst>
                De score is <strong style={{ color: "var(--foreground)" }}>voorlopig</strong>: bij elk onderdeel is een groot deel van
                de effecten een onderbouwde inschatting, geen meting. Per onderdeel staat wat geschat is.
              </Tekst>
            ) : null}
          </div>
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
                <span className="text-3xl font-bold" style={{ color: "var(--foreground)" }}>
                  {fmt(s.beleidsscore.p50)}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <Label>bewijs {s.bewijs.label}</Label>
                <Label>{s.verschilAantoonbaar ? "verschil aantoonbaar" : "verschil niet aantoonbaar"}</Label>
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
        <Tekst>
          Grond en ruimte is geen apart onderdeel: het tekort en de bouwtijd die daarbij horen, zijn dezelfde cijfers als bij
          woningbouw. Grondbeleid zit daar als maatregel in.
        </Tekst>
      </Blok>

      <Blok titel="Hoe lees je dit">
        <Tekst>
          100 betekent: we vonden geen combinatie van maatregelen die met voldoende zekerheid beter is dan het huidige beleid. Dat
          is iets anders dan perfect beleid. Een lage score betekent dat er volgens de cijfers een betere combinatie bestaat. De
          AI is geen partij en vergelijkt alleen met het huidige kabinetsbeleid.{" "}
          <Link href="/methodiek" className="text-link">
            Zo rekenen we
          </Link>
          .
        </Tekst>
      </Blok>
    </div>
  );
}
