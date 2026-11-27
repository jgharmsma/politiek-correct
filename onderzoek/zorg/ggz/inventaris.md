# Inventaris Zorg: ggz

Status in `inventaris.json`: concept. Methodiekversie 1.17. Peildatum: 27 november 2026. Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's ZRG-INV-GGZ-001 tot en met ZRG-INV-GGZ-027). Herstelronde H11.54 en les 36.

Afbakening: toegang tot basis- en specialistische ggz (18+), wachtplekken, inkoop, bekostiging, aanspraak, eigen betalingen in de ggz, acute ggz (HIC/IHT), overbrugging en stelselalternatieven voor de ggz. Kandidaatmaatregelen waarvan het hoofddoel buiten dit subthema ligt, staan hier niet (H11.54). Huidig beleid met een hoofddoel buiten het subthema blijft staan met `doelBuitenSubthema` (`m-ggz-richtlijn`, `m-ggz-expertise`). Medisch-specialistische wachttijden buiten de ggz horen bij toegankelijkheid-wachttijden.

Kosten volgens methodiek 4.4: overdrachten (premie, eigen betaling, schuif tussen fondsen, accijns) in `budgettair`; reele zorg, uitvoering en gedragseffect in `kosten`. Les 34: IBO 10a/10b splitsen financiering en gedrag. Een post die voor 2030 afloopt heeft op de horizon 0 (H11.53), zoals de hogekostencompensatie 2027.

## 1. Huidig beleid op de peildatum

Op 27 november 2026 regeert het minderheidskabinet-Jetten (D66, VVD, CDA), minister van VWS is Sophie Hermans. De Tweede Kamer telt 17 fracties: D66 26, VVD 22, PRO 20, PVV 19, CDA 18, JA21 9, FVD 7, Groep-Markuszower 7, BBB 3, ChristenUnie 3, DENK 3, PvdD 3, SGP 3, SP 3, 50PLUS 2, Groep-Keijzer 1, Volt 1. Ggz loopt via Zvw met Treeknorm 4 plus 10 weken en zorgplicht. Het IZA (2022) houdt transfertafels en mentale gezondheidsnetwerken. Het AZWA (8 september 2025) voegt C6 toe (toegankelijkheid ggz, groeipad 6 procent groeps- en hybride behandeling, doel Treeknorm 2028). Op 2 oktober 2026 stuurde het kabinet de Toekomstbrief mentale gezondheid en ggz: groeps- en hybride zorg voorliggend, afschaffen vergoeding niet-gecontracteerde zorg, tijdelijke hogekostencompensatie 2027, budgetbekostiging HIC/IHT per 2028, praktijktoetsen (omzetplafonds, lichte zorg, GEM, regiobudget), richtlijn en expertisecentrum. Kleinere post: uitvoering van de NZa-beleidsregel zorgplicht.

Scorebare huidige maatregelen: `m-iza-mgn`, `m-iza-transfertafels`, `m-iza-overlegtafels`, `m-azwa-c6`, `m-ggz-groep`, `m-ggz-hybride`, `m-ggz-niet-gecontracteerd`, `m-ggz-hkc`, `m-ggz-hic-iht`, `m-ggz-toets-omzetplafond`, `m-ggz-toets-licht`, `m-ggz-toets-gem`, `m-ggz-toets-regio`, `m-ggz-richtlijn`, `m-ggz-expertise`, `m-treeknorm-ggz`, `m-zorgplicht-ggz`.

**VerplichtDoor.** Bij alle maatregelen `null`. Zvw en Treeknorm dwingen niet tot deze concrete instrumenten.

**Meetlat wachtenden-ggz (les 35).** Het meetellende subdoel telt landelijke wachtplekken (slots), niet weken en niet of iemand zorg mist. Extra volume, matching, overbrugging en een wettelijke inkoopplicht kunnen het aantal slots verlagen. Groeps- en hybride zorg, eigen betalingen, aanscherping van de aanspraak, richtlijnen, kennisinfrastructuur en preventie werken vooral op duur, mix of instroom; of het aantal slots daalt is niet zeker. Matching (IZA-transfertafels, CDA-mix, versnelde instroom) kan slots zelfs verhogen als meer mensen op een lijst komen. Dat risico staat in dit verslag; een extra uitkomstmaat (weken of onvervulde behoefte) hoort bij een kaderwijziging, niet in deze inventaris.

