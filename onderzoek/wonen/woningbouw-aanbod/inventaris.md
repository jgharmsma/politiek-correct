# Inventaris Wonen: woningbouw en aanbod

Status in `inventaris.json`: concept. Peildatum: 31 oktober 2026. Herstelronde 1: 2 november 2026. Onderzoeker: pc-onderzoeker (modus inventaris). Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's WON-1001 tot en met WON-1018 en WON-1051 tot en met WON-1056, nog samen te voegen met `../bronnen.json`).

Afbakening: instrumenten die het woningaanbod vergroten of de productie, de plancapaciteit of de doorlooptijd van nieuwbouw en verbouw beïnvloeden. Het tekort en de overbewoning zijn de uitkomst van het subthema; die worden hier niet gescoord. Huurprijsinstrumenten uit de inventaris betaalbaarheid-huur (objectsubsidie middenhuur, overdrachtsbelasting van 8 naar 7 procent, optimalisatie van de Wet betaalbare huur, inkomensafhankelijke huur, vermogenstoets) staan hier niet opnieuw. Twee instrumenten overlappen wel met die inventaris en staan hier omdat ze de bouw raken: de btw-verlaging (`m-d66-btw9`, daar `m-btw-sociale-middenhuur`) en de middenhuurbouw via corporaties in het PVV-crisisplan (`m-pvv-crisisplan`, daar `m-borging-middenhuur-corporaties`). Bij samenvoeging één keer tellen, ook het aanbodeffect, niet alleen het budget.

Kosten volgens methodiek 4.4, in miljoen euro per jaar (positief = kost geld):

- `budgettair`: effect op de overheidsbegroting, inclusief belastingderving en belastingopbrengst. Alleen voor dekking en het begrotingsoverzicht.
- `kosten`: maatschappelijke kosten. Extra overheidsuitgaven plus verplichte private kosten, min besparingen. Belastingen en heffingen zijn overdrachten en tellen niet in `kosten`. Een 0 met status `bron` staat er alleen als de bron laat zien dat het om een overdracht of een streefgetal zonder eigen uitgave gaat. Een besparing die niet in euro's is geraamd, is niet als negatief getal gezet.
- `kostenStatus`: `bron` als het bedrag uit een geopende bron volgt, `geschat` als na gericht zoeken geen raming is gevonden en de orde van grootte wel te schatten is (laag hoogstens de helft, hoog minstens het dubbele), `onbekend` als ook die orde ontbreekt. Bij `onbekend` zijn de bedragen `null`.
- Waar laag en hoog een kaspad zijn (een bedrag loopt in latere jaren af of zit dan in een andere post), staat dat in de toelichting. Dat is geen onzekerheidsband. De half-dubbel-regel geldt alleen bij `geschat`.

KiK-bedragen zijn intensiveringen in 2030 ten opzichte van het basispad van oktober 2025. Ze zijn geen stap bovenop de envelop van 7 miljard euro (2029-2035) van het kabinet-Jetten. Subsidievarianten van partijen, het IBO-bedrag van 250 tot 350 miljoen en de envelop zijn alternatieven, geen optelling. De voortzetting van de realisatiestimulans en de woningbouwimpuls uit de nieuwe middelen zit in de envelop en is niet nog eens bij de lopende regelingen geboekt.

## 1. Huidig beleid op de peildatum

Op 31 oktober 2026 regeert het minderheidskabinet-Jetten (D66, VVD, CDA). De Tweede Kamer telt 17 fracties, waarvan Volt een eenmansfractie is en Groep-Markuszower (7) en Groep-Keijzer (1) afsplitsingen zijn (WON-1007). D66 is met 26 zetels de grootste (WON-1007). NSC heeft geen zetels en geen eigen maatregel in deze inventaris.

De Wet versterking regie volkshuisvesting is op 1 juli 2026 in werking getreden. De begroting raamt structureel 56,2 miljoen euro voor gemeenten en 17,8 miljoen euro voor provincies (samen 74 miljoen, WON-1002). Het kabinet houdt vast aan 100.000 woningen per jaar (WON-1002, WON-1004).

Lopende instrumenten met een eigen bedrag, los van de extra envelop (WON-1002):

- Realisatiestimulans: 7.000 euro per betaalbare woning waarvan de bouw start in 2025 tot en met 2029, circa 1,5 miljard euro beschikbaar, in 2027 378,5 miljoen euro gereserveerd (`m-realisatiestimulans`).
- Woningbouwimpuls: circa 100 miljoen euro per jaar tot en met 2029 (`m-woningbouwimpuls`).
- Stimuleringsregeling flex- en transformatiewoningen: aanvullend 79 miljoen bovenop 100 miljoen die al in de regeling stond (tekst: cumulatief 179 miljoen). De specifieke uitkering is een ander kaspad: 37,19 miljoen in 2027, 89 miljoen in 2028, 0 in 2030 en 2031. Die twee formuleringen zijn niet tot één getal samengevoegd (`m-flex-transformatie`).
- Grondfaciliteit: 100 miljoen euro per jaar in 2027, 2028 en 2029. Met 90 miljoen in 2030 en 2031 is in totaal 480 miljoen beschikbaar. Die 90 miljoen komt uit de coalitiemiddelen voor woningbouw (`m-grondfaciliteit-huidig`).

