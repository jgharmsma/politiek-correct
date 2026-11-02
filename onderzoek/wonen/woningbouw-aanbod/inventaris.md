# Inventaris Wonen: woningbouw en aanbod

Status in `inventaris.json`: concept. Peildatum: 31 oktober 2026. Onderzoeker: pc-onderzoeker (modus inventaris). Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's WON-1001 tot en met WON-1018, nog samen te voegen met `../bronnen.json`).

Afbakening: instrumenten die het woningaanbod vergroten of de productie, de plancapaciteit of de doorlooptijd van nieuwbouw en verbouw beïnvloeden. Het tekort en de overbewoning zijn de uitkomst van het subthema; die worden hier niet gescoord. Huurprijsinstrumenten uit de inventaris betaalbaarheid-huur (objectsubsidie middenhuur, overdrachtsbelasting van 8 naar 7 procent, optimalisatie van de Wet betaalbare huur, inkomensafhankelijke huur, vermogenstoets) staan hier niet opnieuw. De btw-verlaging naar 9 procent op nieuwbouw van sociale huur en middenhuur (`m-d66-btw9`) staat wel, omdat het een bouwkosteninstrument is. Die maatregel staat ook in de huurinventaris. Niet dubbel tellen bij de samenvoeging.

Kosten volgens methodiek 4.4, in miljoen euro per jaar (positief = kost geld):

- `budgettair`: effect op de overheidsbegroting, inclusief belastingderving en belastingopbrengst. Alleen voor dekking en het begrotingsoverzicht.
- `kosten`: maatschappelijke kosten. Extra overheidsuitgaven plus verplichte private kosten, min besparingen. Belastingen en heffingen zijn overdrachten en tellen niet in `kosten`. Een 0 met status `bron` staat er alleen als de bron laat zien dat het om een overdracht of een streefgetal zonder eigen uitgave gaat. Een besparing die niet in euro's is geraamd, is niet als negatief getal gezet.
- `kostenStatus`: `bron` als het bedrag uit een geopende bron volgt, `geschat` als na gericht zoeken geen raming is gevonden en de orde van grootte wel te schatten is (laag hoogstens de helft, hoog minstens het dubbele), `onbekend` als ook die orde ontbreekt. Bij `onbekend` zijn de bedragen `null`.

KiK-bedragen zijn intensiveringen in 2030 ten opzichte van het basispad van oktober 2025. Ze zijn geen stap bovenop de envelop van 7 miljard euro (2029-2035) van het kabinet-Jetten. Subsidievarianten van partijen, het IBO-bedrag van 250 tot 350 miljoen en de envelop zijn alternatieven, geen optelling.

## 1. Huidig beleid op de peildatum

Op 31 oktober 2026 regeert het minderheidskabinet-Jetten (D66, VVD, CDA). De Tweede Kamer telt 17 fracties, waarvan Volt een eenmansfractie is en Groep-Markuszower (7) en Groep-Keijzer (1) afsplitsingen zijn (WON-1007). D66 is met 26 zetels de grootste (WON-1007). NSC heeft geen zetels en geen eigen maatregel in deze inventaris.

De Wet versterking regie volkshuisvesting is op 1 juli 2026 in werking getreden. De begroting raamt structureel 56,2 miljoen euro voor gemeenten en 17,8 miljoen euro voor provincies (samen 74 miljoen, WON-1002). Het kabinet houdt vast aan 100.000 woningen per jaar (WON-1002, WON-1004). Voor 2029 tot en met 2035 is 7 keer 1 miljard euro extra overgeboekt vanaf de Aanvullende Post (WON-1002). De minister schrijft in het actieplan van 21 september 2026 dat met die middelen onder meer de realisatiestimulans en de woningbouwimpuls worden voortgezet (WON-1003; de brief heeft "onder ander").

