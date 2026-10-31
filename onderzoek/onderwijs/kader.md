# Kader Onderwijs, cultuur en media (versie 1, herstelronde 2)

Peildatum: 2026-10-31. Bronnen gecontroleerd: 2026-10-31. Status: concept.
Methode: `docs/methodiek.md` v1.4, hoofdstuk 4, 5.4 en H11 punten 1 tot en met 37. Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (OND-001 tot en met OND-037).

Herstelronde 2 vult de twee uitgewerkte subthema's aan. Kansengelijkheid krijgt een meetellende verdelingsindicator (CBS, geboren buiten Nederland). Basisvaardigheden krijgt een waarde voor het laagste ESCS-kwartiel (PISA 2022, gemiddelde score). PISA 2022 Nederland heeft een OESO-voorbehoud en telt als reeksbreuk (H11.36). De bovenkant is een kennislacune, geen zesde subdoel. Alle statussen staan op concept. Alleen de toetser zet goedgekeurd.

De startlijst uit methodiek 3 is niet samengevoegd. Zes subthema's blijven staan. Twee hebben ingevulde indicatoren. Vier zijn afgebakend en niet half ingevuld. Een subthema met een voorlopige definitie of zonder meetellende verdelingsindicator blijft concept (H11.17, methodiek 4.1).

## 0. Wat meetelt

Een subdoel telt mee in de score als de rol niet `context` is, de definitie niet voorlopig is, en `schaal` niet null is. Het kosten-subdoel telt alleen in de pakketkeuze (H11.1) en heeft hier nog geen euroreeks.

| Subthema | Status | Subdoelen met geldige schaal |
|---|---|---|
| `kansengelijkheid` | concept | 2: `voortijdig-schoolverlaten` en `vsv-geboren-buiten-nl` (verdeling). `schooluitval-buiten-eu` heeft schaal null en telt niet mee. |
| `basisvaardigheden` | concept | 3: `laag-presteren-rekenen`, `laag-presteren-lezen` en `laag-presteren-lage-ses` (verdeling, PISA-score). |
| `lerarentekort` | concept | 0 |
| `onderwijsvrijheid-stelsel` | concept | 0 |
| `mbo-hoger-onderwijs` | concept | 0 |
| `cultuur-publieke-omroep` | concept | 0 |

Vijf subdoelen hebben een geldige schaal. Geen subthema is goedgekeurd, dus een gepubliceerde themascore gebruikt er nog geen. Kosten: zes subdoelen, leeg, alleen voor de pakketkeuze zodra de inventaris bedragen levert (KL-OND-013). De status blijft concept tot de toetser goedkeurt.

## 1. Schaal en basislijn

P10, P25, P75 en P90 zijn lineair geinterpoleerd. Positie = (n - 1) x p, zoals Excel PERCENTILE.INC. In `kader.json` is `p10` het kleinste getal. Bij `lager-beter` hoort 100 bij `p10`. Dat omkeren doet het rekenmodel. De 27 landwaarden per indicator staan in paragraaf 6, met een URL die op jaar en eenheid filtert (H11.31).

Meetjaren zijn metingen, niet kalenderjaren (H11.26). Een reeks die minder vaak meet, zoals PISA, gebruikt de standaardtrend bij minstens 6 metingen over minstens 15 jaar, met een maximum van 10 metingen. Zijn er minder dan 10, dan tellen alle metingen zonder breuk.

Reeksbreuk (H11.12): alleen de periode vanaf de laatste Eurostat-vlag `b`. Vijf of meer meetjaren: standaardtrend. Minder dan vijf: het midden is geen verandering.

Elke trend (H11.23 en H11.27): het midden stopt bij de laagste of hoogste gemeten waarde in de gebruikte periode. De band loopt van geen verandering tot de onbegrensde trend maal 1,5, en blijft binnen `bereik`. Voor deze percentages is dat 0 tot 100. Er is geen planbureauprognose van deze indicatoren tot 2035 gevonden. De CPB-pagina van de middellangetermijnraming tot en met 2030 (juli 2025) noemt ze niet. Daarom `standaardtrend`, niet `prognose+trend` (H11.28, KL-OND-022).

