# Kader Onderwijs, cultuur en media (versie 1, herstelronde 1)

Peildatum: 2026-10-31. Bronnen gecontroleerd: 2026-10-31. Status: concept.
Methode: `docs/methodiek.md` v1.2, hoofdstuk 4, 5.4 en H11 punten 1 tot en met 31. Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (OND-001 tot en met OND-029).

Herstelronde 1 verwerkt de blokkades uit `kader.toets.md` en de v1.2-regels die die toets nog niet als blokkade had (H11.6, H11.24 tot en met H11.31). Alle statussen staan op concept. Alleen de toetser zet goedgekeurd.

De startlijst uit methodiek 3 is niet samengevoegd. Zes subthema's blijven staan. Twee hebben ingevulde indicatoren. Vier zijn afgebakend en niet half ingevuld. Een subthema met een voorlopige definitie of zonder meetellende verdelingsindicator blijft concept (H11.17, methodiek 4.1).

## 0. Wat meetelt

Een subdoel telt mee in de score als de rol niet `context` is, de definitie niet voorlopig is, en `schaal` niet null is. Het kosten-subdoel telt alleen in de pakketkeuze (H11.1) en heeft hier nog geen euroreeks.

| Subthema | Status | Subdoelen met geldige schaal |
|---|---|---|
| `kansengelijkheid` | concept | 1: `voortijdig-schoolverlaten`. `schooluitval-buiten-eu` heeft schaal null en telt niet mee. Geen meetellende verdelingsindicator, daarom concept (4.1, KL-OND-016). |
| `basisvaardigheden` | concept | 2: `laag-presteren-rekenen` en `laag-presteren-lezen`. De verdeling naar sociaal-economische status is voorlopig, daarom concept (H11.17, KL-OND-001). |
| `lerarentekort` | concept | 0 |
| `onderwijsvrijheid-stelsel` | concept | 0 |
| `mbo-hoger-onderwijs` | concept | 0 |
| `cultuur-publieke-omroep` | concept | 0 |

Drie subdoelen hebben een geldige schaal. Geen subthema is goedgekeurd, dus een gepubliceerde themascore gebruikt er nog geen. Kosten: zes subdoelen, leeg, alleen voor de pakketkeuze zodra de inventaris bedragen levert (KL-OND-013).

## 1. Schaal en basislijn

P10, P25, P75 en P90 zijn lineair geinterpoleerd. Positie = (n - 1) x p, zoals Excel PERCENTILE.INC. In `kader.json` is `p10` het kleinste getal. Bij `lager-beter` hoort 100 bij `p10`. Dat omkeren doet het rekenmodel. De 27 landwaarden per indicator staan in paragraaf 6, met een URL die op jaar en eenheid filtert (H11.31).

Meetjaren zijn metingen, niet kalenderjaren (H11.26). Een reeks die minder vaak meet, zoals PISA, gebruikt de standaardtrend bij minstens 6 metingen over minstens 15 jaar, met een maximum van 10 metingen. Zijn er minder dan 10, dan tellen alle metingen zonder breuk.

Reeksbreuk (H11.12): alleen de periode vanaf de laatste Eurostat-vlag `b`. Vijf of meer meetjaren: standaardtrend. Minder dan vijf: het midden is geen verandering.

Elke trend (H11.23 en H11.27): het midden stopt bij de laagste of hoogste gemeten waarde in de gebruikte periode. De band loopt van geen verandering tot de onbegrensde trend maal 1,5, en blijft binnen `bereik`. Voor deze percentages is dat 0 tot 100. Er is geen planbureauprognose van deze indicatoren tot 2035 gevonden. De CPB-pagina van de middellangetermijnraming tot en met 2030 (juli 2025) noemt ze niet. Daarom `standaardtrend`, niet `prognose+trend` (H11.28, KL-OND-022).

Getallen in de basislijn zijn afgerond op een decimaal, dezelfde precisie als de bron. De onafgeronde uitkomst staat in de vindplaats.

