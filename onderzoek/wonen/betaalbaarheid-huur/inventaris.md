# Inventaris Wonen: betaalbaarheid huur

Status in `inventaris.json`: concept. Methodiekversie 1.12. Peildatum: 30 oktober 2026. Herziening 9 november 2026 (expertpakketten, vier maatregelen, afbouw). Eerdere aanvulling kosten v1.6: 31 oktober 2026. Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's WON-501 tot en met WON-537, plus WON-V112-HUUR-001 tot en met WON-V112-HUUR-006, nog samen te voegen met `../bronnen.json`).

Afbakening: betaalbaarheid van huurwoningen in sociale huur, middenhuur en vrije sector: huurprijsregulering (WWS, Wet betaalbare huur), jaarlijkse huurverhoging, huurtoeslag, inkomens- en vermogensafhankelijke huren en de financiële ruimte van verhuurders voor zover die direct aan huurprijzen is gekoppeld. Pure woningbouwmaatregelen (bijvoorbeeld een Nationaal Woonfonds, grootschalige locaties) horen bij het subthema woningbouw en aanbod en staan hier alleen als context.

Kosten, herzien op 31 oktober 2026 naar methodiek v1.4. Op 9 november 2026 zijn er vier maatregelen bij gekomen. Het totaal is 46. Elk van die maatregelen heeft twee velden, in miljoen euro per jaar (positief = kost geld):

- `budgettair`: effect op de overheidsbegroting, inclusief belasting- en toeslagopbrengsten. Dit zijn de bedragen die tot deze herziening in `kosten` stonden, met dezelfde bronnen. De oude toelichting staat in `budgettair.toelichting`, zodat de afleiding bij het bedrag blijft. Dit veld is alleen voor dekking en het begrotingsoverzicht.
- `kosten`: maatschappelijke kosten volgens methodiek 4.4. Extra overheidsuitgaven plus verplichte kosten voor huishoudens en bedrijven (eigen bijdragen, nalevingskosten, administratieve lasten, handhaving), min besparingen. Belastingen, premies en toeslagen zijn overdrachten en tellen niet. Een huurverschuiving tussen verhuurder en huurder telt ook niet.

Elke maatregel heeft `kosten.kostenStatus`: `bron` als het bedrag uit een bron of uit de regel volgt dat een overdracht geen maatschappelijke kosten is, `geschat` als na gericht zoeken geen raming is gevonden en de orde van grootte wel te schatten is (methodiek 4.4, v1.6). Een 0 met status `bron` staat er alleen als de maatregel een overdracht is (belasting, premie, toeslag of huurverschuiving) en de maatregel geen aparte uitvoerings- of nalevingspost oplegt. Een niet in euro's geraamde besparing is niet als negatief getal gezet. De objectsubsidie middenhuur is een extra overheidsuitgave van 100 mln euro per jaar en staat daarom ook in `kosten` (status `bron`). Compensatie via een belastingvrijstelling blijft een overdracht en staat in `budgettair`. Aanvulling v1.6 (31 oktober 2026): voor de dertien maatregelen die op `null` stonden is opnieuw gezocht (IBO-fichebundel, kamerbrief scheefhuren, huurregistervoorstel, memorie van toelichting Wet betaalbare huur, ATR-advies, Keuzes in Kaart, ontwerpbesluit uitfasering label E, F en G, Duitse Mietspiegel-raming, CBS-aardgasprijs). Geen volledige officiële raming. Daarom een schatting met band: laag hoogstens de helft, hoog minstens het dubbele. De voorwaardelijke huurregisterdeelpost van 5,4 mln euro per jaar blijft de onderkant van die schatting, niet de hele kostenpost.

Het veld `toelichting` is een toevoeging op het formaat in `onderzoek/README.md`. Bij `budgettair` is de oude toelichting overgenomen.

## 1. Huidig beleid op de peildatum

**Kabinet.** Op 30 oktober 2026 zit het minderheidskabinet-Jetten van D66, VVD en CDA. Het koninklijk besluit van 23 februari 2026 benoemt R.A.A. Jetten met ingang van die dag tot minister-president (WON-529). Het coalitieakkoord is "Aan de slag. Bouwen aan een beter Nederland" (30 januari 2026, WON-501). Minister van Volkshuisvesting en Ruimtelijke Ordening is E. Boekholt-O'Sullivan (WON-502). De Tweede Kamer telt 17 fracties, waaronder twee afgesplitste groepen (Groep-Markuszower, 7 zetels, uit de PVV; Groep-Keijzer, 1 zetel, uit BBB) (WON-512).

**Wettelijk kader dat doorloopt.**
- Wet betaalbare huur sinds 1 juli 2024: maximale huur volgens het WWS tot en met 186 punten; evaluatie in 2027 (WON-502).
- Maximale jaarlijkse huurverhoging: sociale huur 4,1% per 1 juli 2026 (driejaarsgemiddelde inflatie plus 0,5 procentpunt), middenhuur 6,1% (cao-loon plus 1), vrije sector 4,4% (laagste van inflatie en cao-loon plus 1) (WON-506). Gerealiseerd: huren gemiddeld +4,4% in juli 2026, sociaal +4,3%, vrij +4,5% (WON-507).
- Huurtoeslag: circa 1,6 miljoen ontvangers, 6,7 mld euro in 2027. Per 2026 geen maximale huurgrens meer, leeftijdsgrens 21 jaar, geen subsidie op servicekosten, plus 7,58 euro per maand (WON-503).
- Passend toewijzen, Wet vaste huurcontracten, Wet goed verhuurderschap.