Getallen in de basislijn zijn afgerond op een decimaal, dezelfde precisie als de bron. De onafgeronde uitkomst staat in de vindplaats.

Kosten: H11.1, 50 punten per 500 euro netto last per huishouden per jaar. Noemer: 8.474.674 particuliere huishoudens op 1 januari 2026 (OND-007, definitief). `bereik` van het kosten-subdoel is null: een eurobedrag heeft hier geen natuurlijk plafond. De score zelf begrenst H11.1 op 0 tot 100.

## 2. Kansengelijkheid

De definities zijn niet voorlopig. Het subthema heeft een meetellende verdelingsindicator. De status blijft concept omdat alleen de toetser goedkeurt.

Gezocht en niet gebruikt, naast de al bekende Eurostat-reeks naar geboorteland (12 lidstaten leeg in 2025, KL-OND-016):

- Eurostat `edat_lfse_30`, early leavers naar verstedelijkingsgraad, 2025 (`https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/edat_lfse_30?format=JSON&lang=EN&sex=T&age=Y18-24&unit=PC&wstatus=POP&time=2025`). Luxemburg ontbreekt helemaal. Estland, Ierland, Malta en Slowakije missen minstens een categorie. Welke categorie de kwetsbare groep is, wisselt: in Nederland is steden het laagst (6,7) en kleinere plaatsen het hoogst (8,4), in Bulgarije is het platteland veel hoger (18,6 tegen 5,2 in steden). Dat is geen stabiele groep lage inkomens.
- CBS 71298ned, voortijdig schoolverlaten naar inkomstenniveau van het huishouden, stopt bij 2008/09. Te kort en te oud voor tien meetjaren.

### Indicatoren

Eurostat telt iemand van 18 tot 24 jaar als early leaver als die ten hoogste lager secundair onderwijs heeft afgerond en geen onderwijs of training volgt (OND-005). De gebruikte cel is `wstatus=POP` (de bevolking), niet de verdeling naar werk.

1. **schooluitval-buiten-eu** (verdeling, telt niet mee): geboren buiten de EU-27. NL 2025: 12,4% (OND-025). Onder in Nederland geboren jongeren: 6,7% (OND-026, geen apart subdoel). Schaal null (H11.22, KL-OND-016).
2. **vsv-geboren-buiten-nl** (verdeling, telt mee): percentage leerlingen geboren buiten Nederland dat een jaar later zonder startkwalificatie weg is. Schooljaar 2023/24, peil 1 oktober 2024: 6% (OND-030). Onder leerlingen geboren in Nederland: 2% (OND-037, geen apart subdoel). Nederlandse schaal over 12 definitieve jaren: P10 5, P25 5, P75 6, P90 6 (OND-031). Dit is niet de Eurostat-voorraad (OND-032).
3. **voortijdig-schoolverlaten** (doel, telt mee): alle 18- tot 24-jarigen. NL 2025: 7,4% (OND-023). EU-27: P10 3,84, P25 6,00, P75 9,85, P90 11,24 (OND-024, paragraaf 6). NL zit tussen P25 en P75. Statistics Explained noemt een EU-gemiddelde van 9,1% (OND-005).
4. **netto-budgettaire-last** (kosten): rekenmodel, H11.1. D1 en D8 op dit subdoel sluiten neveneffecten niet uit (H11.19).
5. **kwalificatieplicht** (context): artikel 4b van de Leerplichtwet is een gebod. De richting van een ruimere of smallere plicht telt niet mee (H11.14, H11.24). Geen D5, zodat de vrijheidscheck een neveneffect blijft (H11.6).

D1 staat niet op de schooluitval-subdoelen. Het percentage meet geen inkomen, koopkracht, werk of lasten (H11.20). D4 blijft als label voor de onderwijsuitkomst. Labels sluiten neveneffecten niet uit (H11.6).

