# Inventaris Wonen: koopmarkt en starters

Status in `inventaris.json`: concept. Peildatum: 31 oktober 2026. Onderzoeker: pc-onderzoeker (modus inventaris). Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's WON-1401 tot en met WON-1428, nog samen te voegen met `../bronnen.json`).

Afbakening: instrumenten die de koopprijs ten opzichte van het inkomen raken, de fiscale behandeling van de eigen woning, de overdrachtsbelasting, de leennormen, en subsidies of rechten die specifiek voor kopers of starters gelden. Het aanbod (envelop, betaalmix, btw 9 procent, verkoop door corporaties als algemene bevoegdheid) staat in de inventaris woningbouw-aanbod. Huurprijsregulering en de woontoeslag staan in de inventaris betaalbaarheid-huur. De subdoelen overbelasting van jongeren en lage inkomens, en de verhouding prijs-inkomen, worden hier niet gescoord.

Kosten volgens methodiek 4.4, in miljoen euro per jaar (positief = kost geld):

- `budgettair`: effect op de overheidsbegroting, inclusief belastingderving en belastingopbrengst. Alleen voor dekking en het begrotingsoverzicht.
- `kosten`: maatschappelijke kosten. Extra overheidsuitgaven plus verplichte private kosten, min besparingen. Belastingen, premies en toeslagen zijn overdrachten en tellen niet in `kosten`. Een 0 met status `bron` staat er alleen als de geopende bron een overdracht beschrijft en geen apart uitvoeringsbedrag noemt.
- `kostenStatus`: `bron` als het bedrag uit een geopende bron volgt, `geschat` als na gericht zoeken geen raming is gevonden en de orde van grootte wel te schatten is (laag hoogstens de helft, hoog minstens het dubbele), `onbekend` als ook die orde ontbreekt. Bij `onbekend` zijn de bedragen `null`.
- KiK-bedragen zijn het effect in 2030 ten opzichte van het basispad van oktober 2025. Het structurele bedrag van een later jaar staat in de toelichting en niet in de band. Een kaspad (NFBK) is evenmin een onzekerheidsband.

## 1. Huidig beleid op de peildatum

Op 31 oktober 2026 regeert het minderheidskabinet-Jetten (D66, VVD, CDA). De Tweede Kamer telt 17 fracties. Volt is een eenmansfractie. Groep-Markuszower (7) en Groep-Keijzer (1) zijn afsplitsingen (WON-1410). D66 is met 26 zetels de grootste. NSC heeft geen zetels en geen maatregel in deze inventaris.

Het coalitieakkoord laat de fiscale behandeling van de eigen woning ongewijzigd (WON-1401). Tabel 13 van de begroting VRO 2027 geeft het budgettair belang op transactiebasis, in miljoen euro (WON-1402):

- Hypotheekrenteaftrek: 9.408 (2025), 10.698 (2026), 12.123 (2027). Het jaarveld is 12.123. De posten financieringskosten (769), erfpacht (39) en restschuld (3) in 2027 zitten daar niet in (`m-hra-huidig`).
- In 2026 is de aftrek in de hoogste schijf beperkt tot 37,56 procent (WON-1405). Het Belastingplan 2027 verhoogt dat maximum van 37,59 naar 38,16 procent, mee met de tweede schijf (WON-1403). Dat is het huidige pad, geen nieuwe afbouw.
- Eigenwoningforfait: min 2.807 (2025), min 3.147 (2026), min 3.412 (2027). Het standaardtarief is 0,35 procent in 2023 tot en met 2026 (WON-1403, tabel 77). Het jaarveld is min 3.412 (`m-ewf-huidig`).
- Aftrek wegens geen of geringe eigenwoningschuld (resterende Wet Hillen): 382, 339 en 297. Het jaarveld is 297 (`m-hillen-rest`).
- Vrijstelling overdrachtsbelasting voor starters: 691, 761 en 804. In 2026 geldt die voor kopers van 18 tot 35 jaar, eenmaal, bij zelfbewoning, tot een woningwaarde van 555.000 euro (WON-1404, WON-1406). Het jaarveld is 804 (`m-startersvrijstelling`).
- Verlaagd tarief van 2 procent voor woningen die de koper zelf bewoont en die niet onder de vrijstelling vallen: 7.992, 5.799 en 5.279. Het jaarveld is 5.279 (`m-ovb-2`).
- Vrijstelling bij terugkoop van woningen onder voorwaarden: 56, 46 en 41. Het jaarveld is 41 (`m-ovb-terugkoop`).
- Algemeen woningtarief 7 procent: 2025 niet van toepassing, 302 in 2026, 490 in 2027. Op de peildatum is het tarief voor wie de woning niet zelf bewoont 8 procent. Per 1 januari 2027 wordt dat 7 procent (WON-1402). Het effect van die ene procentpunt is geen officiële cel. De schatting staat bij `m-ovb-naar-7`.

