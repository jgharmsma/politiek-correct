# Kader Onderwijs, cultuur en media (versie 1)

Peildatum: 2026-10-31. Bronnen gecontroleerd: 2026-10-31. Status: concept.
Methode: `docs/methodiek.md` v1.1, hoofdstuk 4 en 5.4, met H11 punten 11 tot en met 19 (v1.2-concept). Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (OND-001 tot en met OND-017).

De startlijst uit methodiek 3 is niet samengevoegd. Zes subthema's blijven staan. Twee zijn inhoudelijk uitgewerkt. Vier zijn afgebakend en niet half ingevuld. Elk subthema heeft status `concept` (H11.17). Een subthema met een voorlopige definitie blijft concept, ook als een deel van de indicatoren klaar is om te toetsen.

## 0. Volledigheid per subthema

| Subthema | Volledigheid | Wat er staat |
|---|---|---|
| `kansengelijkheid` | uitgewerkt, klaar om te toetsen | Voortijdig schoolverlaten totaal (EU-27, 2025) en hetzelfde voor buiten de EU geboren jongeren (Nederlandse schaal, vijf jaar). Kosten leeg, vult het rekenmodel. Kwalificatieplicht is context. |
| `basisvaardigheden` | rekenen en lezen uitgewerkt; verdeling voorlopig | PISA 2025, aandeel onder niveau 2, wiskunde en lezen, EU-27. Uitsplitsing naar sociaal-economische status ontbreekt. Daarom blijft het subthema concept (H11.17). |
| `lerarentekort` | niet ingevuld | Definities voorlopig, geen cijfers. Leerling-leraarratio bewust niet gebruikt. |
| `onderwijsvrijheid-stelsel` | niet ingevuld | Richting van bijzonder onderwijs is omstreden, dus context. Geen cijfer opgehaald. |
| `mbo-hoger-onderwijs` | niet ingevuld | Uitval niet opgehaald. Aandeel hoogopgeleiden is context, zonder cijfer. |
| `cultuur-publieke-omroep` | niet ingevuld | Omvang van subsidie en van de publieke omroep is omstreden richting. Geen cijfer opgehaald. |

## 1. Schaal en basislijn

P10, P25, P75 en P90 zijn lineair geinterpoleerd. Positie = (n - 1) x p, zoals Excel PERCENTILE.INC. In `kader.json` is `p10` het kleinste getal. Bij `lager-beter` hoort 100 bij `p10`. Dat omkeren doet het rekenmodel.

Zonder breuk: helling is kleinste kwadraten over de meetpunten in de laatste 10 kalenderjaren (2016-2025), start op de laatste meting. Band: geen verandering tot helling x 1,5 (methodiek 4.3 en H11.11).

Met breuk (H11.12 en H11.16): alleen de periode vanaf het jaar met de Eurostat-vlag `b`. Vijf of meer meetjaren: standaardtrend, midden niet voorbij de laagste of hoogste waarde in die periode, band van de onbegrensde trend tot geen verandering. Minder dan vijf meetjaren: midden is geen verandering, band tot de trend sinds de breuk.

PISA is driejaarlijks. In 2016-2025 vallen daardoor drie golven (2018, 2022, 2025), niet tien. Dat staat bij het subdoel. Er is geen planbureauprognose voor deze indicatoren gevonden. De basislijn is daarom de standaardtrend, niet een eigen methode.

Getallen in de basislijn zijn afgerond op een decimaal, dezelfde precisie als de bron. De onafgeronde uitkomst staat in de vindplaats.

Kosten: H11.1, 50 punten per 500 euro netto last per huishouden per jaar. Noemer: 8.474.674 particuliere huishoudens op 1 januari 2026 (OND-007, definitief). Geen euroreeks in dit kader (KL-OND-013).

## 2. Kansengelijkheid

Dit subthema is uitgewerkt. De definities van de twee schooluitval-indicatoren zijn niet voorlopig.

### Indicatoren

Eurostat telt iemand van 18 tot 24 jaar als early leaver als die ten hoogste lager secundair onderwijs heeft afgerond en geen onderwijs of training volgt (OND-005). De gebruikte cel is `wstatus=POP` (de bevolking), niet de verdeling naar werk. Voor Nederland 2025 geeft dat 7,4%. Dezelfde 7,4 staat in `edat_lfse_02` bij geboorteland totaal.

