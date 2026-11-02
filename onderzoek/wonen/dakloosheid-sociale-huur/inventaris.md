# Inventaris Wonen: dakloosheid en toegang tot sociale huur

Status in `inventaris.json`: concept. Peildatum: 31 oktober 2026. Onderzoeker: pc-onderzoeker (modus inventaris, 2 november 2026). Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's WON-1601 tot en met WON-1622, nog samen te voegen met `../bronnen.json`).

Afbakening: dakloosheid, maatschappelijke opvang, beschermd wonen, vroegsignalering, huisuitzetting, urgentie en de wachtlijst of voorrang bij sociale huur, inclusief de huisvestingstaakstelling voor vergunninghouders. Huurprijs, huurtoeslag, WWS, inkomensgrens en vermogenstoets staan in `../betaalbaarheid-huur/`. Bouwvolume, de 30-procentmix, flextransformatie en de uitvoering van de Wet versterking regie volkshuisvesting staan in `../woningbouw-aanbod/`. Verkoopregels van corporaties ook. Dit bestand herhaalt die instrumenten niet en noemt de overlap wel.

Kosten volgens methodiek 4.4. Elk van de 32 maatregelen heeft twee velden, in miljoen euro per jaar (positief = kost geld):

- `budgettair`: effect op de publieke begroting, inclusief uitvoering door gemeenten. Overdrachten (toeslagen, een woning die van de ene zoeker naar de andere gaat, huurderving) tellen hier niet als opbrengst.
- `kosten`: maatschappelijke kosten. Uitgaven aan opvang, begeleiding en uitvoering, min alleen besparingen die een bron noemt. Een herverdeling van de bestaande voorraad is geen kostenpost. Een 0 staat alleen waar geen publieke uitgave is gevonden (de 40-procentregel, alleen de toets in `kosten`).

`kosten.kostenStatus`: `bron` (4), `geschat` (18), `onbekend` (10). Een schatting is pas gezet nadat begroting 2027, de kamerbrief van 17 december 2025 en het programma geen euro gaven. De band is ruim: laag hoogstens de helft, hoog minstens het dubbele. Waar de hoofdsom een onbekend aantal woningen of plaatsen is, is het totaal `onbekend` en niet een kleine administratiepost. Het veld `toelichting` is een toevoeging op het formaat in `onderzoek/README.md`.

## 1. Huidig beleid op de peildatum

**Begroting gemeentefonds 2027 (WON-1601).** Tabel 11, bedragen x 1.000 euro, elk jaar 2026 tot en met 2031:

- Maatschappelijke opvang: 385.057, dus 385 miljoen euro per jaar (`m-dumo-opvang`).
- Nationaal Actieplan dakloosheid: 55.000, dus 55 miljoen euro per jaar (`m-nad-55`).

Tabel 10, integratie-uitkering beschermd wonen: 1.915.147 in 2026 en 2.010.058 vanaf 2027, dus 2.010 miljoen euro in 2027 (`m-bw-integratie`). Deze post is breder dan de CBS-daklozentelling.

De gemeentefondsregel Wet versterking regie volkshuisvesting (65,922 miljoen in 2026, daarna 59,172 miljoen) is niet opnieuw geboekt. Woningbouw-aanbod boekt de uitvoering al als `m-wet-regie` (56,2 plus 17,8, samen 74 miljoen). Het verschil tussen 59,172 en 56,2 is een afrondings- of bronverschil, geen tweede uitgave.

**Kamerbrief 17 december 2025 (WON-1602, Kamerstuk 29325, nr. 193).** Het kabinet houdt de lijn van het Nationaal Actieplan: omslag van opvang naar passende huisvesting met begeleiding, en preventie. Een algeheel verbod op huisuitzettingen acht het kabinet niet wenselijk. Gemeenten moeten met vaste-lastenpartners vroeg signaleren (`m-vroegsignalering`). De middelen voor opvang van niet-rechthebbende dakloze EU-burgers zijn uitgebreid van 7 naar 13 miljoen euro voor 2026 tot en met 2028 (`m-eu-opvang-13`). Dat is een reeks, geen onzekerheidsband. Vanaf 2029 noemt de brief geen bedrag.