De bovenkant, wie wel een startkwalificatie of meer haalt, is geen zesde subdoel (KL-OND-023).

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

### Geboren buiten Nederland, CBS

`vsv-geboren-buiten-nl` is de jaarlijkse aanwas onder leerlingen geboren buiten Nederland (OND-032, OND-033). Schooljaar 2023/24: 6 van de 108.960 leerlingen (OND-030). Onder leerlingen geboren in Nederland: 2 van de 1.162.550 (OND-037).

Twaalf definitieve jaren, percentages alleen 5 of 6, omdat de kolom nul decimalen heeft (KL-OND-025). Gesorteerd: zes keer 5 en zes keer 6. P10 en P25 zijn 5. P75 en P90 zijn 6. Positie = 11 x p.

De helling gebruikt de laatste tien definitieve jaren, eindjaar 2015 tot en met 2024: 5, 5, 6, 6, 6, 5, 5, 5, 6, 6. Helling 7/165 = 0,042424 procentpunt per jaar. Vanaf 6 op 1 oktober 2024 is de onbegrensde trend 6,2545 in 2030 en 6,4667 in 2035. Het midden stopt op het gemeten maximum 6 (H11.23). De band loopt tot de helling maal 1,5: 6,4 en 6,7 (H11.27).

2024/25 is voorlopig en ook 6 (OND-034). Die cel zit niet in de schaal of de helling. De groep groeide van 68.480 naar 108.960 leerlingen. Het percentage kan veranderen doordat de samenstelling verandert.

Lager is beter volgt uit de beperking van het aantal nieuwe voortijdig schoolverlaters in de regeling (OND-028). Die noemt het aantal, niet dit percentage. Daarom geen soort wet en geen politiekDoel. Het EU-doel van 9% gaat over de Eurostat-voorraad en is hier niet de richtingsbron.

H11.30: de noemer is een andere populatie en een andere grootheid dan de Eurostat-voorraad. CBS zegt dat zelf (OND-032). Beide Eurostat-subdoelen blijven zoals ze waren. Alleen de CBS-indicator telt mee als verdeling.

## 3. Basisvaardigheden

Rekenen, lezen en het laagste ESCS-kwartiel zijn ingevuld. De status blijft concept omdat alleen de toetser goedkeurt.

De indicator is het aandeel 15-jarigen dat PISA-niveau 2 niet haalt. Eurostat noemt niveau 2 het minimumniveau (OND-002). Dit is niet het Nederlandse referentieniveau 1F of 2F. Die koppeling is niet gemaakt. PISA meet leerlingen in de steekproef, niet 15-jarigen die het onderwijs al verlaten hebben (H11.21, KL-OND-021).

Natuurwetenschappen staan in dezelfde dataset en zijn geen derde subdoel. Dat zou dezelfde leerlingen een derde keer wegen.

D1 staat niet op rekenen of lezen (H11.20). D4 blijft als label voor de onderwijsuitkomst. H11.6: dat sluit neveneffecten niet uit.

### Rekenen

NL 2025: 29,7% (OND-018). EU-27: P10 26,96, P25 28,85, P75 35,9, P90 50,52 (OND-021). NL ligt tussen P25 en P75. Geen vlag op de 27 cellen van 2025.

De Nederlandse wiskundereeks 2003-2025 heeft acht waarden en geen vlag `b` (OND-001): 10,9, 11,6, 13,4, 14,8, 16,7, 15,8, 27,4, 29,7. Het jaar 2000 staat in de tijdsdimensie zonder waarde en telt niet als meting. Acht metingen over 22 jaar voldoen aan H11.26 (minstens zes over minstens vijftien jaar, minder dan tien, dus alle acht). De metadata van 20 april 2026 noemt voor wiskunde meer dan vier vergelijkbare punten zonder breuk (OND-002). Die tekst is ouder dan de datasetupdate van 8 oktober 2026 en noemt de acht punten niet met zoveel woorden (KL-OND-014).

