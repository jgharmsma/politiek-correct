# Kader Landbouw, stikstof en natuur (versie 1)

Peildatum: 2026-10-31. Status: concept. Bronnen gecontroleerd: 2026-10-31.
Methode: `docs/methodiek.md` v1.1, hoofdstuk 4 en 5.4, met H11 punten 11 tot en met 19 (v1.2-concept). Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (LAN-001 tot en met LAN-013).

De vier startsubthema's uit methodiek H3 blijven apart. Water, natuurherstel en het inkomen van boeren meten niet hetzelfde als ammoniak of het areaal onder de kritische depositiewaarde (KDW). Samenvoegen zou die verschillen verbergen.

## Volledigheid per subthema

| Subthema | Status | Wat is ingevuld | Wat ontbreekt |
|---|---|---|---|
| `stikstof-vergunningen` | concept | Ammoniak per hectare is uitgewerkt: EU-27-schaal (P10, P25, P75, P90), richting, basislijn 2030 en 2035. Areaal onder de KDW heeft een meting (2024), een wettelijk doel en een basislijnmidden, geen schaal. | Verdeling van stikstoflasten, vergunninglasten, EU-schaal en band van het KDW-percentage. |
| `toekomst-van-boeren` | concept, voorlopig | Armoede van agrarische huishoudens: 0,7% in 2022. Kosten-subdoel leeg, zoals voorgeschreven. Aantal bedrijven en regeldruk zijn context zonder waarde. | Schaal, basislijn, persoonsindeling boer/niet-boer. |
| `natuurherstel` | concept, voorlopig | Vastgesteld dat de Eurostat-vogelindex alleen een EU-totaal is. Kosten-subdoel leeg. Herstelplicht is context zonder waarde. | Nederlandse waarde, schaal, richtingbron. |
| `water-en-bodem` | concept, voorlopig | Dataset nitraat in grondwater is geopend en niet als schaal gebruikt, omdat niet alle lidstaten erin zitten. | Richtingbron, percentielen, bodem en ecologische waterkwaliteit. |

Alleen `ammoniak-per-hectare` heeft een volledige schaal en basislijn. De andere subdoelen blijven concept omdat de definitie voorlopig is of de schaal ontbreekt (H11.17). Zonder schaal telt een subdoel niet mee in het rekenmodel.

## Schaal en basislijn

P10, P25, P75 en P90 zijn percentielen van de ruwe landwaarden, met lineaire interpolatie: positie = (n - 1) x p, zoals Excel PERCENTILE.INC. Bij `lager-beter` hoort de score 100 bij P10. Dat omkeren doet het rekenmodel.

Zonder breuk in de laatste tien meetjaren: helling is de kleinste kwadraten over die jaren, start op de laatste meting. De band loopt van geen verandering tot helling x 1,5 (methodiek 4.3 en H11.11).

Een meetwijziging telt als reeksbreuk (H11.16). Minder dan vijf meetjaren na de breuk: het midden is geen verandering. De band tot de trend sinds de breuk blijft leeg als die trend niet in de geopende tekst staat.

Het kosten-subdoel heeft geen waarde en geen schaal (H11.1). `basislijn.methode` is `standaardtrend` omdat het formaat alleen `prognose` en `standaardtrend` kent.

## Stikstof en vergunningen

### Ammoniak per hectare

Eurostat meet ammoniak uit de landbouw in kilogram per hectare gebruikte cultuurgrond (LAN-001). Nederland 2024: 53,6 kg/ha. De dataset is bijgewerkt op 27 oktober 2026. Op de Nederlandse waarneming staat geen statusvlag.

Richting lager is beter: de NEC-richtlijn legt nationale reductieverplichtingen vast voor ammoniak (LAN-002). Die verplichting is een percentage van de totale emissie, niet een waarde in kg per hectare. Het politieke doel op deze indicator blijft daarom leeg (KL-LAN-002). De bijlage met het Nederlandse percentage is niet geopend.

Totale emissie, ter vergelijking, uit dezelfde dataset: 136.964 ton in 2005 en 96.274 ton in 2024. Dat is een daling van 40.690 ton, 29,7% van de waarde van 2005. Die procenten staan niet als veld in de bron. Ze volgen uit de twee tonnen. Of dat de NEC-verplichting haalt, is hier niet vastgesteld.