Kosten: H11.1, 50 punten per 500 euro netto last per huishouden per jaar. Noemer: 8.474.674 particuliere huishoudens op 1 januari 2026 (OND-007, definitief). `bereik` van het kosten-subdoel is null: een eurobedrag heeft hier geen natuurlijk plafond. De score zelf begrenst H11.1 op 0 tot 100.

## 2. Kansengelijkheid

De definities van de twee schooluitval-indicatoren zijn niet voorlopig. Het subthema blijft concept omdat de verdelingsindicator niet meetelt.

### Indicatoren

Eurostat telt iemand van 18 tot 24 jaar als early leaver als die ten hoogste lager secundair onderwijs heeft afgerond en geen onderwijs of training volgt (OND-005). De gebruikte cel is `wstatus=POP` (de bevolking), niet de verdeling naar werk.

1. **schooluitval-buiten-eu** (verdeling, telt niet mee): geboren buiten de EU-27. NL 2025: 12,4% (OND-025). Onder in Nederland geboren jongeren: 6,7% (OND-026, geen apart subdoel). Schaal null (H11.22, KL-OND-016).
2. **voortijdig-schoolverlaten** (doel, telt mee): alle 18- tot 24-jarigen. NL 2025: 7,4% (OND-023). EU-27: P10 3,84, P25 6,00, P75 9,85, P90 11,24 (OND-024, paragraaf 6). NL zit tussen P25 en P75. Statistics Explained noemt een EU-gemiddelde van 9,1% (OND-005).
3. **netto-budgettaire-last** (kosten): rekenmodel, H11.1. D1 en D8 op dit subdoel sluiten neveneffecten niet uit (H11.19).
4. **kwalificatieplicht** (context): artikel 4b van de Leerplichtwet is een gebod. De richting van een ruimere of smallere plicht telt niet mee (H11.14, H11.24). Geen D5, zodat de vrijheidscheck een neveneffect blijft (H11.6).

D1 staat niet op de twee schooluitval-subdoelen. Het percentage meet geen inkomen, koopkracht, werk of lasten (H11.20). D4 blijft als label voor de onderwijsuitkomst. Labels sluiten neveneffecten niet uit (H11.6).

### Richting

Lager is beter, soort consensus: het EU-doel is dat het aandeel early leavers in 2030 onder 9% ligt (OND-005). Die zin noemt de indicator.

Artikel 4b van de Leerplichtwet legt een inschrijvingsplicht tot een startkwalificatie of het 18e jaar (OND-006). De wet noemt het Eurostat-percentage niet. Soort wet is daarom niet gebruikt (H11.25).

De startkwalificatie is een diploma havo, vwo of een mbo-opleiding als bedoeld in de Wet educatie en beroepsonderwijs (OND-006, artikel 1). Dat is een andere grens dan "ten hoogste lager secundair". Het Nederlandse instroomcijfer van nieuwe voortijdig schoolverlaters is ook een andere indicator (KL-OND-004).

Geen `politiekDoel`. De Regeling regionaal programma en Doorstroompuntfunctie 2026-2029 (OND-028, artikel 2.3) zet een streefcijfer van 18.000 nieuwe voortijdig schoolverlaters in studiejaar 2025/2026 en 23.000 in de studiejaren 2026/2027 tot en met 2029/2030. Dat is een aantal nieuwe uitvallers, niet dit percentage (KL-OND-005). Het EU-doel van minder dan 9% is niet als Nederlandse norm geopend.

### Reeksbreuk 2021

Op de Nederlandse reeks `wstatus=POP` staat een vlag `b` op 2014, 2019 en 2021 (OND-003). De laatste breuk is 2021 (5,1). Daarna: 5,6, 6,2, 7,0, 7,4. Vijf meetjaren, dus de standaardtrend (H11.12). Helling +0,60 procentpunt per jaar.

De onbegrensde trend komt op 10,4 (2030) en 13,4 (2035), boven het gemeten maximum 7,4. Het midden stopt op 7,4 (H11.23). De band loopt van 7,4 (geen verandering) tot de onbegrensde trend maal 1,5: 11,9 in 2030 en 16,4 in 2035 (H11.27). Beide blijven binnen 0 tot 100.

