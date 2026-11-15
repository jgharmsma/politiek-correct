import type { Argument, Register } from "./types";

export interface PubliekTelling {
  inzendingen: number;
  uniekeArgumenten: number;
  opnieuwGecontroleerd: number;
  nieuweHypotheses: number;
  onderbouwdeInzichten: number;
  beleidsaanpassingen: number;
  onvoldoendeBewijs: number;
}

export interface PubliekeHypothese {
  id: string;
  hypothese: string;
  classificatie: string;
  classificatieLabel: string;
  status: string;
  statusLabel: string;
  conclusie: string;
  onderbouwing: string;
  onzekerheid: string;
  soort: string | null;
  invloedOpScore: "geen" | "via-herziening";
  beleidVeranderd: boolean | null;
}

export interface PubliekDossier {
  id: string;
  titel: string;
  proef: boolean;
  thema: string;
  subthema: string;
  toelichting: string;
  telling: PubliekTelling;
  hypotheses: PubliekeHypothese[];
}

export interface PubliekBestand {
  methodiekVersie: "1.15";
  dossiers: PubliekDossier[];
}

const KLASSE: Record<Argument["classificatie"], string> = {
  "nieuw-onderzoek": "Nieuw onderzoek noodzakelijk",
  "bestaande-analyse-opnieuw": "Bestaande analyse opnieuw beoordelen",
  "al-onderzocht": "Al onderzocht, resultaat beschikbaar",
  "onvoldoende-informatie": "Onvoldoende informatie",
  "buiten-domein": "Buiten onderzoeksdomein",
  "niet-empirisch": "Niet empirisch toetsbaar",
};

const STATUS: Record<Argument["status"], string> = {
  ontdekt: "Ontdekt",
  geisoleerd: "Geïsoleerd",
  gededupliceerd: "Samengevoegd met een gelijk argument",
  geselecteerd: "Geselecteerd voor onderzoek",
  onderzocht: "Onderzocht",
  gecontroleerd: "Gecontroleerd",
  verwerkt: "Verwerkt",
  afgewezen: "Afgewezen",
  onzeker: "Onzeker",
};

export function tellingVan(register: Register): PubliekTelling {
  const uniek = register.argumenten;
  const metUitkomst = uniek.filter((a) => a.uitkomst);
  return {
    inzendingen: register.bijdragen.length,
    uniekeArgumenten: uniek.length,
    opnieuwGecontroleerd: uniek.filter((a) => a.classificatie === "al-onderzocht" || a.classificatie === "bestaande-analyse-opnieuw").length,
    nieuweHypotheses: uniek.filter((a) => a.classificatie === "nieuw-onderzoek" && a.status !== "afgewezen").length,
    onderbouwdeInzichten: metUitkomst.filter((a) => a.uitkomst!.soort === "aangetoond-feit" || a.uitkomst!.soort === "kwantitatief-geschat").length,
    beleidsaanpassingen: register.herzieningen.filter((h) => h.beleidVeranderd === true).length,
    onvoldoendeBewijs: uniek.filter((a) => a.status === "geselecteerd" || a.status === "onzeker" || a.uitkomst?.soort === "onbewezen-hypothese").length,
  };
}

export function naarPubliek(register: Register): PubliekDossier {
  const telling = tellingVan(register);
  return {
    id: register.id,
    titel: register.titel,
    proef: register.proef,
    thema: register.thema,
    subthema: register.subthema,
    toelichting: register.proef
      ? "Dit is een proef op een kleine, zelf aangeleverde set bijdragen over een belastingmaatregel. Het is geen gepubliceerd dossier en het verandert geen beleidsscore op deze site."
      : "Onderzochte hypothesen uit publieke bijdragen. Een bijdrage verandert de score alleen als het rekenmodel daarna een ander effect vaststelt.",
    telling,
    hypotheses: register.argumenten.map((argument) => ({
      id: argument.id,
      hypothese: argument.hypothese,
      classificatie: argument.classificatie,
      classificatieLabel: KLASSE[argument.classificatie],
      status: argument.status,
      statusLabel: STATUS[argument.status],
      conclusie: argument.uitkomst?.conclusie ?? argument.toelichting,
      onderbouwing:
        argument.uitkomst?.onderbouwing ??
        (argument.status === "verwerkt" || argument.status === "afgewezen"
          ? argument.toelichting
          : "Nog geen onafhankelijke bronnen vastgelegd."),
      onzekerheid:
        argument.uitkomst?.onzekerheid ??
        (argument.status === "verwerkt"
          ? "Geen nieuw effect vastgesteld. De score verandert niet."
          : argument.status === "afgewezen"
            ? "Dit argument telt niet mee in een berekening."
            : "Zolang de hypothese niet is getoetst, is er geen kwantitatief effect."),
      soort: argument.uitkomst?.soort ?? (argument.classificatie === "niet-empirisch" ? "politieke-voorkeur" : argument.status === "geselecteerd" ? "onbewezen-hypothese" : null),
      invloedOpScore: argument.invloedOpScore,
      beleidVeranderd: register.herzieningen.find((h) => h.argumentId === argument.id)?.beleidVeranderd ?? null,
    })),
  };
}

export function argumentenVoorSubthema(bestand: PubliekBestand, thema: string, subthema: string): PubliekDossier | null {
  const dossier = bestand.dossiers.find((d) => d.thema === thema && d.subthema === subthema && !d.proef);
  if (!dossier || dossier.telling.uniekeArgumenten === 0) return null;
  return dossier;
}