Het coalitieakkoord noemt minstens 30 grootschalige locaties (WON-1001). Het actieplan voegt tien locaties toe aan 21 bestaande, samen 31, met meer dan 400.000 woningen in tien jaar. De eerste vijf zijn Leeuwarden, Deventer, Haarlem, Weert en Maastricht (WON-1003). 31 voldoet aan "minstens 30". Beide formuleringen staan in de bronnen; ze zijn niet tot één zin samengevoegd.

Verder op de peildatum, zonder aparte euroboeking naast de envelop: een landelijke aanpak beter benutten (10.000 tot 20.000 woningen per jaar), typegoedkeuring en het doel dat in 2030 de helft van de woningen uit een fabriek komt, één beroepsgang en een korter ontwerp- en vergunningtraject, schrappen van bovenwettelijke eisen, een betaalmix van twee derde betaalbaar bij nieuwe woondeals, voorkeursrecht en kostenverhaal, congestieneutraal aansluiten, huisvesting van arbeidsmigranten door de werkgever en van internationale studenten door de onderwijsinstelling, permanente bewoning van recreatiewoningen, eenvoudigere verkoop door corporaties, en woonvormen voor ouderen. Corporaties krijgen een ATAD-vrijstelling. Het actieplan noemt circa 28 miljard euro extra investeringscapaciteit. Dat is geen jaarlijkse belastingderving en is niet als jaarlast geboekt (WON-1003).

De Afdeling advisering van de Raad van State adviseerde in 2024 om de versnelde beroepsprocedure niet in de Wet versterking regie te zetten (WON-1010). Het coalitieakkoord houdt toch vast aan één beroepsgang. Het advies staat daarom als kandidaat tegenover het huidige beleid, niet als onderdeel ervan.

## 2. Kandidaatmaatregelen

50 maatregelen, waarvan 18 huidig beleid (`onderdeelHuidigBeleid: true`). Herkomst: kabinet en coalitieakkoord, de fracties met zetels die een programma of een KiK-fiche hebben, CPB (Keuzes in Kaart 2027-2030), het IBO Woningbouw en grond (2024), de Rli, de Afdeling advisering van de Raad van State, het EIB en het IPO. Geen buitenlandse primaire bron is in deze run geopend. Het IBO noemt de Duitse scheiding van bebouwde en onbebouwde grond als ontwerpaanwijzing; dat is geen aparte buitenlandmaatregel.