**Aangekondigd of in uitvoering (maatregelen met `onderdeelHuidigBeleid: true`).**
- Optimalisatie Wet betaalbare huur per 1 januari 2027: WOZ-prijsopslag, geen minpunten voor ontbrekende buitenruimte, zwaardere WOZ-weging kleine rijksmonumenten (WON-502). Onzeker: de Kamer nam op 3 oktober 2025 de motie Klaver/Kouwenhoven aan om het ontwerpbesluit in te trekken; het kabinet zet toch door.
- Tijdelijk huurcontract voor alle studenten, per wet (WON-503).
- Nieuwbouwopslag middenhuur (10%, 20 jaar) vier jaar verlengd (WON-502).
- Overdrachtsbelasting investeerders 8% naar 7% per 2027 (WON-503, WON-505).
- Objectsubsidie middenhuur 100 mln per jaar, 2029-2033 (WON-503).
- Verplichte inkomensafhankelijke huurverhoging (50 of 100 euro per maand tot WWS-maximum, circa 177.000 huishoudens) (WON-504). Vermogenstoets bij toewijzing door corporaties, met twee grenzen uit de kamerbrief van 21 september 2026: lage grens het heffingsvrij vermogen met fiscale partner (in 2026 118.714 euro), daarboven een hogere aanvangshuur tot het WWS-maximum en de sociale huurprijsgrens (932,93 euro in het schema); hoge grens tweemaal de lage grens (in 2026 237.428 euro), daarboven geen toewijzing (WON-528). Wetsvoorstel in consultatie begin 2027, beoogd per 2028 (WON-504). De jaarlijkse vermogensafhankelijke huurverhoging is in dezelfde brief verkend en is geen onderdeel van de scorebare maatregel.
- Borging middenhuur voor corporaties vanaf 2028 (WON-503).
- Begrotingsmutatie aftrek specifieke zorgkosten in de huurtoeslag, 65 mln per jaar vanaf 2028 (WON-503). Alleen de tabelregel is gevonden, geen instrument. Daarom geen scorebare maatregel en niet in de basislijn.

**Relevant, maar niet als maatregel opgenomen.** ATAD-vrijstelling voor corporaties vanaf 2028 en andere maatregelen die samen circa 28 mld extra investeringscapaciteit opleveren (WON-505); box 3 op werkelijk rendement vanaf 2028 (WON-502); onafhankelijke adviescommissie over het verdienmodel van corporaties, advies eind 2027 (WON-503); huurregister in voorbereiding, besluit uiterlijk november 2026 (opgenomen als kandidaat `m-huurregister` met `onderdeelHuidigBeleid: false`, omdat het besluit op de peildatum niet bekend is).

**Wat ik niet zeker weet.**
- De maximale huurverhoging per 1 juli 2027 en de huurtoeslagparameters 2027 zijn in de geopende bronnen niet bekendgemaakt.
- Of het ontwerpbesluit WWS-optimalisatie de Kamer passeert gezien de eerdere motie.
- De precieze inhoud van de zorgkostenmaatregel in de huurtoeslag. Gezocht in de begroting en het coalitieakkoord: alleen de tabelregel. Daarom geen scorebare maatregel.
- Of het besluit over het huurregister al is genomen. Op 31 oktober 2026 zegt de geopende begroting nog dat het besluit uiterlijk in november 2026 volgt.
- De kamerbrief Kabinetsaanpak scheefhuren van 21 september 2026 is geopend (WON-528, Kamerstuk 29453, nr. 590). De eurogrenzen zijn de ankers van 2026. De brief zegt dat de uitwerking rekening houdt met de wijziging van box 3 en dat de uitvoering met de Belastingdienst nog volgt.

## 2. Kandidaatmaatregelen

