# Kader Landbouw, stikstof en natuur (versie 1, herstelronde 2)

Peildatum: 2026-10-31. Status: concept. Bronnen gecontroleerd: 2026-10-31.
Methode: `docs/methodiek.md` v1.4, hoofdstuk 4, 5.4 en H11 punten 1 tot en met 39. Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (LAN-001 tot en met LAN-033).

Deze tekst is herstelronde 2, de laatste, na het afgekeurde toetsrapport `kader.toets.md`. De toetser keurt per subthema goed (H11.17). Tot die goedkeuring staat overal `status: concept`. Het kostensubdoel is door de hoofdagent op maatschappelijke kosten gezet (methodiek 4.4). Die tekst is hier niet gewijzigd.

Drie subdoelen hebben een schaal en een basislijn en kunnen meetellen: ammoniak per hectare (EU-27, D7), reëel factorinkomen per arbeidsjaareenheid (EU-27, D1) en nitraat in grondwater (Nederlandse reeks, 17 jaar). Het areaal onder de KDW heeft een wettelijk doel en een prognoseband, maar geen schaal. De andere subthema's blijven voorlopig.

## Volledigheid per subthema

| Subthema | Status | Wat meetelt | Wat ontbreekt |
|---|---|---|---|
| `stikstof-vergunningen` | concept | Ammoniak per hectare (D7) en reëel factorinkomen per arbeidsjaareenheid (D1): beide EU-27-schaal en basislijn. | Verdeling van stikstoflasten (terugvalregel), vergunninglasten (context), schaal van het KDW-percentage. |
| `toekomst-van-boeren` | concept, voorlopig | Armoede agrarische huishoudens: 0,7% in 2022, reeks van drie jaar. | Schaal en basislijn (te weinig meetjaren). |
| `natuurherstel` | concept, voorlopig | Kosten-subdoel leeg, zoals voorgeschreven. Verdeling leeg. | Nederlandse vogelindex, richtingbron. |
| `water-en-bodem` | concept | Nitraat in grondwater: Nederlandse schaal 2007-2023 en begrensde basislijn. | EU-schaal (vergelijkbaarheid beperkt), verdeling, bodem, ecologische waterkwaliteit. |

## Schaal en basislijn

P10, P25, P75 en P90 zijn percentielen van de ruwe waarden, met lineaire interpolatie: positie = (n - 1) x p, zoals Excel PERCENTILE.INC. Bij `lager-beter` hoort de score 100 bij P10. Dat omkeren doet het rekenmodel.

Standaardtrend (H11.11, H11.26, H11.27): helling is de kleinste kwadraten over de laatste 10 metingen, start op de laatste meting. Het midden gaat niet voorbij de laagste of hoogste gemeten waarde in dat venster (H11.23), ook zonder reeksbreuk. De band loopt van geen verandering tot de onbegrensde trend maal 1,5, en blijft binnen `bereik`.

Een meetwijziging telt als reeksbreuk (H11.16). Minder dan vijf meetjaren na de breuk, of minder dan tien metingen zonder breuk: geen standaardtrend en geen schaal (H11.22). Een prognose die beide horizonjaren dekt, heeft methode `prognose`. H11.28 (`prognose+trend`) is hier niet gebruikt: er is geen prognose die voor 2035 stopt.

Het kosten-subdoel heeft geen waarde en geen schaal (H11.1). `bereik` is daar null, omdat een netto last negatief kan zijn. Labels op subdoelen zijn informatief en sluiten neveneffecten niet uit (H11.6, v1.2).

## Stikstof en vergunningen

### Ammoniak per hectare

Eurostat meet ammoniak uit de landbouw in kilogram per hectare cultuurgrond (LAN-001, LAN-015). Nederland 2024: 53,6 kg/ha. Geen statusvlag op de Nederlandse reeks.

