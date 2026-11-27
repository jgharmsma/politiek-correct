import Link from "next/link";
import { standSubdoelen, themaRuimte, type SubthemaPublicatie } from "@/lib/data/publicatie";
import { duidingLabel, fmt, LabelVerdeling, plus, RuimteUitleg, StandMeter, StandUitleg, VerbeterMeter, GRENZEN_TEKST } from "@/app/components/scoretaal";
import { concreteWinst } from "./winst";
import { jsonLd, themaSchema } from "@/lib/seo";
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(themaSchema({ thema, naam, intro, onderdelen: subthemas.map((s) => ({ subthema: s.subthema, naam: s.publiek?.naam ?? s.naam })) })),
        }}
      />
      <nav aria-label="Kruimelpad" className="text-sm" style={{ color: "var(--subtle)" }}>
        <Link href="/" className="text-link">
          Home
        </Link>{" "}
        › <span aria-current="page">{naam}</span>
      </nav>

      <header className="grid gap-8 md:grid-cols-3 md:items-start">
        <div className="min-w-0 space-y-4 md:col-span-2">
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
        <Kaart className="min-w-0 space-y-3 overflow-hidden">
          <p className="text-sm font-semibold leading-snug" style={{ color: "var(--muted)" }}>
            Hoeveel beter kan het, per onderdeel
            <RuimteUitleg />
          </p>
          <LabelVerdeling voorzichtig={subthemas.map((s) => s.controle?.voorzichtig)} />
          {ruimte ? (
            <p className="text-xs" style={{ color: "var(--subtle)" }}>
              Gemiddeld {plus(ruimte.p50)} punten (marge {fmt(ruimte.p10)} tot {fmt(ruimte.p90)}); punten hebben geen maximum.
            </p>
          ) : null}
        </Kaart>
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
            het kabinet nu doet. De meter zegt hoeveel beter die combinatie uitpakt, en daaronder staat wat er concreet verandert.
            In punten opgeteld heeft de verbeterruimte geen maximum; het is geen rapportcijfer.
          </p>
          <p>
            De meter bij elk onderdeel heeft vier stappen, van geen aantoonbaar beter beleid tot veel beter beleid. De stap volgt
            vaste grenzen op de <Term id="voorzichtige-schatting" tekst="voorzichtige schatting" /> in punten: {GRENZEN_TEKST}.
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

      <Blok titel="Hoeveel beter kan het, per onderdeel">
        <Kaart className="divide-y" >
          {onderdelen.map((s) => (
            <div key={s.subthema} className="space-y-2 py-4 first:pt-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <h3 className="font-semibold" style={{ color: "var(--foreground)" }}>
                  <Link href={`/thema/${thema}/${s.subthema}`} className="hover:underline">
                    {s.publiek!.naam}
                  </Link>
                </h3>
                <VerbeterMeter voorzichtig={s.controle?.voorzichtig ?? null} grootte="klein" tekstKlasse="sm:w-64" />
              </div>
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                {concreteWinst(s, 1)[0]}.
              </p>
              <p className="text-xs" style={{ color: "var(--subtle)" }}>
                {plus(s.achterstand.p50)} punten · marge {fmt(s.achterstand.p10)} tot {fmt(s.achterstand.p90)} · voorzichtige schatting{" "}
                {fmt(s.controle?.voorzichtig ?? 0)}
                {s.robuust === false ? " · gevoelig voor keuzes" : ""}
              </p>
            </div>
          ))}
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
                <h3 className="text-lg font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
                  {s.publiek!.naam}
                </h3>
                <VerbeterMeter voorzichtig={s.controle?.voorzichtig ?? null} grootte="klein" />
                <div className="flex flex-wrap gap-1.5">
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
