export type ImpactPill = { label: string; tone: "neg" | "pos" };

/** Groepslabels per thema voor homepage (visuele hint; geen score-claim). */
export const HOMEPAGE_THEMA_PILLS: Record<string, ImpactPill[]> = {
  woningbeleid: [
    { label: "Starters", tone: "neg" },
    { label: "Huurders laag inkomen", tone: "neg" },
    { label: "Bouwbedrijven", tone: "pos" },
  ],
  "klimaat-energie": [
    { label: "Huishoudens laag inkomen", tone: "neg" },
    { label: "Installatiesector", tone: "pos" },
    { label: "Duurzame energie", tone: "pos" },
  ],
  economie: [
    { label: "Midden inkomen", tone: "neg" },
    { label: "MKB", tone: "pos" },
    { label: "Koopkracht", tone: "neg" },
  ],
  zorg: [
    { label: "Kwetsbare groepen", tone: "neg" },
    { label: "Ouderen", tone: "neg" },
    { label: "Wachtlijsten", tone: "neg" },
  ],
  onderwijs: [
    { label: "Kansarme leerlingen", tone: "neg" },
    { label: "Lerarentekort", tone: "neg" },
    { label: "Beroepsonderwijs", tone: "pos" },
  ],
  veiligheid: [
    { label: "Cybercrime", tone: "neg" },
    { label: "Handhaving", tone: "pos" },
    { label: "Ondermijning", tone: "neg" },
  ],
  "migratie-asiel": [
    { label: "Gemeenten", tone: "neg" },
    { label: "Opvangcapaciteit", tone: "neg" },
    { label: "Humanitaire toets", tone: "neg" },
  ],
  "stikstof-natuur": [
    { label: "Boeren", tone: "neg" },
    { label: "Woningbouw", tone: "neg" },
    { label: "Juridische impasse", tone: "neg" },
  ],
  "europese-unie": [
    { label: "Export", tone: "pos" },
    { label: "Interne markt", tone: "pos" },
    { label: "Nationale autonomie", tone: "neg" },
  ],
  "democratie-bestuur": [
    { label: "Burgervertrouwen", tone: "neg" },
    { label: "Uitvoeringsapparaat", tone: "neg" },
    { label: "Toeslagenaffaire", tone: "neg" },
  ],
};

export function getHomepagePillsForSlug(slug: string): ImpactPill[] {
  return HOMEPAGE_THEMA_PILLS[slug] ?? [];
}