Voor 2029 tot en met 2035 is daarnaast 7 keer 1 miljard euro extra overgeboekt vanaf de Aanvullende Post (`m-envelop-7mld`, WON-1002). De beleidsagenda wijst van die nieuwe middelen cumulatief circa 2,3 miljard euro toe aan de realisatiestimulans en 650 miljoen euro aan de woningbouwimpuls. Dat is een besteding van de envelop, geen tweede uitgave. Het kasritme van de realisatiestimulansmutatie (5 miljoen in 2030, 380 miljoen per jaar in 2031-2035, 375 miljoen in 2036) is niet hetzelfde getal als de circa 2,3 miljard. Beide staan in de begroting.

Het coalitieakkoord noemt minstens 30 grootschalige locaties (WON-1001). Het actieplan voegt tien locaties toe aan 21 bestaande, samen 31, met meer dan 400.000 woningen in tien jaar. De eerste vijf zijn Leeuwarden, Deventer, Haarlem, Weert en Maastricht (WON-1003). 31 voldoet aan "minstens 30". Beide formuleringen staan in de bronnen; ze zijn niet tot één zin samengevoegd.

Verder op de peildatum, zonder aparte euroboeking naast de envelop: een landelijke aanpak beter benutten (10.000 tot 20.000 woningen per jaar), typegoedkeuring en het doel dat in 2030 de helft van de woningen uit een fabriek komt, één beroepsgang en een korter ontwerp- en vergunningtraject, schrappen van bovenwettelijke eisen, een betaalmix van twee derde betaalbaar bij nieuwe woondeals, voorkeursrecht en ruimer kostenverhaal (het budget van de faciliteit staat apart), congestieneutraal aansluiten, huisvesting van arbeidsmigranten door de werkgever en van internationale studenten door de onderwijsinstelling, permanente bewoning van recreatiewoningen, eenvoudigere verkoop door corporaties, en woonvormen voor ouderen. Corporaties krijgen een ATAD-vrijstelling. Het actieplan noemt circa 28 miljard euro extra investeringscapaciteit. Dat is geen jaarlijkse belastingderving en is niet als jaarlast geboekt (WON-1003).

De Afdeling advisering van de Raad van State adviseerde op 22 november 2023 (gepubliceerd 24 juli 2024) om de versnelde beroepsprocedure af te splitsen van de Wet versterking regie, niet om elke versnelling te verbieden (WON-1010). Het coalitieakkoord houdt vast aan één beroepsgang. Het advies staat als kandidaat tegenover het huidige beleid, niet als onderdeel ervan.

## 2. Kandidaatmaatregelen

60 maatregelen, waarvan 22 huidig beleid (`onderdeelHuidigBeleid: true`). Herkomst: kabinet en coalitieakkoord, de fracties met zetels die een programma of een KiK-fiche hebben, CPB (Keuzes in Kaart 2027-2030 en de kerngegevens bij het CEP 2026), het IBO Woningbouw en grond (2024), de Rli, de Afdeling advisering van de Raad van State, het EIB, het IPO, de Waarderingskamer, het CBS en het Duitse ministerie van Financiën (Grundsteuer C).

Waar de band in de tabel van 0 tot het jaarbedrag loopt (realisatiestimulans, woningbouwimpuls, flexregeling, grondfaciliteit, D66- en CDA-grondfaciliteit, SGP, CDA-besteding van planbaten), is dat het kaspad uit de bron, geen onzekerheidsband.

