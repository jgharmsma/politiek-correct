# Inventaris Wonen: koopmarkt en starters

Status in `inventaris.json`: goedgekeurd. Dat veld is in deze ronde niet gewijzigd. Methodiekversie 1.14. Peildatum: 31 oktober 2026. Horizonboeking v1.10, 2 november 2026: kosten en budgettair zijn het gemiddelde van 2030 en 2035. Dezelfde dag, H11.52d-e: per kandidaatmaatregel staat de verhouding tot het huidige beleid in `zelfdeAlsSchrappen` of `vervangt`, of in geen van beide. Onderzoeker: pc-onderzoeker (modus inventaris, herstelronde 1, daarna horizon, daarna deze afbakening, daarna de kostenronde onder 1.12, daarna herstel na `inventaris.toets-3.md`, daarna herstel na `inventaris.toets-4.md`, daarna herstel na `dossier.toets-4.md` onder methodiek 1.14). Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's WON-1401 tot en met WON-1428, WON-1451 tot en met WON-1455, WON-V112-KOOP-001 tot en met WON-V112-KOOP-006, WON-V112-KOOP-H01 tot en met WON-V112-KOOP-H04, en WON-V112-KOOP-R01, nog samen te voegen met `../bronnen.json`).

Afbakening: instrumenten die de koopprijs ten opzichte van het inkomen raken, de fiscale behandeling van de eigen woning, de overdrachtsbelasting, de leennormen, en subsidies of rechten die specifiek voor kopers of starters gelden. Het aanbod (envelop, betaalmix, btw 9 procent, verkoop door corporaties als algemene bevoegdheid) staat in de inventaris woningbouw-aanbod. Huurprijsregulering en de woontoeslag staan in de inventaris betaalbaarheid-huur. De subdoelen overbelasting van jongeren en lage inkomens, en de verhouding prijs-inkomen, worden hier niet gescoord.

Kosten volgens methodiek 4.4, in miljoen euro per jaar (positief = kost geld):

- `budgettair`: effect op de overheidsbegroting, inclusief belastingderving, belastingopbrengst en publieke uitvoeringsuitgaven. Alleen voor dekking en het begrotingsoverzicht.
- `kosten`: maatschappelijke kosten. Extra overheidsuitgaven plus verplichte private kosten, min besparingen. Belastingen, premies en toeslagen zijn overdrachten en tellen niet in `kosten`.
- `kostenStatus`: `bron` als het bedrag uit een geopende bron volgt, `geschat` als de orde is geschat. Onder methodiek 1.12 is `onbekend` niet toegestaan (4.4). Bij een geschat volume is laag hoogstens een kwart en hoog minstens vier keer de centrale waarde. Bij een bekend volume en een geschatte prijs is dat hoogstens de helft en minstens het dubbele. Een negatief bedrag houdt een band van hetzelfde teken. Nieuwe uurprijzen rekenen met 80.000 euro per fte-jaar gedeeld door 1.600 uur, dus 50 euro per uur.
- Een fiscale nul is alleen de marginale uitvoering, en alleen als de gedeelde uitvoering aantoonbaar elders staat. Geen bedrag in een fiche bewijst die nul niet.
- `kosten` en `budgettair` zijn het gemiddelde jaarbedrag van 2030 en 2035 (H11.53). De band is onzekerheid, geen kaspad. Een regeling die voor 2030 afloopt, of waarvan de voortzetting niet in dezelfde maatregel zit, staat op de horizon op 0. Waar 2030 en 2035 allebei in de bron staan, zijn laag en hoog gelijk aan dat gemiddelde. De half-dubbel-regel geldt bij een schatting zonder bronpad. Waar de bron een structureel plafond of een peiljaar heeft, blijft de band daarbinnen.
- Twee boekingsbases blijven naast elkaar en worden niet opgeteld. Tabel 13 is het niveau van lopend beleid in 2027 en is naar de horizon omgezet. Een KiK-bedrag is de mutatie in 2030 tegenover het basispad van oktober 2025, gemiddeld met 2035.

## 1. Huidig en aangekondigd beleid op de peildatum

Op 31 oktober 2026 regeert het minderheidskabinet-Jetten (D66, VVD, CDA). De Tweede Kamer telt 17 fracties (WON-1410). Het coalitieakkoord laat de fiscale behandeling van de eigen woning ongewijzigd (WON-1401). Tabel 13 van de begroting VRO 2027 geeft het budgettair belang op transactiebasis, in miljoen euro (WON-1402):

- Hypotheekrenteaftrek: 12.123 in 2027. De uitvoering van de hele eigenwoningregeling staat één keer bij `m-hra-huidig`, niet in dit bedrag.
- Aftrek financieringskosten eigen woning: 769 in 2027 (`m-financieringskosten-aftrek`). Buiten de 12.123.
- Aftrek erfpacht, opstal en beklemming: 39 in 2027 (`m-erfpacht-aftrek`).
- Aftrek rente en kosten van een restschuld: 3 in 2027 (`m-restschuld-renteaftrek`).
- Eigenwoningforfait: min 3.412 in 2027. Standaardtarief 0,35 procent (`m-ewf-huidig`).
- Resterende Wet Hillen: 297 in 2027 (`m-hillen-rest`).
- Startersvrijstelling overdrachtsbelasting: 804 in 2027, tot 555.000 euro, 18 tot 35 jaar, eenmalig, zelfbewoning (`m-startersvrijstelling`).
- Verlaagd tarief 2 procent: 5.279 in 2027 (`m-ovb-2`). De geschatte uitvoering van de hele overdrachtsbelasting staat bij `m-ovb-naar-7`, omdat het algemene tarief blijft als alleen het 2-procenttarief wegvalt.
- Vrijstelling terugkoop woningen onder voorwaarden: 41 (`m-ovb-terugkoop`).
- Algemeen woningtarief van 8 naar 7 procent per 1 januari 2027 (`m-ovb-naar-7`). Het effect van één procentpunt is een schatting: midden 140, plus 2 uitvoering, samen 142 (band 71 tot 286).

Het Nationaal Fonds Betaalbare Koopwoningen loopt door tot en met 2034. In 2030 staat 25 miljoen, in 2035 niets. Horizonbedrag 12,5 miljoen per jaar (`m-nfbk`). De resterende 64 miljoen in het fonds is een voorraad en is niet opgeteld.

De leennormen 2026 laten iets meer lenen, in lijn met de verwachte loonstijging (WON-1409). De wijzigingsregeling zegt dat het bijwerken van de ICT binnen het bestaande onderhoud valt: 1.100 euro per aanbieder per jaar, 20 uur maal 55 euro (WON-1452). Die post is `m-leennormen`. Burgers hebben aan deze wijziging geen extra regeldruk. De NHG staat apart (`m-nhg`): grens 470.000 euro in 2026 en 500.000 euro in 2027, premie 0,4 procent betaald door de koper. Vanaf 2027 rekent NHG bij grondgebonden woningen met label E, F of G standaard 20.000 euro extra financiering voor verduurzaming, en weegt het verwachte funderingsherstel mee (WON-1408). De maatschappelijke kosten zijn de exploitatiekosten, 20 miljoen euro per jaar (band 5 tot 80). De achtervangvergoeding is een ontvangst: 91 miljoen in 2024 bij 0,3 procentpunt, vanaf 2025 0,2 procentpunt, horizon min 60,7 miljoen (band min 242,8 tot min 15,2). Geen afbouw: de premie geldt per aankoop, en een lopende garantie loopt contractueel door als er geen nieuwe garanties meer bijkomen (H11.55). De dekking staat op de twee standaarddekkingen, zoals in de goedgekeurde versie. De ontvangst is geen dekking van een uitgave.

Gemeenten kunnen sinds 1 januari 2022 een opkoopbescherming instellen. Ongeveer 70 gemeenten hebben haar gebruikt (WON-1454). Dat is het geldende instrument (`m-opkoop-lokaal`). Het kabinet heeft aangekondigd het doel te beperken tot leefbaarheid, met een onderbouwing per wijk en een verkende WOZ-bovengrens op het gemeentelijk gemiddelde. Een wetsvoorstel moet eind 2026 in consultatie. Dat is een andere variant dan behoud, landelijke uitbreiding of afschaffing (`m-opkoop-leefbaarheid`). De Kamerbrief van 16 oktober 2026 (2026D51973) is als docx geopend. Het bronscript leest geen docx. Het nieuwsbericht van 15 oktober 2026 bevat dezelfde aankondiging.

Een doorstroombank of doorstroomhypotheek staat in het coalitieakkoord (WON-1401). Uitwerking en budget ontbreken. De aankondiging hoort bij het huidige en aangekondigde beleid (`m-doorstroomhypotheek`). Scenario: een garantie zonder rentesubsidie, 5.000 contracten per jaar, kosten en budgettair 2 miljoen (band 0,5 tot 10). Het hoge uiteinde is een benoemde rentesteun van 10 miljoen.

In tabel 13 staan ook de kamerverhuurvrijstelling (7 miljoen in 2027) en een vrijstelling voor overdracht van DAEB-vastgoed tussen corporaties (27 miljoen). Die horen bij huur en bij het aanbod, niet bij deze koopinventaris.