| ID | Maatregel | Herkomst | Huidig beleid | Kwadrant (markt-overheid / behoudend-vernieuwend) | Budgettair mln/jaar (band) | Maatschappelijk mln/jaar |
|---|---|---|---|---|---|---|
| `m-envelop-7mld` | Extra rijksmiddelen woningbouw, 1 miljard euro per jaar van 2029 tot en met 2035 | Kabinet-Jetten, begroting VRO 2027, Kabinet-Jetten, Actieplan Versnelling Woningbouw | ja | midden / behoudend | 1000 (1000 tot 1000) | 1000 (1000 tot 1000) |
| `m-wet-regie` | Uitvoering Wet versterking regie volkshuisvesting | Begroting VRO 2027 | ja | overheid / behoudend | 74 (74 tot 74) | 74 (74 tot 74) |
| `m-ngw-locaties` | Tien extra nationaal grootschalige woningbouwlocaties | Coalitieakkoord D66, VVD en CDA, Actieplan Versnelling Woningbouw | ja | overheid / vernieuwend | onbekend | onbekend |
| `m-beter-benutten` | Landelijke aanpak beter benutten: optoppen, splitsen, transformatie en woningdelen | Actieplan Versnelling Woningbouw, Coalitieakkoord, EIB, Raad voor de leefomgeving en infrastructuur | ja | midden / vernieuwend | onbekend | onbekend |
| `m-industrieel-bouwen` | Typegoedkeuring en fabrieksbouw: helft van de woningen uit een fabriek in 2030 | Actieplan Versnelling Woningbouw, Coalitieakkoord | ja | markt / vernieuwend | onbekend | onbekend |
| `m-procedures-versnellen` | Kortere procedures: één beroepsgang, parallel plannen, ontwerp- en vergunningtraject van 8 naar 4 jaar | Coalitieakkoord, Actieplan Versnelling Woningbouw | ja | midden / vernieuwend | onbekend | onbekend |
| `m-rvs-beroep-behouden` | Versnelde beroepsprocedure niet koppelen aan de woonwet; beroepsrecht in stand laten | Afdeling advisering Raad van State | nee | overheid / behoudend | onbekend | onbekend |
| `m-eisen-standaardiseren` | Bovenwettelijke bouweisen schrappen en het Besluit bouwwerken leefomgeving vereenvoudigen | Coalitieakkoord, Raad voor de leefomgeving en infrastructuur | ja | markt / behoudend | onbekend | onbekend |
| `m-betaalmix` | Bij nieuwe woondeals: twee derde betaalbaar, waarvan 30 procent sociale huur en 25 procent betaalbare koop | Coalitieakkoord, Interprovinciaal Overleg | ja | overheid / behoudend | onbekend | onbekend |
| `m-denk-betaalnorm` | Wettelijke mix: 50 procent sociaal, 40 procent betaalbaar midden, 10 procent hoger segment | DENK | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-grondbeleid-kabinet` | Sterker voorkeursrecht, grondfaciliteit en ruimer kostenverhaal | Coalitieakkoord, IBO Woningbouw en grond | ja | midden / vernieuwend | onbekend | onbekend |
| `m-inbrengwaarde` | Inbrengwaarde bij kostenverhaal baseren op de gebruikswaarde | IBO Woningbouw en grond | nee | midden / vernieuwend | onbekend | onbekend |
| `m-planbatenheffing` | Gemeentelijke planbatenheffing | IBO Woningbouw en grond, D66 (Keuzes in Kaart), CDA (Keuzes in Kaart), GroenLinks-PvdA (Keuzes in Kaart) | nee | overheid / vernieuwend | 0 (0 tot 0) | 0 (0 tot 0) |
| `m-grondwaardebelasting` | Belasting op de grondwaarde van percelen vanaf 1 miljoen euro | GroenLinks-PvdA (Keuzes in Kaart), IBO Woningbouw en grond | nee | overheid / vernieuwend | -1000 (-1000 tot -1000) | 0 (0 tot 0) |
| `m-leegstandsheffing` | Gemeentelijke leegstandsheffing of heffing op braakliggende grond | DENK | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-atad-corporaties` | Vrijstelling renteaftrekbeperking ATAD voor woningcorporaties | Actieplan Versnelling Woningbouw, DENK | ja | midden / behoudend | onbekend | 0 (0 tot 0) |
| `m-vpb-vrijstelling` | Volledige vrijstelling vennootschapsbelasting voor woningcorporaties | GroenLinks-PvdA (Keuzes in Kaart), Volt (Keuzes in Kaart) | nee | overheid / vernieuwend | 1300 (1300 tot 1300) | 0 (0 tot 0) |
| `m-cu-herbesteding` | Herbestedingsreserve in de vennootschapsbelasting voor woningcorporaties | ChristenUnie (Keuzes in Kaart) | nee | overheid / vernieuwend | 1000 (1000 tot 1000) | 0 (0 tot 0) |
| `m-d66-btw9` | Btw 9 procent op nieuwbouw van sociale huur en middenhuur | D66 (Keuzes in Kaart) | nee | midden / vernieuwend | 1400 (1400 tot 1400) | 0 (0 tot 0) |
| `m-vvd-realisatie` | Intensivering realisatiestimulans (VVD) | VVD (Keuzes in Kaart) | nee | midden / behoudend | 1200 (1200 tot 1200) | 1200 (1200 tot 1200) |
| `m-vvd-wbi` | Intensivering woningbouwimpuls (VVD) | VVD (Keuzes in Kaart) | nee | midden / behoudend | 600 (600 tot 600) | 600 (600 tot 600) |
| `m-ibo-realisatie` | Realisatiestimulans op de schaal van het IBO 2024: 2.500 tot 3.500 euro per woning | IBO Woningbouw en grond | nee | midden / behoudend | 300 (250 tot 350) | 300 (250 tot 350) |
| `m-d66-intensivering` | Intensivering woningbouw (D66), 2 miljard euro in 2030 | D66 (Keuzes in Kaart) | nee | midden / vernieuwend | 2000 (2000 tot 2000) | 2000 (2000 tot 2000) |
| `m-d66-grondfaciliteit` | Grondfaciliteit (D66): 300 miljoen euro in 2030, nul vanaf 2035 | D66 (Keuzes in Kaart) | nee | midden / vernieuwend | 300 (0 tot 300) | 300 (0 tot 300) |
| `m-cda-realisatie` | Realisatiestimulans (CDA) | CDA (Keuzes in Kaart) | nee | midden / behoudend | 400 (400 tot 400) | 400 (400 tot 400) |
| `m-cda-wbi` | Woningbouwimpuls (CDA) | CDA (Keuzes in Kaart) | nee | midden / behoudend | 300 (300 tot 300) | 300 (300 tot 300) |
| `m-cda-grondfaciliteit` | Grondfaciliteit (CDA): 200 miljoen euro in 2030, nul vanaf 2035 | CDA (Keuzes in Kaart) | nee | midden / vernieuwend | 200 (0 tot 200) | 200 (0 tot 200) |
| `m-cu-realisatie` | Realisatiestimulans (ChristenUnie), 1,9 miljard euro in 2030 | ChristenUnie (Keuzes in Kaart) | nee | midden / vernieuwend | 1900 (1900 tot 1900) | 1900 (1900 tot 1900) |
| `m-sgp-intensivering` | Intensivering woningbouw (SGP): 1 miljard in 2030, daarna 0,2 miljard structureel | SGP (Keuzes in Kaart), CPB | nee | midden / behoudend | 1000 (200 tot 1000) | 1000 (200 tot 1000) |
| `m-gl-intensivering` | Intensivering woningbouw (GroenLinks-PvdA): 0,4 miljard euro in 2030 | GroenLinks-PvdA (Keuzes in Kaart) | nee | midden / vernieuwend | 400 (400 tot 400) | 400 (400 tot 400) |
| `m-gl-rijksgrondbank` | Rijksgrondbank (GroenLinks-PvdA): 0,2 miljard euro | GroenLinks-PvdA (Keuzes in Kaart) | nee | overheid / vernieuwend | 200 (200 tot 200) | 200 (200 tot 200) |
| `m-gl-leningen` | Leningen aan corporaties: 30 procent van de stichtingskosten tegen 1 procent rente | GroenLinks-PvdA (Keuzes in Kaart) | nee | overheid / vernieuwend | -100 (-100 tot -100) | 0 (0 tot 0) |
| `m-gl-wsw` | Extra storting in het Waarborgfonds Sociale Woningbouw | GroenLinks-PvdA (Keuzes in Kaart) | nee | overheid / vernieuwend | 0 (0 tot 0) | 0 (0 tot 0) |
| `m-volt-subsidies` | Bundeling en intensivering van woningbouwsubsidies (Volt): 1 miljard euro | Volt (Keuzes in Kaart) | nee | midden / vernieuwend | 1000 (1000 tot 1000) | 1000 (1000 tot 1000) |
| `m-volt-tijdelijk` | Tijdelijke huisvesting (Volt): 0,3 miljard euro in 2030 | Volt (Keuzes in Kaart) | nee | markt / vernieuwend | 300 (300 tot 300) | 300 (300 tot 300) |
| `m-cu-biobased` | Norm: isolatie 50 procent biobased in 2030, overige bouwmaterialen 50 procent in 2035 | ChristenUnie (Keuzes in Kaart), Raad voor de leefomgeving en infrastructuur | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-sp-woonfonds` | Nationaal Woonfonds: 30 miljard euro bovenop bestaande investeringen | SP | nee | overheid / vernieuwend | 3000 (1500 tot 6000) | 3000 (1500 tot 6000), geschat |
| `m-denk-bouwbedrijf` | Rijksbouwbedrijf en Rijkswoningbouwfonds | DENK | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-pvv-crisisplan` | Nationaal crisisplan woningbouw, met 67.000 middenhuurwoningen via corporaties | PVV | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-ja21-bbp` | Woningbouwondersteuning van 0,5 procent van het bbp (JA21) | JA21, JA21 (Keuzes in Kaart), CPB | nee | midden / behoudend | onbekend | onbekend |
| `m-grip-migratie` | Grip op migratie om de woningvraag te beheersen | Coalitieakkoord | ja | overheid / vernieuwend | onbekend | onbekend |
| `m-ja21-migratieplafond` | Wettelijk verankerde migratieplafonds | JA21 | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-fvd-regels` | Klimaat- en stikstofregels schrappen die de woningbouw beknellen, en niet bouwen op natuur of landbouwgrond | Forum voor Democratie | nee | markt / behoudend | onbekend | onbekend |
| `m-netcongestie` | Congestienneutraal aansluiten van nieuwbouw | Actieplan Versnelling Woningbouw, Interprovinciaal Overleg | ja | midden / vernieuwend | onbekend | onbekend |
| `m-werkgever-huisvesting` | Werkgever huisvest arbeidsmigranten als de regio die woonruimte niet heeft | Coalitieakkoord, JA21 | ja | markt / vernieuwend | onbekend | onbekend |
| `m-onderwijs-huisvesting` | Onderwijsinstellingen verantwoordelijk voor huisvesting van internationale studenten | Coalitieakkoord | ja | midden / vernieuwend | onbekend | onbekend |
| `m-recreatie-permanent` | Permanente bewoning van recreatiewoningen mogelijk maken | Coalitieakkoord | ja | markt / behoudend | onbekend | onbekend |
| `m-verkoop-corporaties` | Eenvoudigere verkoop van corporatiewoningen | Coalitieakkoord | ja | markt / behoudend | onbekend | onbekend |
| `m-ouderenwoonvormen` | Nieuwe woonvormen voor ouderen: meer-generatiewoningen en hofjes | Coalitieakkoord, 50PLUS, Actieplan | ja | midden / behoudend | onbekend | onbekend |
| `m-doel-100000` | Vasthouden aan 100.000 woningen per jaar | Kamerbrief Primos en monitor, DENK, Forum voor Democratie | ja | overheid / behoudend | 0 (0 tot 0) | 0 (0 tot 0) |

