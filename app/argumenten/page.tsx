import type { Metadata } from "next";
import Link from "next/link";
import { ArgumentenBlok } from "../components/ArgumentenBlok";
import type { PubliekBestand } from "@/lib/argumenten/publiek";
import bestand from "@/lib/data/argumenten/proef.json";

const data = bestand as PubliekBestand;

export const metadata: Metadata = {
  title: "Publieke argumenten",
  description:
    "Hoe PolitiekCorrect argumenten uit het publieke debat isoleert en toetst, zonder populariteit of politieke herkomst mee te wegen. Inclusief een proef over een belastingmaatregel.",
  alternates: { canonical: "/argumenten" },
  openGraph: {
    title: "Publieke argumenten | PolitiekCorrect.com",
    description:
      "Argumenten uit het publieke debat worden hypothesen. Ze veranderen een beleidsscore alleen na onafhankelijk onderzoek en een herberekening.",
    url: "/argumenten",
  },
};

export default function ArgumentenPagina() {
  return (
    <div className="pagina min-h-full py-12 space-y-12" style={{ background: "var(--background)" }}>
      <header className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold" style={{ color: "var(--foreground)" }}>
          Publieke argumenten
        </h1>
        <p className="text-lg leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
          Een discussie op een openbaar platform is geen peiling. We halen er toetsbare argumenten uit, ongeacht wie ze
          inbrengt en hoe vaak ze terugkomen. Alleen wat daarna onafhankelijk wordt vastgesteld, kan een berekening veranderen.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--subtle)", maxWidth: "none" }}>
          De regels staan in de{" "}
          <Link href="/methodiek#argumenten" className="text-link">
            methodiek
          </Link>
          . De werking van de AI staat bij{" "}
          <Link href="/werkwijze" className="text-link">
            hoe de AI werkt
          </Link>
          .
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          Wat wel en niet meetelt
        </h2>
        <ul className="space-y-3">
          {[
            "Deelnemers hoeven niet representatief te zijn. We meten geen populariteit.",
            "Politieke achtergrond en identiteit spelen geen rol. Emotie blijft buiten de toets, de inhoudelijke claim niet.",
            "Een bijdrage zet nooit zelf punten op de score. Een nieuw effect of een gecorrigeerde aanname gaat door hetzelfde onderzoek en hetzelfde rekenmodel.",
            "Een weerlegd argument is ook een uitkomst. Zonder bewijs blijft de score staan.",
            "Een reactie naar de auteur wordt door een mens geplaatst. Het systeem publiceert niet zelf op sociale media.",
          ].map((zin) => (
            <li key={zin} className="flex gap-3 leading-relaxed" style={{ color: "var(--muted)" }}>
              <span aria-hidden className="shrink-0 font-bold" style={{ color: "var(--subtle)" }}>
                ·
              </span>
              <span>{zin}</span>
            </li>
          ))}
        </ul>
      </section>

      {data.dossiers.map((dossier) => (
        <ArgumentenBlok key={dossier.id} dossier={dossier} />
      ))}
    </div>
  );
}