Richting lager is beter, soort consensus, niet wet (H11.25). De metadata zegt dat de NEC-richtlijn nationale reductieverplichtingen vastlegt voor ammoniak (LAN-002, bijgewerkt 10 maart 2026). Die verplichting gaat over de totale emissie, niet over kilogram per hectare. Een kleiner areaal cultuurgrond verhoogt deze indicator ook als de tonnen dalen.

Totale emissie, zelfde dataset, eenheid ton (LAN-016): 136.964 in 2005 en 96.274 in 2024. Verschil 40.690 ton, 29,7 procent van 136.964. Per hectare: 71,2 in 2005 en 53,6 in 2024, een daling van 24,7 procent. Die procenten staan niet als veld in de bron. Of Nederland de NEC-verplichting haalt, is hier niet vastgesteld (KL-LAN-002).

**EU-27, 2024, kg per hectare.** Gefilterde URL, eenheid KG_HA, jaar 2024: `https://ec.europa.eu/eurostat/api/dissemination/sdmx/2.1/data/sdg_02_60/A.KG_HA.?format=TSV&startPeriod=2024&endPeriod=2024` (LAN-015).

Gesorteerd, alleen lidstaten: LV 6,3, EE 8,7, BG 9,6, LT 10,1, FI 11,2, RO 11,7, SK 11,9, EL 14,2 (geschat), HU 14,3, PT 15,0, SE 15,5, HR 16,3, ES 17,4, CZ 17,6, FR 18,9, PL 21,2, DK 22,1, IT 24,1, DE 25,2, AT 25,8, IE 25,8, SI 32,2, LU 38,5, BE 40,8, NL 53,6, CY 56,9 (voorlopig), MT 115,5.

n = 27. P10 = 9,90. P25 = 13,05. P75 = 25,8. P90 = 45,92. CH, IS, NO, TR en het EU-aggregaat tellen niet mee.

Nederland ligt boven P90. `bereik` is 0 tot 200. 200 ligt boven Malta (115,5) en is geen wettelijk plafond. Een negatieve uitstoot per hectare komt niet voor, dus de ondergrens is 0.

**Basislijn, H11.23.** Reeks 2015-2024 (LAN-001): 62,0, 64,0, 65,4, 63,4, 60,2, 60,0, 59,1, 58,1, 55,9, 53,6. Helling -1,102424 kg/ha per jaar. Laagste waarde in dit venster: 53,6 (2024). Hoogste: 65,4 (2017). De trend daalt, dus het midden blijft 53,6 in 2030 en in 2035. De onbegrensde trend zou 46,99 (2030) en 41,47 (2035) zijn. Die waarden zijn niet het midden.

- 2030: midden 53,6, band 43,68 tot 53,6.
- 2035: midden 53,6, band 35,41 tot 53,6.

43,68 en 35,41 zijn helling maal 1,5 (H11.27) en liggen boven 0. 53,6 ligt boven P90, dus de getoonde score van het midden is 0. De onderkant van de band ligt onder P90.

### Reëel factorinkomen per arbeidsjaareenheid

Dit subdoel meet de andere kant van stikstof en vergunningen: het inkomen dat de landbouw genereert (D1), niet de leefomgeving (D7). Eurostat, dataset sdg_02_20, eenheid CLV20_EUR_AWU: kettingvolumes in euro per arbeidsjaareenheid, prijzen van 2020 (LAN-023). Nederland 2024: 58.145,58. Geen statusvlag.

De metadata (LAN-027, gecertificeerd 10 maart 2026) beschrijft het als het inkomen dat de landbouw genereert om geleend, gepacht of eigen kapitaal, arbeid en grond te belonen. Dezelfde tekst zegt dat het ook als arbeidsproductiviteit gelezen kan worden. Het label hier is het factorinkomen, omdat dat is wat de indicator meet (H11.20). Het is niet het besteedbaar inkomen van agrarische huishoudens en niet de verdeling van stikstoflasten.