### Kwadrant

Behoudend: voortbouwen op of terugkeren naar een bestaand instrument. Vernieuwend: een instrument dat Nederland nu niet heeft, of een stelselwijziging.

| | Behoudend | Midden | Vernieuwend |
|---|---|---|---|
| **Markt** | 4 (bovenwettelijke eisen schrappen, recreatiewoningen, verkoop corporaties, FvD-regels) | 0 | 3 (fabrieksbouw, tijdelijke huisvesting Volt, huisvesting door de werkgever) |
| **Midden** | 10 (envelop, ATAD, VVD- en CDA-stimulans en impuls, IBO-kalibratie, SGP, JA21 0,5 procent, ouderenwoonvormen) | 0 | 13 (beter benutten, procedures, grondbeleid kabinet, btw 9 procent, D66- en GL-subsidie, beide grondfaciliteiten, CU-stimulans, Volt-bundeling, netcongestie, onderwijshuisvesting) |
| **Overheid** | 4 (Wet regie, betaalmix, streefgetal 100.000, beroepsrecht behouden) | 0 | 16 (locaties, DENK-norm, planbaten, grondwaardebelasting, leegstandsheffing, vpb-vrijstelling, herbestedingsreserve, rijksgrondbank, leningen, Waarborgfonds, biobased-norm, woonfonds, rijksbouwbedrijf, crisisplan, grip op migratie, migratieplafond) |

