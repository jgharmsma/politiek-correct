# Inventaris koopmarkt-starters, ronde 2

Datum: 2026-11-02. Toetser: pc-toetser. Peildatum inventaris: 2026-10-31. Getoetst: `inventaris.json`, `inventaris.md` en `bronnen-inventaris.json` na herstelcommit 15c5829. Kader: `kader-subthema.json` (goedgekeurd, `../kader.json` versie 3). Toetskader: methodiek v1.6 (H4.4, H5.1-5.3, H7 stap 5, H11.45-46), bronarchitectuur, `onderzoek/README.md`. Bronscript (meegegeven): alle verwijzingen ok; de enige meldingen gaan over een CBS-dataportaal in een ander subthema.

## Oordeel: **goedgekeurd**

Alle vijf blokkerende punten uit ronde 1 zijn inhoudelijk opgelost en het herstel veroorzaakt geen nieuwe fout die blokkeert. `inventaris.json.status` is op `goedgekeurd` gezet. Er is verder niets aan de inhoud gewijzigd.

## Blokkerende punten ronde 1: stand van herstel

1. **Huidig en aangekondigd beleid: opgelost.** De drie aftrekposten buiten de HRA staan er nu als eigen huidige maatregelen (`m-financieringskosten-aftrek` 769, `m-erfpacht-aftrek` 39, `m-restschuld-renteaftrek` 3 miljoen in 2027). Zelf nagelezen in tabel 13 van WON-1402: de bedragen en de HRA van 12.123 kloppen, ook de reeksen 727/747/769, 35/37/39 en 5/4/3. De aangekondigde beperking van de opkoopbescherming staat als `m-opkoop-leefbaarheid` (huidig, aangekondigd); WON-1454 bevestigt het WOZ-gemiddelde, het leefbaarheidsdoel en de consultatie eind 2026. De NHG-voorwaarden 2027 (20.000 euro extra bij label E/F/G, funderingsherstel, 500.000/530.000, premie 0,4 procent) staan in `m-nhg` en kloppen met WON-1408. De doorstroomhypotheek is nu `onderdeelHuidigBeleid: true`; het coalitieakkoord noemt hem letterlijk. `huidigBeleid.maatregelIds` en de vlaggen komen exact overeen (16 maatregelen), `p-huidig` bevat dezelfde 16.
2. **Alternatieven: opgelost.** `m-hillen-af` (D66_259, CU_207, Volt_120) en `m-financieringskosten-af-ja21` (JA21_140) zijn toegevoegd; de KiK-bedragen (0,7; 0,7; 0,6; 0,7 miljard) kloppen met de fiches. GL-PvdA-maatwerk is losgemaakt van de onvoorwaardelijke vrijstelling (`m-studieschuld-maatwerk-gl` tegenover `m-studieschuld-niet` van D66 en BBB); de programmateksten staan letterlijk zo in WON-1416, WON-1415 en WON-1423. De BBB-verhoging boven 50 procent is `m-lokale-binding-bbb`, citaat klopt.
3. **Volt: opgelost.** De fiches zijn niet langer als vervangers gepresenteerd. Ik heb de optelling in KiK nagerekend: de regels van "Vermogen en winst" van Volt (inclusief Volt_118_b 16,0, Volt_119 min 3,8 en Volt_290 3,4) sommeren tot circa 46,3 tegen 46,5 genoemd, dus KiK telt ze inderdaad naast elkaar. Het Volt-programma (WON-1420) schrijft afbouw en verplaatsing naar box 3 als opeenvolgende stappen in één zin. `p-volt-snel` boekt de componenten afzonderlijk, met de expliciete waarschuwing niet te salderen. Dat is een verdedigbare lezing die de bron steunt.
4. **Uitvoeringskosten fiscale maatregelen: opgelost.** Er is nu één gedeelde uitvoeringsraming bij `m-hra-huidig` (kosten 10, band 5 tot 25; publiek 4, privaat 6) op basis van SEO §7.2-7.3, en bij `m-ovb-2` (2, band 1 tot 6). Beide nagelezen in de SEO-evaluatie: "enkele miljoenen" binnen 350 tot 400 miljoen, en regeldruk 4,3 tot 8,5 miljoen (2017). De publieke uitvoering is in `budgettair` meegenomen (12.127, 5.281). Variantnullen worden gemotiveerd met de SEO-passage dat de aangifte niet te splitsen is; een afbouwvariant draagt 1 (band 0,5 tot 3) voor overgangsrecht. De nul is dus niet meer "geen bedrag in een fiche".
5. **Gerichte zoek- en schattingsstap: opgelost.** `m-leennormen` is geschat op 0,09 (0,02 tot 0,50) uit 1.100 euro per aanbieder (WON-1452, nagelezen, inclusief de zin dat de ICT-aanpassing onder het structurele onderhoud valt). `m-opkoop-lokaal` is 5 (1 tot 15) uit 70 gemeenten maal 65.000 euro (Hengelo, nagelezen: 0,75 fte, 65.000 per jaar, 10.000 eenmalig, leges 500). `m-opkoop-landelijk-gl` is 18 (8 tot 40) uit circa 280 extra gemeenten. De reken- en bandregels (laag hoogstens de helft, hoog minstens het dubbele) kloppen, aannames zijn als aanname benoemd. `m-nhg` en `m-leennormen` zijn gesplitst. Onbekend blijft staan bij twaalf maatregelen waar de vorm of het volume niet in de bron staat; dat is eerlijk benoemd en in lijn met H4.4 en H11.46.

