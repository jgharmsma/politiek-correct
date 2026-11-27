import Link from "next/link";
import { standSubdoelen, themaRuimte, type SubthemaPublicatie } from "@/lib/data/publicatie";
import { duidingLabel, fmt, plus, RuimteBalk, RuimteUitleg, StandMeter, StandUitleg, Verbeterruimte, GRENZEN_TEKST } from "@/app/components/scoretaal";
import { Term } from "@/app/components/Term";
import { Blok, Kaart, Label, standWoord, SUBDOEL, Tekst } from "./wonen/onderdelen";

// Eén template voor elke themapagina (methodiek H10, laag 1): kop met conclusie en gemiddelde verbeterruimte, uitleg,
// verbeterruimte per onderdeel, hoe het nu gaat per onderdeel, en een kaart per onderdeel.

export function ThemaPagina({
  thema,
  naam,
  intro,
  subthemas,
  nogNiet = [],
  extraUitleg,
}: {
  thema: string;
  naam: string;
  intro: string;
  subthemas: SubthemaPublicatie[];
  nogNiet?: string[];
  extraUitleg?: string;
}) {
  const ruimte = themaRuimte(subthemas);
  const onderdelen = [...subthemas].sort((a, b) => b.achterstand.p50 - a.achterstand.p50);
  const metBeter = subthemas.filter((s) => duidingLabel(s.controle?.voorzichtig).duiding !== "geen").length;
  const schaalMax = Math.max(100, Math.ceil(Math.max(...subthemas.map((s) => s.achterstand.p90)) / 20) * 20);
  const meetpunten = subthemas.flatMap(standSubdoelen);
  const slecht = meetpunten.filter((d) => d.nu < 20).length;
  const conclusie =
    metBeter === subthemas.length
      ? `Bij alle ${subthemas.length} onderdelen vond de AI beleid dat beter uitpakt dan het huidige.`
      : metBeter === 0
        ? `Bij geen van de ${subthemas.length} onderdelen vond de AI aantoonbaar beter beleid.`
        : `Bij ${metBeter} van de ${subthemas.length} onderdelen vond de AI beleid dat beter uitpakt dan het huidige.`;

  return (
    <div className="pagina min-h-full py-12 space-y-14" style={{ background: "var(--background)" }}>
      <nav aria-label="Kruimelpad" className="text-sm" style={{ color: "var(--subtle)" }}>
        <Link href="/" className="text-link">
          Home
        </Link>{" "}
        › <span aria-current="page">{naam}</span>
      </nav>

      <header className="grid gap-8 md:grid-cols-3 md:items-start">
        <div className="space-y-4 md:col-span-2">
          <p className="text-sm font-semibold" style={{ color: "var(--subtle)" }}>
            Thema
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold" style={{ color: "var(--foreground)" }}>
            {naam}
          </h1>
          <p className="text-xl font-semibold" style={{ color: "var(--foreground)" }}>
            {conclusie}
          </p>
          <Tekst>{intro}</Tekst>
        </div>
        {ruimte ? (
          <Kaart>
            <Verbeterruimte band={ruimte} voorzichtig={undefined} grootte="middel" titel="Gemiddelde verbeterruimte" />
            <p className="mt-2 text-xs" style={{ color: "var(--subtle)" }}>
              Gemiddelde van {subthemas.length} onderdelen. Het label staat per onderdeel hieronder.
            </p>
          </Kaart>
        ) : null}
      </header>

      <details className="uitklap rounded-xl p-5" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
        <summary className="flex items-center gap-2 font-semibold" style={{ color: "var(--foreground)" }}>
          <span className="pijl" aria-hidden>
            ›
          </span>
          Hoe lees je dit?
        </summary>
        <div className="mt-3 space-y-3 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          <p>
            Per onderdeel zocht de AI de beste combinatie van maatregelen die met cijfers te onderbouwen is, en zette die naast wat
            het kabinet nu doet. De <strong style={{ color: "var(--foreground)" }}>verbeterruimte</strong> zegt hoeveel beter die
            combinatie uitpakt, in punten. Hoe hoger, hoe meer het huidige beleid kan verbeteren. Het is geen rapportcijfer: 0 betekent
            dat de AI niets aantoonbaar beters vond, en het getal kan boven de 100 komen.
          </p>
          <p>
            Het woord bij elk onderdeel hoort bij de <Term id="voorzichtige-schatting" tekst="voorzichtige schatting" />: {GRENZEN_TEKST}.
            De <Term id="marge" tekst="marge" /> laat zien hoe zeker het getal is.
          </p>
          <p>
            De <strong style={{ color: "var(--foreground)" }}>stand van Nederland</strong> is een ander getal: per meetpunt van 0 tot
            100, hoger is beter. De AI is geen partij en vergelijkt alleen met het huidige kabinetsbeleid. Er kan beter beleid
            bestaan dan wat de AI vond.
          </p>
          {extraUitleg ? <p>{extraUitleg}</p> : null}
          <p>
            <Link href="/methodiek" className="text-link font-semibold">
              Zo rekenen we
            </Link>{" "}
            ·{" "}
            <Link href="/begrippen" className="text-link font-semibold">
              Alle begrippen
            </Link>
          </p>
        </div>
      </details>

      <Blok titel="Verbeterruimte per onderdeel">
        <Kaart className="space-y-6">
          {onderdelen.map((s) => {
            const label = duidingLabel(s.controle?.voorzichtig);
            return (
              <div key={s.subthema} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-semibold" style={{ color: "var(--foreground)" }}>
                    {s.publiek!.naam}
                  </h3>
                  <span className="shrink-0 tabular-nums">
                    <span className="text-xl font-bold" style={{ color: "var(--foreground)" }}>
                      {plus(s.achterstand.p50)}
                    </span>{" "}
                    <span className="text-sm" style={{ color: "var(--muted)" }}>
                      punten
                    </span>
                  </span>
                </div>
                <RuimteBalk band={s.achterstand} max={schaalMax} />
                <p className="text-sm" style={{ color: "var(--foreground)" }}>
                  <strong>{label.tekst}</strong>
                  <span style={{ color: "var(--muted)" }}>
                    {" "}
                    · voorzichtige schatting {fmt(s.controle?.voorzichtig ?? 0)} · marge {fmt(s.achterstand.p10)} tot {fmt(s.achterstand.p90)}
                    {s.robuust === false ? " · gevoelig voor keuzes" : ""}
                  </span>
                </p>
              </div>
            );
          })}
          <p className="text-xs" style={{ color: "var(--subtle)" }}>
            De balk loopt tot {schaalMax} punten; de lichte band is de marge.
            <RuimteUitleg />
          </p>
        </Kaart>
      </Blok>

      <Blok titel="Hoe het nu gaat">
        <Tekst>
          Elk meetpunt staat op een eigen schaal van 0 tot 100: hoger is beter. Op {slecht} van de {meetpunten.length} meetpunten staat
          Nederland er slecht voor, met minder dan 20 van de 100. K is de verwachte stand met het huidige kabinetsbeleid in 2030-2035,
          V die met het voorstel.
          <StandUitleg />
        </Tekst>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {subthemas.map((s) => (
            <Kaart key={s.subthema} className="space-y-4">
              <h3 className="font-semibold" style={{ color: "var(--foreground)" }}>
                {s.publiek!.naam}
              </h3>
              {standSubdoelen(s).map((d) => (
                <div key={d.id} className="space-y-1">
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span style={{ color: "var(--foreground)" }}>{SUBDOEL[d.id] ?? d.indicator}</span>
                    <span className="shrink-0 tabular-nums" style={{ color: "var(--muted)" }}>
                      <strong style={{ color: "var(--foreground)" }}>{fmt(d.nu)}</strong> van 100
                    </span>
                  </div>
                  <StandMeter
                    naam={SUBDOEL[d.id] ?? d.indicator}
                    nu={d.nu}
                    kabinet={d.huidigBeleid.p50}
                    voorstel={d.aiVoorstel.p50}
                    toelichting={standWoord(d.nu, d.schaalBasis)}
                  />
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
                  <span className="shrink-0 tabular-nums">
                    <span className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
                      {plus(s.achterstand.p50)}
                    </span>{" "}
                    <span className="text-sm" style={{ color: "var(--muted)" }}>
                      punten
                    </span>
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <Label>{duidingLabel(s.controle?.voorzichtig).tekst}</Label>
                  <Label>{s.verschilAantoonbaar ? "aantoonbaar op de meetcijfers" : "niet aantoonbaar op de meetcijfers"}</Label>
                  <Label>{s.robuust ? "robuust" : "gevoelig voor keuzes"}</Label>
                </div>
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--subtle)" }}>
                  Hoe het nu gaat
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {s.publiek!.situatie}
                </p>
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--subtle)" }}>
                  Wat het voorstel doet
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {s.publiek!.kernzin}
                </p>
              </div>
              <div className="mt-auto pt-1">
                <Link href={`/thema/${thema}/${s.subthema}`} className="text-sm font-semibold text-link">
                  Bekijk onderdeel<span className="sr-only">: {s.publiek!.naam}</span> →
                </Link>
              </div>
            </Kaart>
          ))}
        </div>
        {nogNiet.length ? <Tekst>Nog niet gepubliceerd: {nogNiet.join(", ")}. Die tellen nog niet mee in het gemiddelde.</Tekst> : null}
      </Blok>
    </div>
  );
}