**Wat ik niet zeker weet.**
- PVV, FvD, Groep-Markuszower en Groep-Keijzer: geen eigen ggz-wachtinstrument in een geopend programma.
- 50PLUS steunt uitvoering van het AZWA, geen extra ggz-instrument.
- Wettenbank-pagina van de NZa-beleidsregel zorgplicht: in de vorige run geblokkeerd; de brief noemt de beleidsregel.
- Exacte eurobedragen in partijprogramma's: meestal afwezig, daarom geschat met ruime band.
- IBO-pakketten: de inkoophervorming in Tabel 7.1 is 0 euro en geen eigen instrument; die staat als denkrichting A tot E, niet in `p-expert-ibo-neutraal`.
- IZA noemt geen eurobedrag per tafel of centrum; de splitsing van de eerdere 120 mln is een schatting.

## 2. Kandidaatmaatregelen

80 maatregelen.

| ID | Maatregel | Huidig | Kwadrant | Budgettair mln/jaar | Kosten mln/jaar |
|---|---|---|---|---|---|
| `m-iza-mgn` | IZA: mentale gezondheidscentra (netwerken) in de regio | ja | midden / behoudend | 0.0 | 70.0 (17.5 tot 280.0) (geschat) |
| `m-iza-transfertafels` | IZA: regionale transfertafels wachttijden ggz | ja | midden / behoudend | 0.0 | 30.0 (7.5 tot 120.0) (geschat) |
| `m-iza-overlegtafels` | IZA: overlegtafels landelijke hoogcomplexe ggz | ja | midden / behoudend | 0.0 | 20.0 (5.0 tot 80.0) (geschat) |
| `m-azwa-c6` | AZWA C6: toegankelijkheid ggz, verschuiving naar complexe zorg | ja | overheid / midden | 0.0 | 40.0 (10.0 tot 160.0) (geschat) |
| `m-ggz-groep` | Groepsbehandeling voorliggend in de ggz | ja | midden / vernieuwend | 0.0 | 20.0 (5.0 tot 80.0) (geschat) |
| `m-ggz-hybride` | Hybride behandeling voorliggend in de ggz | ja | midden / vernieuwend | 0.0 | 20.0 (5.0 tot 80.0) (geschat) |
| `m-ggz-niet-gecontracteerd` | Afschaffen vergoeding van niet-gecontracteerde ggz | ja | overheid / vernieuwend | -50.0 (-200.0 tot -12.5) | 25.0 (6.25 tot 100.0) (geschat) |
| `m-ggz-hkc` | Tijdelijke verruiming hogekostencompensatie ggz 2027 | ja | overheid / midden | 0.0 | 0.0 (geschat) |
| `m-ggz-hic-iht` | Budgetbekostiging HIC en IHT met inkoop in representatie per 2028 | ja | overheid / vernieuwend | 90.0 (22.5 tot 360.0) | 90.0 (22.5 tot 360.0) (geschat) |
| `m-ggz-toets-omzetplafond` | Praktijktoets werken zonder omzetplafonds in acute ggz en beveiligde bedden | ja | overheid / vernieuwend | 30.0 (7.5 tot 120.0) | 40.0 (10.0 tot 160.0) (geschat) |
| `m-ggz-toets-licht` | Praktijktoets datagedreven behandelaanbod lichte zorgvragen | ja | midden / vernieuwend | 10.0 (2.5 tot 40.0) | 15.0 (3.75 tot 60.0) (geschat) |
| `m-ggz-toets-gem` | Praktijktoets Ecosysteem Mentale Gezondheid (GEM) | ja | overheid / vernieuwend | 25.0 (6.25 tot 100.0) | 25.0 (6.25 tot 100.0) (geschat) |
| `m-ggz-toets-regio` | Praktijktoets vrijwillig regiobudget | ja | overheid / vernieuwend | 20.0 (5.0 tot 80.0) | 20.0 (5.0 tot 80.0) (geschat) |
| `m-ggz-richtlijn` | Richtlijn Mentale Gezondheid | ja | overheid / behoudend | 1.7 (0.85 tot 3.4) | 1.7 (0.85 tot 3.4) (bron) |
| `m-ggz-expertise` | Expertisecentrum Mentale Gezondheid Trimbos | ja | overheid / behoudend | 4.0 (2.0 tot 8.0) | 4.0 (2.0 tot 8.0) (bron) |
| `m-treeknorm-ggz` | Treeknormen ggz als veldnorm (4 plus 10 weken) | ja | midden / behoudend | 0.0 | 5.0 (1.25 tot 20.0) (geschat) |
| `m-zorgplicht-ggz` | Zorgplicht zorgverzekeraars bij ggz, inclusief bemiddeling | ja | overheid / behoudend | 0.0 | 30.0 (7.5 tot 120.0) (geschat) |
| `m-ibo-09` | Passende behandelduur basis-ggz in richtlijnen | nee | midden / behoudend | 0.0 | 5.0 (1.25 tot 20.0) (geschat) |
| `m-ibo-10a` | Eigen bijdrage maximaal 100 euro per jaar in de basis-ggz | nee | markt / behoudend | -75.0 (-150.0 tot -37.5) | -54.0 (-108.0 tot -27.0) (geschat) |
| `m-ibo-10b` | Eigen bijdrage maximaal 350 euro per jaar in basis- en specialistische ggz | nee | markt / behoudend | -200.0 (-400.0 tot -100.0) | -23.0 (-46.0 tot -11.5) (geschat) |
| `m-ibo-11` | Aanspraak basis-ggz als fysiotherapie (beperkte sessies) | nee | markt / vernieuwend | -150.0 (-600.0 tot -37.5) | -70.0 (-280.0 tot -17.5) (geschat) |
| `m-ibo-12` | Verscherpen van de Zvw-aanspraak ggz (zorgvraagtype 1 en 2 eruit) | nee | overheid / vernieuwend | -80.0 (-160.0 tot -40.0) | -48.0 (-96.0 tot -24.0) (geschat) |
| `m-ibo-13` | Zorgprofiel ggz-wonen 1 uit de Wlz | nee | overheid / vernieuwend | -35.0 (-140.0 tot -8.75) | 8.0 (2.0 tot 32.0) (geschat) |
| `m-ibo-14` | Tijdelijke Wlz-indicaties ggz-wonen | nee | overheid / midden | 0.0 | 15.0 (3.75 tot 60.0) (geschat) |
| `m-ibo-15` | Hele ggz uit de Wlz | nee | overheid / vernieuwend | -380.0 (-760.0 tot -190.0) | 40.0 (20.0 tot 80.0) (geschat) |
| `m-ibo-16` | Wettelijk verankeren laagdrempelige steunpunten | nee | overheid / vernieuwend | 114.5 (57.25 tot 229.0) | 114.5 (57.25 tot 229.0) (bron) |
| `m-ibo-17` | Totstandkoming e-communities | nee | midden / vernieuwend | 2.0 (1.0 tot 4.0) | 2.0 (1.0 tot 4.0) (bron) |
| `m-ibo-18` | Faciliteren van AI-ondersteuning in de ggz | nee | midden / vernieuwend | 0.0 | 2.0 (0.5 tot 8.0) (geschat) |
| `m-ibo-19` | Groepsbehandeling volledig voorliggend (IBO) | nee | midden / vernieuwend | -200.0 (-400.0 tot -100.0) | -200.0 (-400.0 tot -100.0) (bron) |
| `m-ibo-20` | Hybride zorg volledig voorliggend (IBO) | nee | midden / vernieuwend | -100.0 (-200.0 tot -50.0) | -100.0 (-200.0 tot -50.0) (bron) |
| `m-ibo-21` | Verplichte deelname professionals aan ANW- en crisisdiensten | nee | overheid / vernieuwend | 0.0 | 10.0 (2.5 tot 40.0) (geschat) |
| `m-ibo-22` | Regionale spreiding van opleidingsplekken ggz | nee | overheid / midden | 0.0 | 8.0 (2.0 tot 32.0) (geschat) |
| `m-ibo-23` | Bevorderen zorgcontractering in de ggz | nee | overheid / midden | -30.0 (-120.0 tot -7.5) | 10.0 (2.5 tot 40.0) (geschat) |
| `m-ibo-24` | Transparantieladder kwaliteit ggz | nee | midden / vernieuwend | 0.0 | 8.0 (2.0 tot 32.0) (geschat) |
| `m-ibo-25` | Tarieven ggz differentieren naar zorgvraagtype | nee | markt / vernieuwend | 0.0 | 15.0 (3.75 tot 60.0) (geschat) |
| `m-ibo-26` | Schuif groei van andere Zvw-sectoren naar ggz via akkoorden | nee | overheid / midden | 0.0 | 20.0 (5.0 tot 80.0) (geschat) |
| `m-ibo-27` | Impuls kwaliteit en beschikbaarheid HIC/IHT 22,5 procent | nee | overheid / behoudend | 155.0 (77.5 tot 310.0) | 155.0 (77.5 tot 310.0) (bron) |
| `m-ibo-28a` | Overdrachtsgesprek ggz, sociaal domein en huisarts | nee | midden / behoudend | 19.0 (9.5 tot 38.0) | 19.0 (9.5 tot 38.0) (bron) |
| `m-ibo-28b` | Uitbreiden van het verkennend gesprek | nee | midden / behoudend | 5.4 (2.7 tot 10.8) | 5.4 (2.7 tot 10.8) (bron) |
| `m-ibo-28c` | Strippenkaart of waakvlamcontact na ggz-behandeling | nee | overheid / vernieuwend | 160.0 (80.0 tot 320.0) | 160.0 (80.0 tot 320.0) (bron) |
| `m-ibo-28d` | Versnelde instroom in de ggz | nee | midden / midden | 0.0 | 8.0 (2.0 tot 32.0) (geschat) |
| `m-ibo-28e` | Versterken consultatie ggz door huisarts en sociaal domein | nee | midden / behoudend | 40.0 (20.0 tot 80.0) | 40.0 (20.0 tot 80.0) (bron) |
| `m-ibo-29` | Gezinsgericht werken | nee | overheid / vernieuwend | 39.0 (19.5 tot 78.0) | 39.0 (19.5 tot 78.0) (bron) |
| `m-ibo-30` | Toerusting instellingen op clienten met hoog veiligheidsrisico | nee | overheid / behoudend | 0.0 | 5.0 (1.25 tot 20.0) (geschat) |
| `m-ibo-31` | Wlz-indicatie als levensloopaanpak aan de criteria voldoet | nee | overheid / behoudend | 3.0 (1.5 tot 6.0) | 3.0 (1.5 tot 6.0) (bron) |
| `m-ibo-32` | Landelijke uitbreiding regionale afspraken bij complexe zorgvraag | nee | midden / midden | 0.0 | 4.0 (1.0 tot 16.0) (geschat) |
| `m-ibo-34` | Experiment regionale domeinoverstijgende populatiebekostiging | nee | overheid / vernieuwend | 0.0 | 15.0 (3.75 tot 60.0) (geschat) |
| `m-ibo-35` | Versterken samenwerking arbozorg en ggz | nee | midden / midden | 0.0 | 3.0 (0.75 tot 12.0) (geschat) |
| `m-ibo-36` | Onderzoek IPS bij veelvoorkomende enkelvoudige aandoeningen | nee | overheid / behoudend | 8.5 (4.25 tot 17.0) | 8.5 (4.25 tot 17.0) (bron) |
| `m-ibo-37` | Doeluitbreiding IPS naar jongeren | nee | overheid / vernieuwend | 10.4 (5.2 tot 20.8) | 10.4 (5.2 tot 20.8) (bron) |
| `m-ibo-A` | Centrale inkoop zonder concurrentie voor ernstige psychische problematiek | nee | overheid / vernieuwend | 0.0 | 80.0 (20.0 tot 320.0) (geschat) |
| `m-ibo-B` | Regionale volksverzekering voor de hele ggz | nee | overheid / vernieuwend | 0.0 | 200.0 (50.0 tot 800.0) (geschat) |
| `m-ibo-C` | Mentale gezondheidsketen in regie van GGD+ | nee | overheid / vernieuwend | 0.0 | 120.0 (30.0 tot 480.0) (geschat) |
| `m-ibo-D` | Lichte ggz overhevelen naar de Wmo | nee | overheid / vernieuwend | 0.0 | 60.0 (15.0 tot 240.0) (geschat) |
| `m-ibo-E` | Mentale Gezondheidsnetwerken als enige toegang | nee | overheid / vernieuwend | 0.0 | 50.0 (12.5 tot 200.0) (geschat) |
| `m-zik-41-wmo` | Eerstelijns ggz naar de Wmo | nee | overheid / vernieuwend | 0.0 | 5.0 (2.5 tot 10.0) (bron) |
| `m-zik-41-centraal` | Landelijke coordinatie van specialistische ggz | nee | overheid / vernieuwend | 0.0 | 60.0 (30.0 tot 120.0) (bron) |
| `m-zik-41-bonus` | Bonus-malus bij verwijzing naar complexe ggz | nee | markt / vernieuwend | 0.0 | 45.0 (22.5 tot 90.0) (bron) |
| `m-zik-42` | Terugdraaien ambulantisering in de ggz | nee | overheid / behoudend | 500.0 (250.0 tot 1000.0) | 500.0 (250.0 tot 1000.0) (bron) |
| `m-pro-ggz-wacht` | Investering in het terugdringen van ggz-wachtlijsten | nee | overheid / behoudend | 250.0 (62.5 tot 1000.0) | 250.0 (62.5 tot 1000.0) (geschat) |
| `m-pro-ggz-crisis` | Uitbreiden van plaatsen in de crisisopvang | nee | overheid / behoudend | 150.0 (37.5 tot 600.0) | 150.0 (37.5 tot 600.0) (geschat) |
| `m-pro-ggz-bekostiging` | Afspraken over bekostiging en minder marktwerking in de ggz | nee | overheid / vernieuwend | 0.0 | 40.0 (10.0 tot 160.0) (geschat) |
| `m-vvd-ggz-prioriteit` | Voorrang in de ggz voor wie het meest nodig heeft | nee | midden / behoudend | 20.0 (5.0 tot 80.0) | 40.0 (10.0 tot 160.0) (geschat) |
| `m-d66-ggz-wacht` | Ggz-wachtlijsten verkorten | nee | overheid / midden | 250.0 (62.5 tot 1000.0) | 250.0 (62.5 tot 1000.0) (geschat) |
| `m-d66-ggz-overbrug` | Overbruggingszorg tijdens ggz-wacht | nee | overheid / vernieuwend | 80.0 (20.0 tot 320.0) | 80.0 (20.0 tot 320.0) (geschat) |
| `m-cda-ggz-bemiddeling` | Wachtlijstbemiddeling en mix van lichte en zware ggz-patienten | nee | midden / midden | 20.0 (5.0 tot 80.0) | 40.0 (10.0 tot 160.0) (geschat) |
| `m-cda-ggz-intra` | Meer intramurale capaciteit in ggz-instellingen | nee | overheid / behoudend | 300.0 (75.0 tot 1200.0) | 300.0 (75.0 tot 1200.0) (geschat) |
| `m-sp-ggz-capaciteit` | Ggz-opnameplekken en ambulante teams per regio | nee | overheid / behoudend | 500.0 (125.0 tot 2000.0) | 500.0 (125.0 tot 2000.0) (geschat) |
| `m-cu-poh-ggz` | Meer praktijkondersteuners ggz bij de huisarts | nee | midden / behoudend | 80.0 (20.0 tot 320.0) | 80.0 (20.0 tot 320.0) (geschat) |
| `m-ja21-ggz-capaciteit` | Extra financiering ggz-capaciteit voor zware psychiatrie | nee | overheid / behoudend | 200.0 (50.0 tot 800.0) | 200.0 (50.0 tot 800.0) (geschat) |
| `m-pvdd-ggz-opleiding` | Opleiding, omscholing en loondienst in de ggz | nee | overheid / midden | 120.0 (30.0 tot 480.0) | 120.0 (30.0 tot 480.0) (geschat) |
| `m-pvdd-ggz-overbrug` | Overbruggingszorg inclusief digitale ggz | nee | midden / vernieuwend | 90.0 (22.5 tot 360.0) | 90.0 (22.5 tot 360.0) (geschat) |
| `m-denk-ggz-wacht` | Investering in de ggz om wachtlijsten terug te dringen | nee | overheid / behoudend | 200.0 (50.0 tot 800.0) | 200.0 (50.0 tot 800.0) (geschat) |
| `m-sgp-ggz-wacht` | Extra middelen ggz-wachttijden met voorrang voor de ernstigste problemen | nee | overheid / behoudend | 180.0 (45.0 tot 720.0) | 180.0 (45.0 tot 720.0) (geschat) |
| `m-sgp-ggz-anw` | Psychiaters in avond-, nacht- en weekenddiensten | nee | overheid / behoudend | 0.0 | 10.0 (2.5 tot 40.0) (geschat) |
| `m-volt-ggz-wacht` | Bezuinigingen op de ggz terugdraaien en wachtlijsten korten | nee | overheid / behoudend | 300.0 (75.0 tot 1200.0) | 300.0 (75.0 tot 1200.0) (geschat) |
| `m-volt-ggz-gratis25` | Ggz tot 25 jaar zonder eigen betaling | nee | overheid / vernieuwend | 150.0 (37.5 tot 600.0) | 20.0 (5.0 tot 80.0) (geschat) |
| `m-bbb-ggz-markt` | Herbeoordelen marktwerking ggz zodat complexe zorg niet wordt ontmoedigd | nee | overheid / midden | 0.0 | 30.0 (7.5 tot 120.0) (geschat) |
| `m-ai-treeknorm-inkoop` | Wettelijk recht op ingekochte ggz na overschrijding van de Treeknorm | nee | markt / vernieuwend | 250.0 (62.5 tot 1000.0) | 250.0 (62.5 tot 1000.0) (geschat) |
| `m-ai-wacht-sociaal` | Ambtshalve doorverwijzing naar gefinancierd sociaal aanbod na 4 weken aanmeldwacht | nee | overheid / vernieuwend | 90.0 (22.5 tot 360.0) | 90.0 (22.5 tot 360.0) (geschat) |

