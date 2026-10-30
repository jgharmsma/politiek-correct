import { Thema } from "../types";

export const woningbeleid: Thema = {
  slug: "woningbeleid",
  naam: "Woningbeleid",
  score: 42,
  status: "Matig",
  tagline:
    "Nieuwbouwplannen blijven achter op de vraag; starters en lage inkomens worden het hardst geraakt.",
  aiAdvies:
    "Aanbeveling is een gefaseerde combinatiestrategie in drie sporen. Spoor 1 (0-12 maanden): stabiliseer woonlasten met huurprijsbescherming in het middensegment en strikte handhaving op excessieve huurverhogingen; dit geeft direct verlichting voor huurders met lage en middeninkomens. Spoor 2 (1-3 jaar): versnel structureel aanbod via rijksregie op prioritaire bouwlocaties, met harde voorkeur voor inbreiding rond OV-knooppunten en een minimumaandeel betaalbare woningen per project. Spoor 3 (parallel): voer verduurzaming door met een sociaal vangnet, zodat het label-D beleid niet leidt tot uitponding en verdringing van kwetsbare huishoudens. \n\nConcreet betekent dit: koppel verduurzamingsverplichtingen aan financiering en voorwaarden (subsidie/lening in ruil voor huurprijsplafond en instandhouding van verhuur), plus tijdelijke huurbescherming voor zittende huurders tijdens renovatie. Voor gemeenten is een uitvoeringspakket nodig met uniforme vergunningstermijnen, prioriteit voor projecten met hoge betaalbaarheidsimpact en transparante voortgangsrapportage per kwartaal. Voor corporaties en bouwers is voorspelbaarheid cruciaal: meerjarige programmering, standaardisatie van bouwconcepten en vroegtijdige afstemming op netcapaciteit en stikstofruimte. \n\nBelangrijkste risico's zijn juridische vertraging, capaciteitstekorten in de bouwketen en afname van particulier huuraanbod door lagere rendementen. Daarom is het advies om beleid niet als losse maatregel, maar als samenhangend pakket te implementeren met vooraf vastgelegde stoplichten: wanneer uitponding stijgt of wachttijden oplopen, moeten compenserende maatregelen automatisch opschalen. Zo wordt korte termijn betaalbaarheid gecombineerd met langetermijn uitbreiding van het woningaanbod en klimaatdoelen, zonder dat kwetsbare groepen de transitiekosten dragen.",
  subthemas: [
    {
      id: "betaalbaarheid-huurprijzen",
      nummer: "6.1",
      naam: "Betaalbaarheid en huurprijzen",
      beschrijving:
        "Huurprijzen in de vrije sector zijn de afgelopen tien jaar sneller gestegen dan inflatie en loonontwikkeling. Het middeninkomen valt structureel tussen wal en schip: te veel voor sociale huur, te weinig voor de vrije sector.",
      beleidsvraagstukken: [
        "Tot welk inkomensniveau moet huurprijsbescherming gelden?",
        "Leidt huurprijsregulering tot minder investeringen door verhuurders en dus minder aanbod?",
        "Hoe verhoudt huurtoeslag zich tot de werkelijke huurprijsontwikkeling?",
        "Wat is het effect van uitponding (verhuurders verkopen woningen) op het huurbestand?",
      ],
      beschikbareMaatregelen: [
        "Uitbreiding WWS-puntenstelsel naar volledig middensegment (reeds deels ingevoerd)",
        "Afschaffing of verlaging van huurtoeslag boven bepaalde huurgrens",
        "Maximering van jaarlijkse huurverhoging aan inflatie of loonontwikkeling",
        "Verplichte huurregistratie en actieve handhaving via gemeenten",
        "Aankoop van huurwoningen door corporaties om uitponding te beperken",
      ],
      geanalyseerdeMaatregel: {
        id: "huurprijsbescherming-middensegment",
        naam: "Huurprijsbescherming middensegment",
        geanalyseerdVariant: "Uitbreiding huurprijsbescherming middensegment",
        groepsScores: [
          {
            groepId: "huurders_laag",
            score: "++",
            toelichting: "Directe bescherming tegen huurstijging",
          },
          {
            groepId: "huurders_midden",
            score: "++",
            toelichting: "Kern van de doelgroep, directe kostenverlaging",
          },
          {
            groepId: "woningzoekenden",
            score: "+",
            toelichting: "Lagere instapkosten, risico op minder aanbod",
          },
          {
            groepId: "uitkeringsgerechtigden",
            score: "+",
            toelichting: "Indirect voordeel via lagere woonlasten",
          },
          {
            groepId: "particuliere_verhuurders",
            score: "--",
            toelichting:
              "Rendement daalt, prikkel om te verkopen neemt toe",
          },
          {
            groepId: "corporaties",
            score: "+",
            toelichting: "Gelijker speelveld",
          },
          {
            groepId: "bouwbedrijven",
            score: "-",
            toelichting:
              "Minder nieuwbouwinvesteringen door lager rendement",
          },
          {
            groepId: "gemeenten",
            score: "0",
            toelichting: "Beperkt effect, wel uitvoeringsdruk handhaving",
          },
          {
            groepId: "rijksoverheid",
            score: "0",
            toelichting: "Beperkte budgettaire impact",
          },
          {
            groepId: "toekomstige_generaties",
            score: "?",
            toelichting: "Afhankelijk van effect op nieuwbouwvolume",
          },
          {
            groepId: "natuur_leefomgeving",
            score: "0",
            toelichting: "Geen direct effect",
          },
        ],
        klimaatScore: "0",
        klimaatToelichting:
          "Neutraal direct effect. Indirect positief als hogere bezettingsgraad van bestaande woningen leidt tot minder druk op nieuwbouw in kwetsbare gebieden.",
        uitvoerbaarheid: "Midden",
        tijdshorizon: "Kort",
        databeschikbaarheid: "Hoog",
        kwetsbaarheidsvlag: false,
        totaalscore: 4,
      },
    },

    {
      id: "woningaanbod-nieuwbouw",
      nummer: "6.2",
      naam: "Woningaanbod en nieuwbouw",
      beschrijving:
        "Nederland heeft een structureel tekort van naar schatting 400.000 woningen (Primos 2024). De bouwproductie ligt al jaren onder de benodigde 100.000 woningen per jaar.",
      beleidsvraagstukken: [
        "Hoe doorbreek je de impasse tussen bouwambities en stikstofwetgeving?",
        "Moeten gemeenten verplicht worden om bouwlocaties aan te wijzen en te ontwikkelen?",
        "Welke rol speelt rijksregie versus gemeentelijke autonomie?",
        "Hoe houd je nieuwbouw betaalbaar terwijl bouwkosten structureel stijgen?",
        "Wat is het effect van tijdelijke woonvormen (flexwoningen) op het tekort?",
      ],
      beschikbareMaatregelen: [
        "Rijksregie op bouwlocaties: nationale aanwijzing die gemeenten niet kunnen blokkeren",
        "Bouwplicht bij bestemmingswijziging: bouwen binnen X jaar",
        "Versneld vergunningenproces: maximum doorlooptijd 8 weken",
        "Inzet van flexwoningen en modulaire bouw als snelle aanvulling",
        "Nationaal bouwfonds voor voorfinanciering van infrastructuur",
      ],
      geanalyseerdeMaatregel: {
        id: "rijksregie-bouwlocaties",
        naam: "Rijksregie bouwlocaties",
        geanalyseerdVariant: "Rijksregie op bouwlocaties",
        groepsScores: [
          {
            groepId: "woningzoekenden",
            score: "++",
            toelichting: "Meer aanbod verbetert kansen direct",
          },
          {
            groepId: "huurders_midden",
            score: "+",
            toelichting: "Meer aanbod verlicht druk vrije sector",
          },
          {
            groepId: "huurders_laag",
            score: "+",
            toelichting: "Indirect via doorstroming",
          },
          {
            groepId: "bouwbedrijven",
            score: "++",
            toelichting: "Meer opdrachten, langere planningshorizon",
          },
          {
            groepId: "corporaties",
            score: "+",
            toelichting: "Meer locaties voor sociale nieuwbouw",
          },
          {
            groepId: "gemeenten",
            score: "-",
            toelichting: "Verlies autonomie ruimtelijke ordening",
          },
          {
            groepId: "particuliere_verhuurders",
            score: "0",
            toelichting: "Neutraal kort termijn",
          },
          {
            groepId: "rijksoverheid",
            score: "+",
            toelichting: "Voortgang woningbouwdoelstelling",
          },
          {
            groepId: "toekomstige_generaties",
            score: "++",
            toelichting: "Structureel groter aanbod",
          },
          {
            groepId: "natuur_leefomgeving",
            score: "-",
            toelichting: "Bouwen op nieuwe locaties kost groen",
          },
          {
            groepId: "koopwoningeigenaren",
            score: "?",
            toelichting: "Mogelijk lichte prijsdruk",
          },
        ],
        klimaatScore: "+",
        klimaatToelichting:
          "Negatief bij bouwen op greenfields. Positief als rijksregie prioriteit geeft aan inbreidingslocaties en energieneutrale woningbouw. Klimaatimpact is sterk afhankelijk van locatiekeuze.",
        uitvoerbaarheid: "Laag",
        tijdshorizon: "Lang",
        databeschikbaarheid: "Midden",
        kwetsbaarheidsvlag: false,
        totaalscore: 8,
      },
    },

    {
      id: "grondbeleid-gemeenten",
      nummer: "6.3",
      naam: "Grondbeleid en gemeenten",
      beschrijving:
        "Grondprijzen zijn een van de grootste kostendrijvers in woningbouw. Het ontbreken van een nationaal grondbeleid leidt tot grote regionale verschillen en speculatie.",
      beleidsvraagstukken: [
        "Moeten gemeenten verplicht worden grond tegen kostprijs te verkopen voor sociale woningbouw?",
        "Hoe voorkom je dat stijgende grondprijzen alle bouwwinst opslokken?",
        "Welke rol speelt grondspeculatie door private partijen in het tekort?",
        "Hoe financier je gemeentelijke grondaankopen zonder de staatsschuld te verhogen?",
      ],
      beschikbareMaatregelen: [
        "Nationale grondbank: rijksoverheid koopt strategische locaties aan",
        "Planbatenheffing: overheid roomt waardestijging af bij bestemmingswijziging",
        "Zelfrealisatiedwang: grondeigenaar verplicht te bouwen of te verkopen",
        "Verplichte erfpacht op gemeentelijke grond voor sociale en middenhuur",
        "Transparantieplicht grondtransacties: alle grondverkopen publiek inzichtelijk",
      ],
      geanalyseerdeMaatregel: {
        id: "planbatenheffing",
        naam: "Planbatenheffing",
        geanalyseerdVariant: "Planbatenheffing bij bestemmingswijziging",
        groepsScores: [
          {
            groepId: "woningzoekenden",
            score: "+",
            toelichting: "Lagere grondkosten, lagere woningprijzen",
          },
          {
            groepId: "gemeenten",
            score: "++",
            toelichting: "Extra inkomsten voor publieke voorzieningen",
          },
          {
            groepId: "rijksoverheid",
            score: "+",
            toelichting:
              "Minder subsidies nodig, eerlijker verdeling",
          },
          {
            groepId: "bouwbedrijven",
            score: "-",
            toelichting: "Lagere marge op grondposities",
          },
          {
            groepId: "grondeigenaren",
            score: "--",
            toelichting: "Directe inkomstenderving",
          },
          {
            groepId: "corporaties",
            score: "+",
            toelichting: "Goedkopere grondverwerving",
          },
          {
            groepId: "huurders_laag",
            score: "+",
            toelichting: "Meer middelen voor sociale bouw",
          },
          {
            groepId: "toekomstige_generaties",
            score: "+",
            toelichting: "Minder speculatiecyclus",
          },
          {
            groepId: "natuur_leefomgeving",
            score: "0",
            toelichting: "Neutraal",
          },
        ],
        klimaatScore: "0",
        klimaatToelichting:
          "Positief als heffingsopbrengsten worden ingezet voor klimaatadaptieve inrichting. Neutraal als opbrengst naar algemene middelen gaat.",
        uitvoerbaarheid: "Laag",
        tijdshorizon: "Middellang",
        databeschikbaarheid: "Midden",
        kwetsbaarheidsvlag: false,
        totaalscore: 4,
      },
    },

    {
      id: "duurzaamheid-woningvoorraad",
      nummer: "6.4",
      naam: "Duurzaamheid woningvoorraad",
      beschrijving:
        "Ruim 2 miljoen Nederlandse woningen hebben nog energielabel D of lager. Verduurzaming is zowel een klimaatopgave als een woonlastenopgave: slecht geinsuleerde woningen leiden tot hoge energierekeningen die kwetsbare huishoudens het hardst treffen.",
      beleidsvraagstukken: [
        "Wie draagt de kosten van verduurzaming: eigenaar, huurder of overheid?",
        "Hoe voorkom je dat verduurzaming leidt tot hogere huurprijzen?",
        "Is een verbod op verhuur van slecht geinsuleerde woningen uitvoerbaar?",
        "Hoe organiseer je voldoende installatiecapaciteit voor warmtepompen en isolatie?",
      ],
      beschikbareMaatregelen: [
        "Verhuurverbod woningen onder energielabel D vanaf 2030 (reeds aangekondigd, uitvoering onzeker)",
        "Nationale isolatiesubsidie voor eigenaar-bewoners met laag inkomen",
        "Splitsingswet: verhuurder mag kosten niet doorbelasten zonder toestemming",
        "Collectieve aanpak per wijk via gemeenten",
        "Groene hypotheek met lagere rente voor energiezuinige woningen",
      ],
      geanalyseerdeMaatregel: {
        id: "verhuurverbod-label-d",
        naam: "Verhuurverbod label D",
        geanalyseerdVariant: "Verhuurverbod woningen onder label D",
        groepsScores: [
          {
            groepId: "huurders_laag",
            score: "+",
            toelichting:
              "Lagere energierekening, betere woningkwaliteit, maar risico op verdrijving als verhuurder verkoopt",
          },
          {
            groepId: "huurders_midden",
            score: "+",
            toelichting:
              "Zelfde voordelen, minder kwetsbaar voor verdrijving",
          },
          {
            groepId: "woningzoekenden",
            score: "-",
            toelichting:
              "Uitponding vermindert huurbestand",
          },
          {
            groepId: "particuliere_verhuurders",
            score: "--",
            toelichting:
              "Hoge investeringskosten, risico gedwongen verkoop",
          },
          {
            groepId: "corporaties",
            score: "-",
            toelichting: "Grote investeringsopgave",
          },
          {
            groepId: "installateurs",
            score: "++",
            toelichting: "Enorme vraag naar isolatiewerkzaamheden",
          },
          {
            groepId: "rijksoverheid",
            score: "?",
            toelichting:
              "Klimaatwinst, handhavingskosten hoog",
          },
          {
            groepId: "toekomstige_generaties",
            score: "++",
            toelichting: "Structureel lagere energievraag",
          },
          {
            groepId: "natuur_leefomgeving",
            score: "++",
            toelichting: "Directe CO2-reductie",
          },
          {
            groepId: "arbeidsongeschikten",
            score: "--",
            toelichting:
              "Hoog risico verdrijving door uitponding",
          },
        ],
        klimaatScore: "++",
        klimaatToelichting:
          "Sterk positief. Woningverduurzaming is een van de meest directe CO2-reductiemaatregelen en verlaagt tegelijk woonlasten.",
        uitvoerbaarheid: "Laag",
        tijdshorizon: "Lang",
        databeschikbaarheid: "Midden",
        kwetsbaarheidsvlag: true,
        kwetsbaarheidsNotitie:
          "Hoog risico op onevenredig negatief effect voor kwetsbare huurders via uitponding. Vereist aanvullende vangnetbepaling.",
        kennislacunes: ["rijksoverheid"],
        totaalscore: 2,
      },
    },

    {
      id: "dakloosheid-sociale-huisvesting",
      nummer: "6.5",
      naam: "Dakloosheid en sociale huisvesting",
      beschrijving:
        "Nederland telt naar schatting 30.000 daklozen (CBS 2023), waarvan een groeiend deel arbeidsmigranten en jongeren. De wachtlijst voor sociale huur bedraagt in grote steden gemiddeld 10 tot 15 jaar.",
      beleidsvraagstukken: [
        "Hoe doorbreek je de wachtlijstproblematiek zonder het systeem voor zittende huurders te ondermijnen?",
        "Welke verantwoordelijkheid heeft de rijksoverheid versus gemeenten bij dakloosheid?",
        "Hoe ga je om met dakloosheid als gevolg van uithuiszetting door schulden?",
        "Is Housing First schaalbaar als aanpak?",
      ],
      beschikbareMaatregelen: [
        "Housing First opschaling: directe woonruimte zonder voorwaarden",
        "Uithuiszettingsverbod bij huurschuld kleiner dan drie maanden",
        "Nationale dakloosheidsnorm: elke gemeente verplicht opvangcapaciteit",
        "Doorstroomwoningen: tijdelijke woonruimte tussen opvang en reguliere huur",
        "Schuldsanering als toegangspoort: vroeg ingrijpen bij huurachterstanden",
      ],
      geanalyseerdeMaatregel: {
        id: "housing-first-opschaling",
        naam: "Housing First opschaling",
        geanalyseerdVariant: "Housing First opschaling",
        groepsScores: [
          {
            groepId: "daklozen_kwetsbaar",
            score: "++",
            toelichting:
              "Directe verbetering levenssituatie, bewezen effectief",
          },
          {
            groepId: "uitkeringsgerechtigden",
            score: "+",
            toelichting: "Minder concurrentie opvangcircuit",
          },
          {
            groepId: "gemeenten",
            score: "+",
            toelichting:
              "Lagere maatschappelijke kosten op termijn",
          },
          {
            groepId: "rijksoverheid",
            score: "+",
            toelichting: "Kosteneffectief op lange termijn",
          },
          {
            groepId: "woningzoekenden",
            score: "-",
            toelichting: "Extra druk op krappe sociale huurvoorraad",
          },
          {
            groepId: "huurders_laag",
            score: "-",
            toelichting:
              "Mogelijke verlenging wachttijd sociale huur",
          },
          {
            groepId: "corporaties",
            score: "0",
            toelichting:
              "Beheersbaar mits begeleiding georganiseerd",
          },
          {
            groepId: "toekomstige_generaties",
            score: "+",
            toelichting: "Doorbreken generatiearmoede",
          },
        ],
        klimaatScore: "0",
        klimaatToelichting:
          "Neutraal direct effect. Indirect positief via betere benutting bestaande woningvoorraad.",
        uitvoerbaarheid: "Midden",
        tijdshorizon: "Middellang",
        databeschikbaarheid: "Hoog",
        kwetsbaarheidsvlag: false,
        totaalscore: 5,
      },
    },
  ],
};