H11.36: PISA 2022 heeft een OESO-voorbehoud en geen Eurostat-vlag `b` (KL-OND-014, OND-035). De uitsluiting was 8,4%, tegen 6,2% in 2018, en kan de scores naar boven vertekenen. De schoolrespons was 66% voor vervanging en 90% erna. Die analyse wijst niet op een grote vertekening door non-respons. Nederland staat in de groep waarvan een meer dan minimale bias niet is uit te sluiten, en niet in de categorie zonder sterke schaalvergelijkbaarheid. De vergelijkbaarheid met eerdere cycli is wel geraakt. Daarom is 2022 de laatste breuk. Daarna tellen 27,4 (2022) en 29,7 (2025). Twee meetjaren: het midden is geen verandering, 29,7 (H11.12). Helling (29,7 - 27,4) / 3 = 0,766667 procentpunt per jaar. Onbegrensd 33,5333 in 2030 en 37,3667 in 2035. De band loopt tot die helling maal 1,5: 35,5 en 41,2 (H11.27). De oude helling over acht punten geldt niet meer.

### Lezen

NL 2025: 38,5% (OND-020). EU-27: P10 24,2, P25 27,85, P75 38,45, P90 47,78 (OND-022). NL ligt net boven P75.

Vlag `b` op 2009 (14,3) en op 2018 (24,1) (OND-019). De laatste breuk is niet 2018 maar 2022, hetzelfde OESO-voorbehoud als bij rekenen (H11.36). De steekproef geldt voor beide vakken. Daarna 34,6 (2022) en 38,5 (2025). Twee meetjaren: het midden is geen verandering, 38,5 (H11.12). Helling (38,5 - 34,6) / 3 = 1,3 procentpunt per jaar. Onbegrensd 45,0 in 2030 en 51,5 in 2035. De band loopt tot die trend maal 1,5: 48,3 en 58,0 (H11.27). 48,3 ligt boven P90. De oude band 54,2 en 69,8 geldt niet meer.

De metadata van 20 april 2026 zegt dat de vergelijkbare leesreeks zonder breuk twee punten lang is (OND-002). Die tekst is ouder dan de datasetupdate van 8 oktober 2026, die 2025 toevoegt zonder nieuwe breukvlag (KL-OND-015).

H11.30: rekenen en lezen zijn hetzelfde cohort, een ander vak. Niet een van beide wordt context. De samenhang hoort als overlap in de inventaris en in `overlapMet` (KL-OND-020).

### Richting

Lager is beter, soort consensus. De Raadresolutie van 26 februari 2021, zoals Eurostat die weergeeft, zet het aandeel laag presterenden in lezen, wiskunde en natuurwetenschappen op minder dan 15% in 2030 (OND-002). Die zin dekt rekenen en lezen. Het kwartielgemiddelde heeft de omgekeerde richting (hoger is beter) en een eigen bron (OND-035). Het percentage is geen `politiekDoel` (KL-OND-005). 15% ligt onder de P10 van beide vakken in 2025. EUR-Lex gaf op de resolutie zelf geen bruikbare tekst (KL-OND-018).

### Laagste ESCS-kwartiel

`laag-presteren-lage-ses` telt mee. De indicator is het gemiddelde van de PISA-2022-wiskundescore in het laagste nationale ESCS-kwartiel, niet het aandeel onder niveau 2. Tabel I.B1.4.14 (dat aandeel) staat niet in de geopende pdf. De HTML van oecd.org gaf deze run een Cloudflare-blokkade, dus die URL is geen bron (KL-OND-001).

Nederland 2022: 446 (OND-035, tabel I.B1.4.3). Het hoogste kwartiel in dezelfde rij is 552. Dat is de bovenkant van dezelfde tabel en geen apart subdoel (KL-OND-024). De factsheet noemt daarnaast 15% leerlingen op niveau 5 of 6 (OESO-gemiddelde 9%, OND-036). Ook dat telt niet mee: het subthema heeft al vijf subdoelen.

