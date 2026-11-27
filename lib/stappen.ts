// Eén stappenmodel voor de hele site (Werkwijze toont het volledig, Methodiek verwijst ernaar). Houd gelijk met
// docs/methodiek.md hoofdstuk 7. Na elke stap controleren het bronscript en de toetser het werk.
export const STAPPEN: { titel: string; kort: string; tekst: string }[] = [
  {
    titel: "Verkennen en meten",
    kort: "Wat speelt er, en hoe staat Nederland ervoor?",
    tekst:
      "Per thema zoekt de onderzoeker eerst welke problemen mensen zelf noemen en welke oplossingen experts, uitvoerders en het buitenland zien. Daarna legt hij vast wat er gemeten wordt: onderdelen, meetbare doelen, hoe Nederland er nu voor staat en waar het beste en zwakste deel van Europa zit.",
  },
  {
    titel: "Alle opties verzamelen",
    kort: "Kabinet, alle partijen, planbureaus, buitenland en ingestuurde ideeën.",
    tekst:
      "Per onderdeel: wat doet het kabinet nu, en welke andere maatregelen liggen er, van alle partijen in de Tweede Kamer, planbureaus, adviesraden, het buitenland en het ideeënregister. Ook het sterkste argument van elke politieke stroming wordt opgeschreven. Toetsbare argumenten uit het publieke debat komen hierbij, zonder de afzender.",
  },
  {
    titel: "Neutraal herschrijven",
    kort: "Elke maatregel in hetzelfde format, zonder partijnaam.",
    tekst:
      "De hoofdagent schrijft elke maatregel opnieuw op in een vast format: wat, voor wie, hoeveel, wat kost het. Zonder partijnaam en zonder politieke woordkeus.",
  },
  {
    titel: "Blind beoordelen",
    kort: "Drie rondes plus een omgekeerde test, zonder te weten van wie iets komt.",
    tekst:
      "Drie aparte beoordelingsrondes schatten de effecten in, zonder te weten van wie een maatregel komt of of het huidig beleid is. Een vierde ronde test dezelfde maatregelen in omgekeerde politieke bewoordingen.",
  },
  {
    titel: "Rekenen",
    kort: "Een rekenmodel, geen mens of AI, kiest het beste pakket.",
    tekst:
      "Het rekenmodel vergelijkt huidig beleid met alle combinaties van maatregelen, inclusief kosten. Het voorstel wijkt alleen af van het huidige beleid als het met ruime marge beter uitkomt. Daarna wordt gecontroleerd of de uitkomst blijft staan bij andere redelijke keuzes.",
  },
  {
    titel: "Toetsen",
    kort: "Bronscript en een onafhankelijke toetser keuren goed of af.",
    tekst:
      "Eerst controleert het bronscript alle citaten, daarna beoordeelt de toetser het geheel. Na twee afgekeurde herstelrondes wordt een onderdeel niet gepubliceerd, met de reden erbij.",
  },
  {
    titel: "Uitleggen",
    kort: "In gewone taal: wat verandert, wie gaat vooruit, wie levert in.",
    tekst:
      "De hoofdagent schrijft de uitkomst in gewone taal op: wat verandert er, wie gaat erop vooruit en wie levert in. De toetser controleert of die tekst klopt met de berekening.",
  },
];
