# Inventaris Wonen: dakloosheid en toegang tot sociale huur

Status in `inventaris.json`: goedgekeurd. Peildatum: 31 oktober 2026. Onderzoeker: pc-onderzoeker (modus inventaris, herstel na dossiertoets ronde 1, 2 november 2026). Horizonboeking v1.10: kosten en budgettair zijn het gemiddelde van 2030 en 2035. Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's WON-1601 tot en met WON-1634, plus WON-1005). Samenvoegen met `../bronnen.json` blijft bij de hoofdagent.

Afbakening: dakloosheid, maatschappelijke opvang, beschermd wonen, vroegsignalering, huisuitzetting, urgentie en de wachtlijst of voorrang bij sociale huur, inclusief de huisvestingstaakstelling voor vergunninghouders. Huurprijs, huurtoeslag, WWS, inkomensgrens en vermogenstoets staan in `../betaalbaarheid-huur/`. Bouwvolume, de 30-procentmix, flextransformatie en de uitvoering van de Wet versterking regie volkshuisvesting staan in `../woningbouw-aanbod/`. Verkoopregels van corporaties ook. Dit bestand herhaalt die instrumenten niet en noemt de overlap met hun ID.

Kosten volgens methodiek 4.4. Elk van de 36 maatregelen heeft twee velden, in miljoen euro per jaar (positief = kost geld):

- `budgettair`: effect op de publieke begroting, inclusief uitvoering door gemeenten en extra uitgaven aan toeslagen en uitkeringen. Die overdrachten tellen hier wel mee. Een woning die van de ene zoeker naar de andere gaat, en huurderving, zijn geen begrotingspost.
- `kosten`: maatschappelijke kosten. Uitgaven aan opvang, begeleiding en uitvoering, min alleen besparingen die een bron noemt. Toeslagen en uitkeringen tellen hier niet. Een herverdeling van de bestaande voorraad is geen kostenpost.

`kosten.kostenStatus`: `bron` (6), `geschat` (19), `onbekend` (11). Een schatting is pas gezet nadat begroting, kamerstuk, programma of Keuzes in Kaart geen bruikbaar totaal gaf. De band is ruim: laag hoogstens de helft, hoog minstens het dubbele. Waar de hoofdsom een onbekend aantal woningen of plaatsen is, is het totaal `onbekend` en niet een kleine administratiepost. Het veld `toelichting` is een toevoeging op het formaat in `onderzoek/README.md`.

`kosten` en `budgettair` zijn het gemiddelde jaarbedrag van 2030 en 2035 (H11.53). De band is onzekerheid, geen kaspad. Een regeling die voor 2030 afloopt, staat op de horizon op 0, tenzij de voortzetting in dezelfde maatregel zit. Een vlakke meerjarenraming tot en met 2031 zonder afloop (opvang, actieplan, beschermd wonen) blijft op dat niveau in 2035. Een KiK-fiche met één bedrag en zonder afwijkend jaar na 2030 (Volt_287) houdt dat bedrag in beide horizonjaren. Een structureel begrotingsbedrag (vroegsignalering, 20 miljoen) ook. Geschatte uitvoeringsbedragen zijn structurele jaarbedragen; hun band was al de onzekerheid. Bij `onbekend` blijft het veld leeg: een nul zou betekenen dat de maatregel aantoonbaar niets kost.

Dekking (H11.52c): geen maatregel heeft `dekking.vereist`. Geen eigen dekking in deze inventaris is de opbrengst of het instrument van een andere maatregel in hetzelfde bestand. Maatregelen zonder eigen dekking gebruiken de twee standaarddekkingen. Die zijn geen instrument uit de inventaris. De gemeentefonds- en SZW-regels zijn de maatregel zelf, niet een tweede instrument. Financiering die Valente noemt uit Wmo, Wlz of Wfz is niet als eigen dekking van `m-skaev-ja21` overgenomen.

## 1. Huidig beleid op de peildatum

**Begroting gemeentefonds 2027 (WON-1601).** Tabel 11, bedragen x 1.000 euro, elk jaar 2026 tot en met 2031:

- Maatschappelijke opvang: 385.057 in elke kolom, ook 2030 en 2031, dus 385 miljoen euro per jaar. 2035 blijft op dat niveau (`m-dumo-opvang`). Horizonbedrag: 385.
- Nationaal Actieplan dakloosheid: 55.000 in elke kolom tot en met 2031 (`m-nad-55`). Horizonbedrag: 55.
- IBO Problematische schulden: 21.323 in 2026 en 19.653 van 2027 tot en met 2031. Dat is de decentralisatie-uitkering vroegsignalering, dezelfde overboeking als de 19,7 miljoen in de SZW-begroting. Niet een tweede budget naast `m-vroegsignalering`.

Tabel 10, integratie-uitkering beschermd wonen: 1.915.147 in 2026 en 2.010.058 vanaf 2027 tot en met 2031, dus ook in 2030 (`m-bw-integratie`). 2035 blijft op dat vlakke niveau. Horizonbedrag: 2.010 miljoen euro per jaar. Deze post is Wmo-woonbegeleiding, breder dan de CBS-daklozentelling, en niet de Wlz-pilots.

De gemeentefondsregel Wet versterking regie volkshuisvesting is 65.922 in 2026 en 59.172 daarna (x 1.000 euro). Toelichting mutatie 18: jaarlijks 56 miljoen structureel van VRO vanaf 2026, plus 10 miljoen in 2026 en structureel 3 miljoen vanaf 2027 van VWS voor het Wmo-beleidsplan. Het verschil met 56,2 miljoen in de VRO-begroting is die VWS-component, niet een afronding van 56,2 naar 59,172. Woningbouw-aanbod boekt de VRO-uitvoering als `m-wet-regie` (56,2 plus 17,8 voor provincies, samen 74 miljoen). Het VWS-deel van 3 miljoen is uitvoering van dezelfde wet en staat hier niet als tweede post.

**Begroting SZW 2027 (WON-1623) en brief 24 september 2026 (WON-1624, 24515 nr. 847).** Uit de envelop armoede en schulden gaat structureel 20 miljoen euro per jaar naar de SZW-begroting voor vroegsignalering. Daarvan gaat 19,7 miljoen in 2027 tot en met 2029 naar het gemeentefonds. De brief noemt een structurele impuls van 20 miljoen, verdubbeling van het bereik en een centraal aanleverpunt. De bestuurlijke afspraken (WON-1625) stellen minimaal 20 miljoen per jaar beschikbaar tot en met 2029, onder voorbehoud van financiële besluitvorming, en vervallen op 31 december 2029 als er geen structurele middelen komen. De begroting noemt de impuls wel structureel en de gemeentefondstabel loopt tot en met 2031. Voor 2030 en 2035 is voortzetting die structurele begrotingslijn, niet een stille verlenging van de afspraken. De lopende uitvoering van vóór de impuls is niet apart geraamd en niet als extra 15 miljoen bovenop de 20 miljoen gezet (`m-vroegsignalering`).

**Kamerbrief 17 december 2025 (WON-1602, Kamerstuk 29325, nr. 193).** Het kabinet houdt de lijn van het Nationaal Actieplan: omslag van opvang naar passende huisvesting met begeleiding, en preventie. Een algeheel verbod op huisuitzettingen acht het kabinet niet wenselijk. De middelen voor opvang van niet-rechthebbende dakloze EU-burgers zijn uitgebreid van 7 naar 13 miljoen euro voor 2026 tot en met 2028 (`m-eu-opvang-13`). De brief noemt geen bedrag na 2028 en de voortzetting zit niet in deze maatregel. Horizonbedrag: (0 + 0) / 2 = 0. Het oude veld van 13 was het jaar voor de horizon.

**Wlz-pilots (WON-1626, Kamerstuk 29325, nr. 194, 12 oktober 2026).** Tien regio's werken aan passende woonzorg voor dakloze mensen met een Wlz-indicatie. De opbrengst is een set landelijke toolkits. Geen euro en geen landelijk aantal plaatsen. Dit is `m-wlz-pilots`, niet een tweede boeking van `m-bw-integratie`.

**Wet en taakstelling.** De Wet versterking regie is grotendeels op 1 juli 2026 in werking getreden (WON-1603). Elke gemeenteraad moet een urgentieregeling vaststellen. Dat tijdstip wordt naar verwachting 1 januari 2028. Het amendement voegt gezinnen met minderjarige kinderen zonder vaste verblijfplaats toe (WON-1605, `m-urgentie-wet`). De extra toets van die categorie is geschat. De 74 miljoen van `m-wet-regie` niet nog eens.