Richting hoger is beter, soort consensus, niet wet (H11.25, KL-LAN-015). De metadata zegt dat het verbeteren van de inkomens van voedselproducenten een factor is voor SDG 2, en dat een redelijke levensstandaard voor boeren een van de vijf algemene GLB-doelen is. Die zinnen noemen niet euro per arbeidsjaareenheid in prijzen van 2020. Daarom geen wet en geen politiek doel. Subsidies zitten in het cijfer: de metadata zegt dat EU-subsidies en rechtstreekse betalingen een belangrijk deel van het agrarisch factorinkomen zijn geworden.

De metadata noemt in paragraaf 4.2 nog basisjaar 2015. Het databestand van 25 juni 2026 labelt prijzen van 2020. De cijfers volgen het bestand. De metadata zegt ook dat de gepresenteerde reeks in 2005 begint en dat de vergelijkbare reeks zonder methodologische breuk langer is dan 4 meetpunten. Zij noemt geen breukjaar. Op 2015-2024 staat geen statusvlag. Die tien jaren zijn de trendreeks.

2025 is 57.119,92 met vlag e (LAN-026). Dat is een schatting en telt niet mee voor huidig, schaal of trend.

**EU-27, 2024, euro per AWU, prijzen van 2020.** Gefilterde URL: `https://ec.europa.eu/eurostat/api/dissemination/sdmx/2.1/data/sdg_02_20/A.RFI_AWU_CLV.CLV20_EUR_AWU.?format=TSV&startPeriod=2024&endPeriod=2024` (LAN-025).

Gesorteerd, alleen lidstaten: RO 4150,06, SI 6677,12, LT 6691,77, HR 8350,01, PL 8645,26, MT 8978,99, LV 10773,15, HU 11218,53, BG 11698,42, EE 13096,90, PT 19645,46, CZ 19761,13, CY 20220,84, AT 21861,59, EL 22265,69, SK 25577,38, IE 27759,73, FI 29666,81, FR 32460,95, IT 33402,86, SE 34338,77, LU 34433,08, ES 37782,13, DE 44300,52, NL 58145,58, BE 64221,09, DK 69274,91.

n = 27. P10 = 7686,71. P25 = 10995,84. P75 = 33870,82. P90 = 49838,54. EA21, EU en EU27_2020 staan in het bestand en tellen niet mee. Geen statusvlag op deze lidstaten in 2024.

Nederland ligt boven P90. `bereik` is 0 tot 200.000. 200.000 ligt boven Denemarken (69.274,91) en is geen wettelijk plafond. De geopende waarden zijn positief. Een negatief factorinkomen is in de rekeningen niet uitgesloten; de band wordt dan op 0 afgekapt.

**Basislijn, H11.23.** Reeks 2015-2024 (LAN-024): 53981,28, 55243,23, 61373,56, 50687,91, 52116,89, 49651,63, 51540,64, 53747,10, 59223,02, 58145,58. Helling 165,441576 euro per AWU per jaar. Laagste waarde in dit venster: 49.651,63 (2020). Hoogste: 61.373,56 (2017). De trend stijgt en blijft binnen dat venster, dus het midden is de trend.

- 2030, zes jaar later: midden 59.138,23, band 58.145,58 tot 59.634,55.
- 2035, elf jaar later: midden 59.965,44, band 58.145,58 tot 60.875,37.

58.145,58 is geen verandering. 59.634,55 en 60.875,37 zijn helling maal 1,5 (H11.27). Beide liggen onder het maximum van het venster en onder 200.000.

### Areaal onder de KDW

Artikel 2.15a van de Omgevingswet, geldend vanaf 1 juli 2026, zet de omgevingswaarde op ten minste 40 procent in 2025, 50 procent in 2030 en 74 procent in 2035 (LAN-003). De wet noemt dit percentage van het areaal, dus de richting hoger is beter is wet (H11.25). `politiekDoel` is 50, het doel op de eerste horizon.

