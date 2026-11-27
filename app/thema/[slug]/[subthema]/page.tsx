import type { Metadata } from "next";
import { ONDERDEEL_TITEL } from "@/lib/seo";
import { notFound } from "next/navigation";
import { getSubthema, getSubthemas, getThemasMetSubthemas, themaNaam } from "@/lib/data/publicatie";
import { SubthemaInhoud } from "../../wonen/SubthemaInhoud";

// Subthemapagina voor thema's buiten Wonen (v1.17). Zelfde inhoud als bij Wonen; alleen subthema's met
// goedgekeurde publiekstekst bestaan als pagina.

export const dynamicParams = false;

export function generateStaticParams() {
  return getThemasMetSubthemas().flatMap((slug) => getSubthemas(slug).map((s) => ({ slug, subthema: s.subthema })));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; subthema: string }> }): Promise<Metadata> {
  const { slug, subthema } = await params;
  const s = getSubthema(slug, subthema);
  if (!s?.publiek) return { title: "Niet gevonden" };
  const pad = `/thema/${slug}/${s.subthema}`;
  return {
    title: ONDERDEEL_TITEL[s.subthema] ?? `${s.publiek.naam} | ${themaNaam(slug)}`,
    description: s.publiek.vraag.slice(0, 155),
    alternates: { canonical: pad },
    openGraph: { title: ONDERDEEL_TITEL[s.subthema] ?? `${s.publiek.naam} | ${themaNaam(slug)}`, description: s.publiek.vraag.slice(0, 155), url: pad },
  };
}

export default async function Pagina({ params }: { params: Promise<{ slug: string; subthema: string }> }) {
  const { slug, subthema } = await params;
  const s = getSubthema(slug, subthema);
  if (!s?.publiek) notFound();
  return <SubthemaInhoud s={s} thema={slug} themaNaam={themaNaam(slug) ?? slug} />;
}
