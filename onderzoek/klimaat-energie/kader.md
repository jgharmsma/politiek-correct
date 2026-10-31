# Kader Klimaat en energie (versie 3, herstelronde 2)

Peildatum: 2026-10-31. Bronnen gecontroleerd: 2026-10-31. Status: concept.
Methode: `docs/methodiek.md` v1.4, hoofdstuk 4, 5.4 en H11 punten 1 tot en met 37. Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (KLE-001 t/m KLE-043).

Deze versie verwerkt toetsronde 2. `co2-reductie` en `energietransitie` staan op concept. `energierekening` blijft op de status uit de toets (goedgekeurd) en is inhoudelijk niet gewijzigd. Het rekenmodel keurt niets goed.

Deze ronde past v1.4 toe op de terugvalregel voor de verdeling (4.1) en op prognoses buiten het gemeten bereik (H11.35). Het kosten-subdoel houdt de formulering uit versie 2 (netto budgettaire last). Methode 4.4, maatschappelijke kosten en overdrachten apart, is niet in deze ronde doorgevoerd.

## 0. Wat er telt

| Subthema | Wat meetelt | Wat niet |
|---|---|---|
| `co2-reductie` | Broeikasgasindex (D7), kosten | Verdeling naar inkomen niet gemeten (terugvalregel 4.1). ETS-aandeel is context. |
| `energietransitie` | Energie-invoerafhankelijkheid, kosten | Hernieuwbaar aandeel is context (H11.24). Verdeling naar inkomen niet gemeten (terugvalregel 4.1). |
| `energierekening` | Achterstand onder 60% van de mediaan (D1), kosten | Het totaal is context (H11.30). Prijsregulering is context. |
| `netcongestie` | Niets naast het kosten-subdoel | Voorlopige definitie (H11.17). |
| `klimaatadaptatie` | Niets naast het kosten-subdoel | Voorlopige definitie (H11.17). |

H11.6 (v1.2): een label op een subdoel sluit neveneffecten niet uit. De scorer scoort per uitkomstdoel alleen het deel dat het subdoel nog niet meet. Labels volgen H11.20: alleen wat de indicator direct meet.

## 1. Schaal en basislijn

P10, P25, P75 en P90 zijn percentielen van de ruwe landwaarden: positie = (n-1) x p (PERCENTILE.INC). In `kader.json` is `p10` het kleinere getal. Bij `lager-beter` geeft het rekenmodel 100 punten bij `p10`.

Standaardtrend: kleinste kwadraten over de laatste 10 metingen, start op de laatste meting. Midden begrensd op het laagste en hoogste gemeten punt (H11.23, H11.27). Band: geen verandering tot de helling maal 1,5, binnen `bereik`.

Stopt een planbureau voor 2035, dan is 2035 de prognose van het laatste jaar plus de helling van die trend (H11.28, methode `prognose+trend`). De band is minstens even breed als de prognoseband.

H11.35: de begrenzing van H11.23 en H11.27 geldt voor de standaardtrend. Een officiële prognose mag buiten het gemeten bereik liggen. Wijkt de definitie van de prognose af van de indicator, dan telt alleen de voorspelde verandering, gezet op de laatste meting (methode `prognose-verandering`). Een `prognose+trend` die op zo'n prognose steunt, wordt niet teruggezet op het historische minimum of maximum. Dat zou de prognose ongedaan maken. Alleen het fysieke `bereik` begrenst dan (KL-KLE-018).

Kosten-subdoelen hebben geen waarde en geen `bereik`. H11.1: score 50 bij het huidige beleid, 50 punten per 500 euro per huishouden per jaar. Noemer: 8.474.674 particuliere huishoudens op 1 januari 2026 (KLE-009).

## 2. CO2-reductie

Meetellend doel: `broeikasgas-index`. Alleen D7. D8 is eraf: de index meet uitstoot, geen staatsschuld (H11.20, les 11). Houdbaarheid telt als neveneffect.

Eurostat `sdg_13_10`, TOTXMEMO, I90. NL 2024: 63,7. URL gefilterd op land, jaar en eenheid (KLE-001).

Richting `wet`: Klimaatwet artikel 2 noemt de netto-uitstoot en 55% reductie ten opzichte van 1990. Dat is dezelfde grootheid als de index. Politiek doel op de schaal: 45.

