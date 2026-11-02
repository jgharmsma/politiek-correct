# Inventaris Wonen: koopmarkt en starters

Status in `inventaris.json`: goedgekeurd. Peildatum: 31 oktober 2026. Horizonboeking v1.10, 2 november 2026: kosten en budgettair zijn het gemiddelde van 2030 en 2035. Dezelfde dag, H11.52d-e: per kandidaatmaatregel staat de verhouding tot het huidige beleid in `zelfdeAlsSchrappen` of `vervangt`, of in geen van beide. Onderzoeker: pc-onderzoeker (modus inventaris, herstelronde 1, daarna horizon, daarna deze afbakening). Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's WON-1401 tot en met WON-1428 en WON-1451 tot en met WON-1455, nog samen te voegen met `../bronnen.json`). Geen nieuwe bron-ID in deze ronde.

Afbakening: instrumenten die de koopprijs ten opzichte van het inkomen raken, de fiscale behandeling van de eigen woning, de overdrachtsbelasting, de leennormen, en subsidies of rechten die specifiek voor kopers of starters gelden. Het aanbod (envelop, betaalmix, btw 9 procent, verkoop door corporaties als algemene bevoegdheid) staat in de inventaris woningbouw-aanbod. Huurprijsregulering en de woontoeslag staan in de inventaris betaalbaarheid-huur. De subdoelen overbelasting van jongeren en lage inkomens, en de verhouding prijs-inkomen, worden hier niet gescoord.

Kosten volgens methodiek 4.4, in miljoen euro per jaar (positief = kost geld):

- `budgettair`: effect op de overheidsbegroting, inclusief belastingderving, belastingopbrengst en publieke uitvoeringsuitgaven. Alleen voor dekking en het begrotingsoverzicht.
- `kosten`: maatschappelijke kosten. Extra overheidsuitgaven plus verplichte private kosten, min besparingen. Belastingen, premies en toeslagen zijn overdrachten en tellen niet in `kosten`.
- `kostenStatus`: `bron` als het bedrag uit een geopende bron volgt, `geschat` als na gericht zoeken geen raming voor deze maatregel is gevonden en de orde wel te schatten is (laag hoogstens de helft, hoog minstens het dubbele), `onbekend` als ook die orde ontbreekt. Bij `onbekend` zijn de bedragen `null`.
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
- Verlaagd tarief 2 procent: 5.279 in 2027 (`m-ovb-2`). De geschatte uitvoering van de hele overdrachtsbelasting staat hier één keer.
- Vrijstelling terugkoop woningen onder voorwaarden: 41 (`m-ovb-terugkoop`).
- Algemeen woningtarief van 8 naar 7 procent per 1 januari 2027 (`m-ovb-naar-7`). Het effect van één procentpunt is een schatting: midden 140, band 70 tot 280.

Het Nationaal Fonds Betaalbare Koopwoningen loopt door tot en met 2034. In 2030 staat 25 miljoen, in 2035 niets. Horizonbedrag 12,5 miljoen per jaar (`m-nfbk`). De resterende 64 miljoen in het fonds is een voorraad en is niet opgeteld.

De leennormen 2026 laten iets meer lenen, in lijn met de verwachte loonstijging (WON-1409). De wijzigingsregeling zegt dat het bijwerken van de ICT binnen het bestaande onderhoud valt: 1.100 euro per aanbieder per jaar, 20 uur maal 55 euro (WON-1452). Die post is `m-leennormen`. Burgers hebben aan deze wijziging geen extra regeldruk. De NHG staat apart (`m-nhg`): grens 470.000 euro in 2026 en 500.000 euro in 2027, premie 0,4 procent betaald door de koper. Vanaf 2027 rekent NHG bij grondgebonden woningen met label E, F of G standaard 20.000 euro extra financiering voor verduurzaming, en weegt het verwachte funderingsherstel mee (WON-1408). De schadelast van de achtervang is niet gevonden en blijft onbekend.