De huisvestingstaakstelling op grond van artikel 29 Huisvestingswet 2014 is voor 1 januari 2027 tot en met 30 juni 2027 12.250 personen. De taakstelling 2026-II blijft 16.300 (WON-1604, `m-taakstelling`). De kosten zijn uitvoering min opvangbesparing: netto -396 miljoen euro per jaar, band -804 tot -186. De besparing is 12.105 wachtende statushouders (1 januari 2025, WON-1633) maal 33.400 euro reguliere opvang per bewoner per jaar in 2025 (WON-1632), afgerond 404 miljoen. De uitvoering van 8 miljoen blijft daarin.

**Coalitieakkoord 30 januari 2026 (WON-1606).** Voorrang voor statushouders bij sociale huur knelt. Zolang er geen alternatief is, bepalen gemeenten de voorrang. Zodra dat alternatief er is, is voorrang niet langer wettelijk mogelijk (`m-voorrang-tot-flex`). De geprijsde flexregeling staat in woningbouw-aanbod als `m-flex-transformatie` en wordt hier niet opnieuw geboekt. Een aantal flexwoningen boven die regeling staat niet in het akkoord.

## 2. Kandidaatmaatregelen

36 maatregelen, waarvan 9 huidig beleid. Herkomst: kabinet, vijftien verkiezingsprogramma's van partijen met zetels (DNPP), Keuzes in Kaart en Finland (Housing First, Varke). D66 steunt het bestaande actieplan en heeft geen apart instrument.

