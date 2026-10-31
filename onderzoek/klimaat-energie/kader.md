# Kader Klimaat en energie (versie 1)

Peildatum: 2026-10-31. Bronnen gecontroleerd: 2026-10-31. Status: concept.
Methode: `docs/methodiek.md` v1.1, hoofdstuk 4 en 5.4, met H11 punten 11 tot en met 19 (v1.2-concept). Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (KLE-001 t/m KLE-017).

De startlijst uit methodiek hoofdstuk 3 is aangehouden: energietransitie, netcongestie, CO2-reductie, klimaatadaptatie en energierekening. Niets is samengevoegd. Uitstoot, het hernieuwbare aandeel, de rekening, het net en adaptatie meten verschillende grootheden.

## 0. Volledigheid per subthema

| Subthema | Volledigheid | Wat er ligt |
|---|---|---|
| `co2-reductie` | Hoofddoel uitgewerkt, klaar om te toetsen behalve de verdeling | Index 1990=100 inclusief LULUCF, EU-27 2024, richting uit de Klimaatwet, basislijn uit de KEV. Verdeling zonder reeks. ETS-aandeel is context. |
| `energietransitie` | Hoofddoel uitgewerkt, met een definitievoorbehoud | Aandeel hernieuwbaar, EU-27 2024, richting via de Commissiepagina over de richtlijn, basislijn uit de KEV. De schaal is Eurostat 2024 (REDII volgens de KEV-voetnoot), de raming is REDIII. Verdeling zonder reeks. |
| `energierekening` | Uitgewerkt | Betalingsachterstand op nutsvoorzieningen, totale bevolking en onder 60% mediaan, EU-27 2025, standaardtrend. NL ligt onder P10. Prijsregulering is context. |
| `netcongestie` | Kennislacune | Begrip uit de KEV (fysieke congestie tegenover transportschaarste). Geen waarde, geen schaal, geen basislijn. |
| `klimaatadaptatie` | Kennislacune | Geen geopende EU-27-reeks voor schade of blootstelling. Voorlopige definitie. |

Alle subthema's hebben `status: concept` (H11.17). Netcongestie en klimaatadaptatie blijven concept zolang de definitie voorlopig is.

## 1. Schaal en basislijn

P10, P25, P75 en P90 zijn percentielen van de ruwe landwaarden, met lineaire interpolatie: positie = (n-1) x p, zoals Excel PERCENTILE.INC. In `kader.json` is `p10` het kleinere getal. Bij `lager-beter` geeft het rekenmodel 100 punten bij `p10` (methodiek 4.3).

Bestaat een KEV-rekenwaarde, dan is dat het midden voor 2030 (methodiek 4.3). De KEV 2026 publiceert geen rekenwaarde voor 2035 of 2040. PBL schrijft dat een rekenwaarde voor 2040 niet verantwoord is (KLE-002). De basislijn 2035 voor uitstoot en hernieuwbaar aandeel is daarom een lineaire interpolatie tussen de rekenwaarde 2030 en het midden van de gepubliceerde 2040-band. Dat midden is niet een PBL-rekenwaarde (KL-KLE-001). Een tienjaarstrend op de uitstootindex zou in 2035 op ongeveer 30 uitkomen en daarmee onder de hele 2040-band van de KEV vallen. Die trend is niet gebruikt.

Voor de betalingsachterstand is geen planbureauprognose gevonden. Daar geldt de standaardtrend: kleinste kwadraten over 2016-2025, start op de laatste meting, band van geen verandering tot helling x 1,5. Eurostat zet op 2016 een breukvlag. Die valt op het eerste jaar van het venster. Daarna zijn er tien meetjaren. Dezelfde lezing als het Wonen-kader: geen plafond van H11.16 op het midden.

Kosten-subdoelen hebben geen waarde. H11.1: score 50 bij het huidige beleid, 50 punten per 500 euro per huishouden per jaar. Noemer: 8.474.674 particuliere huishoudens op 1 januari 2026 (KLE-009).

## 2. CO2-reductie

