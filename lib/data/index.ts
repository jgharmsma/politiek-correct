import { Thema, ThemaStatus } from "./types";
import { woningbeleid } from "./themas/woningbeleid";

// Alle themas. Voeg hier nieuwe thema's toe zodra de agents die aanleveren.
const ALLE_THEMAS: Thema[] = [woningbeleid];

// Placeholder-themas voor de homepage (nog niet uitgewerkt in laag 2/3)
const PLACEHOLDER_THEMAS: Omit<Thema, "subthemas" | "aiAdvies">[] = [
  {
    slug: "klimaat-energie",
    naam: "Klimaat & Energie",
    score: 38,
    status: "Kritiek",
    tagline:
      "Energietransitiedoelen worden niet gehaald; lasten vallen onevenredig op huishoudens.",
  },
  {
    slug: "economie",
    naam: "Economie",
    score: 61,
    status: "Matig",
    tagline:
      "Koopkracht herstelt licht, maar ongelijkheid tussen inkomensgroepen neemt toe.",
  },
  {
    slug: "zorg",
    naam: "Zorg",
    score: 55,
    status: "Matig",
    tagline:
      "Wachtlijsten en personeelstekort drukken de kwaliteit; kwetsbare groepen wachten het langst.",
  },
  {
    slug: "onderwijs",
    naam: "Onderwijs",
    score: 58,
    status: "Matig",
    tagline:
      "Kansenongelijkheid blijft hardnekkig; lerarentekort heeft directe impact op leerresultaten.",
  },
  {
    slug: "veiligheid",
    naam: "Veiligheid",
    score: 64,
    status: "Redelijk",
    tagline:
      "Criminaliteitscijfers dalen, maar ondermijning en cybercrime groeien onverminderd.",
  },
  {
    slug: "migratie-asiel",
    naam: "Migratie & Asiel",
    score: 29,
    status: "Kritiek",
    tagline:
      "Opvangcapaciteit structureel overbelast; beleid mist samenhang en humanitaire toets.",
  },
  {
    slug: "stikstof-natuur",
    naam: "Stikstof & Natuur",
    score: 33,
    status: "Kritiek",
    tagline:
      "Juridische blokkades en politieke impasse remmen elke structurele oplossing.",
  },
  {
    slug: "europese-unie",
    naam: "Europese Unie",
    score: 51,
    status: "Matig",
    tagline:
      "Nederland profiteert van de interne markt, maar regie over nationale prioriteiten staat onder druk.",
  },
  {
    slug: "democratie-bestuur",
    naam: "Democratie & Bestuur",
    score: 44,
    status: "Matig",
    tagline:
      "Vertrouwen in instituties daalt; uitvoerbaarheid van beleid vormt een structureel knelpunt.",
  },
];

/**
 * Geeft de volledige thema-data terug inclusief subthemas.
 * Geeft undefined als het thema nog niet uitgewerkt is.
 */
export function getThema(slug: string): Thema | undefined {
  return ALLE_THEMAS.find((t) => t.slug === slug);
}

/**
 * Geeft alle thema's als homepage-kaartdata terug.
 * Combineert uitgewerkte thema's met placeholders.
 */
export function getHomepageThemas(): HomepageThema[] {
  const uitgewerkteSlugs = new Set(ALLE_THEMAS.map((t) => t.slug));

  const uitgewerkt: HomepageThema[] = ALLE_THEMAS.map((t) => ({
    slug: t.slug,
    naam: t.naam,
    score: t.score,
    status: t.status,
    tagline: t.tagline,
    isUitgewerkt: true,
  }));

  const placeholders: HomepageThema[] = PLACEHOLDER_THEMAS.filter(
    (t) => !uitgewerkteSlugs.has(t.slug)
  ).map((t) => ({
    ...t,
    isUitgewerkt: false,
  }));

  // Vaste volgorde: woningbeleid eerst, dan placeholders in opgegeven volgorde
  const volgorde = [
    "woningbeleid",
    "klimaat-energie",
    "economie",
    "zorg",
    "onderwijs",
    "veiligheid",
    "migratie-asiel",
    "stikstof-natuur",
    "europese-unie",
    "democratie-bestuur",
  ];

  const alle = [...uitgewerkt, ...placeholders];
  return volgorde
    .map((slug) => alle.find((t) => t.slug === slug))
    .filter((t): t is HomepageThema => t !== undefined);
}

export interface HomepageThema {
  slug: string;
  naam: string;
  score: number;
  status: ThemaStatus;
  tagline: string;
  isUitgewerkt: boolean;
}