## 2. Kandidaatmaatregelen

53 maatregelen, waarvan 16 huidig of aangekondigd beleid (`onderdeelHuidigBeleid: true`). Herkomst: kabinet en coalitieakkoord, de fracties met zetels die een programma of een KiK-fiche hebben, CPB en PBL (Keuzes in Kaart 2027-2030 en Kansrijk woonbeleid 2016 en de update van juni 2020), het IBO Huursector en het IBO Vermogensverdeling, het EIB (april 2025), SEO (evaluatie eigenwoningregeling, 2019) en een gemeentelijke vergelijking uit Hengelo (2022). AFM en DNB en de Afdeling advisering van de Raad van State zijn context bij de leennormen en de startersvrijstelling. Zij zijn niet de indiener van een maatregel of een pakket.

KiK-fiches van Volt over de eigen woning (Volt_118_b, Volt_119, Volt_290 en Volt_120) staan apart en worden in tabel 13.9.2 opgeteld. Zij zijn geen onderling vervangende varianten. Het pakket `p-volt-snel` bevat ze samen. Het oude pakket dat box 3 als vervanger van de andere twee boekte, is verwijderd.

De tabel toont het gemiddelde van 2030 en 2035 (H11.53).

| ID | Maatregel | Huidig of aangekondigd | Budgettair mln/jaar | Maatschappelijk mln/jaar |
|---|---|---|---|---|
| `m-hra-huidig` | Hypotheekrenteaftrek | ja | 12127 (6063,5 tot 24256) | 10 (5 tot 25), geschat |
| `m-ewf-huidig` | Eigenwoningforfait 0,35 procent | ja | -3412 (-6824 tot -1706) | 0, uitvoering bij de aftrek |
| `m-hillen-rest` | Resterende Wet Hillen | ja | 219,214 (84,75 tot 297) | 0, uitvoering bij de aftrek |
| `m-financieringskosten-aftrek` | Aftrek financieringskosten | ja | 769 (384,5 tot 1538) | 0, uitvoering bij de aftrek |
| `m-erfpacht-aftrek` | Aftrek erfpacht, opstal en beklemming | ja | 39 (19,5 tot 78) | 0, uitvoering bij de aftrek |
| `m-restschuld-renteaftrek` | Aftrek restschuldrente | ja | 3 (0 tot 6) | 0, uitvoering bij de aftrek |
| `m-startersvrijstelling` | Startersvrijstelling tot 555.000 euro | ja | 804 (402 tot 1608) | 0, uitvoering bij `m-ovb-naar-7` |
| `m-ovb-2` | Verlaagd tarief 2 procent | ja | 5279 (2639,5 tot 10558) | 0, uitvoering bij `m-ovb-naar-7` |
| `m-ovb-terugkoop` | Vrijstelling terugkoop | ja | 41 (20,5 tot 82) | 0, uitvoering bij `m-ovb-naar-7` |
| `m-ovb-naar-7` | Algemeen tarief van 8 naar 7 procent | ja | 142 (71 tot 286), schatting | 2 (1 tot 6), geschat |
| `m-nfbk` | Koopfonds, 25 in 2030 en 0 in 2035 | ja | 12,5 | 12,5, bron |
| `m-leennormen` | Jaarlijkse leennormen | ja | 0 | 0,09 (0,02 tot 0,50), geschat |
| `m-nhg` | NHG-grens en voorwaarden 2027 | ja | -60,7 (-242,8 tot -15,2), geschat | 20 (5 tot 80), geschat |
| `m-opkoop-lokaal` | Gemeentelijke opkoopbescherming | ja | 5 (1 tot 15), geschat | 5 (1 tot 15), geschat |
| `m-opkoop-leefbaarheid` | Beperking tot leefbaarheid en WOZ-grens | ja, aangekondigd | 1 (0,5 tot 4), geschat | 1 (0,5 tot 4), geschat |
| `m-doorstroomhypotheek` | Doorstroomhypotheek of doorstroombank | ja, aangekondigd | 2 (0,5 tot 10), geschat | 2 (0,5 tot 10), geschat |
| `m-hra-12-gl` | Aftrek in twaalf jaar uitfaseren (GL-PvdA) | nee | -7511,5 (-9499,5 tot -4197) | 1 (0,5 tot 3), geschat |
| `m-hra-12-d66` | Aftrek in twaalf jaar uitfaseren (D66) | nee | -7992,75 (-9849,5 tot -4897) | 1 (0,5 tot 3), geschat |
| `m-hra-30-cda` | Aftrek in dertig jaar uitfaseren (CDA) | nee | -3034,632 (-8249,5 tot -1797) | 1 (0,5 tot 3), geschat |
| `m-hra-15-cu` | Aftrek in vijftien jaar uitfaseren (ChristenUnie) | nee | -6580,818 (-9199,5 tot -4397) | 1 (0,5 tot 3), geschat |
| `m-hra-4-volt` | Aftrek in vier jaar afschaffen (Volt_118_b) | nee | -14999 (-15999,5 tot -14997) | 1 (0,5 tot 3), geschat |
| `m-hra-600-sp` | Afbouw boven 600.000 euro (SP) | nee | -5500 (-6000 tot -5000) | 0, uitvoering bij de aftrek |
| `m-hra-nhg-pvdd` | Afbouw boven de NHG-grens (PvdD) | nee | -986 (-3944 tot -246,5), geschat | 0, uitvoering bij de aftrek |
| `m-hra-ultrarijk-denk` | Aftrek weg voor ultrarijken (DENK) | nee | -606 (-2424 tot -151,5), geschat | 0, uitvoering bij de aftrek |
| `m-hra-52-fvd` | Aftrektarief naar 52 procent (FvD) | nee | 4201 (2100 tot 8402), geschat | 0, uitvoering bij de aftrek |
| `m-ewf-grens-d66` | Forfaitgrens naar 1 miljoen (D66) | nee | -800 | 0, uitvoering bij de aftrek |
| `m-ewf-cu` | Forfait tot de gemiddelde WOZ-waarde (ChristenUnie) | nee | 525 (0 tot 1050), schatting | 0, uitvoering bij de aftrek |
| `m-ewf-ja21` | Forfait 0 procent tot 500.000 euro (JA21) | nee | -1425 (-2750 tot -100) | 0, uitvoering bij de aftrek |
| `m-ewf-af-volt` | Forfait afschaffen (Volt_119) | nee | 3801 (3800,5 tot 3803) | 1 (0,5 tot 3), geschat |
| `m-ewf-af-fvd` | Forfait af, woning blijft in box 1 (FvD) | nee | onbekend | 0, uitvoering bij de aftrek |
| `m-box3-volt` | Eigen woning naar box 3 (Volt_290) | nee | -8395 (-13398 tot -3385) | 5 (2 tot 15), geschat |
| `m-ovb-af-ja21` | Overdrachtsbelasting afschaffen (JA21) | nee | 4698 (4694 tot 4699) | -2 (-6 tot -1), geschat |
| `m-ovb-2-fvd` | Overdrachtsbelasting 2 procent (FvD) | nee | 2942 (735 tot 4700), geschat | 0, uitvoering bij `m-ovb-naar-7` |
| `m-ovb-vrijstelling-weg-volt` | Vrijstellingen en verlaagd tarief weg (Volt_137) | nee | -3800 | 0, uitvoering bij `m-ovb-naar-7` |
| `m-studieschuld-niet` | Studieschuld niet meewegen (D66 en BBB) | nee | 0,32 (0,08 tot 1,28), geschat | 2,12 (0,53 tot 8,48), geschat |
| `m-studieschuld-maatwerk-gl` | Maatwerk bij studieschuld (GL-PvdA) | nee | 0,16 (0,04 tot 0,64), geschat | 0,53 (0,1325 tot 2,12), geschat |
| `m-studieschuld-garantie-volt` | Staatsgarantie studieschuld (Volt) | nee | 2,6 (0,65 tot 10,4), geschat | 2,6 (0,65 tot 10,4), geschat |
| `m-leennorm-sgp` | Leennormen beheerst laten dalen (SGP) | nee | -25 (-100 tot -6,25), geschat | 0,16 (0,04 tot 0,64), geschat |
| `m-ltv-90` | LTV in tien jaar naar 90 procent (CPB/PBL 2016, pad update 2020) | nee | -130 (-520 tot -32,5), geschat | 0,08 (0,02 tot 0,32), geschat |
| `m-opkoop-landelijk-gl` | Landelijke opkoopbescherming (GL-PvdA) | nee | 18 (8 tot 40), geschat | 18 (8 tot 40), geschat |
| `m-zelfbewoning-weg-vvd` | Lokale zelfbewoningsplicht schrappen (VVD) | nee | -5 (-20 tot -1,25), geschat | -5 (-20 tot -1,25), geschat |
| `m-startersfonds-gl` | Startersfonds tot 30 procent (GL-PvdA) | nee | 32,8 (8,2 tot 131,2), geschat | 9,4 (2,35 tot 37,6), geschat |
| `m-kooprecht-vvd` | Kooprecht sociale grondgebonden huurwoning (VVD) | nee | 0,8 (0,2 tot 3,2), geschat | 2 (0,5 tot 8), geschat |
| `m-koopwet-vvd` | Betaalbare koopwet, 25 procent (VVD) | nee | 1 (0,25 tot 4), geschat | 1 (0,25 tot 4), geschat |
| `m-hillen-herstel` | Wet Hillen volledig terug (50PLUS) | nee | 689 (344 tot 1378), geschat | 0, uitvoering bij de aftrek |
| `m-hillen-af` | Resterende Hillen-aftrek af (D66, CU, Volt) | nee | -602,778 (-700 tot -350) | 0, uitvoering bij de aftrek |
| `m-financieringskosten-af-ja21` | Financieringskostenaftrek af (JA21) | nee | -700 | 0, uitvoering bij de aftrek |
| `m-lokale-binding-bbb` | Lokaal aandeel boven 50 procent (BBB) | nee | 1,4 (0,35 tot 5,6), geschat | 1,4 (0,35 tot 5,6), geschat |
| `m-aflossing-half` | Aflossingseis tot de helft | nee | 270 (67,5 tot 1800), geschat | 0,4 (0,1 tot 1,6), geschat |
| `m-ewf-verhoging` | Forfait stapsgewijs verhogen | nee | -3500 (-14000 tot -875), geschat | 0, uitvoering bij de aftrek |
| `m-ovb-woningen-af` | Overdrachtsbelasting woningen af | nee | 1600 (400 tot 6400), geschat | -2 (-8 tot -0,5), geschat |
| `m-ozb-verdubbelen` | Ozb op woningen verdubbelen | nee | -2700, bron | 0, aanname, geschat |
| `m-ewf-245-hra-31` | Forfait 2,45 procent, aftrek 31 procent, vrijstelling 50.000 | nee | -11274 (-15207,833 tot -8813,667), geschat | 1 (0,5 tot 3), geschat |