## 3. Verkenning en ideeënregister

IBO-opties waarvan het hoofddoel bij ggz-toegang hoort, plus denkrichtingen A tot E, drie IBO-pakketten (ingekort tot dit subthema) en twee AI-ideeën uit `verkenning.json` zijn opgenomen.

- o-ggz-09 tot o-ggz-37 (minus 33): `m-ibo-09` tot `m-ibo-37` zonder `m-ibo-33`; 10 en 28 gesplitst per instrument.
- o-ggz-A tot o-ggz-E: `m-ibo-A` tot `m-ibo-E`.
- o-ggz-p-neutraal / investering / besparing: pakketten `p-expert-ibo-*`, zonder VOORKOMEN-opties en zonder woonplekken.
- o-ggz-ai-01: `m-ai-treeknorm-inkoop`. o-ggz-ai-02: `m-ai-wacht-sociaal`.
- ZiK 41 (drie instrumenten) en 42 als expertbron naast het IBO.

Ideeënregister: IDEE-0007 opgenomen als `m-ibo-B`, status `in-inventaris`. Geen ander idee met subthema ggz of thema zorg en status `nieuw`.

## 4. Expertpakketten

- `p-expert-ibo-neutraal`: IBO Tabel 7.1, alleen opties bij dit subthema. Eruit: 1, 2, 3, 4, 5a, 5b, 5c, 6a, 6c. Weggelaten pakketonderdeel zonder instrument: hervorming van de inkoop voor mensen met ernstige psychische problemen (0 mln). Geen exacte reproductie van Tabel 7.1.
- `p-expert-ibo-investering`: Tabel 7.3 minus dezelfde VOORKOMEN-opties, minus 8 (schoolaanpak) en 33 (woonplekken). Erin blijft onder meer 26 en 28c.
- `p-expert-ibo-besparing`: Tabel 7.5 minus 3, 4, 5b, 5c, 6a, 6c. Erin blijft onder meer 10b en 15.
- `p-expert-zik-41`: ZiK maatregel 41 als drie instrumenten.

