import { ogKaart, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "PolitiekCorrect.com: per thema hoeveel beter het beleid kan, en wie erop vooruit of achteruit gaat";

export default function Image() {
  return ogKaart({
    boven: "PolitiekCorrect.com",
    titel: "Stel: AI was een politieke partij die alleen uitkomsten telt",
    onder: "Per thema: hoeveel beter het beleid kan, en wie erop vooruit of achteruit gaat. Met bronnen en marges.",
  });
}