Gemeenten kunnen sinds 1 januari 2022 een opkoopbescherming instellen. Ongeveer 70 gemeenten hebben haar gebruikt (WON-1454). Dat is het geldende instrument (`m-opkoop-lokaal`). Het kabinet heeft aangekondigd het doel te beperken tot leefbaarheid, met een onderbouwing per wijk en een verkende WOZ-bovengrens op het gemeentelijk gemiddelde. Een wetsvoorstel moet eind 2026 in consultatie. Dat is een andere variant dan behoud, landelijke uitbreiding of afschaffing (`m-opkoop-leefbaarheid`). De Kamerbrief van 16 oktober 2026 (2026D51973) is als docx geopend. Het bronscript leest geen docx. Het nieuwsbericht van 15 oktober 2026 bevat dezelfde aankondiging.

Een doorstroombank of doorstroomhypotheek staat in het coalitieakkoord (WON-1401). Uitwerking en budget ontbreken. De aankondiging hoort bij het huidige en aangekondigde beleid (`m-doorstroomhypotheek`). De kosten blijven onbekend, omdat de vorm (bank, product, garantie of rentesubsidie) niet is gekozen.

In tabel 13 staan ook de kamerverhuurvrijstelling (7 miljoen in 2027) en een vrijstelling voor overdracht van DAEB-vastgoed tussen corporaties (27 miljoen). Die horen bij huur en bij het aanbod, niet bij deze koopinventaris.

## 2. Kandidaatmaatregelen

