# Dakloosheid en sociale huur: kader subthema

Peildatum 31 oktober 2026. Methodiek v1.6. Status concept. Dit bestand hoort bij `kader-subthema.json` en `bronnen-kader.json`. Het vervangt het subthema niet in `onderzoek/wonen/kader.json`.

Twee subdoelen tellen mee: zware woondeprivatie van mensen onder 60% van de mediaan, en zware woondeprivatie van personen onder 18. Beide hebben een EU-schaal over 26 landen in 2023 (Ierland ontbreekt) en een richting uit de Lissabon-verklaring over adequate huisvesting, niet uit een wet die het percentage noemt. Het aantal dakloze mensen (33,0 duizend op 1 januari 2024, politiek doel 0) en de actieve zoektijd naar een corporatiewoning (28 maanden, alleen geslaagde verhuizers) meten de kern, maar hebben geen schaal en tellen niet mee. De corporatievoorraad en de urgentieregeling zijn context. De vrijheid-indicator en het kostensubdoel hebben geen gemeten waarde.

## 1. Verkenning

Het debat gaat over twee verschillende dingen die vaak door elkaar worden gehaald: hoeveel mensen geen woning hebben, en hoe lang het duurt voordat iemand een sociale huurwoning krijgt.

CBS schat het aantal dakloze mensen van 18 tot 65 jaar. Op 1 januari 2024 is dat 33,0 duizend, voorlopig (WON-1301). In 2023 was het 30,6 en in 2022 26,6 (WON-1302, WON-1303). De tabel begint in 2022 en de cijfers zijn voorlopig (WON-1304). De methode sluit sinds 2022 aan bij ETHOS Light en dekt de categorieën 1, 2, 5 en 6, categorie 3 alleen deels (WON-1305). Langdurig verblijf in de maatschappelijke opvang, uitstroom uit een instelling en dreigende huisuitzetting vallen erbuiten. Mensen die niet in de registers kunnen voorkomen, vallen er ook buiten: uitgeprocedeerde asielzoekers, mensen die illegaal verblijven, 18-minners en 65-plussers. Het nieuwsbericht splitst 2024 in 9,4 duizend uit registers en een bijschatting (WON-1306). Voor 2019 zijn geen cijfers beschikbaar. Die langere nieuwsreeks is niet gebruikt als schaal.

De Lissabon-verklaring van 21 juni 2021 roept op dakloosheid in 2030 te beëindigen en noemt toegang tot adequate, veilige en betaalbare huisvesting voor iedereen (WON-1307). De kamerbrief van 1 december 2022, drie pagina's plus het actieplan als bijlage, herhaalt die ambitie en de doelstelling het aantal dakloze mensen tot nul te reduceren (WON-1308). Het eerste principe is dat voorkomen beter is dan opvang of herhuisvesting. De brief is geen wet. De memorie van de Wet versterking regie is daarom geen parlementaire richtingbron.

Eurostat meet zware woondeprivatie (ilc_mdho06a): een overbewoonde woning met minstens een gebrek. De metadata koppelt die indicator aan SDG 11. Sinds 2020 verschijnt hij elke drie jaar. 2021 en 2022 zijn niet gepubliceerd (WON-1309). EU-SILC gaat over particuliere huishoudens. Collectieve huishoudens en instellingen vallen er in de regel buiten (WON-1310). Dit is dus niet het CBS-aantal dakloze mensen.

Onder mensen met een inkomen onder 60% van de mediaan was het aandeel in Nederland in 2023 5,4%, statusvlag e (WON-1311). Bij personen onder 18 was het 2,2%, ook vlag e (WON-1314). In de EU-doorsnede van 2023 ontbreekt Ierland. De percentielen rusten op 26 landen.

WoON 2024 meet de actieve zoektijd van huishoudens die in de afgelopen twee jaar al zijn verhuisd. Naar een corporatiewoning was dat gemiddeld 28 maanden (WON-1323). De kop van de figuur zegt 29 maanden. De tabelregel Totaal zegt 28, en voor een private huurwoning 9. RIGO (26 mei 2025) schrijft dat een landelijk cijfer voor de gemiddelde inschrijftijd of zoekduur onderzoeksmatig onmogelijk is, omdat de verdeelsystemen verschillen (WON-1324). Dat is een andere grootheid dan de WoON-zoektijd van geslaagde verhuizers.

De Autoriteit woningcorporaties schrijft op 29 januari 2026 dat corporaties 2,4 miljoen huishoudens huisvesten en dat het huidige aandeel corporatiewoningen 27% is (WON-1321). Om dat aandeel te houden zijn meer investeringen nodig dan de Nationale Prestatieafspraken. Corporaties wijzen rond de 180.000 woningen per jaar toe (186.000 in 2023 en 2024). De Aw schrijft dat de Wet versterking regie niet per 1 januari 2026 in werking trad en naar verwachting op 1 juli 2026 zou treden. Of dat is gebeurd, is in de geopende bronnen niet vastgesteld.