Uitgewerkt hoofddoel: `broeikasgas-index`.

De indicator is de Eurostat-index van de binnenlandse netto broeikasgasuitstoot, 1990=100, inclusief LULUCF en exclusief memo-items (`TOTXMEMO`, `I90`). De Klimaatwet, geldend van 1 januari 2026, rekent emissies inclusief verwijdering per put (artikel 2 lid 3, KLE-003). Artikel 2 lid 1 zegt dat Nederland de netto-uitstoot uiterlijk in 2050 tot nul reduceert. Lid 2 zegt dat de ministers streven naar 55% reductie in 2030 ten opzichte van 1990. Dat is een streefdoel, geen resultaatsplicht. Op de index is 55% reductie de waarde 45.

NL 2024: 63,7. Dat is ongeveer 36% onder 1990. De KEV noemt voor 2024 144 megaton en 36% reductie. Eurostat heeft 144,4 megaton. Het verschil is klein en blijft staan.

EU-27 2024, inclusief LULUCF: P10 31,18, P25 48,15, P75 83,2, P90 97,02. NL 63,7 is de mediaan van de 27 waarden. Zweden staat op -57,7 en Finland op 114,0. De schaal meet dus mede de landgebruikboekhouding (KL-KLE-013). Ter vergelijking, niet als subdoel: exclusief LULUCF is NL 63,2, P10 38,10 en P90 90,08.

Politiek doel op de schaal: 45. De KEV zet hetzelfde streefdoel om in 102 megaton, gegeven 1990 = 227 megaton. 102/227 x 100 = 44,9. Het verschil van 0,1 punt is afronding.

Basislijn, basispad (vastgesteld en voorgenomen beleid), niet het aanvullende beleid. Kerntabel 1: rekenwaarde 2030 = 115 megaton, band 106 tot 122, tegen 227 in 1990.

- 2030: index 50,7 (band 46,7 tot 53,7).
- 2035: index 43,9 (band 39,1 tot 48,2), via de interpolatie uit paragraaf 1.

Het verdelingsdoel heeft geen reeks (KL-KLE-004). Het ETS1-aandeel was 43% in 2025, tegen 41% in 2024 (KLE-002). Dat is context: of een groter handelssysteem beter is, is omstreden (H11.14). ETS2 geldt volgens de KEV vanaf 2028, dus het aandeel is geen stabiele reeks (KL-KLE-014).

## 3. Energietransitie

Uitgewerkt hoofddoel: `aandeel-hernieuwbaar`.

Eurostat `nrg_ind_ren`, totaal aandeel, procent. NL 2024: 20,18, zonder voorlopige vlag. EU-27 2024: P10 16,75, P25 18,74, P75 35,86, P90 45,91. NL zit tussen P25 en P75, aan de lagere kant. Hoger is beter: de Commissiepagina over de herziene richtlijn noemt een bindend EU-doel van ten minste 42,5% van het bruto-eindverbruik in 2030 (KLE-005). De richtlijntekst op EUR-Lex is niet geopend (KL-KLE-003).

Politiek doel voor Nederland: 39% in 2030. Dat getal staat in KEV-tabel 2, gemarkeerd als bindend, met als bronvermelding RED artikel 3 (KLE-002). Het staat niet in artikel 2 van de Klimaatwet. De wet definieert het aandeel wel als het bruto-eindverbruik volgens de richtlijn (artikel 1).

Basislijn, basispad. Kerntabel 2: rekenwaarde 2030 = 34%, band 31-37. De band inclusief aanvullend beleid is 32-38 en is niet de basislijn. De 2040-band van het basispad is 42-55.

- 2030: 34 (31 tot 37).
- 2035: 41,3 (36,5 tot 46), interpolatie, met hetzelfde voorbehoud als bij de uitstoot (KL-KLE-001).

