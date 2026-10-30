import { RuweScore, SCORE_WAARDE, Maatregel } from "./types";

/**
 * Berekent de gewogen totaalscore van een maatregel (§9.1).
 *
 * Basisweging: elke groepsscore telt voor 1.0.
 * Kwetsbaarheidsvlag: "--" scores voor kwetsbare groepen trekken extra af (-0.5 per geval).
 * "?" scores tellen als 0 maar worden geregistreerd als kennislacune.
 */
export function berekenTotaalscore(maatregel: Maatregel): number {
  const kwetsbareGroepen = new Set([
    "huurders_laag",
    "uitkeringsgerechtigden",
    "arbeidsongeschikten",
    "daklozen_kwetsbaar",
  ]);

  let totaal = 0;

  for (const gs of maatregel.groepsScores) {
    const waarde = SCORE_WAARDE[gs.score];
    let weging = 1.0;

    // Kwetsbaarheidspenalty: extra aftrek als kwetsbare groep sterk negatief scoort
    if (
      maatregel.kwetsbaarheidsvlag &&
      kwetsbareGroepen.has(gs.groepId) &&
      gs.score === "--"
    ) {
      weging = 1.5;
    }

    totaal += waarde * weging;
  }

  return totaal;
}

/**
 * Zet een ruwe score om naar een leesbaar label.
 */
export function scoreLabel(score: RuweScore): string {
  const labels: Record<RuweScore, string> = {
    "++": "Sterk positief",
    "+": "Positief",
    "0": "Neutraal",
    "-": "Negatief",
    "--": "Sterk negatief",
    "?": "Onzeker",
  };
  return labels[score];
}

/**
 * Geeft de hex-kleurcode behorend bij een ruwe score.
 */
export function scoreKleur(score: RuweScore): string {
  const kleuren: Record<RuweScore, string> = {
    "++": "#27ae60",
    "+": "#2E86AB",
    "0": "#888888",
    "-": "#E67E22",
    "--": "#C0392B",
    "?": "#aaaaaa",
  };
  return kleuren[score];
}

/**
 * Geeft de kleurcode voor een numerieke themascore (0-100).
 */
export function themaScoreKleur(score: number): string {
  if (score <= 40) return "#C0392B";
  if (score <= 60) return "#E67E22";
  if (score <= 80) return "#2E86AB";
  return "#1A7A1A";
}
