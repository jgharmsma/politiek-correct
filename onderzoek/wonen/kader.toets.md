# Toetsrapport kader Wonen, Ronde 3

Ronde 3, de laatste toetsronde (na twee herstelrondes en een aanpassing aan methodiek v1.2 die niet als herstelronde telt). Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/wonen/kader.json`, `kader.md`, `bronnen.json`.
Toetskader: `docs/methodiek.md` v1.2 met hoofdstuk 11 punten 1 tot en met 31, `docs/bronarchitectuur.md`, `onderzoek/README.md`.
Uitkomst bronscript (aangeleverd): 81 verwijzingen, alle citaten letterlijk gevonden, geen dubbelzinnige getallen, geen URL-fouten. Eigen controle: alle `KL-WON`-verwijzingen bestaan, alle `WON`-ID's staan in `bronnen.json` en omgekeerd, geen em dash in de bestanden.

## Oordeel: pilot **goedgekeurd**, vier andere subthema's **afgekeurd**

| Subthema | Status | Reden |
|---|---|---|
| `betaalbaarheid-huur` (pilot) | **goedgekeurd** | Geen blokkerend punt. Verbeterpunten en aandachtspunten hieronder. |
| `woningbouw-aanbod` | **afgekeurd** | Blokkerend punt 1: richting van `overbewoning-lage-inkomens` voldoet niet aan H11.25, daardoor meet geen enkel doel mee |
| `koopmarkt-starters` | **afgekeurd** | Blokkerend punt 2: voorlopige definities, geen verdelingsindicator die meetelt (4.1), richting `overbelasting-eigenaren-hypotheek` voldoet niet aan H11.25 |
| `verduurzaming-woningvoorraad` | **afgekeurd** | Blokkerend punt 3: voorlopige definities, indicator zonder definitie of eenheid, geen uitkomstindicator voor verduurzaming zelf |
| `dakloosheid-sociale-huur` | **afgekeurd** | Blokkerend punt 4: geen enkel subdoel meet mee, zoektijd nog niet gedefinieerd |
| Top-level `kader.json` | **goedgekeurd** | Het pilotsubthema is goedgekeurd. Alleen goedgekeurde subthema's liggen vast en gaan door (H11.17). |

Opmerking over de vier afgekeurde subthema's: het kader zelf zegt dat `koopmarkt-starters`, `verduurzaming-woningvoorraad` en `dakloosheid-sociale-huur` voorlopig zijn en niet ter goedkeuring zijn aangeboden (H11.17). Omdat dit de laatste ronde is en de opdracht per subthema goed of af vraagt, staan ze nu op `afgekeurd` en niet op `concept`. De blokkerende punten zijn methodiekschendingen in de huidige tekst, geen oordeel over de inhoud van de latere uitwerking.

## Ronde 2: blokkerende punten

| # | Punt ronde 2 | Status | Toelichting |
|---|---|---|---|
| 1 | D4 op de drie overbelastingsindicatoren sloot toegang uit (pilot) | **Opgelost** | D4 staat nu alleen op `toegang-huurwoning`. De drie overbelastingsindicatoren hebben alleen D1 (H11.20). H11.6 (v1.2) laat neveneffecten op D4 altijd meetellen, en `toegang-huurwoning` bestaat als subdoel met kennislacune KL-WON-018 (H11.21). Dit is optie (b) uit ronde 2 gecombineerd met optie (a). Zie aandachtspunt 1 voor wat dat in de weging betekent. |
| 2 | Schaal van twee waarden bij `woningtekort` | **Opgelost** | `schaal` is `null` (H11.22), het subdoel telt niet mee, KL-WON-006. Zie wel blokkerend punt 1 voor wat dat voor dit subthema betekent. |

## Blokkerende punten

1. **`kader.json`, `woningbouw-aanbod` > `overbewoning-lage-inkomens`, veld `richtingOnderbouwing`: de richting is niet onderbouwd zoals H11.25 vraagt, en zonder dit subdoel meet er niets mee.**
   - H11.25: `consensus` vraagt een bron die de richting zelf draagt, "geen definitie of datasettitel", anders `context`. De bron is WON-004 (de Commissie wil "affordable housing", energie-efficiëntie en steun voor kwetsbare groepen: niets over overbevolking) plus WON-018 (glossary: "The overcrowding rate is defined as the percentage of the population living in an overcrowded household": letterlijk een definitie). Geen van beide draagt "lager is beter" voor deze indicator.
   - Het kader past dezelfde regel elders streng toe: `co2-woningen` en `efg-labels` zijn `context` omdat geen bron de richting voor precies die indicator draagt. Dezelfde maatstaf geeft hier `context`.
   - Gevolg: `woningtekort` heeft geen schaal (H11.22), `doorlooptijd-woningbouw` is context, `overbewoning-lage-inkomens` wordt context, en alleen het kosten-subdoel blijft over. Dat geeft het subthema geen themascore (4.3). Ook zonder die omzetting is de uitkomst eenzijdig: de enige meetellende doelindicator (overbewoning onder lage inkomens, NL 13,4 tegen EU-P10 12,6, getoonde score ongeveer 97, "bij de Europese top") zegt niets over aanbod, terwijl het tekort 4,6% is tegen een kabinetsdoel van 2%. Het effect van bouwmaatregelen telt dan alleen als neveneffect op D4 (hooguit 2 stappen van 2% van de schaal), terwijl de kosten volledig meetellen (50 punten per 500 euro per huishouden). Dat bevoordeelt goedkope maatregelen boven bouwinvesteringen, ongeacht hun effect op het tekort.
   - Herstel had gekund via een bron die de richting draagt en een toegangs- of tekortindicator met bruikbare schaal. Er is geen herstelronde meer.

2. **`kader.json`, `koopmarkt-starters`: voorlopige definities en geen meetellende verdelingsindicator.**
   - 4.1 verplicht minstens één verdelingsindicator. `toegang-starters` is `context` en heeft `huidig: null` en een voorlopige definitie, `leennormen` heeft `indicator` "Voorlopig" en geen waarde (KL-WON-008, KL-WON-011). Het kader stelt zelf dat het subthema niet ter goedkeuring komt.
   - `overbelasting-eigenaren-hypotheek` heeft alleen WON-004 als richtingbron (algemeen, niet over hypotheeklasten), dus ook hier H11.25. De indicator zit bovendien op EU-P10 (1,1 tegen 1,02) en meet de rente na belastingvoordeel, niet aflossing: minder hypotheekrenteaftrek verhoogt de indicator, een aflossingseis niet. Dat is een inhoudelijke scheefheid die het kader zelf benoemt.

3. **`kader.json`, `verduurzaming-woningvoorraad` > `administratieve-lasten-verduurzaming`, `efg-labels`, `co2-woningen`: subdoelen zonder definitie en geen uitkomstindicator voor het onderwerp.**
   - `administratieve-lasten-verduurzaming` heeft `eenheid` "nog vast te stellen", `indicator` "Voorlopig" en geen richtingbron. Een subdoel is altijd meetbaar (4.1), en bij goedkeuring worden subdoelen bevroren (4.2).
   - De uitkomsten voor verduurzaming zelf (CO2, energielabels) zijn terecht `context` (H11.24, H11.25), maar dan meet alleen `warm-wonen-lage-inkomens` mee. Het klimaateffect telt alleen als neveneffect, terwijl de kosten volledig meetellen. Zelfde scheefheid als bij punt 1.
   - Richting `warm-wonen-lage-inkomens`: de aanvullende bron zegt dat de indicator "explicitly focuses on affordability" (WON-004). Dat beschrijft de indicator en draagt de richting zwak (H11.25).

4. **`kader.json`, `dakloosheid-sociale-huur`: geen enkel subdoel dat meetelt.**
   - `dakloze-mensen` heeft geen schaal (drie meetjaren na de breuk van 2022, H11.22), `zoektijd-sociale-huur` heeft `indicator` "definitie nog vast te stellen", geen waarde en geen schaal, `urgentieregeling` is context. Alleen het kosten-subdoel blijft over (KL-WON-013). Er is geen subthemascore (4.3). Het kader zegt dit zelf.

## Verbeterpunten (niet blokkerend)

Pilot `betaalbaarheid-huur`:

1. **Richtingbron `overbelasting-huur-marktprijs` en `overbelasting-huur-gereduceerd`:** deze hebben WON-004 (algemeen) en WON-005 (huren gematigd laten stijgen, dus over huurprijzen, niet over overbelasting). `overbelasting-lage-inkomens` heeft daarnaast WON-003 (Social Scoreboard). H11.25 vraagt een bron die de richting zelf draagt. WON-005 draagt voor huurlasten de richting aanvaardbaar, daarom niet blokkerend, maar voeg WON-003 toe aan beide indicatoren om de onderbouwing gelijk te trekken.
2. **Overlap `overbelasting-lage-inkomens` met `overbelasting-huur-gereduceerd` (H11.30):** 61,0% van de personen onder 60% van de mediaan zit in RENT_FR (WON-038), en 68,6% is huurder (WON-037). De groepen zijn niet dezelfde, dus H11.30 letterlijk niet geschonden, maar het effect van een maatregel op arme huurders met gereduceerde huur telt in twee meetellende subdoelen. Het kader noemt de overlap voor de scoringsruns. De toetser van het dossier moet de overlapfactor (5.3.2) hierop controleren.
3. **Groepsindeling (H11.29, 5.4):** sociale huurders (KL-WON-005) en inwonende woningzoekenden (KL-WON-019) hebben een kennislacune. Particuliere verhuurders staan als voorbeeldgroep in 5.4, maar zijn in de indeling alleen als zin in `kader.md` §5 en in de naam van `eigenaar-bewoner` aanwezig, zonder kennislacune. Zij zijn de belangrijkste verliezers van huurregulering en vallen nu in een groep van 63,2% van de bevolking. Leg dit vast in een lacune voordat het dossier wordt getoetst, en laat de scorer incidentie bij verhuurders expliciet schrijven.
4. **Niet-herleidbaar getal:** `kader.md` §3: "EU-27-gemiddelde 29,0" heeft geen bron. Het ongewogen gemiddelde van de 27 landwaarden is 28,6. Noem de bron of schrap het getal.
5. **`toegang-huurwoning.richtingOnderbouwing.soort`** is `parlement`, maar de bron is een memorie van toelichting (een kabinetsstuk, geen parlementsbesluit). Idem `woningtekort` en `dakloze-mensen`. Het subdoel telt niet mee, dus niet blokkerend. Gebruik `kabinet` of `consensus`.
6. **`regulering-huurprijs` en het aantal subdoelen:** de pilot heeft zes subdoelen, waarvan een context-indicator zonder waarde. 4.1 noemt 2 tot 5. Gelezen als "meetellende en meetbare subdoelen" (4.2 noemt een context-indicator geen doelindicator) zijn het er vijf. Laat de eigenaar dat bevestigen.
7. **Kosten-subdoel `richtingOnderbouwing`:** `soort: consensus` zonder bron bij alle vijf subthema's. De richting is vastgelegd in 4.1 en 4.4. Zet de soort op iets wat dat zegt of laat de eigenaar vastleggen dat het kosten-subdoel buiten H11.25 valt.
8. **Toegangsmeting:** WoON meet 28 maanden (corporatie) en 9 maanden (private huur) voor huishoudens die al verhuisd zijn. Het kader noemt dit. Laat laag 2 van de publiekstekst dit expliciet zeggen ("toegang is niet gemeten").
9. **`efg-labels.politiekDoel.soort`, `co2-woningen`:** ongewijzigd uit ronde 2, nu consistent behandeld. Geen actie.

## Aandachtspunten voor de eigenaar en de hoofdagent (geen kaderfouten, wel vóór publicatie van scores)

1. **Structurele weging in de pilot:** drie meetellende subdoelen meten de lasten van mensen die al huren. Toegang telt alleen als neveneffect op D4 (hooguit twee stappen van 2% van de schaal, 5.3.5 en 6.1), terwijl huurregulering geen budgettaire kosten heeft en dus niets inlevert op het kosten-subdoel. Een regulerend pakket wint zo structureel van een pakket dat vooral het aanbod vergroot. De methodiek (H11.6, H11.21) legt dat zo vast en het kader volgt die regels, dus dit is geen kaderfout. Het maakt de gevoeligheidsanalyse en de kennislacune KL-WON-018 wel zwaar: publiceer de uitkomst van de pilot nooit zonder de zin dat toegang voor woningzoekenden niet is gemeten.
2. **Banden uit H11.27 zijn bij ruisige reeksen onrealistisch smal.** RENT_MKT: band 39,50 tot 39,58 in 2030, terwijl de reeks na de breuk tussen 39,5 en 47,9 schommelt. Overbewoning (woningbouw, afgekeurd): band 13,4 tot 13,4 bij een reeks tussen 8,6 en 17,1. De helling is bijna nul, dus "helling x 1,5" geeft geen band. Dat volgt de methodiek letterlijk, maar de onzekerheid van de basislijn wordt zo onderschat.
3. **Begrenzing van het midden en de driehoeksverdeling (ronde 2, aandachtspunt A):** voor RENT_FR is het midden 12,9 en ook de bovengrens van de band (0 tot 12,9). De mediaan van een driehoeksverdeling met top op de bovengrens is circa 9,1, dus de getoonde score "huidig beleid" 2030 is ongeveer 39 terwijl de score bij het midden ongeveer 2 is. Op de pakketkeuze heeft dit geen effect (dezelfde trekkingen voor beide scenario's), op de getoonde score "huidig beleid" wel. Laat de eigenaar kiezen: toon het midden, of begrens de verdeling.
4. **Samenstelling RENT_MKT en RENT_FR (KL-WON-003):** het aandeel RENT_MKT onder de Nederlandse bevolking is 5,5% (2025) en RENT_FR 25,7% (WON-039). RENT_MKT telt één derde mee in de themascore van de pilot, ondanks een klein en niet bevestigd segment. Equal weighting is de methodiek (H9.3). Let in het dossier op maatregelen die woningen tussen de twee categorieën laten schuiven (bijvoorbeeld regulering van middenhuur): die veranderen beide indicatoren zonder dat de lasten van dezelfde huishoudens veranderen.

## Gecontroleerde claims

Eigen ophaal op 2026-10-31 bij Eurostat (`ilc_lvho07a`, `ilc_lvho07c`, `ilc_lvho05a`, `ilc_mdes01`, `ilc_lvho02`) en bij CBS StatLine (`86127NED`, `85949NED`).

| # | Claim | Resultaat |
|---|---|---|
| 1 | `ilc_lvho07a` B_60 NL 2016-2025: 42,9 (b), 40,9, 40,6, 39,6, 33,3, 34,1, 41,2, 34,5, 27,9, 29,9; helling -1,412 | Klopt. Enige breukvlag is `b` op 2016 (begin van het venster). Trend 22,8 en 15,8, band 19,3 en 8,7, midden 27,9: klopt volgens H11.11, H11.23, H11.27. |
| 2 | RENT_MKT NL 2021-2025: 40,7 / 41,4 / 47,9 / 43,9 / 39,5; helling +0,010; midden 39,55 en 39,60 | Klopt. Vijf meetjaren na de breuk, dus standaardtrend (H11.16). |
| 3 | RENT_FR NL 2021-2025: 21,2 / 26,1 / 21,9 / 14,3 / 12,9; helling -2,84; trend -1,3 en -15,5; band 0 tot 12,9 | Klopt (H11.16, H11.23, H11.27). |
| 4 | Schaal `overbelasting-lage-inkomens`: P10 16,30, P25 20,45, P75 31,70, P90 44,76 (27 landen) | Klopt. |
| 5 | Schaal RENT_MKT: 14,00 / 18,25 / 27,00 / 37,56 (27 landen) | Klopt. |
| 6 | Schaal RENT_FR: 2,95 / 4,40 / 10,325 / 13,10 (26 landen, DK ontbreekt) | Klopt. |
| 7 | Schaal OWN_L: 1,02 / 1,75 / 5,25 / 10,84; overbewoning: 12,6 / 21,95 / 37,85 / 41,6; warm wonen: 8,14 / 10,4 / 25,25 / 32,2; eigenwoningbezit: 60,2 / 67,85 / 84,15 / 90,44 | Klopt. |
| 8 | Overbewoning NL 2016-2025, helling +0,002; warm wonen helling +1,749, midden 21,6, band 34,4 en 47,5 | Klopt. |
| 9 | Groepsindeling `86127NED` 2024: 11.341,2 (0,6% arm), 2.443,8 (9,4%), 3.722,3 (6,9%); tot 150% van de grens 3,3% / 64,6% / 18,7% | Klopt. Som met 289.000, 33.000 en restgroep 113.642 geeft 17.942.942. Geen groep boven 80% (grootst 63,2%). Kwetsbaar-criterium H11.13 en H11.29 juist toegepast. |
| 10 | CBS woonquote 2024 (`85949NED`): corporatie 25,4; niet-corporatie 34,2; eigenaren 18,7; eerste kwintiel huurders 33,0 | Klopt. |
| 11 | WON-037 en WON-038: 68,6% van de personen onder 60% mediaan huurt, 61,0% in RENT_FR | Gelezen via de URL-filters in `bronnen.json`, citaten door het bronscript bevestigd. Consistent met de overlap in `kader.md`. |
| 12 | WON-004 als richtingbron voor overbewoning en voor de tenure-indicatoren | Draagt de claim niet (algemeen beleid, niets over overbewoning). Basis voor blokkerend punt 1 en verbeterpunt 1. |
| 13 | WON-018 als richtingbron voor overbewoning | Is een definitie (H11.25). Blokkerend punt 1. |
| 14 | WON-023: 28 maanden corporatie, 9 maanden private huur; kop 29 | Bronscript bevestigt; correct als niet-meetellend. |
| 15 | WON-012 (MvT 36512): urgentieregeling is een gebod; beëindiging van dakloosheid in 2030 | Citaten in de bron aanwezig; bron is een kabinetsstuk (verbeterpunt 5). |
| 16 | H11.22: geen schaal met basis `nl-25jaar` of `nl-2jaar` meer in het kader | Klopt, alle schalen zijn `eu27` of `null`. |
| 17 | H11.31: URL's in `bronnen.json` zijn gefilterd op land, jaar, eenheid en dimensies | Klopt voor alle Eurostat-API-bronnen in `bronnen.json`. |
| 18 | Kennislacunes KL-WON-001 tot en met KL-WON-020 bestaan en worden gebruikt | Klopt. |

Niet van toepassing in de kaderfase: kwadranten, steelman, spiegelrun, blind scoren en publiekstekst. Eenzijdigheid is getoetst op het niveau van indicatoren, labels en groepsindeling.

## Verslag aan de hoofdagent

Pilot `betaalbaarheid-huur` is goedgekeurd. De twee blokkerende punten uit ronde 2 zijn opgelost, de cijfers kloppen opnieuw (Eurostat en CBS zelf opgehaald), en de pilot voldoet aan H11.1 tot en met 31. Voor `kader.json` staat top-level en `betaalbaarheid-huur` op `goedgekeurd`.

- `woningbouw-aanbod`: afgekeurd. De richtingbron van `overbewoning-lage-inkomens` is een definitie (H11.25). Zonder dat subdoel meet niets mee, en met dat subdoel zegt de score niets over aanbod en bevoordeelt de weging goedkope maatregelen.
- `koopmarkt-starters`, `verduurzaming-woningvoorraad`, `dakloosheid-sociale-huur`: afgekeurd op voorlopige definities en het ontbreken van meetellende indicatoren. Het kader zei zelf al dat ze niet ter goedkeuring waren; ze zijn nu `afgekeurd` in plaats van `concept` omdat dit de laatste ronde is. Het zetten van `niet-gepubliceerd` met reden is aan de hoofdagent (`onderzoek/README.md`).
- Vóór het scoren van de pilot: voeg een kennislacune voor particuliere verhuurders toe (verbeterpunt 3), neem de overlap tussen de drie overbelastingsindicatoren mee in de dossiertoets, en leg de eigenaar de aandachtspunten 1 tot en met 3 voor.