EU-27 2024: P10 31,18, P25 48,15, P75 83,2, P90 97,02. URL per jaar: `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/sdg_13_10?format=JSON&lang=EN&src_crf=TOTXMEMO&unit=I90&time=2024` (KLE-032).

Basislijn 2030, KEV-basispad, Kerntabel 1: 115 megaton op 227 in 1990, index 50,7 (46,7 tot 53,7).

Helling 2015-2024 (KLE-028, tien metingen, geen vlag): -3,058 per jaar. Reeks: 87,9 / 88 / 86,5 / 84,2 / 81,5 / 74,1 / 75,4 / 68,8 / 64,5 / 63,7.

Basislijn 2035: 50,7 + 5 x helling = 35,4. Band 27,8 tot 50,7 (geen verandering ten opzichte van de prognose 2030, tot helling x 1,5). Het gemeten minimum is 63,7. De prognose 2030 en het punt 2035 liggen daar onder. H11.35 laat dat toe (KL-KLE-018). De KEV-index voor 2024 is 144/227 x 100 = 63,4. Eurostat is 63,7, ongeveer 0,6 megaton hoger. De KEV-voetnoot wijt kleine verschillen tussen totalen aan afronding, en de kerntabel bevat een rij Landgebruik. Dat is dezelfde grootheid, geen reden voor `prognose-verandering`. `bereik`: -100 tot 200.

De verdeling naar inkomen is niet gemeten. De terugvalregel van 4.1 geldt (KL-KLE-004). De site hoort te vermelden dat de verdeling naar inkomen niet is gemeten. ETS1-aandeel 43% in 2025 is context.

LULUCF: Zweden -57,7, Cyprus 157,5. Litouwen, Roemenië, Estland, Bulgarije en Slowakije staan onder Nederland. De rangorde meet mede de boekhouding van landgebruik en de daling na 1990 (KL-KLE-013).

## 3. Energietransitie

Meetellend doel: `energieafhankelijkheid` (Eurostat `nrg_ind_id`, totaal, procent). NL 2024: 70,564 (KLE-018).

De indicator is (invoer minus uitvoer) gedeeld door de bruto beschikbare energie. Kernenergie telt als binnenlands, ook als de splijtstof is ingevoerd (KLE-020). Het hernieuwbare aandeel is een middel en staat op context (H11.24). Uitstoot telt in CO2-reductie en als neveneffect D7. Dit subdoel heeft geen D7-label: het meet het invoeraandeel, niet de uitstoot (H11.20).

Richting lager-beter, soort consensus. Energiewet artikel 6.4 lid 2 onder b noemt het bevorderen van strategische onafhankelijkheid. De wet noemt deze Eurostat-indicator niet, dus geen soort wet (H11.25).

EU-27 2024: P10 29,92, P25 40,50, P75 72,22, P90 82,80. Onbegrensd 29,9176 / 40,496 / 72,224 / 82,8022. URL per jaar: `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nrg_ind_id?format=JSON&lang=EN&siec=TOTAL&unit=PC&time=2024` (KLE-019). NL zit tussen P25 en P75, dichter bij P75. `bereik`: -50 tot 150, omdat het cijfer negatief kan zijn of boven 100.

Helling 2015-2024: +3,1195 per jaar. Maximum 80,242 (2022).

De KEV-reeks is een andere grootheid: 70 procent in 2015, 77 procent in 2025, rekenwaarde 67 procent in 2030 (band 65 tot 70). Eurostat heeft 48,372 in 2015. De KEV laat uranium en waterstof buiten de invoer, en heeft 2024 niet gelijkgetrokken aan Eurostat vanwege waterstof in de energiebalans (KL-KLE-016). H11.35: alleen de verandering, op de laatste Eurostat-meting. Van 77 naar 67 is -10 procentpunt (tekst: circa 10). Band van de verandering: -12 tot -7.

Basislijn 2030: 70,564 - 10 = 60,564 (58,564 tot 63,564). Het KEV-basisjaar is 2025, de Eurostat-meting is 2024. Basislijn 2035: 60,564 + 5 x helling = 76,162 (60,564 tot 83,961). De helling is positief, dus 2035 ligt boven 2030. De KEV beschrijft daarna een verdere daling, maar zonder rekenwaarde voor 2035. Methode: `prognose-verandering`.