48 maatregelen, waarvan 16 huidig of aangekondigd beleid (`onderdeelHuidigBeleid: true`). Herkomst: kabinet en coalitieakkoord, de fracties met zetels die een programma of een KiK-fiche hebben, CPB en PBL (Keuzes in Kaart 2027-2030 en Kansrijk woonbeleid 2016), het EIB (april 2025), SEO (evaluatie eigenwoningregeling, 2019) en een gemeentelijke vergelijking uit Hengelo (2022).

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
| `m-startersvrijstelling` | Startersvrijstelling tot 555.000 euro | ja | 804 (402 tot 1608) | 0, uitvoering bij het 2-procenttarief |
| `m-ovb-2` | Verlaagd tarief 2 procent | ja | 5281 (2640,5 tot 10564) | 2 (1 tot 6), geschat |
| `m-ovb-terugkoop` | Vrijstelling terugkoop | ja | 41 (20,5 tot 82) | 0, uitvoering bij het 2-procenttarief |
| `m-ovb-naar-7` | Algemeen tarief van 8 naar 7 procent | ja | 140 (70 tot 280), schatting | 0, uitvoering bij het 2-procenttarief |
| `m-nfbk` | Koopfonds, 25 in 2030 en 0 in 2035 | ja | 12,5 | 12,5, bron |
| `m-leennormen` | Jaarlijkse leennormen | ja | 0 | 0,09 (0,02 tot 0,50), geschat |
| `m-nhg` | NHG-grens en voorwaarden 2027 | ja | onbekend | onbekend |
| `m-opkoop-lokaal` | Gemeentelijke opkoopbescherming | ja | 5 (1 tot 15), geschat | 5 (1 tot 15), geschat |
| `m-opkoop-leefbaarheid` | Beperking tot leefbaarheid en WOZ-grens | ja, aangekondigd | 1 (0,5 tot 4), geschat | 1 (0,5 tot 4), geschat |
| `m-doorstroomhypotheek` | Doorstroomhypotheek of doorstroombank | ja, aangekondigd | onbekend | onbekend |
| `m-hra-12-gl` | Aftrek in twaalf jaar uitfaseren (GL-PvdA) | nee | -7511,5 (-9499,5 tot -4197) | 1 (0,5 tot 3), geschat |
| `m-hra-12-d66` | Aftrek in twaalf jaar uitfaseren (D66) | nee | -7992,75 (-9849,5 tot -4897) | 1 (0,5 tot 3), geschat |
| `m-hra-30-cda` | Aftrek in dertig jaar uitfaseren (CDA) | nee | -3034,632 (-8249,5 tot -1797) | 1 (0,5 tot 3), geschat |
| `m-hra-15-cu` | Aftrek in vijftien jaar uitfaseren (ChristenUnie) | nee | -6580,818 (-9199,5 tot -4397) | 1 (0,5 tot 3), geschat |
| `m-hra-4-volt` | Aftrek in vier jaar afschaffen (Volt_118_b) | nee | -14999 (-15999,5 tot -14997) | 1 (0,5 tot 3), geschat |
| `m-hra-600-sp` | Afbouw boven 600.000 euro (SP) | nee | -5500 (-6000 tot -5000) | 0, uitvoering bij de aftrek |
| `m-hra-nhg-pvdd` | Afbouw boven de NHG-grens (PvdD) | nee | onbekend | 0, uitvoering bij de aftrek |
| `m-hra-ultrarijk-denk` | Aftrek weg voor ultrarijken (DENK) | nee | onbekend | 0, uitvoering bij de aftrek |
| `m-hra-52-fvd` | Aftrektarief naar 52 procent (FvD) | nee | onbekend | 0, uitvoering bij de aftrek |
| `m-ewf-grens-d66` | Forfaitgrens naar 1 miljoen (D66) | nee | -800 | 0, uitvoering bij de aftrek |
| `m-ewf-cu` | Forfait tot de gemiddelde WOZ-waarde (ChristenUnie) | nee | 525 (0 tot 1050), schatting | 0, uitvoering bij de aftrek |
| `m-ewf-ja21` | Forfait 0 procent tot 500.000 euro (JA21) | nee | -1425 (-2750 tot -100) | 0, uitvoering bij de aftrek |
| `m-ewf-af-volt` | Forfait afschaffen (Volt_119) | nee | 3801 (3800,5 tot 3803) | 1 (0,5 tot 3), geschat |
| `m-ewf-af-fvd` | Forfait af, woning blijft in box 1 (FvD) | nee | onbekend | 0, uitvoering bij de aftrek |
| `m-box3-volt` | Eigen woning naar box 3 (Volt_290) | nee | -8395 (-13398 tot -3385) | 5 (2 tot 15), geschat |
| `m-ovb-af-ja21` | Overdrachtsbelasting afschaffen (JA21) | nee | 4698 (4694 tot 4699) | -2 (-6 tot -1), geschat |
| `m-ovb-2-fvd` | Overdrachtsbelasting 2 procent (FvD) | nee | onbekend | 0, uitvoering bij het 2-procenttarief |
| `m-ovb-vrijstelling-weg-volt` | Vrijstellingen en verlaagd tarief weg (Volt_137) | nee | -3800 | 0, uitvoering bij het 2-procenttarief |
| `m-studieschuld-niet` | Studieschuld niet meewegen (D66 en BBB) | nee | onbekend | onbekend |
| `m-studieschuld-maatwerk-gl` | Maatwerk bij studieschuld (GL-PvdA) | nee | onbekend | onbekend |
| `m-studieschuld-garantie-volt` | Staatsgarantie studieschuld (Volt) | nee | onbekend | onbekend |
| `m-leennorm-sgp` | Leennormen beheerst laten dalen (SGP) | nee | onbekend | onbekend |
| `m-ltv-90` | LTV in tien jaar naar 90 procent (CPB/PBL 2016) | nee | onbekend | onbekend |
| `m-opkoop-landelijk-gl` | Landelijke opkoopbescherming (GL-PvdA) | nee | 18 (8 tot 40), geschat | 18 (8 tot 40), geschat |
| `m-zelfbewoning-weg-vvd` | Lokale zelfbewoningsplicht schrappen (VVD) | nee | onbekend | onbekend |
| `m-startersfonds-gl` | Startersfonds tot 30 procent (GL-PvdA) | nee | onbekend | onbekend |
| `m-kooprecht-vvd` | Kooprecht sociale grondgebonden huurwoning (VVD) | nee | onbekend | onbekend |
| `m-koopwet-vvd` | Betaalbare koopwet, 25 procent (VVD) | nee | onbekend | onbekend |
| `m-hillen-herstel` | Wet Hillen volledig terug (50PLUS) | nee | onbekend | 0, uitvoering bij de aftrek |
| `m-hillen-af` | Resterende Hillen-aftrek af (D66, CU, Volt) | nee | -602,778 (-700 tot -350) | 0, uitvoering bij de aftrek |
| `m-financieringskosten-af-ja21` | Financieringskostenaftrek af (JA21) | nee | -700 | 0, uitvoering bij de aftrek |
| `m-lokale-binding-bbb` | Lokaal aandeel boven 50 procent (BBB) | nee | onbekend | onbekend |