Alle vier de hoeken zijn gedekt. Het midden van behoudend-vernieuwend is niet gebruikt: elk voorstel is bij een bestaande lijn of bij een nieuw instrument ingedeeld.

### Wat niet als aparte maatregel is opgenomen

- De doorbouwgarantie uit het IBO: genoemd als lopend onderzoek, zonder vormgeving.
- De publieke onrendabele top van meer dan 1,6 miljard euro per jaar (IPO, Rebel 2024). Dat is de bestaande behoefte bij meer dan de helft van de woningen, niet de meerkosten van de nieuwe betaalmix. Het bedrag staat in de toelichting van `m-betaalmix` en is niet geboekt.
- Kansrijk woonbeleid (2016) heeft geen hoofdstuk over nieuwbouwvolume. Niet geciteerd.
- De bijlage van vijftig acties bij het actieplan is niet in het geopende PDF van vijf pagina's opgenomen.
- Wenen als voorbeeld van een gemeentelijk bouwbedrijf is niet als feit overgenomen: geen primaire bron geopend.
- BBB: in Keuzes in Kaart geen aparte intensivering. Het CPB schrijft dat bij BBB, SGP en JA21 het woningaanbod min of meer gelijk blijft aan het basispad (WON-1005). Het conceptprogramma van BBB is niet regel voor regel geciteerd.
- PvdD: in het geopende ontwerpprogramma geen fonds en geen jaaraantal. De inleiding koppelt de stilstand van betaalbare bouw aan stikstof (WON-1018). Dat is een diagnose, geen volumemaatregel.
- Groep-Markuszower en Groep-Keijzer: geen eigen programma.

