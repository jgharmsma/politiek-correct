# Toetsrapport kader Onderwijs, cultuur en media, Ronde 2

Ronde 2 (na herstelronde 1 van maximaal 2). Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/onderwijs/kader.json`, `kader.md`, `bronnen.json`.
Toetskader: `docs/methodiek.md` v1.3 met hoofdstuk 11 (punten 1-31), `docs/bronarchitectuur.md`, `onderzoek/README.md`, de lessen in `.claude/agents/pc-onderzoeker.md`.
Uitkomst bronscript (aangeleverd): 98 verwijzingen, alle citaten letterlijk gevonden, geen dubbelzinnige getallen, geen URL-fouten.

## Oordeel: **afgekeurd** (kader als geheel), zonder blokkerende fout van de maker

Alle vijf blokkerende punten uit ronde 1 zijn opgelost. Er is geen nieuw punt dat de methodiek schendt of de uitkomst eenzijdig maakt. Toch kan geen enkel subthema worden goedgekeurd: de twee uitgewerkte subthema's missen een meetellende verdelingsindicator (methodiek 4.1, H11.17) en de andere vier zijn bewust afgebakend zonder cijfers. De maker heeft dat zelf zo gemarkeerd. Omdat geen subthema `goedgekeurd` is, blijft het kader als geheel `afgekeurd` (zoals in ronde 1) en gaat niets naar het rekenmodel of de website.

| Subthema | Status | Reden |
|---|---|---|
| `kansengelijkheid` | concept (niet goedkeurbaar) | Het enige meetellende subdoel is `voortijdig-schoolverlaten`. De verdelingsindicator `schooluitval-buiten-eu` heeft terecht schaal `null` (H11.22), dus er is geen meetellende verdelingsindicator (4.1). Dit is de door ronde 1 toegestane uitweg. |
| `basisvaardigheden` | concept (niet goedkeurbaar) | `laag-presteren-rekenen` en `-lezen` zijn in orde. `laag-presteren-lage-ses` is een voorlopige definitie zonder waarde (H11.17, KL-OND-001), dus geen meetellende verdelingsindicator. |
| `lerarentekort` | concept | Alleen voorlopige definities, geen cijfers (H11.17) |
| `onderwijsvrijheid-stelsel` | concept | Alleen voorlopige definities (H11.17) |
| `mbo-hoger-onderwijs` | concept | Alleen voorlopige definities (H11.17) |
| `cultuur-publieke-omroep` | concept | Alleen voorlopige definities (H11.17) |
| Top-level | **afgekeurd** | Geen subthema goedgekeurd. Herstel is hier data zoeken, geen correctie van de maker. |

## Controle van de blokkerende punten uit ronde 1

| # | Punt ronde 1 | Resultaat |
|---|---|---|
| 1 | Nederlandse schaal van vijf jaar (H11.22) | **Opgelost.** `schooluitval-buiten-eu`: `schaal` en `schaalAlternatief` zijn `null`, KL-OND-016 beschrijft de reden, het subdoel telt niet mee. De basislijn is bijgewerkt (midden 12,9, band 26,2 en 40,0; opnieuw uitgerekend). |
| 2 | Midden rekenen boven het gemeten maximum (H11.23) | **Opgelost.** Midden 29,7 in 2030 en 2035 (maximum van de gebruikte periode). |
| 3 | Trendvenster drie punten in plaats van de meetjaren (H11.11, H11.26) | **Opgelost.** Acht metingen 2003-2025 zonder vlag `b`, helling +0,846149 (opnieuw berekend), band 36,0 en 42,4. Voldoet aan H11.26 (minstens 6 metingen over minstens 15 jaar, hier 8 over 22 jaar). KL-OND-014 benoemt dat de metadata van april 2026 ouder is dan PISA 2025. |
| 4 | D1-label op subdoelen die D1 niet meten (H11.20) | **Opgelost.** D1 staat nu alleen nog op het kosten-subdoel, waar het volgens H11.19 niet uitsluit. De zes uitkomstdoel-lijsten zijn nagelopen. |
| 5 | Armoedepercentages zonder bronobject (H11.13) | **Opgelost.** Alle negen groepen hebben `armoede` met een bronobject OND-012 en een labelbron OND-029. Waarden opnieuw opgehaald, zie hieronder. |

## Blokkerende punten

Geen. (Het ontbreken van een meetellende verdelingsindicator in `kansengelijkheid` en `basisvaardigheden` is geen fout in het kader, maar de reden dat die subthema's `concept` blijven. Zie structureel punt S2.)

## Verbeterpunten (niet blokkerend)

1. **Kandidaten voor een geldige verdelingsindicator** (dit is wat goedkeuring van de twee uitgewerkte subthema's nodig heeft). Kansengelijkheid: een Eurostat-uitsplitsing van early leavers die voor 2025 in (bijna) alle lidstaten gevuld is (bijvoorbeeld naar verstedelijkingsgraad of burgerschap), of een CBS-reeks naar herkomst met minstens 10 meetjaren zonder breuk. Basisvaardigheden: PISA-aandeel onder niveau 2 per ESCS-kwartiel (OECD) met EU-27-waarden. Ik heb niet gecontroleerd of die data bestaan.
2. **Eenzijdigheid van de uitkomstmaat.** De meetellende subdoelen meten alleen de onderkant (early leavers, laag presteren). Maatregelen voor excellentie of talent (hoogpresteerders, doorstroom naar hogere niveaus) lopen alleen via neveneffecten (H11.6). Benoem dit als kennislacune of voeg een indicator toe zodra een kandidaatmaatregel dat vraagt. Overweeg ook de politieke tegenhanger: kosten-baten van maatregelen die op de bovenkant mikken.
3. **PISA-vergelijkbaarheid Nederland 2022.** Eurostat zet geen vlag op wiskunde, maar de sprong 15,8 naar 27,4 is groot en de helling hangt er sterk van af (zonder 2022 en 2025 zou de helling veel lager zijn). Controleer of de OECD voor Nederland een responsvoorbehoud of vergelijkbaarheidsvoorbehoud maakt (door mij niet geverifieerd) en leg het vast in KL-OND-014.
4. **D4-label op de twee meetellende doelen.** Het aandeel early leavers en laag presteren meten uitkomsten, niet "toegang ongeacht achtergrond" (D4). Er is geen beter passend uitkomstdoel. Omdat labels sinds H11.6 alleen informatief zijn, is dit niet blokkerend. Houd het toelichtend in de inventaris.
5. **Groepsindeling en "groepen waar het thema over gaat" (H11.29).** Leeftijd maakt scholieren en studenten grof zichtbaar (0-14 en 15-24), maar leraren, ouders en geboorteland niet. Het kader noemt dat zelf (KL-OND-010 en KL-OND-019) en ronde 1 liet het passeren. Zie structureel punt S3.
6. **Schaalbronnen zonder waarde in het citaat** (verbeterpunt 1 ronde 1, niet gewijzigd). Het citaat bij de schaal is een datasettitel. De vindplaats verwijst nu wel naar `kader.md` paragraaf 6, wat acceptabel is voor afgeleide percentielen.
7. **Placeholders met richting.** `administratieve-lasten-scholen` heeft `richting: lager-beter` en D5 zonder definitie of bron. Weeg H11.20 opnieuw af bij uitwerking: D5 op een meetellend subdoel is toegestaan als het regeldruk direct meet.
8. **Kleine ruis.** `kader.md` noemt methodiek v1.2 (nu v1.3, geen invloed op het kader). `eerdereBreuken` bij `schooluitval-buiten-eu` noemt 2014 en 2019, maar Eurostat zet ook vlaggen op 2006 en 2013. Dat raakt de gebruikte periode (vanaf 2021) niet. Overlap rekenen en lezen: zorg dat de inventaris de factor in `overlapMet` meekrijgt (KL-OND-020).
9. **Vier subthema's als lege schil.** Toegestaan en eerlijk gemarkeerd (les 4). Voor de themascore "Nu" telt na herstel nog steeds geen enkel subthema.

## Gecontroleerde claims

Opnieuw opgehaald op 2026-10-31: Eurostat `sdg_04_40` (wiskunde en lezen, NL-reeks met vlaggen), `edat_lfse_14` (POP, 18-24, NL vanaf 2014), `edat_lfse_02` (NEU27_2020_FOR, NL), CBS `86127NED` (armoede 2024, alle negen leeftijdsgroepen plus de variabeledefinitie), de Leerplichtwet (OND-006, artikel 4b) en de Stcrt 2025, 34596 (OND-028, artikel 2.3). De EU-27-landwaarden uit `kader.md` paragraaf 6 heb ik zelf doorgerekend.

| # | Claim | Resultaat |
|---|---|---|
| 1 | Percentielen EU-27 2025: early leavers 3,84 / 6,0 / 9,85 / 11,24; wiskunde 26,96 / 28,85 / 35,9 / 50,52; lezen 24,2 / 27,85 / 38,45 / 47,78 (27 landen elk, PERCENTILE.INC) | Klopt |
| 2 | NL wiskunde 2003-2025, acht waarden, geen vlag; helling +0,846149; trend 33,9 en 38,2; band 36,0 en 42,4; midden 29,7 | Klopt, H11.23 en H11.27 juist toegepast |
| 3 | NL lezen: vlaggen `b` op 2009 en 2018 (live bevestigd); drie meetjaren na de breuk; midden 38,5; band 54,2 en 69,8 (helling +2,0878) | Klopt, H11.12 juist toegepast |
| 4 | NL early leavers POP: vlaggen `b` op 2014, 2019, 2021; vijf meetjaren; helling +0,60; midden 7,4; band 11,9 en 16,4 | Klopt |
| 5 | NL buiten de EU geboren 2021-2025 (6,5 b / 6,3 / 9,0 / 12,9 / 12,4); helling +1,84; midden 12,9; band 26,2 en 40,0; geen schaal | Klopt, H11.22 juist toegepast |
| 6 | Armoedepercentages per leeftijdsgroep 2024 (2,9 / 4,6 / 4,4 / 3,5 / 3,1 / 3,1 / 1,7 / 1,4 / 1,5) uit `PersonenArmRelatief_22` ("Het percentage personen in arme huishoudens"), dezelfde maat als in de andere kaders | Klopt; geen groep haalt 50%, dus geen kwetsbare leeftijdsgroep (H11.13) |
| 7 | Groepssommen en totaal 18.130.208; grootste groep 14,8%; midden 60,0% van de huishoudens (H11.29) | Klopt (ronde 1 en nu consistent met `kader.json`) |
| 8 | OND-006 artikel 4b: inschrijvingsplicht tot 18 jaar of startkwalificatie; niet het Eurostat-percentage; soort `wet` terecht niet gebruikt (H11.25) | Klopt |
| 9 | OND-028 artikel 2.3: streefcijfers 18.000 en 23.000 nieuwe voortijdig schoolverlaters; andere grootheid, daarom geen `politiekDoel` | Klopt, en lost verbeterpunt 4 uit ronde 1 op (les 6) |
| 10 | OND-002: EU-doel minder dan 15% in 2030 voor laag presteren in lezen, wiskunde en natuurwetenschappen; draagt de richting voor rekenen, lezen en de voorlopige lage-SES-indicator | Klopt; richting `consensus` is gedragen |
| 11 | OND-005: EU-doel minder dan 9% early leavers in 2030; draagt de richting voor `voortijdig-schoolverlaten` en (afgeleid) `schooluitval-buiten-eu` | Klopt |
| 12 | Kosten-subdoel in alle zes subthema's, geen waarde, geen schaal, D8 en D1 sluiten niets uit (H11.1, H11.19) | Klopt |
| 13 | Context-subdoelen (kwalificatieplicht, voorschriften, bevoegdheidseisen, bijzonder onderwijs, tertiair bereik, omroep, cultuuruitgaven), zonder D5 (H11.14, H11.24) | Klopt |
| 14 | H11.30: rekenen en lezen elk meetellend (verschillend vak); `schooluitval-buiten-eu` niet meetellend naast het totaal | Verdedigbaar en transparant (KL-OND-003, KL-OND-020) |
| 15 | H11.21: subdoelen meten alleen wie in het onderwijs zit; toegangslacune KL-OND-021 | Voldoet (kennislacune, punt 20 extra strikt) |
| 16 | Alle bron-ID's in `kader.json` bestaan in `bronnen.json` (29 van 29, geen ongebruikte); alle KL-verwijzingen bestaan; geen em dash; geen sturende woorden | Klopt |

Niet van toepassing in de kaderfase: kwadranten, steelman, spiegelrun, blind scoren en publiekstekst.

## Structurele punten (waarschijnlijk ook in andere thema's)

- **S1. Subthema dat niet goedkeurbaar is door een ontbrekende verdelingsindicator.** Methodiek 4.1 vraagt per subthema een meetellende verdelingsindicator, H11.22 en H11.17 schakelen er bij dunne data een uit. Er is geen regel voor wat een kader moet doen als geen enkel subthema een geldige verdelingsindicator heeft. De eigenaar of hoofdagent moet vastleggen: (a) zoek een andere indicator, (b) publiceer het subthema zonder verdeling met een kennislacune, of (c) lees 4.1 als "verdelingsindicator aanwezig, ook als die tijdelijk niet meetelt". Nu beslist elke toetser dit zelf.
- **S2. "Meetjaren" is afgeleid van het aantal metingen (H11.26) en dat werkt.** De ronde-1-lezing met kalenderjaren is hiermee verholpen. Het blijft nuttig dat het rekenmodel het aantal metingen afdwingt (zelfde opmerking als S3 in ronde 1 over begrenzing).
- **S3. H11.29, "de groepen waar het thema over gaat zichtbaar".** Bij thema's waar de doelgroep geen CBS-dimensie is (leerlingen, leraren, kunstenaars, omroepen), is leeftijd een proxy. De regel zegt niet wat toelaatbaar is als een tweede dimensie dubbel zou tellen. Verwacht dit bij Zorg, Jeugd en Cultuur. Leg vast dat een kennislacune volstaat (zoals hier) of vraag om een tweede dimensie als aparte tabel.
- **S4. Voorbehoud van de brononderhouder bij reeksen zonder vlag.** Eurostat en OECD kunnen een lagere vergelijkbaarheid of responsvoorbehoud melden zonder `b`-vlag. Voeg aan H11.16 toe dat de onderzoeker de methodologische noot van de uitgever leest en die als kennislacune vastlegt als er een voorbehoud staat.
- **S5. Uitkomstmaten die alleen de onderkant meten.** Bij onderwijs (floor) en vergelijkbaar bij zorg (wachttijden) en bestaanszekerheid (armoede) zit de politieke afweging soms ook aan de bovenkant. H11.21 gaat over toegang; een symmetrieregel voor "onder- en bovenkant" ontbreekt.

## Verslag aan de hoofdagent

Kader als geheel afgekeurd (ronde 2): alle vijf blokkerende punten uit ronde 1 zijn opgelost en er zijn geen nieuwe blokkerende fouten, maar geen subthema is goedkeurbaar. Kansengelijkheid en basisvaardigheden missen een meetellende verdelingsindicator (4.1, H11.17), de andere vier zijn lege schillen. Herstelronde 2 vraagt geen correctie, maar nieuwe data of een besluit van de eigenaar (structureel punt S1).
