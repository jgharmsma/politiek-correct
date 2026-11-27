import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getThema } from "@/lib/data";
import { getSubthemas, themaNaam } from "@/lib/data/publicatie";
import { ThemaPagina as ThemaTemplate } from "../ThemaPagina";
import { THEMA_TITEL } from "@/lib/seo";
import { Thema, Subthema, BELANGENGROEPEN } from "@/lib/data/types";
import Accordion from "./Accordion";
import AiAdviesContent from "./AiAdviesContent";

const THEMA_INTRO: Record<string, string> = {
  bestaanszekerheid:
    "Inkomen op het minimum, toeslagen, schulden, arbeidsongeschiktheid en de AOW. Per onderdeel zocht de AI uit hoe het nu gaat, wat het kabinet doet en welke combinatie van maatregelen het meeste oplevert.",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const thema = getThema(slug);
  if (!thema && getSubthemas(slug).length) {
    const naam = themaNaam(slug) ?? slug;
    const beschrijving = (THEMA_INTRO[slug] ?? `Wat de AI vond voor ${naam}: per onderdeel hoeveel beter het kan.`).split(". ")[0] + ".";
    return {
      title: THEMA_TITEL[slug] ?? naam,
      description: beschrijving,
      alternates: { canonical: `/thema/${slug}` },
      openGraph: { title: THEMA_TITEL[slug] ?? naam, description: beschrijving, url: `/thema/${slug}` },
    };
  }
  if (!thema) {
    return { title: "Thema niet gevonden" };
  }
  const description =
    thema.tagline?.slice(0, 155) ||
    `Beleidsanalyse over ${thema.naam} op PolitiekCorrect.com (proefversie).`;
  const path = `/thema/${thema.slug}`;
  return {
    title: thema.naam,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${thema.naam} | PolitiekCorrect.com`,
      description,
      url: path,
      images: [{ url: "/og-image.png", width: 880, height: 229, alt: "Politiek Correct - AI Beleidsanalyse" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${thema.naam} | PolitiekCorrect.com`,
      description,
      images: ["/og-image.png"],
    },
  };
}

function ThemaHeader({ thema }: { thema: Thema }) {
  return (
    <header>
      <div className="flex flex-wrap items-center gap-3 mb-3">
        <h1
          className="text-3xl sm:text-4xl font-bold tracking-tight"
          style={{ color: "var(--foreground)" }}
        >
          {thema.naam}
        </h1>
      </div>

      <div
        className="mb-4 rounded-lg px-4 py-3 text-sm leading-relaxed max-w-3xl"
        style={{ background: "var(--notice-bg)", color: "var(--notice-text)", border: "1px solid var(--notice-border)" }}
      >
        <strong>Proefversie v0.1 (maart 2026).</strong> Deze analyse is met de hand opgesteld, is niet getoetst en
        volgt niet de huidige methodiek. De scores en het advies zijn daarom niet betrouwbaar. Wonen wordt opnieuw
        onderzocht volgens methodiek v1.1; deze pagina wordt dan vervangen.
      </div>

      <p className="text-lg leading-relaxed max-w-3xl" style={{ color: "var(--muted)" }}>
        {thema.tagline}
      </p>
    </header>
  );
}

function AiAdviesBlok({ advies }: { advies: string }) {
  return (
    <section
      className="rounded-xl p-5 sm:p-6"
      style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
    >
      <div className="flex items-center gap-2 mb-3">
        <span
          className="text-sm font-semibold uppercase tracking-widest"
          style={{ color: "var(--subtle)" }}
        >
          AI-advies
        </span>
        <div className="h-px flex-1" style={{ background: "var(--card-border)" }} />
      </div>
      <AiAdviesContent advies={advies} />
    </section>
  );
}

function subthemaToAccordionProps(subthema: Subthema) {
  const m = subthema.geanalyseerdeMaatregel;
  return {
    nummer: subthema.nummer,
    titel: subthema.naam,
    maatregel: m.geanalyseerdVariant,
    kwetsbaarheidsvlag: m.kwetsbaarheidsvlag,
    klimaat: m.klimaatScore,
    uitvoerbaarheid: m.uitvoerbaarheid,
    tijdshorizon: m.tijdshorizon,
    regels: m.groepsScores.map((gs) => ({
      groep: gs.groepLabel ?? BELANGENGROEPEN[gs.groepId] ?? gs.groepId,
      score: gs.score,
      toelichting: gs.toelichting,
    })),
  };
}