De memorie introduceert een verplichting voor elke gemeente om een huisvestingsverordening met een urgentieregeling vast te stellen (WON-1322). Dat is een gebod. Een bedrag of urental administratieve lasten van die regeling staat er niet in.

Aedes schat uit een enquête onder meer dan 120 corporaties, doorgerekend naar de sector, dat in 2024 zo'n 1.300 huishoudens noodgedwongen hun huis uit moesten (WON-1327). De tekstlaag geeft geen volledige reeks exacte jaartotalen. Een reeks van uitstroom uit de opvang naar een zelfstandige woning is in de geopende bronnen niet gevonden.

Het aandeel mensen onder 60% mediaan met een achterstand op huur of hypotheek was in Nederland in 2025 7,1% (WON-1328). Alle 27 EU-landen hebben in dat jaar een waarde. De Lissabon-zin over huisuitzettingen noemt dit percentage niet. Het is daarom geen subdoel (H11.25).

Een planbureauprognose voor het aantal dakloze mensen of voor zware woondeprivatie is in de geopende bronnen niet gevonden. De basislijnen zijn standaardtrends.

## 2. Kaderversie 1

Het subthema in `kader.json` heeft status niet-gepubliceerd. Drie toetsrondes:

Ronde 1 (commit e0175ed) keurde af omdat bij het gebod van de urgentieregeling een vrijheid-indicator ontbrak. Verbeterpunt: de richting "parlement" hing aan de memorie, en een memorie is geen parlementair besluit.

Ronde 2 (commit 41c2c20) liet de urgentieregeling als context staan, met een kennislacune voor de vrijheid. Het subthema bleef concept: de zoektijd had nog geen definitie, en het aantal dakloze mensen had geen schaal.

Ronde 3 (commit fef5ece) keurde af omdat geen subdoel meetelde. De zoektijd stond als "definitie nog vast te stellen", zonder waarde en zonder schaal. Alleen het kostensubdoel bleef over. Verbeterpunt: de richting van het aantal dakloze mensen hoort geen soort parlement te hebben.

Methodiek v1.6 laat realistische schattingen toe met een ruime band en benoemde aannames. De eis van tien vergelijkbare metingen, of anders een EU-vergelijking, is niet versoepeld. Een richting "wet" mag alleen als de wet de indicator noemt.

Hoe de punten nu zijn opgelost:

- Het gebod blijft context (`urgentieregeling`). Ernaast staat `administratieve-lasten-urgentie` met richting lager-beter volgens H11.14, zonder verzonnen bedrag (KL-WON-1304).
- Twee subdoelen tellen mee, allebei met een EU-schaal en een bron die de richting draagt. Het zijn niet het aantal dakloze mensen en niet de zoektijd. Die twee blijven in het kader, met schaal null, omdat een schaal verzinnen de toets van ronde 3 niet oplost.
- De zoektijd is de WoON-grootheid: actieve zoektijd in maanden van huishoudens die in de afgelopen twee jaar naar een corporatiewoning zijn verhuisd. Waarde 28. Geen "definitie nog vast te stellen".
- De richting van het aantal dakloze mensen is consensus, op de kamerbrief die het aantal tot nul noemt. Soort kabinet voor het politieke doel 0. Geen parlement, geen memorie.

## 3. Subdoelen

| Id | Rol | Telt mee | Waarde | Schaal |
| --- | --- | --- | --- | --- |
| dakloze-mensen | doel | nee | 33,0 duizend (2024, voorlopig) | null |
| zware-woondeprivatie-laag | verdeling | ja | 5,4% (2023, vlag e) | EU, 26 landen |
| zware-woondeprivatie-kinderen | doel | ja | 2,2% (2023, vlag e) | EU, 26 landen |
| zoektijd-corporatie | doel | nee | 28 maanden (2024) | null |
| corporatievoorraad | context | nee | 27% (rapport 2026) | null |
| urgentieregeling | context | nee | geen | null |
| administratieve-lasten-urgentie | vrijheid | nee | geen | null |
| maatschappelijke-kosten | kosten | nee, wel in de pakketkeuze | rekenmodel | null |

H11.38: kosten en context tellen niet mee voor de grens van 2 tot 5. Er zijn twee meetellende subdoelen. Dat is het minimum.