1. **schooluitval-buiten-eu** (verdeling): geboren buiten de EU-27. NL 2025: 12,4%. Geen vlag op die cel. Onder in Nederland geboren jongeren: 6,7% (geen apart subdoel).
2. **voortijdig-schoolverlaten** (doel): alle 18- tot 24-jarigen. NL 2025: 7,4%. EU-27: P10 3,84, P25 6,00, P75 9,85, P90 11,24. NL zit tussen P25 en P75. Statistics Explained noemt een EU-gemiddelde van 9,1% (OND-005).
3. **netto-budgettaire-last** (kosten): rekenmodel, H11.1.
4. **kwalificatieplicht** (context): artikel 4b van de Leerplichtwet is een gebod. De richting van een ruimere of smallere plicht telt niet mee (H11.14). Geen D5 op dit subdoel, zodat de vrijheidscheck per maatregel blijft tellen.

### Richting en wat de wet niet dekt

Lager is beter, soort wet: de inschrijvingsplicht loopt tot een startkwalificatie of het 18e jaar (OND-006, artikel 4b). Aanvullend noemt Eurostat het doel van de Raad: minder dan 9% in 2030 (OND-005).

Dat 9%-doel staat niet in `politiekDoel`. Er is geen Nederlandse wet, kabinetsstuk of parlementair besluit geopend dat dit percentage vastlegt (KL-OND-005). EUR-Lex gaf op de resolutie een lege response. De zin komt uit Eurostat, niet uit het Publicatieblad (KL-OND-018).

De startkwalificatie is een diploma havo, vwo of een mbo-opleiding als bedoeld in de Wet educatie en beroepsonderwijs (OND-006, artikel 1). Dat is een andere grens dan "ten hoogste lager secundair". Het Nederlandse instroomcijfer van nieuwe voortijdig schoolverlaters (DUO) is ook een andere indicator (KL-OND-004). Geen van beide is als feit aan het Eurostat-percentage gekoppeld.

### Reeksbreuk 2021

Eurostat zet bij Nederland, `wstatus=POP`, op 2021 een vlag `b` (index 709, waarde 5,1). Daarna: 5,6, 6,2, 7,0, 7,4. Vijf meetjaren. Helling +0,60 procentpunt per jaar. De onbegrensde trend komt op 10,4 (2030) en 13,4 (2035), boven het gemeten maximum 7,4. Het midden stopt op 7,4 (H11.16). De band loopt van 7,4 (geen verandering) tot die onbegrensde trend. Er is in dit venster geen historische daling om de onderkant van de band op te leggen.

De bovenkant 13,4 in 2035 ligt boven P90 (11,24). De getoonde score loopt dan tegen 0 aan. De pakketkeuze rekent door (H11.15).

In de EU-27 van 2025 hebben Kroatie en Luxemburg vlag `u` (lage betrouwbaarheid), Frankrijk en Spanje vlag `d` (definitie wijkt af), Denemarken vlag `b`. Ze blijven in de percentielen. P10 (positie 2,6) ligt tussen Ierland (3,6) en Polen (4,0), niet op het Kroatische uiterste.

### Buiten de EU: geen EU-27-schaal

In 2025 ontbreekt het cijfer voor twaalf lidstaten (KL-OND-016). Daarom geen EU-27-percentiel. De schaal is de Nederlandse reeks 2021-2025: 6,5 (vlag `b`), 6,3, 9,0, 12,9, 12,4. Label: `nl-5jaar`. P10 6,38, P25 6,5, P75 12,4, P90 12,7.

Helling +1,84 procentpunt per jaar. Onbegrensd: 21,6 in 2030 en 30,8 in 2035. Het midden is begrensd op het gemeten maximum 12,9. Dat ligt boven P90. De reeks is volatiel. Een sprong van 6,3 naar 12,9 kan de enquete zijn, of een andere samenstelling van wie er buiten de EU geboren is. Het percentage kan veranderen zonder dat dezelfde jongeren een andere schoolloopbaan hebben.

Het aandeel van deze groep in het totaal van 7,4% is niet vastgesteld (KL-OND-003). Scoringsruns kunnen de overlap dus nog niet wegen.

De vijftien lidstaten met een cijfer voor 2025 staan in paragraaf 6. Ze zijn niet de schaal.

## 3. Basisvaardigheden

Rekenen en lezen zijn uitgewerkt. De verdeling naar sociaal-economische status is voorlopig. Het subthema blijft daarom concept (H11.17).

De indicator is het aandeel 15-jarigen dat PISA-niveau 2 niet haalt. Eurostat noemt niveau 2 het minimumniveau (OND-002). Dit is niet het Nederlandse referentieniveau 1F of 2F. Die koppeling is niet gemaakt.

