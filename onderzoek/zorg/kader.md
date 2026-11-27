# Kader Zorg (versie 5, aanvulling ggz-wachttijd)

Peildatum: 2026-11-27. Bronnen gecontroleerd: 2026-11-27. Status kader: goedgekeurd. Subthema's: kosten-eigen-risico en ouderenzorg goedgekeurd; toegankelijkheid-wachttijden, ggz en preventie concept.
Methode: `docs/methodiek.md` v1.17, hoofdstuk 4, 9 en H11. Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (ZRG-001 t/m ZRG-054, met gaten). Voorbeeld van de kostentekst: `onderzoek/bestaanszekerheid/kader.json` versie 3.

## Wat er veranderde in versie 5 (aanvulling ggz, les 35)

Inventaris ggz: `wachtenden-ggz` telt wachtplekken, niet weken. Groeps- en hybride zorg, mix, doorstroom en matching werken vooral op duur; matching kan het aantal slots zelfs verhogen. Zonder duurmaat ziet het rekenmodel alleen de kosten van die instrumenten.

1. **Nieuwe meetellende uitkomst `treeknorm-ggz`.** Aandeel landelijke ggz-wachtplekken (18+, basis- en specialistische ggz) waarvan de wachttijd tot aanmeldgesprek of behandeling buiten de Treeknorm valt. 57,5 procent in oktober 2024 (NZa-tabel 62.598 van 108.878, ZRG-052; Trimbos 57,5 procent, ZRG-054). Geen medisch-specialistische polikliniek: die reeks sluit ziekenhuispsychiatrie vanaf 1 juli 2023 uit (ZRG-051, H11.30). Geen EU-27. Vier peilingen 2022-2024, drie jaarpeilingen voor de trend. Ankerschaal 0 tot 100 procent (H11.50: 100 bij nul, 0 bij de 2035-bovenkant die het fysieke bereik raakt). Basislijn 2030 en 2035: midden 57,5, band tot 88,1 en 100. Alleen D4. Subthema op `concept`.
2. **Volume blijft meetellen.** `wachtenden-ggz` (108.878 slots) telt hoe groot de lijst is. Omschrijving aangepast naar volume, zodat het label de teller volgt (H11.20). H11.33: procent buiten de veldnorm versus aantal slots. Tussen december 2023 en oktober 2024 steeg het aantal slots met 10,5 procent, het aandeel buiten Treek met 0,7 procentpunt (ZRG-054).
3. **Niet gekozen.** Landelijke gemiddelde wachttijd in weken tot behandeling: NZa en Trimbos publiceren weken per hoofddiagnose, geen totaal over alle ggz in de geopende tabellen (oktober 2025: basis-ggz 18 weken, ZRG-054). Alleen aanmeldwacht boven 4 weken of alleen behandelwacht boven 10 weken: dat laat de andere fase weg; het zwaartepunt ligt bij aanmelding (67,0 procent buiten Treek in oktober 2024).

## Wat er veranderde in versie 4 (herstelronde dossiertoets toegankelijkheid-wachttijden)

Blokkerend punt uit `onderzoek/zorg/toegankelijkheid-wachttijden/dossier.toets.md`: de EU-SILC-wachtlijstreden meet niet de duur of omvang van wachten. Daardoor zag het rekenmodel de werking van wachtlijstbemiddeling, wachtnormen en capaciteit niet (H11.20, H11.24, les 35).