Definitievoorbehoud (KL-KLE-002). De KEV-voetnoot zegt dat 2019 conform REDI is berekend, 2020-2024 conform REDII en vanaf 2025 conform REDIII, inclusief hernieuwbare scheepvaartbunkers. Eurostat 2025 is 22,7 met vlag p, dicht bij de KEV-waarde 23. De schaal gebruikt 2024 omdat 2025 voor alle 27 landen voorlopig is. De raming 34% is daardoor niet volledig dezelfde definitie als de schaal.

Het verdelingsdoel (hernieuwbaar bij lage inkomens) heeft geen reeks (KL-KLE-005). Een verplicht aandeel of bijmengverplichting is context (H11.14).

## 4. Energierekening

Uitgewerkt. Indicator: Eurostat `ilc_mdes07`, arrears on utility bills. Lager is beter. De Commissie schrijft dat de EU energiearmoede aanpakt en dat een lidstaat een nationaal doel moet indienen om energiearmoede te verminderen (KLE-008). De indicator is de betalingsachterstand, niet de volledige definitie van energiearmoede. Of de post ook water omvat, is niet bevestigd (KL-KLE-006).

De Commissie noemt op dezelfde pagina het aandeel mensen dat de woning niet warm kan houden. Die reeks staat al in het Wonen-kader. Hij is hier niet herhaald (KL-KLE-015).

1. **achterstand-lage-inkomens** (verdeling): personen onder 60% van de mediaan. NL 2025: 7,6%. EU-27: P10 7,78, P25 9,30, P75 18,70, P90 27,20. NL ligt onder P10. De getoonde score is 100. De pakketkeuze niet (H11.15). Griekenland (66,5) trekt P90 omhoog. De 60%-grens is niet het eerste kwintiel uit H11.18.
2. **achterstand-totaal** (doel): alle personen. NL 2025: 2,2%. P10 2,72, P25 4,25, P75 7,80, P90 12,40. Ook onder P10.
3. **netto-budgettaire-last** (kosten): rekenmodel, H11.1.
4. **prijsregulering-energie** (context): geen reeks (KL-KLE-012).

Standaardtrend, lage inkomens, helling +0,057 procentpunt per jaar over 2016-2025. Basislijn 2030: 7,9 (7,6 tot 8,0). Basislijn 2035: 8,2 (7,6 tot 8,5). Het totaal is vlak: helling -0,008. Basislijn 2030: 2,2 (2,1 tot 2,2). Basislijn 2035: 2,1 (2,1 tot 2,2).

Overlap binnen het subthema: personen onder 60% mediaan zitten ook in het totaal. Een maatregel die alleen die groep raakt, telt in beide indicatoren. Dat is bedoeld, en scoringsruns moeten de overlap noemen.

## 5. Netcongestie en klimaatadaptatie

**Netcongestie.** De KEV onderscheidt fysieke netcongestie en transportschaarste (tekstkader 1.1). Fysieke congestie is de vraag naar capaciteit op piekmomenten die groter is dan het net aankan. Transportschaarste is de verwachte toekomstige piekbelasting die groter is dan de verwachte transportcapaciteit. De KEV zegt dat gebruikers nu vooral transportschaarste zien, en dat beleidsstukken dat vaak netcongestie noemen. Er is geen landelijk percentage en geen EU-27-reeks (KL-KLE-007). Congestiemanagement is context, omdat het een beperking van afname of invoeding is.

**Klimaatadaptatie.** Geen geopende vergelijkbare reeks. Het beoogde doel is schade of blootstelling, lager beter als werkhypothese, niet als vastgestelde richting (KL-KLE-008). Een adaptatieplicht is context zodra een maatregel een gebod of verbod is.

## 6. Groepen en inkomen

Dimensie: huishoudenssituatie, 1 januari 2026. Totaal 18.130.208 inwoners (KLE-010).

| Groep | Personen | Bron | Kwetsbaar |
|---|---|---|---|
| particulier | 17.795.208 | 18.130.208 min 335.000 | nee, criterium niet getoetst |
| institutioneel | 335.000 | 85496NED, x 1 000 | nee, criterium niet getoetst |

