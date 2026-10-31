# Toetsrapport kader Economie, werk en belastingen, Ronde 2

Ronde 2 (na herstelronde 1 van maximaal 2). Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/economie/kader.json`, `kader.md`, `bronnen.json`.
Toetskader: `docs/methodiek.md` v1.3 met hoofdstuk 11 (punten 1-31), `docs/bronarchitectuur.md`, `onderzoek/README.md`, de lessen in `.claude/agents/pc-onderzoeker.md`.
Uitkomst bronscript (aangeleverd): 70 verwijzingen, alle citaten letterlijk gevonden, geen dubbelzinnige getallen, geen URL-fouten.

## Oordeel: **afgekeurd** (top-level)

| Subthema | Status | Reden |
|---|---|---|
| `arbeidsmarkt-flexwerk` | **afgekeurd** | Blokkerend punt 1 (H11.30: totaal en deelgroep tellen allebei mee) |
| `belastingstelsel-lastendruk` | **goedgekeurd** | Blokkerende punten 2, 3 en 4 uit ronde 1 zijn opgelost, geen nieuwe blokkerende punten in dit subthema |
| `ondernemerschap-regeldruk` | concept | Voorlopige definities, geen schaal en basislijn (H11.17, H11.22) |
| `pensioenen` | concept | Voorlopige definities, geen waarde (H11.17) |
| `concurrentiepositie` | concept | Voorlopige definities, geen schaal en richting (H11.17) |
| Top-level | **afgekeurd** | Blokkerend punt 1 (arbeidsmarkt) en blokkerend punt 2 (groepsindeling, geldt voor het hele kader) |

Goedkeuring van `belastingstelsel-lastendruk` staat los van punt 2: dat subthema verwijst nergens naar de groep `rest-15-74`. Herstel van punt 2 verandert niets aan de inhoud van dat subthema.

## Status van de blokkerende punten uit ronde 1

| # ronde 1 | Punt | Nu |
|---|---|---|
| 1 | Midden werkgelegenheid en tijdelijk niet begrensd (H11.23) | **Opgelost.** Werkgelegenheid midden 83,5 in 2030 en 2035, band 83,4 tot 88,21 en 93,02. Tijdelijk midden 22,3, band 18,97 tot 22,3 en 15,65 tot 22,3. Nagerekend: 83,4 + 1,5 x (86,61 - 83,4) = 88,215 en 83,4 + 1,5 x (89,81 - 83,4) = 93,015. `bereik` is overal ingevuld. |
| 2 | D4 op armoederisico werkenden (H11.20) | **Opgelost.** `uitkomstdoelen` is nu alleen D1. D4 is ook van de totale werkgelegenheidsgraad gehaald. |
| 3 | Geen toegangssubdoel of lacune (H11.21) | **Opgelost** via optie (a): `niet-werkenden-armoederisico` (Eurostat ilc_li04, NEMP, 18+, 60% van de mediaan). Zie verbeterpunt 1 over de reikwijdte. |
| 4 | Midden 2035 armoederisico werkenden onder het minimum (H11.23) | **Opgelost.** Midden 2030 4,73 (boven het minimum 4,7), midden 2035 4,7. |

## Blokkerende punten

1. **`kader.json`, `arbeidsmarkt-flexwerk` > `werkgelegenheid-20-64` en `werkgelegenheid-laagopgeleid`: beide meetellend, dubbele populatie (H11.30).**
   - H11.30: binnen een subthema meet hooguit één meetellend subdoel hetzelfde kenmerk van dezelfde groep. Bevat het ene subdoel het andere (totaal en deelgroep), dan wordt één van beide `context`. Hier is de werkgelegenheidsgraad van ISCED 0-2 (20-64 jaar) een deelgroep van de totale graad (20-64 jaar). Beide hebben `rol` doel respectievelijk verdeling en beide tellen mee. `kader.md` §3 en KL-ECO-016 kiezen er bewust voor beide te laten meetellen, met een beroep op methodiek 4.1. Dat beroep houdt geen stand: 4.1 vraagt een verdelingsindicator, H11.30 beperkt hoe die zich verhoudt tot het totaal, en H11.30 is later en specifieker. Het gevolg is concreet: een maatregel die werk voor laagopgeleiden verhoogt telt twee keer op de werkgelegenheid, en het subthema neigt zoals het kader zelf zegt naar werkgelegenheid.
   - Herstel: zet één van beide op `context`. Als `werkgelegenheid-20-64` context wordt, blijft `werkgelegenheid-laagopgeleid` de verdelingsindicator en blijft het subthema op twee scorende subdoelen (laagopgeleid en kosten) staan, binnen 2 tot 5. Als `werkgelegenheid-laagopgeleid` context wordt, ontbreekt de verdelingsindicator van 4.1 en moet er een andere komen of een kennislacune. Maak daarbij het uitkomstdoel van de context-indicator leeg (zoals bij `aandeel-tijdelijk`), zodat de neveneffecten blijven meetellen (H11.6). Verwijder de zin over "beide blijven meetellen" uit `kader.md` §3 en pas KL-ECO-016 aan. De richtingsbron (ECO-003) en de markering 82,5 kunnen blijven staan.

2. **`kader.json`, `groepsindeling` > `groepen` > `rest-15-74`, veld `kwetsbaar` (false): groep zonder armoededata is niet als kwetsbaar behandeld (H11.29, H9.12).**
   - H11.29: ontbreken de CBS-armoededata voor een groep, dan geldt de groep als kwetsbaar (voorzichtigheid) en komt er een kennislacune. Voor `rest-15-74` (205.443 personen, onder meer mensen in instellingen) is geen armoedecijfer geopend, en toch staat `kwetsbaar` op false, met als reden dat het een rekenverschil is. De regel kent die uitzondering niet. KL-ECO-005 bestaat al; er ontbreekt alleen de juiste waarde.
   - Praktisch effect is klein, want de groep krijgt in de scoring geen groepseffect (`?` telt als 0). Het is wel een letterlijke schending in het gedeelde frame.
   - Herstel: `kwetsbaar` op true, onderbouwing aanpassen ("geen data, behandeld als kwetsbaar volgens H11.29 en H9.12, kennislacune KL-ECO-005"). Alternatief: de restpost uit de indeling halen en het verschil als kennislacune laten staan, zolang elke inwoner op papier toch in een groep valt (zie verbeterpunt 6).

## Verbeterpunten (niet blokkerend)

1. **Reikwijdte van `niet-werkenden-armoederisico` als toegangssubdoel (H11.21).** Het subdoel meet de positie van wie buiten werk staat, niet de toegang tot werk. Dat voldoet aan de optie die in ronde 1 is genoemd, en D4 blijft als neveneffect meetellen. Benoem in `toelichting` expliciet dat dit de lezing van "wie er nog buiten staat" is en dat een participatie- of aanbodmaat ontbreekt. Het percentage meet ook gepensioneerden en studenten (KL-ECO-014). Laat staan zolang de lacune zichtbaar blijft.
2. **Structureel evenwicht in `belastingstelsel-lastendruk`.** Beide scorende subdoelen meten de onderkant van de verdeling (armoederisico werkenden en niet-werkenden). De last zelf (lastendruk) is terecht context, en regeldruk is leeg (KL-ECO-003). Het kosten-subdoel beloont een lagere netto last met 50 punten per 500 euro per huishouden. De last bij de betalers komt alleen terug als groepseffect, als neveneffect op D1 (2% van de schaal per stap) en via de harde regel voor kwetsbare groepen. Dat is een eigenschap van de methodiek, niet van dit kader, en een eigenaarsbeslissing (zie nieuwe structurele punten). Leg het in `kader.md` §8 vast als twijfel.
3. **Kwetsbaarheidsonderbouwing is niet de volledige 86127NED-tabel.** De tabel bevat ook SEC "overige (zonder inkomen)" 12,5%, "uitkering werkloosheid" (bron van inkomen) 16,6%, "uitkering sociale voorziening, overig" 25,9% en "overige zelfstandige" 25,6% (2024). Allemaal onder 50%, dus `kwetsbaar: false` blijft juist. Noem bij `niet-beroepsbevolking` en `werklozen` ook de hoogste waarde in de tabel in plaats van de hoogste waarde van de zelf geopende categorieën.
4. **Werkloze beroepsbevolking (396.000) tegenover ontvangers van een werkloosheidsuitkering (73,3 duizend).** Het kader zegt zelf dat dit een andere groep is (KL-ECO-004). Acceptabel, want elk onderdeel ligt ver onder 50%.
5. **Reeksbreuk totale werkgelegenheidsgraad.** CBS meldt een EBB-wijziging in 2021 met herberekening van 2013-2020 (ECO-014). H11.16 telt een meetwijziging als breuk. Het kader houdt de 10-jarige reeks aan omdat Eurostat geen vlag b op de totale reeks zet en CBS de reeks gelijkgetrokken heeft. Ik vind dat verdedigbaar (de stap 2020 naar 2021 is +0,9 punt, binnen de normale schommeling), maar leg de keuze één keer expliciet vast als afweging in `reeksvergelijkbaarheid`.
6. **`rest-15-74` en peildata.** De restpost mengt peildata (jaargemiddelde 2025 en 1 januari 2026) en afronding. KL-ECO-005 dekt dit. Bij herstel van punt 2 aanpassen.
7. **Eenzijdigheid arbeidsmarkt: zekerheid van werk.** `aandeel-tijdelijk` is terecht context en zichtbaar, maar er is geen kennislacune die zegt dat de zekerheidskant (flexwerkers, inkomenszekerheid) niet scoort (les 18). Voeg dat toe aan KL-ECO-002.
8. **Verzadiging.** NL ligt boven P90 bij de totale werkgelegenheidsgraad (83,4 tegenover 82,24) en op P90 bij laagopgeleid (69,7 tegenover 69,66). Het begrensde midden houdt de getoonde score op 100. Dat is volgens H11.15 toegestaan, maar laag 1 krijgt dan geen onderscheidend vermogen voor dit subthema. Zelfde als aandachtspunt C uit ronde 1.
9. **Koptekst `kader.md`** noemt methodiek v1.2. De methodiek is v1.3. Pas aan.
10. **Gepensioneerden en groepsindeling.** Gepensioneerden hebben geen eigen groep (KL-ECO-015). Nodig voordat Pensioenen en belastingmaatregelen die ouderen raken worden uitgewerkt (de CBS-indeling naar inkomensbron in 86127NED is daarvoor bruikbaar).
11. **Inkomensindeling** dekt 8.318.600 huishoudens van de 8.474.674. De oorzaak van het gat van 156.074 is niet vastgesteld (KL-ECO-013). Laten staan als lacune.
12. **Drie voorlopige subthema's** blijven concept. Voor `administratieve-lasten-ondernemers` moet er een richtingsbron zijn voordat het subthema ter goedkeuring komt. Het themagemiddelde (H4.3) rust nu op twee van vijf subthema's.

## Gecontroleerde claims

Opnieuw opgehaald op 2026-10-31 via de Eurostat-API (ilc_li04 voor de nieuwe indicator, daarnaast nagerekend met de waarden uit het kader voor lfsi_emp_a, ilc-armoede werkenden), de CBS-API (86127NED volledig en per leeftijd) en de bronpagina's ECO-003 en ECO-036.

| # | Claim | Resultaat |
|---|---|---|
| 1 | Schaal niet-werkenden ilc_li04 NEMP, EU-27, 2025: 17,12 / 21,40 / 28,95 / 36,62; NL 26,3; vlaggen LT p, LU b, SK b | Klopt (27 landen, lineaire interpolatie, vlaggen gelijk) |
| 2 | NL-reeks niet-werkenden 2016-2025 (20,5 b, 21,8, 22,6, 23,4, 23,3, 26,9, 28,4, 23,3, 21,7, 26,3), helling +0,446061, onbegrensd 28,53 en 30,76 | Klopt. Vlag b alleen op 2016 (eerste jaar van het venster) |
| 3 | Basislijn niet-werkenden: midden 28,4 (gemeten maximum), band 26,3 tot 29,65 en 32,99 | Klopt volgens H11.23 en H11.27 (26,3 + 1,5 x 2,23 = 29,65; 26,3 + 1,5 x 4,46 = 32,99) |
| 4 | Helling werkgelegenheid +0,641212; onbegrensd 86,61 en 89,81; midden begrensd 83,5; band 88,21 en 93,02 | Klopt, opnieuw nagerekend |
| 5 | Armoederisico werkenden: helling -0,114545; 4,73 en 4,15; midden 4,73 en 4,7; band 4,44 en 3,58 (tot 5,3) | Klopt (4,73 ligt boven het minimum 4,7, 2035 is op het minimum begrensd) |
| 6 | Laagopgeleid: reeks sinds breuk 2021 (66,7 / 68,1 / 69,7 / 69,0 / 68,5), helling +0,45, midden 69,7, band 71,88 en 75,25 | Klopt. Vijf meetjaren na de breuk voldoet aan H11.16 |
| 7 | Tijdelijk (context): helling -0,443636, midden 22,3, band 18,97 en 15,65 | Klopt |
| 8 | Lastendruk (context): helling +0,033939, 39,47 en 39,64, binnen 38,2 tot 39,7 | Klopt |
| 9 | 86127NED 2024 (PersonenArmRelatief_22): werknemer 1,7, zelfstandige 3,9, werkloosheidsuitkering 9,5, sociale voorziening 21,6, arbeidsongeschikt 5,4, pensioen 1,4, student 3,0, 0-15 jaar 2,9, 75-85 jaar 1,4, 85+ 1,5 | Klopt. Volledige tabel bekeken: geen categorie boven 26%, dus `kwetsbaar: false` blijft juist voor alle groepen met data (verbeterpunt 3) |
| 10 | ECO-036: "For all countries, the reference period for income variables in EU-SILC is the previous calendar year" | Staat op de pagina. De bron noemt een uitzondering voor Ierland tot 2019, niet relevant voor NL 2025. Draagt de claim dat tijd=2025 over inkomen 2024 gaat |
| 11 | ECO-003: "At least 78.00 % of people aged 20 to 64 should be in employment by 2030" en "At least 15.00 million fewer people at risk of poverty or social exclusion" | Staat op de pagina. Draagt de richting van werkgelegenheid (consensus). Voor de armoede-indicatoren indirect (een doel voor armoede of sociale uitsluiting in de hele bevolking), acceptabel en door het kader zelf benoemd |
| 12 | Nationaal doel 82,5% uit EMCO-tabel 1 (7,7 / 5,5 / 1,0 / 4,5) | Afleiding klopt (78 + 5,5 = 83,5 en 83,5 - 1,0 = 82,5, ook 78 + 4,5), eerder in ronde 1 aan de tabel getoetst. Staat in `vindplaats` en KL-ECO-001 |
| 13 | ECO-037 en ECO-038: pensioenpremies particuliere sociale premies, S13 telt belastingen en wettelijke premies | Citaten dragen de definitie-asymmetrie. Niet los opnieuw geopend voor de volledige tekst |
| 14 | Groepen: som 18.130.208, geen groep boven 80% (grootste 45,7%), werkenden en niet-werkenden zichtbaar | Klopt. `rest-15-74` zie blokkerend punt 2 |
| 15 | Formaat: alle bron-ID's (ECO-001 tot en met ECO-049) bestaan in `bronnen.json` en worden gebruikt, alle verplichte velden aanwezig, alle KL-verwijzingen bestaan, `bereik` ingevuld waar een schaal bestaat | Klopt |
| 16 | Eenduidigheid tegenover H11.20 voor alle uitgewerkte subdoelen | Klopt: werkgelegenheid D1, laagopgeleid D1 en D4 (meet werk van een onderwijsgroep, dus toegang tot werk), armoederisico werkenden en niet-werkenden alleen D1, context-subdoelen leeg, kosten D8 en D1 (H11.19) |

Niet van toepassing in de kaderfase: kwadranten, steelman, spiegelrun, blind scoren en publiekstekst. Eenzijdigheid is getoetst op het niveau van indicatoren, uitkomstdoel-labels en de verdeling van context tegenover scorende subdoelen (verbeterpunten 2 en 7).

## Nieuwe structurele punten (voor de eigenaar)

A. **Kosten-subdoel tegenover de last bij de betalers in belastingsubthema's.** Het kosten-subdoel (H11.1) beloont een lagere netto last met 50 punten per 500 euro per huishouden. Bij belastingen is de last voor huishoudens en bedrijven zelf de uitkomst waar het subthema over gaat, maar de lastendruk is door H4.2 context. Daardoor weegt een belastingverhoging voor het kosten-subdoel zwaar mee, terwijl de last bij de betalers alleen via groepseffecten, een neveneffect van 2% van de schaal per stap en de harde regel voor kwetsbare groepen terugkomt. Dit raakt elk thema met belastingmaatregelen en is een keuze voor de eigenaar (H9.10), geen fout in dit kader. Overweeg een besteedbaar-inkomen- of koopkrachtindicator met breed gedragen richting of een nadere regel in de methodiek.

B. **Rol van een restgroep in H11.29.** De regel zegt niet hoe een rekenverschil tussen twee peildata zich verhoudt tot "iedereen in precies één groep". Leg vast of een restpost is toegestaan en hoe die voor kwetsbaarheid wordt behandeld, zodat elk kader dezelfde keuze maakt.

C. **Totaal en deelgroep (H11.30) en verdelingsindicator (4.1).** Methodiek 4.1 vraagt een verdelingsindicator, H11.30 verplicht dat een deelgroep-indicator naast een totaalindicator context wordt. Leg vast welke van de twee dan context wordt (de totaalindicator, zodat de verdeling blijft scoren), zodat dit niet per kader verschilt.

D. **Bovengrens van de band zonder breuk** (aandachtspunt A uit ronde 1) is inmiddels vastgelegd in H11.27 (maal 1,5). Het kader volgt dat. Het rekenmodel moet het nog afdwingen voor eenheden die met "%" beginnen (aandachtspunt B uit ronde 1); `bereik` is hier ingevuld, dus het is niet blokkerend.

## Verslag aan de hoofdagent

Kader afgekeurd in ronde 2, één herstelronde over. De blokkerende punten uit ronde 1 zijn alle vier opgelost en de cijfers kloppen opnieuw.

- `arbeidsmarkt-flexwerk`: afgekeurd. Totale werkgelegenheidsgraad en graad van laagopgeleiden (deelgroep) tellen allebei mee, wat H11.30 verbiedt. Zet één van de twee op `context`.
- `belastingstelsel-lastendruk`: goedgekeurd. Beide ronde-1-blokkers zijn opgelost, geen nieuwe blokkerende punten.
- Top-level: afgekeurd door het arbeidsmarktpunt en door `rest-15-74`, die als groep zonder armoededata `kwetsbaar: true` moet krijgen (H11.29).
- Drie voorlopige subthema's blijven concept.