De band van `m-ovb-naar-7` en van `m-hra-600-sp` is geen half-dubbelband: de eerste is een schatting van één procentpunt die in 2030 en 2035 gelijk blijft, de tweede de partijrange van 5 tot 6 miljard per jaar. De band van `m-hillen-af` is het tempo tussen het 2030-bedrag en nul in 2048, niet het verschil tussen Volt en D66.

### Verhouding tot huidig beleid (H11.52d-e)

De zestien maatregelen met `onderdeelHuidigBeleid: true` zijn de referentie en hebben geen veld. Een kandidaat krijgt `zelfdeAlsSchrappen` als hij niets anders doet dan één lopende regeling volledig en per direct laten vervallen. Hij krijgt `vervangt` als hij dezelfde regeling anders inricht (afbouw over 4, 12, 15 of 30 jaar, een grens, een tarief of een gedeeltelijke afschaffing). Twee kandidaten met hetzelfde `vervangt`-doel sluiten elkaar uit. Raakt één kandidaat twee lopende regelingen, dan wijst het veld naar de regeling waarvan hij de variant is; de andere staat in de omschrijving. Een zelfstandig instrument dat naast de lopende regeling kan bestaan, krijgt geen veld. Geen nieuwe bron: de afbakening volgt de al vastgelegde omschrijvingen.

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
| `m-box3-volt` | geen | KiK telt de verplaatsing apart op naast aftrek en forfait |
| `m-financieringskosten-af-ja21` | `zelfdeAlsSchrappen` | `m-financieringskosten-aftrek` |
| `m-hillen-af` | `zelfdeAlsSchrappen` | `m-hillen-rest` |
| `m-hillen-herstel` | `vervangt` | `m-hillen-rest` |
| `m-ovb-af-ja21` | `vervangt` | `m-ovb-2` (ook startersvrijstelling, 7 procent en terugkoop) |
| `m-ovb-2-fvd` | `vervangt` | `m-ovb-2` (ook ruimere startersvrijstelling en 7 procent naar 2) |
| `m-ovb-vrijstelling-weg-volt` | `vervangt` | `m-ovb-2` (ook startersvrijstelling, familiebedrijf en cultuurgrond) |
| `m-studieschuld-niet` | geen | uitzondering naast de leennormen |
| `m-studieschuld-maatwerk-gl` | geen | maatwerk naast de leennormen |
| `m-studieschuld-garantie-volt` | geen | garantie naast de leennormen |
| `m-leennorm-sgp` | `vervangt` | `m-leennormen` |
| `m-ltv-90` | geen | aparte limiet naast de jaarlijkse leennormen |
| `m-opkoop-landelijk-gl` | geen | uitbreiding, bestaande gemeenten blijven bij `m-opkoop-lokaal` |
| `m-zelfbewoning-weg-vvd` | `zelfdeAlsSchrappen` | `m-opkoop-lokaal` |
| `m-startersfonds-gl` | geen | eigen fonds naast `m-nfbk` |
| `m-kooprecht-vvd` | geen | nieuw recht |
| `m-koopwet-vvd` | geen | verschuiving van rijksgeld |
| `m-lokale-binding-bbb` | geen | hoger lokaal aandeel bij toewijzing |

`m-erfpacht-aftrek` en `m-restschuld-renteaftrek` hebben geen kandidaatvariant. `m-ovb-terugkoop` en `m-ovb-naar-7` hebben er ook geen eigen; zij vallen alleen mee in de afschaffing van JA21. `m-opkoop-leefbaarheid` is zelf aangekondigd beleid en krijgt geen veld.

### Kwadrant

Behoudend: voortbouwen op of terugkeren naar een bestaand instrument. Vernieuwend: een tempo, een grens of een instrument dat het huidige stelsel verandert.

| | Behoudend | Vernieuwend |
|---|---|---|
| **Markt** | 6 | 4 |
| **Midden** | 12 | 9 |
| **Overheid** | 7 | 10 |