**EU-27, 2024, kg per hectare.** Gesorteerd: LV 6,3, EE 8,7, BG 9,6, LT 10,1, FI 11,2, RO 11,7, SK 11,9, EL 14,2 (geschat), HU 14,3, PT 15, SE 15,5, HR 16,3, ES 17,4, CZ 17,6, FR 18,9, PL 21,2, DK 22,1, IT 24,1, DE 25,2, AT 25,8, IE 25,8, SI 32,2, LU 38,5, BE 40,8, NL 53,6, CY 56,9 (voorlopig), MT 115,5.

n = 27. Positie P10 = 2,6, dus 9,6 + 0,6 x (10,1 - 9,6) = 9,90. P25 = 6,5: 11,9 + 0,5 x (14,2 - 11,9) = 13,05. P75 = 19,5: 25,8. P90 = 23,4: 40,8 + 0,4 x (53,6 - 40,8) = 45,92.

Malta (115,5) en Cyprus (voorlopig) trekken de bovenkant op. Nederland ligt boven P90 en ook boven P75 (25,8). De indicator deelt door de cultuurgrond. Een kleiner areaal verhoogt de waarde ook als de tonnen dalen. Dat is een eigenschap van de definitie, geen meetfout.

**Basislijn, geen breuk.** Reeks 2015-2024: 62, 64, 65,4, 63,4, 60,2, 60, 59,1, 58,1, 55,9, 53,6. Helling -1,102424 kg/ha per jaar. Start 53,6 in 2024.

- 2030, zes jaar later: 53,6 - 6,6145 = 46,99. Onderkant van de band (helling x 1,5): 43,68. Bovenkant: 53,6 (geen verandering).
- 2035, elf jaar later: 41,47. Onderkant: 35,41. Bovenkant: 53,6.

46,99 ligt nog boven P90 (45,92). 41,47 ligt eronder. De getoonde score van de huidige waarde is 0. H11.15 houdt de pakketkeuze onbegrensd.

Dit getal is niet het percentage natuur onder de KDW. Depositie telt ook stikstofoxiden en bronnen uit het buitenland.

### Areaal onder de KDW

Artikel 2.15a van de Omgevingswet, geldend vanaf 1 juli 2026, zet de omgevingswaarde op ten minste 40% in 2025, 50% in 2030 en 74% in 2035 (LAN-003). Richting: hoger is beter. `politiekDoel` is 50, het doel op de eerste horizon. 74% staat in de toelichting bij het subdoel.

RIVM, 2 oktober 2026: in 2024 was de neerslag op 31% van het stikstofgevoelige oppervlak lager dan de KDW (LAN-004). Dezelfde tekst zegt dat de Monitor 2026 de cijfers vanaf 2005 opnieuw heeft berekend. Dat is een meetwijziging (H11.16). Van de nieuwe reeks staat in het nieuwsbericht alleen 2024. Minder dan vijf meetjaren: het midden van de basislijn is geen verandering, 31 in 2030 en in 2035. De band tot de trend sinds de herberekening is leeg (KL-LAN-001).

CLO, versie van 14 oktober 2026, noemt een voorlopig cijfer van 29% voor 2024, en circa 30% in 2023 tegen 21% in 2005 (LAN-005). 29 en 31 zijn niet dezelfde meting. Huidig volgt de latere monitor (31). De CLO-reeks is niet aan de herberekening geplakt.

Geen EU-27-reeks van dit percentage. Zonder schaal telt het subdoel niet mee.

Een verdelingsindicator voor wie de lasten van stikstofmaatregelen draagt, is niet gevonden (KL-LAN-003). Een meting van vergunningplicht of administratieve lasten bij een gelijk depositiedoel evenmin (KL-LAN-005). Beide staan als leeg subdoel, de vergunningplicht als context (H11.14).

## Toekomst van boeren

