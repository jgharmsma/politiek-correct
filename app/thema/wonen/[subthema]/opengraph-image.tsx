import { DUIDING, DUIDING_STAP, duidingLabel } from "@/app/components/scoretaal";
import { getWonenSubthema, getWonenSubthemas } from "@/lib/data/publicatie";
import { ogKaart, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Analyse van PolitiekCorrect.com: hoeveel beter het beleid kan";

export function generateStaticParams() {
  return getWonenSubthemas().map((s) => ({ subthema: s.subthema }));
}

export default async function Image({ params }: { params: Promise<{ subthema: string }> }) {
  const s = getWonenSubthema((await params).subthema)!;
  const d = duidingLabel(s.controle?.voorzichtig).duiding;
  return ogKaart({ boven: "Wonen", titel: s.publiek!.naam, onder: s.publiek!.vraag, stap: DUIDING_STAP[d], label: DUIDING[d] });
}