De Monitor 2026 (RIVM-rapport 2026-0018, LAN-014) schrijft uit: 21 procent in 2005, 30 procent in het jaar voor 2024, en 31 procent in 2024. Het rapport zegt dat 31 procent de berekening met gemiddelde weersomstandigheden is, en dat de cijfers vanaf 2005 opnieuw zijn berekend. De volledige reeks staat in figuren, niet in een tabel in de tekst. Drie uitgeschreven jaren zijn te weinig voor een schaal (H11.26). Zonder schaal telt het subdoel niet mee.

CLO (LAN-005), archiefversie van 14 oktober 2026, noemt een voorlopig cijfer van 29 procent voor 2024 en verwijst naar de Monitor 2025. 29 en 31 zijn niet dezelfde meting. Huidig volgt de Monitor 2026.

Prognose in hetzelfde rapport, beleid dat op 1 mei 2024 concreet was: tussen 32 en 34 procent in 2030 en tussen 33 en 39 procent in 2035. Het rapport zegt ook dat deze editie geen nieuwe verwachtingen bevat. Er is geen puntwaarde, dus `waarde` is leeg en de band is de gepubliceerde band. Methode `prognose`. H11.28 geldt niet, want de band dekt 2035. `bereik` is 0 tot 100.

Een verdelingsindicator voor de lasten van stikstofmaatregelen is niet gevonden. De terugvalregel (methodiek 4.1) geldt. Per geopende kandidaatbron:

- CBS (LAN-011): de positie van agrarische huishoudens in de inkomensverdeling van 2022, en een armoedereeks van drie jaren. Dat is niet de lastenverdeling van stikstofmaatregelen, en drie jaren zijn te weinig voor een schaal (H11.22).
- Eurostat (LAN-023): sdg_02_20 heeft de dimensies frequentie, indicator, eenheid, land en tijd. Geen kwintiel. Het factorinkomen per arbeidsjaareenheid telt mee als uitkomst (D1), niet als verdeling.
- OESO (LAN-032, PSE-handboek maart 2016): de steunindicatoren meten bruto overdrachten, niet het effect op boereninkomens.
- PBL (LAN-031, 24 april 2020): nationale kosten geven geen informatie over wie de kosten draagt.
- CPB (LAN-033, 20 februari 2026): de analyse van het coalitieakkoord noemt de doorsnee koopkracht en de totale stikstofuitstoot, niet een reeks voor het eerste kwintiel.

KL-LAN-003 blijft de lacune. De site hoort bij dit subthema te vermelden dat de verdeling naar inkomen niet is gemeten. De bescherming van de laagste inkomensgroep loopt via de inkomenseffecten en de harde regel (H11.13). Uitkomstdoel van het lege verdelingssubdoel is alleen D1 (H11.20), niet D4.

Vergunningverlening blijft context (H11.14, H11.24, KL-LAN-005). In de geopende bronnen staat geen reeks van tien jaren met verleende stikstofvergunningen. De richting van meer of minder plicht is omstreden.

## Toekomst van boeren

In 2022 was 0,7 procent van de agrarische huishoudens arm, tegen 4,0 procent van alle huishoudens (LAN-011). Het ging om 400 van de 56 duizend agrarische huishoudens. 56 duizend is afgerond. De tabel in het bericht, kolommen 2022, 2021 en 2020, geeft voor agrarische huishoudens 0,7, 0,7 en 0,8 procent. Dat zijn drie meetjaren. Het bericht zegt dat de cijfers met de nieuwe armoedemethode van CBS, Nibud en SCP zijn berekend. Dat is een meetwijziging tegenover oudere armoedecijfers (H11.16). Drie jaren zijn te weinig voor een schaal of een standaardtrend (H11.22, H11.26).

6 procent viel in de 20 procent laagste besteedbare inkomens, meer dan de helft (56 procent) in de hoogste 20 procent. De tabel noemt 55,7 procent in de vijfde 20%-groep. Gemiddeld 3,1 gezinsleden. Dat product is niet als persoonsaantal gebruikt.

De richting lager is beter is niet als wet vastgelegd: een wet die dit percentage noemt, is niet geopend (H11.25). Uitkomstdoel alleen D1. 0,7 procent onder de armoedegrens is ruim onder de helft, dus deze huishoudens zijn op H11.13 niet kwetsbaar. Ze staan in de extra indeling (H11.34), niet in de hoofdindeling op personen.