In 2022 was 0,7% van de agrarische huishoudens arm, tegen 4,0% van alle huishoudens (LAN-011). Het ging om 400 van de 56 duizend agrarische huishoudens. 56 duizend is afgerond. 6% viel in de 20% laagste besteedbare inkomens, meer dan de helft (56%) in de hoogste 20%. Gemiddeld 3,1 gezinsleden. Het bericht zegt dat het armoedepercentage de laatste jaren niet veel is veranderd, zonder een reeks waarden.

Geen EU-27-vergelijking en geen meetreeks, dus geen schaal en geen basislijn (KL-LAN-006). De richting lager is beter is de richting van de armoedestatistiek. Een aparte wettelijke norm voor deze groep is niet geopend. Zonder schaal telt het subdoel niet mee.

De 20%-groepen in het bericht zijn niet het kwintielschema van H11.18, en de armoedegrens is niet het eerste kwintiel. 0,7% onder de armoedegrens is ruim onder de helft, dus deze huishoudens zouden op H11.13 niet kwetsbaar zijn. Ze zijn geen aparte bevolkingsgroep: een persoonsaantal uit 56 duizend maal 3,1 is niet gemaakt, omdat 56 duizend is afgerond (KL-LAN-004).

Het aantal landbouwbedrijven is context. Of meer of minder bedrijven beter is, is omstreden (methodiek 4.2). De waarde is niet ingevuld (KL-LAN-007). Regeldruk bij gelijk doel evenmin (KL-LAN-008).

## Natuurherstel en water

De index van algemene vogels in Eurostat (sdg_15_60) geldt alleen voor het EU-totaal, niet per lidstaat (LAN-012). Malta zit niet in de onderliggende telling. Zonder Nederlandse waarde geen schaal en geen basislijn (KL-LAN-009). Een herstelplicht voor eigenaren is context zonder meting (KL-LAN-010).

Nitraat in grondwater (sdg_06_40) is geopend (LAN-013). In de geo-dimensie ontbreken Griekenland, Hongarije, Luxemburg en Malta. Kroatië heeft geen waarden. De nitraatrichtlijn is niet geopend, dus de richting is niet vastgelegd en er zijn geen percentielen berekend (KL-LAN-011). Bodem en ecologische toestand van oppervlaktewater zijn niet uitgewerkt. Gebruiksregels voor mest en water zijn context zonder waarde (KL-LAN-012).

## Groepen en inkomen

Dimensie: huishoudenssituatie op 1 januari 2026. Bevolking 18.130.208 (LAN-007). Institutionele huishoudens: 335 in kolom PersonenInInstitutioneleHuishoudens_64. Dezelfde tabel telt 8.475 duizend particuliere huishoudens (kolom TotaalHuishoudens_60 = 8475), terwijl tabel 71486ned er 8.474.674 telt (LAN-006). Kolom 64 is daarom als duizendtallen gelezen: 335.000 personen. Particulier: 18.130.208 - 335.000 = 17.795.208. De som is de bevolking.

Die twee groepen scheiden boeren niet van andere inwoners. Agrarische huishoudens zitten in de particuliere groep. Het armoede-aandeel van de twee groepen is niet gemeten. `kwetsbaar` = false is daar een keuze, geen uitkomst van H11.13 (KL-LAN-004).

Inkomen, naast de huishoudenssituatie (H11.18), verslagjaar 2024, besteedbaar huishoudinkomen (LAN-008, LAN-009, LAN-010). Elke 10%-groep telt 826,2 duizend huishoudens. Laag (1e en 2e): 1.652.400. Midden (3e tot en met 8e): 4.957.200. Hoog (9e en 10e): 1.652.400. Totaal in de tabel: 8.262.200. Dat is niet de bevolking en niet de 8.474.674 huishoudens van 1 januari 2026. De harde regel voor de laagste inkomensgroep geldt voor laag.

Noemer voor het kosten-subdoel: 8.474.674 particuliere huishoudens op 1 januari 2026.

## Kennislacunes

De lijst staat in `kader.json` (KL-LAN-001 tot en met KL-LAN-012). De zwaarste voor een volgende ronde: de herrekende KDW-reeks met prognose, een verdeling van stikstoflasten naar inkomen, en een persoonsindeling die boeren afscheidt zonder afronding.