## 3. Pakketten

Tien samenhangende pakketten (methodiek 6.1, band 5 tot 10). Geen voorkeur. Maatregelen die dezelfde subsidielijn anders invullen, zitten niet bij elkaar.

| Pakket | Kern |
|---|---|
| `p-huidig-kabinet` | De 18 maatregelen van het huidige kabinet, inclusief de envelop van 1 miljard per jaar. Zonder partij-intensiveringen en zonder het IBO-bedrag van 250 tot 350 miljoen. |
| `p-subsidie-vvd` | Realisatiestimulans 1,2 miljard en woningbouwimpuls 0,6 miljard (VVD, 2030) in plaats van de envelop. Procedures en standaardisatie blijven. |
| `p-subsidie-d66` | Intensivering 2 miljard, grondfaciliteit 300 miljoen en btw 9 procent. Niet samen met de envelop of de VVD-stimulans. |
| `p-subsidie-cu` | Realisatiestimulans 1,9 miljard, herbestedingsreserve en biobased-norm. Geen volledige vpb-vrijstelling erbij. |
| `p-corporatie-gl` | Subsidie 0,4 miljard, leningen, Waarborgfonds, rijksgrondbank, vpb-vrijstelling en planbaten. Geen herbestedingsreserve naast de vpb-vrijstelling. |
| `p-woonfonds-sp` | Nationaal Woonfonds, Rijksbouwbedrijf en de DENK-norm van 50 procent sociaal. De lossere woondealmix zit er niet bij. |
| `p-grond` | Planbaten, inbrengwaarde, grondwaardebelasting, de D66-grondfaciliteit, leegstandsheffing en beter benutten. Geen tweede grondfaciliteit van het CDA. |
| `p-ibo-klein` | Realisatiestimulans van 250 tot 350 miljoen in plaats van de envelop, plus inbrengwaarde en planbaten. |
| `p-markt-regels` | Minder lokale eisen, fabrieksbouw, kortere procedures, de regelenschapping van Forum, recreatiewoningen, verkoop en werkgeversplicht. Niet samen met het behouden van het beroepsrecht. |
| `p-crisis-pvv` | Crisisplan, 0,5 procent van het bbp en het migratieplafond, naast procedures, locaties en beter benutten. De twee budgetclaims zijn geen optelling en niet bovenop de envelop. |

