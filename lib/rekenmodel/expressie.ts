// Veilige rekenformules voor afleidingen: alleen getallen, variabelenamen, + - * / en haakjes.
// Geen eval: de formule komt uit een agent en wordt als data behandeld.

type Token = { soort: "getal"; waarde: number } | { soort: "naam"; waarde: string } | { soort: "teken"; waarde: string };

function tokens(formule: string): Token[] {
  const uit: Token[] = [];
  const re = /\s*(?:(\d+(?:\.\d+)?(?:e[+-]?\d+)?)|([A-Za-z_][A-Za-z0-9_]*)|([+\-*/()]))/gy;
  let m: RegExpExecArray | null;
  let pos = 0;
  while (pos < formule.length) {
    re.lastIndex = pos;
    m = re.exec(formule);
    if (!m) {
      if (formule.slice(pos).trim() === "") break;
      throw new Error(`Ongeldig teken in formule op positie ${pos}: "${formule}"`);
    }
    pos = re.lastIndex;
    if (m[1] !== undefined) uit.push({ soort: "getal", waarde: Number(m[1]) });
    else if (m[2] !== undefined) uit.push({ soort: "naam", waarde: m[2] });
    else if (m[3] !== undefined) uit.push({ soort: "teken", waarde: m[3] });
  }
  return uit;
}

/** Rekent een formule uit met de gegeven variabelen. Gooit bij onbekende namen of syntaxfouten. */
export function rekenFormule(formule: string, vars: Record<string, number>): number {
  const t = tokens(formule);
  let i = 0;

  const kijk = () => t[i];
  const neem = () => t[i++];

  function factor(): number {
    const tok = neem();
    if (!tok) throw new Error(`Formule eindigt onverwacht: "${formule}"`);
    if (tok.soort === "getal") return tok.waarde;
    if (tok.soort === "naam") {
      if (!(tok.waarde in vars)) throw new Error(`Onbekende variabele "${tok.waarde}" in "${formule}"`);
      return vars[tok.waarde];
    }
    if (tok.waarde === "-") return -factor();
    if (tok.waarde === "(") {
      const v = som();
      const sluit = neem();
      if (!sluit || sluit.waarde !== ")") throw new Error(`Haakje niet gesloten in "${formule}"`);
      return v;
    }
    throw new Error(`Onverwacht "${tok.waarde}" in "${formule}"`);
  }

  function product(): number {
    let v = factor();
    for (let tok = kijk(); tok && tok.soort === "teken" && (tok.waarde === "*" || tok.waarde === "/"); tok = kijk()) {
      neem();
      const r = factor();
      v = tok.waarde === "*" ? v * r : v / r;
    }
    return v;
  }

  function som(): number {
    let v = product();
    for (let tok = kijk(); tok && tok.soort === "teken" && (tok.waarde === "+" || tok.waarde === "-"); tok = kijk()) {
      neem();
      const r = product();
      v = tok.waarde === "+" ? v + r : v - r;
    }
    return v;
  }

  const uitkomst = som();
  if (i < t.length) throw new Error(`Overbodige tekens in "${formule}"`);
  if (!Number.isFinite(uitkomst)) throw new Error(`Formule geeft geen eindig getal: "${formule}"`);
  return uitkomst;
}