Het aantal landbouwbedrijven is context (H11.24). Regeldruk bij gelijk doel evenmin (KL-LAN-008).

## Natuurherstel

De index van algemene vogels in Eurostat (sdg_15_60) geldt alleen voor het EU-totaal, niet per lidstaat (LAN-012). Zonder Nederlandse waarde geen schaal en geen richting (KL-LAN-009). Het label D7 zegt wat de index zou meten. Zolang hij leeg is, meet hij D7 niet, en het label sluit neveneffecten niet uit (H11.6).

Een verdelingssubdoel staat leeg (KL-LAN-013). Een herstelplicht is context (H11.24).

## Water en bodem

Nitraat in grondwater, mg NO3 per liter (sdg_06_40). Nederland 2023: 8,34 (LAN-013, filter geo=NL, unit=MG_L, time=2023).

De metadata (LAN-018, 1 juni 2026) zegt dat de vergelijkbaarheid tussen lidstaten beperkt is, door verschillende meetnetten. Daarom geen EU-schaal. De landwaarden van 2023 zijn wel geopend (LAN-022, filter unit=MG_L en time=2023): LV 1,82, SE 2,4, FI 4,88, LT 5,74, EE 7, NL 8,34, PL 8,59, IE 12,69, SI 15,48, RO 15,51, PT 15,7, SK 16,09, FR 17,49, IT 18,8, CY 19,31, CZ 19,6, AT 20,91, DE 22,19, DK 23,89, BG 29,18, BE 29,96, ES 31,74. Zonder waarde: EL, HR, HU, LU, MT. CH, RS en het aggregaat EU_V staan in het bestand en tellen niet als lidstaat. Deze lijst is geen schaal.

Nederlandse reeks 2007-2023 (LAN-017), 17 meetjaren: 7,77, 7,68, 7,75, 8,0, 8,48, 9,24, 10,27, 11,44, 12,47, 13,03, 12,9, 12,11, 10,89, 9,55, 8,34, 8,34, 8,34. De metadata zegt dat de reeks na GAM-bewerking compleet is, met inter- en extrapolatie, en dat Nederland 15 grondwaterlichamen bijdraagt. 2021, 2022 en 2023 zijn alle drie 8,34. Er staat geen statusvlag op de JSON. De 17 jaren gelden als één gepubliceerde definitie. Het schaallabel noemt 17 jaar, niet 25 (H11.16). Basis `nl-25jaar`.

P10 = 7,762. P25 = 8,34. P75 = 11,44. P90 = 12,642. n = 17.

Richting lager is beter, soort consensus. De metadata noemt een maximum van 50 mg/l voor grondwater dat voor drinkwater wordt gebruikt. Het Drinkwaterbesluit noemt nitraat 50 mg/l als parameter van drinkwater (LAN-019), niet deze reeks van grondwaterlichamen. Daarom geen wet (H11.25) en geen politiek doel op het gemiddelde.

**Basislijn.** Laatste 10 metingen, 2014-2023. Helling -0,554727 mg/l per jaar. Laagste waarde in dit venster: 8,34. Hoogste: 13,03 (2016). Het midden blijft 8,34 in 2030 en in 2035.

- 2030, zeven jaar later: onbegrensde trend 4,46. Band tot helling x 1,5: 2,52. Midden 8,34, band 2,52 tot 8,34.
- 2035, twaalf jaar later: onbegrensde trend 1,68. Helling x 1,5 komt op -1,65. Dat ligt onder 0 en wordt 0 (`bereik` 0 tot 100). Midden 8,34, band 0 tot 8,34.

`bereik.max` 100 ligt boven de parameter van 50 en boven Spanje 2023 (31,74). Het is geen gemeten fysisch plafond.