| ID | Maatregel | Herkomst | Huidig beleid | Kwadrant (markt-overheid / behoudend-vernieuwend) | Budgettair mln/jaar (band) | Maatschappelijk mln/jaar |
|---|---|---|---|---|---|---|
| `m-envelop-7mld` | Extra rijksmiddelen woningbouw, 1 miljard euro per jaar van 2029 tot en met 2035 | Kabinet-Jetten, begroting VRO 2027, Kabinet-Jetten, Actieplan Versnelling Woningbouw, Begroting VRO 2027 | ja | midden / behoudend | 1000 (1000 tot 1000) | 1000 (1000 tot 1000) |
| `m-realisatiestimulans` | Realisatiestimulans: 7.000 euro per gestarte betaalbare woning | Begroting VRO 2027 | ja | midden / behoudend | 378,5 (0 tot 378,5) | 378,5 (0 tot 378,5) |
| `m-woningbouwimpuls` | Woningbouwimpuls: circa 100 miljoen euro per jaar tot en met 2029 | Begroting VRO 2027 | ja | midden / behoudend | 100 (0 tot 100) | 100 (0 tot 100) |
| `m-flex-transformatie` | Stimuleringsregeling flex- en transformatiewoningen | Begroting VRO 2027 | ja | midden / behoudend | 37,19 (0 tot 89) | 37,19 (0 tot 89) |
| `m-wet-regie` | Uitvoering Wet versterking regie volkshuisvesting | Begroting VRO 2027 | ja | overheid / behoudend | 74 (74 tot 74) | 74 (74 tot 74) |
| `m-ngw-locaties` | Tien extra nationaal grootschalige woningbouwlocaties | Coalitieakkoord D66, VVD en CDA, Actieplan Versnelling Woningbouw | ja | overheid / vernieuwend | onbekend | onbekend |
| `m-beter-benutten` | Landelijke aanpak beter benutten: optoppen, splitsen, transformatie en woningdelen | Actieplan Versnelling Woningbouw, Coalitieakkoord, EIB, Raad voor de leefomgeving en infrastructuur | ja | midden / vernieuwend | onbekend | onbekend |
| `m-industrieel-bouwen` | Typegoedkeuring en fabrieksbouw: helft van de woningen uit een fabriek in 2030 | Actieplan Versnelling Woningbouw, Coalitieakkoord | ja | markt / vernieuwend | onbekend | onbekend |
| `m-procedures-versnellen` | Kortere procedures: één beroepsgang, parallel plannen, ontwerp- en vergunningtraject van 8 naar 4 jaar | Coalitieakkoord, Actieplan Versnelling Woningbouw | ja | midden / vernieuwend | onbekend | onbekend |
| `m-rvs-beroep-behouden` | Versnelde beroepsprocedure afsplitsen van de woonwet | Afdeling advisering Raad van State | nee | overheid / behoudend | onbekend | onbekend |
| `m-eisen-standaardiseren` | Bovenwettelijke bouweisen schrappen en het Besluit bouwwerken leefomgeving vereenvoudigen | Coalitieakkoord, Raad voor de leefomgeving en infrastructuur | ja | markt / behoudend | onbekend | onbekend |
| `m-betaalmix` | Bij nieuwe woondeals: twee derde betaalbaar, waarvan 30 procent sociale huur en 25 procent betaalbare koop | Coalitieakkoord, Interprovinciaal Overleg | ja | overheid / behoudend | onbekend | onbekend |
| `m-denk-betaalnorm` | Wettelijke mix: 50 procent sociaal, 40 procent betaalbaar midden, 10 procent hoger segment | DENK | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-grondbeleid-kabinet` | Sterker voorkeursrecht en ruimer kostenverhaal | Coalitieakkoord, IBO Woningbouw en grond | ja | midden / vernieuwend | onbekend | onbekend |
| `m-grondfaciliteit-huidig` | Grondfaciliteit: 100 miljoen euro per jaar in 2027-2029, cumulatief 480 miljoen | Begroting VRO 2027 | ja | midden / behoudend | 100 (0 tot 100) | 100 (0 tot 100) |
| `m-inbrengwaarde` | Inbrengwaarde bij kostenverhaal baseren op de gebruikswaarde | IBO Woningbouw en grond | nee | midden / vernieuwend | onbekend | onbekend |
| `m-planbatenheffing` | Gemeentelijke planbatenheffing (heffing, geen besteding) | IBO Woningbouw en grond, D66 (Keuzes in Kaart), CDA (Keuzes in Kaart), GroenLinks-PvdA (Keuzes in Kaart), ChristenUnie (Keuzes in Kaart), Volt (Keuzes in Kaart) | nee | overheid / vernieuwend | -1300 (-1300 tot 0) | 25 (10 tot 50), geschat |
| `m-cda-planbaten-besteding` | Besteding planbatenopbrengst aan gemeentelijke woningbouw (CDA) | CDA (Keuzes in Kaart) | nee | midden / vernieuwend | 0 (0 tot 200) | 0 (0 tot 200) |
| `m-grondwaardebelasting` | Belasting op de grondwaarde van percelen vanaf 1 miljoen euro | GroenLinks-PvdA (Keuzes in Kaart), IBO Woningbouw en grond | nee | overheid / vernieuwend | -1000 (-1000 tot -1000) | 25 (10 tot 50), geschat |
| `m-de-grundsteuer-c` | Hoger tarief op bouwklaar onbebouwd perceel (Duitse Grundsteuer C) | Duitsland, Bundesfinanzministerium | nee | overheid / vernieuwend | onbekend | 0 (0 tot 0) |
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
| `m-ja21-bbp` | Woningbouwondersteuning handhaven op 0,5 procent van het bbp (JA21) | JA21, JA21 (Keuzes in Kaart), CPB | nee | midden / behoudend | 5701 (2850 tot 11402) | 5701 (2850 tot 11402), geschat |
| `m-grip-migratie` | Grip op migratie om de woningvraag te beheersen | Coalitieakkoord | ja | overheid / vernieuwend | onbekend | onbekend |
| `m-ja21-migratieplafond` | Wettelijk verankerde migratieplafonds | JA21 | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-fvd-regels` | Klimaat- en stikstofregels schrappen die de woningbouw beknellen, en niet bouwen op natuur of landbouwgrond | Forum voor Democratie | nee | markt / behoudend | onbekend | onbekend |
| `m-bbb-kernen` | Woningbouw in kleine kernen en dorpen weer mogelijk maken | BBB, CPB | nee | markt / behoudend | onbekend | onbekend |
| `m-netcongestie` | Congestienneutraal aansluiten van nieuwbouw | Actieplan Versnelling Woningbouw, Interprovinciaal Overleg | ja | midden / vernieuwend | onbekend | onbekend |
| `m-werkgever-huisvesting` | Werkgever huisvest arbeidsmigranten als de regio die woonruimte niet heeft | Coalitieakkoord, JA21 | ja | markt / vernieuwend | onbekend | onbekend |
| `m-onderwijs-huisvesting` | Onderwijsinstellingen verantwoordelijk voor huisvesting van internationale studenten | Coalitieakkoord | ja | midden / vernieuwend | onbekend | onbekend |
| `m-recreatie-permanent` | Permanente bewoning van recreatiewoningen mogelijk maken | Coalitieakkoord | ja | markt / behoudend | onbekend | onbekend |
| `m-verkoop-corporaties` | Eenvoudigere verkoop van corporatiewoningen | Coalitieakkoord | ja | markt / behoudend | onbekend | onbekend |
| `m-pvdd-verkoop-een-op-een` | Verkoop sociale huur alleen met één-op-éénvervanging in dezelfde gemeente | Partij voor de Dieren | nee | overheid / behoudend | onbekend | onbekend |
| `m-pvdd-materialenpaspoort` | Materialenpaspoort voor alle gebouwen | Partij voor de Dieren | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-pvdd-natuurinclusief` | Natuurinclusieve nieuwbouw | Partij voor de Dieren | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-ouderenwoonvormen` | Nieuwe woonvormen voor ouderen: meer-generatiewoningen en hofjes | Coalitieakkoord, 50PLUS, Actieplan | ja | midden / behoudend | onbekend | onbekend |
| `m-doel-100000` | Vasthouden aan 100.000 woningen per jaar | Kamerbrief Primos en monitor, DENK, Forum voor Democratie | ja | overheid / behoudend | 0 (0 tot 0) | 0 (0 tot 0) |

