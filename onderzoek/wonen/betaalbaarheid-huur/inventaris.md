# Inventaris Wonen: betaalbaarheid huur

Status in `inventaris.json`: goedgekeurd (veld `status` ongewijzigd). Methodiekversie 1.14. Peildatum: 30 oktober 2026. Herstel 10 november 2026 na `inventaris.toets-2.md` (drie maatregelen, banden, afbouw, expertpakketten). Herziening 9 november 2026 (expertpakketten, vier maatregelen, afbouw). Eerdere aanvulling kosten v1.6: 31 oktober 2026. Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's WON-501 tot en met WON-537, plus WON-V112-HUUR-001 tot en met WON-V112-HUUR-006, nog samen te voegen met `../bronnen.json`).

Afbakening: betaalbaarheid van huurwoningen in sociale huur, middenhuur en vrije sector: huurprijsregulering (WWS, Wet betaalbare huur), jaarlijkse huurverhoging, huurtoeslag, inkomens- en vermogensafhankelijke huren en de financiële ruimte van verhuurders voor zover die direct aan huurprijzen is gekoppeld. Pure woningbouwmaatregelen (bijvoorbeeld een Nationaal Woonfonds, grootschalige locaties) horen bij het subthema woningbouw en aanbod en staan hier alleen als context.

Kosten, herzien op 31 oktober 2026 naar methodiek v1.4. Op 9 november 2026 zijn er vier maatregelen bij gekomen. Op 10 november 2026 zijn er drie bij gekomen: `m-huur-max-25-inkomen`, `m-woontoeslag-woz` en `m-huurtoeslag-afbouw-30`. Het totaal is 49. Elk van die maatregelen heeft twee velden, in miljoen euro per jaar (positief = kost geld):

- `budgettair`: effect op de overheidsbegroting, inclusief belasting- en toeslagopbrengsten. Dit zijn de bedragen die tot deze herziening in `kosten` stonden, met dezelfde bronnen. De oude toelichting staat in `budgettair.toelichting`, zodat de afleiding bij het bedrag blijft. Dit veld is alleen voor dekking en het begrotingsoverzicht.
- `kosten`: maatschappelijke kosten volgens methodiek 4.4. Extra overheidsuitgaven plus verplichte kosten voor huishoudens en bedrijven (eigen bijdragen, nalevingskosten, administratieve lasten, handhaving), min besparingen. Belastingen, premies en toeslagen zijn overdrachten en tellen niet. Een huurverschuiving tussen verhuurder en huurder telt ook niet.

Elke maatregel heeft `kosten.kostenStatus`: `bron` als het bedrag uit een bron of uit de regel volgt dat een overdracht geen maatschappelijke kosten is, `geschat` als na gericht zoeken geen raming is gevonden en de orde van grootte wel te schatten is (methodiek 4.4, v1.6). Een 0 met status `bron` staat er alleen als de maatregel een overdracht is (belasting, premie, toeslag of huurverschuiving) en de maatregel geen aparte uitvoerings- of nalevingspost oplegt. Een niet in euro's geraamde besparing is niet als negatief getal gezet. De objectsubsidie middenhuur is een extra overheidsuitgave van 100 mln euro per jaar en staat daarom ook in `kosten` (status `bron`). Compensatie via een belastingvrijstelling blijft een overdracht en staat in `budgettair`. Aanvulling v1.6 (31 oktober 2026): voor de dertien maatregelen die op `null` stonden is opnieuw gezocht (IBO-fichebundel, kamerbrief scheefhuren, huurregistervoorstel, memorie van toelichting Wet betaalbare huur, ATR-advies, Keuzes in Kaart, ontwerpbesluit uitfasering label E, F en G, Duitse Mietspiegel-raming, CBS-aardgasprijs). Geen volledige officiële raming. Herstel 10 november 2026 zet de twaalf schattingen zonder bekend volume op de v1.12-regel: laag hoogstens een kwart, hoog minstens vier keer. `m-huurverlaging-slecht-label` houdt de band 40 tot 300, omdat het volume in de bron staat en die band al wijder is dan helft tot dubbel. De voorwaardelijke huurregisterdeelpost van 5,4 mln euro per jaar blijft een deelpost, niet de hele kostenpost en niet de onderkant van de band.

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