| ID | Maatregel | Herkomst | Huidig | Kwadrant | Budgettair mln/jaar | Kosten mln/jaar |
|---|---|---|---|---|---|---|
| `m-dumo-opvang` | Decentralisatie-uitkering maatschappelijke opvang | Kabinet | ja | overheid / behoudend | 385 | 385, bron |
| `m-nad-55` | Nationaal Actieplan Dakloosheid | Kabinet | ja | overheid / vernieuwend | 55 | 55, bron |
| `m-bw-integratie` | Integratie-uitkering beschermd wonen | Kabinet | ja | overheid / behoudend | 2010 | 2010, bron |
| `m-wlz-pilots` | Pilots Wlz-woonzorg dakloze mensen | Kabinet | ja | overheid / vernieuwend | onbekend | onbekend |
| `m-eu-opvang-13` | Opvang niet-rechthebbende dakloze EU-burgers | Kabinet | ja | overheid / behoudend | 0 (2026-2028 was 13) | 0, bron |
| `m-urgentie-wet` | Verplichte urgentieregeling, inclusief dakloze gezinnen | Kabinet | ja | overheid / vernieuwend | 6 (3 tot 12) | 6 (3 tot 12), geschat |
| `m-taakstelling` | Huisvestingstaakstelling vergunninghouders | Kabinet | ja | overheid / behoudend | -396 (-804 tot -186) | -396 (-804 tot -186), geschat |
| `m-voorrang-tot-flex` | Voorrang tot er flexhuisvesting is | Kabinet | ja | midden / vernieuwend | onbekend | onbekend |
| `m-vroegsignalering` | Vroegsignalering vaste lasten, impuls 20 miljoen | Kabinet | ja | overheid / behoudend | 20 | 20, bron |
| `m-voorrang-daklozen-sp` | Voorrang alle dakloze mensen op sociale huur | SP | nee | overheid / vernieuwend | 8 (4 tot 16) | 8 (4 tot 16), geschat |
| `m-uitzetting-crimineel-gl` | Uitzetting alleen nog bij criminele activiteiten | GroenLinks-PvdA | nee | overheid / vernieuwend | 10 (5 tot 20) | 10 (5 tot 20), geschat |
| `m-uitzetting-financieel-pvdd` | Verbod op uitzetting om financiële redenen | PvdD | nee | overheid / vernieuwend | 10 (5 tot 20) | 10 (5 tot 20), geschat |
| `m-uitzetting-alternatief-sp` | Verbod op huisuitzetting zonder alternatief | SP | nee | overheid / vernieuwend | 0 | 0, geschat, extra deel |
| `m-urgentie-pvdd` | Standaard urgentieverklaring | PvdD | nee | overheid / vernieuwend | 6 (3 tot 12) | 6 (3 tot 12), geschat |
| `m-zelfredzaamheid-pvdd` | Zelfredzaamheidscriterium afschaffen | PvdD | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-slaapplekken-pvdd` | Gratis slaapplaatsen in elke gemeente | PvdD | nee | overheid / behoudend | onbekend | onbekend |
| `m-slaapzalen-cu` | Einde aan slaapzalen | ChristenUnie | nee | overheid / vernieuwend | 40 (20 tot 80) | 40 (20 tot 80), geschat |
| `m-uitzetting-cu` | Uitzetting bij betalingsachterstand voorkomen | ChristenUnie | nee | overheid / vernieuwend | 0 | 0, geschat, extra deel |
| `m-40-sociaal-gl` | Minstens 40 procent sociaal per project | GroenLinks-PvdA | nee | overheid / midden | 5 (2 tot 10) | 5 (2 tot 10), geschat |
| `m-pilots-gemeente-gl` | Pilots grotere gemeentelijke rol | GroenLinks-PvdA | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-voorrang-terug-gl` | Aanscherpingen voorrang statushouders terug | GroenLinks-PvdA | nee | overheid / behoudend | 4 (2 tot 8) | 4 (2 tot 8), geschat |
| `m-taak-af-vvd` | Taakstelling af, verbod voorrang, sobere flex | VVD | nee | markt / vernieuwend | onbekend | onbekend |
| `m-taak-af-pvv` | Taakstelling af, zonder flexbouw | PVV | nee | markt / behoudend | 0 | 0, zelfde als schrappen van de taakstelling |
| `m-voorrang-pvv` | Geen voorrang, ook niet met urgentie | PVV | nee | markt / vernieuwend | 4 (2 tot 8) | 4 (2 tot 8), geschat |
| `m-wachtlijst-bbb` | Iedereen achteraan, ook statushouders | BBB | nee | markt / behoudend | 4 (2 tot 8) | 4 (2 tot 8), geschat |
| `m-voorrang-fvd` | Geen voorrang, Nederlanders gaan voor | FvD | nee | overheid / vernieuwend | 4 (2 tot 8) | 4 (2 tot 8), geschat |
| `m-skaev-ja21` | Extra Skaeve Huse | JA21 | nee | midden / vernieuwend | onbekend | onbekend |
| `m-tijdelijk-volt` | Begeleiding bij tijdelijke huisvesting, zonder bouwpost | Volt | nee | midden / vernieuwend | onbekend | onbekend |
| `m-rha-volt` | Regeling huisvesting aandachtsgroepen, plus 0,2 miljard | Volt, KiK | nee | overheid / vernieuwend | 200 | 200, bron |
| `m-briefadres-volt` | Briefadres en loketten | Volt | nee | overheid / vernieuwend | onbekend (uitvoeringsdeel 8, band 4 tot 16) | 8 (4 tot 16), geschat |
| `m-urgentie-volt` | Bredere urgentie, inclusief statushouders | Volt | nee | overheid / vernieuwend | 6 (3 tot 12) | 6 (3 tot 12), geschat |
| `m-terugkeer-cda` | Vrijwillige terugkeer werkloze arbeidsmigranten | CDA | nee | overheid / behoudend | 8 (4 tot 16) | 8 (4 tot 16), geschat |
| `m-nad-aanscherpen-sgp` | Actieplan aanscherpen, zonder invulling | SGP | nee | overheid / behoudend | onbekend | onbekend |
| `m-tehuizen-50plus` | Brede tehuizen, onder meer voor daklozen | 50PLUS | nee | overheid / behoudend | onbekend | onbekend |
| `m-fi-huurcontract` | Tijdelijke opvang naar huurcontract, Finland | Finland | nee | overheid / vernieuwend | 30 (15 tot 60) | 30 (15 tot 60), geschat |
| `m-recht-huisvesting-denk` | Huisvesting als fundamenteel recht | DENK | nee | overheid / vernieuwend | onbekend | onbekend |

### Kwadranten