Alle vier de hoeken zijn gedekt. Het midden van behoudend-vernieuwend is niet gebruikt. 6 + 4 + 12 + 9 + 7 + 10 = 48.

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
- De actualisering van Kansrijk woonbeleid (juni 2020) is in deze herstelronde niet geopend. K9 blijft de editie 2016. Het niet openen voegt geen ontbrekende optie toe die de toets als blokkade noemde.
- Help to Buy en het Vlaamse registratierecht: geen primaire pagina geopend.

## 3. Pakketten

Negen samenhangende pakketten (methodiek 6.1, band 5 tot 10). Geen voorkeur.

| Pakket | Kern |
|---|---|
| `p-huidig` | De zestien maatregelen die gelden of zijn aangekondigd, inclusief de drie kleine aftrekposten, de NHG, de beperking van de opkoopbescherming en de doorstroomhypotheek. |
| `p-afbouw-gl` | Afbouw in twaalf jaar (GL-PvdA), startersfonds, landelijke opkoopbescherming en maatwerk bij studieschuld. Niet de onvoorwaardelijke uitzondering van D66 en BBB. |
| `p-afbouw-d66` | Afbouw in twaalf jaar, forfaitgrens naar 1 miljoen, resterende Hillen-aftrek eraf, studieschuld buiten de toets. |
| `p-afbouw-cda` | Alleen de dertigjaarsafbouw. De opbrengst gaat een-op-een naar de inkomstenbelasting. |
| `p-volt-snel` | Volt_118_b, Volt_119, Volt_290, Volt_120 en Volt_137 samen, zoals KiK ze apart optelt. Geen keuze tussen afbouw en box 3. |
| `p-ja21` | Hele overdrachtsbelasting weg, forfait van JA21, financieringskostenaftrek af. Ook niet-woningen blijven in JA21_120. |
| `p-sp` | Afbouw boven 600.000 euro. De besteding hoort bij het woonfonds in de aanbodinventaris. |
| `p-ltv` | Alleen de planbureauvariant van 90 procent. |
| `p-kooprecht` | Kooprecht, koopwet en het schrappen van de zelfbewoningsplicht, met behoud van de fiscale eigenwoningposten, het fonds, de leennorm, de NHG en het 2-procenttarief. |

De SGP-leennorm, de staatsgarantie van Volt, het herstel van de Wet Hillen en de verhoging van de lokale voorrang door BBB blijven beschikbaar voor een lokale zoektocht (H11.42).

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