H11.20. Zware woondeprivatie meet de toestand van een woning die er al is: alleen D1, niet D4 en niet D2. Het aantal dakloze mensen meet het ontbreken van een woning: D1 en D4. De zoektijd meet de zoektocht van wie een corporatiewoning heeft gevonden: D4. De voorraad is een middel en heeft geen uitkomstdoel. De vrijheid-indicator heeft D5. Kosten hebben D8 en D1, en sluiten neveneffecten niet uit.

H11.30 en H11.33. De twee deprivatie-indicatoren meten hetzelfde kenmerk van verschillende groepen. De overlap is 14,8% van de kleinste groep (paragraaf 4). Beide blijven meetellen.

## 4. Rekenregels

Percentielen: sorteren van laag naar hoog, positie = (n - 1) x p, lineaire interpolatie (PERCENTILE.INC). n = 26. Vlag e blijft meegeteld. Ierland ontbreekt in beide doorsneden.

### 4.1 Zware woondeprivatie, onder 60% mediaan, 2023

Landen van laag naar hoog. Een e achter het getal is de Eurostat-vlag estimated.

MT 0,3. CY 2,9 e. FI 3,1 e. LT 4,3. EE 4,5 e. DE 4,8 e. DK 5 e. LU 5,4 e. NL 5,4 e. HR 6 e. BE 6,2. SE 6,4 e. ES 6,7 e. PL 8. SI 8,5. IT 8,9. CZ 10,9 e. FR 13,7. AT 14,2. EL 14,8. PT 14,8. SK 15,2 e. BG 15,8. HU 16,1 e. LV 16,5. RO 26,2.

P10 = 3,7. P25 = 5,1. P75 = 14,65. P90 = 15,95.

Nederlandse reeks, B_60, leeftijd totaal (WON-1329). 2016 heeft vlag b en valt buiten het venster. 2021 en 2022 zijn niet gepubliceerd.

| Jaar | Waarde | Vlag |
| --- | --- | --- |
| 2017 | 4,3 | |
| 2018 | 3,5 | |
| 2019 | 4,4 | |
| 2020 | 5,6 | |
| 2023 | 5,4 | e |

Vijf metingen na de breuk. H11.16: dat is genoeg voor de standaardtrend. H11.26: dit is geen Nederlandse schaal van tien meetjaren, en ook geen reeks van zes metingen over vijftien jaar. De schaal is daarom de EU-doorsnede, niet `nl-25jaar`.

OLS met het kalenderjaar als x. Helling +0,2745 procentpunt per jaar. Laatste meting 5,4 in 2023. Onbegrensde trend: 7,3 in 2030 en 8,7 in 2035. Gemeten bereik van het venster: 3,5 tot 5,6. H11.23: het midden wordt begrensd op 5,6. H11.27: de band loopt van geen verandering (5,4) tot de verandering maal 1,5. Hoog is 8,3 in 2030 en 10,3 in 2035. Laag is 5,4. Geen planbureauprognose, dus geen methode prognose.

### 4.2 Zware woondeprivatie, personen onder 18, 2023

MT 0,4. FI 0,9 e. DK 1,5 e. NL 2,2 e. CY 2,5 e. BE 3,1. DE 3,2 e. HR 3,3 e. LU 3,4 e. SE 3,4 e. ES 4,2 e. EE 4,6 e. CZ 4,8 e. LT 5,4. SI 5,6. PL 6. SK 7,1 e. AT 8. FR 8,1. IT 9. BG 10,6. PT 10,7. HU 11,2 e. EL 11,6. RO 15,5. LV 16,1.

P10 = 1,85. P25 = 3,225. P75 = 8,775. P90 = 11,4.

Nederlandse reeks (WON-1330). 2016 heeft vlag b.

| Jaar | Waarde | Vlag |
| --- | --- | --- |
| 2017 | 1,0 | |
| 2018 | 1,6 | |
| 2019 | 2,2 | |
| 2020 | 2,1 | |
| 2023 | 2,2 | e |

Helling +0,1726 procentpunt per jaar. Onbegrensde trend: 3,4 in 2030 en 4,3 in 2035. Gemeten maximum is 2,2, gelijk aan de laatste meting. Midden blijft 2,2. Hoog is 4,0 in 2030 en 5,3 in 2035. Laag is 2,2.

De cel voor 2017 bevat het gehele getal 1. Dat getal is niet als kaal citaat gebruikt, omdat het in een Eurostat-bestand vaker voorkomt. De vindplaats noemt de gefilterde URL (WON-1315).

### 4.3 Aantal dakloze mensen

Reeks na de breuk: 26,6 (2022), 30,6 (2023), 33,0 (2024). OLS-helling +3,2 duizend per jaar. Drie metingen is minder dan vijf. H11.12 en H11.16: midden = geen verandering = 33,0. Dat is ook het gemeten maximum. Onbegrensde trend: 52,2 in 2030 en 68,2 in 2035. Maal 1,5 op de verandering: hoog 61,8 en 85,8. Laag 33,0.