Overige pakketten (`p-huidig-kabinet`, `p-huidig-okt2026`, `p-capaciteit`, `p-prioriteren`, `p-stelsel-B`, `p-eerstelijn-overbrug`) zijn combinaties van de onderzoeker, geen extra expertlabel.

## 5. Verwijderd onder H11.54 (kandidaat, hoofddoel buiten ggz)

Huidig beleid `m-ggz-richtlijn` en `m-ggz-expertise` blijven staan met `doelBuitenSubthema` (zorg/preventie).

| ID | Hoort bij | Reden |
|---|---|---|
| `m-ibo-01` | zorg/preventie | Kennisinfrastructuur voor mentale gezondheid, bouwblok VOORKOMEN. |
| `m-ibo-02` | zorg/preventie | Mentale gezondheid lokaal verankeren, preventie. |
| `m-ibo-03` | zorg/preventie | IBO-variant richtlijn mentaal gezond blijven. |
| `m-ibo-04` | zorg/preventie | Signalering geldzorgen in huisarts- en geboortezorg. |
| `m-ibo-05a` | zorg/preventie | Lokale verslavingspreventie. |
| `m-ibo-05b` | zorg/preventie | Alcohol van 6 procent of meer alleen via slijterijen. |
| `m-ibo-05c` | zorg/preventie | Alcoholaccijns plus 50 procent. |
| `m-ibo-05d` | zorg/preventie | Preventie van gameverslaving. |
| `m-ibo-06a` | zorg/preventie | Bindende leeftijdsgrens sociale media. |
| `m-ibo-06b` | zorg/preventie | Reguleren verslavende elementen sociale media. |
| `m-ibo-06c` | onderwijs | Bindend smartphoneverbod op scholen. |
| `m-ibo-06d` | zorg/preventie | Ouderlijke toestemming bij verkoop smartphones onder 16. |
| `m-ibo-07` | onderwijs/basisvaardigheden | Digitale geletterdheid via onderwijs. |
| `m-ibo-08` | zorg/preventie | Structurele aanpak mentale gezondheid op scholen. |
| `m-ibo-33` | wonen (dakloosheid / sociale huur) | Passende woonplekken voor uitstroom uit ggz. |
| `m-d66-ggz-opleiding` | jeugd-gezin/jeugdzorg | KiK D66_168 noemt jeugdzorg en ggz zonder verdeling van de 0,2 mld; hoofddoel niet aantoonbaar dit subthema. |

