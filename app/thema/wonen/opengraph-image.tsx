import { duidingLabel } from "@/app/components/scoretaal";
import { getWonenSubthemas } from "@/lib/data/publicatie";
import { ogKaart, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Wonen op PolitiekCorrect.com: hoeveel beter het beleid kan, per onderdeel";

export default function Image() {
  const subs = getWonenSubthemas();
  const beter = subs.filter((s) => duidingLabel(s.controle?.voorzichtig).duiding !== "geen").length;
  return ogKaart({ boven: "Thema", titel: "Wonen", onder: `Huur, bouwen, kopen, verduurzamen en dakloosheid. Bij ${beter} van de ${subs.length} onderdelen vond de AI beter beleid.` });
}