De band van het tariefeffect in `m-ovb-naar-7` (70 tot 280, plus de uitvoering 1 tot 6) en van `m-hra-600-sp` is geen half-dubbelband op het hele bedrag: de eerste is een schatting van één procentpunt die in 2030 en 2035 gelijk blijft, de tweede de partijrange van 5 tot 6 miljard per jaar. De band van `m-hillen-af` is het tempo tussen het 2030-bedrag en nul in 2048, niet het verschil tussen Volt en D66.

### Verhouding tot huidig beleid (H11.52d-e)

De zestien maatregelen met `onderdeelHuidigBeleid: true` zijn de referentie en hebben geen veld. Een kandidaat krijgt `zelfdeAlsSchrappen` als hij niets anders doet dan één lopende regeling volledig en per direct laten vervallen. Hij krijgt `vervangt` als hij dezelfde regeling anders inricht (afbouw over 4, 12, 15 of 30 jaar, een grens, een tarief of een gedeeltelijke afschaffing). Twee kandidaten met hetzelfde `vervangt`-doel sluiten elkaar uit. Raakt één kandidaat meerdere lopende regelingen, dan is `vervangt` een lijst (H11.52e). Is hij gelijk aan het schrappen van een of meer lopende regelingen, dan is `zelfdeAlsSchrappen` die lijst (H11.52d) en wordt hij niet apart doorgerekend. Een zelfstandig instrument dat naast de lopende regeling kan bestaan, krijgt geen veld. Geen nieuwe bron: de afbakening volgt de al vastgelegde omschrijvingen.

| ID | Veld | Doel |
|---|---|---|
| `m-hra-12-gl` | `vervangt` | `m-hra-huidig` |
| `m-hra-12-d66` | `vervangt` | `m-hra-huidig` |
| `m-hra-30-cda` | `vervangt` | `m-hra-huidig` |
| `m-hra-15-cu` | `vervangt` | `m-hra-huidig` |
| `m-hra-4-volt` | `vervangt` | `m-hra-huidig` |
| `m-hra-600-sp` | `vervangt` | `m-hra-huidig` |
| `m-hra-nhg-pvdd` | `vervangt` | `m-hra-huidig` |
| `m-hra-ultrarijk-denk` | `vervangt` | `m-hra-huidig` |
| `m-hra-52-fvd` | `vervangt` | `m-hra-huidig` |
| `m-ewf-grens-d66` | `vervangt` | `m-ewf-huidig` |
| `m-ewf-cu` | `vervangt` | `m-ewf-huidig` |
| `m-ewf-ja21` | `vervangt` | `m-ewf-huidig` |
| `m-ewf-af-volt` | `zelfdeAlsSchrappen` | `m-ewf-huidig` |
| `m-ewf-af-fvd` | `zelfdeAlsSchrappen` | `m-ewf-huidig` |
| `m-box3-volt` | geen | eigen tekst en KiK tellen de heffing op bij aftrek en forfait; runs beslissen over een conflict (H11.52b) |
| `m-financieringskosten-af-ja21` | `zelfdeAlsSchrappen` | `m-financieringskosten-aftrek` |
| `m-hillen-af` | `zelfdeAlsSchrappen` | `m-hillen-rest` |
| `m-hillen-herstel` | `vervangt` | `m-hillen-rest` |
| `m-ovb-af-ja21` | `vervangt` | `m-ovb-2`, `m-startersvrijstelling`, `m-ovb-naar-7`, `m-ovb-terugkoop` |
| `m-ovb-2-fvd` | `vervangt` | `m-ovb-2`, `m-startersvrijstelling`, `m-ovb-naar-7` |
| `m-ovb-vrijstelling-weg-volt` | `zelfdeAlsSchrappen` | `m-ovb-2` en `m-startersvrijstelling` |
| `m-studieschuld-niet` | `conflicteertMet` | `m-studieschuld-maatwerk-gl`, `m-studieschuld-garantie-volt` |
| `m-studieschuld-maatwerk-gl` | `conflicteertMet` | `m-studieschuld-niet`, `m-studieschuld-garantie-volt` |
| `m-studieschuld-garantie-volt` | `conflicteertMet` | `m-studieschuld-niet`, `m-studieschuld-maatwerk-gl` |
| `m-leennorm-sgp` | `vervangt` | `m-leennormen` |
| `m-ltv-90` | geen | aparte limiet naast de jaarlijkse leennormen |
| `m-opkoop-landelijk-gl` | `conflicteertMet` | `m-opkoop-leefbaarheid` (uitbreiding telt wel op bij `m-opkoop-lokaal`) |
| `m-zelfbewoning-weg-vvd` | `zelfdeAlsSchrappen` | `m-opkoop-lokaal` |
| `m-startersfonds-gl` | geen | eigen fonds naast `m-nfbk` |
| `m-kooprecht-vvd` | geen | nieuw recht |
| `m-koopwet-vvd` | geen | verschuiving van rijksgeld |
| `m-lokale-binding-bbb` | geen | hoger lokaal aandeel bij toewijzing |
| `m-aflossing-half` | `vervangt` | `m-hra-huidig` |
| `m-ewf-verhoging` | `vervangt` | `m-ewf-huidig` |
| `m-ovb-woningen-af` | `vervangt` | `m-ovb-2`, `m-startersvrijstelling`, `m-ovb-naar-7`, `m-ovb-terugkoop` |
| `m-ozb-verdubbelen` | geen | gemeentelijke ozb, geen rijksvariant om te vervangen |
| `m-ewf-245-hra-31` | `vervangt` | `m-hra-huidig` en `m-ewf-huidig` |

`m-erfpacht-aftrek` en `m-restschuld-renteaftrek` hebben geen kandidaatvariant. `m-ovb-terugkoop` en `m-ovb-naar-7` hebben geen eigen variant die alleen hen wijzigt. Zij staan in de vervangingslijst van JA21 en van de afschaffing voor woningen. Forum vervangt het algemene tarief wel, de terugkoop niet. `m-opkoop-leefbaarheid` is aangekondigd beleid en conflicteert met de landelijke bescherming.

### Kwadrant

Behoudend: voortbouwen op of terugkeren naar een bestaand instrument. Vernieuwend: een tempo, een grens of een instrument dat het huidige stelsel verandert.

| | Behoudend | Vernieuwend |
|---|---|---|
| **Markt** | 6 | 6 |
| **Midden** | 12 | 9 |
| **Overheid** | 7 | 13 |

Alle vier de hoeken zijn gedekt. Het midden van behoudend-vernieuwend is niet gebruikt. 6 + 6 + 12 + 9 + 7 + 13 = 53.

### Overlap met de andere woninginventarissen

Zelfde instrument, andere ID. Bij samenvoeging één keer tellen.