Het Nationaal Fonds Betaalbare Koopwoningen loopt door. De begroting zet er cumulatief 100 miljoen euro bij in 2028 tot en met 2034: 25 miljoen per jaar in 2029 en 2030, daarna 20, 15, 10 en 5 miljoen, met een kasschuif van 12,5 miljoen van 2029 naar 2028. Het jaarveld is 25, met laag 0 omdat de nieuwe reeks in 2027 nog leeg is (`m-nfbk`). Het nieuwsbericht van 13 oktober 2026 noemt daarnaast 64 miljoen die nu nog in het fonds zit. Die voorraad is niet bij de 25 opgeteld. De terugvloeiing in 2030-2032 heeft geen jaarbedrag en is niet afgetrokken.

De leennormen 2026 laten huishoudens iets meer lenen, in lijn met de verwachte loonstijging (WON-1409). De NHG-grens is 470.000 euro in 2026 en 498.200 euro met energiebesparende voorzieningen (WON-1407). In 2027 wordt de grens 500.000 euro. De eenmalige premie blijft 0,4 procent en betaalt de koper (WON-1408). Gemeenten kunnen sinds 1 januari 2022 een opkoopbescherming toepassen (WON-1413). Beide instrumenten hebben geen eurobedrag (`m-leennormen`, `m-opkoop-lokaal`).

Een doorstroombank of doorstroomhypotheek staat in het coalitieakkoord en heeft geen budgetregel. Die telt als kandidaat, niet als huidig instrument (`m-doorstroomhypotheek`).

## 2. Kandidaatmaatregelen

40 maatregelen, waarvan 10 huidig beleid (`onderdeelHuidigBeleid: true`). Herkomst: kabinet en coalitieakkoord, de fracties met zetels die een programma of een KiK-fiche hebben, CPB en PBL (Keuzes in Kaart 2027-2030 en Kansrijk woonbeleid 2016), het EIB (april 2025) en Duitsland via die CPB/PBL-studie.

De band van `m-ovb-naar-7` (70 tot 280) is een schatting van het budgettaire effect. De maatschappelijke kosten blijven 0, status `bron`, omdat het een overdracht is. De band van `m-hra-600-sp` (min 6.000 tot min 5.000) is de partijrange van 5 tot 6 miljard, geen half-dubbelband. De band 0 tot 25 bij het fonds is het kaspad.

