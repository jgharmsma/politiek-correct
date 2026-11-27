// Zoekgerichte titels en gestructureerde gegevens per thema en onderdeel (SEO, 27-11). De H1 op de pagina blijft de
// publieksnaam; de titel in de zoekresultaten sluit aan op de vraag die mensen intypen. Neutraal geformuleerd: geen
// uitkomst in de titel.
import { SITE_NAME, SITE_URL } from "./site";

export const THEMA_TITEL: Record<string, string> = {
  wonen: "Woonbeleid doorgerekend: huur, bouwen, kopen, verduurzamen en dakloosheid",
  bestaanszekerheid: "Bestaanszekerheid doorgerekend: armoede, toeslagen, schulden, WIA en AOW",
};

export const ONDERDEEL_TITEL: Record<string, string> = {
  "betaalbaarheid-huur": "Huur betaalbaar maken: welk beleid werkt en wie betaalt",
  "woningbouw-aanbod": "Woningtekort aanpakken: welk bouwbeleid werkt beter",
  "koopmarkt-starters": "Starters op de koopmarkt: welk beleid helpt en wie betaalt",
  "verduurzaming-woningvoorraad": "Woningen verduurzamen: welk beleid werkt en wat kost het",
  "dakloosheid-sociale-huur": "Dakloosheid en sociale huur: welk beleid werkt beter",
  "minimuminkomen-armoede": "Armoede verminderen: welk inkomensbeleid werkt beter",
  toeslagenstelsel: "Toeslagen hervormen: welk alternatief werkt beter",
  schulden: "Problematische schulden: welk schuldenbeleid werkt beter",
  arbeidsongeschiktheid: "WIA en arbeidsongeschiktheid: welk beleid werkt beter",
  "aow-ouderen": "AOW en armoede onder ouderen: welk beleid werkt beter",
};

type Kruimel = { naam: string; pad: string };

function kruimelpad(kruimels: Kruimel[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: kruimels.map((k, i) => ({ "@type": "ListItem", position: i + 1, name: k.naam, item: `${SITE_URL}${k.pad}` })),
  };
}

const UITGEVER = { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL };

/** Article en kruimelpad voor een onderdeelpagina. */
export function onderdeelSchema(o: { thema: string; themaNaam: string; subthema: string; naam: string; vraag: string; peildatum: string; methodiek: string }) {
  const pad = `/thema/${o.thema}/${o.subthema}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${SITE_URL}${pad}#analyse`,
        headline: o.naam,
        description: o.vraag,
        url: `${SITE_URL}${pad}`,
        inLanguage: "nl-NL",
        datePublished: o.peildatum,
        dateModified: o.peildatum,
        author: UITGEVER,
        publisher: UITGEVER,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: [o.themaNaam, o.naam],
        isBasedOn: `${SITE_URL}/methodiek`,
        version: `methodiek ${o.methodiek}`,
        image: `${SITE_URL}${pad}/opengraph-image`,
      },
      kruimelpad([
        { naam: "Home", pad: "/" },
        { naam: o.themaNaam, pad: `/thema/${o.thema}` },
        { naam: o.naam, pad },
      ]),
    ],
  };
}

/** CollectionPage en kruimelpad voor een themapagina. */
export function themaSchema(o: { thema: string; naam: string; intro: string; onderdelen: { subthema: string; naam: string }[] }) {
  const pad = `/thema/${o.thema}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}${pad}#thema`,
        name: o.naam,
        description: o.intro,
        url: `${SITE_URL}${pad}`,
        inLanguage: "nl-NL",
        publisher: UITGEVER,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        hasPart: o.onderdelen.map((s) => ({ "@type": "Article", name: s.naam, url: `${SITE_URL}${pad}/${s.subthema}` })),
      },
      kruimelpad([
        { naam: "Home", pad: "/" },
        { naam: o.naam, pad },
      ]),
    ],
  };
}

/** JSON veilig in een script-tag: geen "</script>" of HTML-commentaar mogelijk. */
export const jsonLd = (x: unknown) => JSON.stringify(x).replace(/</g, "\\u003c");