- `m-ovb-naar-7` is `m-ovb-investeerders-7` in betaalbaarheid-huur. Hier is de band 70 tot 280. Niet twee keer dekken.
- `m-koopwet-vvd` gebruikt het quotum van 25 procent dat in woningbouw-aanbod al in `m-betaalmix` staat. Geen tweede quotum en geen tweede envelop.
- `m-kooprecht-vvd` overlapt met `m-verkoop-corporaties` en botst met `m-pvdd-verkoop-een-op-een`.
- `m-hra-600-sp` noemt 5 tot 6 miljard die terugvloeit in het Nationaal Woonfonds (`m-sp-woonfonds` in de aanbodinventaris). Hier staat alleen de fiscale opbrengst.
- Uitbreiding van het koopfonds door Volt overlapt met `m-volt-subsidies` in woningbouw-aanbod. Die miljard is hier niet opnieuw geboekt.
- `m-zelfbewoning-weg-vvd` staat in één zin met het schrappen van de Wet betaalbare huur en het verbod op tijdelijke contracten. Die twee delen staan in betaalbaarheid-huur. Alleen de zelfbewoningsplicht staat hier.
- `m-nfbk` komt uit de woningbouwenvelop. Niet nog eens optellen bij die envelop.
- De woontoeslag uit de huurinventaris bevat al een koopcomponent. Die is hier niet opnieuw als uitgave opgenomen.
- JA21_120 is de hele overdrachtsbelasting, ook niet-woningen. Volt_137 noemt naast woningen ook familiebedrijfsoverdracht en cultuurgrond. De fiches splitsen dat niet. Het hele bedrag blijft op de maatregel. Bij themasamenvoeging niet een deel verplaatsen zonder nieuwe bron, en niet nog eens elders boeken.
- Gedeelde uitvoering telt één keer: de eigenwoningaangifte bij `m-hra-huidig`, de overdrachtsbelasting bij `m-ovb-2`, de bestaande opkoopbescherming bij `m-opkoop-lokaal`. Een variant die alleen wordt gekozen, draagt de uitvoering die in zijn eigen veld staat. In een pakket dat de basis én de variant bevat, de basis niet nog eens bij de variant optellen. De afschaffing van de overdrachtsbelasting (`m-ovb-af-ja21`) saldeert de uitvoering van `m-ovb-2`.

### Wat niet als aparte maatregel is opgenomen

- NSC: geen zetels. Fiches NSC_206 en NSC_159 zijn niet overgenomen.
- JA21_124 en CDA_109 heten startersaftrek en gaan over de zelfstandigenaftrek.
- De 25 procent betaalbare koop als zodanig: al `m-betaalmix`.
- Groep-Markuszower en Groep-Keijzer: geen eigen programma.
- Kamerverhuurvrijstelling en de DAEB-overdrachtsvrijstelling: wel in tabel 13 gezien, buiten deze koopinventaris gelaten.
- K1 (aftoppen van de eigenwoningschuld), K3 (defiscaliseren), K4 en K5 (woning naar box 3) uit Kansrijk 2020 zijn varianten van maatregelen die al in de inventaris staan. K8 (LTI min 10 procent) is de orde bij de SGP-leennorm, geen tweede maatregel.
- Fiche 12 van het IBO Vermogensverdeling is `m-ewf-245-hra-31`. Fiche 13 (waardeontwikkeling belasten bij verkoop) is niet toegevoegd. Het veld Doel in die fiche is "Gelijker belasten van verschillende vermogensvormen" (WON-V112-KOOP-R01). Dat meet dit kader niet (H11.54). Pensioenfiches 14 en 15 evenmin. Waarom fiche 12 en 13 samen geen expertpakket zijn, staat bij de pakketten.
- W2, de verdubbeling van de ozb, is wel toegevoegd: het hoofddoel in Kansrijk is de subsidie op wonen, en die hoort bij dit subthema.
- Geen van de twaalf eerder onbekende maatregelen valt onder H11.54. De koopwet verschuift geld naar betaalbare koop. Het quotum van 25 procent staat al in de aanbodinventaris, maar het hoofddoel van deze wet is die koop. De lokale binding is alleen voor het koopdeel geboekt. Het huurdeel is niet meegenomen.
- Buitenland, herstelronde na `inventaris.toets-3.md`. Zoektermen in SearXNG: "Help to Buy equity loan evaluation UK government", "Vlaanderen afschaffing woonbonus registratierecht officieel", "Finland asuntolainan korkovähennys poisto vero.fi" en "Vlaanderen verlaagd registratierecht 3 procent officieel vlaanderen.be". Geopend:
  - WON-V112-KOOP-H01, GOV.UK, 15 september 2026: "examines the Help to Buy equity loan scheme in England from 2013 to 2023." Dat is een publieke lening voor kopers, dezelfde soort instrument als het startersfonds. Niet apart toegevoegd.
  - WON-V112-KOOP-H02, Vlaanderen: "De geïntegreerde woonbonus wordt niet langer toegekend voor nieuwe hypothecaire leningen die zijn aangegaan na 31 december 2019." En: "De uitdoving van de geïntegreerde woonbonus verandert niets aan de huidige regeling voor de bestaande leningen." Dat is het uitfaseren van een renteaftrek, al aanwezig. Niet apart toegevoegd.
  - WON-V112-KOOP-H03, Verohallinto: "Myöskään asuntolainojen korot eivät ole enää verovähennyskelpoisia miltään osin 1.1.2023 alkaen." Zelfde instrument als de afbouw van de hypotheekrenteaftrek. Niet apart toegevoegd.
  - WON-V112-KOOP-H04, Vlaanderen: "Van 01/01/2022 tot en met 31/12/2024 bedraagt het verlaagd tarief bij de aankoop van de enige eigen woning 3 procent." En: "Vanaf 1 januari 2025 betaalt u op de aankoop van een enige eigen woning nog maar 2% registratiebelasting." Dat is een overdrachtstarief, al aanwezig. De pagina noemt ook een intentie om het tarief per 1 januari 2027 naar 3 procent te zetten. Geen eigen instrument. Niet apart toegevoegd.
  Er is in deze herstelronde geen buitenlandse maatregel toegevoegd.

## 3. Pakketten

Negen samenhangende partijpakketten (methodiek 6.1). Geen expertpakket. Les 32: een `p-expert-n` bevat alleen wat de bron zelf als samenhangend voorstel noemt. De zes pakketten uit de kostenronde voldeden daar niet aan en zijn verwijderd. De maatregelen zelf blijven. Geen voorkeur. De bronnaam staat niet in een sjabloon.

| Pakket | Kern |
|---|---|
| `p-huidig` | De zestien maatregelen die gelden of zijn aangekondigd, inclusief de drie kleine aftrekposten, de NHG, de beperking van de opkoopbescherming en de doorstroomhypotheek. |
| `p-afbouw-gl` | Afbouw in twaalf jaar (GL-PvdA), startersfonds, landelijke opkoopbescherming en maatwerk bij studieschuld. Zonder de leefbaarheidsbeperking. Niet de onvoorwaardelijke uitzondering van D66 en BBB. |
| `p-afbouw-d66` | Afbouw in twaalf jaar, forfaitgrens naar 1 miljoen, resterende Hillen-aftrek eraf, studieschuld buiten de toets. |
| `p-afbouw-cda` | Alleen de dertigjaarsafbouw. De opbrengst gaat een-op-een naar de inkomstenbelasting. |
| `p-volt-snel` | Volt_118_b, Volt_119, Volt_290, Volt_120 en Volt_137 samen, zoals KiK ze apart optelt. Geen keuze tussen afbouw en box 3. |
| `p-ja21` | Hele overdrachtsbelasting weg, forfait van JA21, financieringskostenaftrek af. Ook niet-woningen blijven in JA21_120. |
| `p-sp` | Afbouw boven 600.000 euro. De besteding hoort bij het woonfonds in de aanbodinventaris. |
| `p-ltv` | Alleen de planbureauvariant van 90 procent. |
| `p-kooprecht` | Kooprecht, koopwet en het schrappen van de zelfbewoningsplicht, met behoud van de fiscale eigenwoningposten, het fonds, de leennorm, de NHG en het 2-procenttarief. |

Geen `p-expert-n` meer. Waarom, per voormalig pakket:

- `p-expert-1` en `p-expert-2`. Kansrijk woonbeleid 2020 bespreekt ongeveer 30 beleidsopties en werkt ze per maatregel uit. Hoofdstuk 4 analyseert "de afzonderlijke maatregelen". Het CPB noemt geen scenario dat K7, W2 en het tempo van IBO-fiche B9 samen voorstelt, en ook geen scenario van K2 plus W1. Losse opties zijn geen expertpakket (les 32). De maatregelen blijven apart in de inventaris.
- `p-expert-3`. Beleidsoptie B9 variant a is één forfaitverhoging plus de basismaatregel. Dat is geen samenhangende set.
- `p-expert-4`. Pakket C van het IBO Vermogensverdeling is een samenhangend voorstel van de bron: fiche 12, 13, 14, 15 en een terugsluis via de inkomstenbelasting. Fiche 12 staat nu apart als `m-ewf-245-hra-31`. Een pakket van alleen fiche 12 en 13 is geen `p-expert`. De bron noemt die twee niet als eigen pakket, en pakket C bevat ook de pensioenfiches en de terugsluis. Fiche 13 tot en met 15 vallen buiten dit subthema (H11.54). De afwijking staat in de herstelronde na `inventaris.toets-4.md`. De structurele bronraming van fiche 12 staat hieronder. Zij is niet het horizonbedrag in de JSON.
- `p-expert-5`. De monitor leennormen 2026 zegt dat een verruiming van de leennormen onwenselijk is. Hij stelt geen verlaging van de LTV naar 90 procent voor en geen pakket. `m-ltv-90` blijft de CPB-optie K7.
- `p-expert-6`. Het advies van de Afdeling advisering zegt dat het wetsvoorstel nader moet worden overwogen. Het stelt geen set maatregelen voor en vraagt niet om de startersvrijstelling weg te laten. De citaten blijven context, niet als herkomst van de kabinetsmaatregel.