**Wet en taakstelling.** De Wet versterking regie is grotendeels op 1 juli 2026 in werking getreden (WON-1603). Elke gemeenteraad moet een urgentieregeling vaststellen. Dat tijdstip wordt naar verwachting 1 januari 2028. Het amendement voegt gezinnen met minderjarige kinderen zonder vaste verblijfplaats toe (WON-1605, `m-urgentie-wet`). De extra toets van die categorie is geschat; de 74 miljoen van `m-wet-regie` niet nog eens.

De huisvestingstaakstelling op grond van artikel 29 Huisvestingswet 2014 is voor 1 januari 2027 tot en met 30 juni 2027 12.250 personen. De taakstelling 2026-II blijft 16.300 (WON-1604, `m-taakstelling`).

**Coalitieakkoord 30 januari 2026 (WON-1606).** Voorrang voor statushouders bij sociale huur knelt. Zolang er geen alternatief is, bepalen gemeenten de voorrang. De route is minder instroom, meer nieuwbouw en flexibele locaties voor statushouders, Oekraïners en Nederlanders met een tijdelijke woonvraag. Zodra dat alternatief er is, is voorrang niet langer wettelijk mogelijk (`m-voorrang-tot-flex`). Een aantal flexwoningen staat niet in het akkoord. De kosten van die voorraad zijn onbekend. Nieuwbouwvolumes blijven bij woningbouw-aanbod.

## 2. Kandidaatmaatregelen

32 maatregelen, waarvan 8 huidig beleid. Herkomst: kabinet, vijftien verkiezingsprogramma's van partijen met zetels (DNPP), en Finland (Housing First, Varke). D66 steunt het bestaande actieplan en heeft geen apart instrument. Planbureaus, IBO, Rli, Raad van State, EIB en Keuzes in Kaart: zie paragraaf 6.