Natuurwetenschappen staan in dezelfde dataset (Nederland 2025: 27,0, index 989). Dat is geen derde subdoel. Het zou dezelfde leerlingen een derde keer wegen.

### Rekenen

NL 2025: 29,7%. EU-27: P10 26,96, P25 28,85, P75 35,9, P90 50,52. NL ligt tussen P25 en P75. Geen vlag op de 27 cellen van 2025.

Geen breukvlag op de Nederlandse wiskundereeks. In 2016-2025 zijn er drie punten: 15,8 (2018), 27,4 (2022), 29,7 (2025). Helling +2,035 procentpunt per jaar. Basislijn 2030: 39,9 (band 29,7 tot 45,0). Basislijn 2035: 50,1 (band 29,7 tot 60,2). De metadata noemt wiskunde langer vergelijkbaar dan vier punten (OND-002, 20 april 2026). Oudere golven zitten niet in de helling, omdat die buiten de laatste tien jaar vallen (KL-OND-014). De band tot "geen verandering" laat die keuze zien. Het midden 2035 ligt tegen P90. De bovenkant van de band ligt erboven (H11.15).

### Lezen

NL 2025: 38,5%. EU-27: P10 24,2, P25 27,85, P75 38,45, P90 47,78. NL ligt net boven P75.

Eurostat zet op 2018 een breukvlag (24,1, index 195). Daarna 34,6 (2022) en 38,5 (2025). Drie meetjaren, minder dan vijf: het midden is geen verandering, 38,5 (H11.12). De band loopt tot de trend sinds de breuk: 48,9 in 2030 en 59,4 in 2035. Beide liggen boven P90.

De metadata van 20 april 2026 zegt dat de vergelijkbare leesreeks zonder breuk twee punten lang is. Die tekst is ouder dan de datasetupdate van 8 oktober 2026, die 2025 toevoegt zonder nieuwe breukvlag (KL-OND-015).

### Richting

Lager is beter, soort consensus: de Raadresolutie van 26 februari 2021, zoals Eurostat die weergeeft, zet het aandeel laag presterenden in lezen, wiskunde en natuurwetenschappen op minder dan 15% in 2030 (OND-002). Dat percentage is geen `politiekDoel` (KL-OND-005). 15% ligt onder de P10 van beide vakken in 2025. Het doel zou, als het later wel als Nederlandse norm wordt vastgelegd, voorbij de huidige Europese schaal liggen.

### Verdeling en voorschriften

`laag-presteren-lage-ses` heeft geen cijfer. `sdg_04_40` heeft in deze download geen uitsplitsing naar sociaal-economische status (KL-OND-001).

`voorschriften-basisvaardigheden` is context (H11.14). Een meting van administratieve lasten bij gelijk doelbereik is niet gevonden (KL-OND-002). Er is in deze run geen wettekst over referentieniveaus geopend.

## 4. Niet ingevulde subthema's

**lerarentekort.** Openstaande vacatures en onbevoegd gegeven lessen op scholen met veel leerlingen met een risico op achterstand zijn de beoogde indicatoren. Geen reeks geopend (KL-OND-006). De leerling-leraarratio is niet gebruikt: die meet geen tekort, en of een lagere ratio beter is, is omstreden. Bevoegdheidseisen zijn context, omdat het een gebod is.

**onderwijsvrijheid-stelsel.** Of een hoger aandeel bijzonder onderwijs beter is, volgt niet uit een geopende consensus. Het subdoel is context, zonder cijfer (KL-OND-007). Administratieve lasten van scholen zijn de vrijheid-indicator die wel zou mogen meetellen (H11.14), maar die meting ontbreekt.

**mbo-hoger-onderwijs.** Uitval zonder diploma is het beoogde doel en is niet opgehaald (KL-OND-008). Het aandeel 25- tot 34-jarigen met een ho-diploma is context: een hoger aandeel hoger onderwijs ten opzichte van mbo is omstreden. Ook dat cijfer is niet ingevuld, om geen omstreden richting van een getal te voorzien.

**cultuur-publieke-omroep.** De hoogte van cultuursubsidie en van de bijdrage aan de publieke omroep is omstreden. Beide zijn context, zonder cijfer (KL-OND-009). De kosten van maatregelen lopen via het kosten-subdoel.

## 5. Groepsindeling en inkomen

Dimensie leeftijd, peildatum 1 januari 2026. Totaal 18.130.208 inwoners (OND-009, definitief). De negen groepen sommeren tot dit totaal. Iedere inwoner valt in precies een groep. De indeling is niet de inschrijving in een school of opleiding (KL-OND-010). Iemand van 16 die niet op school zit, telt mee bij 15 tot 25 jaar.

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