De SGP-leennorm, de staatsgarantie van Volt, het herstel van de Wet Hillen en de verhoging van de lokale voorrang door BBB blijven beschikbaar voor een lokale zoektocht (H11.42).

### Bronramingen buiten de maatregelbedragen

Deze bedragen staan alleen hier. Zij staan niet in een pakkettoelichting in de JSON en zij zijn niet opgeteld bij de maatregelbedragen. Een bedrag van een losse optie dat al in het budgettaire veld van die maatregel staat, wordt hier niet herhaald als pakkettotaal.

- IBO Vermogensverdeling, pakket C, voetnoot 206 bij fiche 12: "de opbrengst in de structurele situatie circa € 22 miljard vanaf 2043". De fichebundel zet hetzelfde eindbeeld op 21,6 miljard in 2043 (WON-V112-KOOP-R01). Dat is de structurele raming van fiche 12, niet van het hele pakket. Het t+1-totaal van 7.090 miljoen is de som van fiche 12 tot en met 15. `m-ewf-245-hra-31` boekt het gemiddelde van de geschatte jaren 2030 en 2035, niet de 22 miljard. Fiche 13 belast "de waardeontwikkeling van de eigen woning" bij verkoop. Die maatregel is niet opgenomen (H11.54).
- Raad van State, advies van 7 september 2020, context bij de startersvrijstelling, geen pakket: "dient het wetsvoorstel nader te worden overwogen" en "Zolang het aanbod van woningen achterblijft bij de vraag zullen maatregelen aan de vraagkant van de woningmarkt slechts in beperkte mate effect sorteren." "Het structurele budgettaire beslag van deze maatregel bedraagt € 221 miljoen." Dat is het voorstel van 2020, niet de 804 miljoen in tabel 13.
- AFM en DNB, monitor 2026, context bij de leennormen, geen pakket en geen LTV van 90 procent: "Een verruiming van de leennormen is" vanuit financiële stabiliteit "ook onwenselijk".
- Kansrijk woonbeleid, update juni 2020, prijzen 2021, ter controle van de losse opties. Een plus in die tabel is een lastenverzwaring. K6, niet apart geboekt: "een lastenverzwaring van ex-ante 4,8 mld euro in 2025" en "de structurele lastenverzwaring 20,5 mld euro". W2: "De maatregel levert in 2025 en structureel ex-ante 2,7 mld euro op." De zin "(2,5 mld euro in 2020)" is de ozb-opbrengst in het basispad, niet het horizonbedrag van `m-ozb-verdubbelen`.

### Afbouw (H11.55)

Afbouw staat op de hypotheekrenteaftrek, de resterende Wet Hillen, de erfpachtaftrek en de restschuldrente. Dat zijn regelingen die geld opleveren en waarop een lopende lening of erfpacht is gebaseerd (H11.55). Geen afbouw op `m-ewf-huidig`: het forfait is een bijtelling. Schrappen verlaagt de last. De eerdere reden ging over een sprong in het tarief, en afbouw werkt alleen bij schrappen. Geen afbouw op `m-nhg`: de premie geldt per aankoop. H11.55 geeft een regeling per transactie geen afbouw. Een lopende garantie loopt door zonder dat veld. Geen afbouw op de startersvrijstelling, de overdrachtstarieven en de financieringskosten: die gelden per transactie. Geen afbouw op de leennormen, de opkoopbescherming en de doorstroomhypotheek. Het koopfonds loopt tot 2034, korter dan tien jaar vanaf 2027.

## 4. Steelman per stroming

Geen stroming is zonder standpunt. De tekst is het argument van de stroming, geen score.

- **Sociaaldemocratisch.** De hypotheekrenteaftrek maakt huizen duurder en komt het meest terecht bij dure woningen. De SP bouwt haar versneld af boven 600.000 euro. GroenLinks-PvdA bouwt in twaalf jaar af, wil een startersfonds tot 30 procent en meer hypotheekmaatwerk bij studieschuld.
- **Groen.** Volt bouwt de aftrek en het forfait af en verplaatst de woning naar box 3. KiK boekt dat als aparte fiches in één pakket. De Partij voor de Dieren bouwt af boven de NHG-grens. De ChristenUnie versmalt de aftrek in vijftien jaar, verlaagt het forfait en schaft de resterende Hillen-aftrek af.
- **Sociaal-liberaal.** D66 bouwt de aftrek in twaalf jaar af, verlaagt de forfaitgrens, schaft de resterende Hillen-aftrek af en laat de studieschuld niet meetellen.
- **Christendemocratisch.** Het CDA bouwt in dertig jaar af en verlaagt de inkomstenbelasting met hetzelfde bedrag. 50PLUS laat de Wet Hillen terugkeren. De SGP wil beheerst dalende leennormen.
- **Conservatief-liberaal.** De VVD houdt de aftrek, verschuift rijksgeld naar betaalbare koop, geeft een kooprecht en schrapt de lokale zelfbewoningsplicht. Forum zet het aftrektarief op 52 procent, schaft het forfait af en zet de overdrachtsbelasting op 2 procent.
- **Nationaal-conservatief.** De PVV laat de aftrek staan. JA21 schaft de overdrachtsbelasting en de financieringskostenaftrek af. BBB wil het aandeel lokale voorrang boven 50 procent van de nieuwbouw.

## 5. Betrokken partijen

Alle 17 fracties staan in `betrokkenPartijen`, met het zetelaantal van parlement.com op de peildatum. NHG en gemeenten staan erbij als uitvoerders. Geen personen verzonnen.

## 6. Kennislacunes en zoektocht

1. **Kostenstatus.** Onder methodiek 1.12 heeft geen maatregel nog `kostenStatus` onbekend. Het koopfonds blijft `bron`. Het budget van `m-ozb-verdubbelen` blijft de puntraming van 2,7 miljard uit Kansrijk 2020, niet de 2,5 miljard uit het basispad van 2020. De maatschappelijke 0 is sinds de herstelronde na `inventaris.toets-4.md` een aanname met `kostenStatus` geschat. De twaalf posten die onbekend waren, zijn nu `geschat`, met een benoemd volume en een eenheidsprijs of een benoemd scenario. De band is bij een geschat volume een kwart tot vier keer. Bij studieschuld is het private kredietverlies de kostenpost. De staatsgarantie boekt dat verlies ook budgettair. De uitvoering bij `m-studieschuld-niet` is 4 fte maal 80.000 euro, 0,32 miljoen. Samen met 1,8 miljoen verlies is dat 2,12.
2. **Zoektocht.** Een telling van kopers met een studieschuld, van starterskoop-nieuwbouw en van verkopen aan zittende huurders is in deze ronde niet geopend. Die volumes zijn aannames. De Hengelo-raming is wel de besparing van het schrappen van de wettelijke opkoopbescherming. Contractuele zelfbewoningsplichten zonder eurobron zitten niet in het midden. De memorie van de Huisvestingswet (WON-1455, §6) noemt een beperkte lastenverhoging zonder euro. Het bedrag voor een hoger lokaal aandeel is daarom een urenschatting, alleen voor het koopdeel.
3. **Twee boekingsbases.** Tabel 13 is het niveau in 2027. KiK is een mutatie in 2030 tegenover oktober 2025, plus een structureel bedrag in dezelfde prijzen (2026) en hetzelfde volume (2030). Een pakket dat een tabelpost en een KiK-mutatie bevat, mag ze nog steeds niet als één optelsom lezen. Beide zijn wel naar hetzelfde horizonvenster gezet: het gemiddelde van 2030 en 2035.
4. **Uitvoering eigen woning.** SEO (2019, §7.2-7.3) raamt de publieke uitvoering op enkele miljoenen binnen 350 tot 400 miljoen voor de hele inkomstenbelasting, en de private regeldruk op 4,3 tot 8,5 miljoen (prijspeil rond 2017). De schatting 10 (5 tot 25) is geen brongetal. Aanname: dat jaarbedrag geldt in 2030 en in 2035. De aangifte is niet te splitsen. Andere eigenwoningposten hebben daarom marginale uitvoering 0.
5. **Uitvoering overdrachtsbelasting.** Geen eurobedrag gevonden. Schatting 2 (1 tot 6) staat sinds de herstelronde na `dossier.toets-4.md` op `m-ovb-naar-7`. Schrappen van alleen het 2-procenttarief bespaart die 2 niet. Afschaffing van de hele woningbelasting boekt de spiegelbeeldige besparing. De akte zelf blijft buiten die 2.
6. **Leennormen en opkoopbescherming.** Geen aanbiedersregister geopend. Aanname 20 tot 400 aanbieders maal 1.100 euro. Opkoop: 70 maal 65.000 euro uit Hengelo 2022, band 1 tot 15. Landelijke uitbreiding alleen de gemeenten die de regeling nog niet hebben, orde 280, band 8 tot 40. Prijspeil 2022 is niet met een CPI geïndexeerd.
7. **SP, Forum 52 procent, LTV.** De SP houdt de partijrange. Forum 52 procent heeft sinds de herstelronde na `dossier.toets-4.md` een geschat budget. De kostenstatus van de uitvoering was al geschat op 0. De LTV van 90 procent gebruikt de update van 2020: structurele lastenverzwaring 0,2 miljard. Start 2027, 1 procentpunt per jaar, 90 procent in 2036. 2030 is 80 miljoen, 2035 is 180 miljoen, gemiddelde 130 miljoen ontvangst. Band min 520 tot min 32,5. De 0,2 miljard ex ante 2021 en de 0,1 procent bbp uit de editie 2016 zijn niet geboekt. Het ChristenUnie-forfait houdt zijn horizonbedrag: 0 in 2030 volgens de KiK-tabel, 2,1 miljard structureel, grenzen naar 1 miljoen in 2040, gemiddelde 525.
8. **Programma's in kolommen.** Citaten blijven aaneengesloten stukken uit `pdftotext -layout`.
9. **Horizon, geen kaspad (H11.53).** Elk veld is het gemiddelde van 2030 en 2035. Koopfonds: 25 in 2030 en 0 in 2035, gemiddelde 12,5. Laag en hoog zijn 12,5. Wet Hillen, resterend niveau: lineair van 297 in 2027 naar 0 in 2048 (CU_207), gemiddelde 219,214, band 84,75 tot 297. Afschaffing van die rest: lineair van 700 in 2030 naar 0 in 2048, gemiddelde 602,778. Hypotheekrenteaftrek, afbouw: lineaire euro-ingroei van het 2030-bedrag naar het structurele bedrag over de resterende jaren (twaalf jaar tot 2038, dertig jaar met 13 procent in 2030, vijftien jaar tot 2041, vier jaar klaar in 2030). De band loopt van "2035 blijft op 2030" tot "2035 ligt al op het structurele bedrag", begrensd door dat structurele bedrag. Eigenwoningforfait ChristenUnie: 0 in 2030, 2.100 in 2040, gemiddelde 525, band 0 tot 1.050. JA21-forfait en box 3 van Volt: geen jaar bij het structurele bedrag. Het midden is het midden van "2035 blijft op 2030" en "2035 ligt al op het structurele niveau". Tabel 13 zonder pad na 2027: het peil van 2027 geldt in beide horizonjaren, band van helft tot dubbele, behalve waar de bron een dalend plafond geeft. Posten zonder jaar (SP, tariefstap naar 7 procent, fiches met één bedrag) houden dat jaarbedrag. Geen maatregel in deze inventaris heeft een eigen dekking die een ander instrument uit dezelfde lijst vereist. De envelop, het Nationaal Woonfonds en de lagere inkomstenbelasting staan niet in deze lijst. `dekking.vereist` is daarom nergens gezet. Een id uit een andere inventaris zou het rekenmodel de maatregel altijd laten uitsluiten.

