import type { Metadata } from "next";
import Link from "next/link";
import { ArgumentenBlok, Legenda } from "../components/ArgumentenBlok";
import { SubNav } from "../components/SubNav";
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
      "Argumenten uit het publieke debat worden hypothesen. Ze veranderen een uitkomst alleen na onafhankelijk onderzoek en een herberekening.",
    url: "/argumenten",
  },
};

export default function ArgumentenPagina() {
  return (
    <div className="pagina min-h-full py-12 space-y-12" style={{ background: "var(--background)" }}>
      <SubNav groep="meedoen" actief="/argumenten" />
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

      <section className="rounded-xl p-5 space-y-2" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>
          Wat is dit en waarom zie ik het?
        </h2>
        <p className="leading-relaxed" style={{ color: "var(--muted)" }}>
          Mensen zeggen in het publieke debat soms iets wat onze analyse mist. Op deze pagina laten we zien hoe we zulke argumenten
          oppakken: we halen de toetsbare bewering eruit, onderzoeken die, en passen de berekening alleen aan als het bewijs er is.
          De proef hieronder over de vennootschapsbelasting is een test van die werkwijze. Het is geen gepubliceerde analyse.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          Wat de statussen betekenen
        </h2>
        <Legenda />
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          Wat wel en niet meetelt
        </h2>
        <ul className="space-y-3">
          {[
            "Deelnemers hoeven niet representatief te zijn. We meten geen populariteit.",
            "Politieke achtergrond en identiteit spelen geen rol. Emotie blijft buiten de toets, de inhoudelijke claim niet.",
            "Een bijdrage verandert nooit zelf de verbeterruimte. Een nieuw effect of een gecorrigeerde aanname gaat door hetzelfde onderzoek en hetzelfde rekenmodel.",
            "Een weerlegd argument is ook een uitkomst. Zonder bewijs blijft de berekening staan.",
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