`aandeel-hernieuwbaar` blijft zichtbaar als context. NL 2024: 20,18. EU-27: P10 16,75, P90 45,91. De KEV rekent 2019 volgens REDI, 2020-2024 volgens REDII en vanaf 2025 volgens REDIII. Het niveau 34 (31 tot 37) gaat daarom niet de basislijn in. De verandering van 23 in 2025 naar 34 in 2030 is +11 procentpunt (band +8 tot +14), gezet op 20,18. Basislijn 2030: 31,18 (28,18 tot 34,18). Helling 2015-2024: +1,688 per jaar. Basislijn 2035: 39,622 (31,18 tot 43,843). Niet teruggezet op het gemeten maximum 20,18 (H11.35, KL-KLE-002). Het doel van 39 procent heeft `soort: null` zolang de richtlijn niet is geopend (KL-KLE-003). De Klimaatwet kiest CO2-neutrale elektriciteitsproductie in 2050, inclusief productie zonder broeikasgassen en biomassa (artikel 1). Kernenergie valt daaronder.

De verdeling naar inkomen is niet gemeten. De terugvalregel van 4.1 geldt (KL-KLE-004).

## 4. Energierekening

Meetellende verdeling: `achterstand-lage-inkomens`, ilc_mdes07, onder 60% van de mediaan. NL 2025: 7,6%. EU-27: P10 7,78, P25 9,30, P75 18,70, P90 27,20. NL ligt onder P10. De getoonde score is 100. De reeks steeg van 4,5% in 2023 naar 7,6% in 2025. Een tekst op laag 2 hoort die stijging te noemen.

Richting lager-beter, soort consensus. Energiewet artikel 1.7: energiearmoede wordt tegengegaan. De wet noemt de achterstand niet, dus geen soort wet. De Commissiepagina is voorwaardelijk: een land dient een doel in als een significant aantal huishoudens in energiearmoede is vastgesteld. Die pagina toont het warmte-tekort (8,8% in 2025), niet deze achterstand (KL-KLE-015).

Label D1: de indicator meet een betalingsprobleem, een vaste last. H11.6: de scorer laat bij neveneffect D1 het al gemeten deel weg en scoort de prijs voor huishoudens zonder achterstand apart.

Standaardtrend 2016-2025, helling +0,057 per jaar, breukvlag op 2016. Maximum 7,6. Midden 2030 en 2035: 7,6 (H11.23). Band: 7,6 tot 8,0 in 2030 en 7,6 tot 8,5 in 2035.

`achterstand-totaal` is context (H11.30). Het totaal bevat de personen onder 60% van de mediaan. NL 2025: 2,2%. Helling -0,008. Midden 2,2 in 2030 en 2,1 in 2035, binnen het gemeten bereik 1,2 tot 2,2.

Een prijs per kWh is niet toegevoegd. Eurostat `nrg_pc_204` (band 2.500-4.999 kWh, alle belastingen) geeft voor Nederland in 2022-S1 0,0336 euro per kWh en in 2022-S2 0,1418. Die sprong is niet verklaard (KL-KLE-017).

URL per jaar, lage inkomens: `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_mdes07?format=JSON&lang=EN&hhcomp=TOTAL&rskpovth=B_60&unit=PC&time=2025`

URL per jaar, totaal: `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_mdes07?format=JSON&lang=EN&hhcomp=TOTAL&rskpovth=TOTAL&unit=PC&time=2025`

## 5. Netcongestie en klimaatadaptatie

Beide blijven concept (H11.17). Geen meetellend subdoel naast kosten. Uitkomstdoel-labels op de nog lege indicatoren zijn leeg (H11.20). Of ze in het kader blijven, is een keuze van de hoofdagent. De startlijst van hoofdstuk 3 noemt ze wel.

De KEV onderscheidt fysieke netcongestie en transportschaarste (tekstkader 1.1). Congestiemanagement en een adaptatieplicht zijn context (H11.14).

## 6. Groepen en inkomen