Conflicten die de pakketten vermijden: de envelop, de partijsubsidies en de IBO-kalibratie zijn één subsidielijn; de vpb-vrijstelling, de ATAD-vrijstelling en de herbestedingsreserve zijn één fiscale ruimte voor corporaties; één beroepsgang sluit het advies van de Raad van State uit; de DENK-mix en de woondealmix zijn twee quotums; de twee grondfaciliteiten zijn varianten; bouwen op landbouwgrond (locaties) botst met de zin van Forum om landbouwgrond niet op te offeren.

## 4. Steelman per stroming

Geen stroming is zonder standpunt (`geenStandpunt: false`). De tekst is het argument van de stroming, geen score van effecten.

- **Sociaaldemocratisch.** De bouw van betaalbare huur komt niet op gang als de staat niet zelf investeert. De SP richt een Nationaal Woonfonds op en investeert 30 miljard euro, bovenop bestaande investeringen, door de staatsschuld iets op te laten lopen (WON-1012). GroenLinks-PvdA (in KiK) laat corporaties 30 procent van de stichtingskosten tegen 1 procent lenen (WON-1005).
- **Groen.** Meer woningen kunnen uit de bestaande voorraad komen: splitsen, optoppen en kleinere woningen (Rli, WON-1011). Isolatie moet vanaf 2030 voor 50 procent biobased zijn (ChristenUnie in KiK, WON-1005). De Partij voor de Dieren koppelt de stilstand van betaalbare bouw aan stikstof en noemt in het geopende ontwerp geen fonds of jaaraantal (WON-1018).
- **Sociaal-liberaal.** De productie stijgt als de overheid groot en voorspelbaar meebetaalt en de procedures kort houdt. D66 legt in 2030 2 miljard euro op woningbouw, een grondfaciliteit van 300 miljoen en 9 procent btw op sociale en middenhuurnieuwbouw (WON-1005). Eén beroepsgang staat in het coalitieakkoord (WON-1001).
- **Christendemocratisch.** Betaalbare woningen komen er als het Rijk per gerealiseerde woning betaalt en gemeenten de waardestijging van grond kunnen inzetten. Het CDA kiest een realisatiestimulans, een impuls en een grondfaciliteit, en geeft de opbrengst van de planbatenheffing aan gemeenten om woningbouw te ondersteunen (WON-1005). Het kabinet stimuleert nieuwe woonvormen voor ouderen (WON-1001).
- **Conservatief-liberaal.** De bouw stokt door lokale eisen en trage vergunningen. Een bijdrage per betaalbare woning waarvan de bouw start, plus een impuls voor grote gebieden, houdt de markt in beweging. Bovenwettelijke eisen moeten van tafel (WON-1001). De VVD legt daar in 2030 1,2 miljard en 0,6 miljard euro op (WON-1005).
- **Nationaal-conservatief.** Eerst de vraag begrenzen, dan bouwen. De PVV wil een nationaal crisisplan en 67.000 middenhuurwoningen via corporaties (WON-1013). JA21 verankert migratieplafonds en houdt een investering van 0,5 procent van het bbp aan (WON-1015). Forum voor Democratie wil 100.000 woningen per jaar en schrapt klimaat- en stikstofregels die de bouw beknellen (WON-1016). Het CPB schrijft dat het totale effect van het JA21-pakket op het aanbod neutraal is (WON-1005). Dat is een planbureautele, geen score van deze inventaris.

## 5. Betrokken partijen

Alle 17 fracties staan in `betrokkenPartijen`. Gemeenten, provincies, corporaties en bouwers, ontwikkelaars en grondeigenaren tellen via incidentie (methodiek 5.4). Geen standpuntenonderzoek bij Aedes, NEPROM of Bouwend Nederland in deze run.

## 6. Kennislacunes