- Markt en behoudend: `m-wachtlijst-bbb`, `m-taak-af-pvv` (2).
- Markt en vernieuwend: `m-taak-af-vvd`, `m-voorrang-pvv` (2).
- Overheid en behoudend: opvang, beschermd wonen, EU-opvang, taakstelling, vroegsignalering, voorrang terug, terugkeer, SGP, tehuizen, slaapplekken (10).
- Overheid en vernieuwend: actieplan, Wlz-pilots, urgentie- en uitzettingsvarianten, pilots, FvD, RHA, briefadres, Finland, DENK, zelfredzaamheid (18).
- Midden en vernieuwend: coalitiepad flex, Skaeve Huse, begeleiding tijdelijke huisvesting Volt (3).
- Overheid en midden: 40 procent sociaal (1).

De vier hoeken markt/behoudend, markt/vernieuwend, overheid/behoudend en overheid/vernieuwend zijn gevuld.

### Wat niet nog een keer als maatregel staat

- D66: steun aan het Nationaal Actieplan, geen nieuw instrument (WON-1608).
- Passend toewijzen, inkomensgrens en vermogenstoets: `m-passend-toewijzen-grens-verhogen`, `m-inkomensgrens-sociale-huur-hoger`, `m-vermogenstoets-sociale-huur`, `m-aftoppingsgrenzen-inflatie` in betaalbaarheid-huur.
- Wet regie, 30 procent sociaal, flextransformatie, verkoop corporaties, crisisplan PVV: `m-wet-regie`, `m-betaalmix`, `m-flex-transformatie`, `m-verkoop-corporaties`, `m-pvdd-verkoop-een-op-een`, `m-pvv-crisisplan` in woningbouw-aanbod. `m-40-sociaal-gl` is alleen de publieke toets op het hogere aandeel. De onrendabele top blijft bij `m-betaalmix`.
- Bouw van tijdelijke huisvesting van Volt: `m-volt-tijdelijk` in woningbouw-aanbod, Volt_271, 300 miljoen in 2030 en cumulatief 2 miljard tot en met 2034. `m-tijdelijk-volt` is hier alleen de begeleiding. Het fiche beperkt die 300 miljoen niet tot dakloze mensen.
- Regeling huisvesting aandachtsgroepen, Volt_287, 0,2 miljard in de KiK-kolom 2030: `m-rha-volt`. Het fiche noemt geen afwijkend jaar na 2030 en geen eindjaar. Horizonbedrag: 200 miljoen euro per jaar. Niet hetzelfde als Volt_271. Het fiche noemt statushouders, uitstromers, dak- en thuislozen, studenten en overige groepen, zonder splitsing. Een toekenningsronde van circa 150 miljoen voor ruim 16.500 woningen (WON-1630, 4 december 2025) is de bestaande regeling en wordt niet nog eens geboekt.
- Kostendelersnorm (ChristenUnie en de SP-zin) is een inkomensregel. Alleen de uitzetting staat hier.

Uitzetting is vier varianten: alleen nog bij criminele activiteiten (GL-PvdA), verbod om financiële redenen (PvdD), verbod zonder alternatief (SP), voorkomen bij betalingsachterstand (CU). De gedeelde uitvoering van de drie laatste, 10 miljoen euro per jaar, band 5 tot 20, staat eenmaal bij de PvdD-variant. CU en SP hebben extra deel 0. De GL-variant houdt een eigen 10 miljoen, omdat `p-uitzetting` alleen die variant bevat.

De PVV schrapt de taakstelling zonder iets erbij. Dat is `zelfdeAlsSchrappen` naar `m-taakstelling` (H11.52d). Het bedrag op die rij is 0. De VVD koppelt afschaffing aan sobere flexwoningen en blijft een aparte maatregel (`m-taak-af-vvd`), met onbekende flexkosten.

## 3. Pakketten

Tien pakketten. Een maatregel met onbekende maatschappelijke kosten blijft in elk pakket in de aan-uitstand van het huidige beleid (H11.46). Het model zet hem er niet bij en haalt hem er niet af. Dat is geen algemene regel dat de maatregel geen effect op een pakketscore heeft. De concrete effectafbakening hoort bij het sjabloon en de scoring. Conflicten zitten niet in hetzelfde pakket.