Dimensie: woonsituatie, peiljaar 2024, dezelfde CBS-tabel als Wonen (86127NED). Totaal 17.942.942 inwoners op 1 januari 2024 (KLE-022). Geen groep boven 80%.

| Groep | Personen | Aandeel | Armoede | Kwetsbaar |
|---|---|---|---|---|
| eigenaar-bewoner | 11.341.200 | 63,2% | 0,6% | nee |
| huur-met-huurtoeslag | 2.443.800 | 13,6% | 9,4% | nee |
| huur-zonder-huurtoeslag | 3.722.300 | 20,7% | 6,9% | nee |
| institutioneel | 289.000 | 1,6% | onbekend | ja (H11.29) |
| dak-en-thuisloos | 33.000 | 0,2% | per definitie zonder buffer | ja |
| overig-particulier | 113.642 | 0,6% | onbekend | ja (H11.29) |

De drie woninggroepen tellen op tot 17.507.300, het totaal van 86127NED. Rest: 17.942.942 min 17.507.300 min 289.000 min 33.000 = 113.642. Overlap van dakloze mensen met de andere groepen is niet geverifieerd (KL-KLE-010). Institutioneel en de restgroep zijn kwetsbaar omdat het armoedeaandeel ontbreekt, niet omdat een meting dat laat zien (KL-KLE-011).

Inkomen, H11.18, 2024. Elke 10%-groep: 826,2 duizend huishoudens. Laag 1.652.400, midden 4.957.200, hoog 1.652.400. Totaal in de tabel: 8.262.200. De harde regel geldt voor laag. Laag is in de indeling als kwetsbaar gemarkeerd (H11.18).

De bevolking op 1 januari 2026 is 18.130.208 (KLE-010). Die staat niet in de som, omdat de woontabel 2024 is.

## 7. EU-27-waarden

Geraadpleegd 2026-10-31. Percentielen: PERCENTILE.INC. Gefilterde URL per jaar staat bij het subdoel.

- **sdg_13_10, TOTXMEMO, I90, 2024:** SE -57,7, LT 24,0, RO 27,7, EE 33,5, BG 42,2, SK 44,4, DK 46,7, CZ 49,6, HU 51,6, LU 53,9, DE 54,9, IT 59,0, FR 62,6, NL 63,7, EL 67,7, BE 68,3, PL 73,0, SI 77,5, PT 81,3, HR 83,2, MT 83,2, ES 87,2, LV 89,9, IE 90,9, AT 106,2, FI 114,0, CY 157,5.
- **nrg_ind_id, TOTAL, PC, 2024:** EE 4,622, SE 26,504, LV 29,26, RO 30,356, FI 32,973, DK 38,229, CZ 39,32, FR 41,672, BG 41,936, PL 45,669, SI 46,382, HU 48,943, AT 53,325, SK 53,501, HR 59,929, PT 64,524, LT 66,014, DE 66,812, ES 68,871, NL 70,564, IT 73,884, BE 75,448, EL 77,714, IE 79,533, CY 87,706, LU 91,034, MT 98,388.
- **nrg_ind_ren, REN, PC, 2024:** BE 14,336, LU 14,742, IE 16,064, MT 17,21, PL 17,77, SK 18,092, HU 18,264, CZ 19,211, IT 19,385, NL 20,18, CY 20,844, DE 22,474, BG 23,21, FR 23,229, SI 25,001, EL 25,364, RO 25,378, ES 25,417, HR 26,477, LT 35,408, PT 36,319, EE 42,232, AT 42,951, LV 45,535, DK 46,461, FI 52,124, SE 62,846.
- **ilc_mdes07, B_60, PC, 2025:** DK 6,6, NL 7,6, PL 7,6, LT 7,9, DE 8,0, LV 9,1, MT 9,2, SE 9,4, PT 9,6, SI 11,2, BE 11,4, LU 11,7, EE 12,0, IT 12,0, AT 12,1, CZ 13,5, HR 14,2, FI 16,0, CY 17,1, SK 18,1, HU 19,3, ES 20,0, IE 21,0, FR 21,8, BG 35,3, RO 39,3, EL 66,5.
- **ilc_mdes07, TOTAL, PC, 2025:** NL 2,2, CZ 2,4, PL 2,6, DK 2,8, PT 3,6, BE 4,0, LT 4,1, SE 4,4, MT 4,5, DE 4,6, AT 4,7, LU 4,7, SI 5,4, LV 5,6, EE 5,7, SK 5,8, IT 5,9, HU 6,3, HR 7,3, FI 7,6, FR 8,0, CY 8,2, IE 8,8, ES 9,2, BG 17,2, RO 17,7, EL 31,9.