Geen groep haalt 50% (H11.13). Het armoedepercentage gaat over personen in particuliere huishoudens met waargenomen inkomen, peiljaar 2024 (OND-013). De groepsgrootte is de totale bevolking van 2026. Die populaties vallen niet samen (KL-OND-011). Er is geen armoedecijfer over 2025 in deze tabel gevonden.

Code 22000 in de bevolkingstabel is "95 jaar of ouder" en overlapt met de eenjarige leeftijden. Die code is niet meegeteld. Leeftijd 105 of ouder (code 22300, 100 personen) zit in 85 jaar of ouder.

Inkomensgroepen (H11.18), naast leeftijd. Laag = eerste kwintiel besteedbaar huishoudinkomen, midden = tweede tot en met vierde, hoog = vijfde. Bron 83932NED, 2025, voorlopig (OND-017). Een 10%-groep telt 831,9 duizend huishoudens. Laag 1.663.800, midden 4.991.400, hoog 1.663.800. Het tabeltotaal is 8.318.600. Tien afgeronde groepen sommeren tot 8.319.000. Het verschil van 400 huishoudens is afronding (KL-OND-012). Dit is niet de 8.474.674 huishoudens van 1 januari 2026.

## 6. EU-27-waarden 2025

Bron: Eurostat API, geraadpleegd 2026-10-31. Geordend van laag naar hoog.

**edat_lfse_14, wstatus=POP, 18-24 jaar (voortijdig-schoolverlaten).** HR 2.1 u, EL 3.0, IE 3.6, PL 4.0, LU 5.2 u, SI 5.5, LT 5.9, CZ 6.1, PT 6.1, SE 6.7, SK 6.8, FR 7.2 d, BE 7.3, NL 7.4, IT 8.2, BG 8.6, MT 8.6, LV 8.8, HU 9.3, CY 9.8, FI 9.9, DK 10.0 b, AT 10.0, EE 10.2, ES 12.8 d, DE 13.1, RO 15.5.

**sdg_04_40, wiskunde (EF461).** EE 17.2, IE 24.2, PL 25.7, AT 27.8, DK 28.3, BE 28.4, LT 28.7, CZ 29.0, NL 29.7, FI 31.0, IT 31.3, SK 32.2, LV 32.8, ES 33.4, HU 33.6, SE 33.9, DE 34.4, SI 34.9, PT 35.2, FR 35.7, HR 36.1, LU 37.0, MT 44.0, EL 49.6, RO 51.9, CY 55.6, BG 57.2.

**sdg_04_40, lezen (READ).** IE 16.5, EE 17.0, PL 23.9, IT 24.4, FI 25.8, CZ 27.0, LT 27.7, AT 28.0, PT 28.4, BE 28.9, DK 29.2, SE 30.9, DE 31.5, ES 31.5, HR 31.7, HU 32.2, FR 32.7, SK 34.4, SI 35.8, LU 38.4, NL 38.5, LV 41.3, EL 43.9, RO 47.7, MT 47.9, BG 58.4, CY 62.1.

**edat_lfse_02, geboren buiten de EU-27, alleen de 15 lidstaten met een cijfer.** Dit is niet de schaal. PT 8.6 u, NL 12.4, FR 12.7 d, SE 13.3 u, DK 13.4 bu, SI 14.0 u, FI 14.4 u, BE 14.8, EL 16.4 u, CZ 19.9, AT 21.5, DE 26.8, IT 27.1, ES 27.6 d, CY 27.7. Ontbreken: BG, EE, IE, HR, LV, LT, LU, HU, MT, PL, RO, SK.

## 7. Twijfels

- De helling voor rekenen leunt op drie punten en op de stijging sinds 2018. Een langere vergelijkbare wiskundereeks bestaat. Die is niet gebruikt (KL-OND-014).
- De leesbreuk is een vlag op 2018. Of 2025 met 2018 vergelijkbaar is, zegt de metadata van april 2026 nog niet (KL-OND-015).
- Het cijfer voor buiten de EU geboren jongeren beweegt hard. De basislijn tot 21,6 en 30,8 is de mechanische trend, geen verwachting die ik apart onderbouw.
- De Leerplichtwet draagt de richting "lager is beter" voor kwalificeren, niet het Eurostat-percentage zelf. Dat verschil staat bij het subdoel.
- Leeftijd is een sluitende indeling. Ze zegt niet wie er daadwerkelijk ingeschreven staat.