De twee groepen tellen op tot de bevolking. Dat is geen indeling naar gasketel, warmtenet of elektrisch verwarmen (KL-KLE-009). 33.000 dakloze mensen op 1 januari 2024 (KLE-016, x 1 000) zitten niet in de som. Overlap is niet geverifieerd, en 2025-2026 gaf geen rij (KL-KLE-010).

Inkomen, naast de groepen, H11.18, peiljaar 2024, besteedbaar huishoudinkomen (KLE-014). Elke 10%-groep telt 826,2 duizend huishoudens (KLE-012). Laag 1.652.400, midden 4.957.200, hoog 1.652.400. Totaal in de tabel: 8.262.200. Dat is niet de bevolking en niet de 8.474.674 huishoudens van 1 januari 2026. De harde regel 6.2.1 geldt voor laag.

Het aandeel onder de CBS-armoedegrens is niet per groep uitgerekend. `kwetsbaar: false` is een keuze bij ontbrekende data (KL-KLE-011). De tabeltoelichting van 86127NED noemt de meetmethode van CBS, SCP en Nibud (KLE-015).

## 7. EU-27-waarden

Bron: Eurostat API, geraadpleegd 2026-10-31. Percentielen: PERCENTILE.INC.

- **sdg_13_10, TOTXMEMO, I90, 2024 (broeikasgas-index):** SE -57,7, LT 24,0, RO 27,7, EE 33,5, BG 42,2, SK 44,4, DK 46,7, CZ 49,6, HU 51,6, LU 53,9, DE 54,9, IT 59,0, FR 62,6, NL 63,7, EL 67,7, BE 68,3, PL 73,0, SI 77,5, PT 81,3, HR 83,2, MT 83,2, ES 87,2, LV 89,9, IE 90,9, AT 106,2, FI 114,0, CY 157,5.
- **nrg_ind_ren, REN, 2024 (aandeel hernieuwbaar):** BE 14,336, LU 14,742, IE 16,064, MT 17,21, PL 17,77, SK 18,092, HU 18,264, CZ 19,211, IT 19,385, NL 20,18, CY 20,844, DE 22,474, BG 23,21, FR 23,229, SI 25,001, EL 25,364, RO 25,378, ES 25,417, HR 26,477, LT 35,408, PT 36,319, EE 42,232, AT 42,951, LV 45,535, DK 46,461, FI 52,124, SE 62,846.
- **ilc_mdes07, onder 60% mediaan, 2025:** DK 6,6, NL 7,6, PL 7,6, LT 7,9, DE 8,0, LV 9,1, MT 9,2, SE 9,4, PT 9,6, SI 11,2, BE 11,4, LU 11,7, EE 12,0, IT 12,0, AT 12,1, CZ 13,5, HR 14,2, FI 16,0, CY 17,1, SK 18,1, HU 19,3, ES 20,0, IE 21,0, FR 21,8, BG 35,3, RO 39,3, EL 66,5.
- **ilc_mdes07, totaal, 2025:** NL 2,2, CZ 2,4, PL 2,6, DK 2,8, PT 3,6, BE 4,0, LT 4,1, SE 4,4, MT 4,5, DE 4,6, AT 4,7, LU 4,7, SI 5,4, LV 5,6, EE 5,7, SK 5,8, IT 5,9, HU 6,3, HR 7,3, FI 7,6, FR 8,0, CY 8,2, IE 8,8, ES 9,2, BG 17,2, RO 17,7, EL 31,9.

## 8. Kennislacunes

De lijst staat in `kader.json` (KL-KLE-001 t/m KL-KLE-015). De zwaarste voor een toetser:

- KL-KLE-001: basislijn 2035 is interpolatie, geen PBL-rekenwaarde.
- KL-KLE-002: REDII-schaal tegenover REDIII-raming.
- KL-KLE-003: richtlijntekst niet geopend.
- KL-KLE-006: reikwijdte van nutsvoorzieningen.
- KL-KLE-009 en KL-KLE-011: groepen zijn niet energie-specifiek en niet getoetst op armoede.
- KL-KLE-013: LULUCF vervormt de Europese rangorde.