16,4 in 2035 ligt boven P90 (11,24). De getoonde score loopt dan tegen 0 aan. De pakketkeuze rekent door (H11.15).

In de EU-27 van 2025 hebben Kroatie en Luxemburg vlag `u`, Frankrijk en Spanje vlag `d`, Denemarken vlag `b`. Ze blijven in de percentielen. P10 (positie 2,6) ligt tussen Ierland (3,6) en Polen (4,0).

H11.30: `schooluitval-buiten-eu` is een deelgroep van dezelfde leeftijd. Omdat dat subdoel niet meetelt, is er in de score geen dubbele populatie. Krijgt die deelgroep later een geldige schaal, dan wordt het totaal of de deelgroep context. Het gewicht van de deelgroep in de 7,4% is niet vastgesteld (KL-OND-003).

### Buiten de EU: schaal null

In 2025 ontbreekt het cijfer voor twaalf lidstaten (KL-OND-016, lijst in paragraaf 6, OND-027). Een Nederlandse schaal zou minstens tien meetjaren met dezelfde definitie vragen (H11.22). Na 2021 zijn het er vijf: 6,5 (vlag `b`), 6,3, 9,0, 12,9, 12,4. Eerdere vlaggen `b` staan op 2014 en 2019 (OND-004). Daarom `schaal` null en `schaalAlternatief` null. Het subdoel telt niet mee.

De basislijn is wel doorgerekend, zodat de oude band niet blijft staan. Helling +1,84 procentpunt per jaar. Onbegrensd: 21,6 in 2030 en 30,8 in 2035. Gemeten bereik 6,3 tot 12,9. Midden 12,9. Band van 12,4 tot 26,2 (2030) en 40,0 (2035). Die band telt niet mee in de score.

De reeks is volatiel. Een sprong van 6,3 naar 12,9 kan de enquête zijn, of een andere samenstelling van wie er buiten de EU geboren is. Het percentage kan veranderen zonder dat dezelfde jongeren een andere schoolloopbaan hebben.

## 3. Basisvaardigheden

Rekenen en lezen zijn uitgewerkt. De verdeling naar sociaal-economische status is voorlopig. Het subthema blijft daarom concept (H11.17).

De indicator is het aandeel 15-jarigen dat PISA-niveau 2 niet haalt. Eurostat noemt niveau 2 het minimumniveau (OND-002). Dit is niet het Nederlandse referentieniveau 1F of 2F. Die koppeling is niet gemaakt. PISA meet leerlingen in de steekproef, niet 15-jarigen die het onderwijs al verlaten hebben (H11.21, KL-OND-021).

Natuurwetenschappen staan in dezelfde dataset en zijn geen derde subdoel. Dat zou dezelfde leerlingen een derde keer wegen.

D1 staat niet op rekenen of lezen (H11.20). D4 blijft als label voor de onderwijsuitkomst. H11.6: dat sluit neveneffecten niet uit.

### Rekenen

NL 2025: 29,7% (OND-018). EU-27: P10 26,96, P25 28,85, P75 35,9, P90 50,52 (OND-021). NL ligt tussen P25 en P75. Geen vlag op de 27 cellen van 2025.

De Nederlandse wiskundereeks 2003-2025 heeft acht waarden en geen vlag `b` (OND-001): 10,9, 11,6, 13,4, 14,8, 16,7, 15,8, 27,4, 29,7. Het jaar 2000 staat in de tijdsdimensie zonder waarde en telt niet als meting. Acht metingen over 22 jaar voldoen aan H11.26 (minstens zes over minstens vijftien jaar, minder dan tien, dus alle acht). De metadata van 20 april 2026 noemt voor wiskunde meer dan vier vergelijkbare punten zonder breuk (OND-002). Die tekst is ouder dan de datasetupdate van 8 oktober 2026 en noemt de acht punten niet met zoveel woorden (KL-OND-014).

Helling +0,846149 procentpunt per jaar. Onbegrensde trend: 33,9 in 2030 en 38,2 in 2035, boven het gemeten maximum 29,7. Het midden is daarom 29,7 in beide horizonjaren (H11.23). De band loopt van 29,7 tot 36,0 (2030) en 42,4 (2035), de helling maal 1,5, binnen 0 tot 100 (H11.27).