Fysiek bereik: 0 tot de bevolking op 1 januari 2024 gedeeld door 1.000. Die bevolking is 17.942.942 (WON-1325). Het maximum is 17942,942. De band blijft daarbinnen.

Het 95%-betrouwbaarheidsinterval staat twee keer in het nieuwsbericht. Het is daarom geen citaat en geen band van de basislijn. De basislijnband is de methodiekband, niet het CBS-interval.

### 4.4 Overlap

Bevolking op 1 januari 2025: 18.044.027 (WON-1319). Som van de enkelvoudige leeftijden 0 tot en met 17 uit demo_pjan (WON-1320): 3.293.205, ofwel 18,3%. Armoederisico 2025: 13,4% van alle personen en 10,9% van de personen onder 18 (WON-1318, WON-1317).

Aandeel van de personen onder de 60%-grens dat jonger dan 18 is: (0,109 x 3.293.205) / (0,134 x 18.044.027) = 14,8%. De kleinste groep is de groep onder de inkomensgrens (13,4% tegen 18,3%). 14,8% is minder dan de helft.

Aannames, benoemd: de januaribevolking is niet de SILC-populatie, en de deprivatie is van 2023 terwijl het armoederisico van 2025 is. Het gat tot 50% is groot. Beide subdoelen blijven meetellen. De hoofdagent zet 14,8% als overlapaanwijzing in het sjabloon (H11.33).

### 4.5 Zoektijd, voorraad, kosten

Zoektijd: een meting, 28 maanden. Geen trend. De Aw noteert dat het WoON om de vier jaar verschijnt (WON-1321).

Voorraad: context, geen trend. 27% is de huidige stand in de zin van de Aw, zonder aparte peildatum. Niet de dekkingsratio, die in hetzelfde rapport ook op 27% staat.

Kosten: score 50 bij de kosten van het huidige beleid, 50 punten per 500 euro per huishouden per jaar, begrensd op 0 en 100 (H11.1). Noemer 8.474.674 particuliere huishoudens op 1 januari 2026 (WON-1326). De waarde vult het rekenmodel.

## 5. Groepen, vrijheid, bovenkant

De groepsindeling en de extra indeling in `kader.json` zijn niet gewijzigd. Eigenaar-bewoner, huur met huurtoeslag, huur zonder huurtoeslag, institutioneel, dak-en-thuisloos en overig-particulier blijven de groepen. Dak-en-thuisloos is de groep van 18 tot 65 jaar. Kinderen en 65-plussers die dakloos zijn, zitten daar niet in (KL-WON-1311). Sociale huurders zijn geen eigen groep. Inwonende woningzoekenden zijn geen eigen groep. Dat melden, niet repareren in dit bestand.

De urgentieregeling is een gebod (H11.14). De richting ervan is omstreden, dus context, zonder D5. De vrijheid-indicator meet de administratieve lasten bij een gelijke kans op een woning. Lager is beter. Er is geen euro of uur gevonden. Het subdoel telt niet mee.

De bovenkant (een zeer ruime of zeer zekere woonsituatie) heeft geen bron die de richting draagt (KL-WON-1308). Er is geen subdoel van gemaakt.

## 6. Wat volledig is en wat niet

Volledig genoeg om te toetsen: de verkenning op primaire bronnen, twee meetellende subdoelen met percentielen en trend, het aantal dakloze mensen met politiek doel en een eerlijke schaal null, een gedefinieerde zoektijd zonder schaal, de voorraad als middel, de urgentieregeling als context, een vrijheid-indicator zonder verzonnen getal, het kostensubdoel, de kennislacunes, en per afkeurpunt van kaderversie 1 hoe het is opgelost.

Niet volledig, en ook niet als volledig gepresenteerd:

- Er is geen score van dakloosheid zelf. Drie voorlopige jaren en geen EU-reeks van dezelfde grootheid.
- Er is geen score van de toegang tot sociale huur. De zoektijd dekt alleen wie al een corporatiewoning vond. Wachtlijsten, uitstroom uit de opvang en huisuitzettingen hebben geen reeks van tien vergelijkbare metingen.
- De richting van de woondeprivatie noemt het Eurostat-percentage niet. De koppeling loopt via adequate huisvesting en de SDG-metadata. KL-WON-1312 legt dat bloot.
- Of de Wet versterking regie na 1 juli 2026 in werking is getreden, is niet vastgesteld.
- 2025 van de daklozentelling stond op de peildatum niet in StatLine, tegen de aankondiging in de tabeltoelichting in.