function VolledigeOnderbouwingBlok({ thema }: { thema: Thema }) {
  if (thema.slug !== "woningbeleid") {
    return (
      <section
        className="rounded-xl p-5 sm:p-6"
        style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
      >
        <p
          className="text-sm font-semibold uppercase tracking-widest mb-2"
          style={{ color: "var(--subtle)" }}
        >
          Laag 3: volledige onderbouwing
        </p>
        <p className="text-base" style={{ color: "var(--muted)" }}>
          Dit onderdeel wordt per thema gefaseerd toegevoegd.
        </p>
      </section>
    );
  }

  const kennislacunes = Array.from(
    new Set(
      thema.subthemas.flatMap((subthema) =>
        (subthema.geanalyseerdeMaatregel.kennislacunes ?? []).map(
          (groepId) => BELANGENGROEPEN[groepId as keyof typeof BELANGENGROEPEN] ?? groepId
        )
      )
    )
  );

  const bronnen = [
    {
      label: "ABF Research - Primos Prognose 2024 (woningtekort, bouwbehoefte en regionale druk)",
      href: "https://www.abfresearch.nl/producten/primos-prognose/",
    },
    {
      label: "CBS StatLine - woningvoorraad, nieuwbouw, bevolkingsontwikkeling en dakloosheidstrends",
      href: "https://opendata.cbs.nl/statline/",
    },
    {
      label: "Rijksoverheid / BZK - Programma Woningbouw en voortgangsrapportages Volkshuisvesting",
      href: "https://www.volkshuisvestingnederland.nl/documenten/2022/03/11/programma-woningbouw",
    },
    {
      label: "Nationale Prestatieafspraken met woningcorporaties (Rijk, Aedes, VNG, Woonbond)",
      href: "https://www.rijksoverheid.nl/documenten/rapporten/2024/12/02/nationale-prestatieafspraken-2025-2035",
    },
    {
      label: "CPB-analyses van koopkracht- en woonlasteneffecten voor verschillende inkomensgroepen",
      href: "https://www.cpb.nl/koopkracht-faq",
    },
  ];

  return (
    <section
      className="rounded-xl p-5 sm:p-6 space-y-5"
      style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
    >
      <p
        className="text-sm font-semibold uppercase tracking-widest"
        style={{ color: "var(--subtle)" }}
      >
        Laag 3: volledige onderbouwing (basis)
      </p>

      <div className="space-y-2">
        <h3 className="text-lg font-semibold" style={{ color: "var(--foreground)" }}>
          Methodische basis
        </h3>
        <p className="text-base leading-relaxed" style={{ color: "var(--muted)" }}>
          Deze voorbeeldversie gebruikt uitsluitend publieke bronreeksen en geen synthetische data.
          De score per maatregel komt voort uit de impact per belangengroep, plus klimaatcheck,
          uitvoerbaarheid en tijdshorizon. Waar data tekortschiet, wordt dat expliciet als
          kennislacune gemarkeerd in plaats van ingevuld met aannames.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-semibold" style={{ color: "var(--foreground)" }}>
          Bronnen gebruikt in deze basisversie
        </h3>
        <ul className="space-y-2">
          {bronnen.map((bron) => (
            <li
              key={bron.href}
              className="text-base leading-relaxed flex flex-wrap items-center gap-2"
              style={{ color: "var(--muted)" }}
            >
              <span>- {bron.label}</span>
              <a
                href={bron.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-md px-2 py-1 text-sm font-semibold transition-colors"
                style={{
                  color: "var(--foreground)",
                  border: "1px solid var(--card-border)",
                  background: "var(--background)",
                }}
              >
                Lees meer
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-semibold" style={{ color: "var(--foreground)" }}>
          Huidige kennislacunes
        </h3>
        {kennislacunes.length > 0 ? (
          <ul className="space-y-2">
            {kennislacunes.map((groep) => (
              <li key={groep} className="text-base leading-relaxed" style={{ color: "var(--muted)" }}>
                - Onvoldoende robuuste data voor: {groep}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-base leading-relaxed" style={{ color: "var(--muted)" }}>
            Geen expliciete kennislacunes gemarkeerd in de huidige analyse.
          </p>
        )}
      </div>

      <p className="text-sm leading-relaxed" style={{ color: "var(--subtle)" }}>
        Deze laag is nog een beperkte analyse, omdat het platform momenteel in beta is. De
        onderbouwing wordt stapsgewijs verder uitgebreid met meer detail en transparantie.
      </p>
    </section>
  );
}

export default async function ThemaPagina({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const thema = getThema(slug);

  // v1.17: thema's die met de nieuwe werkwijze zijn onderzocht, krijgen een eigen overzicht.
  if (!thema && getSubthemas(slug).length) {
    return <ThemaTemplate thema={slug} naam={themaNaam(slug) ?? slug} intro={THEMA_INTRO[slug] ?? ""} subthemas={getSubthemas(slug)} />;
  }

  if (!thema) {
    notFound();
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="pagina leestekst py-8 space-y-8">
        <ThemaHeader thema={thema} />
        {getSubthemas(slug).length ? (
          <section className="space-y-3 rounded-xl p-5" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
            <h2 className="text-lg font-semibold" style={{ color: "var(--foreground)" }}>
              Onderzocht met de nieuwe werkwijze
            </h2>
            <p className="text-base leading-relaxed" style={{ color: "var(--muted)" }}>
              Deze onderdelen zijn opnieuw onderzocht en doorgerekend, zoals bij Wonen. De rest van deze pagina is een eerdere,
              beperktere analyse.
            </p>
            <ul className="space-y-1">
              {getSubthemas(slug).map((s) => (
                <li key={s.subthema}>
                  <Link href={`/thema/${slug}/${s.subthema}`} className="text-link">
                    {s.publiek?.naam ?? s.naam}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        <AiAdviesBlok advies={thema.aiAdvies} />

        <section className="space-y-3">
          <h2
            className="text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--subtle)" }}
          >
            Impact per maatregel
          </h2>

          {thema.subthemas.map((subthema) => {
            const props = subthemaToAccordionProps(subthema);
            return <Accordion key={subthema.id} {...props} />;
          })}
        </section>

        <VolledigeOnderbouwingBlok thema={thema} />
      </div>

      <footer
        className="border-t mt-4"
        style={{ borderColor: "var(--card-border)" }}
      >
        <div className="pagina leestekst py-5">
          <p className="text-sm" style={{ color: "var(--subtle)" }}>
            {new Date().getFullYear()} PolitiekCorrect.com -- Proefversie v0.1, niet getoetst. Geen partijpolitieke affiliatie.
          </p>
        </div>
      </footer>
    </div>
  );
}
