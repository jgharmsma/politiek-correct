# Kader Landbouw, stikstof en natuur (versie 1, herstelronde 1)

Peildatum: 2026-10-31. Status: concept. Bronnen gecontroleerd: 2026-10-31.
Methode: `docs/methodiek.md` v1.2, hoofdstuk 4, 5.4 en H11 punten 1 tot en met 31. Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (LAN-001 tot en met LAN-022).

Deze tekst is herstelronde 1 na het afgekeurde toetsrapport `kader.toets.md`. De toetser keurt per subthema goed (H11.17). Tot die goedkeuring staat overal `status: concept`.

Twee subdoelen hebben een schaal en een basislijn en kunnen meetellen: ammoniak per hectare (EU-27) en nitraat in grondwater (Nederlandse reeks, 17 jaar). Het areaal onder de KDW heeft een wettelijk doel en een prognoseband, maar geen schaal. De andere subthema's blijven voorlopig.

## Volledigheid per subthema

| Subthema | Status | Wat meetelt | Wat ontbreekt |
|---|---|---|---|
| `stikstof-vergunningen` | concept | Ammoniak per hectare: EU-27-schaal en begrensde basislijn. | Verdeling van stikstoflasten, vergunninglasten, schaal van het KDW-percentage. Eén subdoel dat meetelt, en dat is D7. |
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

### Areaal onder de KDW

Artikel 2.15a van de Omgevingswet, geldend vanaf 1 juli 2026, zet de omgevingswaarde op ten minste 40 procent in 2025, 50 procent in 2030 en 74 procent in 2035 (LAN-003). De wet noemt dit percentage van het areaal, dus de richting hoger is beter is wet (H11.25). `politiekDoel` is 50, het doel op de eerste horizon.

De Monitor 2026 (RIVM-rapport 2026-0018, LAN-014) schrijft uit: 21 procent in 2005, 30 procent in het jaar voor 2024, en 31 procent in 2024. Het rapport zegt dat 31 procent de berekening met gemiddelde weersomstandigheden is, en dat de cijfers vanaf 2005 opnieuw zijn berekend. De volledige reeks staat in figuren, niet in een tabel in de tekst. Drie uitgeschreven jaren zijn te weinig voor een schaal (H11.26). Zonder schaal telt het subdoel niet mee.

CLO (LAN-005), archiefversie van 14 oktober 2026, noemt een voorlopig cijfer van 29 procent voor 2024 en verwijst naar de Monitor 2025. 29 en 31 zijn niet dezelfde meting. Huidig volgt de Monitor 2026.

Prognose in hetzelfde rapport, beleid dat op 1 mei 2024 concreet was: tussen 32 en 34 procent in 2030 en tussen 33 en 39 procent in 2035. Het rapport zegt ook dat deze editie geen nieuwe verwachtingen bevat. Er is geen puntwaarde, dus `waarde` is leeg en de band is de gepubliceerde band. Methode `prognose`. H11.28 geldt niet, want de band dekt 2035. `bereik` is 0 tot 100.

Een verdelingsindicator voor de lasten van stikstofmaatregelen is niet gevonden (KL-LAN-003). Uitkomstdoel van dat lege subdoel is alleen D1 (H11.20), niet D4. Vergunningplicht blijft context (H11.14, H11.24).

## Toekomst van boeren

In 2022 was 0,7 procent van de agrarische huishoudens arm, tegen 4,0 procent van alle huishoudens (LAN-011). Het ging om 400 van de 56 duizend agrarische huishoudens. 56 duizend is afgerond. De tabel in het bericht, kolommen 2022, 2021 en 2020, geeft voor agrarische huishoudens 0,7, 0,7 en 0,8 procent. Dat zijn drie meetjaren. Het bericht zegt dat de cijfers met de nieuwe armoedemethode van CBS, Nibud en SCP zijn berekend. Dat is een meetwijziging tegenover oudere armoedecijfers (H11.16). Drie jaren zijn te weinig voor een schaal of een standaardtrend (H11.22, H11.26).

6 procent viel in de 20 procent laagste besteedbare inkomens, meer dan de helft (56 procent) in de hoogste 20 procent. De tabel noemt 55,7 procent in de vijfde 20%-groep. Gemiddeld 3,1 gezinsleden. Dat product is niet als persoonsaantal gebruikt.

De richting lager is beter is niet als wet vastgelegd: een wet die dit percentage noemt, is niet geopend (H11.25). Uitkomstdoel alleen D1. 0,7 procent onder de armoedegrens is ruim onder de helft, dus deze huishoudens zouden op H11.13 niet kwetsbaar zijn. Ze zijn geen groep in de indeling (KL-LAN-004).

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

Het aandeel onder de CBS-armoedegrens is per klasse niet geopend. De klassen staan daarom als kwetsbaar, met KL-LAN-014 (H11.29, H9.12). Dat is geen vaststelling dat meer dan de helft arm is. Agrarische huishoudens zijn voor 0,7 procent arm, maar dat is een andere groep en ze zijn hier niet afgezonderd (KL-LAN-004). H11.29 noemt boeren als voorbeeld van een zichtbare groep. Die persoonsindeling is niet gemaakt, omdat 56 duizend is afgerond en er geen kruistabel is die iedereen precies één keer telt.

Inkomen, naast stedelijkheid (H11.18), verslagjaar 2024, besteedbaar huishoudinkomen (LAN-008, LAN-009, LAN-010). Elke 10%-groep telt 826,2 duizend huishoudens. Laag (1e en 2e): 1.652.400. Midden (3e tot en met 8e): 4.957.200. Hoog (9e en 10e): 1.652.400. Totaal in de tabel: 8.262.200. De harde regel voor de laagste inkomensgroep geldt voor laag.

Noemer voor het kosten-subdoel: 8.474.674 particuliere huishoudens op 1 januari 2026 (LAN-006).

## Kennislacunes

De lijst staat in `kader.json` (KL-LAN-001 tot en met KL-LAN-014). Het zwaarste open punt voor stikstof en vergunningen: er is nog geen tweede subdoel dat meetelt naast ammoniak per hectare. De KDW-jaartabel en een verdeling van stikstoflasten ontbreken. Boeren zijn geen eigen bevolkingsgroep.