### Lezen

NL 2025: 38,5% (OND-020). EU-27: P10 24,2, P25 27,85, P75 38,45, P90 47,78 (OND-022). NL ligt net boven P75.

Vlag `b` op 2009 (14,3) en op 2018 (24,1) (OND-019). De laatste breuk is 2018. Daarna 34,6 (2022) en 38,5 (2025). Drie meetjaren, minder dan vijf: het midden is geen verandering, 38,5 (H11.12). Helling over die drie punten +2,087838 procentpunt per jaar. De onbegrensde trend is 48,9 in 2030 en 59,4 in 2035. De band loopt tot die trend maal 1,5: 54,2 en 69,8 (H11.27), binnen 0 tot 100. Beide liggen boven P90.

De metadata van 20 april 2026 zegt dat de vergelijkbare leesreeks zonder breuk twee punten lang is (OND-002). Die tekst is ouder dan de datasetupdate van 8 oktober 2026, die 2025 toevoegt zonder nieuwe breukvlag (KL-OND-015).

H11.30: rekenen en lezen zijn hetzelfde cohort, een ander vak. Niet een van beide wordt context. De samenhang hoort als overlap in de inventaris en in `overlapMet` (KL-OND-020).

### Richting

Lager is beter, soort consensus. De Raadresolutie van 26 februari 2021, zoals Eurostat die weergeeft, zet het aandeel laag presterenden in lezen, wiskunde en natuurwetenschappen op minder dan 15% in 2030 (OND-002). Die zin dekt rekenen, lezen en de voorlopige verdeling. Het percentage is geen `politiekDoel` (KL-OND-005). 15% ligt onder de P10 van beide vakken in 2025. EUR-Lex gaf op de resolutie zelf geen bruikbare tekst (KL-OND-018).

### Verdeling en voorschriften

`laag-presteren-lage-ses` heeft geen cijfer. `sdg_04_40` heeft in deze download geen uitsplitsing naar sociaal-economische status (KL-OND-001).

`voorschriften-basisvaardigheden` is context (H11.14 en H11.24: een voorschrift is een middel). Een meting van administratieve lasten bij gelijk doelbereik is niet gevonden (KL-OND-002). Er is in deze run geen wettekst over referentieniveaus geopend.

## 4. Niet ingevulde subthema's

**lerarentekort.** Openstaande vacatures en onbevoegd gegeven lessen op scholen met veel leerlingen met een risico op achterstand zijn de beoogde indicatoren. Geen reeks geopend (KL-OND-006). De leerling-leraarratio is niet gebruikt: die meet geen tekort, en of een lagere ratio beter is, is omstreden. Bevoegdheidseisen zijn context, omdat het een gebod is (H11.24).

**onderwijsvrijheid-stelsel.** Of een hoger aandeel bijzonder onderwijs beter is, volgt niet uit een geopende consensus. Het subdoel is context, zonder cijfer (KL-OND-007). `toegang-school-van-richting` heeft alleen D4: het zou toegang meten, niet de vrijheid zelf (H11.20). Administratieve lasten van scholen zijn de vrijheid-indicator die wel zou mogen meetellen (H11.14), met D5 omdat dat regeldruk direct zou meten. Die meting ontbreekt, dus het subdoel telt niet mee. H11.6: het label sluit de vrijheidscheck niet uit.

**mbo-hoger-onderwijs.** Uitval zonder diploma is het beoogde doel en is niet opgehaald (KL-OND-008). D1 staat er niet op: uitval meet geen inkomen of lasten (H11.20). Het aandeel 25- tot 34-jarigen met een ho-diploma is context (H11.24 is hier niet de reden: de richting zelf is omstreden, methodiek 4.2). Ook dat cijfer is niet ingevuld.

**cultuur-publieke-omroep.** De hoogte van cultuursubsidie en van de bijdrage aan de publieke omroep is omstreden. Beide zijn context, zonder cijfer (KL-OND-009). De kosten van maatregelen lopen via het kosten-subdoel.

