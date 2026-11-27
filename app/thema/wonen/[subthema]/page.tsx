import type { Metadata } from "next";
import { ONDERDEEL_TITEL } from "@/lib/seo";
import { notFound } from "next/navigation";
import { getWonenSubthema, getWonenSubthemas } from "@/lib/data/publicatie";
import { SubthemaInhoud } from "../SubthemaInhoud";

// Subthemapagina Wonen (methodiek H10, laag 2). De inhoud staat in SubthemaInhoud, gedeeld met andere thema's.

export function generateStaticParams() {
  return getWonenSubthemas().map((s) => ({ subthema: s.subthema }));
}

export async function generateMetadata({ params }: { params: Promise<{ subthema: string }> }): Promise<Metadata> {
  const s = getWonenSubthema((await params).subthema);
  if (!s?.publiek) return { title: "Niet gevonden" };
  const pad = `/thema/wonen/${s.subthema}`;
  return {
    title: ONDERDEEL_TITEL[s.subthema] ?? `${s.publiek.naam} | Wonen`,
    description: s.publiek.vraag.slice(0, 155),
    alternates: { canonical: pad },
    openGraph: { title: ONDERDEEL_TITEL[s.subthema] ?? `${s.publiek.naam} | Wonen`, description: s.publiek.vraag.slice(0, 155), url: pad },
  };
}

export default async function SubthemaPagina({ params }: { params: Promise<{ subthema: string }> }) {
  const s = getWonenSubthema((await params).subthema);
  if (!s?.publiek) notFound();
  return <SubthemaInhoud s={s} thema="wonen" themaNaam="Wonen" />;
}