1. **Nieuwe meetellende uitkomst `treeknorm-polikliniek`.** Aandeel gerapporteerde wachttijden tot een poliklinisch consult in de medisch-specialistische zorg langer dan vier weken. 50,6 procent in 2025 (CBS SDG 3, ZRG-050; reeks VZinfo/NZa, ZRG-051). Geen ggz: ziekenhuispsychiatrie zit vanaf 1 juli 2023 in de ggz-cijfers (H11.30). Geen EU-27. Vijf vergelijkbare meetjaren 2021-2025 na de methodebreuk van augustus 2021. Ankerschaal 0 tot 86 procent (H11.50). Basislijn 2030 en 2035: midden 50,6, band tot 68,3 en 86,0. Alleen D4. Subthema op `concept`.
2. **EU-SILC blijft meetellen waar dat de andere kant van toegang is (H11.21).** `onvervuld-wachttijd` (0,2 procent, reden wachtlijst) telt wie de zorg niet kreeg. `onvervuld-laag-inkomen` blijft de verdeling. `onvervuld-totaal` blijft context (H11.30). SILC naar context zetten zou de kant "zorg gemist" weghalen terwijl de nieuwe maat alleen gerapporteerde wachttijden ziet. Nederland staat bij SILC nabij P10; bij de Treeknorm-maat op 50,6 procent. Dat is dezelfde les 35: de Europese toegangsvraag toont geen groot probleem, de wachtnorm wel.
3. **Niet gekozen.** Gemiddelde wachttijd in weken (grafieken per specialisme, geen landelijk totaal in de geopende tabel). Aandeel behandeling boven zeven weken (42,0 procent in 2025, dalend): zelfde aanbieders als de polikliniekreeks, H11.33. OECD electieve chirurgie (heup, knie, staar): geen volledige EU-27, reeksbreuken in de Nederlandse aanlevering, en de OESO-API gaf in deze run 403. NZa-ggz-wachtplekken horen bij `wachtenden-ggz`.

## Wat er veranderde in versie 3 (herstelronde)

1. **ggz, `wachtenden-ggz`:** anker-p90 van 206.816 naar 288.328, het maximum van de historische uiterste waarde (108.878) en de bovenkant van de basislijn in 2030 (206.816) en 2035 (288.328) (H11.50). p25 72.082, p75 216.246. Subthema op `concept`.
2. **preventie, `vermijdbare-sterfte`:** richting lager-beter blijft meetellen. Onderbouwing is OESO/Eurostat (ZRG-048) over beleid dat vroegtijdige sterfte voorkomt, plus Eurostat SDG-metadata (ZRG-049). Niet meer het datasetlabel van ZRG-032 (H11.25). Subthema op `concept`.
3. **preventie, P-11:** overgewicht en alcohol hebben geen eigen meetellende indicator. Ze lopen indirect via vermijdbare-sterfte. Kennislacune KL-ZRG-020.
4. **ouderenzorg, `ernstige-mantelzorgbelasting`:** richting hangt aan de SCP-passage dat ondersteuning relevanter is dan ooit om overbelasting te voorkomen (ZRG-040). Overige velden van dit goedgekeurde subthema ongewijzigd.

## Wat er veranderde ten opzichte van versie 1

Versie 1 (31-10-2026, methodiek 1.2) hield twee uitgewerkte Eurostat-subthema's en drie lege concept-subthema's. Deze herziening bouwt daarop voort.

1. Het kostensubdoel heet overal `maatschappelijke-kosten`. De tekst volgt 4.4 en H11.1 (maatschappelijke kosten, geen netto budgettaire last). Uitkomstdoelen D1 en D8 zijn van dit subdoel af (H11.20). Premies blijven overdrachten.
2. Ggz, ouderenzorg en preventie hebben waarden, schalen of een onderbouwde leemte. Ggz en preventie blijven `concept` tot hertoets; de andere drie subthema's zijn goedgekeurd.
3. Instrumenten: `verzekeringsplicht` toont de uitkomst onverzekerden (19.560, context). `hoogte-eigen-risico` blijft context omdat de uitkomst al in `onvervuld-te-duur-laag-inkomen` zit (H11.24). `leveringsvorm` is middel; de uitkomsten zijn Wlz-wacht en mantelzorgbelasting. `vaccinatieplicht` is vervangen door `vaccinatiegraad` (context, H11.24, KL-ZRG-018).
4. P-07 (ernstige mantelzorgbelasting) is subdoel `ernstige-mantelzorgbelasting` in ouderenzorg. P-10 is gesplitst in huisarts (P-10, KL-ZRG-014), tandzorg (P-19, KL-ZRG-015) en medicijnen (P-20, KL-ZRG-016).
5. Zoeklacune 0-15, institutioneel en restgroep: KL-ZRG-019. `genoemdDoor` in de signalering heeft een toelichting als de bron geen uitsplitsing geeft.
6. Tweede groepsindeling naar gezondheidstoestand (H11.34) is niet ingevuld: zonder armoede per groep zou H9.12 beide kanten kwetsbaar maken (KL-ZRG-011).

## Samenvatting volledigheid