## 8. Verdeling naar inkomen (terugvalregel)

Gezocht op 2026-10-31, na toetsronde 2. Geen kandidaat telt mee voor `co2-reductie` of `energietransitie`. De terugvalregel van methodiek 4.1 geldt. Bij beide subthema's staat `verdelingNaarInkomen: "niet-gemeten"`. De site vermeldt dat de verdeling naar inkomen niet is gemeten. De laagste inkomensgroep blijft beschermd via de inkomenseffecten en H11.13 (KL-KLE-004).

| Kandidaat | Wat er staat | Waarom niet bruikbaar |
|---|---|---|
| CBS-longread voetafdruk, 14 januari 2026 (KLE-040, KLE-041, KLE-042) | Consumptievoetafdruk van Nederlandse huishoudens in 2020, naar tien inkomensdecielen. Het hoogste deciel ligt 116 procent boven de laagste 10 procent. | Eén jaar. Geen EU-27. Het CBS schrijft dat de opzet zich leent voor uitbreiding naar meerdere jaren. Die reeks is er niet. De voetafdruk is consumptie, niet de territoriale index van de Klimaatwet. |
| CBS Monitor Energiearmoede 2019-2024 (KLE-043) | Indicatoren uitgesplitst naar achtergrondkenmerken. De jaren 2019-2023 zijn opnieuw berekend. | Zes jaren, alleen Nederland. Dat haalt H11.26 niet (zes metingen moeten minstens 15 jaar beslaan). Meet energiearmoede, niet uitstoot en niet invoerafhankelijkheid. |
| Eurostat `hbs_str_t223`, CP045, eerste kwintiel (KLE-037, KLE-038) | Aandeel elektriciteit, gas en andere brandstoffen in de consumptie, in promille. Nederland: 53,5 (1988), 51,7 (1994), 46,4 (1999), 52 (2005), 76 (2010), 58 (2015), 50 (2020). | In 1996-2020 vallen vijf golven, minder dan de zes van H11.26. In 2020 ontbreken CZ, IT, PT, RO en SE. 22 van de 27 landen hebben een waarde. MT, CY en FR hebben vlag e. Het cijfer is een energiequote. Die hoort bij de rekening, niet bij de broeikasgasindex of de invoerafhankelijkheid. |
| Eurostat `ilc_mdes01` (KLE-039) | Aandeel dat de woning niet warm kan houden, onder 60 procent van de mediaan. Nederland 2025 is geopend. | Meet warmte, niet uitstoot en niet invoerafhankelijkheid. De indicator staat in het Wonen-kader (KL-KLE-015). De 60-procentgrens is niet het eerste kwintiel (H11.18). |
| Eurostat `ilc_mdes07` (KLE-034) | Achterstand op nutsrekeningen, onder 60 procent van de mediaan. | Al de meetellende verdeling van `energierekening`. Nog een keer gebruiken zet dezelfde achterstand in een tweede subthema. |
| KEV 2026 (KLE-002) | Nationale totalen voor uitstoot, afhankelijkheid en hernieuwbaar aandeel. | Geen splitsing naar inkomen. |

## 9. Kennislacunes

De lijst staat in `kader.json` (KL-KLE-001 t/m KL-KLE-018). Zwaarste open punten:

- Verdeling naar inkomen niet gemeten voor uitstoot of afhankelijkheid (KL-KLE-004, terugvalregel 4.1).
- KEV-afhankelijkheid en Eurostat `nrg_ind_id` blijven verschillende reeksen. De basislijn is nu de KEV-verandering op de Eurostat-meting (KL-KLE-016).
- Prijs per kWh niet gebruikt vanwege een onverklaarde waarde in 2022-S1 (KL-KLE-017).
- Netcongestie en klimaatadaptatie zonder meetellend subdoel.
- Overlap dakloze mensen met de andere groepen niet geverifieerd (KL-KLE-010).