## 7. Bronnen

44 bronnen in `bronnen-inventaris.json`. De kostenronde voegt WON-V112-KOOP-001 tot en met WON-V112-KOOP-006 toe. De herstelronde na `inventaris.toets-3.md` voegt WON-V112-KOOP-H01 tot en met WON-V112-KOOP-H04 toe (Help to Buy, Vlaamse woonbonus, Finse renteaftrek, Vlaams verkooprecht). De herstelronde na `inventaris.toets-4.md` voegt WON-V112-KOOP-R01 toe (fichebundel IBO Vermogensverdeling). WON-V112-KOOP-005 blijft als contextbron: de citaten staan in deze tekst en niet in `inventaris.json`. Eerdere ID's in deze map: WON-1451 (SEO), WON-1452 (wijzigingsregeling), WON-1453 (Hengelo), WON-1454 (nieuwsbericht opkoopbescherming), WON-1455 (memorie Huisvestingswet). WON-1451 noemt augustus 2019, geen dag.

WON-1411 is een CPB-rapport. Partijbedragen zijn de boeking van de voorstellen, geen aanbeveling en geen score van deze inventaris.

## Herstel na inventaris.toets-3.md

Datum: 2026-11-10. Uitgangspunt: commit 3a92e9d, afgekeurd. `status` staat weer op `concept`. `methodiekVersie` blijft 1.12.

### Blokkerend

1. **`p-expert-6` verwijderd.** Het advies van de Raad van State stelt geen pakket voor. De citaten blijven in deze tekst als context. Zij staan niet meer in `herkomst` van `m-startersvrijstelling`.
2. **`p-expert-5` verwijderd.** De monitor van AFM en DNB stelt geen LTV van 90 procent en geen pakket voor. De citaten blijven context bij `m-ltv-90`. De maatregel zelf blijft de CPB-optie K7.

### Herstelpunten

1. **Afbouw `m-ewf-huidig` en `m-nhg` verwijderd.** Het forfait is een heffing. Schrappen is een lastenverlichting, en de oude reden ging over een tariefsprong. De NHG-premie geldt per aankoop. H11.55 geeft zo'n regeling geen afbouw. Geen bron gevonden die het schrappen als een niet-aanpasbare lopende verplichting beschrijft. De vier eerdere afbouwvelden blijven.
2. **`p-expert-1` tot en met `p-expert-4` verwijderd.** Het toetsrapport liet een toelichting toe dat het bundels van losse opties zijn. Les 32 en de opdracht zijn strenger: een expertpakket bevat alleen wat de bron zelf als samenhangend voorstel noemt. Kansrijk rekent opties apart. B9 variant a is één maatregel. Pakket C van het IBO is een echt pakket. De zin dat fiche 12 andere tarieven gebruikt, is in de herstelronde na `inventaris.toets-4.md` ingetrokken. Fiche 12 is daarna als maatregel toegevoegd. De maatregelen van die ronde zelf zijn toen niet gewijzigd, behalve waar een ander punt dat vroeg.
3. **Pakkettotalen uit de JSON.** Met de pakketten verdwijnen ook de bedragen uit hun toelichting (22 miljard, 221 miljoen, 804 miljoen). Die bedragen staan alleen nog in de sectie "Bronramingen buiten de maatregelbedragen".
4. **`m-startersvrijstelling.herkomst` en `m-nhg.dekking` teruggezet** naar de goedgekeurde versie eb7857f. De drie citaten van de Raad van State zijn uit de herkomst. `m-nhg.dekking` is weer `eigen: false` met de standaardtekst. De achtervangvergoeding blijft een ontvangst in `budgettair` en is niet als dekking van een uitgave geboekt.
5. **`m-ozb-verdubbelen`.** Horizon min 2.700, laag en hoog gelijk, `kostenStatus` bron. Bronzin: "De maatregel levert in 2025 en structureel ex-ante 2,7 mld euro op." De 2,5 miljard is de ozb-opbrengst in het basispad van 2020, het bedrag van de korting op het gemeentefonds, niet het horizonbedrag. Maatschappelijke kosten blijven 0: de bron beschrijft alleen overdrachten.
6. **Omschrijvingen.** `m-doorstroomhypotheek` noemt het scenario van 2 miljoen en niet meer dat de kosten onbekend blijven. `m-ltv-90` zegt dat het jaarveld de update van 2020 gebruikt en dat het pad van 2016 niet is geboekt.
7. **Uurprijs `m-studieschuld-niet`.** 4 fte maal 80.000 euro is 0,32 miljoen. Met 1,8 miljoen verlies is het totaal 2,12 (band 0,53 tot 8,48). Budgettair is dezelfde 0,32 (band 0,08 tot 1,28). `m-studieschuld-maatwerk-gl` is een kwart daarvan, met dubbel toezicht in het budget: kosten 0,53 en budgettair 0,16. Anders zou de afleiding naar de oude 2 en 0,3 blijven wijzen.
8. **`m-ewf-verhoging.dekking`.** `eigen` blijft true, zodat het rekenmodel geen tweede standaarddekking op een lastenverzwaring legt. De tekst zegt nu dat het bedrag de bruto opbrengst is, dat die geen uitgave dekt, en dat de terugsluis niet in het bedrag zit en dus niet de dekking is.
9. **Buitenland.** Vier pagina's geopend, zoektermen en citaten staan bij "Wat niet als aparte maatregel is opgenomen". Geen nieuwe maatregel: equity loan, woonbonus, Finse renteaftrek en Vlaams verkooprecht zijn instrumenten die al in de inventaris staan.

### Verbeterpunten

- **Balans van de vier nieuwe maatregelen.** Geen maatregel toegevoegd. Het toetsrapport wijst geen ontbrekende serieuze maatregel met een eigen instrument aan. De vier blijven CPB of IBO.
- **Eenheidsprijs doorstroomhypotheek.** Blijft de vergelijking met de NHG-exploitatie. De toelichting zegt dat dit geen bronraming van het product is.
- **K7-pad `m-ltv-90`.** Horizon van min 100 naar min 130. Start 2027, 1 procentpunt per jaar, 40 procent van 0,2 miljard in 2030 en 90 procent in 2035. Band min 520 tot min 32,5.
- **Ramingen in deze tekst.** Blijven hier, niet in de JSON. Alleen de pakketraming van fiche 12 (22 miljard) en de contextbedragen van de Raad van State staan nog als totaal dat niet is geboekt. De losse Kansrijk-bedragen die al in een maatregel staan, zijn niet nog eens als pakkettotaal herhaald. K6 blijft genoemd omdat die variant niet apart is geboekt.
- **Sleutel en sjabloon.** Niet bijgewerkt. De opdracht beperkt deze ronde tot `inventaris.json`, `inventaris.md` en `bronnen-inventaris.json`.