1. **Kostenstatus.** Van de 48 maatregelen: 1 `bron` (het koopfonds), 35 `geschat`, 12 `onbekend`. Onbekend blijven de NHG-schadelast, beide studieschuldroutes en de staatsgarantie, de SGP-leennorm, de LTV van 90 procent in euro's van nu, het schrappen van de zelfbewoningsplicht, het startersfonds, het kooprecht, de koopwet, de doorstroomhypotheek en de verhoging van de lokale voorrang. Bij studieschuld en maatwerk is een administratieve deelpost benoemd (orde van het ICT-onderhoud, 0,02 tot 0,50 miljoen) en niet als totaal geboekt.
2. **Zoektocht per onbekende.** Per post staat in het JSON-veld welke bronnen zijn geopend en waarom een vergelijking niet het totaal sluit. De Hengelo-raming is niet als besparing op de VVD-zelfbewoningsplicht gezet: dat is een ander instrument. De memorie van de Huisvestingswet (WON-1455, §6) noemt een beperkte lastenverhoging voor een koopvergunning en beroepsvoorrang, zonder eurobedrag voor een percentage boven 50.
3. **Twee boekingsbases.** Tabel 13 is het niveau in 2027. KiK is een mutatie in 2030 tegenover oktober 2025, plus een structureel bedrag in dezelfde prijzen (2026) en hetzelfde volume (2030). Een pakket dat een tabelpost en een KiK-mutatie bevat, mag ze nog steeds niet als één optelsom lezen. Beide zijn wel naar hetzelfde horizonvenster gezet: het gemiddelde van 2030 en 2035.
4. **Uitvoering eigen woning.** SEO (2019, §7.2-7.3) raamt de publieke uitvoering op enkele miljoenen binnen 350 tot 400 miljoen voor de hele inkomstenbelasting, en de private regeldruk op 4,3 tot 8,5 miljoen (prijspeil rond 2017). De schatting 10 (5 tot 25) is geen brongetal. Aanname: dat jaarbedrag geldt in 2030 en in 2035. De aangifte is niet te splitsen. Andere eigenwoningposten hebben daarom marginale uitvoering 0.
5. **Uitvoering overdrachtsbelasting.** Geen eurobedrag gevonden. Schatting 2 (1 tot 6) op `m-ovb-2`. Afschaffing door JA21 boekt de spiegelbeeldige besparing. De akte zelf blijft buiten die 2.
6. **Leennormen en opkoopbescherming.** Geen aanbiedersregister geopend. Aanname 20 tot 400 aanbieders maal 1.100 euro. Opkoop: 70 maal 65.000 euro uit Hengelo 2022, band 1 tot 15. Landelijke uitbreiding alleen de gemeenten die de regeling nog niet hebben, orde 280, band 8 tot 40. Prijspeil 2022 is niet met een CPI geïndexeerd.
7. **SP, Forum 52 procent, LTV 2016.** Ongewijzigd onbekend waar de bron geen bedrag geeft. De 0,2 miljard van K9 is een oude overdracht en is niet herijkt. Het ChristenUnie-forfait heeft wel een horizonbedrag: 0 in 2030 volgens de KiK-tabel, 2,1 miljard structureel, grenzen naar 1 miljoen in 2040, gemiddelde 525.
8. **Programma's in kolommen.** Citaten blijven aaneengesloten stukken uit `pdftotext -layout`.
9. **Horizon, geen kaspad (H11.53).** Elk veld is het gemiddelde van 2030 en 2035. Koopfonds: 25 in 2030 en 0 in 2035, gemiddelde 12,5. Laag en hoog zijn 12,5. Wet Hillen, resterend niveau: lineair van 297 in 2027 naar 0 in 2048 (CU_207), gemiddelde 219,214, band 84,75 tot 297. Afschaffing van die rest: lineair van 700 in 2030 naar 0 in 2048, gemiddelde 602,778. Hypotheekrenteaftrek, afbouw: lineaire euro-ingroei van het 2030-bedrag naar het structurele bedrag over de resterende jaren (twaalf jaar tot 2038, dertig jaar met 13 procent in 2030, vijftien jaar tot 2041, vier jaar klaar in 2030). De band loopt van "2035 blijft op 2030" tot "2035 ligt al op het structurele bedrag", begrensd door dat structurele bedrag. Eigenwoningforfait ChristenUnie: 0 in 2030, 2.100 in 2040, gemiddelde 525, band 0 tot 1.050. JA21-forfait en box 3 van Volt: geen jaar bij het structurele bedrag. Het midden is het midden van "2035 blijft op 2030" en "2035 ligt al op het structurele niveau". Tabel 13 zonder pad na 2027: het peil van 2027 geldt in beide horizonjaren, band van helft tot dubbele, behalve waar de bron een dalend plafond geeft. Posten zonder jaar (SP, tariefstap naar 7 procent, fiches met één bedrag) houden dat jaarbedrag. Onbekend blijft onbekend. Geen maatregel in deze inventaris heeft een eigen dekking die een ander instrument uit dezelfde lijst vereist. De envelop, het Nationaal Woonfonds en de lagere inkomstenbelasting staan niet in deze lijst. `dekking.vereist` is daarom nergens gezet. Een id uit een andere inventaris zou het rekenmodel de maatregel altijd laten uitsluiten.

## 7. Bronnen

33 bronnen in `bronnen-inventaris.json`. 234 bronverwijzingen in `inventaris.json`. De horizonronde voegt citaten toe aan bestaande ID's (WON-1402, WON-1411), geen nieuw ID. Eerdere ID's in deze map: WON-1451 (SEO), WON-1452 (wijzigingsregeling), WON-1453 (Hengelo), WON-1454 (nieuwsbericht opkoopbescherming), WON-1455 (memorie Huisvestingswet). WON-1451 noemt augustus 2019, geen dag.

WON-1411 is een CPB-rapport. Partijbedragen zijn de boeking van de voorstellen, geen aanbeveling en geen score van deze inventaris.
