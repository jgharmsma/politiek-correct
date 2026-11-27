import type { Metadata } from "next";
import { getHomepageThemas } from "@/lib/data";
import { getSubthemas, getWonenSubthemas, themaRuimte } from "@/lib/data/publicatie";
import { METHODIEK_VERSIE, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";
import { duidingLabel, fmt, GroepEffect, plus, RuimteBalk, StandMeter } from "./components/scoretaal";
import { HomePage, type ThemaSamenvatting } from "./components/home/HomePage";

export const metadata: Metadata = {
  title: {
    absolute: `${SITE_NAME}: AI doorrekent beleid per belangengroep`,
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

/** Per gepubliceerd thema: gemiddelde verbeterruimte, en hoeveel onderdelen beter beleid hebben (label per onderdeel). */
function samenvatting(slug: string): ThemaSamenvatting | null {
  const subs = slug === "wonen" ? getWonenSubthemas() : getSubthemas(slug);
  const ruimte = themaRuimte(subs);
  if (!subs.length || !ruimte) return null;
  const labels = subs.map((s) => duidingLabel(s.controle?.voorzichtig).duiding);
  const metBeter = labels.filter((d) => d !== "geen").length;
  const sterk = labels.filter((d) => d === "veel" || d === "duidelijk").length;
  return {
    ruimte: plus(ruimte.p50),
    marge: `${fmt(ruimte.p10)} tot ${fmt(ruimte.p90)}`,
    conclusie: `${metBeter === subs.length ? `Bij alle ${subs.length}` : `Bij ${metBeter} van de ${subs.length}`} onderdelen vond de AI beter beleid, bij ${sterk} duidelijk of veel beter.`,
  };
}

function Stap({ nummer, titel, tekst, children }: { nummer: number; titel: string; tekst: string; children: React.ReactNode }) {
  return (
    <li className="flex flex-col gap-3 rounded-xl p-5" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
      <p className="text-sm font-semibold" style={{ color: "var(--subtle)" }}>
        Stap {nummer}
      </p>
      <h3 className="text-lg font-semibold" style={{ color: "var(--foreground)" }}>
        {titel}
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        {tekst}
      </p>
      <div className="mt-auto pt-2">{children}</div>
    </li>
  );
}

function ZoLeesJe() {
  return (
    <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Stap
        nummer={1}
        titel="Stand van Nederland"
        tekst="Hoe Nederland er nu voor staat, per meetpunt van 0 tot 100. Hoger is beter. K is de verwachte stand met het kabinetsbeleid, V die met het voorstel van de AI."
      >
        <StandMeter naam="Voorbeeld" nu={34} kabinet={38} voorstel={55} />
      </Stap>
      <Stap
        nummer={2}
        titel="Verbeterruimte"
        tekst="Hoeveel beter het beste beleid dat de AI vond uitpakt dan het huidige beleid, in punten. Hoe hoger, hoe meer het huidige beleid kan verbeteren. Geen rapportcijfer."
      >
        <p className="mb-2 tabular-nums">
          <span className="text-3xl font-bold" style={{ color: "var(--foreground)" }}>
            +31
          </span>{" "}
          <span style={{ color: "var(--muted)" }}>punten</span>
        </p>
        <RuimteBalk band={{ p10: 22, p50: 31, p90: 41 }} max={100} />
      </Stap>
      <Stap
        nummer={3}
        titel="Effect per groep"
        tekst="Wie gaat erop vooruit en wie achteruit, in vijf stappen. Per maatregel en voor het hele voorstel."
      >
        <div className="space-y-1.5 text-sm" style={{ color: "var(--muted)" }}>
          <p className="flex flex-wrap items-center justify-between gap-2">
            Huurders <GroepEffect netto={2} />
          </p>
          <p className="flex flex-wrap items-center justify-between gap-2">
            Huiseigenaren <GroepEffect netto={-1} />
          </p>
        </div>
      </Stap>
    </ol>
  );
}

export default function Page() {
  const themas = getHomepageThemas();
  const samen = Object.fromEntries(themas.filter((t) => t.status === "gepubliceerd").map((t) => [t.slug, samenvatting(t.slug)]));
  return <HomePage themas={themas} samenvatting={samen} methodiek={METHODIEK_VERSIE} uitleg={<ZoLeesJe />} />;
}