### Kwadrant

Behoudend: voortbouwen op of terugkeren naar een bestaand instrument. Vernieuwend: een instrument dat Nederland nu niet heeft, of een stelselwijziging.

| | Behoudend | Midden | Vernieuwend |
|---|---|---|---|
| **Markt** | 5 (bovenwettelijke eisen schrappen, recreatiewoningen, verkoop corporaties, FvD-regels, woningbouw in kleine kernen) | 0 | 3 (fabrieksbouw, tijdelijke huisvesting Volt, huisvesting door de werkgever) |
| **Midden** | 14 (envelop, realisatiestimulans, woningbouwimpuls, flex- en transformatie, grondfaciliteit, ATAD, VVD- en CDA-stimulans en impuls, IBO-kalibratie, SGP, JA21 0,5 procent, ouderenwoonvormen) | 0 | 14 (beter benutten, procedures, voorkeursrecht en kostenverhaal, inbrengwaarde, CDA-besteding planbaten, btw 9 procent, D66-subsidie, beide partij-grondfaciliteiten, CU-stimulans, GL-subsidie, Volt-bundeling, netcongestie, onderwijshuisvesting) |
| **Overheid** | 5 (Wet regie, betaalmix, streefgetal 100.000, beroepsprocedure afsplitsen, verkoop alleen met één-op-éénvervanging) | 0 | 19 (locaties, DENK-norm, planbatenheffing, grondwaardebelasting, Grundsteuer C, leegstandsheffing, vpb-vrijstelling, herbestedingsreserve, rijksgrondbank, leningen, Waarborgfonds, biobased-norm, woonfonds, rijksbouwbedrijf, crisisplan, grip op migratie, migratieplafond, materialenpaspoort, natuurinclusieve nieuwbouw) |

Alle vier de hoeken zijn gedekt. Het midden van behoudend-vernieuwend is niet gebruikt: elk voorstel is bij een bestaande lijn of bij een nieuw instrument ingedeeld. 5 + 3 + 14 + 14 + 5 + 19 = 60.

### Wat niet als aparte maatregel is opgenomen