| ID | Maatregel | Herkomst | Huidig | Kwadrant | Budgettair mln/jaar | Kosten mln/jaar |
|---|---|---|---|---|---|---|
| `m-dumo-opvang` | Decentralisatie-uitkering maatschappelijke opvang | Kabinet | ja | overheid / behoudend | 385 | 385, bron |
| `m-nad-55` | Nationaal Actieplan Dakloosheid | Kabinet | ja | overheid / vernieuwend | 55 | 55, bron |
| `m-bw-integratie` | Integratie-uitkering beschermd wonen | Kabinet | ja | overheid / behoudend | 2010 | 2010, bron |
| `m-eu-opvang-13` | Opvang niet-rechthebbende dakloze EU-burgers | Kabinet | ja | overheid / behoudend | 13 | 13, bron |
| `m-urgentie-wet` | Verplichte urgentieregeling, inclusief dakloze gezinnen | Kabinet | ja | overheid / vernieuwend | 6 (3 tot 12) | 6 (3 tot 12), geschat |
| `m-taakstelling` | Huisvestingstaakstelling vergunninghouders | Kabinet | ja | overheid / behoudend | 8 (4 tot 16) | 8 (4 tot 16), geschat |
| `m-voorrang-tot-flex` | Voorrang tot er flexhuisvesting is | Kabinet | ja | midden / vernieuwend | onbekend | onbekend |
| `m-vroegsignalering` | Vroegsignalering vaste lasten | Kabinet | ja | overheid / behoudend | 15 (7 tot 30) | 15 (7 tot 30), geschat |
| `m-voorrang-daklozen-sp` | Voorrang alle dakloze mensen op sociale huur | SP | nee | overheid / vernieuwend | 8 (4 tot 16) | 8 (4 tot 16), geschat |
| `m-uitzetting-crimineel-gl` | Uitzetting alleen nog bij criminele activiteiten | GroenLinks-PvdA | nee | overheid / vernieuwend | 10 (5 tot 20) | 10 (5 tot 20), geschat |
| `m-uitzetting-financieel-pvdd` | Verbod op uitzetting om financiële redenen | PvdD | nee | overheid / vernieuwend | 10 (5 tot 20) | 10 (5 tot 20), geschat |
| `m-urgentie-pvdd` | Standaard urgentieverklaring | PvdD | nee | overheid / vernieuwend | 6 (3 tot 12) | 6 (3 tot 12), geschat |
| `m-zelfredzaamheid-pvdd` | Zelfredzaamheidscriterium afschaffen | PvdD | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-slaapplekken-pvdd` | Gratis slaapplaatsen in elke gemeente | PvdD | nee | overheid / behoudend | onbekend | onbekend |
| `m-slaapzalen-cu` | Einde aan slaapzalen | ChristenUnie | nee | overheid / vernieuwend | 40 (20 tot 80) | 40 (20 tot 80), geschat |
| `m-uitzetting-cu` | Uitzetting bij betalingsachterstand voorkomen | ChristenUnie | nee | overheid / vernieuwend | 10 (5 tot 20) | 10 (5 tot 20), geschat |
| `m-40-sociaal-gl` | Minstens 40 procent sociaal per project | GroenLinks-PvdA | nee | overheid / midden | 0 | 5 (2 tot 10), geschat |
| `m-pilots-gemeente-gl` | Pilots grotere gemeentelijke rol | GroenLinks-PvdA | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-voorrang-terug-gl` | Aanscherpingen voorrang statushouders terug | GroenLinks-PvdA | nee | overheid / behoudend | 4 (2 tot 8) | 4 (2 tot 8), geschat |
| `m-taak-af-vvd` | Taakstelling af, verbod voorrang, sobere flex | VVD | nee | markt / vernieuwend | onbekend | onbekend |
| `m-voorrang-pvv` | Geen voorrang, ook niet met urgentie | PVV | nee | markt / vernieuwend | 4 (2 tot 8) | 4 (2 tot 8), geschat |
| `m-wachtlijst-bbb` | Iedereen achteraan, ook statushouders | BBB | nee | markt / behoudend | 4 (2 tot 8) | 4 (2 tot 8), geschat |
| `m-voorrang-fvd` | Geen voorrang, Nederlanders gaan voor | FvD | nee | overheid / vernieuwend | 4 (2 tot 8) | 4 (2 tot 8), geschat |
| `m-skaev-ja21` | Extra Skaeve Huse | JA21 | nee | midden / vernieuwend | onbekend | onbekend |
| `m-tijdelijk-volt` | Extra tijdelijke huisvesting | Volt | nee | midden / vernieuwend | onbekend | onbekend |
| `m-briefadres-volt` | Briefadres en loketten | Volt | nee | overheid / vernieuwend | 8 (4 tot 16) | 8 (4 tot 16), geschat |
| `m-urgentie-volt` | Bredere urgentie, inclusief statushouders | Volt | nee | overheid / vernieuwend | 6 (3 tot 12) | 6 (3 tot 12), geschat |
| `m-terugkeer-cda` | Vrijwillige terugkeer werkloze arbeidsmigranten | CDA | nee | overheid / behoudend | 8 (4 tot 16) | 8 (4 tot 16), geschat |
| `m-nad-aanscherpen-sgp` | Actieplan aanscherpen, zonder invulling | SGP | nee | overheid / behoudend | onbekend | onbekend |
| `m-tehuizen-50plus` | Brede tehuizen, onder meer voor daklozen | 50PLUS | nee | overheid / behoudend | onbekend | onbekend |
| `m-fi-huurcontract` | Tijdelijke opvang naar huurcontract, Finland | Finland | nee | overheid / vernieuwend | 30 (15 tot 60) | 30 (15 tot 60), geschat |
| `m-recht-huisvesting-denk` | Huisvesting als fundamenteel recht | DENK | nee | overheid / vernieuwend | onbekend | onbekend |

### Kwadranten

- Markt en behoudend: `m-wachtlijst-bbb` (1).
- Markt en vernieuwend: `m-taak-af-vvd`, `m-voorrang-pvv` (2).
- Overheid en behoudend: opvang, beschermd wonen, EU-opvang, taakstelling, vroegsignalering, slaapplekken, voorrang terugdraaien, terugkeer, aanscherping SGP, tehuizen 50PLUS (10).
- Overheid en vernieuwend: actieplan, urgentie, voorrangs- en uitzettingsvarianten, briefadres, Finse huurcontracten, recht op huisvesting (15).
- Midden en vernieuwend: coalitiepad flex, Skaeve Huse, tijdelijke huisvesting Volt (3).
- Overheid en midden: 40 procent sociaal (1).

De vier hoeken markt/behoudend, markt/vernieuwend, overheid/behoudend en overheid/vernieuwend zijn gevuld.

### Wat niet nog een keer als maatregel staat