## 5. Groepsindeling en inkomen

Dimensie leeftijd, peildatum 1 januari 2026. Totaal 18.130.208 inwoners (OND-009, definitief). De negen groepen sommeren tot dit totaal. Iedere inwoner valt in precies een groep. De indeling is niet de inschrijving in een school of opleiding (KL-OND-010). Iemand van 16 die niet op school zit, telt mee bij 15 tot 25 jaar.

Geen groep is groter dan 80% (H11.29). De grootste is 0 tot 15 jaar: 2.683.698 / 18.130.208 = 14,8%. Het middeninkomen is 4.991.400 / 8.318.600 = 60,0% van de huishoudens in de inkomens tabel, ook onder 80%. Geboorteland, de dimensie van de verdelingsindicator, is geen groep. Een tweede indeling zou dezelfde mensen dubbel tellen. Dat staat als kennislacune (KL-OND-019).

| Groep | Personen | Onder CBS-armoedegrens (2024) | Kwetsbaar |
|---|---|---|---|
| 0 tot 15 jaar | 2.683.698 | 2,9% | nee |
| 15 tot 25 jaar | 2.203.633 | 4,6% | nee |
| 25 tot 35 jaar | 2.418.436 | 4,4% | nee |
| 35 tot 45 jaar | 2.281.240 | 3,5% | nee |
| 45 tot 55 jaar | 2.204.152 | 3,1% | nee |
| 55 tot 65 jaar | 2.505.541 | 3,1% | nee |
| 65 tot 75 jaar | 2.018.441 | 1,7% | nee |
| 75 tot 85 jaar | 1.375.320 | 1,4% | nee |
| 85 jaar of ouder | 439.747 | 1,5% | nee |

De armoedepercentages komen uit OND-012 (2024), de leeftijdstitels uit OND-029. Per groep staat het citaat in `groepsindeling.groepen[].armoede`. Geen groep haalt 50% (H11.13). OND-013 beschrijft de meetmethode en de populatie, niet de percentages. Het percentage gaat over personen in particuliere huishoudens met waargenomen inkomen. De groepsgrootte is de totale bevolking van 2026. Die populaties vallen niet samen (KL-OND-011). Er is geen armoedecijfer over 2025 in deze tabel gevonden.

De personencijfers zijn sommen van eenjarige leeftijden (OND-010). Het citaat bij elke groep is een eenjarige leeftijd, niet het groepstotaal. De som van de negen groepen is het totaal uit OND-009. Code 22000 in de bevolkingstabel is "95 jaar of ouder" en overlapt met de eenjarige leeftijden. Die code is niet meegeteld. Leeftijd 105 of ouder (code 22300, 100 personen) zit in 85 jaar of ouder.

Inkomensgroepen (H11.18), naast leeftijd. Laag = eerste kwintiel besteedbaar huishoudinkomen, midden = tweede tot en met vierde, hoog = vijfde. Bron 83932NED, 2025, voorlopig (OND-017). Een 10%-groep telt 831,9 duizend huishoudens. Laag 1.663.800, midden 4.991.400, hoog 1.663.800. Het tabeltotaal is 8.318.600. Tien afgeronde groepen sommeren tot 8.319.000. Het verschil van 400 huishoudens is afronding (KL-OND-012). Dit is niet de 8.474.674 huishoudens van 1 januari 2026. De harde regel voor de laagste inkomensgroep geldt voor de groep laag, ook al is geen leeftijdsgroep kwetsbaar volgens de armoedegrens (H11.13).

## 6. EU-27-waarden 2025

Bron: Eurostat API, geraadpleegd 2026-10-31. Geordend van laag naar hoog. Percentielen: positie = 26 x p, lineaire interpolatie tussen de buurwaarden. Voor P10 is de positie 2,6 (derde en vierde waarde, tellend vanaf 1 is dat de waarden op index 2 en 3).

**edat_lfse_14, wstatus=POP, unit=PC, time=2025 (OND-024).** URL: `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/edat_lfse_14?format=JSON&lang=EN&sex=T&age=Y18-24&unit=PC&wstatus=POP&time=2025`