- De doorbouwgarantie uit het IBO: genoemd als lopend onderzoek, zonder vormgeving.
- De publieke onrendabele top van meer dan 1,6 miljard euro per jaar (IPO, Rebel 2024). Dat is de bestaande behoefte bij meer dan de helft van de woningen, niet de meerkosten van de nieuwe betaalmix. Het bedrag staat in de toelichting van `m-betaalmix` en is niet geboekt.
- Kansrijk woonbeleid (2016) heeft geen hoofdstuk over nieuwbouwvolume. Niet geciteerd.
- De bijlage van vijftig acties bij het actieplan is niet in het geopende PDF van vijf pagina's opgenomen.
- Wenen als voorbeeld van een gemeentelijk bouwbedrijf is niet als feit overgenomen: geen primaire bron geopend.
- Objectsubsidie middenhuur en de overdrachtsbelasting staan in de inventaris betaalbaarheid-huur en zijn hier niet opnieuw opgenomen.
- De voortzetting van realisatiestimulans (circa 2,3 miljard cumulatief) en woningbouwimpuls (650 miljoen) en de 90 miljoen grondfaciliteit in 2030 en 2031 zijn bestedingen van de envelop, geen extra maatregelen.
- Groep-Markuszower en Groep-Keijzer: geen eigen programma.
- De stikstofzin in de inleiding van het PvdD-ontwerp is een diagnose. De instrumenten (één-op-éénvervanging, materialenpaspoort, natuurinclusieve nieuwbouw) staan wel in de tabel.

## 3. Pakketten

Tien samenhangende pakketten (methodiek 6.1, band 5 tot 10). Geen voorkeur. Maatregelen die dezelfde subsidielijn anders invullen, zitten niet bij elkaar.

| Pakket | Kern |
|---|---|
| `p-huidig-kabinet` | De 22 maatregelen van het huidige kabinet, inclusief realisatiestimulans, woningbouwimpuls, flexregeling, grondfaciliteit en de envelop van 1 miljard per jaar. De voortzetting zit in de envelop en is geen tweede euro. Zonder partij-intensiveringen en zonder het IBO-bedrag van 250 tot 350 miljoen. |
| `p-subsidie-vvd` | Realisatiestimulans 1,2 miljard en woningbouwimpuls 0,6 miljard (VVD, 2030) in plaats van de envelop. Procedures en standaardisatie blijven. De lopende stimuleringslijn zit hier niet nog eens bij. |
| `p-subsidie-d66` | Intensivering 2 miljard, grondfaciliteit 300 miljoen en btw 9 procent. Niet samen met de envelop of de VVD-stimulans. De btw overlapt met `m-btw-sociale-middenhuur` in de huurinventaris. |
| `p-subsidie-cu` | Realisatiestimulans 1,9 miljard, herbestedingsreserve en biobased-norm. Geen volledige vpb-vrijstelling erbij. Het materialenpaspoort en de natuurinclusieve norm van de PvdD zitten er niet bij: dat zijn andere verplichtingen. |
| `p-corporatie-gl` | Subsidie 0,4 miljard, leningen, Waarborgfonds, rijksgrondbank, vpb-vrijstelling en de planbatenheffing (afroming). Geen herbestedingsreserve naast de vpb-vrijstelling. De CDA-besteding van de planbaten zit er niet bij. |
| `p-woonfonds-sp` | Nationaal Woonfonds, Rijksbouwbedrijf en de DENK-norm van 50 procent sociaal. De lossere woondealmix zit er niet bij. |
| `p-grond` | Planbatenheffing, inbrengwaarde, grondwaardebelasting, de D66-grondfaciliteit, leegstandsheffing en beter benutten. De geschatte registratie van 25 miljoen staat bij heffing en bij grondwaardebelasting. Dat is dezelfde WOZ-splitsing, niet twee keer tellen. De CDA-besteding zit er niet bij, en de Duitse Grundsteuer C evenmin: die is een alternatief tarief, geen optelling. |
| `p-ibo-klein` | Realisatiestimulans van 250 tot 350 miljoen in plaats van de envelop, plus inbrengwaarde en planbatenheffing. De uitvoeringsraming hoort bij de heffing. Zij is dezelfde registratie als bij de grondwaardebelasting, die in dit pakket niet zit. |
| `p-markt-regels` | Minder lokale eisen, fabrieksbouw, kortere procedures, de regelenschapping van Forum, woningbouw in kleine kernen, recreatiewoningen, verkoop en werkgeversplicht. Niet samen met het advies om de versnelde beroepsprocedure af te splitsen, en niet samen met verkoop alleen bij één-op-éénvervanging. |
| `p-crisis-pvv` | Crisisplan, het JA21-niveau van 0,5 procent van het bbp en het migratieplafond, naast procedures, locaties en beter benutten. Het JA21-bedrag vervangt de envelop en is geen optelling erbovenop. Het extra geld van de PVV heeft geen eurobedrag. De 67.000 middenhuurwoningen overlappen met `m-borging-middenhuur-corporaties`. |