## Herstel na inventaris.toets-4.md

Datum: 2026-11-10. Uitgangspunt: `inventaris.toets-4.md`, goedgekeurd, met herstelpunten. `status` blijft `goedgekeurd`. `methodiekVersie` blijft 1.12. Het sjabloon is niet bijgewerkt.

### Herstelpunten

1. **Fiche 12 toegevoegd als `m-ewf-245-hra-31`.** Forfait van 0,45 naar 2,45 procent in twintig stappen van 0,10 procentpunt, aftrek van 37,05 naar 31 procent in twee jaar, vrijstelling 50.000 euro per fiscale partner. Herkomst: IBO Vermogensverdeling, fiche 12 (WON-V112-KOOP-R01) en voetnoot 206 (WON-V112-KOOP-003). `vervangt` staat op `m-hra-huidig`. Het rekenmodel leest daar één string. De omschrijving zegt dat de maatregel ook `m-ewf-huidig` vervangt en niet naast een andere aftrek- of forfaitvariant hoort. Maatschappelijke kosten: 1 miljoen per jaar, geschat, band 0,5 tot 3. De fiche noemt geen euro. De aangifte vraagt geen extra inspanning van de burger. De 1 miljoen is de aanname voor de publieke meerkosten, dezelfde orde als de andere aftrekvarianten. De basisuitvoering blijft bij `m-hra-huidig`. Budgettair: de fiche geeft 2,3 miljard in 2024, 3,9 miljard in 2025 en 21,6 miljard structureel in 2043. Voetnoot 206 rondt dat af op circa 22 miljard. Lineair van 3.900 naar 21.600 over 18 jaar geeft 8.816,667 in 2030 en 13.733,333 in 2035, gemiddelde overdracht 11.275. Met 1 miljoen uitvoering is het midden min 11.274, de band min 15.207,833 tot min 8.813,667. De 7.090 miljoen uit de pakkettabel is de som van fiche 12 tot en met 15 en is niet geboekt. De terugsluis is niet afgetrokken. De 22 miljard blijven in de sectie bronramingen staan als structureel eindbeeld, niet als horizonbedrag.

   **Geen `p-expert` van fiche 12 en 13.** Pakket C is de set die de bron zelf noemt: fiche 12, 13, 14, 15 en de terugsluis (tabel pagina 103, en "drie pakketten samengesteld" in hoofdstuk 5). Fiche 12 verwijst naar fiche 13, maar noemt die twee niet als apart pakket. Een pakket zonder de pensioenfiches en zonder de terugsluis zou een eigen combinatie zijn. Les 32 verbiedt dat. Fiche 13 blijft buiten de inventaris. Het doelveld van die fiche is gelijker belasten van vermogensvormen, en het toetsrapport plaatst fiche 13 tot en met 15 buiten dit subthema (H11.54). De eerdere reden "andere tarieven" is ingetrokken. Fiche 12 is juist toegevoegd omdat die tarieven nog niet als maatregel bestonden.

2. **`m-ozb-verdubbelen`.** `kostenStatus` is `geschat`, met `aanname: true` bij de 0. De bron beschrijft de overdrachten en noemt geen uitvoeringspost. De 0 blijft die aanname, band 0 tot 0. Het budget blijft min 2.700, laag en hoog gelijk. Dat is de puntraming. De bron noemt ook een huizenprijsdaling van 3,4 procent in 2025 en een doelmatigheidswinst van 0,1 procent bbp. Die zijn niet als extra budgetband gezet. Het toetsrapport noemt die smalle band niet materieel.

3. **`WON-V112-KOOP-005` is een contextbron.** Het record blijft in `bronnen-inventaris.json`. De citaten blijven in deze tekst, bij de startersvrijstelling. Zij staan niet in `inventaris.json`.

4. **Sjabloon.** Niet gedaan. `inventaris.toets-4.md` legt dat bij de hoofdagent, en deze opdracht sluit het sjabloon uit.

Bronnencontrole: `npm run bronnencheck -- wonen onderzoek/wonen/koopmarkt-starters/inventaris.json` geeft 274 van 274 ok. Het script herkent het ID WON-V112-KOOP-R01 niet, omdat het patroon op cijfers eindigt, net als bij H01. De citaten van R01 zijn in deze ronde met `pdftotext -layout` op de fichebundel nagelopen.

### Verbeterpunten uit hetzelfde rapport

- **Herkomstbalans.** Geen extra behoudende maatregel gezocht. De opdracht beperkt deze ronde tot de herstelpunten.
- **Dekking `m-ewf-verhoging` en eenheidsprijs doorstroomhypotheek.** Stonden er al. Niet gewijzigd.
- **Eerste pagina met de pakketteller.** De teller in sectie 3 zegt nog steeds negen partijpakketten en geen expertpakket, nu met de reden bij fiche 12.


## Aanvulling hoofdagent (2026-11-10)

`m-ewf-245-hra-31` wijzigt forfait en aftrek tegelijk. `vervangt` is daarom een lijst: `m-hra-huidig` en `m-ewf-huidig` (H11.52e, v1.13). Het rekenmodel schrapt dan beide huidige maatregelen als fiche 12 wordt gekozen, en sluit fiche 12 uit naast elke andere aftrek- of forfaitvariant. Zonder die lijst kon fiche 12 samen met bijvoorbeeld `m-ewf-verhoging` worden gekozen en telde de forfaitverhoging dubbel.

## Herstel na dossier.toets-4.md

Datum: 2026-11-10. Uitgangspunt: `dossier.toets-4.md`, afgekeurd. `status` blijft `goedgekeurd`. `methodiekVersie` is 1.14. De scoringsbestanden zijn niet gewijzigd. Effecten, overlapfactoren, neveneffecten en checks blijven voor een blinde herscoring.

### Blokkerend punt

D4 via de prijs (H11.6, H11.30) is niet in de inventaris gecorrigeerd. Het neveneffect staat in de runs. Zie 'Nodig voor blinde herscoring'.

### Herstelpunten

1. **Samenloop in het prijskanaal en de lastenverzwaring van ongeveer 25 miljard.** Niet gewijzigd in de runs. De zeven maatregelen die dezelfde prijsindicator via kapitalisatie van de woonbelasting raken, en de inkomenskant, horen in de nieuwe scoring. Zie de lijst hieronder.
2. **Studieschuld.** `conflicteertMet` tussen `m-studieschuld-niet`, `m-studieschuld-maatwerk-gl` en `m-studieschuld-garantie-volt`. De drie regelen dezelfde extra leenruimte voor dezelfde kopers. De stand-alone bedragen (2,12, 0,53 en 2,6) blijven, zodat de gekozen maatregel zijn eigen schatting houdt. Het conflict voorkomt dat ze driemaal meetellen.
3. **Overdrachtsbelasting.** `m-ovb-af-ja21` en `m-ovb-woningen-af` vervangen `m-ovb-2`, `m-startersvrijstelling`, `m-ovb-naar-7` en `m-ovb-terugkoop`. `m-ovb-2-fvd` vervangt de eerste drie, niet de terugkoop: de tekst schaft die vrijstelling niet af. `m-ovb-vrijstelling-weg-volt` is `zelfdeAlsSchrappen` van `m-ovb-2` en `m-startersvrijstelling` (H11.52d). Binnen dit subthema is het woningdeel gelijk aan het schrappen van die twee. Familiebedrijf en cultuurgrond zitten in dezelfde fiche en hebben geen aparte euro. Een vervangingslijst zou de maatregel apart doorrekenen. Dat is niet gedaan.
4. **Restschuld en box 3.** `m-restschuld-renteaftrek` blijft naast `m-hra-4-volt`. Tabel 13 boekt 3 miljoen buiten de 12.123, en de vierjaarsafschaffing raakt de eigenwoningschuld, niet deze post. Geen vast conflict. `m-box3-volt` zegt zelf dat de heffing naast `m-hra-huidig` en `m-ewf-huidig` kan staan, en KiK telt Volt_290 op bij Volt_118_b en Volt_119. Geen `conflicteertMet`. De runs beslissen (H11.52b).
5. **Pakketten.** `p-afbouw-gl` bevatte `m-opkoop-landelijk-gl` en `m-opkoop-leefbaarheid`. Het programma wil bescherming in het hele land voor bewoning ("Als je een woning koopt, is het de bedoeling dat je er ook gaat wonen", WON-1416). De leefbaarheidsbeperking is de kabinetsvariant die dat vernauwt. Die id is uit het pakket. `conflicteertMet` staat wederzijds. `m-opkoop-lokaal` blijft: de landelijke post is alleen de extra gemeenten. `p-volt-snel` houdt `m-box3-volt` en `m-hra-4-volt`, omdat KiK en het programma ze optellen. Onder 1.14 mag een variant naast de maatregel die hij vervangt blijven staan. Die zes pakketten zijn daarom niet leeggemaakt.
6. **Uitvoering.** De 2 miljoen van de overdrachtsbelasting staat op `m-ovb-naar-7` (band 1 tot 6). `m-ovb-2` heeft kosten 0 en budgettair 5.279 (2.639,5 tot 10.558). Schrappen van alleen het 2-procenttarief bespaart de uitvoering niet, want het algemene tarief blijft. `m-ovb-naar-7` is budgettair 142 (71 tot 286). JA21 en de afschaffing voor woningen boeken min 2 en vervangen `m-ovb-naar-7`, zodat de plus 2 in de berekening blijft en saldeert. De 10 miljoen van `m-hra-huidig` is niet gesplitst. SEO zegt dat de regeldruk niet te verdelen is tussen aftrek en forfait. Een variant houdt die 10 in de berekening (H11.52e). De 1 miljoen op `m-hra-4-volt` is overgang. De doelmatigheidswinst uit de CPB-opties (K3, W2) is een effect en blijft voor de scoring.
7. **Vijf budgetten.** Alle geschat, gemiddelde van 2030 en 2035. `m-hra-52-fvd`: 4.201 (2.100 tot 8.402), uit 173 miljoen per 0,57 punt (WON-1403) maal 13,84 punt van 38,16 naar 52. `m-hillen-herstel`: 689 (344 tot 1.378), ongefaseerd pad 556 miljoen in 2015 naar 1,1 miljard in 2042 (WON-1451) min het basispad van `m-hillen-rest`. `m-hra-nhg-pvdd`: min 986 (min 3.944 tot min 246,5). Aanname: helft van de aftrek, tempo 1 punt per jaar (het dubbele van de genoemde 0,5). `m-hra-ultrarijk-denk`: min 606 (min 2.424 tot min 151,5). Aanname: 5 procent van 12.123. `m-ovb-2-fvd`: 2.942 (735 tot 4.700). Bedrijven van 10,4 naar 2 procent op de 2.900 van JA21 is 2.342. Extra eerste-woningvrijstelling aanname 600. Hoog is het plafond van de hele afschaffing (4.700), niet vier keer 2.942. `m-ewf-af-fvd` houdt een leeg budget: die rij is `zelfdeAlsSchrappen` en komt niet in het dossier.

