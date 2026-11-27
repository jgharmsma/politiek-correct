import type { Metadata } from "next";
import Link from "next/link";
import { getHomepageThemas } from "@/lib/data";
import data from "@/lib/data/ideeen.json";
import { LIMIETEN } from "@/lib/inzending";
import { Blok, Kaart, Tekst } from "../thema/wonen/onderdelen";
import { IdeeFormulier } from "./IdeeFormulier";
import { IdeeenLijst, type PubliekIdee, type InzendStatus } from "./IdeeenLijst";

export const metadata: Metadata = {
  title: "Ideeën insturen",
  description:
    "Heb je een idee voor beter beleid? Stuur het in. Elk idee gaat in het ideeënregister en wordt meegenomen als de AI het onderwerp doorrekent.",
  alternates: { canonical: "/ideeen" },
};

const STAPPEN = [
  {
    titel: "1. Je stuurt een idee in",
    tekst: "Je krijgt een code. Daarmee zie je later op deze pagina wat er met je idee gebeurde.",
  },
  {
    titel: "2. De AI zet het in het register",
    tekst:
      "Eén keer per week verwerkt de onderzoeker nieuwe inzendingen. Hij schrijft je idee op in dezelfde vorm als ideeën uit wetenschap, denktanks en nieuws. Hetzelfde idee van meer mensen wordt één idee.",
  },
  {
    titel: "3. Het telt mee bij het doorrekenen",
    tekst:
      "Als een onderwerp wordt doorgerekend, gaat je idee mee in de lijst met maatregelen. De AI beoordeelt alle maatregelen zonder te weten wie ze bedacht. Daarom kan dit weken tot maanden duren.",
  },
];

export default function IdeeenPagina() {
  const themas = getHomepageThemas().map((t) => ({ slug: t.slug, naam: t.naam }));
  return (
    <div className="pagina min-h-full py-12 space-y-12" style={{ background: "var(--background)" }}>
      <header className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold" style={{ color: "var(--foreground)" }}>
          Heb je een idee voor beter beleid?
        </h1>
        <Tekst>
          Goede ideeën komen niet alleen van partijen en planbureaus. Ook iemand die in de zorg werkt, een student of iemand die
          zelf met een regeling te maken heeft, kan iets zien wat anderen missen. Stuur je idee in. Wie het bedacht, maakt niet uit:
          jouw idee telt even zwaar als dat van een hoogleraar. Hoeveel mensen hetzelfde idee insturen, telt ook niet mee.
        </Tekst>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {STAPPEN.map((s) => (
          <Kaart key={s.titel} className="space-y-2">
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>
              {s.titel}
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              {s.tekst}
            </p>
          </Kaart>
        ))}
      </div>

      <Blok titel="Stuur je idee in">
        <IdeeFormulier themas={themas} limieten={LIMIETEN} />
        <p className="text-sm leading-relaxed" style={{ color: "var(--subtle)" }}>
          Privacy: we vragen geen naam of e-mailadres en bewaren geen IP-adres. Zet geen persoonsgegevens in je idee. De tekst van
          je idee kan, herschreven, op deze site komen te staan. Een idee wordt alleen afgewezen als er geen concrete maatregel in
          staat, als het al in het register staat, of als het niet bij een van de veertien thema&apos;s past. Lees meer over de{" "}
          <Link href="/methodiek" className="text-link">
            methodiek
          </Link>
          .
        </p>
      </Blok>

      <Blok titel="Ideeën in het register">
        <IdeeenLijst
          ideeen={data.ideeen as PubliekIdee[]}
          inzendingen={data.inzendingen as Record<string, InzendStatus>}
          themas={themas}
        />
      </Blok>
    </div>
  );
}