- D66: steun aan het Nationaal Actieplan, geen nieuw instrument (WON-1608).
- Passend toewijzen, inkomensgrens en vermogenstoets: `m-passend-toewijzen-grens-verhogen`, `m-inkomensgrens-sociale-huur-hoger`, `m-vermogenstoets-sociale-huur`, `m-aftoppingsgrenzen-inflatie` in betaalbaarheid-huur.
- Wet regie, 30 procent sociaal, flextransformatie, verkoop corporaties, crisisplan PVV: `m-wet-regie`, `m-betaalmix`, `m-flex-transformatie`, `m-verkoop-corporaties`, `m-pvdd-verkoop-een-op-een`, `m-pvv-crisisplan` in woningbouw-aanbod. `m-40-sociaal-gl` is alleen het hogere aandeel als voorwaarde voor uitstroom, zonder bouwkosten.
- Kostendelersnorm (ChristenUnie) is een inkomensregel. De pdf mengt die zin met de uitzettingen. Alleen de uitzetting staat hier (`m-uitzetting-cu`).

Statushouders zijn vijf verschillende instrumenten, niet één: coalitie (voorrang tot flex er is), VVD (taakstelling af plus flex), PVV (ook geen urgentie), BBB (gelijke wachtrij), FvD (Nederlanders voor), GroenLinks-PvdA (aanscherpingen terug), Volt (urgentie voor statushouders zonder woning).

Uitzetting is drie varianten: alleen nog bij criminele activiteiten (GL-PvdA), verbod om financiële redenen inclusief uithuisplaatsing (PvdD), voorkomen bij betalingsachterstand (CU). In één pakket telt de uitvoering één keer.

## 3. Pakketten

Tien pakketten. Een maatregel met onbekende kosten in een pakket met bekende posten verandert de score van dat pakket niet (H11.46). Conflicten zitten niet in hetzelfde pakket.

| ID | Inhoud |
|---|---|
| `p-huidig` | De acht maatregelen met `onderdeelHuidigBeleid`. Gelijk aan `huidigBeleid.maatregelIds`. |
| `p-wonen-eerst` | Actieplan, voorrang alle dakloze mensen (SP), briefadres (Volt), vroegsignalering. |
| `p-opvang` | Opvang, beschermd wonen, EU-post, Skaeve Huse, gratis slaapplaatsen. |
| `p-wachtrij-bbb` | Gelijke wachtrij, taakstelling blijft, vroegsignalering. |
| `p-taak-af-vvd` | Taakstelling en voorrang weg, plus vroegsignalering. De lopende taakstelling zit er niet bij. |
| `p-voorrang-pvv` | Geen voorrang, ook niet bij urgentie, plus vroegsignalering. |
| `p-voorrang-behouden` | Aanscherpingen terug, taakstelling, 40 procent sociaal, actieplan, bredere urgentie Volt. |
| `p-uitzetting` | Alleen de GL-variant, plus vroegsignalering en de wettelijke urgentie. |
| `p-finland` | Finse overgang naar huurcontracten, actieplan, briefadres. Niet samen met de slaapzaalombouw. |
| `p-cu-slaapzalen` | Slaapzalen afbouwen bovenop de bestaande opvang en het actieplan. De 40 miljoen is extra, de 385 miljoen blijft de basis. |

Niet in een pakket, wel scorebaar: pilots gemeenten, SGP-aanscherping, tehuizen 50PLUS, recht op huisvesting (DENK), zelfredzaamheidscriterium, terugkeer CDA, FvD-voorrang, PvdD-urgentie en de twee andere uitzettingsvarianten. Die laatste niet stapelen op `p-uitzetting`.

## 4. Steelman

Zes stromingen, elk met een standpunt in een geopend programma. Geen oordeel over effect.

- Sociaaldemocratisch. De SP zegt dat dakloosheid het gevolg is van politieke keuzes en dat mensen eerst een woning moeten krijgen, met wettelijke voorrang, om dakloosheid voor 2030 uit te bannen.
- Groen. De Partij voor de Dieren wil financiële huisuitzetting verbieden en dakloze mensen standaard urgentie geven, en schaft het zelfredzaamheidscriterium af.
- Sociaal-liberaal. D66 steunt het actieplan omdat dakloosheid een woonprobleem is. Volt vult aan met tijdelijke huisvesting, housing first, een briefadres en een bredere urgentie.
- Christendemocratisch. De ChristenUnie wil het actieplan uitvoeren, eerst een huis, en een einde aan slaapzalen. Het CDA voegt ondersteuning van vrijwillige terugkeer toe om dakloosheid van werkloze arbeidsmigranten te voorkomen.
- Conservatief-liberaal. De VVD wil de taakstelling afschaffen, voorrang verbieden en sobere flexwoningen gebruiken om azc's te ontlasten.
- Nationaal-conservatief. De PVV wil geen voorrang, ook niet met urgentie. BBB zet iedereen achteraan. Forum voor Democratie koppelt dat aan voorrang voor Nederlanders. JA21 zet apart in op Skaeve Huse. Dit zijn verschillende instrumenten.

