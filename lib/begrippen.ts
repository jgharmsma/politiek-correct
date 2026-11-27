// Eén bron voor alle begrippen en afkortingen op de site (pagina /begrippen en component Term).
// Uitleg in B1-taal: korte zinnen, gewone woorden. Houd de schaalbegrippen gelijk met app/components/scoretaal.tsx.

export type Begrip = { id: string; term: string; uitleg: string; soort: "schaal" | "methode" | "afkorting" | "regeling" };

export const BEGRIPPEN: Begrip[] = [
  // De drie schalen
  {
    id: "stand",
    term: "Stand van Nederland",
    soort: "schaal",
    uitleg:
      "Hoe Nederland er nu voor staat op één meetpunt, op een schaal van 0 tot 100. Hoger is beter. 0 is ongeveer het niveau van de zwakste landen of jaren, 100 dat van de beste.",
  },
  {
    id: "verbeterruimte",
    term: "Verbeterruimte",
    soort: "schaal",
    uitleg:
      "Hoeveel beter het beste beleid dat de AI vond uitpakt dan het huidige beleid. We tonen het als meter in vier stappen: van geen aantoonbaar beter beleid tot veel beter beleid, met daaronder wat er concreet verandert. Achter de meter zit een puntentotaal zonder maximum; dat is geen rapportcijfer.",
  },
  {
    id: "effect-per-groep",
    term: "Effect per groep",
    soort: "schaal",
    uitleg:
      "Of een groep er door een maatregel of door het hele voorstel op vooruit of achteruit gaat, in vijf stappen: sterk achteruit, achteruit, geen verschil, vooruit, sterk vooruit.",
  },
  // Methode
  {
    id: "marge",
    term: "Marge",
    soort: "methode",
    uitleg:
      "De onzekerheid rond een getal. We rekenen het voorstel duizenden keren door met iets andere aannames. De marge loopt van de 10% laagste tot de 10% hoogste uitkomsten.",
  },
  {
    id: "voorzichtige-schatting",
    term: "Voorzichtige schatting",
    soort: "methode",
    uitleg:
      "Een tweede, strengere berekening van de verbeterruimte, met nieuwe trekkingen en een korting voor toeval. De woorden klein, beperkt, duidelijk en veel beter zijn op deze schatting gebaseerd.",
  },
  {
    id: "aantoonbaar",
    term: "Aantoonbaar",
    soort: "methode",
    uitleg:
      "Het voorstel is ook op de gemeten cijfers alleen, zonder kosten en bijeffecten, met voldoende zekerheid beter dan het huidige beleid.",
  },
  {
    id: "robuust",
    term: "Robuust",
    soort: "methode",
    uitleg:
      "Met een andere meetlat of zonder één van de cijfers blijft het voorstel beter, en blijft minstens de helft van de wijzigingen gelijk.",
  },
  {
    id: "gevoelig",
    term: "Gevoelig voor keuzes",
    soort: "methode",
    uitleg:
      "Het tegenovergestelde van robuust: met een andere meetlat of zonder één van de cijfers verandert het voorstel merkbaar. Lees het dan als één van de verdedigbare richtingen.",
  },
  {
    id: "bijeffecten",
    term: "Bijeffecten",
    soort: "methode",
    uitleg:
      "Gevolgen buiten de meetpunten van een onderdeel, zoals regeldruk, gezondheid of de woningmarkt. Het zijn onderbouwde schattingen van richting en grootte, geen metingen.",
  },
  {
    id: "kennislacune",
    term: "Kennislacune",
    soort: "methode",
    uitleg: "Iets wat we willen meten, maar waarvoor geen goed cijfer of onderzoek bestaat. We schrijven dat op in plaats van het in te vullen.",
  },
  {
    id: "harde-regel",
    term: "Harde regel",
    soort: "methode",
    uitleg:
      "Een grens die het rekenmodel nooit overschrijdt, ook niet als het getal beter wordt. Bijvoorbeeld: een kwetsbare groep mag er niet sterk op achteruit gaan.",
  },
  {
    id: "meetlat-eu",
    term: "EU-meetlat",
    soort: "methode",
    uitleg:
      "De schaal van 0 tot 100 vergeleken met de EU-landen: 0 is het niveau van het zwakste tiende van de landen, 100 dat van het beste tiende.",
  },
  {
    id: "procentpunt",
    term: "Procentpunt",
    soort: "methode",
    uitleg:
      "Het verschil tussen twee percentages. Van 10% naar 12% is 2 procentpunt meer. Dat is iets anders dan 2% meer.",
  },
  {
    id: "planbureau",
    term: "Planbureau",
    soort: "methode",
    uitleg:
      "Een onafhankelijk onderzoeksinstituut van de overheid dat beleid doorrekent: het CPB (economie), het PBL (leefomgeving) en het SCP (sociaal en cultureel).",
  },
  // Afkortingen van instanties en onderzoek
  { id: "cpb", term: "CPB", soort: "afkorting", uitleg: "Centraal Planbureau. Rekent uit wat beleid doet met de economie, de koopkracht en de overheidsfinanciën." },
  { id: "scp", term: "SCP", soort: "afkorting", uitleg: "Sociaal en Cultureel Planbureau. Onderzoekt hoe het met mensen in Nederland gaat." },
  { id: "cbs", term: "CBS", soort: "afkorting", uitleg: "Centraal Bureau voor de Statistiek. Verzamelt de officiële cijfers over Nederland." },
  {
    id: "ibo",
    term: "IBO",
    soort: "afkorting",
    uitleg: "Interdepartementaal beleidsonderzoek. Ambtenaren van meerdere ministeries zetten samen beleidsopties op een rij, met wat ze kosten en opleveren.",
  },
  { id: "uwv", term: "UWV", soort: "afkorting", uitleg: "Uitvoeringsinstituut Werknemersverzekeringen. Voert onder meer de WW en de arbeidsongeschiktheidsuitkeringen uit." },
  { id: "abf", term: "ABF", soort: "afkorting", uitleg: "ABF Research, een onderzoeksbureau dat onder meer het woningtekort berekent voor de overheid." },
  { id: "eu", term: "EU", soort: "afkorting", uitleg: "Europese Unie, de 27 lidstaten." },
  { id: "anbo-pcob", term: "ANBO-PCOB", soort: "afkorting", uitleg: "Belangenvereniging van ouderen." },
  // Regelingen
  { id: "aow", term: "AOW", soort: "regeling", uitleg: "Algemene Ouderdomswet: het basispensioen van de overheid vanaf de AOW-leeftijd." },
  {
    id: "aio",
    term: "AIO",
    soort: "regeling",
    uitleg: "Aanvullende inkomensvoorziening ouderen: een aanvulling voor mensen met een onvolledige AOW en weinig ander inkomen.",
  },
  { id: "wia", term: "WIA", soort: "regeling", uitleg: "Wet werk en inkomen naar arbeidsvermogen: de regeling voor wie langer dan twee jaar ziek is. Bestaat uit de WGA en de IVA." },
  { id: "wga", term: "WGA", soort: "regeling", uitleg: "Regeling werkhervatting gedeeltelijk arbeidsgeschikten: het deel van de WIA voor wie nog deels kan werken." },
  { id: "iva", term: "IVA", soort: "regeling", uitleg: "Inkomensvoorziening volledig arbeidsongeschikten: het deel van de WIA voor wie volledig en duurzaam niet kan werken." },
  { id: "wao", term: "WAO", soort: "regeling", uitleg: "Wet op de arbeidsongeschiktheidsverzekering: de oude regeling van vóór de WIA, voor mensen die vóór 2004 ziek werden." },
  { id: "waz", term: "WAZ", soort: "regeling", uitleg: "Wet arbeidsongeschiktheidsverzekering zelfstandigen: een oude regeling voor zelfstandigen, gestopt in 2004." },
  { id: "rvu", term: "RVU", soort: "regeling", uitleg: "Regeling voor vervroegde uittreding: een tijdelijke regeling om eerder te stoppen met werken, vooral bij zwaar werk." },
  { id: "ww", term: "WW", soort: "regeling", uitleg: "Werkloosheidswet: een tijdelijke uitkering na baanverlies." },
  { id: "huurtoeslag", term: "Huurtoeslag", soort: "regeling", uitleg: "Een bijdrage van de overheid in de huur voor huurders met een laag inkomen." },
  {
    id: "huurpunten",
    term: "Huurpunten (WWS)",
    soort: "regeling",
    uitleg: "Het woningwaarderingsstelsel geeft een huurwoning punten voor grootte, energielabel en voorzieningen. De punten bepalen de maximale huur.",
  },
  {
    id: "eigenwoningforfait",
    term: "Eigenwoningforfait",
    soort: "regeling",
    uitleg: "Een klein percentage van de WOZ-waarde dat een huiseigenaar bij het inkomen moet optellen voor de belasting.",
  },
  {
    id: "huursomgrens",
    term: "Huursomgrens",
    soort: "regeling",
    uitleg: "De grens voor hoeveel een woningcorporatie de huren in totaal mag laten stijgen in een jaar.",
  },
  { id: "woz", term: "WOZ-waarde", soort: "regeling", uitleg: "De waarde van een woning volgens de gemeente, gebruikt voor belastingen." },
];

const PER_ID = new Map(BEGRIPPEN.map((b) => [b.id, b]));

export function begrip(id: string): Begrip {
  const b = PER_ID.get(id);
  if (!b) throw new Error(`Onbekend begrip ${id}; voeg het toe aan lib/begrippen.ts`);
  return b;
}