| Subthema | Volledigheid | Wat er ligt |
|---|---|---|
| `toegankelijkheid-wachttijden` | uitgewerkt | Eurostat onvervulde zorg plus Treeknorm-polikliniek (50,6 procent in 2025). Kosten hernoemd. Onverzekerden context. |
| `kosten-eigen-risico` | uitgewerkt | Eurostat reden te duur. Eigen risico blijft context (middel). |
| `ggz` | uitgewerkt | 108.878 wachtplekken (okt 2024) plus 57,5 procent buiten de Treeknorm. Ankersschalen. Verdeling naar inkomen leeg (terugval 4.1). |
| `ouderenzorg` | uitgewerkt | 18.175 Wlz-wachtenden VV (1 jan 2026), ankerschaal. Ernstige mantelzorgbelasting 11 procent (2024). Verdeling Wlz naar inkomen leeg. |
| `preventie` | uitgewerkt | EHIS-rokers eerste kwintiel 24,4 procent (2019, EU-27). Preventable sterfte 123,09 per 100.000 (2023, EU-27). Vaccinatiegraad context. |

De startlijst uit methodiek H3 is aangehouden.

## 1. Schaal en basislijn

Eurostat-toegang (versie 1) is ongewijzigd: P10/P90 van de EU-27 in 2025, tien meetjaren 2016-2025, standaardtrend met begrenzing H11.23 en H11.27. Rekentabel: zie versie 1 en `kader.toets.md` ronde 2.

Nieuwe EU-27-schalen: preventable sterfte 2023 en EHIS-rokers eerste kwintiel 2019. Ankersschalen (H11.50) voor ggz-wachtplekken, het aandeel ggz-wachtplekken buiten de Treeknorm (vanaf versie 5), Wlz-wachtenden, ernstige mantelzorgbelasting en (vanaf versie 4) het aandeel polikliniek-wachttijden boven de Treeknorm: 100 bij nul (het probleem bestaat niet), 0 bij het maximum van de slechtste meting en de bovenkant van de basislijn in 2030 en 2035.

Het kosten-subdoel heeft geen waarde en geen schaal (H11.1). Noemer: 8.474.674 particuliere huishoudens op 1 januari 2026 (ZRG-015).

## 2. Toegankelijkheid en wachttijden

Eurostat-cellen ongewijzigd. `maatschappelijke-kosten` vervangt `netto-budgettaire-last`. `verzekeringsplicht` toont 19.560 onverzekerden eind 2025 (ZRG-038), context (H11.14).

**Versie 4, wachtmaat.** Meetellend:

1. `onvervuld-laag-inkomen` (verdeling): 1,3 procent in 2025, EU-27. Blijft meetellen: lage inkomens en de drie toegangsredenen, inclusief wachtlijst (4.1, H11.21).
2. `onvervuld-wachttijd` (doel): 0,2 procent, reden wachtlijst. Blijft meetellen: wie de zorg niet kreeg (H11.21). Nederland ligt nabij P10; dat is geen reden om de maat te schrappen, wel om er een wachtnorm naast te zetten (les 35).
3. `treeknorm-polikliniek` (doel, nieuw): 50,6 procent van de gerapporteerde wachttijden tot een poliklinisch consult langer dan vier weken (ZRG-050, ZRG-051). Reeks na de breuk van augustus 2021: 41,1; 44,5; 47,5; 49,1; 50,6. OLS +2,36 procentpunt per jaar. Midden 2030 en 2035: 50,6 (begrensd). Hoog: 68,3 en 86,0. Anker 0 tot 86. Alleen D4. Geen ggz (ziekenhuispsychiatrie vanaf 1 juli 2023 bij ggz-aanbieders). Geen unieke personen.
4. `maatschappelijke-kosten`.
5. `onvervuld-totaal` en `verzekeringsplicht` blijven context.

H11.38: drie meetellende uitkomsten plus kosten. Behandeling boven zeven weken (42,0 procent in 2025, dalend) is niet als vierde doel opgenomen: dezelfde aanbieders als de polikliniekreeks (H11.33). OECD-wachttijden electieve chirurgie: geen volledige EU-27 in de geopende publicatie, Nederlandse reeksbreuken, API in deze run 403.

Percentielen van de ankerschaal: p25 = 21,5 en p75 = 64,5 (een kwart van 86 naar binnen).

## 3. Kosten en eigen risico

Ongewijzigd in de Eurostat-cellen. `hoogte-eigen-risico` blijft 385 euro in 2026 (ZRG-009) als context. H11.24: het bedrag is een middel. De uitkomst is `onvervuld-te-duur-laag-inkomen`. De voordeelkant (premie, remgeld) loopt via `maatschappelijke-kosten` en neveneffecten (KL-ZRG-017).