Conflicten die de pakketten vermijden: de envelop, de partijsubsidies en de IBO-kalibratie zijn één subsidielijn; de vpb-vrijstelling, de ATAD-vrijstelling en de herbestedingsreserve zijn één fiscale ruimte voor corporaties; één beroepsgang sluit het advies om de versnelling af te splitsen uit; de DENK-mix en de woondealmix zijn twee quotums; de grondfaciliteiten (huidig, D66, CDA) zijn varianten; bouwen op landbouwgrond (locaties) botst met de zin van Forum om landbouwgrond niet op te offeren; eenvoudigere verkoop botst met de één-op-éénvervanging van de PvdD.

## 4. Steelman per stroming

Geen stroming is zonder standpunt (`geenStandpunt: false`). De tekst is het argument van de stroming, geen score van effecten.

- **Sociaaldemocratisch.** De bouw van betaalbare huur komt niet op gang als de staat niet zelf investeert. De SP richt een Nationaal Woonfonds op en investeert 30 miljard euro, bovenop bestaande investeringen, door de staatsschuld iets op te laten lopen (WON-1012). GroenLinks-PvdA (in KiK) laat corporaties 30 procent van de stichtingskosten tegen 1 procent lenen (WON-1005).
- **Groen.** Meer woningen kunnen uit de bestaande voorraad komen: splitsen, optoppen en kleinere woningen (Rli, WON-1011). Isolatie moet vanaf 2030 voor 50 procent biobased zijn (ChristenUnie in KiK, WON-1005). De Partij voor de Dieren wil dat sociale huur alleen wordt verkocht als die in dezelfde gemeente één-op-één wordt vervangen, dat elk gebouw een materialenpaspoort krijgt, en dat nieuwbouw natuurinclusief is (WON-1018). Een fonds of een jaaraantal staat niet in het geopende ontwerp. De stikstofzin in de inleiding is een diagnose, niet deze instrumenten.
- **Sociaal-liberaal.** De productie stijgt als de overheid groot en voorspelbaar meebetaalt en de procedures kort houdt. D66 legt in 2030 2 miljard euro op woningbouw, een grondfaciliteit van 300 miljoen en 9 procent btw op sociale en middenhuurnieuwbouw (WON-1005). Eén beroepsgang staat in het coalitieakkoord (WON-1001).
- **Christendemocratisch.** Betaalbare woningen komen er als het Rijk per gerealiseerde woning betaalt en gemeenten de waardestijging van grond kunnen inzetten. Het CDA kiest een realisatiestimulans, een impuls en een grondfaciliteit (WON-1005). De planbatenheffing wordt afgeroomd via het gemeentefonds. Apart daarvan gaan middelen naar gemeenten om woningbouw te ondersteunen (CDA_128_b). Afroming en die uitgave zijn niet hetzelfde. Het kabinet stimuleert nieuwe woonvormen voor ouderen (WON-1001).
- **Conservatief-liberaal.** De bouw stokt door lokale eisen en trage vergunningen. Een bijdrage per betaalbare woning waarvan de bouw start, plus een impuls voor grote gebieden, houdt de markt in beweging. Bovenwettelijke eisen moeten van tafel (WON-1001). De VVD legt daar in 2030 1,2 miljard en 0,6 miljard euro op (WON-1005).
- **Nationaal-conservatief.** Eerst de vraag begrenzen, dan bouwen. De PVV wil een nationaal crisisplan en 67.000 middenhuurwoningen via corporaties (WON-1013). JA21 verankert migratieplafonds en wil de ondersteuning van de woningbouw handhaven op 0,5 procent van het bbp (WON-1015). Forum voor Democratie wil 100.000 woningen per jaar en schrapt klimaat- en stikstofregels die de bouw beknellen (WON-1016). BBB wil woningbouw in kleine kernen en dorpen weer mogelijk maken (WON-1055). Het CPB schrijft dat het totale effect van het JA21-pakket op het aanbod neutraal is, en dat het aanbod bij BBB, SGP en JA21 ongeveer gelijk blijft aan het basispad (WON-1005). Dat is een planbureautele over het ingediende pakket, geen bewijs dat de programmazinnen geen instrument zijn, en geen score van deze inventaris.

## 5. Betrokken partijen

Alle 17 fracties staan in `betrokkenPartijen`. Gemeenten, provincies, corporaties en bouwers, ontwikkelaars en grondeigenaren tellen via incidentie (methodiek 5.4). Geen standpuntenonderzoek bij Aedes, NEPROM of Bouwend Nederland in deze run.

## 6. Kennislacunes