46 maatregelen, waarvan 8 huidig kabinetsbeleid. De begrotingsmutatie over de aftrek specifieke zorgkosten blijft in de lijst staan als kennislacune en telt niet als scorebaar huidig beleid. Herkomst: kabinet, 14 partijen met zetels (via verkiezingsprogramma's in het DNPP-archief en CPB Keuzes in Kaart 2027-2030), IBO Huursector "Thuisgeven" (werkgroep met CPB, SCP en DNB) en de bijbehorende fichebundel, CPB/PBL Kansrijk woonbeleid (2016) en buitenland (Duitsland, Berlijn, Finland, Verenigd Koninkrijk, Noorwegen, Zweden, San Francisco).

| ID | Maatregel | Herkomst | Huidig beleid | Kwadrant (markt-overheid / behoudend-vernieuwend) | Budgettair mln/jaar (band) | Maatschappelijk mln/jaar |
|---|---|---|---|---|---|---|
| `m-wbh-optimalisatie` | Optimalisatie Wet betaalbare huur (WWS-aanpassingen) | BBB (minpunten buitenruimte); Coalitieakkoord D66, VVD, CDA; Kabinet-Jetten (minister VRO) | ja | markt / behoudend | 0 (0 tot 25) | 2 (1 tot 6), geschat |
| `m-tijdelijk-contract-studenten` | Tijdelijk huurcontract voor alle studenten | BBB; Kabinet-Jetten | ja | markt / behoudend | 0 (0 tot 0) | 0 |
| `m-nieuwbouwopslag-verlengen` | Verlenging 10%-nieuwbouwopslag middenhuur met vier jaar | Kabinet-Jetten | ja | markt / behoudend | 0 (0 tot 0) | 0 |
| `m-ovb-investeerders-7` | Overdrachtsbelasting investeerders in huurwoningen van 8% naar 7% | Kabinet-Jetten | ja | markt / behoudend | 140 (120 tot 190) | 0 |
| `m-objectsubsidie-middenhuur` | Objectsubsidie middenhuur voor private investeerders | Kabinet-Jetten (coalitieakkoordmiddelen) | ja | midden / vernieuwend | 100 (100 tot 100) | 100 |
| `m-iah-verplicht` | Verplichte inkomensafhankelijke huurverhoging sociale huur | CPB/PBL Kansrijk woonbeleid (maatregel H04); Coalitieakkoord D66, VVD, CDA; D66; Kabinet-Jetten; VVD | ja | overheid / midden | 0 (-20 tot 10) | 5 (2 tot 12), geschat |
| `m-vermogenstoets-sociale-huur` | Vermogenstoets bij toewijzing, grenzen 118.714 en 237.428 euro (2026) | Coalitieakkoord D66, VVD, CDA; Kabinet-Jetten (kamerbrief 29453, nr. 590); VVD | ja | overheid / vernieuwend | onbekend | 12 (5 tot 30), geschat |
| `m-borging-middenhuur-corporaties` | Corporaties mogen middenhuur bouwen met WSW-borging | CDA; IBO Huursector (fiche B2, basispakket); Kabinet-Jetten; PVV | ja | overheid / vernieuwend | 0 (0 tot 0) | 0 |
| `m-huurtoeslag-zorgkostenaftrek` | Aftrek specifieke zorgkosten in de huurtoeslag (geen instrumentvariant, niet scorebaar) | Kabinet-Jetten | nee | markt / behoudend | -65 (-65 tot -65) | 3 (1 tot 12), geschat |
| `m-huurregister` | Landelijk huurregister | IBO Huursector (basispakket); Kabinet-Jetten (in voorbereiding) | nee | overheid / vernieuwend | onbekend | 15 (6 tot 40), geschat |
| `m-sociale-huur-min10` | Eenmalige verlaging sociale huren met 10% | PVV | nee | overheid / midden | 550 (300 tot 900) | 0 |
| `m-huurbevriezing` | Huurbevriezing sociale huur corporaties, twee jaar, zonder compensatie | Berlijn (Mietendeckel 2020); DENK; IBO Huursector (fiche O10, niet in basispakket); PvdD; SP | nee | overheid / behoudend | -412 (-500 tot -300) | 0 |
| `m-huurverhoging-loon-inflatie` | Maximale huurverhoging voor alle zittende huurders begrensd op het laagste van cao-loon en inflatie, zonder opslag | DENK; GL-PvdA (PRO) | nee | overheid / behoudend | -100 (-150 tot -50) | 0 |
| `m-sociale-huur-inflatievolgend` | Inflatievolgend huurbeleid sociale huur | CDA | nee | overheid / behoudend | -20 (-50 tot 0) | 0 |
| `m-wws-uitbreiden-250` | Huurprijsregulering uitbreiden tot 250 WWS-punten | GL-PvdA (PRO); San Francisco (1994) | nee | overheid / vernieuwend | 0 (-50 tot 50) | 2 (1 tot 6), geschat |
| `m-wws-alle-woningen` | WWS dwingend voor alle huurwoningen, WOZ niet meer in WWS | PvdD | nee | overheid / vernieuwend | onbekend | 5 (2 tot 15), geschat |
| `m-woz-cap-loslaten` | WOZ-cap in het WWS loslaten | CDA; CDA (Keuzes in Kaart) | nee | markt / behoudend | 0 (0 tot 20) | 0 |
| `m-wbh-afschaffen` | Wet betaalbare huur intrekken (middenhuurregulering afschaffen) | BBB; FvD; JA21; VVD; Verenigd Koninkrijk en Finland | nee | markt / behoudend | 0 (0 tot 100) | 0 |
| `m-tijdelijke-contracten` | Tijdelijke huurcontracten van 5 jaar weer toestaan | BBB; IBO Huursector (fiche A2, aanvullend); VVD | nee | markt / behoudend | 0 (0 tot 0) | 0 |
| `m-tijdelijk-buiten-wws-heffingskorting` | Tijdelijke contracten buiten de huurprijsregulering, met tijdelijke verzilverbare heffingskorting voor huurders | JA21 | nee | markt / vernieuwend | 1200 (0 tot 1200) | 0 |
| `m-huurtoeslag-afschaffen` | Huurtoeslag afschaffen | JA21; Volt | nee | markt / vernieuwend | -7000 (-7500 tot -6500) | 0 |
| `m-huurtoeslag-grenzen-verlagen` | Kwaliteitskortingsgrens en aftoppingsgrens huurtoeslag 50 euro lager | VVD | nee | markt / behoudend | -500 (-600 tot -400) | 0 |
| `m-huurtoeslag-grenzen-bevriezen` | Grenzen huurtoeslag bevriezen in de kabinetsperiode | SGP | nee | markt / behoudend | -1000 (-1200 tot -800) | 0 |
| `m-huurtoeslag-basishuur-verhogen` | Besparing huurtoeslag via hogere basishuur (eigen bijdrage) | IBO Huursector (fiche O11, niet in basispakket) | nee | markt / behoudend | -1200 (-1300 tot -1100) | 0 |
| `m-huurtoeslag-eigen-bijdrage-omlaag` | Eigen bijdrage huurtoeslag 13 euro per maand lager | CDA | nee | overheid / behoudend | 300 (250 tot 350) | 0 |
| `m-huurtoeslag-onzelfstandig` | Huurtoeslag voor onzelfstandige woonruimte (kamers) | D66; SP | nee | overheid / vernieuwend | 1300 (1000 tot 1600) | 0 |
| `m-huursubsidie-t2` | Huurtoeslag vervangen door huursubsidie op basis van inkomen t-2, met vangnet en hogere bedragen | ChristenUnie | nee | overheid / vernieuwend | 900 (700 tot 1100) | 8 (3 tot 20), geschat |
| `m-huurtoeslag-uitbreiden-ewf` | Huurtoeslag uitbreiden naar hogere inkomens (minder steile afbouw), gedekt uit hoger eigenwoningforfait | IBO Huursector (fiche O9 variant A, niet in basispakket) | nee | overheid / midden | 0 (-200 tot 200) | 0 |
| `m-woontoeslag` | Woontoeslag voor huurders en kopers (IBO O9 variant B: kale huur of hypotheekrente) | IBO Huursector (fiche O9 variant B); Finland, Duitsland, Noorwegen, Zweden (alleen het eigendomsneutrale principe) | nee | overheid / vernieuwend | 0 (0 tot 0) | 0 |
| `m-huurtoeslag-normhuur` | Huurtoeslag gelijk aan standaardhuur min inkomensafhankelijke eigen bijdrage (H12) | CPB/PBL Kansrijk woonbeleid (H12) | nee | markt / vernieuwend | 0 (0 tot 0) | 0 |
| `m-huurtoeslag-via-corporaties` | Huurtoeslag in de sociale huur rechtstreeks via corporaties als lagere huur | VVD | nee | midden / vernieuwend | onbekend | 12 (5 tot 30), geschat |
| `m-aftoppingsgrenzen-inflatie` | Aftoppingsgrenzen passend toewijzen indexeren met inflatie | IBO Huursector (fiche B1, basispakket) | nee | midden / behoudend | 30 (8 tot 46) | 0 |
| `m-passend-toewijzen-grens-verhogen` | Huurgrens passend toewijzen verhogen (geen bedrag, niet scorebaar) | IBO Huursector (fiche A1, aanvullend) | nee | markt / vernieuwend | onbekend | 0 |
| `m-maximale-huursomstijging` | Corporaties verplichten de maximale huursomstijging toe te passen | IBO Huursector (fiche O8, niet in basispakket) | nee | overheid / midden | 48 (12 tot 72) | 0 |
| `m-huurharmonisatie` | Huurharmonisatie bij lopende sociale huurcontracten | IBO Huursector (fiche O7, niet in basispakket) | nee | markt / vernieuwend | 21 (15 tot 30) | 0 |
| `m-huurverhoging-systematiek-gelijk` | Jaarlijkse huurverhoging overal: driejaarsgemiddelde inflatie plus 0,5 procentpunt | IBO Huursector (basispakket) | nee | midden / vernieuwend | 0 (? tot ?) | 6 (2 tot 20), geschat |
| `m-marktconforme-huren` | Geleidelijke overgang naar marktconforme huren via een hogere verhuurdersheffing (H1: 3% reëel, dertig jaar) | CPB/PBL Kansrijk woonbeleid (H1) | nee | markt / vernieuwend | -800 (-800 tot -800) | 0 |
| `m-referentiehuur` | Huurverhogingen begrensen op een lokale referentiehuur (Mietspiegel-model) | Duitsland (ook Noorwegen, Ierland) | nee | overheid / vernieuwend | onbekend | 5 (2 tot 15), geschat |
| `m-btw-sociale-middenhuur` | Verlaagd btw-tarief (9%) op nieuwbouw sociale huur en middenhuur | D66; D66 (Keuzes in Kaart) | nee | midden / vernieuwend | 1400 (1200 tot 1600) | 0 |
| `m-huurverlaging-slecht-label` | Geen huurverhoging tot de woning is geïsoleerd | DENK; PvdD; SP | nee | overheid / vernieuwend | onbekend | 120 (40 tot 300), geschat |
| `m-inkomensgrens-sociale-huur-hoger` | Inkomensgrens sociale huur tot het 75e percentiel | DENK; PVV; PvdD; SP | nee | overheid / behoudend | 0 (0 tot 0) | 0 |
| `m-handhaving-huurprijzen` | Actieve handhaving maximale huurprijzen door gemeenten | DENK; Volt | nee | overheid / behoudend | onbekend | 15 (7 tot 40), geschat |
| `m-niet-gebruik-huurtoeslag` | Extra bereik van huishoudens die huurtoeslag niet aanvragen | IBO Huursector, basispakket B10 | nee | overheid / behoudend | 70 (17,5 tot 280) | 1,6 (0,4 tot 6,4), geschat |
| `m-huurtoeslag-min35` | Vergoedingspercentages huurtoeslag in tien jaar met 35 procent verlagen | CPB, Kansrijk woonbeleid update 2020, optie H1 | nee | markt / vernieuwend | -1500 (-1500 tot -1500) | 0,16 (0,04 tot 0,64), geschat |
| `m-huursom-afschaffen` | Huursombenadering voor corporaties afschaffen | CPB, Kansrijk woonbeleid update 2020, optie H6 | nee | markt / vernieuwend | 0 (0 tot 0) | 0 |
| `m-verwarmingscomponent-toeslag` | Vaste verwarmings- en klimaatcomponent in de huurtoeslag | Duitsland, Wohngeld-Plus 2023 | nee | overheid / vernieuwend | 430 (107,5 tot 1720) | 0,4 (0,1 tot 1,6), geschat |

### Dekking van de kwadranten

| | Behoudend | Midden | Vernieuwend |
|---|---|---|---|
| **Markt** | 11 (o.a. Wet betaalbare huur afschaffen, tijdelijke contracten, lagere huurtoeslaggrenzen, WWS-optimalisatie) | 0 | 8 (o.a. huurtoeslag afschaffen, marktconforme huren, normhuur-toeslag, vergoedingspercentages 35 procent lager, huursombenadering afschaffen) |
| **Midden** | 1 | 0 | 4 |
| **Overheid** | 7 (o.a. huurbevriezing, indexatie zonder opslag, inflatievolgend, extra bereik niet-gebruik huurtoeslag) | 4 | 11 (o.a. WWS tot 250 punten of voor alle woningen, vermogenstoets, woontoeslag, verwarmings- en klimaatcomponent) |

Alle vier de hoekkwadranten zijn gedekt met voorstellen uit meerdere bronnen. De indeling "behoudend" betekent hier: voortbouwen op of terugkeren naar een bestaand instrument; "vernieuwend": een instrument dat Nederland nu niet kent of een stelselwijziging.

## 3. Pakketten

Omdat er meer dan 20 maatregelen zijn, zijn tien samenhangende pakketten samengesteld (methodiek 6.1). Ze zijn bedoeld om de belangrijkste beleidslijnen te dekken, niet als voorkeur. Daarbij komen vijf expertpakketten (methodiek 5.1, v1.12). Maatregelen die elkaar uitsluiten of dezelfde parameter anders invullen, zitten niet in hetzelfde pakket.

| Pakket | Kern |
|---|---|
| `p-huidig-kabinet` | De 8 scorebare maatregelen van het huidige kabinet. De zorgkostenmutatie ontbreekt: geen instrumentvariant. |
| `p-huurders-bevriezing` | Twee jaar bevriezing sociale corporatiehuur, eenmalige verlaging van 10%, WWS voor alle woningen, geen huurverhoging tot isolatie, handhaving, inkomensgrens tot het 75e percentiel, borging. |
| `p-huurders-indexatie` | Huurverhoging begrensd op het laagste van cao-loon en inflatie, WWS tot 250 punten, handhaving, hogere inkomensgrens, borging. |
| `p-gericht-inkomen-corporatie` | Inkomensafhankelijke huurverhoging, vermogenstoets, maximale huursomstijging, huurharmonisatie, aftoppingsgrenzen met inflatie, huursubsidie t-2, borging. |
| `p-markt-deregulering` | Wet betaalbare huur afschaffen, tijdelijke contracten van 5 jaar, lagere overdrachtsbelasting, lagere huurtoeslaggrenzen. |
| `p-midden-stabiel-voorspelbaar` | Inflatievolgende sociale huur, WOZ-cap loslaten binnen het WWS, aftoppingsgrenzen, borging, objectsubsidie, btw-verlaging, huurregister. |
| `p-marktconform-normhuur` | H1 (3% reëel per jaar, dertig jaar, hogere verhuurdersheffing volledig doorberekend) en H12 (standaardhuur min eigen bijdrage), plus tijdelijke contracten van 5 jaar. Geen formule van driejaarsinflatie plus 0,5. |
| `p-woontoeslag` | Woontoeslag volgens IBO O9 variant B als enige steunvorm, plus btw-verlaging, objectsubsidie en borging voor nieuwbouw. |
| `p-toeslag-uitbreiden` | Bestaande huurtoeslag ruimer: kamers, minder steile afbouw, lagere eigen bijdrage, aftoppingsgrenzen met inflatie. |
| `p-toeslag-afbouwen` | Huurtoeslag afschaffen, tijdelijk buiten het WWS met heffingskorting, Wet betaalbare huur afschaffen. |
| `p-expert-1` | IBO-basispakket, alleen huurprijs en huurtoeslag: aftoppingsgrenzen, borging, gelijke huurverhoging, huurregister, niet-gebruik. |
| `p-expert-2` | Kansrijk woonbeleid 2016, pakket A, alleen het huurdeel: marktconforme huren. |
| `p-expert-3` | Kansrijk woonbeleid 2016, pakket B, alleen het huurdeel: marktconforme huren en afschaffen van de huurtoeslag. |
| `p-expert-4` | Kansrijk woonbeleid 2016, pakket C, alleen het huurdeel: normhuur. |
| `p-expert-5` | Kansrijk woonbeleid 2020, twee losse opties die elkaar niet bijten: vergoedingspercentages 35 procent lager, en de huursombenadering afschaffen. |

Niet in een pakket, en niet in het sjabloon: `m-huurtoeslag-zorgkostenaftrek` (geen vormgeving) en `m-passend-toewijzen-grens-verhogen` (geen nieuwe grens). `m-huurtoeslag-via-corporaties`, `m-huurtoeslag-grenzen-bevriezen`, `m-huurtoeslag-basishuur-verhogen` en `m-huurverhoging-systematiek-gelijk` blijven kandidaatmaatregelen. De gelijke huurverhogingsformule zat in herstelronde 1 in `p-marktconform-normhuur` en is daar uitgehaald, omdat H1 een pad van 3% reëel per jaar over dertig jaar is.

Conflicten die de pakketten vermijden: `m-wbh-afschaffen` sluit `m-wbh-optimalisatie`, `m-woz-cap-loslaten`, `m-wws-uitbreiden-250`, `m-wws-alle-woningen` en de nieuwbouwopslag (die een gereguleerd maximum veronderstelt) uit; `m-huurtoeslag-afschaffen` sluit andere huurtoeslagmaatregelen uit; `m-woontoeslag`, `m-huursubsidie-t2`, `m-huurtoeslag-normhuur` en `m-huurtoeslag-via-corporaties` zijn alternatieve vormgevingen van hetzelfde steuninstrument; `m-huurbevriezing`, `m-huurverhoging-loon-inflatie`, `m-sociale-huur-inflatievolgend`, `m-huurverhoging-systematiek-gelijk` en het transitiepad van `m-marktconforme-huren` regelen de jaarlijkse huurstijging verschillend. De eenmalige verlaging van 10% zit bij de bevriezing: dat is een niveauwijziging, niet een tweede jaarlijkse formule. H12 is de Nederlandse standaardhuurvariant. De gemiddelde lokale huur in Duitsland en Finland is een andere vormgeving en heeft geen Nederlandse doorrekening, dus geen aparte maatregel. H15 (woontoeslag van 0,9% van de WOZ-waarde) is een andere variant dan IBO O9-B en is geen aparte maatregel.

## Expertpakketten (methodiek 5.1, v1.12)

De namen van de bronnen staan in de pakkettoelichting in `inventaris.json`, niet in de maatregelnamen.

| Pakket | Bron | Maatregelen in deze inventaris |
|---|---|---|
| `p-expert-1` | IBO Huursector, Thuisgeven, basispakket (WON-V112-HUUR-001, fiches WON-509) | `m-aftoppingsgrenzen-inflatie` (B1), `m-borging-middenhuur-corporaties` (B2), `m-huurverhoging-systematiek-gelijk` (B7), `m-huurregister` (B8), `m-niet-gebruik-huurtoeslag` (B10). Niet erbij: B3 toegang, B4 en B5 voorraad, B6 leefbaarheid, B9 koop. |
| `p-expert-2` | CPB en PBL, Kansrijk woonbeleid 2016, pakket A Eigendomsneutraal (WON-511) | Alleen `m-marktconforme-huren` (H1 in dat rapport). Koopmaatregelen niet. H15 is geen tweede woontoeslag. |
| `p-expert-3` | CPB en PBL, Kansrijk woonbeleid 2016, pakket B Maximale doelmatigheid (WON-511) | `m-marktconforme-huren` en `m-huurtoeslag-afschaffen`. H14 bouwt de toeslag in dertig jaar af vanaf 2018. Dat is dezelfde maatregel als afschaffen, met een langere termijn, en daarom geen tweede maatregel. |
| `p-expert-4` | CPB en PBL, Kansrijk woonbeleid 2016, pakket C Beperking risico's (WON-511) | Alleen `m-huurtoeslag-normhuur` (H12). Koopmaatregelen niet. |
| `p-expert-5` | CPB, Kansrijk woonbeleid update 2020 (WON-V112-HUUR-002) | `m-huurtoeslag-min35` en `m-huursom-afschaffen`. Het CPB rekent ze los. Geen opgeteld scenario. |

Geen pakket van de Raad van State en geen pakket van de Rli. De Afdeling advisering adviseert het wetsvoorstel Wet betaalbare huur niet in te dienen, tenzij het is aangepast (WON-V112-HUUR-003). Dat is geen set instrumenten. De Rli (WON-V112-HUUR-004) stuurt op prestaties van corporaties en op de voorraad. Dat hoofddoel hoort bij woningbouw. De aanbeveling "Stimuleer aankoop van particuliere huurwoningen door woningcorporaties" is geen huurprijsinstrument en heeft hier geen eurobedrag.

## Ramingen van expertpakketten

Deze citaten zijn het ijkpunt. Ze zijn niet de berekening van de maatregelen.

IBO, Thuisgeven (WON-V112-HUUR-001): "Het invoeren van het hele basispakket brengt kosten met zich mee voor de Rijksoverheid. Deze kosten zitten vooral in een hogere huurtoeslag door het indexeren van de aftoppingsgrenzen en in mindere mate in het opzetten van regelingen of systemen, zoals het landelijk woonruimteverdeelsysteem en het huurregister." Het rapport zet geen apart eurototaal boven de fiches. De indexatie van de aftoppingsgrenzen staat al op `m-aftoppingsgrenzen-inflatie` (budgettair 30 mln euro per jaar).

Kansrijk woonbeleid 2016, tabel bij de drie pakketten (WON-511). De bedragen tellen koop en huur samen en zijn hier niet als huur-only totaal geboekt. "A. Eigendomsneutraal" met "0,0 ( 0,0 mld)" en betaalrisico's 2,4 procentpunt. "B. Maximale doelmatigheid" met "0,0 ( 0,0 mld)" en betaalrisico's 1,3 procentpunt. "C. Beperking risico's" met "-0,1 (-1,0 mld)" en betaalrisico's -0,8 procentpunt. Over pakket B staat in de lopende tekst een doelmatigheidswinst "ter grootte van 1% bbp".

Kansrijk woonbeleid 2020 (WON-V112-HUUR-002) heeft geen pakketsom. Optie H1 staat op `m-huurtoeslag-min35`: "De maatregel is een lastenverzwaring van ex-ante 1,5 mld euro in 2025 en structureel." In die tabel is plus een verbetering van de overheidsfinanciën. In deze inventaris is hetzelfde bedrag min 1.500 mln euro per jaar.

Duitsland, Wohngeld-Plus, is geen Nederlands pakket. Destatis (WON-V112-HUUR-006): "das waren 106 Euro mehr als vor Inkrafttreten des Wohngeld-Plus-Gesetzes" en de uitgaven "mehr als verdoppelt auf rund 4,3 Milliarden Euro". Dat is de hele Duitse hervorming, inclusief een algemene verhoging en nieuwe ontvangers, niet alleen de twee componenten en niet een Nederlands bedrag.

## Afbouw (H11.55)

Afbouw staat op twee maatregelen van het huidige beleid.

- `m-nieuwbouwopslag-verlengen`. De opslag is een uitzondering op de maximale huur, twintig jaar lang (WON-502). Verhuurders baseren het huurcontract en de financiering daarop. Twintig jaar is langer dan de standaardafbouw van tien jaar.
- `m-borging-middenhuur-corporaties`. Corporaties baseren langlopende leningen op de borging. Een lopende geborgde lening is niet zonder schade af te lossen. De borging heeft geen wettelijk eindjaar. Het rentevoordeel is de opbrengst voor de corporatie. Standaardafbouw van tien jaar.

Geen afbouw op `m-objectsubsidie-middenhuur`. Het wettelijke pad is 2029-2033. Dat is korter dan tien jaar vanaf 2027. Geen afbouw op `m-ovb-investeerders-7`: het tarief geldt per transactie. Geen afbouw op de optimalisatie van de Wet betaalbare huur, het studentencontract, de verplichte inkomensafhankelijke huurverhoging en de vermogenstoets: dat zijn geen aftrek, toeslag, subsidie of vrijstelling waarop een langlopende verplichting rust. De huurtoeslag zelf is de basislijn en geen scorebare maatregel. Afbouw kan daar niet aan hangen zonder de toeslag als nieuwe huidige maatregel te zetten. Dat zou dubbelen met de toeslagvarianten. `m-huurtoeslag-afschaffen` is een kandidaat, geen huidig beleid, en krijgt daarom geen `afbouw`.

## Kostenbanden onder 4.4 (v1.12)

Geen maatregel had `kostenStatus` onbekend. Geen geschatte band is smaller dan de regel: bij een bekende of vergelijkbare post is laag hoogstens de helft en hoog minstens het dubbele. Er staat geen uurprijs in de inventaris, dus er is niets gedeeld door 1.000 uur in plaats van 1.600. De dertien schattingen van 31 oktober 2026 zijn niet herberekend.

Nieuwe schattingen met een onbekend volume (fte of bereik) gebruiken de wijde band: laag een kwart, hoog vier keer. Uurprijs is niet gebruikt. Een fte-jaar is 80.000 euro.

| Maatregel | Volume | Eenheidsprijs | Bedrag met band (mln euro per jaar) |
|---|---|---|---|
| `m-wbh-optimalisatie` | Geen volume maal prijs. Orde van grootte tegen een bekende uitvoeringspost. | n.v.t. | 2 (1 tot 6) |
| `m-iah-verplicht` | Idem. | n.v.t. | 5 (2 tot 12) |
| `m-vermogenstoets-sociale-huur` | Idem. | n.v.t. | 12 (5 tot 30) |
| `m-huurtoeslag-zorgkostenaftrek` | Idem. De 65 mln toeslag is een overdracht. | n.v.t. | 3 (1 tot 12) |
| `m-huurregister` | Idem. Deelpost 5,4 mln is de onderkant, niet de hele post. | n.v.t. | 15 (6 tot 40) |
| `m-wws-uitbreiden-250` | Idem. | n.v.t. | 2 (1 tot 6) |
| `m-wws-alle-woningen` | Idem. | n.v.t. | 5 (2 tot 15) |
| `m-huursubsidie-t2` | Idem. | n.v.t. | 8 (3 tot 20) |
| `m-huurtoeslag-via-corporaties` | Idem. | n.v.t. | 12 (5 tot 30) |
| `m-huurverhoging-systematiek-gelijk` | Idem. | n.v.t. | 6 (2 tot 20) |
| `m-referentiehuur` | Idem. | n.v.t. | 5 (2 tot 15) |
| `m-huurverlaging-slecht-label` | Volume bekend in de toelichting (private investering naar label D, uitgesmeerd). | Geen uurprijs. | 120 (40 tot 300). Laag 40 is lager dan de helft, hoog 300 is hoger dan het dubbele. De band is dus wijder dan het minimum. |
| `m-handhaving-huurprijzen` | Idem, extra boven al geraamde posten. | n.v.t. | 15 (7 tot 40). Laag 7 is hoogstens de helft van 15 (7,5). |
| `m-niet-gebruik-huurtoeslag` | Uitvoering: aanname 20 fte, volume niet in de bron. Overdracht: aanname op 6,1 miljard en 10 procent niet-gebruik. | 80.000 euro per fte-jaar. | Kosten 1,6 (0,4 tot 6,4). Budgettair 70 (17,5 tot 280). |
| `m-huurtoeslag-min35` | Uitvoering: aanname 2 fte. De 1,5 mld is de overdracht uit de bron. | 80.000 euro per fte-jaar. | Kosten 0,16 (0,04 tot 0,64). Budgettair -1500. |
| `m-huursom-afschaffen` | Geen nieuw apparaat. Huurstijging is een overdracht. | n.v.t. | 0, status bron. |
| `m-verwarmingscomponent-toeslag` | Uitvoering: aanname 5 fte. Overdracht: aanname 1 miljoen huishoudens, 60 m2, helft van 1,20 euro per m2. | 80.000 euro per fte-jaar. 1,20 euro per m2 in de Duitse berekening. | Kosten 0,4 (0,1 tot 1,6). Budgettair 430 (107,5 tot 1720). |

Geen maatregel heeft `doelBuitenSubthema`. Maatregelen waarvan het hoofddoel buiten dit subthema ligt, zijn niet toegevoegd (H11.54).

## 4. Steelman per stroming

- **Sociaaldemocratisch/socialistisch.** De SP stelt dat de woonlasten jarenlang harder zijn gestegen dan de inkomens, en bevriest daarom de huren (WON-514, letterlijk citaat). GL-PvdA koppelt een lagere huurstijging aan een lagere huurtoeslag (WON-510). Dat is het argument van de stroming, geen aparte feitmeting.
- **Groen.** Wonen is een recht en geen verdienmodel. Brede prijsregulering (WWS voor alle woningen) en huurbevriezing beschermen huurders tegen speculatie; huurverhoging alleen na verduurzaming, zodat huurders niet betalen voor slecht geïsoleerde woningen (PvdD; WON-515).
- **Sociaal-liberaal.** Schaarse sociale huurwoningen horen bij wie ze het hardst nodig heeft. Wie meer verdient of vermogen heeft betaalt een marktconforme huur; dat bevordert doorstroming en geeft corporaties middelen. Steun gericht via een toeslag die ook kamerbewoners bereikt, en fiscale steun voor betaalbare nieuwbouw (D66, Volt; WON-519, WON-510).
- **Christendemocratisch.** Voorspelbaarheid voor huurder en verhuurder: inflatievolgend huurbeleid geeft langjarige zekerheid over woonlasten en investeringen; corporaties krijgen ruimte voor middenhuur; gerichte steun (lagere eigen bijdrage, huursubsidie zonder terugvorderingen) voor kwetsbare huishoudens (CDA, ChristenUnie; WON-520, WON-510).
- **Conservatief-liberaal.** Huren dalen structureel pas als er meer huurwoningen komen. Middenhuurregulering en het verbod op tijdelijke contracten drijven particuliere verhuurders tot verkoop; SEO wijst regulering van de middenhuur aan als beleid met de sterkste negatieve invloed op het investeringsklimaat. Scheefwonen aanpakken met inkomens- en vermogenstoetsen (VVD; WON-521, WON-526).
- **Nationaal-conservatief.** De PVV stelt dat hardwerkende Nederlanders de huur niet meer kunnen betalen en dat sociale huurwoningen met voorrang aan statushouders zijn toegewezen. De partij wil die voorrang stoppen, ook bij urgentie, en de sociale huren met 10% verlagen, met compensatie via het schrappen van de winstbelasting (WON-513, letterlijke citaten; het zijn partijclaims, geen aparte feitmeting). Binnen deze stroming kiezen FvD en JA21 juist voor afschaffing van middenhuurregulering en (JA21) van de huurtoeslag (WON-517, WON-510). Er zijn dus twee onderling tegengestelde lijnen.

Geen stroming is zonder standpunt. 50PLUS heeft geen standpunt over huurprijzen of huurtoeslag in het programma (WON-523 geopend, geen passage gevonden); Groep-Markuszower en Groep-Keijzer hebben geen eigen programma.

## 5. Betrokken partijen (organisaties)

Woningcorporaties, particuliere en institutionele verhuurders, gemeenten (handhaving), Dienst Toeslagen (uitvoering huurtoeslag) en de Huurcommissie. Hun positie telt alleen via incidentie (methodiek 5.4). Een standpuntenonderzoek bij Aedes, Woonbond, IVBN of Vastgoed Belang is in deze run niet gedaan.

## 6. Kennislacunes en twijfels

1. **Budgettair onbekend** voor: vermogenstoets, WWS voor alle woningen (PvdD), huurtoeslag via corporaties (VVD), verhogen grens passend toewijzen (IBO kwantificeert niet), referentiehuur, huurverlaging bij slecht label, handhaving huurprijzen en het huurregister. Bij het huurregister is een voorwaardelijke deelpost wel gevonden en niet als jaarlast geboekt: structurele rijksuitvoering vanaf 2030 is ten minste 30 procent van de programmakosten. Alleen als het startbudget van 18 mln euro (totaal over 2026-2030) die programmakosten dekt, is dat 5,4 mln euro per jaar, zonder bovenkant. Ondersteuningsteam en gemeenten zijn niet begroot. Toelichting staat in `budgettair.toelichting`.
2. **Maatschappelijke kosten, geschat (v1.6).** Voor dertien maatregelen was geen volledige raming. Ze staan nu op `kostenStatus: geschat`, met een band van hoogstens de helft tot minstens het dubbele. Centrale waarden in mln euro per jaar: WWS-optimalisatie 2, verplichte inkomensafhankelijke huurverhoging 5, vermogenstoets 12 (de gedeelde ICT-opgave uit de kamerbrief telt hier, niet nog eens bij de inkomensafhankelijke huurverhoging), zorgkostenaftrek 3 (de 65 mln toeslagbesparing blijft een overdracht), huurregister 15, WWS tot 250 punten 2, WWS voor alle woningen 5, huursubsidie t-2 8, huurtoeslag via corporaties 12, gelijke huurverhogingsformule 6, referentiehuur 5 (Duitse Mietspiegel-meerlast als orde van grootte), geen huurverhoging tot isolatie 120 (private investering naar label D uit het ontwerpbesluit, 3.987 mln euro, uitgesmeerd over 20 jaar, min 83 mln energiebesparing), handhaving 15 (extra boven de al geraamde 6,5 en 4,1 mln van de bestaande wet). De redenering en de bronnen staan in `kosten.toelichting`. De objectsubsidie blijft 100 mln euro, status `bron`.
3. **Afgeleide budgettaire bedragen** zonder officiële raming: 10% huurverlaging (PVV) en de extra procentpunt overdrachtsbelasting. Bij de overdrachtsbelasting vergelijkt de afleiding 302 mln in 2026 met 490 mln in 2027. Die jaren en de grondslag kunnen meespelen; dat staat als onzekerheid in `budgettair.toelichting`. De band blijft 120 tot 190 mln.
4. **Raming uit 2016, vastgezet op die variant.** `m-marktconforme-huren` is H1: ex-ante opbrengst 0,8 miljard euro in 2021 via een hogere verhuurdersheffing. De heffing is per 1 januari 2023 afgeschaft (WON-527). De structurele besparing van 0,3% bbp is niet omgerekend naar euro's. `m-huurtoeslag-normhuur` is H12 en in die doorrekening budgetneutraal. De parameters zijn die van 2021 in de bron, niet geïndexeerd naar 2026. Een gezamenlijke doorrekening van H1 en H12 ontbreekt.
5. **Programma's in conceptversie**: SP, PvdD, BBB en JA21 zijn alleen als concept- of ontwerpprogramma in het DNPP-archief gevonden. Voor JA21 en GL-PvdA (PRO) is daarom Keuzes in Kaart gebruikt; het definitieve GL-PvdA-programma heb ik niet geopend (het DNPP-bestand met die titel bleek een lezing).
6. **Partijen buiten Keuzes in Kaart** (PVV, SP, PvdD, DENK, FvD, 50PLUS) hebben geen CPB-doorrekening; hun budgettaire bedragen zijn afgeleid of onbekend.
7. **Vermogenstoets.** De grenzen staan in Kamerstuk 29453, nr. 590 (WON-528). Het eurobedrag van de uitvoering ontbreekt. De jaarlijkse vermogensafhankelijke huurverhoging en een toets op eigenwoningbezit zijn verkend en niet vastgesteld.
8. **Bronscript-risico's**: WON-503 (rijksfinancien.nl) gebruikt HTML-entiteiten; citaten zijn gekozen zonder zulke tekens en lokaal gecontroleerd met dezelfde normalisatie als `scripts/bronnencheck.ts`. Tabelcitaten (bijvoorbeeld fiche O10, Woontoeslag invoeren) bevatten meervoudige spaties uit `pdftotext -layout`; de normalisatie vangt dat op, maar de toetser moet de tabelwaarde handmatig controleren.
9. **Buitenland**: de effectmeting voor San Francisco (WON-524) en de Berlijnse uitspraak (WON-525) zijn alleen als herkomst opgenomen; effecten horen in de blinde scoring.
10. **Niet scorebaar zonder omvang:** aftrek specifieke zorgkosten (alleen een begrotingsregel van 65 mln euro minder per jaar) en het verhogen van de grens passend toewijzen (het IBO noemt geen bedrag en raadt afschaffen af). Beide horen niet in het sjabloon.

## 7. Bronnen

Herstelronde 2 (31 oktober 2026) heeft Kansrijk woonbeleid (WON-511), de IBO-fichebundel (WON-509), de kamerbrief scheefhuren (WON-528), het besluit tot benoeming van de minister-president (WON-529) en de wet tot afschaffing van de verhuurderheffing (WON-527) geopend. Aanvulling kosten dezelfde dag: voorstel huurregister (WON-530), memorie van toelichting Wet betaalbare huur (WON-531), ATR-advies aanpassingen huurregelgeving (WON-532) en het regeldrukrapport bij het ontwerpbesluit energielabel D (WON-533). Keuzes in Kaart (WON-510) en de IBO-fichebundel zijn opnieuw geopend. Het huurregister blijft kandidaatbeleid: de begroting zegt nog dat het besluit uiterlijk in november 2026 volgt. Herstelronde 1 van de kostenaanvulling (31 oktober 2026) zette `m-huurregister` terug op null. Aanvulling v1.6 dezelfde dag heeft het ontwerpbesluit uitfasering label E, F en G (WON-534), het Duitse wetsontwerp over de Mietspiegel (WON-535) en CBS-tabel 85666NED (WON-536 en WON-537) geopend, en de memorie van de Wet betaalbare huur, de kamerbrief scheefhuren en het huurregistervoorstel opnieuw. De dertien maatregelen zonder raming hebben nu een schatting in `kosten`. `budgettair` is niet gewijzigd. De deelpost van 5,4 mln euro per jaar is de onderkant van de huurregisterschatting, niet de hele post. Herziening 9 november 2026 heeft het IBO-rapport Thuisgeven (WON-V112-HUUR-001), Kansrijk woonbeleid update 2020 (WON-V112-HUUR-002), het advies van de Raad van State bij de Wet betaalbare huur (WON-V112-HUUR-003), het Rli-advies Onderdak bieden (WON-V112-HUUR-004), de Duitse pagina Wohngeld-Plus (WON-V112-HUUR-005) en het Destatis-persbericht (WON-V112-HUUR-006) geopend. De fichebundel (WON-509) en Kansrijk 2016 (WON-511) zijn opnieuw gebruikt.
