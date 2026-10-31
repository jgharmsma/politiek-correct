# Toetsrapport kader Wonen, Ronde 2

Ronde 2 (herstelronde 1 van maximaal 2). Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/wonen/kader.json`, `kader.md`, `bronnen.json`.
Toetskader: `docs/methodiek.md` v1.1 met hoofdstuk 11 (v1.2-concept, punten 1-19), `docs/bronarchitectuur.md`, `onderzoek/README.md`.
Uitkomst bronscript (aangeleverd): 74 bronverwijzingen, alle 74 citaten letterlijk gevonden, geen URL-fouten, geen onbekende ID's.

## Oordeel: **afgekeurd**

| Subthema | Status | Reden |
|---|---|---|
| `betaalbaarheid-huur` (pilot) | **afgekeurd** | Blokkerend punt 1 (uitkomstdoel D4 sluit toegangseffecten uit) |
| `woningbouw-aanbod` | **afgekeurd** | Blokkerend punt 2 (schaal van twee waarden) |
| `koopmarkt-starters` | concept | Voorlopige definities (H11.17); geen verdelingsindicator die meetelt |
| `verduurzaming-woningvoorraad` | concept | Voorlopige definities en lacunes (H11.17) |
| `dakloosheid-sociale-huur` | concept | Zoektijd voorlopig; dakloze-mensen zonder schaal telt niet mee (H11.17) |
| Top-level | **afgekeurd** | Het pilotsubthema is niet goedgekeurd |

Alle zes blokkerende punten uit ronde 1 zijn opgelost of correct ondergebracht (zie de tabel hieronder). De cijfers kloppen opnieuw: ik heb de Eurostat-reeksen en de EU-27-waarden van 2025 opnieuw opgehaald en de percentielen en hellingen nagerekend. Er zijn twee nieuwe blokkerende punten. Bij de pilot gaat het om een label dat bij goedkeuring vastligt en de pakketkeuze eenzijdig maakt. Het herstel is klein.

## Ronde 1: blokkerende punten

| # | Punt ronde 1 | Status | Toelichting |
|---|---|---|---|
| 1 | Basislijn RENT_MKT/RENT_FR week af van H11.12 | **Opgelost** | Vijf meetjaren na de breuk, dus standaardtrend. Midden begrensd op het gemeten bereik volgens H11.16 (RENT_MKT 39,55/39,60, RENT_FR 12,9). Band is de onbegrensde trend tot geen verandering. Nagerekend: helling +0,010 en -2,84. Over de werking van die band, zie aandachtspunt A. |
| 2 | Woningtekort: schaal, label, breuk en band | **Deels opgelost, nieuw probleem** | Label, breuk en band zijn verwerkt. De schaal is nu P10-P90 over twee waarden (4,62-4,78). Dat is erger dan in ronde 1: zie blokkerend punt 2. |
| 3 | `toegang-starters` had een omstreden richting | **Opgelost** | Nu `context`, zonder richting. Gevolg: `koopmarkt-starters` heeft geen verdelingsindicator die meetelt (4.1). Het subthema blijft concept, dus nu niet blokkerend. |
| 4 | Vrijheidsindicator dakloosheid ontbrak | **Opgelost** | `urgentieregeling` als context volgens H11.14, zonder D5, en KL-WON-017. |
| 5 | Voorlopige definities zouden worden bevroren | **Opgelost** | Status per subthema (H11.17, `onderzoek/README.md`). Voorlopige subthema's blijven concept. |
| 6 | Onzekere populatie stond als feit in de indicator | **Opgelost in `indicator`**, rest in `omschrijving` | De indicatortekst is voorwaardelijk, er staat een waarschuwing voor samenstelling in `toelichting` en `samenstelling`, en KL-WON-003 is bijgewerkt. Restpunt: `overbelasting-huur-gereduceerd.omschrijving` zegt "gereguleerde of verlaagde huur" (verbeterpunt 1). |

## Blokkerende punten

1. **`kader.json`, `betaalbaarheid-huur` > `overbelasting-lage-inkomens`, `overbelasting-huur-marktprijs` en `overbelasting-huur-gereduceerd`, veld `uitkomstdoelen` (D4): toegang tot een huurwoning valt zo overal buiten de pakketkeuze.**
   - Volgens H11.6 tellen neveneffecten alleen op uitkomstdoelen die de subdoelen van het subthema nog niet meten. Alle drie de overbelastingsindicatoren dragen D4 ("toegang tot ... wonen"). Daardoor telt in dit subthema geen enkel neveneffect op D4.
   - De indicatoren meten echter geen toegang. Ze meten de woonlasten van mensen die al een woning hebben: huurders in RENT_MKT en RENT_FR, en personen onder 60% van de mediaan die zelfstandig wonen. Wat een maatregel doet met de kans van woningzoekenden om een huurwoning te vinden (aanbod, wachttijd, inwonende woningzoekenden), meet geen enkel subdoel van dit subthema. Toch is het via het D4-label uitgesloten als neveneffect.
   - Dat werkt politiek ongelijk uit. Het belangrijkste argument voor huurprijsregulering, lagere lasten voor zittende huurders, telt volledig mee via drie subdoelen. Het belangrijkste argument ertegen, minder aanbod en slechtere toegang voor nieuwkomers, telt nergens mee: niet als subdoel, en niet als neveneffect op D4 of D1. Alleen de vrijheidscheck (D5) blijft over. Andersom krijgen maatregelen die vooral de toegang verbeteren (aanbod, doorstroming) daar geen erkenning voor. Dit is een eenzijdigheid op indicatorniveau (controle 3). Bij goedkeuring liggen subdoelen vast (4.2).
   - Herstel (een van de drie):
     - (a) haal D4 van de drie overbelastingsindicatoren. Ze meten betaalbaarheid (D1). Toegang telt dan als neveneffect D4.
     - (b) voeg een toegangssubdoel toe aan dit subthema, bijvoorbeeld zoektijd of het aandeel inwonende woningzoekenden, met een kennislacune als er geen waarde is.
     - (c) laat de eigenaar vastleggen dat D4 hier bewust zo is gelabeld, met het gevolg in hoofdstuk 9.

   Optie (a) is het kleinst en past bij de rest van het kader. Dezelfde redenering is bij `regulering-huurprijs` en `urgentieregeling` al toegepast voor D5.

2. **`kader.json`, `woningbouw-aanbod` > `woningtekort`, veld `schaal` (p10 4,62, p90 4,78, basis `nl-2jaar`): een schaal van twee waarden is geen bruikbare meetlat.**
   - De herstelronde past de reeksbreukregel (H11.12/H11.16) ook op de schaal toe. Daardoor blijven twee waarden over: 4,8 (2025) en 4,6 (2026). De breedte is 0,16 procentpunt; in ronde 1 was dat nog 1,34.
   - Gevolgen:
     - De huidige waarde 4,6 ligt onder P10. "Nu" toont dan 100, "bij de Europese top" (laag 1), terwijl het tekort volgens dezelfde bron (WON-013) een van de hoogste van de reeks is en ruim boven het kabinetsdoel van 2% ligt.
     - De pakketkeuze rekent onbegrensd (H11.15). Elk procentpunt tekort weegt dan 625 schaalpunten. Ter vergelijking: bij `overbewoning-lage-inkomens` is dat 3,4 punten en bij `overbelasting-lage-inkomens` 3,5 punten. Op het kosten-subdoel kosten 50 punten 500 euro per huishouden, ongeveer 4 miljard euro per jaar (H9.10). Een daling van 0,08 procentpunt tekort, ongeveer 6.500 woningen, weegt dan even zwaar als 4 miljard euro per jaar. Het woningtekort bepaalt daarmee de hele pakketkeuze van het subthema. Een kleine meet- of schattingsfout wordt zo een groot scoreverschil.
     - Doordat de richting `lager-beter` onbegrensd doorloopt, beloont de pakketkeuze ook een tekort onder 2%. De bron noemt dat zelf een risico op leegstand (WON-014).
   - De methodiek kent geen minimumaantal jaren voor een Nederlandse schaal. Volgens 4.2 is die schaal "de Nederlandse reeks over de laatste 25 jaar". H11.12 en H11.16 gaan over de basislijn en noemen voor de schaal alleen het label. Dat de breuk ook de schaal inkort, is een interpretatie. Die interpretatie levert hier een schaal op die 4.2 (vergelijkbare schalen tussen thema's) niet waarmaakt.
   - Herstel: leg de eigenaar een regel voor over het minimumaantal jaren voor een Nederlandse schaal. Tot die regel er is: zet `schaal` op `null` met een kennislacune (dan telt het subdoel niet mee, zoals `dakloze-mensen`), of gebruik de hele reeks 2018-2026 met de breuken gemarkeerd. Kies een indicator met een bruikbare schaal als die er is.

## Aandachtspunten voor de hoofdagent en de eigenaar (niet blokkerend voor het kader)

Basislijnen worden bij goedkeuring niet bevroren (4.2 bevriest schaal, richting en subdoelen). Deze punten hoeven dus niet in deze ronde in het kader te worden opgelost. Ze moeten wel zijn opgelost voordat scores worden gepubliceerd.

A. **De begrenzing van het midden uit H11.16 wordt in de getoonde score grotendeels tenietgedaan door de band.** `trekBand` trekt uit een driehoeksverdeling. Voor RENT_FR ligt de top op 12,9, en dat is ook de bovengrens; de ondergrens is -1,3 (2030) of -15,5 (2035). Ik heb de functie nagebootst (20.000 trekkingen):

| Jaar | Mediaan van de getrokken waarde | Mediaan van de getoonde score | Score bij het midden 12,9 |
|---|---|---|---|
| 2030 | 8,8 | 43 | ongeveer 2 |
| 2035 | 4,6 | 84 | ongeveer 2 |

De onbegrensde trend bepaalt zo toch de getoonde score "huidig beleid". De band bevat ook waarden onder 0%, wat fysiek onmogelijk is. Het kader volgt H11.16 letterlijk, dus dit is een vraag over de regel en het rekenmodel: begrens de band op het fysieke bereik, of publiceer het midden in plaats van de mediaan van de trekkingen. Op de pakketkeuze heeft dit geen effect: die gebruikt dezelfde trekkingen voor beide scenario's en rekent onbegrensd.

B. **Geldt de begrenzing uit H11.16 ook voor trends zonder breuk?** De zin "Een trend wordt in het middenscenario niet verder doorgetrokken dan de laagste of hoogste waarde die in de gebruikte periode is gemeten" staat onder "Reeksbreuk", maar is algemeen geformuleerd. Het kader past hem alleen toe na een breuk (`kader.md` §2). Dat maakt bij de pilot veel uit. Bij `overbelasting-lage-inkomens` is de laagste waarde in 2016-2025 27,9 (2024). Het midden 22,8 (2030) en 15,8 (2035) ligt daaronder. Met de begrenzing zou het midden 27,9 zijn. Hetzelfde geldt bij `warm-wonen-lage-inkomens`: de hoogste gemeten waarde is 21,6, het midden is 30,0 en 38,8. Laat de eigenaar dit vastleggen.

## Verbeterpunten (niet blokkerend)

1. **`overbelasting-huur-gereduceerd.omschrijving`:** "Huurders met een gereguleerde of verlaagde huur". Eurostat zegt "reduced price or free", en het kader schrijft zelf dat de koppeling aan het gereguleerde segment niet is bevestigd. Maak er "huurders met een huur onder de marktprijs of zonder huur" van, vóór publicatie op laag 2.
2. **Inwonende woningzoekenden** zijn geen eigen groep: ze vallen in de groep van het huishouden waar ze wonen. Methodiek 5.4 noemt ze als voorbeeldgroep. Hun groepseffect (toegang) is daardoor niet apart zichtbaar. Samen met blokkerend punt 1 vallen woningzoekenden zo in twee lagen tegelijk weg. Overweeg ze in de groepsindeling of in een kennislacune op te nemen.
3. **`koopmarkt-starters`** heeft geen verdelingsindicator die meetelt, sinds `toegang-starters` context is (4.1). KL-WON-008 noemt dat. Dat moet zijn opgelost voordat dit subthema ter goedkeuring komt. `overbelasting-eigenaren-hypotheek` zit op P10 en de basislijn ligt eronder: dan blijft er weinig onderscheidend vermogen over.
4. **`efg-labels.politiekDoel.soort`** is nog `kabinet`, terwijl `richtingOnderbouwing.soort` naar `consensus` is gezet omdat de NPA geen kabinets- of parlementsbesluit is. Maak dat consistent.
5. **`co2-woningen.richtingOnderbouwing`** heeft `soort: wet` zonder bron (KL-WON-010). Dat kan pas worden goedgekeurd met een bron.
6. **`dakloze-mensen`** heeft geen schaal, dus het telt niet mee (`telMee` in `lib/rekenmodel/subthema.ts`). Het subthema heeft dan geen subdoel dat meetelt. Benoem dat in `kader.md`.
7. **`overbelasting-huur-gereduceerd.schaalAlternatief.p75`** is 10,32. Nagerekend is het 10,325: alleen afronding.
8. **`overbelasting-lage-inkomens`** gebruikt de Eurostat-grens van 60% van de mediaan, niet het eerste kwintiel uit H11.18. Dat staat netjes in `toelichting`. Scoringsruns moeten weten dat "laag" in groepseffecten iets anders is dan de populatie van deze indicator.

## Gecontroleerde claims

Opnieuw opgehaald via de Eurostat-API op 2026-10-31 (ilc_lvho07a, ilc_lvho07c, ilc_lvho02). Daarnaast de bronteksten in `kader.json` tegen de claims gelegd en de rekenmodelcode gelezen (`lib/rekenmodel/kans.ts`, `subthema.ts`).

| # | Claim | Resultaat |
|---|---|---|
| 1 | ilc_lvho07a B_60 NL 2016-2025: 42,9 ... 27,9 (2024), 29,9 (2025); helling -1,412 | Klopt (-1,4115). Laagste waarde in het venster 27,9: zie aandachtspunt B |
| 2 | Basislijn `overbelasting-lage-inkomens` 22,8 (19,3-29,9) en 15,8 (8,7-29,9) | Klopt rekenkundig volgens H11.11 |
| 3 | Schaal B_60 EU-27 2025: 16,30 / 20,45 / 31,70 / 44,76 | Klopt (27 landen) |
| 4 | RENT_MKT NL 2021-2025: 40,7 / 41,4 / 47,9 / 43,9 / 39,5; helling +0,010; midden 39,55 en 39,60 | Klopt; binnen het gemeten bereik (H11.16) |
| 5 | RENT_FR NL 2021-2025: 21,2 / 26,1 / 21,9 / 14,3 / 12,9; helling -2,84; trend -1,3 en -15,5; midden 12,9 | Klopt; begrenzing H11.16 juist toegepast. Werking van de band: aandachtspunt A |
| 6 | Schaal RENT_MKT EU-27: 14,00 / 18,25 / 27,00 / 37,56 | Klopt; landwaarden 2025 gelijk aan `kader.md` §7 |
| 7 | Schaal RENT_FR (26 landen, DK ontbreekt): 2,95 / 4,40 / 10,325 / 13,10 | Klopt; DK ontbreekt inderdaad |
| 8 | WON-017 (B_60, NL, 2025): RENT 68,6; RENT_FR 61,0 | Klopt; URL bevat nu `rskpovth=B_60` (verbeterpunt 7 uit ronde 1 opgelost). Aanvulling: RENT_MKT 7,6, OWN 31,4 |
| 9 | WON-003: het Social Scoreboard draagt de richting `lager-beter` | Draagt de claim. Samen met WON-004 en WON-005 is de onderbouwing als `consensus` verdedigbaar |
| 10 | WON-004 als richtingbron voor RENT_MKT | Draagt de claim zwak (gaat over beleid voor betaalbaar wonen in het algemeen). Aanvaardbaar als consensus samen met WON-005 |
| 11 | WON-013: reeks tekort 2018-2026 en voetnoot meetwijziging 2023/2025 | Klopt (citaat bevestigd door bronscript). De schaal die daaruit volgt: blokkerend punt 2 |
| 12 | P10/P90 woningtekort 4,62/4,78 over 4,8 en 4,6 | Rekenkundig juist; als schaal onbruikbaar (blokkerend punt 2) |
| 13 | WON-013: prognose 3,6% (2031) en 1,9% (2041); interpolatie 3,8 en 2,9; eenzijdige band tot 4,6 | Klopt. De prognose als midden volgt 4.3 |
| 14 | WON-014: 2% "in elke woondealregio" | Klopt; nu correct in `politiekDoel` |
| 15 | WON-012: doorlooptijd tien jaar, bouwtijd twee à drie jaar, vertraging in alle fasen | Draagt de keuze voor `context` |
| 16 | WON-012 par. 3.2.4: verplichte urgentieregeling | Draagt de claim dat het een gebod is |
| 17 | Inkomensindeling 83932NED: 10 x 826,2 duizend; kwintielen 1.652.400 / 4.957.200 / 1.652.400; totaal 8.262.200 | Klopt rekenkundig; volgt H11.18 |
| 18 | Groepsindeling en kwetsbaarheid (86127NED, H11.13) | Ongewijzigd ten opzichte van ronde 1, die toen al is nagerekend. `kwetsbaar: false` bij institutioneel en de restgroep is nu als keuze benoemd |
| 19 | `trekBand`: driehoeksverdeling over laag, midden en hoog | Bevestigd in `lib/rekenmodel/kans.ts`; basis voor aandachtspunt A |

Niet van toepassing in de kaderfase: kwadranten, steelman, spiegelrun, blind scoren en publiekstekst. Eenzijdigheid is getoetst op het niveau van indicatoren en uitkomstdoel-labels (blokkerend punt 1, verbeterpunt 2).

## Verslag aan de hoofdagent

Kader afgekeurd in ronde 2, met één herstelronde over. De zes punten uit ronde 1 zijn opgelost of correct ondergebracht, en de cijfers kloppen.

- Pilot `betaalbaarheid-huur`: afgekeurd op één punt. Het label D4 op de drie overbelastingsindicatoren sluit via H11.6 de toegangseffecten voor woningzoekenden uit, terwijl geen subdoel toegang meet. Het kleinste herstel is D4 van die drie subdoelen halen.
- `woningbouw-aanbod`: afgekeurd. De schaal van twee waarden (breedte 0,16 procentpunt) zet "Nu" op 100 en laat het tekort de pakketkeuze domineren (625 punten per procentpunt). Hier is een besluit van de eigenaar nodig over een minimumlengte voor een Nederlandse schaal.
- Overige subthema's: concept volgens H11.17.
- Voor de eigenaar, vóór publicatie van scores: de band uit H11.16 doet de begrenzing van het midden in de getoonde score grotendeels teniet (aandachtspunt A). Daarnaast is onduidelijk of de begrenzing ook geldt voor trends zonder breuk (aandachtspunt B).