## 4. Ggz

Uitgewerkt voor het landelijk aantal wachtplekken en het aandeel buiten de Treeknorm. Geen EU-27.

1. **wachtenden-ggz-laag-inkomen** (verdeling, telt niet mee). Geen inkomensreeks. Terugvalregel 4.1: gezocht in NZa-informatiekaarten 2023-2024, RIVM-wachtplekken, MIND. Die bronnen geven geen kwintiel. Kennislacune KL-ZRG-001. De laagste inkomensgroep blijft beschermd via inkomenseffecten (H11.13).
2. **wachtenden-ggz** (doel, telt mee). 108.878 wachtplekken in oktober 2024 (ZRG-039). Reeks: 87.114 (dec 2022) tot 108.878 (okt 2024). Anker 0 tot 288.328. Basislijn 2030 en 2035: midden 108.878 (begrensd), hoog 206.816 en 288.328. Alleen D4. Volume van slots, geen unieke personen.
3. **treeknorm-ggz** (doel, telt mee, nieuw). 57,5 procent van de wachtplekken buiten de Treeknorm in oktober 2024 (ZRG-052, ZRG-054). Reeks jaarpeilingen: 50,7; 56,8; 57,5. Extra peiling mei 2023: 55,5 (ZRG-053). OLS/helling +3,4 procentpunt per jaar over de drie jaarpeilingen. Midden 2030 en 2035: 57,5 (begrensd). Hoog: 88,1 en 100. Anker 0 tot 100. Alleen D4. Geen unieke personen. Geen MSZ.
4. **maatschappelijke-kosten**.
5. **verplichte-ggz** (context). Gebod, omstreden richting.

H11.38: twee meetellende uitkomsten (volume en duur) plus kosten. Verkenning a-ggz-01 (matching versus volume): matching kan slots verhogen terwijl het aandeel buiten Treek daalt of gelijk blijft.

## 5. Ouderenzorg

1. **wacht-wlz-lage-inkomens** (verdeling, telt niet mee). Geen inkomen in de ZN-rapportage. Terugval 4.1, KL-ZRG-002.
2. **wacht-wlz** (doel, telt mee). 18.175 wachtenden VV op 1 januari 2026 (ZRG-041). 95 procent overbrugging. Anker 0 tot 21.762 (1 januari 2024). Dalende trend; midden blijft 18.175. Verkenning a-oud-01: de lijst meet deels voorkeur.
3. **ernstige-mantelzorgbelasting** (doel, telt mee). 11 procent van de mantelzorgers 18+ in 2024, tegen 9,6 procent in 2014 (ZRG-040). Ongeveer 600.000 mensen. Anker 0 tot 13,31. Richting lager-beter: SCP koppelt ondersteuning van mantelzorgers aan het voorkomen van overbelasting (samenvatting). Geen D2 en geen D4: belasting van helpers. P-07 hangt hier.
4. **maatschappelijke-kosten**.
5. **leveringsvorm** (context, middel). Uitkomsten: wacht-wlz en mantelzorg.

Verkenning a-oud-02 (meer Wlz-thuis zonder extra last bij mensen zonder netwerk) is de reden dat mantelzorg meetelt.

## 6. Preventie

1. **leefstijl-laag-inkomen** (verdeling, telt mee). EHIS 2019: 24,4 procent dagelijkse sigarettenrokers in het eerste kwintiel, 15+ (ZRG-035). EU-27 P10 14,32, P25 17,55, P75 23,85, P90 26,38 (ZRG-036). Richting lager-beter: WHO, geen veilig niveau van tabak (ZRG-043). Geen D2. Twee EHIS-golven, geen tien meetjaren: basislijn is de laatste waarde. CBS 18,2 procent rokers 18+ in 2024 is een andere vraag (P-11). P-11 noemt ook overgewicht en alcohol; die staan niet in deze indicator, zie KL-ZRG-020.
2. **vermijdbare-sterfte** (doel, telt mee). 123,09 per 100.000 in 2023 (ZRG-032). EU-27 P10 104,998, P25 124,515, P75 214,435, P90 264,356 (ZRG-033). NL-reeks 2011-2023 (ZRG-044). Tien meetjaren 2014-2023, helling -0,0167. Midden 123,09. COVID 2020-2021 hoger, geen breukvlag. D2. Richting lager-beter: OESO/Eurostat, beleid dat vroegtijdige sterfte voorkomt (ZRG-048); Eurostat volgt hiermee voortgang naar SDG 3 (ZRG-049). Overgewicht en alcohol uit P-11 lopen alleen indirect via deze uitkomst.
3. **maatschappelijke-kosten**.
4. **vaccinatiegraad** (context). Uitkomst van een eventuele plicht, zelf een middel naar sterfte (H11.24). Geen reeks: informed consent (KL-ZRG-018).