### Beslissingen op signalen van de voorcheck

| Groep | Beslissing | Reden |
|---|---|---|
| Studieschuld, drie paren | `conflicteertMet` | Zelfde extra leenruimte, zelfde kopers. Kosten niet driemaal. |
| OVB-lijsten en Volt | `vervangt` of `zelfdeAlsSchrappen` | H11.52d en e. Volt is schrappen van twee lopende posten. |
| OVB-paren alleen in één run (2 procent, starters, 7 procent, terugkoop) | laten staan | Dat zijn gelijktijdige onderdelen van het huidige beleid. Eén run is ruis (H11.52b). |
| EWF-varianten tegen HRA-varianten, alleen run 2 | laten staan | Ander instrument. Zij vervangen al hun eigen basis. |
| `m-box3-volt` tegen HRA-varianten | laten staan | Eigen tekst en KiK tellen ze op. Geen vast conflict. |
| `m-opkoop-landelijk-gl` en `m-opkoop-leefbaarheid` | `conflicteertMet` | Landelijke zelfbewoning tegen de leefbaarheidsbeperking. |
| `m-opkoop-landelijk-gl` en `m-opkoop-lokaal`, overlap 0,8 in één run | laten staan | De tekst is uitbreiding, geen vervanging. De factor wijzigt niet in deze ronde. |
| `m-opkoop-leefbaarheid` en `m-opkoop-lokaal`, alleen run 2 | laten staan | Beide zijn huidig of aangekondigd beleid en kunnen samen in `p-huidig`. |
| Tekst die `m-hra-huidig` of de kleine aftrekposten noemt | laten staan | Aparte tabelposten. Het woord "dubbele" zit in de bandtekst. Uitvoering staat één keer. |
| `m-ltv-90` en `m-leennormen`, `m-startersfonds-gl` en `m-nfbk` | laten staan | De tekst zegt dat ze naast elkaar kunnen. |
| `m-restschuld-renteaftrek` en `m-hra-4-volt` | laten staan | Aparte tabelpost van 3 miljoen. |
| `methodiekVersie` 1.12 | gezet op 1.14 | Deze ronde. |
| `instructieHash` leeg in run 3 en de spiegel | niet gewijzigd | Staat in de scoringsbestanden. De nieuwe scoring zet één hash. |
| Hoger recht | geen `verplichtDoor` | Geen signaal dat een maatregel een richtlijn of verdrag uitvoert. |

### Nodig voor blinde herscoring

Geen effect, overlapfactor, neveneffect of check is in deze ronde gewijzigd. Geen nieuwe maatregel.

- D4 via de prijs, in alle runs, voor `m-hra-huidig`, `m-hra-12-gl`, `m-hra-12-d66`, `m-hra-30-cda`, `m-hra-15-cu`, `m-hra-4-volt`, `m-hra-600-sp`, `m-hra-nhg-pvdd`, `m-hra-ultrarijk-denk`, `m-hra-52-fvd`, `m-ewf-huidig`, `m-ewf-grens-d66`, `m-ewf-cu`, `m-ewf-ja21`, `m-ewf-verhoging`, `m-ewf-245-hra-31`, `m-ovb-2`, `m-ovb-terugkoop`, `m-ovb-naar-7`, `m-ovb-af-ja21`, `m-ovb-2-fvd`, `m-ovb-woningen-af`, `m-ozb-verdubbelen`, `m-box3-volt`, `m-aflossing-half`, `m-startersvrijstelling`, `m-financieringskosten-aftrek`, `m-hillen-rest`, `m-hillen-herstel`. Financierbaarheid die alleen via een lagere of hogere prijs loopt, is geen aparte D4. `m-ovb-vrijstelling-weg-volt` valt uit het dossier (`zelfdeAlsSchrappen`). Het woningeffect is dan het schrappen van `m-ovb-2` en `m-startersvrijstelling`. Familiebedrijf en cultuurgrond hebben geen aparte meting.
- Samenloop van de zeven prijsmaatregelen die elk uit een eigen CPB-optie komen (ongeveer 23 procent prijsdaling in 2030) en de inkomenskant van ongeveer 25 miljard per jaar. Runs 1 en 3 trekken die lastenverzwaring niet van het inkomen af. Alleen run 2 doet dat voor de hypotheekrenteaftrek.
- `m-box3-volt` met `m-hra-4-volt`, `m-hra-huidig` en `m-ewf-huidig`. De runs zetten een conflict. KiK en het programma tellen ze op. De inventaris legt geen vast conflict. De nieuwe scoring beslist.
- Overlap 0,8 tussen `m-opkoop-landelijk-gl` en `m-opkoop-lokaal` in één run. De inventaris behandelt de landelijke post als extra gemeenten. De factor is niet aangepast.
- Doelmatigheidswinst die het CPB noemt (K3 0,2 procent bbp, W2 0,1 procent bbp). Dat is een effect, geen kostenpost.
- `instructieHash` leeg in run 3 en de spiegel. De nieuwe scoring zet één hash voor alle runs.

## Beslissingen hoofdagent na dossier.toets-5 (2026-11-10)

- m-box3-volt: de woning kan niet tegelijk in box 1 en box 3. Vast conflict met elke variant die een box-1-regime houdt (m-hra-huidig, m-ewf-huidig, m-hillen-rest en de varianten van andere partijen), niet met Volts eigen afbouw (m-hra-4-volt) en het schrappen van forfait en Hillen, die KiK naast box 3 optelt.
- dossier.py: een samengevoegde maatregel (zelfdeAlsSchrappen) in een pakket schrapt nu het huidige beleid waar hij naar wijst. Eerder viel hij stil weg en bleef dat beleid in het pakket staan (p-volt-snel hield forfait, Hillen, 2-procenttarief en startersvrijstelling).
- m-opkoop-leefbaarheid wijzigt de gemeentelijke opkoopbescherming en bestaat niet zonder m-opkoop-lokaal: `dekking.vereist` m-opkoop-lokaal, zodat het model ze in hetzelfde pakket houdt.
- Overlap 0,75 tussen fiscale prijsmaatregelen (ewf, hra, ozb, hillen, financieringskosten, box 3) blijft overlap, geen conflict: verschillende instrumenten die naast elkaar kunnen bestaan (toets-5 vraag 2). Varianten van dezelfde knop zijn al conflict via vervangt.
- Pakketten met een variant naast de maatregel die hij vervangt: het model neemt de variant (6.1); niet aangepast.
- Groepseffect van de forfaitvariant (publiek.toets-4): m-ewf-grens-d66 vervangt m-ewf-huidig. In een pakket telt het model het schrappen van het huidige forfait (winst voor eigenaren) en de variant als geheel (verlies); het saldo is het verschil. Dat is de bedoelde werking van vervangt (6.1), geen dubbeltelling.
