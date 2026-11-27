import { DUIDING, DUIDING_STAP, duidingLabel } from "@/app/components/scoretaal";
import { getSubthema, getSubthemas, getThemasMetSubthemas, themaNaam } from "@/lib/data/publicatie";
import { ogKaart, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Analyse van PolitiekCorrect.com: hoeveel beter het beleid kan";

export function generateStaticParams() {
  return getThemasMetSubthemas().flatMap((slug) => getSubthemas(slug).map((s) => ({ slug, subthema: s.subthema })));
}

export default async function Image({ params }: { params: Promise<{ slug: string; subthema: string }> }) {
  const { slug, subthema } = await params;
  const s = getSubthema(slug, subthema)!;
  const d = duidingLabel(s.controle?.voorzichtig).duiding;
  return ogKaart({ boven: themaNaam(slug) ?? slug, titel: s.publiek!.naam, onder: s.publiek!.vraag, stap: DUIDING_STAP[d], label: DUIDING[d] });
}