49 maatregelen, waarvan 8 huidig kabinetsbeleid. De begrotingsmutatie over de aftrek specifieke zorgkosten blijft in de lijst staan als kennislacune en telt niet als scorebaar huidig beleid. Herkomst: kabinet, 14 partijen met zetels (via verkiezingsprogramma's in het DNPP-archief en CPB Keuzes in Kaart 2027-2030), IBO Huursector "Thuisgeven" (werkgroep met CPB, SCP en DNB) en de bijbehorende fichebundel, CPB/PBL Kansrijk woonbeleid (2016) en buitenland (Duitsland, Berlijn, Finland, Verenigd Koninkrijk, Noorwegen, Zweden, San Francisco).

| ID | Maatregel | Herkomst | Huidig beleid | Kwadrant (markt-overheid / behoudend-vernieuwend) | Budgettair mln/jaar (band) | Maatschappelijk mln/jaar |
|---|---|---|---|---|---|---|
| `m-wbh-optimalisatie` | Optimalisatie Wet betaalbare huur (WWS-aanpassingen) | BBB (minpunten buitenruimte); Coalitieakkoord D66, VVD, CDA; Kabinet-Jetten (minister VRO) | ja | markt / behoudend | 0 (0 tot 25) | 2 (0,5 tot 8), geschat |
| `m-tijdelijk-contract-studenten` | Tijdelijk huurcontract voor alle studenten | BBB; Kabinet-Jetten | ja | markt / behoudend | 0 (0 tot 0) | 0 |
| `m-nieuwbouwopslag-verlengen` | Verlenging 10%-nieuwbouwopslag middenhuur met vier jaar | Kabinet-Jetten | ja | markt / behoudend | 0 (0 tot 0) | 0 |
| `m-ovb-investeerders-7` | Overdrachtsbelasting investeerders in huurwoningen van 8% naar 7% | Kabinet-Jetten | ja | markt / behoudend | 140 (120 tot 190) | 0 |
| `m-objectsubsidie-middenhuur` | Objectsubsidie middenhuur voor private investeerders | Kabinet-Jetten (coalitieakkoordmiddelen) | ja | midden / vernieuwend | 50 (0 tot 100) | 50 |
| `m-iah-verplicht` | Verplichte inkomensafhankelijke huurverhoging sociale huur | CPB/PBL Kansrijk woonbeleid (maatregel H04); Coalitieakkoord D66, VVD, CDA; D66; Kabinet-Jetten; VVD | ja | overheid / midden | 0 (-20 tot 10) | 5 (1,25 tot 20), geschat |
| `m-vermogenstoets-sociale-huur` | Vermogenstoets bij toewijzing, grenzen 118.714 en 237.428 euro (2026) | Coalitieakkoord D66, VVD, CDA; Kabinet-Jetten (kamerbrief 29453, nr. 590); VVD | ja | overheid / vernieuwend | 12 (3 tot 48), geschat | 12 (3 tot 48), geschat |
| `m-borging-middenhuur-corporaties` | Corporaties mogen middenhuur bouwen met WSW-borging | CDA; IBO Huursector (fiche B2, basispakket); Kabinet-Jetten; PVV | ja | overheid / vernieuwend | 0 (0 tot 0) | 0 |
| `m-huurtoeslag-zorgkostenaftrek` | Aftrek specifieke zorgkosten in de huurtoeslag (geen instrumentvariant, niet scorebaar) | Kabinet-Jetten | nee | markt / behoudend | -65 (-65 tot -65) | 3 (0,75 tot 12), geschat |
| `m-huurregister` | Landelijk huurregister | IBO Huursector (basispakket); Kabinet-Jetten (in voorbereiding) | nee | overheid / vernieuwend | 8 (2 tot 32), geschat | 15 (3,75 tot 60), geschat |
| `m-sociale-huur-min10` | Eenmalige verlaging sociale huren met 10% | PVV | nee | overheid / midden | 550 (300 tot 900) | 0 |
| `m-huurbevriezing` | Huurbevriezing sociale huur corporaties, twee jaar, zonder compensatie | Berlijn (Mietendeckel 2020); DENK; IBO Huursector (fiche O10, niet in basispakket); PvdD; SP | nee | overheid / behoudend | -412 (-500 tot -300) | 0 |
| `m-huurverhoging-loon-inflatie` | Maximale huurverhoging voor alle zittende huurders begrensd op het laagste van cao-loon en inflatie, zonder opslag | DENK; GL-PvdA (PRO) | nee | overheid / behoudend | -100 (-150 tot -50) | 0 |
| `m-sociale-huur-inflatievolgend` | Inflatievolgend huurbeleid sociale huur | CDA | nee | overheid / behoudend | -20 (-50 tot 0) | 0 |
| `m-wws-uitbreiden-250` | Huurprijsregulering uitbreiden tot 250 WWS-punten | GL-PvdA (PRO); San Francisco (1994) | nee | overheid / vernieuwend | 0 (-50 tot 50) | 2 (0,5 tot 8), geschat |
| `m-wws-alle-woningen` | WWS dwingend voor alle huurwoningen, WOZ niet meer in WWS | PvdD | nee | overheid / vernieuwend | 0 (-50 tot 50) | 5 (1,25 tot 20), geschat |
| `m-woz-cap-loslaten` | WOZ-cap in het WWS loslaten | CDA; CDA (Keuzes in Kaart) | nee | markt / behoudend | 0 (0 tot 20) | 0 |
| `m-wbh-afschaffen` | Wet betaalbare huur intrekken (middenhuurregulering afschaffen) | BBB; FvD; JA21; VVD; Verenigd Koninkrijk en Finland | nee | markt / behoudend | 0 (0 tot 100) | 0 |
| `m-tijdelijke-contracten` | Tijdelijke huurcontracten van 5 jaar weer toestaan | BBB; IBO Huursector (fiche A2, aanvullend); VVD | nee | markt / behoudend | 0 (0 tot 0) | 0 |
| `m-tijdelijk-buiten-wws-heffingskorting` | Tijdelijke contracten buiten de huurprijsregulering, met tijdelijke verzilverbare heffingskorting voor huurders | JA21 | nee | markt / vernieuwend | 600 (0 tot 1200) | 0 |
| `m-huurtoeslag-afschaffen` | Huurtoeslag afschaffen | JA21; Volt | nee | markt / vernieuwend | -7000 (-7500 tot -6500) | 0 |
| `m-huurtoeslag-grenzen-verlagen` | Kwaliteitskortingsgrens en aftoppingsgrens huurtoeslag 50 euro lager | VVD | nee | markt / behoudend | -500 (-600 tot -400) | 0 |
| `m-huurtoeslag-grenzen-bevriezen` | Grenzen huurtoeslag bevriezen in de kabinetsperiode | SGP | nee | markt / behoudend | -1000 (-1200 tot -800) | 0 |
| `m-huurtoeslag-basishuur-verhogen` | Besparing huurtoeslag via hogere basishuur (eigen bijdrage) | IBO Huursector (fiche O11, niet in basispakket) | nee | markt / behoudend | -1200 (-1300 tot -1100) | 0 |
| `m-huurtoeslag-eigen-bijdrage-omlaag` | Eigen bijdrage huurtoeslag 13 euro per maand lager | CDA | nee | overheid / behoudend | 300 (250 tot 350) | 0 |
| `m-huurtoeslag-onzelfstandig` | Huurtoeslag voor onzelfstandige woonruimte (kamers) | D66; SP | nee | overheid / vernieuwend | 1300 (1000 tot 1600) | 0 |
| `m-huursubsidie-t2` | Huurtoeslag vervangen door huursubsidie op basis van inkomen t-2, met vangnet en hogere bedragen | ChristenUnie | nee | overheid / vernieuwend | 900 (700 tot 1100) | 8 (2 tot 32), geschat |
| `m-huurtoeslag-uitbreiden-ewf` | Huurtoeslag uitbreiden naar hogere inkomens (minder steile afbouw), gedekt uit hoger eigenwoningforfait | IBO Huursector (fiche O9 variant A, niet in basispakket) | nee | overheid / midden | 0 (-200 tot 200) | 0 |
| `m-woontoeslag` | Woontoeslag voor huurders en kopers (IBO O9 variant B: kale huur of hypotheekrente) | IBO Huursector (fiche O9 variant B); Finland, Duitsland, Noorwegen, Zweden (alleen het eigendomsneutrale principe) | nee | overheid / vernieuwend | 0 (0 tot 0) | 0 |
| `m-huurtoeslag-normhuur` | Huurtoeslag gelijk aan standaardhuur min inkomensafhankelijke eigen bijdrage (H12) | CPB/PBL Kansrijk woonbeleid (H12) | nee | markt / vernieuwend | 0 (0 tot 0) | 0 |
| `m-huurtoeslag-via-corporaties` | Huurtoeslag in de sociale huur rechtstreeks via corporaties als lagere huur | VVD | nee | midden / vernieuwend | 4 (1 tot 16), geschat | 12 (3 tot 48), geschat |
| `m-aftoppingsgrenzen-inflatie` | Aftoppingsgrenzen passend toewijzen indexeren met inflatie | IBO Huursector (fiche B1, basispakket) | nee | midden / behoudend | 30 (8 tot 46) | 0 |
| `m-passend-toewijzen-grens-verhogen` | Huurgrens passend toewijzen verhogen (geen omvang, niet opnemen) | IBO Huursector (fiche A1, aanvullend) | nee | markt / vernieuwend | 30 (7,5 tot 120), geschat, niet scoren | 0 |
| `m-maximale-huursomstijging` | Corporaties verplichten de maximale huursomstijging toe te passen | IBO Huursector (fiche O8, niet in basispakket) | nee | overheid / midden | 48 (12 tot 72) | 0 |
| `m-huurharmonisatie` | Huurharmonisatie bij lopende sociale huurcontracten | IBO Huursector (fiche O7, niet in basispakket) | nee | markt / vernieuwend | 21 (15 tot 30) | 0 |
| `m-huurverhoging-systematiek-gelijk` | Jaarlijkse huurverhoging overal: driejaarsgemiddelde inflatie plus 0,5 procentpunt | IBO Huursector (basispakket) | nee | midden / vernieuwend | 0 (? tot ?) | 6 (1,5 tot 24), geschat |
| `m-marktconforme-huren` | Geleidelijke overgang naar marktconforme huren via een hogere verhuurdersheffing (H1: 3% reëel, dertig jaar) | CPB/PBL Kansrijk woonbeleid (H1) | nee | markt / vernieuwend | -800 (-800 tot -800) | 0 |
| `m-referentiehuur` | Huurverhogingen begrensen op een lokale referentiehuur (Mietspiegel-model) | Duitsland (ook Noorwegen, Ierland) | nee | overheid / vernieuwend | 2 (0,5 tot 8), geschat | 5 (1,25 tot 20), geschat |
| `m-btw-sociale-middenhuur` | Verlaagd btw-tarief (9%) op nieuwbouw sociale huur en middenhuur | D66; D66 (Keuzes in Kaart) | nee | midden / vernieuwend | 1400 (1200 tot 1600) | 0 |
| `m-huurverlaging-slecht-label` | Geen huurverhoging tot de woning is geïsoleerd | DENK; PvdD; SP | nee | overheid / vernieuwend | -40 (-160 tot -10), geschat | 120 (40 tot 300), geschat |
| `m-inkomensgrens-sociale-huur-hoger` | Inkomensgrens sociale huur tot het 75e percentiel | DENK; PVV; PvdD; SP | nee | overheid / behoudend | 0 (0 tot 0) | 0 |
| `m-handhaving-huurprijzen` | Actieve handhaving maximale huurprijzen door gemeenten | DENK; Volt | nee | overheid / behoudend | 15 (3,75 tot 60), geschat | 15 (3,75 tot 60), geschat |
| `m-niet-gebruik-huurtoeslag` | Extra bereik van huishoudens die huurtoeslag niet aanvragen | IBO Huursector, basispakket B10 | nee | overheid / behoudend | 38 (9,5 tot 152) | 1,6 (0,4 tot 6,4), geschat |
| `m-huurtoeslag-min35` | Vergoedingspercentages huurtoeslag in tien jaar met 35 procent verlagen | CPB, Kansrijk woonbeleid update 2020, optie H1 | nee | markt / vernieuwend | -2100 (-2400 tot -1500) | 0,16 (0,04 tot 0,64), geschat |
| `m-huursom-afschaffen` | Huursombenadering voor corporaties afschaffen | CPB, Kansrijk woonbeleid update 2020, optie H6 | nee | markt / vernieuwend | 0 (0 tot 0) | 0 |
| `m-verwarmingscomponent-toeslag` | Vaste verwarmings- en klimaatcomponent in de huurtoeslag | Duitsland, Wohngeld-Plus 2023 | nee | overheid / vernieuwend | 1380 (690 tot 2760) | 0,4 (0,1 tot 1,6), geschat |
| `m-huur-max-25-inkomen` | Huur van corporatiewoningen maximeren op 25 procent van het inkomen, huurtoeslag voor die huurders vervalt | CPB 2020 H7; CPB/PBL 2016 H6 | nee | overheid / vernieuwend | -5100 (-6100 tot -3900) | 1,6 (0,4 tot 6,4), geschat |
| `m-woontoeslag-woz` | Huurtoeslag in dertig jaar vervangen door een woontoeslag van 0,9 procent van de WOZ-waarde | CPB/PBL 2016 H15, pakket A | nee | overheid / vernieuwend | 715 (160 tot 1430) | 0,4 (0,1 tot 1,6), geschat |
| `m-huurtoeslag-afbouw-30` | Huurtoeslag in dertig jaar geleidelijk afbouwen | CPB/PBL 2016 H14, pakket B | nee | markt / vernieuwend | -1300 (-2600 tot -650) | 0,4 (0,1 tot 1,6), geschat |

### Dekking van de kwadranten

| | Behoudend | Midden | Vernieuwend |
|---|---|---|---|
| **Markt** | 11 (o.a. Wet betaalbare huur afschaffen, tijdelijke contracten, lagere huurtoeslaggrenzen, WWS-optimalisatie) | 0 | 9 (o.a. huurtoeslag afschaffen, marktconforme huren, normhuur-toeslag, vergoedingspercentages 35 procent lager, huursombenadering afschaffen, afbouw in dertig jaar) |
| **Midden** | 1 | 0 | 4 |
| **Overheid** | 7 (o.a. huurbevriezing, indexatie zonder opslag, inflatievolgend, extra bereik niet-gebruik huurtoeslag) | 4 | 13 (o.a. WWS tot 250 punten of voor alle woningen, vermogenstoets, woontoeslag, verwarmings- en klimaatcomponent, huur max 25 procent van het inkomen, woontoeslag over de WOZ-waarde) |

Alle vier de hoekkwadranten zijn gedekt met voorstellen uit meerdere bronnen. De indeling "behoudend" betekent hier: voortbouwen op of terugkeren naar een bestaand instrument; "vernieuwend": een instrument dat Nederland nu niet kent of een stelselwijziging.

## 3. Pakketten

Omdat er meer dan 20 maatregelen zijn, zijn tien samenhangende pakketten samengesteld (methodiek 6.1). Ze zijn bedoeld om de belangrijkste beleidslijnen te dekken, niet als voorkeur. De eerste tien volgen methodiek 6.1. De expertpakketten komen er onder v1.12 (5.1) bij, ook al ligt het totaal daardoor boven tien. Na het herstel van 10 november 2026 zijn dat er drie, niet vijf. Maatregelen die elkaar uitsluiten of dezelfde parameter anders invullen, zitten niet in hetzelfde pakket.

| Pakket | Kern |
|---|---|
| `p-huidig-kabinet` | De 8 scorebare maatregelen van het huidige kabinet. De zorgkostenmutatie ontbreekt: geen instrumentvariant. |
| `p-huurders-bevriezing` | Twee jaar bevriezing sociale corporatiehuur, eenmalige verlaging van 10%, WWS voor alle woningen, handhaving, inkomensgrens tot het 75e percentiel, borging. Geen tweede 0%-formule tot isolatie. |
| `p-huurders-indexatie` | Huurverhoging begrensd op het laagste van cao-loon en inflatie, WWS tot 250 punten, handhaving, hogere inkomensgrens, borging. |
| `p-gericht-inkomen-corporatie` | Inkomensafhankelijke huurverhoging, vermogenstoets, maximale huursomstijging, huurharmonisatie, huursubsidie t-2, borging. Geen aanpassing van de bestaande toeslag. |
| `p-markt-deregulering` | Wet betaalbare huur afschaffen, tijdelijke contracten van 5 jaar, lagere overdrachtsbelasting, lagere huurtoeslaggrenzen. |
| `p-midden-stabiel-voorspelbaar` | Inflatievolgende sociale huur, WOZ-cap loslaten binnen het WWS, aftoppingsgrenzen, borging, objectsubsidie, btw-verlaging, huurregister. |
| `p-marktconform-normhuur` | H1 (3% reëel per jaar, dertig jaar, hogere verhuurdersheffing volledig doorberekend) en H12 (standaardhuur min eigen bijdrage), plus tijdelijke contracten van 5 jaar. Geen formule van driejaarsinflatie plus 0,5. |
| `p-woontoeslag` | Woontoeslag volgens IBO O9 variant B als enige steunvorm, plus btw-verlaging, objectsubsidie en borging voor nieuwbouw. |
| `p-toeslag-uitbreiden` | Bestaande huurtoeslag ruimer: kamers, minder steile afbouw, lagere eigen bijdrage, aftoppingsgrenzen met inflatie. |
| `p-toeslag-afbouwen` | Huurtoeslag afschaffen, tijdelijk buiten het WWS met heffingskorting, Wet betaalbare huur afschaffen. |
| `p-expert-1` | IBO-basispakket, alleen huurprijs en huurtoeslag: aftoppingsgrenzen, borging, gelijke huurverhoging, huurregister, niet-gebruik. |
| `p-expert-2` | Kansrijk woonbeleid 2016, pakket A, alleen het huurdeel: marktconforme huren en de woontoeslag over de WOZ-waarde. |
| `p-expert-3` | Kansrijk woonbeleid 2016, pakket B, alleen het huurdeel: marktconforme huren en de huurtoeslag in dertig jaar afbouwen. |

Niet in een pakket, en niet in het sjabloon: `m-huurtoeslag-zorgkostenaftrek` (geen vormgeving) en `m-passend-toewijzen-grens-verhogen` (geen nieuwe grens). `m-huurtoeslag-via-corporaties`, `m-huurtoeslag-grenzen-bevriezen`, `m-huurtoeslag-basishuur-verhogen`, `m-huurverhoging-systematiek-gelijk` en `m-huur-max-25-inkomen` blijven kandidaatmaatregelen buiten de tien thematische pakketten. De gelijke huurverhogingsformule zat in herstelronde 1 in `p-marktconform-normhuur` en is daar uitgehaald, omdat H1 een pad van 3% reëel per jaar over dertig jaar is.

Conflicten die de pakketten vermijden: `m-wbh-afschaffen` sluit `m-wbh-optimalisatie`, `m-woz-cap-loslaten`, `m-wws-uitbreiden-250`, `m-wws-alle-woningen` en de nieuwbouwopslag (die een gereguleerd maximum veronderstelt) uit; `m-huurtoeslag-afschaffen` sluit andere huurtoeslagmaatregelen uit; `m-woontoeslag`, `m-woontoeslag-woz`, `m-huursubsidie-t2`, `m-huurtoeslag-normhuur` en `m-huurtoeslag-via-corporaties` zijn alternatieve vormgevingen van steun; `m-huurbevriezing`, `m-huurverhoging-loon-inflatie`, `m-sociale-huur-inflatievolgend`, `m-huurverhoging-systematiek-gelijk` en het transitiepad van `m-marktconforme-huren` regelen de jaarlijkse huurstijging verschillend. De eenmalige verlaging van 10% zit bij de bevriezing: dat is een niveauwijziging, niet een tweede jaarlijkse formule. H12 is de Nederlandse standaardhuurvariant. De gemiddelde lokale huur in Duitsland en Finland is een andere vormgeving en heeft geen Nederlandse doorrekening, dus geen aparte maatregel. H15 is wel een eigen maatregel (`m-woontoeslag-woz`): de grondslag is de WOZ-waarde, niet de kale huur of de hypotheekrente. H14 is een eigen maatregel (`m-huurtoeslag-afbouw-30`) en niet de directe afschaffing. `m-huur-max-25-inkomen` schaft de huurtoeslag voor corporatiehuurders af. Die maatregel telt niet mee bij `m-huurtoeslag-afschaffen` (die dekt ook private huurders) en niet bij `m-marktconforme-huren` (die voert een hogere heffing opnieuw in). Zij sluit ook `m-woontoeslag`, `m-woontoeslag-woz`, `m-huurtoeslag-afbouw-30`, `m-huursubsidie-t2` en `m-huurtoeslag-via-corporaties` uit: dezelfde toeslag, een andere vorm.

## Expertpakketten (methodiek 5.1, v1.12)

De namen van de bronnen staan in de pakkettoelichting in `inventaris.json`, niet in de maatregelnamen.

| Pakket | Bron | Maatregelen in deze inventaris |
|---|---|---|
| `p-expert-1` | IBO Huursector, Thuisgeven, basispakket (WON-V112-HUUR-001, fiches WON-509) | `m-aftoppingsgrenzen-inflatie` (B1), `m-borging-middenhuur-corporaties` (B2), `m-huurverhoging-systematiek-gelijk` (B7), `m-huurregister` (B8), `m-niet-gebruik-huurtoeslag` (B10). Niet erbij: B3 toegang, B4 en B5 voorraad, B6 leefbaarheid, B9 koop. |
| `p-expert-2` | CPB en PBL, Kansrijk woonbeleid 2016, pakket A Eigendomsneutraal (WON-511) | `m-marktconforme-huren` (H1) en `m-woontoeslag-woz` (H15). Koopmaatregelen niet. De bron noemt H15 onderdeel van pakket A. |
| `p-expert-3` | CPB en PBL, Kansrijk woonbeleid 2016, pakket B Maximale doelmatigheid (WON-511) | `m-marktconforme-huren` en `m-huurtoeslag-afbouw-30` (H14). De bron bouwt de toeslag in dertig jaar af. Dat is niet de directe afschaffing van JA21 en Volt. |

`p-expert-4` is verwijderd. Pakket C noemt binnen dit subthema alleen H12 (`m-huurtoeslag-normhuur`). De koopmaatregelen K7, K9 en K14 horen hier niet. Een pakket van een maatregel voegt niets toe. De maatregel blijft in de inventaris en in `p-marktconform-normhuur`.

`p-expert-5` is verwijderd. De update 2020 rekent H1 en H6 als losse fiches in paragraaf 3.3 en 3.4, niet als een scenario. Les 32: een expertpakket bevat alleen wat de bron zelf als samenhangend voorstel noemt. H7 staat daarom ook niet in een expertpakket.

Geen pakket van de Raad van State en geen pakket van de Rli. De Afdeling advisering adviseert het wetsvoorstel Wet betaalbare huur niet in te dienen, tenzij het is aangepast (WON-V112-HUUR-003). Dat is geen set instrumenten. De Rli (WON-V112-HUUR-004) stuurt op prestaties van corporaties en op de voorraad. Dat hoofddoel hoort bij woningbouw. De aanbeveling "Stimuleer aankoop van particuliere huurwoningen door woningcorporaties" is geen huurprijsinstrument en heeft hier geen eurobedrag.

## Ramingen van expertpakketten

Deze citaten zijn het ijkpunt. Ze zijn niet de berekening van de maatregelen.

IBO, Thuisgeven (WON-V112-HUUR-001): "Het invoeren van het hele basispakket brengt kosten met zich mee voor de Rijksoverheid. Deze kosten zitten vooral in een hogere huurtoeslag door het indexeren van de aftoppingsgrenzen en in mindere mate in het opzetten van regelingen of systemen, zoals het landelijk woonruimteverdeelsysteem en het huurregister." Het rapport zet geen apart eurototaal boven de fiches. De indexatie van de aftoppingsgrenzen staat al op `m-aftoppingsgrenzen-inflatie` (budgettair 30 mln euro per jaar).

Kansrijk woonbeleid 2016, tabel bij de drie pakketten (WON-511). De bedragen tellen koop en huur samen en zijn hier niet als huur-only totaal geboekt. "A. Eigendomsneutraal" met "0,0 ( 0,0 mld)" en betaalrisico's 2,4 procentpunt. "B. Maximale doelmatigheid" met "0,0 ( 0,0 mld)" en betaalrisico's 1,3 procentpunt. "C. Beperking risico's" met "-0,1 (-1,0 mld)" en betaalrisico's -0,8 procentpunt. Over pakket B staat in de lopende tekst een doelmatigheidswinst "ter grootte van 1% bbp".

Kansrijk woonbeleid 2020 (WON-V112-HUUR-002) heeft geen pakketsom. Optie H1 staat op `m-huurtoeslag-min35`: "De maatregel is een lastenverzwaring van ex-ante 1,5 mld euro in 2025 en structureel." In die tabel is plus een verbetering van de overheidsfinanciën. Het bronbedrag is min 1.500 mln euro per jaar in prijzen van 2021. Geboekt is min 2.100: 35 procent van de toeslag van 6,1 miljard in 2025. De band loopt van min 2.400 (35 procent van bijna 7 miljard) tot min 1.500 (het ongeschaalde bronbedrag).

Duitsland, Wohngeld-Plus, is geen Nederlands pakket. Destatis (WON-V112-HUUR-006): "das waren 106 Euro mehr als vor Inkrafttreten des Wohngeld-Plus-Gesetzes" en de uitgaven "mehr als verdoppelt auf rund 4,3 Milliarden Euro". Dat is de hele Duitse hervorming, inclusief een algemene verhoging en nieuwe ontvangers, niet alleen de twee componenten en niet een Nederlands bedrag.

## Afbouw (H11.55)

Afbouw staat op een maatregel van het huidige beleid.

- `m-nieuwbouwopslag-verlengen` heeft geen afbouw. De maatregel verlengt de startbouwtermijn (nu voor 1 januari 2028, plus vier jaar). Zij verlengt de opslag van twintig jaar niet. Schrappen van de verlenging raakt lopende contracten niet. Woningen die binnen het huidige venster starten, vallen onder het huidige beleid.
- `m-borging-middenhuur-corporaties`. De borging start in 2028 (WON-503). Corporaties baseren langlopende leningen daarop zodra zij geldt. Er is geen wettelijk eindjaar. Op de peildatum bestaan die leningen nog niet. Standaardafbouw van tien jaar, omdat de lening daarna niet zonder schade is af te lossen.

Geen afbouw op `m-objectsubsidie-middenhuur`. Het wettelijke pad is 2029-2033. Dat is korter dan tien jaar vanaf 2027. Geen afbouw op `m-ovb-investeerders-7`: het tarief geldt per transactie. Geen afbouw op de optimalisatie van de Wet betaalbare huur, het studentencontract, de verplichte inkomensafhankelijke huurverhoging en de vermogenstoets: dat zijn geen aftrek, toeslag, subsidie of vrijstelling waarop een langlopende verplichting rust. De huurtoeslag zelf is de basislijn en geen scorebare maatregel. Afbouw kan daar niet aan hangen zonder de toeslag als nieuwe huidige maatregel te zetten. Dat zou dubbelen met de toeslagvarianten. `m-huurtoeslag-afschaffen` is een kandidaat, geen huidig beleid, en krijgt daarom geen `afbouw`.

## Kostenbanden onder 4.4 (v1.12)

Geen maatregel heeft `kostenStatus` onbekend. Banden zonder bekend volume zijn een kwart tot vier keer het midden (methodiek 4.4, v1.12). Bij een bekend volume is laag hoogstens de helft en hoog minstens het dubbele. Er staat geen uurprijs in de inventaris, dus er is niets gedeeld door 1.000 uur in plaats van 1.600. De twaalf schattingen van 31 oktober zonder bekend volume zijn op 10 november op de wijde band gezet. Het midden is hetzelfde gebleven.

Een fte-jaar is 80.000 euro. Uurprijs is niet gebruikt.

| Maatregel | Volume | Eenheidsprijs | Bedrag met band (mln euro per jaar) |
|---|---|---|---|
| `m-wbh-optimalisatie` | Volume onbekend. Orde van grootte tegen een bekende uitvoeringspost. | n.v.t. | 2 (0,5 tot 8) |
| `m-iah-verplicht` | Idem. | n.v.t. | 5 (1,25 tot 20) |
| `m-vermogenstoets-sociale-huur` | Idem. | n.v.t. | 12 (3 tot 48) |
| `m-huurtoeslag-zorgkostenaftrek` | Idem. De 65 mln toeslag is een overdracht. | n.v.t. | 3 (0,75 tot 12) |
| `m-huurregister` | Idem. Deelpost 5,4 mln is niet de hele post en niet de onderkant van de band. | n.v.t. | 15 (3,75 tot 60) |
| `m-wws-uitbreiden-250` | Idem. | n.v.t. | 2 (0,5 tot 8) |
| `m-wws-alle-woningen` | Idem. | n.v.t. | 5 (1,25 tot 20) |
| `m-huursubsidie-t2` | Idem. | n.v.t. | 8 (2 tot 32) |
| `m-huurtoeslag-via-corporaties` | Idem. | n.v.t. | 12 (3 tot 48) |
| `m-huurverhoging-systematiek-gelijk` | Idem. | n.v.t. | 6 (1,5 tot 24) |
| `m-referentiehuur` | Idem. | n.v.t. | 5 (1,25 tot 20) |
| `m-huurverlaging-slecht-label` | Volume bekend in de toelichting (private investering naar label D, uitgesmeerd). | Geen uurprijs. | 120 (40 tot 300). Laag 40 is lager dan de helft, hoog 300 is hoger dan het dubbele. De band is dus wijder dan het minimum bij bekend volume. |
| `m-handhaving-huurprijzen` | Volume onbekend, extra boven al geraamde posten. | n.v.t. | 15 (3,75 tot 60) |
| `m-niet-gebruik-huurtoeslag` | Uitvoering: aanname 20 fte. Overdracht: 196.000 huurders, doorsnee 77 euro per maand, een vijfde van volledige uitbanning. | 80.000 euro per fte-jaar. | Kosten 1,6 (0,4 tot 6,4). Budgettair 38 (9,5 tot 152). |
| `m-huurtoeslag-min35` | Uitvoering: aanname 2 fte. Overdracht: 35 procent van 6,1 miljard. | 80.000 euro per fte-jaar. | Kosten 0,16 (0,04 tot 0,64). Budgettair -2100 (-2400 tot -1500). |
| `m-huursom-afschaffen` | Geen nieuw apparaat. Huurstijging is een overdracht. | n.v.t. | 0, status bron. |
| `m-verwarmingscomponent-toeslag` | Uitvoering: aanname 5 fte. Overdracht: 1,6 miljoen huishoudens, aanname 60 m2, 1,20 euro per m2. Het aantal huishoudens is bekend, de m2 niet. Band daarom helft tot dubbel. | 80.000 euro per fte-jaar. 1,20 euro per m2 is al het gemiddelde effect in de Duitse berekening. | Kosten 0,4 (0,1 tot 1,6). Budgettair 1380 (690 tot 2760). |
| `m-huur-max-25-inkomen` | Uitvoering: aanname 20 fte, volume niet in de bron. Overdracht: aandeel 3,6 / 4,286 van 6,1 miljard. De lezing 3,9 maal 6,1 / 4 blijft in de band. | 80.000 euro per fte-jaar. | Kosten 1,6 (0,4 tot 6,4). Budgettair -5100 (-6100 tot -3900). |
| `m-woontoeslag-woz` | Uitvoering: aanname 5 fte. Overdracht: midden tussen 160 (alleen het eurobedrag van 2021) en 1.270 (0,5 procent bbp op de horizon). | 80.000 euro per fte-jaar. | Kosten 0,4 (0,1 tot 1,6). Budgettair 715 (160 tot 1430). |
| `m-huurtoeslag-afbouw-30` | Uitvoering: aanname 5 fte. Overdracht: 6,1 miljard lineair over dertig jaar, gemiddelde van 2030 en 2035. | 80.000 euro per fte-jaar. | Kosten 0,4 (0,1 tot 1,6). Budgettair -1300 (-2600 tot -650). |

Geen maatregel heeft `doelBuitenSubthema`. De verwarmingscomponent blijft binnen dit subthema: de kaderindicator overbelasting van lage inkomens telt woonlasten inclusief energie. Bij H15 is de huurvervanging de maatregel. Hetzelfde percentage voor eigenaar-bewoners is niet afgesplitst, omdat de bron een percentage noemt en geen aparte kooppost. Maatregelen waarvan het hoofddoel buiten dit subthema ligt, zijn niet toegevoegd (H11.54).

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
2. **Maatschappelijke kosten, geschat (v1.6, band hersteld op 10 november 2026).** Voor dertien maatregelen was geen volledige raming. Ze staan op `kostenStatus: geschat`. De twaalf zonder bekend volume gebruiken een kwart tot vier keer. Alleen de isolatiemaatregel heeft een bekend volume en blijft wijder dan helft tot dubbel. Centrale waarden in mln euro per jaar: WWS-optimalisatie 2, verplichte inkomensafhankelijke huurverhoging 5, vermogenstoets 12 (de gedeelde ICT-opgave uit de kamerbrief telt hier, niet nog eens bij de inkomensafhankelijke huurverhoging), zorgkostenaftrek 3 (de 65 mln toeslagbesparing blijft een overdracht), huurregister 15, WWS tot 250 punten 2, WWS voor alle woningen 5, huursubsidie t-2 8, huurtoeslag via corporaties 12, gelijke huurverhogingsformule 6, referentiehuur 5 (Duitse Mietspiegel-meerlast als orde van grootte), geen huurverhoging tot isolatie 120 (private investering naar label D uit het ontwerpbesluit, 3.987 mln euro, uitgesmeerd over 20 jaar, min 83 mln energiebesparing), handhaving 15 (extra boven de al geraamde 6,5 en 4,1 mln van de bestaande wet). De redenering en de bronnen staan in `kosten.toelichting`. De objectsubsidie blijft 100 mln euro, status `bron`.
3. **Afgeleide budgettaire bedragen** zonder officiële raming: 10% huurverlaging (PVV) en de extra procentpunt overdrachtsbelasting. Bij de overdrachtsbelasting vergelijkt de afleiding 302 mln in 2026 met 490 mln in 2027. Die jaren en de grondslag kunnen meespelen; dat staat als onzekerheid in `budgettair.toelichting`. De band blijft 120 tot 190 mln.
4. **Raming uit 2016 en 2020, vastgezet op die variant.** `m-marktconforme-huren` is H1: ex-ante opbrengst 0,8 miljard euro in 2021 via een hogere verhuurdersheffing. De heffing is per 1 januari 2023 afgeschaft (WON-527). De structurele besparing van 0,3% bbp is niet omgerekend naar euro's. `m-huurtoeslag-normhuur` is H12 en in die doorrekening budgetneutraal. De parameters zijn die van 2021 in de bron, niet geïndexeerd naar 2026. Een gezamenlijke doorrekening van H1 en H12 ontbreekt. `m-huur-max-25-inkomen` boekt de toeslagbesparing zonder de al afgeschafte heffing. Het midden is het corporatieaandeel uit de update 2020 (3,6 gedeeld door 4,286) maal 6,1 miljard. `m-woontoeslag-woz` rekent 0,5 procent bbp om naar het bbp van 2025 en zet het midden tussen die lezing en de lezing die alleen het eurobedrag van 2021 doortrekt. `m-huurtoeslag-afbouw-30` boekt de lineaire afbouw van 6,1 miljard. Het structurele percentage van 0,3 procent bbp is daar niet omgerekend. Het pad naar de horizon is een aanname.
5. **Programma's in conceptversie**: SP, PvdD, BBB en JA21 zijn alleen als concept- of ontwerpprogramma in het DNPP-archief gevonden. Voor JA21 en GL-PvdA (PRO) is daarom Keuzes in Kaart gebruikt; het definitieve GL-PvdA-programma heb ik niet geopend (het DNPP-bestand met die titel bleek een lezing).
6. **Partijen buiten Keuzes in Kaart** (PVV, SP, PvdD, DENK, FvD, 50PLUS) hebben geen CPB-doorrekening; hun budgettaire bedragen zijn afgeleid of onbekend.
7. **Vermogenstoets.** De grenzen staan in Kamerstuk 29453, nr. 590 (WON-528). Het eurobedrag van de uitvoering ontbreekt. De jaarlijkse vermogensafhankelijke huurverhoging en een toets op eigenwoningbezit zijn verkend en niet vastgesteld.
8. **Bronscript-risico's**: WON-503 (rijksfinancien.nl) gebruikt HTML-entiteiten; citaten zijn gekozen zonder zulke tekens en lokaal gecontroleerd met dezelfde normalisatie als `scripts/bronnencheck.ts`. Tabelcitaten (bijvoorbeeld fiche O10, Woontoeslag invoeren) bevatten meervoudige spaties uit `pdftotext -layout`; de normalisatie vangt dat op, maar de toetser moet de tabelwaarde handmatig controleren.
9. **Buitenland**: de effectmeting voor San Francisco (WON-524) en de Berlijnse uitspraak (WON-525) zijn alleen als herkomst opgenomen; effecten horen in de blinde scoring.
10. **Niet scorebaar zonder omvang:** aftrek specifieke zorgkosten (alleen een begrotingsregel van 65 mln euro minder per jaar) en het verhogen van de grens passend toewijzen (het IBO noemt geen bedrag en raadt afschaffen af). Beide horen niet in het sjabloon.

## 7. Bronnen

Herstelronde 2 (31 oktober 2026) heeft Kansrijk woonbeleid (WON-511), de IBO-fichebundel (WON-509), de kamerbrief scheefhuren (WON-528), het besluit tot benoeming van de minister-president (WON-529) en de wet tot afschaffing van de verhuurderheffing (WON-527) geopend. Aanvulling kosten dezelfde dag: voorstel huurregister (WON-530), memorie van toelichting Wet betaalbare huur (WON-531), ATR-advies aanpassingen huurregelgeving (WON-532) en het regeldrukrapport bij het ontwerpbesluit energielabel D (WON-533). Keuzes in Kaart (WON-510) en de IBO-fichebundel zijn opnieuw geopend. Het huurregister blijft kandidaatbeleid: de begroting zegt nog dat het besluit uiterlijk in november 2026 volgt. Herstelronde 1 van de kostenaanvulling (31 oktober 2026) zette `m-huurregister` terug op null. Aanvulling v1.6 dezelfde dag heeft het ontwerpbesluit uitfasering label E, F en G (WON-534), het Duitse wetsontwerp over de Mietspiegel (WON-535) en CBS-tabel 85666NED (WON-536 en WON-537) geopend, en de memorie van de Wet betaalbare huur, de kamerbrief scheefhuren en het huurregistervoorstel opnieuw. De dertien maatregelen zonder raming hebben nu een schatting in `kosten`. `budgettair` is op die dag niet gewijzigd. De deelpost van 5,4 mln euro per jaar was toen de onderkant van de huurregisterschatting. Herstel 10 november 2026 haalt die onderkant weg: het volume is onbekend, de band is 3,75 tot 60. Herziening 9 november 2026 heeft het IBO-rapport Thuisgeven (WON-V112-HUUR-001), Kansrijk woonbeleid update 2020 (WON-V112-HUUR-002), het advies van de Raad van State bij de Wet betaalbare huur (WON-V112-HUUR-003), het Rli-advies Onderdak bieden (WON-V112-HUUR-004), de Duitse pagina Wohngeld-Plus (WON-V112-HUUR-005) en het Destatis-persbericht (WON-V112-HUUR-006) geopend. De fichebundel (WON-509) en Kansrijk 2016 (WON-511) zijn opnieuw gebruikt. Herstel 10 november 2026 heeft WON-511, WON-V112-HUUR-001, WON-V112-HUUR-002 en WON-V112-HUUR-005 opnieuw geopend. Geen nieuwe URL, dus geen bron-id WON-V112-HUUR-H01. Herstel na inventaris.toets-3.md heeft WON-511 en WON-V112-HUUR-002 opnieuw geopend en vier bronnen toegevoegd: CBS 85865NED (WON-V112-HUUR-R01 en R02), de Zweedse promemoria over bostadsbidrag (R03) en het rapport van de Finse rekenkamer (R04).

## CPB-opties en buitenlandse hervormingen

Geopend op 10 november 2026: Kansrijk woonbeleid update 2020, paragrafen 3.3 tot en met 3.6 en tabel 2 (WON-V112-HUUR-002), en Kansrijk woonbeleid 2016, hoofdstuk 4 en de pakketten in hoofdstuk 5 (WON-511). Oordeel per optie: opgenomen, variant van een bestaande maatregel, of afgewezen.

Update 2020:

- H1: opgenomen als `m-huurtoeslag-min35`. Het bronbedrag van 1,5 mld is geschaald naar de toeslag van 2025.
- H2: variant van `m-huurtoeslag-normhuur` (2016 H12). Zelfde instrument: de toeslag volgt de werkelijke huur niet. Andere normbedragen (507 en 564 euro) en een pad van tien jaar. Geen tweede maatregel.
- H3: huidig beleid. De maximale huurgrens voor de toeslag vervalt per 2026. Niet opgenomen.
- H4: niet opgenomen. Het is een bundel parameters in de bestaande toeslag (aftoppingsgrenzen, onderscheid AOW, lineaire afbouw vanaf het minimumloon), geen ander instrument. De bron noemt ex-ante min 0,4 mld in CPB-teken, dus een uitgavenstijging. Een aparte regel zou de toeslagvarianten die al in de inventaris staan overlappen.
- H5: niet opgenomen. Hoger aandeel van de WOZ-waarde in het WWS, geen doorrekening van de gemiddelde huur, ex-ante budget 0. Niet hetzelfde als het loslaten van de WOZ-cap.
- H6: opgenomen als `m-huursom-afschaffen`. Ex-ante budget 0.
- H7: opgenomen als `m-huur-max-25-inkomen`.
- H8: niet opgenomen. Plafond op de aanvangshuur in de geliberaliseerde sector als percentage van de WOZ-waarde. De bron kan het niet modelleren en zet het budget op 0. Dicht bij 2016 H2, waarvan de bron zegt dat de effecten op H1 lijken.
- H9: niet opgenomen. Het hele WWS en de huursom vervallen. Huren zonder plafond mogen 3 procent boven inflatie stijgen. De toeslag blijft. Ex-ante budget 0. Nettohuren plus 0,5 procent in 2025 en structureel min 0,2 procent. Dit is geen variant van `m-wbh-afschaffen`: die laat het sociale WWS staan. Het is wel dezelfde familie als `m-marktconforme-huren` (geleidelijke vrijgave). Een derde vrijgavemaatregel met budget 0 en een huureffect van een andere orde dan H1 voegt geen eigen instrument toe. H9 laat ook het sociale WWS vervallen. `m-wbh-afschaffen` doet dat niet.
- H10: niet opgenomen. Liberalisatiegrens naar 850 euro. De toeslaggrens vervalt al per 2026. De verhuurderheffing, die in de bron meeloopt, is afgeschaft. Budget in de bron 0.
- H11: huidig beleid. De verhuurderheffing is per 1 januari 2023 afgeschaft (WON-527). De bron prijst de afschaffing op 2,0 mld euro. Dat bedrag is niet opnieuw geboekt.

Kansrijk woonbeleid 2016:

- H1: opgenomen als `m-marktconforme-huren`.
- H2: variant van H1. De bron rapporteert de effecten niet apart, omdat ze op H1 lijken. Niet opgenomen.
- H3: niet opgenomen. Zelfde oordeel als 2020 H5: geen berekening.
- H4: opgenomen als `m-iah-verplicht`.
- H5: niet opgenomen. Scheefwoonbijtelling in de inkomstenbelasting voor hogere inkomens in de gereguleerde sector, 0,4 mld in 2021. Het huidige beleid heeft al een inkomensafhankelijke huurverhoging, en `m-iah-verplicht` maakt die verplicht. Een tweede heffing op dezelfde impliciete subsidie zou dubbel tellen.
- H6: dezelfde optie als 2020 H7, een maatregel. De kalibratie verschilt: in 2016 blijven de netto huren gelijk, private huurders houden de toeslag, en de doorgerekende variant compenseert de corporatie niet. De besparing is 3,9 miljard in 2021.
- H7: niet opgenomen. Liberaliseerbare corporatiewoningen afsplitsen. Budget in 2021 is 0. Het hoofdeffect is de samenstelling van de voorraad. Het huurpad op dat deel (3 procent reëel, vijftien jaar) is een snellere snede van H1, geen tweede maatregel.
- H8: niet opgenomen. Lagere inkomensgrens, geen berekening. De inventaris heeft de tegenovergestelde variant (`m-inkomensgrens-sociale-huur-hoger`).
- H9: niet opgenomen. Liberalisatiegrens tien jaar bevriezen. De toeslaggrens vervalt per 2026. Het resterende effect is voorraadsamenstelling. Budget in 2021 is 0.
- H10a en H10b: variant van `m-marktconforme-huren`. Hogere verhuurderheffing, met of zonder extra huurverhoging. Geen tweede heffing.
- H11: niet opgenomen. Subsidie van 10 procent van de bruto huuropbrengst voor private verhuurders, min 0,7 mld in 2021. De bron zegt dat de maatregel per saldo niet tot noemenswaardige effecten op de betaalrisico's, de huursom of de huurtoeslag leidt. De objectsubsidie middenhuur is een ander instrument.
- H12: opgenomen als `m-huurtoeslag-normhuur`. Enige huurmaatregel van pakket C.
- H13: huidig beleid. Zelfde oordeel als 2020 H3.
- H14: opgenomen als `m-huurtoeslag-afbouw-30`.
- H15: opgenomen als `m-woontoeslag-woz`.

Buitenland, eerste zoektocht op 10 november 2026 via SearXNG (zoekterm: rent reform housing allowance Europe OECD income related rent). De treffers waren titels van OESO-pagina's over housing allowances, Eurostat Housing in Europe, een ECB-kader en een artikel over Finland. Die pagina's zijn toen niet geopend en hun inhoud is hier geen feit.

Tweede zoektocht op 10 november 2026 via SearXNG (zoekterm: Sweden Finland income-related rent housing allowance reform). Twee treffers zijn geopend.

- WON-V112-HUUR-R03, Regeringskansliet, promemoria S2025/01526, gepubliceerd 3 september 2025. Citaat: "För att bostadsbidraget i högre grad ska vara kopplat till de faktiska bostadskostnaderna föreslår Regeringskansliet att de övre bostadskostnadsgränserna för barnfamiljer höjs med 1 500 kronor per månad för familjer med ett barn och med 2 000 kronor för familjer med två eller flera barn." Dat is een hoger plafond in het bestaande Zweedse bostadsbidrag. Hetzelfde instrument als de huurtoeslag, een andere parameter. Geen tweede maatregel en geen Nederlands bedrag.
- WON-V112-HUUR-R04, Nationale rekenkamer van Finland, rapport 11 april 2023. Citaat: "A comprehensive housing allowance reform was carried out in 2015 to simplify the grant criteria, increase the maximum rents, and reduce the deductible." En: "In 2021, the general housing allowance expenditure amounted to approximately EUR 1.6 billion." Dat is een parameterhervorming van de Finse algemene huurtoeslag (hogere maximale huren, lagere eigen bijdrage, inkomensvrijstelling). Geen plafond van 25 procent van het inkomen op de huur. Het bedrag van 1,6 miljard is Fins en is niet als Nederlands bedrag geboekt. Geen tweede maatregel.

De pagina van het Finse ministerie (stm.fi, housing allowance) gaf bij openen HTTP 403 en is niet geciteerd. Geen tweede buitenlandse maatregel. Wohngeld-Plus blijft de enige buitenlandse toevoeging. Dat is een instrumentkeuze. Destatis laat meer huishoudens en hogere uitgaven zien (plus 80 procent huishoudens, uitgaven van 1,8 naar 4,3 miljard, plus 106 euro). Dat is geen bewezen daling van de woonquote.

De A-fiches van het IBO (passend toewijzen, tijdelijke contracten, opkoopbescherming, huisvestingsvergunning) zijn geen samenhangend pakket. A1 en A2 staan al als `m-passend-toewijzen-grens-verhogen` en `m-tijdelijke-contracten`.

Het rapport CPB Onbenut recht 2025 is niet geopend. Het doorsnee bedrag van 77 euro staat in het IBO, noot 106, als citaat van dat rapport.

## Herstel na inventaris.toets-2.md

Blokkerend punt. De ontbrekende maatregel is toegevoegd als `m-huur-max-25-inkomen`, met kosten, budgettair en herkomst. Geen `vervangt`: de huurtoeslag is geen scorebare huidige maatregel. Het CPB-cijfer van plus 1,6 mld is niet geboekt. Dat nettocijfer trekt de afschaffing van de verhuurderheffing af, en die heffing is al weg. Geboekt is de toeslagbesparing zonder die compensatie. Eerst stond het midden op 5.900 mln (3,9 maal 6,1 gedeeld door 4). Na inventaris.toets-3.md is het midden 5.100 mln. Zie de sectie hieronder. De maatregel zit niet in een expertpakket: de update 2020 noemt losse fiches, geen scenario. Niet optellen bij `m-huurtoeslag-afschaffen` (die dekt ook private huurders) en niet bij `m-marktconforme-huren` (die voert een hogere heffing opnieuw in).

Herstelpunt 1. `m-huurtoeslag-min35` staat op min 2.100, band min 2.400 tot min 1.500. De uitvoering van 0,16 mln valt binnen de afronding.

Herstelpunt 2. H15 is een ander instrument dan `m-woontoeslag`. Toegevoegd als `m-woontoeslag-woz` en in `p-expert-2` gezet naast `m-marktconforme-huren`. `m-woontoeslag` is niet aan dat pakket toegevoegd: de bron van 2016 noemt die IBO-variant niet.

Herstelpunt 3. Twaalf schattingen zonder bekend volume staan op een kwart tot vier keer. Het midden is gelijk gebleven. `m-huurverlaging-slecht-label` is niet verbreed: het volume is bekend en de band was al wijder dan helft tot dubbel.

Herstelpunt 4. `m-verwarmingscomponent-toeslag` gebruikt 1,20 euro per m2 als het gemiddelde effect, niet de helft daarvan. Volume: 1,6 miljoen huishoudens. Midden 1.380, band 690 tot 2.760, omdat het aantal huishoudens bekend is en de m2 een aanname. 690 is de oude, gehalveerde lezing.

Herstelpunt 5. De lijst hierboven dekt elke optie uit 2020 en 2016 en de buitenlandse zoekactie.

Herstelpunt 6. Afbouw bij `m-nieuwbouwopslag-verlengen` is verwijderd. De verlenging raakt de looptijd van de opslag niet. Afbouw bij de borging blijft, met de reden dat de borging in 2028 start en daarna langlopende leningen draagt.

Herstelpunt 7. `m-niet-gebruik-huurtoeslag` gebruikt 196.000 huurders en 77 euro doorsnee per maand. Een vijfde van volledige uitbanning plus de uitvoering is 38 mln. Band een kwart tot vier keer, omdat het bereikte deel niet in de bron staat. De oude afleiding via 10 procent van 6,1 miljard is niet meer het midden.

Herstelpunt 8. `p-expert-5` is verwijderd: losse fiches, geen scenario. `p-expert-4` is verwijderd: pakket C heeft binnen dit subthema alleen H12. `p-expert-2` bevat H1 en H15. `p-expert-3` bevat H1 en H14, niet de directe afschaffing. `p-expert-1` is ongewijzigd.

Herstelpunt 9. Tien thematische pakketten (methodiek 6.1) plus drie expertpakketten (methodiek 5.1). Het totaal van dertien ligt boven tien doordat de expertpakketten erbij komen.

Verbeterpunten, zonder nieuw groot onderzoek. De kwadranten na de drie toevoegingen: markt 11, 0 en 9; midden 1, 0 en 4; overheid 7, 4 en 13. Geen `doelBuitenSubthema`, met de reden bij de verwarmingscomponent en bij H15. Het tweede niet-gebruikcijfer is het IBO-citaat van het CPB, niet het CPB-rapport zelf. Het aanvullend pakket van het IBO is geen samenhangende set. Wohngeld-Plus is een instrumentkeuze, geen bewezen succes. De vindplaats van de 6,1 miljard is p. 32, kop Huur.

## Herstel na inventaris.toets-3.md

De hertoets keurde de inventaris goed. De vijf herstelpunten en de verbeterpunten die in deze ronde pasten, staan hier. Geen maatregel of pakket is toegevoegd of verwijderd. `status` en `methodiekVersie` zijn niet gewijzigd. De uitvoeringskosten van 0,4 mln bij `m-woontoeslag-woz` zijn niet gewijzigd.

1. **Band `m-woontoeslag-woz`.** Het midden stond op 200 (100 tot 400). Dat sloot de structurele bronwaarde uit. Twee leesvormen zijn vastgelegd. Leesvorm A: 0,1 miljard in 2021 is het vierde jaar van het pad dat in 2018 start, eindbedrag 0,75 miljard, horizon 160 mln. Leesvorm B: 0,5 procent van het bbp van 2025 (CBS 1.170.579 miljoen euro, 5.853 miljoen) maal 13/60 is 1.270 mln. Het midden is 715, het gemiddelde van 160 en 1.270. Hoog is 1.430, het dubbele van het midden, boven 1.270 en boven 1.200. Laag is 160. De redenering dat 2021 het derde jaar is en het pad op 1,0 miljard eindigt, is niet meer de boeking.

2. **Schaling `m-huur-max-25-inkomen`.** Het midden is min 5.100 in plaats van min 5.900. Dat is het aandeel 3,6 gedeeld door 4,286 (1,6 plus 2,0 toeslagbesparing, op een toeslag waarvan H1 zegt dat 35 procent 1,5 mld is), maal 6,1 miljard. De lezing 3,9 maal 6,1 gedeeld door 4 (5.900) staat in de toelichting. De band blijft min 6.100 tot min 3.900. Beide lezingen zitten erin. De uitvoeringskosten van 1,6 mln zijn niet gewijzigd.

3. **Vindplaats.** Bij `m-woontoeslag-woz` (herkomst, kosten en budgettair) en bij `m-huurtoeslag-afbouw-30` (budgettair) staat paragraaf 4.7 in plaats van 4.6. H14 en H15 staan in WON-511 in paragraaf 4.7 "Aanpassingen huurtoeslag". De vindplaats "paragraaf 5.4, pakket B, H14" bij de herkomst en de kosten blijft: dezelfde zin staat ook in hoofdstuk 5.

4. **Pad en omschrijving `m-huurtoeslag-afbouw-30`.** Het midden blijft min 1.300. De boeking is de toeslag van 6,1 miljard, lineair over dertig jaar: 0,813 miljard in 2030 en 1,83 miljard in 2035. De zin over 2021 als derde jaar is uit de omschrijving gehaald. De lezing die 2021 als vierde jaar neemt (eindbedrag 4,5 miljard, horizon ongeveer min 1.000) staat in de toelichting en zit in de band min 2.600 tot min 650. Het percentage van 0,3 procent bbp is niet omgerekend.

5. **Conflicten `m-huur-max-25-inkomen`.** Sectie 3 noemt nu ook `m-woontoeslag`, `m-woontoeslag-woz`, `m-huurtoeslag-afbouw-30`, `m-huursubsidie-t2` en `m-huurtoeslag-via-corporaties`, naast `m-huurtoeslag-afschaffen` en `m-marktconforme-huren`. Er is geen veld `conflicteertMet` in deze inventaris. De dossierbouwer kan het uit deze alinea overnemen (les 27).

Verbeterpunten:

- Buitenland: tweede zoektocht, twee treffers geopend (R03 en R04). Beide zijn een bestaande huurtoeslag met andere parameters. Geen tweede maatregel. Zie de sectie CPB-opties en buitenlandse hervormingen.
- Acht maatregelen met `budgettair` zonder bedrag, en de ontbrekende laag en hoog bij `m-huurverhoging-systematiek-gelijk`: niet gewijzigd. De toets zegt dat dit buiten deze hertoets valt en in een volgende ronde hoort. De opdracht vraagt geen wijziging van bestaande maatregelen buiten het rapport.
- H9: één zin toegevoegd. H9 laat ook het sociale WWS vervallen. `m-wbh-afschaffen` doet dat niet.
- `m-verwarmingscomponent-toeslag`: niet gewijzigd. De 60 m2 en de toepassing van 1,20 euro op alle Nederlandse ontvangers heten al aanname. Een WoON-oppervlakte zou het midden van een bestaande maatregel kunnen verschuiven. Dat valt buiten de vijf herstelpunten.
- `m-niet-gebruik-huurtoeslag`: niet gewijzigd. De 77 euro blijft een doorsnee (mediaan) die als bedrag per maand is gelezen, en die aanname heet zo. De band van een kwart tot vier keer dekt een hoger gemiddelde.


## Aanvulling hoofdagent (2026-11-10)

De conflicten van `m-huur-max-25-inkomen` uit sectie 3 staan nu ook als veld `conflicteertMet` in `inventaris.json`. Sinds methodiek v1.13 (H11.52f) leest het rekenmodel dat veld als vast conflict, zodat deze maatregel nooit samen met een andere vervanging of afschaffing van de huurtoeslag in een pakket komt. De uitbreiding van dat veld naar de families hieronder staat in de volgende sectie. De zin bij het herstel van toets-3 dat het veld ontbrak, gold tot deze aanvulling.

## Herstel na dossier.toets-4.md

Methodiekversie is 1.14. Het veld `status` blijft `goedgekeurd`. Geen nieuwe URL, dus geen bron `WON-V114-HUUR-001`. De horizonbedragen gebruiken citaten die al in de inventaris stonden. Effecten, overlapfactoren, neveneffecten en checks in de scoringsbestanden zijn niet gewijzigd.

### Blokkerend 1. Uitsluitende maatregelen

Vastgelegd in `conflicteertMet` en `vervangt`. Een paar staat op één kant. Het rekenmodel leest dat als wederzijds. Twee pakketten zijn aangepast zodat zij geen vast conflict meer bevatten: `m-huurverlaging-slecht-label` uit `p-huurders-bevriezing`, en `m-aftoppingsgrenzen-inflatie` uit `p-gericht-inkomen-corporatie`.

**Toeslagvormen die de toeslag vervangen**, onderling uitgesloten: `m-huurtoeslag-normhuur`, `m-woontoeslag`, `m-huursubsidie-t2`, `m-huurtoeslag-afschaffen`, `m-huur-max-25-inkomen`, `m-woontoeslag-woz`, `m-huurtoeslag-via-corporaties`. `m-huur-max-25-inkomen` sluit daarnaast `m-marktconforme-huren` uit, zoals al vastlag.

**Aanpassingen van de huidige huurtoeslag** sluiten elk vervangend stelsel uit, ook als dat stelsel de aanpassing al bevat. `m-woontoeslag` bevat de ruimere afbouw en de dekking via het eigenwoningforfait van `m-huurtoeslag-uitbreiden-ewf`. Dat is een conflict, geen optelsom. De aanpassingen onderling sluiten elkaar niet uit. Zij zijn: `m-huurtoeslag-onzelfstandig`, `m-huurtoeslag-uitbreiden-ewf`, `m-huurtoeslag-eigen-bijdrage-omlaag`, `m-verwarmingscomponent-toeslag`, `m-aftoppingsgrenzen-inflatie`, `m-niet-gebruik-huurtoeslag`, `m-huurtoeslag-grenzen-verlagen`, `m-huurtoeslag-grenzen-bevriezen`, `m-huurtoeslag-basishuur-verhogen`, `m-huurtoeslag-min35`, `m-huurtoeslag-afbouw-30`, `m-huurtoeslag-zorgkostenaftrek`.

**Jaarlijkse huurverhoging**, onderling uitgesloten waar zij hetzelfde jaarpercentage bepalen: `m-huurbevriezing`, `m-huurverhoging-loon-inflatie`, `m-sociale-huur-inflatievolgend`, `m-huurverhoging-systematiek-gelijk`, `m-marktconforme-huren`, `m-huurverlaging-slecht-label`. `m-sociale-huur-min10` is een eenmalig niveau en geen tweede jaarformule. Geen conflict met de bevriezing. `m-huursom-afschaffen` laat het plafond per woning staan en is het omgekeerde van `m-maximale-huursomstijging`. Alleen dat paar is een conflict. `m-huurharmonisatie` trekt lopende contracten op en kan niet samen met een maximum van 0% (`m-huurbevriezing`, `m-huurverlaging-slecht-label`).

**Wet betaalbare huur.** `m-wbh-afschaffen` heeft `vervangt`: `m-wbh-optimalisatie`. Intrekken vervangt het optimaliseren van dezelfde wet. Daarnaast conflict met `m-woz-cap-loslaten`, `m-nieuwbouwopslag-verlengen`, `m-wws-uitbreiden-250` en `m-wws-alle-woningen`, omdat die een blijvend WWS veronderstellen.

**Eigen tekst `m-woz-cap-loslaten`.** "Verwant aan de WOZ-prijsopslag van het kabinet." Geen `vervangt` naar `m-wbh-optimalisatie`: de optimalisatie houdt de cap en voegt een opslag, buitenruimte en monumenten toe. Loslaten is een andere parameter, niet de vervanging van die drie. Wel conflict met `m-wbh-afschaffen`: de cap hoort bij een blijvend WWS (toelichting `p-markt-deregulering`).

**Eigen tekst `m-tijdelijk-buiten-wws-heffingskorting`.** Tijdelijke contracten worden toegestaan en vallen buiten het WWS, met een heffingskorting. Dat is een bredere vorm dan het studentencontract. `vervangt`: `m-tijdelijk-contract-studenten`. Conflict met `m-tijdelijke-contracten`: twee verschillende heropeningen van het tijdelijke contract (vijf jaar binnen de regulering, of buiten het WWS met korting). Geen conflict met `m-wbh-afschaffen`: zij staan samen in `p-toeslag-afbouwen` en regelen een ander instrument.

**WWS-bereik.** `m-wws-alle-woningen` maakt `m-wws-uitbreiden-250` overbodig (H11.45) en sluit `m-referentiehuur` uit: beide zetten een maximumhuur op dezelfde woningen.

### Blokkerend 2. Optelling op overbelasting-lage-inkomens

Niet gerepareerd in de scoringsbestanden. De vaste conflicten hierboven zorgen dat per toeslagstelsel en per jaarformule maar één vorm in een pakket komt, en dat een aanpassing niet optelt bij een vervangend stelsel. Wat daarna nog samen mag, heeft in de runs vaak geen overlapfactor. Dat staat onder "Nodig voor blinde herscoring".

### Blokkerend 3. Horizon 2030 en 2035

- `m-tijdelijk-buiten-wws-heffingskorting`: budgettair 600, band 0 tot 1.200. Bron: 1.200 in 2030 (1,0 plus 0,2 mld) en 0 in 2035. Maatschappelijke kosten blijven 0 (overdracht).
- `m-objectsubsidie-middenhuur`: kosten en budgettair 50, band 0 tot 100. Bron: 100 per jaar in 2029-2033, dus 100 in 2030 en 0 in 2035. `kostenStatus` blijft `bron`.

### Herstelpunten

1. **Budgettair saldo van het voorstel.** Niet additief gemaakt. Toeslag- en belastingbedragen zijn overdrachten en staan in `budgettair`, niet in de maatschappelijke kosten. `kostenAfhankelijkVan` (H11.60) corrigeert alleen het kostensubdoel. Een besparing die alleen in `budgettair` staat, is daar niet in gezet: dat zou een toeslagbesparing ten onrechte als maatschappelijke kost terugboeken. Het begrotingsoverzicht dat overlap meeneemt, en de publicatie naast de 12 euro per huishouden, horen bij de hoofdagent. Zie ook de signaaltabel.
2. **`m-passend-toewijzen-grens-verhogen`: niet opnemen.** Het IBO noemt geen euro of percentage voor de hogere grens. Zonder omvang is er geen scorebaar instrument. De maatregel blijft buiten de pakketten. De hoofdagent haalt S05 uit `sjabloon.json` en `sjabloon-sleutel.json`. Zolang de sleutel de rij nog bevat, staat `budgettair` op 30 (7,5 tot 120), een aanname in de orde van de indexatie van de aftoppingsgrenzen, zodat de voorcheck geen leeg veld ziet. Dat bedrag telt niet meer zodra de rij uit de sleutel is.
3. **Budgettair ingevuld** bij de acht maatregelen die de voorcheck leeg vond. Allemaal geschat, uurprijs niet gebruikt, fte-jaar 80.000 euro waar een fte-schatting al stond. Volume onbekend: band een kwart tot vier keer, behalve waar hieronder anders staat.
   - `m-vermogenstoets-sociale-huur`: 12 (3 tot 48). Dezelfde uitvoeringschatting als de maatschappelijke kosten. De hogere huur is een overdracht.
   - `m-huurregister`: 8 (2 tot 32). Alleen de publieke uitvoering. De 15 maatschappelijk bevat ook de administratie bij verhuurders. De voorwaardelijke 5,4 valt in de band.
   - `m-huurtoeslag-via-corporaties`: 4 (1 tot 16). Rijksuitvoering. De 12 bij corporaties blijft alleen maatschappelijk. De toeslag zelf verandert niet van omvang.
   - `m-wws-alle-woningen`: 0 (-50 tot 50). Geen CPB-raming. De 5 mln regeldruk blijft maatschappelijk.
   - `m-referentiehuur`: 2 (0,5 tot 8). Boven de Duitse meerlast van circa 0,98 mln, onder de maatschappelijke 5. Het huurregister telt niet mee.
   - `m-handhaving-huurprijzen`: 15 (3,75 tot 60). Publieke uitvoering, gelijk aan de maatschappelijke schatting. De wettelijke 6,5 en 4,1 zijn niet opnieuw geboekt.
   - `m-huurverlaging-slecht-label`: -40 (-160 tot -10). Aanname: een tiende van de structurele toeslagbesparing van 412 mln bij twee jaar bevriezing, omdat het om circa 220.000 private woningen gaat en alleen tot de isolatie. Geen bron voor dat aandeel.
   - `m-passend-toewijzen-grens-verhogen`: zie punt 2.
4. **Versie.** `methodiekVersie` is 1.14. `dossier.json` in de repo is niet door deze run herschreven. De hoofdagent draait `scripts/dossier.py` opnieuw.
5. **Aanname achter de 120 van `m-huurverlaging-slecht-label`.** Alle circa 220.000 private huurwoningen met label E, F of G gaan isoleren. De investering van 3.987 mln euro hoort bij een ander besluit (uitfasering naar label D). Deze maatregel legt alleen een huurverhoging van 0% op tot de isolatie is uitgevoerd. De 120 rekent die investering toch volledig toe, uitgesmeerd over 20 jaar (199) min 83 mln energiebesparing. De energiebesparing hangt niet af van een andere maatregel in deze inventaris. De kostenbijdrage van deze ene post hoort in de publicatie apart, naast het kostensubdoel. Het bedrag 120 en de band 40 tot 300 zijn niet gewijzigd.

## Beslissingen per signaal van de voorcheck

Gegroepeerd. "Vast conflict" en "vervangt" staan in `inventaris.json`. "Laten staan" betekent: geen veld toegevoegd.

| Groep | Signaal | Besluit |
|---|---|---|
| Versie | methodiekVersie 1.12 | Gezet op 1.14. |
| Scoring | instructieHash leeg in run S | Laten staan. De spiegelrun heeft een lege hash. Scoringsbestanden vallen buiten deze opdracht. |
| Toeslag, minderheid van de runs | normhuur met t2, woontoeslag, eigen bijdrage, uitbreiden-ewf, verwarmingscomponent, basishuur, grenzen bevriezen, grenzen verlagen, min35; afbouw-30 met woontoeslag; afschaffen met woontoeslag en met zorgkostenaftrek | Vast conflict. Vervanger tegen vervanger, of aanpassing tegen vervanger. |
| Toeslag, hoge overlap | 0,7 tussen max-25 en min35; 0,7 tussen afbouw-30 en woontoeslag-woz | Vast conflict. Zelfde regel. |
| Toeslag, minderheid | afbouw-30 en min35, alleen run 1 | Laten staan. Verschillende parameters van de bestaande toeslag (lineaire afbouw tegen een lager vergoedingspercentage). Geen van beide maakt de ander overbodig. Overlapfactor hoort in een herscoring. |
| Huurprijs, minderheid of overlap | bevriezing en harmonisatie; loon-inflatie en systematiek-gelijk (overlap 0,7) | Vast conflict. Harmonisatie kan niet bij een maximum van 0%. De twee formules bepalen dezelfde jaarlijkse verhoging. |
| Huurprijs, minderheid | marktconforme huren en min10; marktconforme huren en wws-alle | Laten staan. Min10 is een eenmalig niveau, geen jaarformule. WWS-alle zet een puntenmaximum, geen jaarlijks pad. Samenloop van het huureffect hoort in een herscoring. |
| WWS, spiegelrun | overlap 0,7 en 0,75 tussen wws-alle en wws-250; conflict referentiehuur en wws-alle | Vast conflict. Alle woningen maken de stap naar 250 punten overbodig. Referentiehuur en een dwingend WWS zetten allebei de maximumhuur. |
| Tekst | woontoeslag noemt woontoeslag-woz | Vast conflict. Twee vervangende stelsels. |
| Besparing in de kostentekst | zorgkostenaftrek, min10, bevriezing, loon-inflatie, basishuur, afbouw-30 | Laten staan. De maatschappelijke kosten zijn 0 of een uitvoeringspost. De toeslagbesparing staat in `budgettair` en is een overdracht. H11.60 zou het kostensubdoel vervormen. |
| Besparing, niet geboekt | wbh-afschaffen, huurtoeslag afschaffen, t2, via corporaties, max-25 | Laten staan. De tekst zegt dat een mogelijke besparing niet in euro's is geraamd en niet is afgetrokken. Er is geen bedrag dat van een andere maatregel afhangt. |
| Besparing, slecht label | energiebesparing van 83 en het woord subsidie | Laten staan. De 83 is een energiebesparing bij huishoudens, geen besparing op een regeling die het voorstel kan schrappen. Subsidies zijn niet afgetrokken. |
| Hoger recht | borging middenhuur noemt het Europese DAEB-vrijstellingsbesluit | Laten staan, geen `verplichtDoor`. De geopende tekst zegt dat de Woningwet wordt aangepast zodat borging mogelijk wordt. Dat is een Nederlandse keuze na een verruiming, geen plicht om de borging te houden. Het Europese besluit zelf is in deze ronde niet geopend. Onbekend of dat besluit een plicht bevat. |

## Familie van instrumenten

Drie families, zodat een toetser de uitsluiting in één keer kan afvinken.

1. **Toeslag.** Eén vervangend stelsel, of de huidige toeslag met een of meer aanpassingen. Niet allebei. Aanpassingen mogen samen (`p-toeslag-uitbreiden`, `p-expert-1`).
2. **Jaarlijkse huurverhoging.** Eén formule uit de lijst van zes. Een eenmalige niveaustap (`m-sociale-huur-min10`) en het schrappen van de huursombenadering mogen daarnaast, behalve het paar huursom afschaffen tegen maximale huursomstijging.
3. **WBH en WWS.** Afschaffen vervangt de optimalisatie en sluit cap, nieuwbouwopslag en uitbreiding van het WWS uit. Eén bereik: tot 250 punten of alle woningen, niet allebei.

## Nodig voor blinde herscoring

Niet gewijzigd in `scoring-1.json`, `scoring-2.json`, `scoring-3.json` of `scoring-spiegel.json`.

- Overlapfactoren tussen aanpassingen van de huidige huurtoeslag die samen mogen: kamers, ruimere afbouw, lagere eigen bijdrage, verwarmingscomponent, aftoppingsgrenzen, niet-gebruik, grenzen, basishuur, min35 en afbouw in dertig jaar. In de runs ontbreekt die factor voor de meeste paren. Zonder factor telt hetzelfde toeslageffect op.
- Overlap tussen `m-sociale-huur-min10` en een jaarformule (bevriezing of een ander pad). Geen vast conflict, wel hetzelfde huurniveau.
- Overlap tussen `m-huursom-afschaffen` en een plafond per woning. Het plafond per woning blijft volgens de eigen tekst.
- Overlap tussen `m-marktconforme-huren` en `m-wws-alle-woningen`, en tussen marktconforme huren en de eenmalige verlaging van 10%.
- Formule 0 bij huidig beleid (objectsubsidie, nieuwbouwopslag) opnieuw blind scoren met de opdracht het verwachte effect te kiezen. Verbeterpunt 1 van de dossiertoets. Geen correctie door deze run (H11.57).
- `m-verwarmingscomponent-toeslag`: het effect van ongeveer -5,1 procentpunt en het budget van 1.380 mln blijven. De 60 m2 is een aanname. Een Nederlandse oppervlakte (WoON) is niet geopend. Een ander midden vraagt een nieuwe raming en, voor het effect, een nieuwe blinde scoring.
- `m-wbh-afschaffen` is gescoord ten opzichte van de situatie zonder deze maatregel. `vervangt` zet `m-wbh-optimalisatie` in de berekening terug, zodat alleen het verschil van de variant overblijft als de score de stap vanaf de basislijn is. Geen nieuwe scoring gevraagd voor dit veld. Wel controleren bij de herberekening of de optimalisatie niet dubbel uit de basislijn verdwijnt.
- `m-passend-toewijzen-grens-verhogen`: de effecten in de runs blijven staan tot de hoofdagent S05 uit de sleutel haalt. Daarna valt de rij uit het dossier. Geen nieuwe scoring van deze maatregel: zij hoort niet in het sjabloon.
- Geen nieuwe maatregel toegevoegd.

## Beslissingen hoofdagent na dossier.toets-5 (2026-11-10)

- `kostenAfhankelijkVan` voor de huurtoeslagbesparing bij m-sociale-huur-min10, m-huurbevriezing en m-huurverhoging-loon-inflatie: niet nodig. Die besparing staat in `budgettair`, niet in de maatschappelijke kosten (die zijn 0). H11.60 gaat over kosten; het budgettaire saldo wordt in de publicatie apart en niet-additief getoond.
- Waarschuwing "overbelasting-lage-inkomens onbegrensd op 128" (H11.61): verschillende groepen en kanalen, geen dubbeltelling (toets-5 punt a). De publicatie toont het subdoel onbegrensd en de duiding met en zonder het deel boven 100.
- Voorchecksignaal m-borging-middenhuur-corporaties zonder `verplichtDoor`: vals alarm, het DAEB-vrijstellingsbesluit verplicht niets.