HR 2,1 u, EL 3,0, IE 3,6, PL 4,0, LU 5,2 u, SI 5,5, LT 5,9, CZ 6,1, PT 6,1, SE 6,7, SK 6,8, FR 7,2 d, BE 7,3, NL 7,4, IT 8,2, BG 8,6, MT 8,6, LV 8,8, HU 9,3, CY 9,8, FI 9,9, AT 10,0, DK 10,0 b, EE 10,2, ES 12,8 d, DE 13,1, RO 15,5.

P10: 3,6 + 0,6 x (4,0 - 3,6) = 3,84. P25 = 6,00. P75 = 9,85. P90 = 11,24. Zelfde formule voor de andere indicatoren.

**sdg_04_40, wiskunde, field=EF461, unit=PC, time=2025 (OND-021).** URL: `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/sdg_04_40?format=JSON&lang=EN&sex=T&unit=PC&field=EF461&time=2025`

EE 17,2, IE 24,2, PL 25,7, AT 27,8, DK 28,3, BE 28,4, LT 28,7, CZ 29,0, NL 29,7, FI 31,0, IT 31,3, SK 32,2, LV 32,8, ES 33,4, HU 33,6, SE 33,9, DE 34,4, SI 34,9, PT 35,2, FR 35,7, HR 36,1, LU 37,0, MT 44,0, EL 49,6, RO 51,9, CY 55,6, BG 57,2. Geen vlaggen. P10 26,96, P25 28,85, P75 35,9, P90 50,52.

**sdg_04_40, lezen, field=READ, unit=PC, time=2025 (OND-022).** URL: `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/sdg_04_40?format=JSON&lang=EN&sex=T&unit=PC&field=READ&time=2025`

IE 16,5, EE 17,0, PL 23,9, IT 24,4, FI 25,8, CZ 27,0, LT 27,7, AT 28,0, PT 28,4, BE 28,9, DK 29,2, SE 30,9, DE 31,5, ES 31,5, HR 31,7, HU 32,2, FR 32,7, SK 34,4, SI 35,8, LU 38,4, NL 38,5, LV 41,3, EL 43,9, RO 47,7, MT 47,9, BG 58,4, CY 62,1. Geen vlaggen. P10 24,2, P25 27,85, P75 38,45, P90 47,78.

**edat_lfse_02, geboren buiten de EU-27, time=2025 (OND-027).** Dit is niet de schaal. URL: `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/edat_lfse_02?format=JSON&lang=EN&sex=T&age=Y18-24&unit=PC&wstatus=POP&c_birth=NEU27_2020_FOR&time=2025`

PT 8,6 u, NL 12,4, FR 12,7 d, SE 13,3 u, DK 13,4 bu, SI 14,0 u, FI 14,4 u, BE 14,8, EL 16,4 u, CZ 19,9, AT 21,5, DE 26,8, IT 27,1, ES 27,6 d, CY 27,7. Ontbreken: BG, EE, IE, HR, LV, LT, LU, HU, MT, PL, RO, SK.

## 7. Twijfels

- De metadata van april 2026 is ouder dan PISA 2025 in de dataset. Voor wiskunde is er geen vlag `b` op 2003-2025. De metadata zegt "meer dan vier punten", niet expliciet deze acht (KL-OND-014).
- De leesbreuk is een vlag op 2018, met een eerdere vlag op 2009. Of 2025 met 2018 vergelijkbaar is, zegt de metadata van april 2026 nog niet (KL-OND-015).
- Het cijfer voor buiten de EU geboren jongeren beweegt hard. De basislijn is doorgerekend maar telt niet mee, omdat de schaal null is.
- De Leerplichtwet en de regeling van oktober 2025 dragen een richting voor kwalificeren of voor het aantal nieuwe voortijdig schoolverlaters, niet voor het Eurostat-percentage.
- Leeftijd is een sluitende indeling onder 80% per groep. Ze maakt geboorteland en onderwijsdeelname niet zichtbaar (KL-OND-019).