| ID | Maatregel | Herkomst | Huidig beleid | Kwadrant (markt-overheid / behoudend-vernieuwend) | Budgettair mln/jaar (band) | Maatschappelijk mln/jaar |
|---|---|---|---|---|---|---|
| `m-hra-huidig` | Hypotheekrenteaftrek, aftrektarief gekoppeld aan de tweede schijf | Begroting VRO 2027, Belastingdienst, coalitie, PVV, VVD, BBB | ja | midden / behoudend | 12123 (12123 tot 12123) | 0 (0 tot 0) |
| `m-ewf-huidig` | Eigenwoningforfait, standaardtarief 0,35 procent | Antwoorden Miljoenennota 2027, Begroting VRO 2027 | ja | midden / behoudend | -3412 (-3412 tot -3412) | 0 (0 tot 0) |
| `m-hillen-rest` | Resterende aftrek bij geen of geringe eigenwoningschuld | Begroting VRO 2027 | ja | midden / behoudend | 297 (297 tot 297) | 0 (0 tot 0) |
| `m-startersvrijstelling` | Startersvrijstelling overdrachtsbelasting tot 555.000 euro | Belastingdienst, Rijksoverheid, Begroting VRO 2027 | ja | midden / behoudend | 804 (804 tot 804) | 0 (0 tot 0) |
| `m-ovb-2` | Verlaagd tarief 2 procent voor zelfbewoning | Belastingdienst, Begroting VRO 2027 | ja | midden / behoudend | 5279 (5279 tot 5279) | 0 (0 tot 0) |
| `m-ovb-terugkoop` | Vrijstelling terugkoop woningen onder voorwaarden | Begroting VRO 2027 | ja | midden / behoudend | 41 (41 tot 41) | 0 (0 tot 0) |
| `m-ovb-naar-7` | Algemeen woningtarief van 8 naar 7 procent | Begroting VRO 2027, Belastingdienst | ja | markt / behoudend | 140 (70 tot 280), schatting in budgettair | 0 (0 tot 0) |
| `m-nfbk` | Nationaal Fonds Betaalbare Koopwoningen, plus 100 miljoen in 2028-2034 | Begroting VRO 2027, Rijksoverheid, coalitie | ja | midden / behoudend | 25 (0 tot 25) | 25 (0 tot 25) |
| `m-leennormen` | Leennormen 2026 en NHG-grens | Kamerbrief, NHG, Rijksoverheid | ja | overheid / behoudend | onbekend | onbekend |
| `m-opkoop-lokaal` | Gemeentelijke opkoopbescherming | EIB | ja | overheid / behoudend | onbekend | onbekend |
| `m-hra-12-gl` | Hypotheekrenteaftrek in twaalf jaar uitfaseren (GL-PvdA) | GroenLinks-PvdA, KiK GL-PvdA_219, CPB | nee | midden / vernieuwend | -4200 (-4200 tot -4200) | 0 (0 tot 0) |
| `m-hra-12-d66` | Hypotheekrenteaftrek in twaalf jaar uitfaseren (D66) | D66, KiK D66_245 | nee | midden / vernieuwend | -4900 (-4900 tot -4900) | 0 (0 tot 0) |
| `m-hra-30-cda` | Hypotheekrenteaftrek in dertig jaar uitfaseren (CDA) | CDA, KiK CDA_112 | nee | midden / behoudend | -1800 (-1800 tot -1800) | 0 (0 tot 0) |
| `m-hra-15-cu` | Hypotheekrenteaftrek in vijftien jaar uitfaseren (ChristenUnie) | KiK CU_206 | nee | midden / vernieuwend | -4400 (-4400 tot -4400) | 0 (0 tot 0) |
| `m-hra-4-volt` | Hypotheekrenteaftrek in vier jaar afschaffen (Volt) | KiK Volt_118_b, Duitsland via CPB/PBL 2016 | nee | overheid / vernieuwend | -16000 (-16000 tot -16000) | 0 (0 tot 0) |
| `m-hra-600-sp` | Aftrek versneld afbouwen boven 600.000 euro (SP) | SP | nee | overheid / vernieuwend | -5500 (-6000 tot -5000) | 0 (0 tot 0) |
| `m-hra-nhg-pvdd` | Aftrek versneld afbouwen boven de NHG-grens (PvdD) | Partij voor de Dieren | nee | overheid / vernieuwend | onbekend | 0 (0 tot 0) |
| `m-hra-ultrarijk-denk` | Aftrek schrappen voor ultrarijken (DENK) | DENK | nee | overheid / vernieuwend | onbekend | 0 (0 tot 0) |
| `m-hra-52-fvd` | Maximaal aftrektarief naar 52 procent (FvD) | Forum voor Democratie | nee | markt / behoudend | onbekend | 0 (0 tot 0) |
| `m-ewf-grens-d66` | Hoogste schijfgrens eigenwoningforfait naar 1 miljoen (D66) | KiK D66_261, D66 | nee | overheid / vernieuwend | -800 (-800 tot -800) | 0 (0 tot 0) |
| `m-ewf-cu` | Eigenwoningforfait omlaag tot de gemiddelde WOZ-waarde (ChristenUnie) | KiK CU_199 | nee | midden / vernieuwend | onbekend | 0 (0 tot 0) |
| `m-ewf-ja21` | Forfait 0 procent tot 500.000 euro, daarboven 1 procent (JA21) | KiK JA21_134 | nee | midden / vernieuwend | -100 (-100 tot -100) | 0 (0 tot 0) |
| `m-ewf-af-volt` | Eigenwoningforfait afschaffen (Volt) | KiK Volt_119 | nee | markt / vernieuwend | 3800 (3800 tot 3800) | 0 (0 tot 0) |
| `m-ewf-af-fvd` | Eigenwoningforfait afschaffen, woning blijft in box 1 (FvD) | Forum voor Democratie | nee | markt / behoudend | onbekend | 0 (0 tot 0) |
| `m-box3-volt` | Eigen woning naar box 3 (Volt) | KiK Volt_290, Volt | nee | overheid / vernieuwend | -3400 (-3400 tot -3400) | 0 (0 tot 0) |
| `m-ovb-af-ja21` | Overdrachtsbelasting afschaffen (JA21) | KiK JA21_120, JA21 | nee | markt / vernieuwend | 4700 (4700 tot 4700) | 0 (0 tot 0) |
| `m-ovb-2-fvd` | Overdrachtsbelasting 2 procent, ruimere startersvrijstelling (FvD) | Forum voor Democratie | nee | markt / behoudend | onbekend | 0 (0 tot 0) |
| `m-ovb-vrijstelling-weg-volt` | Verlaagd tarief en vrijstellingen overdrachtsbelasting afschaffen (Volt) | KiK Volt_137 | nee | overheid / vernieuwend | -3800 (-3800 tot -3800) | 0 (0 tot 0) |
| `m-studieschuld-niet` | Studieschuld niet meewegen bij de hypotheek | D66, GroenLinks-PvdA, BBB | nee | markt / vernieuwend | onbekend | onbekend |
| `m-studieschuld-garantie-volt` | Staatsgarantie voor de studieschuld (Volt) | Volt | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-leennorm-sgp` | Leennormen beheerst laten dalen (SGP) | SGP | nee | overheid / behoudend | onbekend | onbekend |
| `m-ltv-90` | Maximale loan-to-value in tien jaar naar 90 procent | CPB en PBL, Kansrijk woonbeleid 2016 | nee | overheid / behoudend | onbekend | onbekend |
| `m-opkoop-landelijk-gl` | Landelijke opkoopbescherming (GL-PvdA) | GroenLinks-PvdA | nee | overheid / behoudend | onbekend | onbekend |
| `m-zelfbewoning-weg-vvd` | Lokale zelfbewoningsplicht schrappen (VVD) | VVD | nee | markt / behoudend | onbekend | onbekend |
| `m-startersfonds-gl` | Startersfonds tot 30 procent van de koopprijs (GL-PvdA) | GroenLinks-PvdA | nee | midden / vernieuwend | onbekend | onbekend |
| `m-kooprecht-vvd` | Wettelijk kooprecht voor de eigen grondgebonden sociale huurwoning (VVD) | VVD | nee | markt / vernieuwend | onbekend | onbekend |
| `m-koopwet-vvd` | Betaalbare koopwet: rijksgeld vooral naar koop, 25 procent van de projecten (VVD) | VVD, coalitie ter vergelijking | nee | markt / behoudend | onbekend | onbekend |
| `m-doorstroomhypotheek` | Doorstroomhypotheek of doorstroombank | Coalitieakkoord | nee | midden / vernieuwend | onbekend | onbekend |
| `m-hillen-herstel` | Wet Hillen volledig terug (50PLUS) | 50PLUS | nee | midden / behoudend | onbekend | 0 (0 tot 0) |
| `m-lokale-binding-bbb` | Voorrang bij toewijzing voor lokale binding (BBB) | BBB | nee | overheid / behoudend | onbekend | onbekend |

### Kwadrant

Behoudend: voortbouwen op of terugkeren naar een bestaand instrument. Vernieuwend: een tempo, een grens of een instrument dat het huidige stelsel verandert.

| | Behoudend | Midden | Vernieuwend |
|---|---|---|---|
| **Markt** | 6 (tarief van 8 naar 7 procent, aftrektarief 52 procent, forfait afschaffen in box 1, overdrachtsbelasting 2 procent, zelfbewoningsplicht schrappen, betaalbare koopwet) | 0 | 4 (forfait afschaffen Volt, overdrachtsbelasting afschaffen, studieschuld niet meewegen, kooprecht) |
| **Midden** | 9 (hypotheekrenteaftrek, eigenwoningforfait, Hillen-rest, startersvrijstelling, tarief 2 procent, terugkoopvrijstelling, koopfonds, afbouw in dertig jaar, Hillen terug) | 0 | 7 (afbouw twaalf jaar GL-PvdA, afbouw twaalf jaar D66, afbouw vijftien jaar, forfait ChristenUnie, forfait JA21, startersfonds, doorstroomhypotheek) |
| **Overheid** | 6 (leennormen, gemeentelijke opkoopbescherming, leennormen SGP, LTV naar 90 procent, landelijke opkoopbescherming, lokale binding) | 0 | 8 (aftrek in vier jaar weg, afbouw boven 600.000 euro, afbouw boven NHG, aftrek voor ultrarijken weg, forfaitgrens D66, woning naar box 3, vrijstellingen overdrachtsbelasting weg, staatsgarantie studieschuld) |

Alle vier de hoeken zijn gedekt. Het midden van behoudend-vernieuwend is niet gebruikt: elk voorstel is een voortzetting of een wijziging van het stelsel. 6 + 4 + 9 + 7 + 6 + 8 = 40.

### Overlap met de andere woninginventarissen

Zelfde instrument, andere ID. Bij samenvoeging één keer tellen.

- `m-ovb-naar-7` is `m-ovb-investeerders-7` in betaalbaarheid-huur. Daar is het budgettaire midden ook 140, met een smallere band (120 tot 190). Hier is de band 70 tot 280, de ruime band bij een schatting. De dekking is in beide inventarissen zonder eigen maatregel.
- `m-koopwet-vvd` gebruikt het quotum van 25 procent betaalbare koop dat in woningbouw-aanbod al in `m-betaalmix` staat, samen met 30 procent sociale huur. Het verschil is de verschuiving van het rijksgeld en het schrappen van andere betaalbaarheidseisen. Geen tweede quotum en geen tweede envelop.
- `m-kooprecht-vvd` overlapt met `m-verkoop-corporaties` en botst met `m-pvdd-verkoop-een-op-een` in woningbouw-aanbod. Het is een recht van de huurder, geen algemene verkoopbevoegdheid.
- `m-hra-600-sp` noemt 5 tot 6 miljard opbrengst die terugvloeit in het Nationaal Woonfonds. Dat fonds is `m-sp-woonfonds` (30 miljard, geschat 3.000 per jaar). De besteding staat daar. Hier staat alleen de fiscale opbrengst.
- Uitbreiding van het koopfonds door Volt overlapt met `m-volt-subsidies` (1 miljard bundeling, inclusief het fonds) in woningbouw-aanbod. Die miljard is hier niet opnieuw geboekt.
- `m-zelfbewoning-weg-vvd` staat in één zin met het schrappen van de Wet betaalbare huur en het verbod op tijdelijke contracten. Die twee delen zijn `m-wbh-afschaffen` en `m-tijdelijke-contracten` in betaalbaarheid-huur. Alleen de zelfbewoningsplicht staat hier.
- De btw van 9 procent (`m-d66-btw9` en `m-btw-sociale-middenhuur`) en een woontoeslag voor kopers zijn niet opnieuw opgenomen. Een aparte kooptoeslag is in de geopende programma's niet gevonden.

### Wat niet als aparte maatregel is opgenomen

- NSC: geen zetels. Fiches NSC_206 (overdrachtsbelasting naar 6 procent) en NSC_159 (de dertigjaarstermijn van de aftrek schrappen) zijn niet overgenomen.
- JA21_124 en CDA_109 heten startersaftrek en gaan over de zelfstandigenaftrek, niet over de koopmarkt.
- De 25 procent betaalbare koop en de woondealmix als zodanig: al `m-betaalmix`.
- Het bouwcrisisplan van de PVV: al `m-pvv-crisisplan`. Het programma laat de hypotheekrenteaftrek staan. Die zin is herkomst van `m-hra-huidig`.
- Groep-Markuszower en Groep-Keijzer: geen eigen programma.
- Rli, "Wonen in verandering" (juni 2015): geopend. De tekst bespreekt de hypotheekrenteaftrek en levert geen apart instrument voor 2026. Geen bron-ID, omdat er geen citaat in de inventaris staat.
- Raad van State: geen advies over de koopmarkt geopend dat een ander instrument toevoegt.
- IBO woningbouw en grond hoort bij het aanbod. Een IBO dat alleen de eigen woning behandelt, is niet geopend.
- De actualisering van Kansrijk woonbeleid (juni 2020, genoemd op het voorblad van de editie 2016) is niet geopend. De maatregel K9 komt uit de editie 2016.
- Help to Buy in het Verenigd Koninkrijk en het Vlaamse registratierecht: geen primaire pagina geopend. Het startersfonds is daarom alleen het GL-PvdA-voorstel.

## 3. Pakketten

Tien samenhangende pakketten (methodiek 6.1, band 5 tot 10). Geen voorkeur. Tempo's van dezelfde aftrek, en de twee Volt-vormgevingen van de eigen woning, zitten niet bij elkaar.

| Pakket | Kern |
|---|---|
| `p-huidig` | De tien maatregelen die op de peildatum gelden of in de begroting 2027 staan, inclusief de verlaging van 8 naar 7 procent en de reeks van het koopfonds. |
| `p-afbouw-gl` | Afbouw in twaalf jaar (GL-PvdA) bovenop de huidige aftrek, plus startersfonds, landelijke opkoopbescherming en studieschuld buiten de toets. De afbouw van D66, de ChristenUnie en het CDA zit er niet bij. |
| `p-afbouw-d66` | Afbouw in twaalf jaar (D66), forfaitgrens naar 1 miljoen, studieschuld buiten de toets. De niet-doorgerekende variant "helft van de resterende looptijd" is geen tweede bedrag. |
| `p-afbouw-cda` | Alleen de dertigjaarsafbouw. De opbrengst gaat een-op-een naar de inkomstenbelasting. |
| `p-volt-snel` | Aftrek in vier jaar weg, forfait weg, verlaagd tarief en startersvrijstelling weg. De verplaatsing naar box 3 zit er niet bij. |
| `p-volt-box3` | Eigen woning naar box 3, plus het schrappen van de vrijstellingen in de overdrachtsbelasting. De losse afschaffing van aftrek en forfait zit er niet bij. |
| `p-ja21` | Hele overdrachtsbelasting weg en het forfait van JA21. De 2 procent van Forum zit er niet bij: de afschaffing omvat de tarieven al. |
| `p-sp` | Afbouw boven 600.000 euro. De opbrengst hoort bij het woonfonds in de aanbodinventaris en is hier geen tweede uitgave. |
| `p-ltv` | Alleen de planbureauvariant van 90 procent. De SGP-zin zonder procent zit er niet bij. |
| `p-kooprecht` | Kooprecht, koopwet en het schrappen van de zelfbewoningsplicht, met behoud van de aftrek, het fonds, de leennorm, de vrijstelling en het 2-procenttarief. De landelijke opkoopbescherming zit er niet bij. |

De SGP-leennorm, de staatsgarantie van Volt, het herstel van de Wet Hillen, de doorstroomhypotheek en de lokale binding van BBB blijven beschikbaar voor een lokale zoektocht (methodiek H11.42). Ze hebben geen eigen pakket, omdat het maximum tien is.

## 4. Steelman per stroming

Geen stroming is zonder standpunt (`geenStandpunt: false`). De tekst is het argument van de stroming, geen score van effecten.

- **Sociaaldemocratisch.** De hypotheekrenteaftrek maakt huizen duurder en komt het meest terecht bij dure woningen. De SP bouwt haar versneld af boven 600.000 euro en noemt 5 tot 6 miljard euro per jaar, met de regeling daaronder vier jaar in stand (WON-1421). GroenLinks-PvdA bouwt in twaalf jaar af en financiert tot 30 procent van een nieuwbouwwoning, terug te betalen bij verkoop (WON-1416).
- **Groen.** De fiscale bevoordeling van de eigen woning vergroot het vermogen van wie al een huis heeft. Volt bouwt de aftrek en het forfait zo snel mogelijk af en verplaatst de woning naar box 3 (WON-1420). De Partij voor de Dieren bouwt de aftrek versneld af boven de NHG-grens (WON-1426). De ChristenUnie versmalt de aftrek in vijftien jaar en verlaagt het forfait tot de gemiddelde WOZ-waarde (WON-1411, CU_199 en CU_206).
- **Sociaal-liberaal.** Het verschil tussen huur en koop wordt kleiner als de aftrek in twaalf jaar verdwijnt, het forfait voor de duurste huizen strakker wordt en de opbrengst naar een lagere inkomstenbelasting gaat. Wie net een hypotheek heeft, wordt ontzien. De studieschuld telt niet meer mee bij de aanvraag (WON-1415).
- **Christendemocratisch.** Bouw de aftrek geleidelijk af, in dertig jaar, en verlaag de inkomstenbelasting met hetzelfde bedrag (WON-1417, KiK CDA_112). 50PLUS laat de beloning op aflossen terugkeren (WON-1427). De SGP wil dat de leennormen beheerst dalen (WON-1419).
- **Conservatief-liberaal.** De hypotheekrenteaftrek houdt de woonlasten in de hand en blijft (WON-1414). Overheidsgeld gaat vooral naar betaalbare koop, en een huurder van een grondgebonden sociale woning krijgt het recht die te kopen. De lokale zelfbewoningsplicht gaat eraf. Forum voor Democratie zet het maximale aftrektarief op 52 procent, schaft het forfait af en zet de overdrachtsbelasting op 2 procent, met een startersvrijstelling zonder leeftijd of prijsgrens (WON-1424).
- **Nationaal-conservatief.** De PVV laat de hypotheekrenteaftrek staan (WON-1422). JA21 schaft de overdrachtsbelasting af, zodat doorstromen goedkoper wordt (WON-1411, JA21_120). BBB wil de aftrek niet verder beperken, de overwaarde niet belasten, en geeft bij koop en huur voorrang aan mensen met een lokale binding (WON-1423).

## 5. Betrokken partijen

Alle 17 fracties staan in `betrokkenPartijen`, met het zetelaantal van parlement.com op de peildatum. NHG en gemeenten staan erbij als uitvoerders. Geen standpuntenonderzoek bij hypotheekverstrekkers, notarissen of Vereniging Eigen Huis in deze run. Geen personen verzonnen.

## 6. Kennislacunes

1. **Kostenstatus.** Van de 40 maatregelen: 27 `bron`, 0 `geschat` op het veld maatschappelijke kosten, 13 `onbekend`. Onbekend blijven de leennormen en de NHG-achtervang, de gemeentelijke en de landelijke opkoopbescherming, beide studieschuldregels, de SGP-leennorm, de LTV van 90 procent in euro's van nu, het schrappen van de zelfbewoningsplicht, het startersfonds, het kooprecht, de koopwet, de doorstroomhypotheek en de lokale binding. Een nul zou daar een schijnzekerheid zijn.
2. **Overdrachten met een onbekend budget.** Zeven maatregelen hebben maatschappelijke kosten 0 (het is een belasting of aftrek) en een budgettair bedrag `null`: afbouw boven de NHG-grens, de grens voor ultrarijken, het aftrektarief van 52 procent, het forfait van de ChristenUnie in 2030, het forfait van Forum, de 2 procent van Forum, en het herstel van de Wet Hillen. KiK noemt het forfait van de ChristenUnie in 2030 alleen "beperkt" en structureel 2,1 miljard lastenverlichting. Dat structurele bedrag staat in de toelichting en niet in het jaarveld.
3. **Eén procentpunt overdrachtsbelasting.** Gezocht in tabel 13 en de beleidsagenda. De cellen 302 (2026) en 490 (2027) zijn het budgettair belang van de rij "algemeen woningtarief 7 procent", niet het effect van precies één punt. Aanname: 490 hoort bij een gat van 10,4 naar 7 procent en 302 bij een gat van 10,4 naar 8 procent. Dat geeft ongeveer 144 en 126 per punt. Midden 140, laag 70, hoog 280. De bron bevestigt de deling niet. Status van de maatschappelijke kosten blijft `bron` (0), omdat de schatting het budget raakt en de aard een overdracht is. In de huurinventaris is dezelfde afleiding enger begrensd (120 tot 190).
4. **SP, 5 tot 6 miljard.** Partijtekst, geen CPB-fiche. Midden min 5.500, band de uiteinden van die range. De besteding zit in `m-sp-woonfonds`.
5. **Forum, 52 procent.** Een lineaire opschaling van de 12.123 miljoen van 37,56 naar 52 procent zou veronderstellen dat de hele aftrek in de hoogste schijf valt. Dat staat niet in de bron. Daarom onbekend.
6. **LTV 90 procent.** Kansrijk woonbeleid noemt 0,2 miljard euro ex ante in 2021 en structureel 0,1 procent van het bbp. Het pad is niet ingevoerd en het prijspeil is van 2021. Niet als 2030-bedrag geboekt. De leennormenbrief van 3 november 2025 noemt de loan-to-value-limiet zonder het percentage 100 of 90 in de geopende HTML.
7. **NFBK.** De nieuwe reeks telt op tot 100 miljoen (12,5 + 12,5 + 25 + 20 + 15 + 10 + 5). De kop "164 miljoen" in het nieuwsbericht is de som van de resterende 64 en de nieuwe 100, niet een derde bedrag. De revolverende terugvloeiing 2030-2032 is niet gesaldeerd.
8. **Uitvoering van de bestaande aftrek.** Gezocht in tabel 13, de KiK-fiches en de programmateksten: geen uitvoeringstoets met een eurobedrag voor registratie van de hypotheekrenteaftrek, het forfait of de overdrachtsbelasting. De 0 is de overdracht. Waar een bron wel een onbeprijsde handhaving of garantie noemt (leennorm, opkoopbescherming, staatsgarantie, fonds zonder volume), is het bedrag onbekend gebleven.
9. **Programma's in kolommen.** SGP, PvdD, Forum, JA21, DENK en delen van BBB staan in twee kolommen. Citaten zijn aaneengesloten stukken uit `pdftotext -layout`, geen gereconstrueerde volzinnen. SP en PvdD zijn de definitieve DNPP-PDF's (88738/7 en 88761/7). JA21 is de definitieve DNPP-PDF 88762/7.
10. **Buitenland.** Alleen de Duitse afschaffing van de hypotheekrenteaftrek in 1987 is geopend, als herkomst van het instrument, via Kansrijk woonbeleid. Geen Britse of Vlaamse kostenpagina.

## 7. Bronnen

28 bronnen in `bronnen-inventaris.json`, WON-1401 tot en met WON-1428. 142 bronverwijzingen in `inventaris.json` (objecten met id en citaat). Het bronscript op de live URL's is de controle: 142 verwijzingen, alle gevonden, geen niet-eenduidig getal.

WON-1411 is een CPB-rapport. Partijbedragen zijn de boeking van de voorstellen. De zin dat afbouw de huizenprijsstijging dempt, is tekst van het CPB en geen score van deze inventaris. WON-1412 noemt op het voorblad alleen 2016. WON-1413 noemt april 2025, geen dag. Dagvelden zonder dag op de bron zelf staan in de toelichting van het bronnenbestand.
