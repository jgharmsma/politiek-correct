# Toetsrapport kader Onderwijs, cultuur en media, Ronde 3

Ronde 3, de laatste toetsronde na herstelronde 2. Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/onderwijs/kader.json`, `kader.md`, `bronnen.json`.
Toetskader: `docs/methodiek.md` v1.4, in het bijzonder hoofdstuk 11 punten 1 tot en met 39, `docs/bronarchitectuur.md`, `onderzoek/README.md` en de lessen in `.claude/agents/pc-onderzoeker.md`.
Uitkomst bronscript: 132 verwijzingen, alle 132 citaten gevonden, geen dubbelzinnige getallen, geen onbekende bron-ID's en geen URL-fouten.

## Oordeel: **goedgekeurd** voor twee subthema's

| Subthema | Status | Reden |
|---|---|---|
| `kansengelijkheid` | **goedgekeurd** | Heeft na herstel een meetellende verdelingsindicator met twaalf definitieve meetjaren. De overige indicator, schaal, richting, trends en kennislacunes voldoen aan de methodiek. |
| `basisvaardigheden` | **goedgekeurd** | Heeft na herstel een meetellende verdelingsindicator voor het laagste ESCS-kwartiel. Het OESO-voorbehoud bij PISA 2022 en de ontbrekende bovenkant zijn expliciet verwerkt. |
| `lerarentekort` | **niet-gepubliceerd** | Laatste ronde: voorlopige definities zonder waarden, geldige schaal of basislijn. |
| `onderwijsvrijheid-stelsel` | **niet-gepubliceerd** | Laatste ronde: de verdelings- en vrijheidindicatoren zijn voorlopig en hebben geen waarden of geldige schaal. |
| `mbo-hoger-onderwijs` | **niet-gepubliceerd** | Laatste ronde: de uitvalindicatoren zijn voorlopig en hebben geen waarden, geldige schaal of basislijn. |
| `cultuur-publieke-omroep` | **niet-gepubliceerd** | Laatste ronde: geen meetellend subdoel met een vastgestelde definitie, waarde en geldige schaal. |
| Top-level | **goedgekeurd** | Twee subthema's zijn goedgekeurd en kunnen volgens H11.17 afzonderlijk worden gepubliceerd. |

De vier onvoltooide subthema's zijn na deze laatste ronde op `niet-gepubliceerd` gezet, elk met een reden. Zij kunnen terugkomen in een nieuwe kaderversie. De door de hoofdagent vastgezette tekst van het kostensubdoel volgt methodiek 4.4 en H11.39 en is niet als fout van de maker beoordeeld.

## Blokkerende punten

Geen.

## Controle van ronde 2

1. **Verdeling `kansengelijkheid`: opgelost.** `vsv-geboren-buiten-nl` meet de jaarlijkse aanwas onder buiten Nederland geboren leerlingen. De twaalf definitieve meetjaren voldoen aan H11.22. P10 en P25 zijn 5, P75 en P90 zijn 6. De bron publiceert gehele percentages; de grofheid is eerlijk vastgelegd in KL-OND-025.
2. **Verdeling `basisvaardigheden`: opgelost.** `laag-presteren-lage-ses` gebruikt de gemiddelde wiskundescore van het laagste nationale ESCS-kwartiel. De schaal bevat 26 EU-lidstaten, omdat Luxemburg niet deelnam. Het kader benoemt dat het geen aandeel onder niveau 2 is.
3. **Onder- en bovenkant: opgelost via de kennislacuneoptie van 4.1.** KL-OND-023 en KL-OND-024 registreren de ontbrekende bovenkant. De aangetroffen waarden voor het hoogste ESCS-kwartiel en toppresteerders zijn zichtbaar, maar worden zonder volledige vergelijkbare schaal niet als extra subdoel gebruikt.
4. **PISA-voorbehoud: opgelost.** Het OESO-voorbehoud voor Nederland in 2022 is verwerkt als reeksbreuk voor rekenen en lezen volgens H11.36. Na de breuk zijn er twee meetjaren; het midden blijft daarom gelijk aan de laatste waarde.
5. **Terugvalregel verdeling:** niet nodig voor de twee goedgekeurde subthema's, omdat beide nu een meetellende verdelingsindicator hebben. De aantoonbare zoektochten en kennislacunes blijven wel zichtbaar.

## Verbeterpunten, niet blokkerend

1. **Grove Nederlandse schaal bij `vsv-geboren-buiten-nl`.** CBS rondt het percentage af op gehele getallen. Een kleine verandering kan daardoor onzichtbaar blijven of vrijwel de hele schaal van 5 tot 6 doorlopen. KL-OND-025 maakt dit zichtbaar; publiceer de score niet zonder deze waarschuwing.
2. **Onzekerheidsband `laag-presteren-lage-ses`.** Er is één geopend meetjaar. De basislijn van 446 heeft daardoor een band met breedte nul. Dit volgt de beschikbare data, maar mag in de publiekstekst niet worden uitgelegd als zekerheid. KL-OND-001 vraagt een tweede meetjaar.
3. **PISA-dekking.** PISA meet 15-jarige leerlingen in de steekproef, niet jongeren die het onderwijs al hebben verlaten. KL-OND-021 benoemt de ontbrekende toegangsindicator volgens H11.21.
4. **Samenhang rekenen en lezen.** Dezelfde leerlingen komen in beide indicatoren voor, maar het gemeten kenmerk verschilt. H11.30 verplicht daarom niet tot `context`. Bij maatregelen die beide vakken raken moet de latere scoringsrun de overlap vastleggen, zoals KL-OND-020 voorschrijft.
5. **Uitkomstdoel D4.** De labels op de totale onderwijsuitkomsten zijn informatief en sluiten sinds H11.6 geen neveneffect uit. Bij een volgende kaderversie kan scherper worden toegelicht dat de verdelingsindicatoren D4 directer meten dan de totalen.

## Gecontroleerde claims

De Eurostat- en CBS-cijfers hieronder zijn op 2026-10-31 opnieuw rechtstreeks via de officiële API's opgehaald. Percentielen en trends zijn opnieuw nagerekend. De OESO-citaten zijn daarnaast door het bronscript letterlijk in de rapporten teruggevonden.

| # | Claim | Resultaat |
|---|---|---|
| 1 | Buiten Nederland geboren leerlingen, 2023/24: 108.960 leerlingen, 6.390 voortijdig schoolverlaters en 6% | Klopt, CBS 85367NED. |
| 2 | Definitieve reeks buiten Nederland geboren: 2012/13 tot en met 2023/24, percentages 5, 6, 5, 5, 6, 6, 6, 5, 5, 5, 6, 6 | Klopt. P10/P25 = 5 en P75/P90 = 6. Het voorlopige jaar 2024/25 is 6 en telt terecht niet mee. |
| 3 | Nederlandse early leavers 2025: 7,4%; breukvlaggen in 2014, 2019 en 2021 | Klopt, Eurostat `edat_lfse_14`. De reeks na 2021 is 5,1, 5,6, 6,2, 7,0 en 7,4. |
| 4 | Basislijn early leavers: helling +0,60 procentpunt per jaar, midden 7,4 en bovengrens 11,9 in 2030 en 16,4 in 2035 | Klopt volgens H11.23 en H11.27. |
| 5 | Laag presteren rekenen Nederland: 27,4% in 2022 en 29,7% in 2025 | Klopt, Eurostat `sdg_04_40`. Het OESO-voorbehoud bij 2022 is in het kader verwerkt. |
| 6 | Laag presteren lezen Nederland: 34,6% in 2022 en 38,5% in 2025; Eurostat-breukvlaggen in 2009 en 2018 | Klopt. Het latere OESO-voorbehoud van 2022 is terecht als laatste breuk gebruikt. |
| 7 | EU-27-percentielen 2025 early leavers: 3,84 / 6,00 / 9,85 / 11,24 | Klopt, opnieuw berekend met PERCENTILE.INC over 27 waarden. |
| 8 | EU-27-percentielen 2025 rekenen: 26,96 / 28,85 / 35,90 / 50,52; lezen: 24,20 / 27,85 / 38,45 / 47,78 | Klopt, opnieuw berekend over 27 waarden per vak. |
| 9 | Laagste ESCS-kwartiel Nederland: gemiddelde wiskundescore 446; hoogste kwartiel 552 | De OESO-citaten dragen beide waarden. De schaal over 26 deelnemende EU-lidstaten is correct gelabeld. |
| 10 | ESCS-percentielen over 26 lidstaten: 386,5 / 423,25 / 443 / 449,5 | Klopt na herberekening uit de landenlijst in `kader.md`. |
| 11 | Huishoudens 2026: 8.474.674; bevolking 2026: 18.130.208; de negen leeftijdsgroepen sommeren tot dit bevolkingstotaal | Klopt met CBS. Geen leeftijdsgroep is groter dan 80%. |
| 12 | Armoedepercentages per leeftijdsgroep: 2,9 / 4,6 / 4,4 / 3,5 / 3,1 / 3,1 / 1,7 / 1,4 / 1,5 | Klopt met CBS 86127NED. Geen groep overschrijdt de kwetsbaarheidsgrens van 50%; het populatieverschil staat in KL-OND-011. |
| 13 | Kosten-subdoel in alle zes subthema's gebruikt maatschappelijke kosten volgens 4.4 en heeft geen handmatig ingevulde waarde of schaal | Klopt. De tekst volgt H11.39. |
| 14 | Alle bron-ID's in `kader.json` bestaan in `bronnen.json`; elke kennislacuneverwijzing heeft een registratie | Klopt. Het bronscript vond 132 van 132 citaten. |

Niet van toepassing in deze kaderfase: maatregelkwadranten, steelmans, kosten per maatregel, blind scoren en spiegelrun.

## Verslag aan de hoofdagent

`kansengelijkheid` en `basisvaardigheden` zijn goedgekeurd. De nieuwe verdelingsindicatoren, cijfers, schalen, trendregels, PISA-voorbehouden en kennislacunes voldoen aan methodiek v1.4. `lerarentekort`, `onderwijsvrijheid-stelsel`, `mbo-hoger-onderwijs` en `cultuur-publieke-omroep` zijn na de laatste ronde niet gepubliceerd, met een reden per subthema.