## 5. Partijen

Kabinet-Jetten (D66, VVD, CDA): de acht lopende maatregelen. Geen algeheel uitzetverbod.

SP: Housing First en wettelijke voorrang voor alle dakloze mensen. GroenLinks-PvdA: 40 procent sociaal, pilots, voorrang terug, uitzetting alleen bij criminele activiteiten. PvdD: standaard urgentie, financieel uitzetverbod, zelfredzaamheidscriterium weg, gratis slaapplaatsen. D66: steun aan het actieplan, geen apart instrument. Volt: tijdelijke huisvesting, briefadres, bredere urgentie. CDA: vrijwillige terugkeer. ChristenUnie: actieplan, einde slaapzalen, uitzetting bij betalingsachterstand voorkomen. SGP: actieplan aanscherpen, zonder onderdelen. VVD: taakstelling af en flex. PVV: geen voorrang, ook niet bij urgentie. BBB: iedereen achteraan. FvD: Nederlanders gaan voor. JA21: Skaeve Huse. DENK: huisvesting als recht, zonder procedure. 50PLUS: brede tehuizen, geen aparte wachtlijstregel.

Groep-Markuszower en Groep-Keijzer: geen eigen programma in deze run geopend. Geen standpunt verzonnen.

## 6. Kennislacunes en negatieve zoektocht

Gezocht via de lokale zoekmachine en daarna geopend. Niet gevonden, en daarom geen bedrag en geen verzonnen advies:

- Keuzes in Kaart 2027-2030 (CPB). De pdf is in deze run niet geopend. Geen KiK-euro overgenomen uit andere subthema's.
- Uitvoeringstoets in euro's van de urgentie voor dakloze gezinnen. Kamerstuk 36512, nr. 104 noemt de toets. De HTML van stuk 36512, nr. G gaf geen leesbare kostentabel.
- Rli, EIB, PBL en een IBO met een eigen dakloosheidsinstrument. De IBO's over huur en woningbouw gaan over prijs en bouw en staan in de andere inventarissen. Geen nieuw instrument hier.
- Raad van State. Het dictum van het spoedadvies over de novelle staat genoemd in Kamerstuk 36512, nr. 104. Geen apart advies met een eigen maatregel geopend.
- Vroegsignalering: geen euro in de geopende gemeentefondsbegroting of de kamerbrief. Daarom een schatting, geen bronbedrag.
- Finland, pagina van het ministerie (ym.fi): niet leesbaar in deze run (geen tekst). De gebruikte bron is Varke.
- Een voortgangsbrief over het actieplan na 17 december 2025 is niet geopend. De peildatum is 31 oktober 2026. Als die brief bestaat, kan het actieplanbedrag of de EU-post zijn bijgesteld.
- De taakstelling 2026-I van 15.000 personen stond in een document dat niet is geopend. Alleen 12.250 en 16.300 uit Staatscourant 2026, 33557.
- SGP, DENK, 50PLUS, JA21, de gemeentelijke pilots en de flexvoorraad: geen omvang. Kosten onbekend.
- Tweekoloms programma's (CU, PvdD, SGP, FvD, JA21) mengen zinnen. Citaten zijn alleen fragmenten die letterlijk in de tekst staan. De maatregelomschrijving zegt waar de kolom de zin breekt.

Schattingen die een aanname zijn, geen bron: uitvoering van urgentie, taakstelling, wachtlijstwijzigingen en briefadressen (enkele miljoenen); vroegsignalering (15, band 7 tot 30); ombouw van slaapzalen (40, band 20 tot 80, orde 10 procent van de opvanguitkering); Finse toepassing (30, band 15 tot 60); terugkeerondersteuning (8, band 4 tot 16); uitzettingsvarianten (10, band 5 tot 20). De 40-procentregel heeft geen subsidie in het programma. Alleen de toets is geschat. Budgettair 0.