| ID | Inhoud |
|---|---|
| `p-huidig` | De negen maatregelen met `onderdeelHuidigBeleid`, inclusief `m-wlz-pilots`. Gelijk aan `huidigBeleid.maatregelIds`. |
| `p-wonen-eerst` | Actieplan, voorrang alle dakloze mensen (SP), briefadres (Volt), vroegsignalering. De Volt-bouwpost blijft bij `m-volt-tijdelijk`. |
| `p-opvang` | Opvang, beschermd wonen, EU-post, Skaeve Huse, gratis slaapplaatsen. De twee laatste hebben onbekende kosten en blijven daardoor in de huidige stand. |
| `p-wachtrij-bbb` | Gelijke wachtrij, taakstelling blijft, vroegsignalering. |
| `p-taak-af-vvd` | Taakstelling en voorrang weg, plus vroegsignalering. De lopende taakstelling zit er niet bij. `m-taak-af-pvv` zit er niet bij. |
| `p-voorrang-pvv` | Geen voorrang, ook niet bij urgentie, plus vroegsignalering. |
| `p-voorrang-behouden` | Aanscherpingen terug, taakstelling, 40 procent sociaal, actieplan, bredere urgentie Volt. |
| `p-uitzetting` | Alleen de GL-variant, plus vroegsignalering en de wettelijke urgentie. Niet de PvdD-variant en niet `m-uitzetting-alternatief-sp`. |
| `p-finland` | Finse overgang naar huurcontracten, actieplan, briefadres. Niet samen met de slaapzaalombouw. |
| `p-cu-slaapzalen` | Slaapzalen afbouwen bovenop de bestaande opvang en het actieplan. De 40 miljoen is extra, de 385 miljoen blijft de basis. |

Niet in een pakket, wel scorebaar: `m-rha-volt`, `m-uitzetting-alternatief-sp`, pilots gemeenten, SGP-aanscherping, tehuizen 50PLUS, recht op huisvesting (DENK), zelfredzaamheidscriterium, terugkeer CDA, FvD-voorrang, PvdD-urgentie en de overige uitzettingsvarianten. `m-taak-af-pvv` wordt niet apart doorgerekend: de herkomst hoort bij het schrappen van `m-taakstelling`. Uitzettingsvarianten niet stapelen op `p-uitzetting`. De gedeelde uitvoering staat bij de PvdD-variant. Bij de latere scoring: conflicten voor onderling vervangende urgentie- en uitzettingsvarianten, en een factor voor gedeeltelijke overlap, ook op gedeelde neveneffecten. De Finse overgang naar huurcontracten en het einde aan slaapzalen hebben een verwant doel en zijn niet automatisch volledig uitwisselbaar.

## 4. Steelman

Zes stromingen. Het kernargument noemt de sterkste reden in het geopende programma en de afweging voor andere woningzoekenden. Geen oordeel over effect. Juridische houdbaarheid van nationaliteitsvoorrang en van een uitzetverbod hoort bij de scoring, niet bij deze inventaris.

- Sociaaldemocratisch. De SP zegt dat dakloosheid het gevolg is van politieke keuzes en dat mensen eerst een woning moeten krijgen. Voorrang moet die plek afdwingen. Een uitzetverbod zonder alternatief moet voorkomen dat iemand de woning uit moet voordat er een andere plek is. Andere zoekenden wachten daardoor langer, of een woning blijft bezet tot dat alternatief er is.
- Groen. De Partij voor de Dieren wil een financiële uitzetting verbieden en dakloze mensen standaard urgentie geven, en schaft het zelfredzaamheidscriterium af. Een vrijkomende woning gaat dan niet naar de volgende op de wachtlijst. De huurachterstand bij de verhuurder is een overdracht.
- Sociaal-liberaal. D66 steunt het actieplan omdat dakloosheid in dat programma een woonprobleem is. Volt vult aan met tijdelijke huisvesting, een briefadres en 0,2 miljard voor de regeling huisvesting aandachtsgroepen. Dezelfde tijdelijke woningen kunnen ook andere groepen bedienen. Een briefadres maakt extra uitkeringen bereikbaar.
- Christendemocratisch. De ChristenUnie wil eerst een huis en een einde aan slaapzalen, omdat een zaal in dat programma geen passende opvang is. Het CDA voegt vrijwillige terugkeer toe tegen dakloosheid van werkloze arbeidsmigranten. Eigen kamers kosten meer per plaats dan een zaalbed.
- Conservatief-liberaal. De VVD wil de taakstelling afschaffen en sobere flexwoningen gebruiken om azc's te ontlasten. Die woningen vragen bouwcapaciteit die ook voor andere woningzoekenden had kunnen worden ingezet.
- Nationaal-conservatief. De PVV wil geen voorrang, ook niet met urgentie, en schrapt de taakstelling zonder bouwplicht. BBB zet iedereen achteraan. FvD koppelt voorrang aan Nederlanders. JA21 zet apart in op Skaeve Huse. Statushouders blijven langer in opvang of op de wachtlijst. Andere zoekenden worden niet gepasseerd.

