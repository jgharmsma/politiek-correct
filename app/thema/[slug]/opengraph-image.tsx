import { duidingLabel } from "@/app/components/scoretaal";
import { getSubthemas, getThemasMetSubthemas, themaNaam } from "@/lib/data/publicatie";
import { ogKaart, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Thema op PolitiekCorrect.com: hoeveel beter het beleid kan, per onderdeel";

export function generateStaticParams() {
  return getThemasMetSubthemas().map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const subs = getSubthemas(slug);
  const beter = subs.filter((s) => duidingLabel(s.controle?.voorzichtig).duiding !== "geen").length;
  return ogKaart({
    boven: "Thema",
    titel: themaNaam(slug) ?? slug,
    onder: `${subs.map((s) => s.publiek?.naam ?? s.naam).join(", ")}. Bij ${beter} van de ${subs.length} onderdelen vond de AI beter beleid.`,
  });
}