De schaal is 26 lidstaten. Luxemburg deed niet mee (OND-035). `basis` blijft `eu27`, met dat label. Gesorteerde scores van het laagste kwartiel: BG 366, RO 368, CY 379, SK 394, EL 398, HU 414, FR 422, HR 427, MT 427, CZ 429, PT 429, DE 430, IT 430, LT 432, BE 434, ES 434, AT 435, SE 436, SI 440, PL 444, FI 446, NL 446, LV 448, DK 451, IE 457, EE 472. n = 26, positie = 25 x p. P10 = 386,5 (positie 2,5, tussen 379 en 394). P25 = 423,25 (positie 6,25, tussen 422 en 427). P75 = 443 (positie 18,75, tussen 440 en 444). P90 = 449,5 (positie 22,5, tussen 448 en 451). Nederland 446 ligt tussen P75 en P90.

Hoger is beter, soort consensus, uit de niveaubeschrijving in Volume I (OND-035). Het EU-doel van minder dan 15% onder niveau 2 noemt dit gemiddelde niet. Geen politiekDoel (KL-OND-005). Een meting, dus geen helling: 2030 en 2035 blijven 446, band gelijk aan die waarde.

Het voorbehoud van 2022 (uitsluiting 8,4%) kan deze score naar boven vertekenen (H11.36). Er is geen eerder jaar van dit kwartielgemiddelde in deze run, dus het is geen tijdreeksbreuk en de schaal blijft staan. Er is theoretisch geen minimum of maximum PISA-score, dus `bereik` is null (OND-035).

H11.30: de noemer is het laagste kwartiel, niet alle 15-jarigen. Dat is een andere groep dan het aandeel onder niveau 2. D4 blijft het label. H11.6: het label sluit neveneffecten niet uit. Dit is ESCS, niet het CBS-inkomenskwintiel (H11.18).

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

### Nederlandse reeks, geen EU-27

**85367NED, geboren buiten Nederland, percentage, definitief (OND-031).** Eindjaar is 1 oktober van het volgende kalenderjaar. 2013: 5, 2014: 6, 2015: 5, 2016: 5, 2017: 6, 2018: 6, 2019: 6, 2020: 5, 2021: 5, 2022: 5, 2023: 6, 2024: 6. Zes keer 5 en zes keer 6. Positie = 11 x p. P10 = 5, P25 = 5, P75 = 6, P90 = 6. 2024/25 is voorlopig en telt niet mee (OND-034).

## 7. Twijfels

- PISA 2022 Nederland heeft een OESO-voorbehoud zonder Eurostat-vlag `b`: uitsluiting 8,4%, en de OESO sluit een meer dan minimale bias niet uit (KL-OND-014, H11.36). De schoolrespons na vervanging was 90% en die analyse wijst niet op een grote vertekening door non-respons. Het voorbehoud is toch als reeksbreuk gebruikt, omdat de vergelijkbaarheid met eerdere cycli is geraakt. Daarna zijn er twee meetjaren. De metadata van april 2026 noemt dit voorbehoud niet en is ouder dan PISA 2025.
- Het kwartielgemiddelde is een dwarsdoorsnede van 2022. De band heeft breedte nul. Of PISA 2025 hetzelfde kwartiel publiceert, is niet geopend (KL-OND-001).
- Het CBS-percentage heeft nul decimalen. De Nederlandse schaal is daardoor 5 tegen 6 (KL-OND-025).
- Het cijfer voor buiten de EU geboren jongeren beweegt hard. Die basislijn is doorgerekend maar telt niet mee, omdat de schaal null is.
- De Leerplichtwet en de regeling van oktober 2025 dragen een richting voor kwalificeren of voor het aantal nieuwe voortijdig schoolverlaters, niet voor het Eurostat-percentage en niet voor het CBS-percentage zelf.
- Leeftijd is een sluitende indeling onder 80% per groep. Ze maakt geboorteland en onderwijsdeelname niet zichtbaar (KL-OND-019). De verdeling loopt via de indicator, niet via een tweede groepstabel.
