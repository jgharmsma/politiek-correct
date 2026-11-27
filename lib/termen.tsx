// Begrippen in lopende tekst uit de data (publiekstekst) automatisch voorzien van uitleg, alleen bij het eerste voorkomen per pagina.
import { Fragment, type ReactNode } from "react";
import { Term } from "@/app/components/Term";

// Afkortingen: hoofdlettergevoelig. Woorden: niet hoofdlettergevoelig.
const AFKORTINGEN: Record<string, string> = {
  AOW: "aow", AIO: "aio", WGA: "wga", IVA: "iva", WIA: "wia", WAO: "wao", WAZ: "waz", RVU: "rvu", WW: "ww",
  CBS: "cbs", SCP: "scp", CPB: "cpb", IBO: "ibo", UWV: "uwv", ABF: "abf", WOZ: "woz", WWS: "huurpunten",
};
const WOORDEN: Record<string, string> = {
  huurtoeslag: "huurtoeslag", eigenwoningforfait: "eigenwoningforfait", huursomgrens: "huursomgrens", procentpunt: "procentpunt",
  planbureau: "planbureau", planbureaus: "planbureau", kennislacune: "kennislacune", bijeffecten: "bijeffecten", huurpunten: "huurpunten",
};
const PATROON = new RegExp(
  `\\b(${Object.keys(AFKORTINGEN).join("|")})\\b|\\b(${Object.keys(WOORDEN).join("|")})\\b`,
  "gi",
);

/** Geeft een functie die tekst verrijkt; elk begrip krijgt alleen de eerste keer op de pagina een uitleg. */
export function maakTermen(alGezien: string[] = []) {
  const gezien = new Set(alGezien);
  return function verrijk(tekst: string): ReactNode {
    const delen: ReactNode[] = [];
    let vorige = 0;
    for (const m of tekst.matchAll(PATROON)) {
      const woord = m[0];
      const id = m[1] && AFKORTINGEN[woord] ? AFKORTINGEN[woord] : m[2] ? WOORDEN[woord.toLowerCase()] : undefined;
      if (!id || gezien.has(id)) continue;
      gezien.add(id);
      delen.push(tekst.slice(vorige, m.index), <Term key={`${id}-${m.index}`} id={id} tekst={woord} />);
      vorige = m.index! + woord.length;
    }
    if (!delen.length) return tekst;
    delen.push(tekst.slice(vorige));
    return <Fragment>{delen}</Fragment>;
  };
}