## 5. Partijen

Kabinet-Jetten (D66, VVD, CDA): de negen lopende maatregelen, inclusief de impuls vroegsignalering en de Wlz-pilots. Geen algeheel uitzetverbod.

SP: Housing First, wettelijke voorrang en een verbod op huisuitzetting zonder alternatief. GroenLinks-PvdA: 40 procent sociaal (alleen de toets), pilots, voorrang terug, uitzetting alleen bij criminele activiteiten. PvdD: standaard urgentie, financieel uitzetverbod, zelfredzaamheidscriterium weg, gratis slaapplaatsen. D66: steun aan het actieplan, geen apart instrument. Volt: begeleiding bij tijdelijke huisvesting (bouw bij `m-volt-tijdelijk`), 0,2 miljard voor de regeling aandachtsgroepen, briefadres, bredere urgentie. CDA: vrijwillige terugkeer. ChristenUnie: actieplan, einde slaapzalen, uitzetting bij betalingsachterstand voorkomen. SGP: actieplan aanscherpen, zonder onderdelen. VVD: taakstelling af en flex. PVV: geen voorrang, ook niet bij urgentie, en de taakstelling schrappen zonder flexbouw. BBB: iedereen achteraan. FvD: Nederlanders gaan voor. JA21: Skaeve Huse. DENK: huisvesting als recht, zonder procedure. 50PLUS: brede tehuizen, geen aparte wachtlijstregel.

Groep-Markuszower en Groep-Keijzer: geen eigen programma in deze run geopend. Geen standpunt verzonnen.

## 6. Kennislacunes en negatieve zoektocht

Gezocht via SearXNG (`https://search.lan/search?q=...&format=json`) en daarna geopend. Zoektermen onder meer: vroegsignalering 20 miljoen SZW begroting 2027, kamerstuk 24515 847, kamerstuk 29325 194 Wlz, Skaeve Huse Valente 2026D28091, Keuzes in Kaart Volt_287, gemeentefonds Wet versterking regie, briefadres dakloze mensen CBS, kosten maatschappelijke opvang, Regeling huisvesting aandachtsgroepen, COA kosten per bewoner 2025, statushouders wachten op huisvesting, begroting Asiel en Migratie 2027.

Geopend in eerdere herstelronde: begroting SZW 2027 (WON-1623), gemeentefonds-HTML en -PDF (WON-1601), Kamerbrief 2026D45927 en de bestuurlijke afspraken 2026D45928 (WON-1624 en WON-1625), Kamerbrief 2026D50682 (WON-1626), Valente-bijlage 2026D28091 (WON-1627), Keuzes in Kaart 2027-2030 (WON-1005), CBS-maatwerk briefadressen inclusief tabel 1 (WON-1628), CBS-longread verblijf en opvang (WON-1629), RHA-pagina (WON-1630), en de programma-pdf's van SP, PVV en Volt.

Geopend voor de opvangbesparing: financiële verantwoording COA 2025 (WON-1631), publieksjaarverslag COA 2025 (WON-1632), kamerstuk 19637 nr. 3383 (WON-1633), Meerjaren Productie Prognose 2026 (WON-1634) en opnieuw Keuzes in Kaart (WON-1005, Volt_287).