## Controlelijst pc-toetser voor een inventaris

- **Volledigheid:** alle zes stromingen hebben een steelman; alle vier de hoeken van het kwadrant zijn gedekt (markt 6+4, midden 12+9, overheid 7+10, totaal 48, klopt met md). 17 fracties in `betrokkenPartijen` (19 regels met NHG en gemeenten). Grepen op KiK naar koop-, hypotheek-, OVB-, forfait-, Hillen-, studieschuld- en opkoopfiches geven geen niet-behandelde fiche van een partij met zetels, behalve CU_310 (zie verbeterpunt 6). NSC-fiches zijn om een goede reden weggelaten.
- **Eenzijdigheid:** behoud (VVD, PVV, BBB), afbouw (GL, D66, CDA, CU, Volt, SP) en liberaliseren (JA21, FvD) krijgen dezelfde opbouw: bron, budgettair, kosten, dekking en afbakening. Zowel belastingverhoging als -verlaging draagt uitvoering als kostenpost (`m-ovb-af-ja21` min 2).
- **Schijnprecisie en dubbeltelling:** twee boekingsbases (tabel 13 niveau 2027, KiK mutatie 2030, kaspad NFBK) worden expliciet gescheiden. Gedeelde uitvoering telt één keer. Overlap met huur en aanbod is benoemd.
- **Kosten en incidentie:** alle 48 maatregelen hebben kosten, budgettair en dekking; geen belasting als maatschappelijke kost of opbrengst geboekt; overdrachten staan buiten `kosten`. Kostenstatus: 1 bron, 35 geschat, 12 onbekend, gelijk aan md.
- **Formaat:** 48 unieke ID's, 222 bronverwijzingen, alle bron-ID's bestaan in `bronnen-inventaris.json` of `../bronnen.json`, geen overlap met ID's in `../bronnen.json`, pakketten verwijzen naar bestaande maatregelen, geen em dash. Kader is goedgekeurd; H11-regels voor kaders vallen buiten deze toets.

## Zelf bij de bron gecontroleerde claims (2026-11-02)

| # | Claim en bron | Resultaat |
|---|---|---|
| 1 | WON-1402 tabel 13: HRA 12.123; financieringskosten 769; erfpacht 39; restschuld 3; Hillen 297; EWF min 3.412 (2027) | Bevestigd |
| 2 | WON-1402 tabel 13: startersvrijstelling 804, verlaagd tarief 5.279, terugkoop 41, algemeen woningtarief 302 en 490 | Bevestigd. Afleiding 490/3,4 en 302/2,4 en band 70 tot 280 is als schatting benoemd |
| 3 | WON-1411 D66_259 0,7 en structureel 0; CU_207 0,7; Volt_120 0,6 (2030) | Bevestigd. De 0,7 in 2030 is groter dan de 297 in 2027: boekingsbases verschillen, door de maker gescheiden |
| 4 | WON-1411 JA21_140 0,7; JA21_120 1,8 + 2,9 | Bevestigd |
| 5 | WON-1411 Volt_118_b 16,0 (14,0 structureel); Volt_119 min 3,8; Volt_290 3,4 (23,4 structureel); Volt_137 3,8 | Bevestigd; optelling in KiK sluit met alle drie |
| 6 | WON-1411 D66_245 4,9; CDA_112 1,8; CU_199 0,0 | Bevestigd |
| 7 | WON-1408: NHG 500.000 en 530.000, premie 0,4 procent, 20.000 euro bij E/F/G, funderingsschade, lening vervalt na twee jaar, 64 miljoen in fonds | Bevestigd |
| 8 | WON-1454: WOZ tot gemeentelijk gemiddelde, leefbaarheid, consultatie eind dit jaar, ongeveer 70 gemeenten | Bevestigd |
| 9 | WON-1452: 1.100 euro (20 uur maal 55) structurele naleving per aanbieder; aanpassing valt onder bestaand ICT-onderhoud | Bevestigd (staat in de toelichting bij de regeling van 2026, verwijzend naar 2024) |
| 10 | WON-1453 Hengelo: 65.000 per jaar (0,75 fte), 10.000 eenmalig, leges 500 | Bevestigd; middelgrote gemeente, prijspeil 2022, door de maker erkend |
| 11 | WON-1451 SEO §7.2-7.3: enkele miljoenen publiek binnen 350 tot 400 miljoen; regeldruk 4,3 tot 8,5 miljoen (2017); aangifte niet te splitsen | Bevestigd |
| 12 | WON-1455 MvT: 179 van de 352 gemeenten; administratieve lastenverhoging beperkt | Bevestigd |
| 13 | WON-1416 (GL-PvdA): maatwerk bij studieschuld; opkoopbescherming hele land; startersfonds tot 30 procent | Bevestigd |
| 14 | WON-1415 (D66) en WON-1423 (BBB): studieschuld niet meetellen; BBB 50 procent "mag hoger" | Bevestigd |
| 15 | WON-1414 (VVD): lokale zelfbewoningsplicht schrappen; WON-1428 (JA21): OVB voor particuliere woningen afschaffen | Bevestigd |
| 16 | WON-1420 (Volt): afbouw HRA en forfait en woning stapsgewijs naar box 3 | Bevestigd |
| 17 | WON-1401: doorstroombank of doorstroomhypotheek | Bevestigd |
| 18 | WON-1403: aftrektarief 37,59 naar 38,16 procent in 2027 | Bevestigd; zie verbeterpunt 5 |

