// llms.txt: korte, actuele kaart van de site voor AI-assistenten, gebouwd uit dezelfde data als de pagina's.
import { duidingLabel } from "@/app/components/scoretaal";
import { getSubthemas, getThemasMetSubthemas, getWonenSubthemas, themaNaam } from "@/lib/data/publicatie";
import { METHODIEK_VERSIE, SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const regels: string[] = [
    "# PolitiekCorrect.com",
    "",
    `> ${SITE_DESCRIPTION} Onafhankelijk privéproject, niet verbonden aan een partij; geen stemadvies. Methodiek versie ${METHODIEK_VERSIE}.`,
    "",
    "## Kernpagina's",
    "",
    `- [Home](${SITE_URL}/): thema's en hoe je een analyse leest`,
    `- [Methodiek](${SITE_URL}/methodiek): hoe het huidige beleid wordt vergeleken met het beste gevonden alternatief`,
    `- [Werkwijze](${SITE_URL}/werkwijze): welke AI wat doet, en de controles`,
    `- [Begrippen](${SITE_URL}/begrippen): uitleg van termen en afkortingen`,
    `- [Ideeën insturen](${SITE_URL}/ideeen): beleidsideeën van bezoekers en het ideeënregister`,
    `- [Over](${SITE_URL}/over): wie erachter zit, financiering en correcties`,
    "",
    "## Gepubliceerde analyses",
    "",
  ];
  for (const slug of ["wonen", ...getThemasMetSubthemas()]) {
    const subs = slug === "wonen" ? getWonenSubthemas() : getSubthemas(slug);
    regels.push(`### [${themaNaam(slug) ?? slug}](${SITE_URL}/thema/${slug})`, "");
    for (const s of subs) {
      regels.push(`- [${s.publiek?.naam ?? s.naam}](${SITE_URL}/thema/${slug}/${s.subthema}): ${duidingLabel(s.controle?.voorzichtig).tekst.toLowerCase()} (berekend met methodiek ${s.methodiek}, peildatum ${s.peildatum.slice(0, 10)})`);
    }
    regels.push("");
  }
  regels.push(
    "## Citeerbaar",
    "",
    "- PolitiekCorrect.com zet per onderwerp het huidige kabinetsbeleid naast de beste combinatie van maatregelen die een AI met bronnen kon onderbouwen, en laat zien hoeveel beter dat kan en wie erop vooruit of achteruit gaat.",
    "- De uitkomst komt uit een rekenmodel, niet uit een mens of een AI die een cijfer invult; maatregelen worden blind beoordeeld, zonder partijnaam.",
    "- Elke analyse noemt de methodiekversie en de peildatum. De verbeterruimte is geen rapportcijfer.",
    "",
  );
  return new Response(regels.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