1. **Kostenstatus.** Van de 50 maatregelen: 25 `bron`, 1 `geschat` (`m-sp-woonfonds`), 24 `onbekend`. Onbekend blijven onder meer de locaties, beter benutten, fabrieksbouw, procedures, de betaalmix, het grondbeleid van het kabinet, de leegstandsheffing, het Rijksbouwbedrijf, het crisisplan, de 0,5 procent van het bbp (geen bbp-cijfer in de geopende bron, dus niet omgerekend), beide migratiemaatregelen, de biobased-norm, netcongestie, werkgevers- en onderwijshuisvesting, recreatiewoningen, verkoop door corporaties en ouderenwoonvormen. Een eurobedrag verzinnen uit de 74 miljoen van de Wet regie zou een schijnorde zijn.
2. **ATAD.** Maatschappelijke kosten 0, omdat een belastingvrijstelling een overdracht is. Het budgettaire jaarbedrag is onbekend. De 28 miljard is investeringscapaciteit, niet de derving. De volledige vpb-vrijstelling van 1,3 miljard (GL-PvdA en Volt) is een andere maatregel en niet de prijs van de ATAD-vrijstelling.
3. **Nationaal Woonfonds.** De bron noemt 30 miljard euro zonder looptijd. Het jaarbedrag 3.000 miljoen (laag 1.500, hoog 6.000) is een schatting: 30 miljard uitgesmeerd over tien jaar, met de verplichte band. Geen bronwaarde. Dekking is de staatsschuld plus niet gekwantificeerde afbouw van de hypotheekrenteaftrek en een belasting op grondspeculatie. `dekking.eigen` is daarom false.
4. **Planbaten.** Bruto noemt D66 1,3 miljard, het CDA structureel 0,2 miljard in 2037. Beide voeren de opbrengst terug. Netto budgettair 0. De 0 is de overdracht na terugsluis, niet een bewering dat de uitvoering niets kost.
5. **Streefgetal 100.000.** `m-doel-100000` staat op 0 omdat het getal zelf geen uitgave is naast de instrumenten. Bouwen kost wel geld; dat geld staat bij de andere maatregelen. Een toetser kan dit streefgetal als niet-scorebaar aanmerken.
6. **Grondfaciliteiten.** D66 en CDA lopen in KiK af naar 0 vanaf 2035. Het midden is het bedrag van 2030, de onderkant is 0. Status `bron`, geen schatting.
7. **Schuld zonder saldo.** De leningen en de storting in het Waarborgfonds hebben in de fiche geen EMU-saldo-effect. De schuldtoename (leningen 6,8 miljard in 2030, Waarborgfonds 4,0 miljard in 2030) staat in de toelichting en niet in het jaarveld.
8. **Programma's.** SP en PvdD zijn concept of ontwerp (betrouwbaarheid midden). DENK en JA21 zijn tweezijdig gezet; citaten zijn aaneengesloten stukken uit `pdftotext -layout`, geen visueel gereconstrueerde zinnen. Partijen buiten KiK (PVV, SP, PvdD, DENK, FvD, 50PLUS) hebben geen CPB-doorrekening van hun bouwvoorstel.
9. **Buitenland.** Geen primaire bron voor Wenen, het Verenigd Koninkrijk of een ander land. De Duitse grondbelasting staat alleen als zin in het IBO.
10. **Dubbeltelling met betaalbaarheid-huur.** Alleen `m-d66-btw9`. Objectsubsidie en overdrachtsbelasting zijn bewust weggelaten.

## 7. Bronnen

Achttien bronnen, geopend op 31 oktober 2026. Citaten zijn lokaal gecontroleerd met dezelfde normalisatie als `scripts/bronnencheck.ts` (212 verwijzingen, geen misser op de gedownloade tekst). Het bronscript op de live URL's is de controle voor de toetser. WON-1005 is een CPB-rapport: partijbedragen zijn de boeking van de voorstellen, zinnen over het aanbod zijn tekst van het CPB.