Rekencontroles: 70 x 65.000 = 4,55 miljoen (5); 280 x 65.000 = 18,2 miljoen (18); 80 x 1.100 = 88.000 (0,09); 12.123 + 4 = 12.127; 5.279 + 2 = 5.281; 4.700 min 2 = 4.698; alle banden geordend. De bandregel half/dubbel geldt voor alle geschatte posten met een centrale waarde boven nul.

## Verbeterpunten (niet blokkerend)

1. **Nullen met status `geschat`.** Ruim twintig fiscale varianten hebben kosten 0 met band 0 tot 0 en toch `geschat`. De onderbouwing (gedeelde aangifte, SEO) is verdedigbaar, maar de half/dubbel-bandregel kan bij 0 niet gelden. Overweeg een duidelijker label of een kleine band, en bewaak dat het rekenmodel een 0-band niet als zekerheid leest.
2. **Ongelijke behandeling van uitvoering bij vergelijkbare varianten.** De afbouwvarianten GL, D66, CDA, CU en Volt dragen 1 (0,5 tot 3), maar `m-hra-600-sp`, `m-hillen-af` en `m-ewf-grens-d66` dragen 0 met een soortgelijke overgangsmotivering. Het bedrag is klein, maar leg de grens consequent vast.
3. **Boekingsbasis voor 2030 en 2035.** Tabel 13 (niveau 2027), KiK-mutaties 2030 en structurele bedragen staan netjes naast elkaar. Zet ze in de scoringsfase om naar één basis. De 0,7 miljard Hillen in 2030 tegenover 297 miljoen in 2027 vraagt daar een uitleg.
4. **Conflicten vastleggen.** `p-ja21` bevat `m-ovb-2` en `m-ovb-af-ja21` samen (de tekst salderen is helder); `m-hra-4-volt` en `m-box3-volt` overlappen inhoudelijk. Leg dit in het sjabloon als conflict of overlapfactor vast (H11.45).
5. **Aftrektarief.** WON-1405 noemt 37,56 procent voor 2026, WON-1403 spreekt van een verhoging van 37,59 naar 38,16. Benoem het verschil van 0,03 punt of de basis ervan.
6. **CU_310 (energielabelplicht koopwoningen)** is niet opgenomen. Dit hoort inhoudelijk bij verduurzaming van de woningvoorraad; zorg dat die inventaris het opneemt.
7. **Landelijke schatting opkoop.** De 65.000 euro van Hengelo (middelgroot, 2022) wordt op 280 gemeenten losgelaten; de band 8 tot 40 dekt dit, maar een tweede vergelijking (klein en groot) zou de band verkleinen.
8. WON-1454 is als `kamerstuk` getypeerd terwijl het een nieuwsbericht is; de Kamerbrief zelf (docx) is niet door het bronscript te lezen. Het register kent geen type nieuwsbericht.

## Verslag aan de hoofdagent

Oordeel: goedgekeurd (ronde 2). Alle vijf blokkerende punten zijn opgelost zonder nieuwe fout; 18 claims zelf bij de bron bevestigd. Status in `inventaris.json` staat op `goedgekeurd`.
