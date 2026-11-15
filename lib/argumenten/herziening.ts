import { berekenSubthema, type Opties } from "../rekenmodel";
import type { Dossier, Kader } from "../rekenmodel/types";
import type { Band, Herziening, Register } from "./types";

export interface Correctie {
  maatregelId: string;
  aspect: string;
  kostenMlnPerJaar: Band;
}

export interface Herzieningsuitkomst {
  dossierVoor: Dossier;
  dossierNa: Dossier;
  pakketVoor: string[];
  pakketNa: string[];
  verschilVoor: number;
  verschilNa: number;
  verschilAantoonbaarVoor: boolean;
  verschilAantoonbaarNa: boolean;
  beleidVeranderd: boolean;
  binnenMarge: boolean;
  seed: number;
  iteraties: number;
}

/** Past elke maatregel en elk aspect hoogstens één keer toe. Het oorspronkelijke dossier blijft staan. */
export function eenmaligeKosten(dossier: Dossier, correcties: Correctie[]): Dossier {
  const kopie = structuredClone(dossier);
  const gezien = new Set<string>();
  for (const correctie of correcties) {
    const sleutel = `${correctie.maatregelId}:${correctie.aspect}`;
    if (gezien.has(sleutel)) continue;
    gezien.add(sleutel);
    const maatregel = kopie.maatregelen.find((m) => m.id === correctie.maatregelId);
    if (!maatregel) throw new Error(`Onbekende maatregel ${correctie.maatregelId}.`);
    maatregel.kosten = correctie.kostenMlnPerJaar;
    maatregel.kostenStatus = "geschat";
  }
  return kopie;
}

/**
 * Rekent het bestaande dossier en de gecorrigeerde kopie met het rekenmodel.
 * Een onbewezen hypothese hoort hier niet terecht te komen: zonder voorgestelde herziening wordt geweigerd.
 */
export function pasHerzieningToe(kader: Kader, dossier: Dossier, herzieningen: Herziening[], opties: Opties = {}): Herzieningsuitkomst {
  const toepasbaar = herzieningen.filter((h) => h.status === "voorgesteld" && h.kostenMlnPerJaar);
  if (toepasbaar.length === 0) throw new Error("Geen gecontroleerde correctie om door te rekenen.");
  const iteraties = opties.iteraties ?? 200;
  const seed = opties.seed ?? 1;
  const optiesVast = { ...opties, iteraties, seed, gevoeligheid: false as const };
  const voor = berekenSubthema(kader, dossier, optiesVast);
  const dossierNa = eenmaligeKosten(
    dossier,
    toepasbaar.map((h) => ({ maatregelId: h.maatregelId, aspect: h.aspect, kostenMlnPerJaar: h.kostenMlnPerJaar! })),
  );
  const na = berekenSubthema(kader, dossierNa, optiesVast);
  const pakketVoor = [...voor.voorstel.maatregelIds].sort();
  const pakketNa = [...na.voorstel.maatregelIds].sort();
  const beleidVeranderd = pakketVoor.join() !== pakketNa.join();
  return {
    dossierVoor: dossier,
    dossierNa,
    pakketVoor,
    pakketNa,
    verschilVoor: voor.verschil.p50,
    verschilNa: na.verschil.p50,
    verschilAantoonbaarVoor: voor.verschilAantoonbaar,
    verschilAantoonbaarNa: na.verschilAantoonbaar,
    beleidVeranderd,
    binnenMarge: !beleidVeranderd && !na.verschilAantoonbaar,
    seed,
    iteraties,
  };
}

/** Schrijft de uitkomst van het rekenmodel terug. Het argument krijgt pas dan invloed, en alleen via deze herziening. */
export function legHerzieningVast(register: Register, uitkomst: Herzieningsuitkomst, op: string): Register {
  const kopie = structuredClone(register);
  for (const herziening of kopie.herzieningen) {
    if (herziening.status !== "voorgesteld") continue;
    herziening.status = "doorgerekend";
    herziening.beleidVeranderd = uitkomst.beleidVeranderd;
    herziening.binnenMarge = uitkomst.binnenMarge;
    herziening.verschilVoor = uitkomst.verschilVoor;
    herziening.verschilNa = uitkomst.verschilNa;
    herziening.pakketVoor = uitkomst.pakketVoor;
    herziening.pakketNa = uitkomst.pakketNa;
    herziening.seed = uitkomst.seed;
    herziening.iteraties = uitkomst.iteraties;
    const argument = kopie.argumenten.find((a) => a.id === herziening.argumentId);
    if (argument) {
      argument.invloedOpScore = "via-herziening";
      argument.status = "verwerkt";
      argument.historie.push({ status: "verwerkt", op });
    }
  }
  kopie.audit.push({
    op,
    stap: "herberekend",
    onderwerp: kopie.id,
    detail: uitkomst.beleidVeranderd
      ? "Het rekenmodel kiest na de correctie een ander pakket."
      : "Het pakket blijft gelijk. De uitkomst valt binnen de bestaande marge of verandert de keuze niet.",
  });
  return kopie;
}