Een verdelingssubdoel staat leeg (KL-LAN-013). Gebruiksregels voor mest en water zijn context (H11.24). Bodem en ecologische toestand van oppervlaktewater zijn niet uitgewerkt.

## Groepen en inkomen

Dimensie: stedelijkheid op 1 januari 2026 (70072ned, LAN-020, LAN-021). Bevolking in dezelfde rij: 18.130.208. De vijf klassen zijn afgerond op tientallen. Hun som is 18.130.210. Het verschil van 2 personen is de afronding die de tabel zelf noemt, geen zesde groep.

| Klasse | Personen | Aandeel |
|---|---|---|
| Zeer sterk stedelijk | 4.714.670 | 26,0% |
| Sterk stedelijk | 4.470.290 | 24,7% |
| Matig stedelijk | 3.026.300 | 16,7% |
| Weinig stedelijk | 2.976.850 | 16,4% |
| Niet stedelijk | 2.942.100 | 16,2% |

Geen klasse is groter dan 80 procent (H11.29). De oude tweedeling particulier/institutioneel (98 procent in één groep) is vervangen. Institutionele bewoners zitten in deze klassen, want de klassen horen bij de totale bevolking.

Het aandeel onder de CBS-armoedegrens is per klasse niet geopend. De klassen staan daarom als kwetsbaar, met KL-LAN-014 (H11.29, H9.12). Dat is geen vaststelling dat meer dan de helft arm is.

Boeren staan in `extraIndeling` (H11.34), niet in de vijf klassen. De hoofdindeling blijft de breedte: iedere inwoner eenmaal. De extra indeling telt mee voor de harde regel over kwetsbare groepen, niet voor de breedte.

De groep is `agrarische-huishoudens`, naam "Boeren (agrarische huishoudens)". CBS (LAN-028): een particulier huishouden waarvan een of meer leden als eigenaar, maat of vennoot bij een agrarisch bedrijf betrokken zijn, zoals in de landbouwtelling. In 2022 waren dat 56 duizend huishoudens, waarvan 400 arm (LAN-011). 56 duizend is afgerond. Gemiddeld 3,1 gezinsleden. Dat product is niet als persoonsaantal gebruikt. 0,7 procent arm is onder de helft, dus `kwetsbaar` is false (H11.13). De eenheid is huishoudens.

Bedrijfshoofden zijn wel personen: 43.345 in 2025, geslacht totaal, Nederland (LAN-029, LAN-030). Dat is een andere populatie dan de huishoudens van 2022, en een armoedecijfer voor deze personen is niet geopend. Zij zijn daarom geen tweede groep. Twee groepen zouden deels dezelfde mensen twee keer onder de harde regel brengen.

Er is geen kruistabel die boeren uit de stedelijkheidsklassen haalt. De klassen bevatten hen nog steeds. KL-LAN-004 houdt die resterende lacune.

Inkomen, naast stedelijkheid (H11.18), verslagjaar 2024, besteedbaar huishoudinkomen (LAN-008, LAN-009, LAN-010). Elke 10%-groep telt 826,2 duizend huishoudens. Laag (1e en 2e): 1.652.400. Midden (3e tot en met 8e): 4.957.200. Hoog (9e en 10e): 1.652.400. Totaal in de tabel: 8.262.200. De harde regel voor de laagste inkomensgroep geldt voor laag.

Noemer voor het kosten-subdoel: 8.474.674 particuliere huishoudens op 1 januari 2026 (LAN-006).

## Kennislacunes

De lijst staat in `kader.json` (KL-LAN-001 tot en met KL-LAN-015). Voor stikstof en vergunningen tellen twee subdoelen mee: ammoniak per hectare (D7) en factorinkomen per arbeidsjaareenheid (D1). De verdeling van stikstoflasten ontbreekt, met de terugvalregel en KL-LAN-003. De KDW-jaartabel ontbreekt. Boeren staan als agrarische huishoudens in de extra indeling. Een persoonsindeling die iedereen precies één keer telt, met boeren apart, ontbreekt nog (KL-LAN-004).