`m-denk-ggz-wacht` blijft als ggz-wachtinvestering; het jeugdzorgdeel uit dezelfde zin hoort bij jeugd-gezin/jeugdzorg en is hier niet als aparte maatregel opgenomen.

## 6. Les 36 (een instrument per maatregel)

- `m-iza-mgn` is gesplitst in `m-iza-mgn` (mentale gezondheidscentra/netwerken, inclusief de 50.000-patientenwerkwijze als volume van dit instrument), `m-iza-transfertafels` en `m-iza-overlegtafels`.
- `m-pro-ggz-wacht` is gesplitst in wachtlijstinvestering en `m-pro-ggz-crisis`.
- Overig gecontroleerd en niet gesplitst: HIC/IHT als één bekostigingsinstrument in de Toekomstbrief; IBO 10b als één eigen-bijdrage-fiche; CDA-bemiddeling plus mix als dezelfde inkoopsturing; SP opnameplekken en ambulante teams als één regionale capaciteitsnorm in één programmazin; ZiK 41 stond al in drie instrumenten.

## 7. Kwadranten

Gedekt: overheid/behoudend (capaciteit, intramurale plekken, POH-ggz), overheid/vernieuwend (stelsel A tot E, praktijktoetsen, aanspraak), markt/behoudend (eigen bijdrage 10a/10b), markt/vernieuwend (bonus-malus, wettelijke inkoopplicht), midden (IZA-centra en tafels, groeps/hybride groeipad, CDA-bemiddeling). De IBO-accijnsoptie 5c is verwijderd (hoort bij preventie); markt/behoudend blijft via 10a/10b.

## 8. Twijfel en niet gevonden

- Gratis Nederlandse raming van een wettelijke 18-wekeninkoopplicht in de ggz: niet gevonden (NAO Engeland wel geopend in de vorige run).
- PVV- en FvD-programma 2025: geen ggz-wachtzin gevonden.
- NZa-beleidsregeltekst op wetten.overheid.nl: Anubis-blokkade in de vorige run; citaat uit de Kamerbrief.
- KiK-fichebestand als open data: niet geopend; alleen het PDF-rapport (D66_168). D66_168 is onder H11.54 verwijderd.
- IZA: geen splitsing van transformatiemiddelen naar centrum, transfertafel en overlegtafel gevonden.