Verkenning a-prv-02 (leefstijl in het eerste kwintiel) is de reden dat de verdeling EHIS-kwintiel is, niet het landelijk CBS-gemiddelde.

## 7. Groepsindeling

Ongewijzigd ten opzichte van versie 1 (leeftijd, 2024, CBS 86127NED). Institutioneel en overig kwetsbaar zonder armoedecijfer (KL-ZRG-008). Extra indeling gezondheidstoestand niet ingevuld (KL-ZRG-011). Inkomensgroepen H11.18 ongewijzigd.

## 8. EU-27, nieuwe reeksen

Preventable sterfte 2023, unit RT, mortalit PRVT, sex T, icd10 TOTAL (ZRG-033):
CY 89,7, IT 98,44, MT 103,93, SE 105,71, LU 105,92, ES 110,36, NL 123,09, PT 125,94, IE 126,33, FR 127,21, EL 136,91, BE 136,93, DK 139,22, AT 149,8, FI 154,89, DE 157,05, SI 167,6, CZ 173,86, SK 204,85, PL 208,78, BG 220,09, HR 225,22, EE 241,28, RO 264,04, LT 264,83, HU 300,35, LV 309,01.
P10 104,998, P25 124,515, P75 214,435, P90 264,356. n=27.

EHIS dagelijkse sigarettenrokers, eerste kwintiel, 15+, 2019 (ZRG-036):
PT 11,2, FI 11,2, SE 11,5, RO 16,2, DK 16,9, LU 17,2, LT 17,4, IT 17,7, IE 17,9, SI 17,9, CZ 19,7, EE 20,6, FR 20,7, SK 21,6, MT 22,0, HR 22,1, BG 23,0, CY 23,1, AT 23,6, BE 23,8, LV 23,9, NL 24,4, ES 24,5, PL 24,9, DE 28,6, HU 29,5, EL 31,5.
P10 14,32, P25 17,55, P75 23,85, P90 26,38. n=27.

De Nederlandse cel 2023 sterfte: ZRG-032 (`"0":123.09`). De Nederlandse cel 2019 rokers QU1: ZRG-035 (`"0":24.4`).

## 9. Kennislacunes

KL-ZRG-001 tot KL-ZRG-012 blijven, met bijgewerkte tekst waar een reeks is ingevuld. Nieuw:

- KL-ZRG-013 mantelzorg (twee metingen, geen EU, zoeklacune 0-15/institutioneel/restgroep)
- KL-ZRG-014 huisarts
- KL-ZRG-015 tandzorgkosten
- KL-ZRG-016 medicijntekorten
- KL-ZRG-017 voordeelkant eigen risico
- KL-ZRG-018 vaccinatiegraad informed consent
- KL-ZRG-019 zoeklacune beleving 0-15, institutioneel, restgroep
- KL-ZRG-020 overgewicht en alcohol uit P-11, alleen indirect via vermijdbare sterfte
- KL-ZRG-021 treeknorm-polikliniek: geen personen, geen inkomen, geen EU-27, reeksbreuken
- KL-ZRG-022 treeknorm-ggz: geen personen, geen inkomen, geen EU-27, NZa stopt wachtplekkentelling

## 10. Verdeling gezocht, niet gevonden

Ggz-inkomen: NZa-informatiekaart oktober 2024 en RIVM-wachtplekken geven geen kwintiel. MIND evenmin.
Wlz-inkomen: ZN-kwartaalrapport Q4 2025 splitst naar zorgprofiel en wachtstatus, niet naar inkomen.
EHIS unmet mental HC_MENT naar opleiding is geopend (1,4 procent bij ED0-2 in NL 2019) maar is financiële onvervulde ggz, niet wachten, en zou met kosten-eigen-risico overlappen. Daarom niet als tweede ggz-doel gebruikt.
