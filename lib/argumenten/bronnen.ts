import type { BronDefinitie, InvoerBijdrage } from "./types";

/** Adapters die nog niet zijn aangesloten. Geen scraping, geen accountomzeiling, geen automatische plaatsing. */
export const BRONNEN: readonly BronDefinitie[] = [
  {
    id: "handmatig",
    toegestaan: true,
    reden: "Een beheerder levert de tekst aan, of de auteur stuurt hem zelf in.",
  },
  {
    id: "burger-inzending",
    toegestaan: true,
    reden: "Rechtstreeks ingestuurd, met toestemming om de tekst te verwerken.",
  },
  {
    id: "linkedin",
    toegestaan: false,
    reden: "Geen geautoriseerde koppeling. Alleen een handmatig aangeleverde tekst. Automatisch reageren staat uit.",
  },
  {
    id: "nieuws",
    toegestaan: false,
    reden: "Nog geen bron met gecontroleerde licentie en gebruiksvoorwaarden aangesloten.",
  },
  {
    id: "consultatie",
    toegestaan: false,
    reden: "Adapter gereserveerd voor openbare consultaties. Nog niet aangesloten.",
  },
  {
    id: "belangenorganisatie",
    toegestaan: false,
    reden: "Adapter gereserveerd voor openbare beleidsreacties met een toegestane licentie.",
  },
];

export function bronDefinitie(id: string): BronDefinitie | undefined {
  return BRONNEN.find((b) => b.id === id);
}

/** Handmatig of met toestemming mag. Scrapen en een niet-aangesloten API nooit. */
export function verkrijgingToegestaan(bron: string, verkrijging: InvoerBijdrage["verkrijging"]): boolean {
  if (verkrijging === "scrape" || verkrijging === "api") return false;
  if (verkrijging === "handmatig" || verkrijging === "toestemming") return bronDefinitie(bron) !== undefined;
  return false;
}

export function metPogingen<T>(fn: () => T, pogingen = 3): T {
  let laatste: unknown;
  for (let i = 0; i < pogingen; i += 1) {
    try {
      return fn();
    } catch (fout) {
      laatste = fout;
    }
  }
  throw laatste instanceof Error ? laatste : new Error("Bronverwerking mislukt.");
}