- Vroegsignalering. De eerdere schatting van 15 miljoen is vervangen door het bronbedrag van 20 miljoen. De 19,7 miljoen en de regel IBO Problematische schulden zijn dezelfde overboeking.
- Wlz-pilots. Geen euro in de brief van 12 oktober 2026. Geen raming gezet, om de Wlz-zorg niet naast `m-bw-integratie` te boeken.
- Skaeve Huse. Valente: 25.000 tot 35.000 euro voorzieningskosten per persoon per jaar. Locatiekosten niet inbegrepen. Geen aantal in het JA21-programma en geen KiK-fiche. Totaal onbekend. De genoemde besparing is niet afgetrokken.
- Gratis slaapplaatsen, brede tehuizen, zelfredzaamheidscriterium. Valente noemt opvang in de orde van 65.000 tot 70.000 euro per persoon per jaar. De CBS-longread noemt bestaande Wmo-uitgaven van 1,6 miljard euro in 2025, grotendeels de sfeer van beschermd wonen na de verschuiving naar de Wlz. Geen volume voor de voorstellen. Die 1,6 miljard wordt niet naast `m-bw-integratie` of `m-dumo-opvang` geboekt. Totalen onbekend.
- Flex. `m-flex-transformatie` in woningbouw-aanbod prijst de stimuleringsregeling (20.000 euro per woning, tekst cumulatief 179 miljoen). Coalitie en VVD noemen geen extra aantal. Die bouwmiddelen worden hier niet herhaald. Extra volume blijft onbekend.
- Briefadres. Uitvoering 8 miljoen, band 4 tot 16, blijft de maatschappelijke kosten. CBS-tabel 1, 2024: 4.400 personen in het bijstandregister van dakloze mensen, 86 procent met een briefadres. Die tabel telt mensen die al in het bijstandsregister staan. Het Volt-programma geeft geen aantal voor wie nu geen uitkering krijgt omdat een adres ontbreekt. Het budgettaire totaal, uitvoering plus nieuwe overdrachten, is daarom onbekend (`kostenStatus` onbekend, `mlnPerJaar` null). De 8 miljoen blijft herkenbaar als uitvoeringsdeel.
- Huisvestingstaakstelling. Netto -396 miljoen euro per jaar, band -804 tot -186, geschat. Uitvoering 8 (band 4 tot 16) min 404 miljoen opvangbesparing. Volume: achterstand 12.105 personen op 1 januari 2025 (WON-1633). Eind 2025 bijna 19.000 statushouders in de COA-opvang, waarvan bijna twee derde langer dan 14 weken (WON-1631). Prijs: 33.400 euro per reguliere bewoner per jaar in 2025 (WON-1632). Aanname: die achterstand is een structureel plaatsjaar op de horizon 2030-2035. De MPP loopt tot en met 2030 (WON-1634) en noemt geen eindjaar. 2035 is gelijk verondersteld. Bijstand na uitstroom is in de kamerbrief genoemd en niet in euro's afgetrokken. `m-taak-af-pvv` is 0, omdat die rij hetzelfde is als het schrappen.
- EU-post. 13 miljoen alleen in 2026-2028. Het veld is nu het horizonbedrag 0, niet meer 13. Geen verlenging gevonden. De band is 0 tot 0.
- Wet regie. 59,172 miljoen is ongeveer 56 miljoen VRO plus 3 miljoen VWS, niet een afronding van 56,2. Geen tweede boeking.
- SGP en DENK. Geen invulling en, voor zover zij niet of zonder deze fiche in Keuzes in Kaart staan, geen orde. Onbekend blijft.
- Finland, pagina van het ministerie (ym.fi): in de eerste ronde niet leesbaar. De gebruikte bron blijft Varke.
- Groep-Markuszower en Groep-Keijzer: geen programma geopend.

Schattingen die een aanname zijn, geen bron: uitvoering van urgentie en wachtlijstwijzigingen (enkele miljoenen); de uitvoering van de taakstelling (8, band 4 tot 16) en de toerekening van de opvangachterstand als een structureel plaatsjaar (netto -396, band -804 tot -186); ombouw van slaapzalen (40, band 20 tot 80); Finse toepassing (30, band 15 tot 60); terugkeerondersteuning (8, band 4 tot 16); gedeelde uitvoering van de uitzettingsbeperking op de PvdD-variant (10, band 5 tot 20), extra deel van CU en SP 0; toets 40 procent (5, band 2 tot 10), ook budgettair omdat de toets publiek is. Briefadresloketten: 8 miljoen uitvoering, budgettair totaal onbekend. De PVV-afschaffing zonder bouw heeft geen eigen bedrag.
