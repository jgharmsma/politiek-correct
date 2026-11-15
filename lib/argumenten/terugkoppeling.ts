import type { Register, Terugkoppeling } from "./types";
import { hash } from "./tekst";

function onderwerp(hypothese: string, beperking: string): string {
  if (hypothese.includes("nalevingskosten") && hypothese.includes("kleine ondernemers") && beperking === "grensstreek") {
    return "de mogelijke gevolgen voor kleine ondernemers in de grensstreek";
  }
  if (hypothese.includes("nalevingskosten") && hypothese.includes("kleine ondernemers")) {
    return "de mogelijke gevolgen van deze maatregel voor kleine ondernemers";
  }
  if (hypothese.includes("staffel") || hypothese.includes("vrijstelling")) {
    return "een mogelijke staffel of vrijstelling bij deze belastingmaatregel";
  }
  return hypothese.replace(/\.$/, "").charAt(0).toLowerCase() + hypothese.replace(/\.$/, "").slice(1);
}

export function conceptGeselecteerd(onderwerpTekst: string): string {
  return `Interessant punt over ${onderwerpTekst}. We hebben dit argument geselecteerd voor aanvullend onafhankelijk onderzoek op PolitiekCorrect.com. We onderzoeken welke effecten aantoonbaar zijn en of dit aanleiding geeft om onze beleidsanalyse aan te passen.`;
}

export function conceptAfgerond(onderwerpTekst: string, pad: string): string {
  return `We hebben je argument over ${onderwerpTekst} onderzocht. De resultaten en onderbouwing zijn inmiddels beschikbaar op PolitiekCorrect.com${pad}. Dank voor het aandragen van dit perspectief.`;
}

function eersteAuteur(register: Register, bijdrageIds: string[]): string | null {
  for (const id of bijdrageIds) {
    const bijdrage = register.bijdragen.find((b) => b.id === id);
    if (bijdrage?.auteurSleutel) return bijdrage.auteurSleutel;
  }
  return null;
}

/** Maakt hoogstens één concept per argument en per fase. Plaatst niets. */
export function bereidTerugkoppelingVoor(register: Register, argumentId: string, fase: Terugkoppeling["fase"], op: string, pad = ""): Register {
  const kopie = structuredClone(register);
  const argument = kopie.argumenten.find((a) => a.id === argumentId);
  if (!argument) throw new Error(`Onbekend argument ${argumentId}.`);
  if (fase === "geselecteerd" && argument.status !== "geselecteerd") {
    throw new Error("Een selectiebericht mag alleen als het onderzoek echt in de wachtrij staat.");
  }
  if (fase === "afgerond" && !argument.uitkomst) {
    throw new Error("Een afrondingsbericht mag alleen na een vastgelegde uitkomst.");
  }
  if (!argument.interpretatieZeker) throw new Error("De interpretatie is niet zeker genoeg voor een bericht.");
  const id = `tk_${hash(`${argumentId}:${fase}`)}`;
  if (kopie.terugkoppelingen.some((t) => t.id === id)) {
    throw new Error("Er staat al een bericht voor dit argument in deze fase.");
  }
  const tekst = fase === "geselecteerd" ? conceptGeselecteerd(onderwerp(argument.hypothese, argument.beperking)) : conceptAfgerond(onderwerp(argument.hypothese, argument.beperking), pad);
  if (/vvd|pvv|groenlinks|stem op|eens met/i.test(tekst)) {
    throw new Error("Het bericht leest als politieke steun en wordt niet aangemaakt.");
  }
  kopie.terugkoppelingen.push({
    id,
    argumentId,
    fase,
    status: "concept",
    tekst,
    kanaal: "handmatig",
    automatischPubliceren: false,
    auteurSleutel: eersteAuteur(kopie, argument.bijdrageIds),
    aangemaaktOp: op,
    geplaatstOp: null,
    afwijsreden: null,
  });
  kopie.audit.push({ op, stap: "terugkoppeling-concept", onderwerp: id, detail: "Concept klaar voor een mens. Niet geplaatst." });
  return kopie;
}

export function bereidSelectiesVoor(register: Register, op: string): Register {
  let kopie = register;
  for (const argument of register.argumenten) {
    if (argument.status !== "geselecteerd" || !argument.interpretatieZeker) continue;
    if (kopie.terugkoppelingen.some((t) => t.argumentId === argument.id && t.fase === "geselecteerd")) continue;
    kopie = bereidTerugkoppelingVoor(kopie, argument.id, "geselecteerd", op);
  }
  return kopie;
}

export function keurGoed(register: Register, id: string, op: string): Register {
  return zetStatus(register, id, "goedgekeurd", op, null);
}

export function wijsAf(register: Register, id: string, reden: string, op: string): Register {
  return zetStatus(register, id, "afgewezen", op, reden);
}

export function pasTekstAan(register: Register, id: string, tekst: string, op: string): Register {
  const kopie = structuredClone(register);
  const item = itemOf(kopie, id);
  if (item.status !== "concept") throw new Error("Alleen een concept mag worden aangepast.");
  item.tekst = tekst.trim();
  kopie.audit.push({ op, stap: "terugkoppeling-aangepast", onderwerp: id, detail: "Tekst aangepast door een beheerder." });
  return kopie;
}

export function markeerGeplaatst(register: Register, id: string, op: string): Register {
  const kopie = structuredClone(register);
  const item = itemOf(kopie, id);
  if (item.status !== "goedgekeurd") throw new Error("Alleen een goedgekeurd bericht mag als geplaatst worden gemarkeerd.");
  item.status = "handmatig-geplaatst";
  item.geplaatstOp = op;
  kopie.audit.push({ op, stap: "handmatig-geplaatst", onderwerp: id, detail: "Een mens heeft het bericht geplaatst. Het systeem heeft niets gepubliceerd." });
  return kopie;
}

export function plaatsAutomatisch(): never {
  throw new Error("Automatisch publiceren staat uit.");
}

function itemOf(register: Register, id: string): Terugkoppeling {
  const item = register.terugkoppelingen.find((t) => t.id === id);
  if (!item) throw new Error(`Onbekend concept ${id}.`);
  return item;
}

function zetStatus(register: Register, id: string, status: "goedgekeurd" | "afgewezen", op: string, reden: string | null): Register {
  const kopie = structuredClone(register);
  const item = itemOf(kopie, id);
  if (item.status !== "concept") throw new Error("Dit bericht is al beoordeeld.");
  item.status = status;
  item.afwijsreden = reden;
  kopie.audit.push({ op, stap: `terugkoppeling-${status}`, onderwerp: id, detail: reden ?? "Beoordeeld door een beheerder." });
  return kopie;
}