1. **Kostenstatus.** Van de 60 maatregelen: 29 `bron`, 4 `geschat` (`m-sp-woonfonds`, `m-grondwaardebelasting`, `m-planbatenheffing`, `m-ja21-bbp`), 27 `onbekend`. Onbekend blijven onder meer de locaties, beter benutten, fabrieksbouw, procedures, de betaalmix, voorkeursrecht en kostenverhaal, de leegstandsheffing, het Rijksbouwbedrijf, het crisisplan (geen euro bij "fors extra geld"), de drie PvdD-verplichtingen, de BBB-kernen, beide migratiemaatregelen, de biobased-norm, netcongestie, werkgevers- en onderwijshuisvesting, recreatiewoningen, verkoop door corporaties en ouderenwoonvormen. Een eurobedrag verzinnen uit de 74 miljoen van de Wet regie zou een schijnorde zijn.
2. **ATAD.** Maatschappelijke kosten 0, omdat een belastingvrijstelling een overdracht is. Gezocht in het actieplan: geen aparte registratie en geen uitvoeringstoets met een eurobedrag. Het budgettaire jaarbedrag is onbekend. De 28 miljard is investeringscapaciteit, niet de derving. De volledige vpb-vrijstelling van 1,3 miljard (GL-PvdA en Volt) is een andere maatregel en niet de prijs van de ATAD-vrijstelling. Dezelfde zoekstap (geen registratie, geen euro in de fiche) geldt voor de vpb-vrijstelling, de herbestedingsreserve en de btw-verlaging. Die 0 is de overdracht, niet een verzwegen uitvoeringspost.
3. **Nationaal Woonfonds.** De bron noemt 30 miljard euro zonder looptijd. Het jaarbedrag 3.000 miljoen (laag 1.500, hoog 6.000) is een schatting: 30 miljard uitgesmeerd over tien jaar, met de verplichte band. Geen bronwaarde. Dekking is de staatsschuld plus niet gekwantificeerde afbouw van de hypotheekrenteaftrek en een belasting op grondspeculatie. `dekking.eigen` is daarom false.
4. **Planbaten.** De heffing en de besteding staan apart. D66 boekt in 2030 een lastenverzwaring van 1,3 miljard, afgeroomd via het gemeentefonds. Afroming verlaagt de rijksbijdrage en is geen woningbouwuitgave. Budgettair daarom min 1.300 miljoen, niet 0. Hoog 0 is de KiK-boeking 2030 van CDA, GroenLinks-PvdA, ChristenUnie en Volt (beperkt). Structureel in 2037, niet in het jaarveld opgeteld: GroenLinks-PvdA 1,5 miljard, ChristenUnie 1,0 miljard, CDA en Volt 0,2 miljard, telkens afgeroomd. Alleen het CDA koppelt een uitgave: beperkt in 2030, structureel 0,2 miljard in 2037 (`m-cda-planbaten-besteding`). Die uitgave is een kostenpost. De heffing heeft daarnaast een geschatte registratie van 25 miljoen (10 tot 50), dezelfde post als de grondwaardebelasting.
5. **Grondwaardebelasting.** De heffing van 1,0 miljard is een overdracht en staat budgettair op min 1.000. De registratie is geen overdracht. Gezocht in GL-PvdA_255, D66_276, het IBO en op uitvoeringskosten van een aanvullende grondwaarderegistratie: geen eurobedrag. Anker: de Waarderingskamer, totale WOZ-kosten 2024 ongeveer 225 miljoen euro (WON-1051). Aanname: de extra splitsing is ongeveer een tiende van dat bestaande stelsel, 25 miljoen per jaar, laag 10, hoog 50. De 225 miljoen zelf is niet geboekt. De 25 is niet van de 1.000 afgetrokken.
6. **JA21, 0,5 procent van het bbp.** Het programma noemt alleen het percentage. Het CPB-kerngegeven (niveaus in het eindjaar) geeft een bbp van 1.431,2 miljard euro in 2030 (WON-1054). 0,5 procent is 7.156 miljoen euro. Dat is het gewenste niveau, niet een bedrag bovenop huidig beleid. Aanname van de mand: realisatiestimulans, woningbouwimpuls, grondfaciliteit en de envelop, niet de huurtoeslag en niet de hele VRO-begroting. Vergelijkingsbasis 2030: circa 455 miljoen realisatiestimulans buiten de envelop plus 1.000 miljoen envelop, samen 1.455 miljoen. Meerkosten 7.156 min 1.455 is 5.701 miljoen, laag 2.850, hoog 11.402, status geschat. CBS 2025 (1.170.579 miljoen euro, WON-1052, eenheid WON-1053) geeft 5.853 miljoen en is alleen een ordecheck, geen 2030-raming. Een lezing waarin handhaven nul extra euro is, is niet als midden gebruikt: die laat het genoemde niveau vallen. KiK boekt geen JA21-fiche voor deze zin. Het CPB-oordeel dat het aanbod neutraal blijft, gaat over het ingediende pakket.
7. **Streefgetal 100.000.** `m-doel-100000` staat op 0 omdat het getal zelf geen uitgave is naast de instrumenten. Bouwen kost wel geld; dat geld staat bij de andere maatregelen. Een toetser kan dit streefgetal als niet-scorebaar aanmerken.
8. **Kaspaden, geen onzekerheidsband.** Realisatiestimulans 378,5 in 2027 en 0 zodra de voortzetting in de envelop zit. Woningbouwimpuls 100 tot en met 2029 en 0 daarna in dit veld (de 650 miljoen zit in de envelop). Flexregeling: 37,19 in 2027, 89 in 2028, 0 in 2030-2031. Grondfaciliteit: 100 in 2027-2029, 0 na 2031 in dit veld (de 90 miljoen in 2030-2031 zit bij de coalitiemiddelen). D66-grondfaciliteit 300 in 2030 en 0 vanaf 2035. CDA-grondfaciliteit 200 en 0. SGP 1.000 in 2030 en 200 vanaf 2031. CDA-besteding planbaten 0 in 2030 en 200 in 2037. Status `bron`.
9. **Schuld zonder saldo.** De leningen en de storting in het Waarborgfonds hebben in de fiche geen EMU-saldo-effect. De schuldtoename (leningen 6,8 miljard in 2030, Waarborgfonds 4,0 miljard in 2030) staat in de toelichting en niet in het jaarveld.
10. **Programma's.** SP en PvdD zijn concept of ontwerp (betrouwbaarheid midden). DENK, JA21 en BBB zijn gezet; citaten zijn aaneengesloten stukken uit `pdftotext -layout`. Het BBB-programma noemt woningbouw in kleine kernen en een versnelling zoals Utrecht Rijnenburg, zonder eurobedrag. Het CPB-oordeel dat het aanbod ongeveer gelijk blijft, haalt die zinnen niet weg. Partijen buiten KiK (PVV, SP, PvdD, DENK, FvD, 50PLUS, BBB) hebben geen CPB-doorrekening van een eigen bouwbedrag, behalve waar een fiche wel bestaat.
11. **Buitenland.** De Duitse Grundsteuer C is geopend bij het Bundesfinanzministerium (sinds 1 januari 2025 een hoger tarief op bouwklaar onbebouwd perceel). Geen eurobedrag in die FAQ. Een Nederlandse kopie zou de registratie van `m-grondwaardebelasting` delen en is niet nog eens geraamd. Wenen en het Verenigd Koninkrijk: geen primaire bron geopend.
12. **Dubbeltelling met betaalbaarheid-huur.** `m-d66-btw9` is dezelfde maatregel als `m-btw-sociale-middenhuur`. De 67.000 middenhuurwoningen in `m-pvv-crisisplan` overlappen met `m-borging-middenhuur-corporaties` (PVV staat daar als herkomst). Objectsubsidie en overdrachtsbelasting zijn bewust weggelaten. Niet alle effectoverlap is alleen de btw.
13. **Zoektocht waar geen raming is gevonden.** Grondwaarde en planbaten: KiK-fiches GL-PvdA_255, D66_276, D66_278, CDA_128_a, CDA_128_b, GL-PvdA_254, CU_211, Volt_138, het IBO-stuk over de WOZ-splitsing, en een zoekopdracht op uitvoeringskosten van een aanvullende grondwaarderegistratie. Bruikbaar anker alleen de bestaande WOZ-kosten (225 miljoen), niet de meerlast. Materialenpaspoort: zoekterm "materialenpaspoort gebouwen uitvoeringskosten rijk miljoen raming" (2 november 2026). Geen landelijke raming; een gemeentelijk bedrag van 1 miljoen is niet overgenomen. Natuurinclusief: zoekterm "natuurinclusief bouwen meerkosten per woning raming euro". Branchepagina's noemen percentages zonder primaire raming. Het rapport Sneller, meer, goedkoper noemt 10.000 euro per woning bij ondergronds bouwen, niet bij deze verplichting. Niet overgenomen. PvdD-verkoopverbod: geen volume en geen prijs in het ontwerp, geen KiK-fiche. BBB: programma geopend, geen bedrag, geen aparte KiK-intensivering. JA21: programma, CBS 85865NED, CPB-kerngegevens en de begroting 2027 wel gebruikt, zie punt 6. Fiscale tariefwijzigingen (ATAD, vpb, herbestedingsreserve, btw): de geopende fiche of het actieplan noemt geen registratie en geen uitvoeringsbedrag.

## 7. Bronnen

24 bronnen in `bronnen-inventaris.json`. Nieuw in herstelronde 1: WON-1051 (Waarderingskamer, WOZ-kosten 2024), WON-1052 en WON-1053 (CBS 85865NED, bbp 2025 en de eenheid miljoen euro), WON-1054 (CPB, bbp-niveau eindjaar 2030), WON-1055 (BBB-programma) en WON-1056 (FAQ Grundsteuer, Duitsland). Dagvelden zonder dag op de bron zelf staan in de toelichting van het bronnenbestand: verslagjaar of 1 januari van het genoemde jaar, geen verzonnen dag.

282 bronverwijzingen in `inventaris.json` (telling van objecten met id en citaat). Het bronscript op de live URL's is de controle. WON-1005 is een CPB-rapport: partijbedragen zijn de boeking van de voorstellen, zinnen over het aanbod zijn tekst van het CPB. WON-1054 is een CPB-raming van het bbp, geen partijstandpunt. WON-1056 is Duits beleid, geen Nederlandse maatregel.
