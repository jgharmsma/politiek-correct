# Inventaris Wonen: dakloosheid en toegang tot sociale huur

Status in `inventaris.json`: goedgekeurd. Methodiekversie: 1.14. Peildatum: 31 oktober 2026. Onderzoeker: pc-onderzoeker (modus inventaris, herziening onder methodiek 1.12, 9 november 2026, herstel na `inventaris.toets-3.md` en na `inventaris.toets-4.md` op 10 november 2026, herstel na `dossier.toets-3.md` op 10 november 2026). Horizonboeking: kosten en budgettair zijn het gemiddelde van 2030 en 2035. Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's WON-1601 tot en met WON-1634, WON-1005, en WON-V112-DAK-001 en hoger). Samenvoegen met `../bronnen.json` blijft bij de hoofdagent.

Afbakening: dakloosheid, maatschappelijke opvang, beschermd wonen, vroegsignalering, huisuitzetting, urgentie en de wachtlijst of voorrang bij sociale huur, inclusief de huisvestingstaakstelling voor vergunninghouders. Huurprijs, huurtoeslag, WWS, inkomensgrens en vermogenstoets staan in `../betaalbaarheid-huur/`. Bouwvolume, de 30-procentmix, flextransformatie en de uitvoering van de Wet versterking regie volkshuisvesting staan in `../woningbouw-aanbod/`. Verkoopregels van corporaties ook. Dit bestand herhaalt die instrumenten niet en noemt de overlap met hun ID.

Kosten volgens methodiek 4.4 en 1.14. Elk van de 43 maatregelen heeft twee velden, in miljoen euro per jaar (positief = kost geld):

- `budgettair`: effect op de publieke begroting, inclusief uitvoering door gemeenten en extra uitgaven aan toeslagen en uitkeringen. Die overdrachten tellen hier wel mee. Een woning die van de ene zoeker naar de andere gaat, en huurderving, zijn geen begrotingspost.
- `kosten`: maatschappelijke kosten. Uitgaven aan opvang, begeleiding en uitvoering, min alleen besparingen die een bron noemt. Toeslagen en uitkeringen tellen hier niet. Een herverdeling van de bestaande voorraad is geen kostenpost.

`kosten.kostenStatus`: `bron` of `geschat`. `onbekend` is onder 1.12 niet toegestaan. Een schatting is gezet nadat begroting, kamerstuk, programma of Keuzes in Kaart geen bruikbaar totaal gaf. Bij een bekend volume en een geschatte prijs is de band hoogstens de helft tot minstens het dubbele. Bij een geschat volume is de band hoogstens een kwart tot minstens vier keer, zolang de grenzen hetzelfde teken hebben. Waar de netto kosten door nul gaan (begeleiding min een besparing die de bron noemt), is de band het scenario zonder besparing tot het scenario waarin iedereen een dure opvangplaats verlaat. Een veelvoud van een netto rond nul is dan geen band. Elke aanname staat in de toelichting. Het veld `toelichting` is een toevoeging op het formaat in `onderzoek/README.md`.

`kosten` en `budgettair` zijn het gemiddelde jaarbedrag van 2030 en 2035 (H11.53). De band is onzekerheid, geen kaspad. Een regeling die voor 2030 afloopt, staat op de horizon op 0, tenzij de voortzetting in dezelfde maatregel zit. Een vlakke meerjarenraming tot en met 2031 zonder afloop (opvang, actieplan, beschermd wonen) blijft op dat niveau in 2035. Een KiK-fiche met één bedrag en zonder afwijkend jaar na 2030 (Volt_287) houdt dat bedrag in beide horizonjaren. Een structureel begrotingsbedrag (vroegsignalering, 20 miljoen) ook. Geschatte uitvoeringsbedragen zijn structurele jaarbedragen; hun band is de onzekerheid. Een uurprijs in de schattingen van 9 november 2026 is 50 euro: 80.000 euro per fte-jaar gedeeld door 1.600 uur. Dat is een aanname, geen citaat.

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

**Wlz-pilots (WON-1626, Kamerstuk 29325, nr. 194, 12 oktober 2026).** Tien regio's werken aan passende woonzorg voor dakloze mensen met een Wlz-indicatie. De opbrengst is een set landelijke toolkits. Het doel van de brief is de toeleiding naar passende woonzorg. `m-wlz-pilots` heeft daarom `doelBuitenSubthema` thema zorg (H11.54) en blijft in de scoring bevroren op het huidige beleid. De markering rust op die werking, niet op een claim dat meer dan de helft van de geboekte 2 miljoen zorg is. Het geboekte bedrag is alleen coördinatie: 10 regio's maal 2 fte plus 5 fte landelijk. De 25 fte is een aanname, de tien regio's komen uit de brief. 25 maal 80.000 euro is 2 miljoen euro per jaar, band 1 tot 4. De Wlz-zorgbegroting staat niet in dit veld en niet nog eens naast `m-bw-integratie`.

**Wet en taakstelling.** De Wet versterking regie is grotendeels op 1 juli 2026 in werking getreden (WON-1603). Elke gemeenteraad moet een urgentieregeling vaststellen. Dat tijdstip wordt naar verwachting 1 januari 2028. Het amendement voegt gezinnen met minderjarige kinderen zonder vaste verblijfplaats toe (WON-1605, `m-urgentie-wet`). De extra toets van die categorie is geschat. De 74 miljoen van `m-wet-regie` niet nog eens.

De huisvestingstaakstelling op grond van artikel 29 Huisvestingswet 2014 is voor 1 januari 2027 tot en met 30 juni 2027 12.250 personen. De taakstelling 2026-II blijft 16.300 (WON-1604, `m-taakstelling`). De kosten zijn uitvoering min opvangbesparing: netto -396 miljoen euro per jaar, band -804 tot -186. De besparing is 12.105 wachtende statushouders (1 januari 2025, WON-1633) maal 33.400 euro reguliere opvang per bewoner per jaar in 2025 (WON-1632), afgerond 404 miljoen. De uitvoering van 8 miljoen blijft daarin.

**Coalitieakkoord 30 januari 2026 (WON-1606).** Voorrang voor statushouders bij sociale huur knelt. Zolang er geen alternatief is, bepalen gemeenten de voorrang. Zodra dat alternatief er is, is voorrang niet langer wettelijk mogelijk (`m-voorrang-tot-flex`). De geprijsde flexregeling staat in woningbouw-aanbod als `m-flex-transformatie` en wordt hier niet opnieuw geboekt. Het bedrag hier is een scenario voor sociaal beheer op 12.000 extra woningen: 6.000 euro per woning, eenmalig, gedeeld door 10 jaar, afgerond 7 miljoen euro per jaar, band 1,7 tot 28. Die 6.000 euro is het beheerdeel binnen het maximum van 14.000 euro per woning. Het deel dat buiten dit veld blijft is 8.000 euro, niet nog eens 14.000.

## 2. Kandidaatmaatregelen

43 maatregelen, waarvan 9 huidig beleid. Herkomst: kabinet, vijftien verkiezingsprogramma's van partijen met zetels (DNPP), Keuzes in Kaart, Finland, en onder 1.12 twee Europese instrumenten plus twee aanbevelingen uit evaluatie en advies. Onder 1.14 komen daar Housing First uit aanbeveling 9c en de meldplicht bij dreigende huisuitzetting bij. D66 steunt het bestaande actieplan en heeft geen apart instrument.

| ID | Maatregel | Herkomst | Huidig | Kwadrant | Budgettair mln/jaar | Kosten mln/jaar |
|---|---|---|---|---|---|---|
| `m-dumo-opvang` | Decentralisatie-uitkering maatschappelijke opvang | Kabinet | ja | overheid / behoudend | 385 | 385, bron |
| `m-nad-55` | Nationaal Actieplan Dakloosheid | Kabinet | ja | overheid / vernieuwend | 55 | 55, bron |
| `m-bw-integratie` | Integratie-uitkering beschermd wonen | Kabinet | ja | overheid / behoudend | 2010 | 2010, bron |
| `m-wlz-pilots` | Pilots Wlz-woonzorg dakloze mensen | Kabinet | ja | overheid / vernieuwend | 2 (1 tot 4) | 2 (1 tot 4), geschat, doel buiten subthema zorg. Bezetting van 25 fte is een aanname |
| `m-eu-opvang-13` | Opvang niet-rechthebbende dakloze EU-burgers | Kabinet | ja | overheid / behoudend | 0 (2026-2028 was 13) | 0, bron |
| `m-urgentie-wet` | Verplichte urgentieregeling, inclusief dakloze gezinnen | Kabinet | ja | overheid / vernieuwend | 6 (3 tot 12) | 6 (3 tot 12), geschat |
| `m-taakstelling` | Huisvestingstaakstelling vergunninghouders | Kabinet | ja | overheid / behoudend | -396 (-804 tot -186) | -396 (-804 tot -186), geschat |
| `m-voorrang-tot-flex` | Voorrang tot er flexhuisvesting is | Kabinet | ja | midden / vernieuwend | 7 (1,7 tot 28) | 7 (1,7 tot 28), geschat |
| `m-vroegsignalering` | Vroegsignalering vaste lasten, impuls 20 miljoen | Kabinet | ja | overheid / behoudend | 20 | 20, bron |
| `m-voorrang-daklozen-sp` | Voorrang alle dakloze mensen op sociale huur | SP | nee | overheid / vernieuwend | -49,2 (-437,88 tot 462,48) | -49,2 (-437,88 tot 462,48), geschat, 8.200 personen maal 14.100 min 20.100 |
| `m-uitzetting-crimineel-gl` | Uitzetting alleen nog bij criminele activiteiten | GroenLinks-PvdA | nee | overheid / vernieuwend | 10 (5 tot 20) | 10 (5 tot 20), geschat |
| `m-uitzetting-financieel-pvdd` | Verbod op uitzetting om financiële redenen | PvdD | nee | overheid / vernieuwend | 10 (5 tot 20) | 10 (5 tot 20), geschat |
| `m-uitzetting-alternatief-sp` | Verbod op huisuitzetting zonder alternatief | SP | nee | overheid / vernieuwend | 0 | 0, geschat, extra deel |
| `m-urgentie-pvdd` | Standaard urgentieverklaring | PvdD | nee | overheid / vernieuwend | 6 (3 tot 12) | 6 (3 tot 12), geschat |
| `m-zelfredzaamheid-pvdd` | Zelfredzaamheidscriterium afschaffen | PvdD | nee | overheid / vernieuwend | 68 (17 tot 272) | 68 (17 tot 272), geschat |
| `m-slaapplekken-pvdd` | Gratis slaapplaatsen in elke gemeente | PvdD | nee | overheid / behoudend | 27 (6,7 tot 108) | 27 (6,7 tot 108), geschat |
| `m-slaapzalen-cu` | Einde aan slaapzalen | ChristenUnie | nee | overheid / vernieuwend | 40 (20 tot 80) | 40 (20 tot 80), geschat |
| `m-uitzetting-cu` | Uitzetting bij betalingsachterstand voorkomen | ChristenUnie | nee | overheid / vernieuwend | 0 | 0, geschat, extra deel |
| `m-40-sociaal-gl` | Minstens 40 procent sociaal per project | GroenLinks-PvdA | nee | overheid / midden | 5 (2 tot 10) | 5 (2 tot 10), geschat |
| `m-pilots-gemeente-gl` | Pilots grotere gemeentelijke rol | GroenLinks-PvdA | nee | overheid / vernieuwend | 3,2 (0,8 tot 12,8) | 3,2 (0,8 tot 12,8), geschat |
| `m-voorrang-terug-gl` | Aanscherpingen voorrang statushouders terug | GroenLinks-PvdA | nee | overheid / behoudend | 4 (2 tot 8) | 4 (2 tot 8), geschat |
| `m-taak-af-vvd` | Taakstelling af, verbod voorrang, sobere flex | VVD | nee | markt / vernieuwend | 16,8 (4,2 tot 67,2) | 16,8 (4,2 tot 67,2), geschat |
| `m-taak-af-pvv` | Taakstelling af, zonder flexbouw | PVV | nee | markt / behoudend | 0 | 0, zelfde als schrappen van de taakstelling |
| `m-voorrang-pvv` | Geen voorrang, ook niet met urgentie | PVV | nee | markt / vernieuwend | 4 (2 tot 8) | 4 (2 tot 8), geschat |
| `m-wachtlijst-bbb` | Iedereen achteraan, ook statushouders | BBB | nee | markt / behoudend | 4 (2 tot 8) | 4 (2 tot 8), geschat |
| `m-voorrang-fvd` | Geen voorrang, Nederlanders gaan voor | FvD | nee | overheid / vernieuwend | 4 (2 tot 8) | 4 (2 tot 8), geschat |
| `m-skaev-ja21` | Extra Skaeve Huse | JA21 | nee | midden / vernieuwend | -25 (-32,5 tot 60) | -25 (-32,5 tot 60), geschat, netto na de besparing die Valente noemt |
| `m-tijdelijk-volt` | Begeleiding bij tijdelijke huisvesting, zonder bouwpost | Volt | nee | midden / vernieuwend | 8,1 (-106,8 tot 112,8) | 8,1 (-106,8 tot 112,8), geschat, netto na de helft van de opvangbesparing |
| `m-rha-volt` | Regeling huisvesting aandachtsgroepen, plus 0,2 miljard | Volt, KiK | nee | overheid / vernieuwend | 200 | 200, bron |
| `m-briefadres-volt` | Briefadres en loketten | Volt | nee | overheid / vernieuwend | 25 (6 tot 100) | 8 (4 tot 16), geschat |
| `m-urgentie-volt` | Bredere urgentie, inclusief statushouders | Volt | nee | overheid / vernieuwend | 6 (3 tot 12) | 6 (3 tot 12), geschat |
| `m-terugkeer-cda` | Vrijwillige terugkeer werkloze arbeidsmigranten | CDA | nee | overheid / behoudend | 8 (4 tot 16) | 8 (4 tot 16), geschat |
| `m-nad-aanscherpen-sgp` | Actieplan aanscherpen, zonder invulling | SGP | nee | overheid / behoudend | 14 (3,5 tot 56) | 14 (3,5 tot 56), geschat |
| `m-tehuizen-50plus` | Brede tehuizen, onder meer voor daklozen | 50PLUS | nee | overheid / behoudend | 14 (3,5 tot 56) | 14 (3,5 tot 56), geschat, alleen het dakloze deel |
| `m-fi-huurcontract` | Tijdelijke opvang naar huurcontract, Finland | Finland | nee | overheid / vernieuwend | -12 (-106,8 tot 112,8) | -12 (-106,8 tot 112,8), geschat, netto na opvangbesparing |
| `m-recht-huisvesting-denk` | Huisvesting als fundamenteel recht | DENK | nee | overheid / vernieuwend | 7 (1,7 tot 28) | 7 (1,7 tot 28), geschat |
| `m-fr-chez-soi` | Verspreide huurwoningen met begeleidend team | Frankrijk | nee | overheid / vernieuwend | -12 (-106,8 tot 112,8) | -12 (-106,8 tot 112,8), geschat, netto na opvangbesparing |
| `m-no-ambulant` | Gemeentewoning met ambulante begeleiding | Noorwegen | nee | midden / vernieuwend | 12,15 (-160,2 tot 169,2) | 12,15 (-160,2 tot 169,2), geschat, netto na de helft van de opvangbesparing |
| `m-uitstroom-garantie` | Geen uitstroom zonder woning en begeleiding | RVS | nee | overheid / behoudend | 6,075 (-80,1 tot 84,6) | 6,075 (-80,1 tot 84,6), geschat, netto na de helft van de opvangbesparing |
| `m-quotum-daklozen` | Wettelijke quotumregeling voor dakloze mensen | RVS | nee | overheid / behoudend | -12,12 (-226,2 tot 297,24) | -12,12 (-226,2 tot 297,24), geschat, uitvoering plus 4.300 maal 14.100 min 20.100 |
| `m-delen-hospita` | Hospita, onder de pannen en kamers met aandacht | Evaluatie NAD | nee | markt / behoudend | -7,7 (-122,6 tot 49,6) | -9,7 (-124,6 tot 41,6), geschat, netto na opvangbesparing |
| `m-housing-first` | Housing First met intensieve begeleiding | Evaluatie NAD | nee | overheid / vernieuwend | -12 (-106,8 tot 112,8) | -12 (-106,8 tot 112,8), geschat, scenario 2.000 personen |
| `m-meldplicht-uitzetting` | Wettelijke meldplicht bij dreigende huisuitzetting | RVS | nee | overheid / behoudend | 0,92 (0,23 tot 3,68) | 0,92 (0,23 tot 3,68), geschat, 4.600 meldingen maal 4 uur |

### Kwadranten

- Markt en behoudend: `m-wachtlijst-bbb`, `m-taak-af-pvv`, `m-delen-hospita` (3).
- Markt en vernieuwend: `m-taak-af-vvd`, `m-voorrang-pvv` (2).
- Overheid en behoudend: opvang, beschermd wonen, EU-opvang, taakstelling, vroegsignalering, voorrang terug, terugkeer, SGP, tehuizen, slaapplekken, uitstroomgarantie, quotumregeling, meldplicht huisuitzetting (13).
- Overheid en vernieuwend: actieplan, Wlz-pilots, urgentie- en uitzettingsvarianten, pilots, FvD, RHA, briefadres, Finland, DENK, zelfredzaamheid, Franse verspreide huur, Housing First uit aanbeveling 9c (20).
- Midden en vernieuwend: coalitiepad flex, Skaeve Huse, begeleiding tijdelijke huisvesting Volt, Noorse ambulante gemeentewoning (4).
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

De PVV schrapt de taakstelling zonder iets erbij. Dat is `zelfdeAlsSchrappen` naar `m-taakstelling` (H11.52d). Het bedrag op die rij is 0. De VVD koppelt afschaffing aan sobere flexwoningen en blijft een aparte maatregel (`m-taak-af-vvd`). Het bedrag is de publieke bijdrage voor een extra voorraad: maximaal 14.000 euro per woning inclusief het beheerdeel, 16,8 miljoen euro per jaar, band 4,2 tot 67,2. Niet 14.000 plus 6.000. Het verlies van de opvangbesparing zit in het schrappen van `m-taakstelling`, niet in deze rij. De al geboekte stimuleringsregeling blijft bij `m-flex-transformatie`.

## 3. Pakketten

Twaalf pakketten, waarvan twee expertpakketten (`p-expert-1` en `p-expert-2`). Methodiek 6.1 noemt 5 tot 10 vooraf samengestelde pakketten. De tien pakketten van voor de herziening onder 1.12 zaten daar al boven. Methodiek 5.1 staat er expertpakketten bij, als een bron de set zelf voorstelt. `p-expert-3` en `p-expert-4` zijn geschrapt, omdat de bronnen geen samenhangend pakket voorstellen. Onder 1.12 heeft geen maatregel nog onbekende maatschappelijke kosten. Een maatregel met `doelBuitenSubthema` blijft in de scoring bevroren op het huidige beleid (H11.54): `m-bw-integratie` en `m-wlz-pilots`. `m-tehuizen-50plus` heeft die markering niet meer. Conflicten zitten niet in hetzelfde pakket. De namen van de expertbronnen staan alleen in de toelichting van het pakket, niet in het latere sjabloon.

| ID | Inhoud |
|---|---|
| `p-huidig` | De negen maatregelen met `onderdeelHuidigBeleid`, inclusief `m-wlz-pilots`. Gelijk aan `huidigBeleid.maatregelIds`. |
| `p-wonen-eerst` | Actieplan, voorrang alle dakloze mensen (SP), briefadres (Volt), vroegsignalering. De Volt-bouwpost blijft bij `m-volt-tijdelijk`. |
| `p-opvang` | Opvang, beschermd wonen, EU-post, Skaeve Huse, gratis slaapplaatsen. Skaeve Huse en de slaapplaatsen hebben een geschat bedrag en kunnen aan staan. Beschermd wonen blijft bevroren vanwege een doel buiten dit subthema. |
| `p-wachtrij-bbb` | Gelijke wachtrij, taakstelling blijft, vroegsignalering. |
| `p-taak-af-vvd` | Taakstelling en voorrang weg, plus vroegsignalering. De lopende taakstelling zit er niet bij. `m-taak-af-pvv` zit er niet bij. |
| `p-voorrang-pvv` | Geen voorrang, ook niet bij urgentie, plus vroegsignalering. |
| `p-voorrang-behouden` | Aanscherpingen terug, taakstelling, 40 procent sociaal, actieplan, bredere urgentie Volt. |
| `p-uitzetting` | Alleen de GL-variant, plus vroegsignalering en de wettelijke urgentie. Niet de PvdD-variant en niet `m-uitzetting-alternatief-sp`. |
| `p-finland` | Finse overgang naar huurcontracten, actieplan, briefadres. Niet samen met de slaapzaalombouw. |
| `p-cu-slaapzalen` | Slaapzalen afbouwen bovenop de bestaande opvang en het actieplan. De 40 miljoen is extra, de 385 miljoen blijft de basis. |
| `p-expert-1` | Aanbeveling 9 van de evaluatie Nationaal Actieplan Dakloosheid (Significant Public, 2025): actieplan, vroegsignalering, wettelijke urgentie, Skaeve Huse (`m-skaev-ja21`, kosten uit JA21 en Valente), Housing First (`m-housing-first`) en hospita en kamers met aandacht. 9a wordt gedekt door het bestaande actieplanbudget, niet door een eigen bedrag. Geen Volt-briefadresloketten en geen Finse of Franse huurcontracten. |
| `p-expert-2` | Advies Herstel begint met een huis (Raad voor Volksgezondheid en Samenleving, 2020): zelfredzaamheidscriterium, recht op huisvesting, vroegsignalering, uitstroomgarantie, de wettelijke quotumregeling, voorkomen van ontruiming bij huurachterstand (`m-uitzetting-cu`, kosten uit de ChristenUnie-formulering) en de meldplicht (`m-meldplicht-uitzetting`). Geen voorrang bij de toewijzing. |

Niet in een pakket, wel scorebaar: `m-rha-volt`, `m-uitzetting-alternatief-sp`, `m-pilots-gemeente-gl`, `m-nad-aanscherpen-sgp`, `m-tehuizen-50plus`, `m-fr-chez-soi`, `m-no-ambulant`, terugkeer CDA, FvD-voorrang en PvdD-urgentie. `m-uitzetting-cu` staat in `p-expert-2`. `m-tehuizen-50plus` is scorebaar: het geboekte bedrag is het dakloze deel, en de zin staat in het hoofdstuk Wonen en bouwen. `m-fr-chez-soi` en `m-no-ambulant` staan niet in een expertpakket, omdat geen bron die twee als set voorstelt. Het recht op huisvesting en het zelfredzaamheidscriterium zitten in `p-expert-2`. `m-taak-af-pvv` wordt niet apart doorgerekend: de herkomst hoort bij het schrappen van `m-taakstelling`. Uitzettingsvarianten niet stapelen op `p-uitzetting`. De gedeelde uitvoering staat bij de PvdD-variant. Vaste conflicten en varianten staan in de tabel onder Herstel na dossier.toets-3. De Finse overgang naar huurcontracten, de Franse verspreide huur, de Noorse ambulante woning, de uitstroomgarantie en de Volt-begeleiding gebruiken dezelfde rekeneenheid voor begeleiding. Het opvangdeel hangt aan `m-dumo-opvang`. Finland en Frankrijk rekenen de volle 20.100 euro, omdat de bron een langdurige of complexe groep noemt. Noorwegen, Volt en de uitstroomgarantie rekenen de helft. De quotumregeling zit in `p-expert-2` en boekt uitvoering plus begeleiding voor 4.300 personen. De Finse overgang en het einde aan slaapzalen zijn een vast conflict. `m-zelfredzaamheid-pvdd` (scenario 1.000 plaatsen) staat in `p-expert-2`. `m-slaapplekken-pvdd` (scenario 1.710 plaatsen) staat in `p-opvang`. De volumes overlappen. Dezelfde persoon hoort niet in beide.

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
- Wlz-pilots. Geen euro in de brief van 12 oktober 2026. Onder 1.12 is de coördinatie geschat op 2 miljoen euro per jaar, band 1 tot 4. De 25 fte is een aanname, de tien regio's komen uit de brief. De Wlz-zorg staat er niet in. `doelBuitenSubthema` thema zorg, omdat de werking toeleiding naar woonzorg is. Niet omdat meer dan de helft van deze 2 miljoen een zorgtraject zou zijn.
- Skaeve Huse. Valente: 25.000 tot 35.000 euro voorzieningskosten per persoon per jaar, en een netto besparing van 35.000 tot 65.000 euro. Locatiekosten niet inbegrepen. Scenario 500 plaatsen maal -50.000 euro is -25 miljoen euro per jaar, band -32,5 tot 60. De 35.000 tot 65.000 is al netto en is niet nog eens van de 30.000 afgetrokken.
- Zelfredzaamheidscriterium. Scenario 1.000 extra plaatsen maal 67.500 euro is 68 miljoen euro per jaar, band 17 tot 272. De 67.500 euro is het midden van 65.000 tot 70.000.
- Gratis slaapplekken. Scenario 5 plaatsen per gemeente, 342 gemeenten, 1 fte per 5 plaatsen. 27 miljoen euro per jaar, band 6,7 tot 108. De 24-uursband van 65.000 tot 70.000 euro is niet gebruikt.
- Brede tehuizen. Geen `doelBuitenSubthema`. De zin staat op pagina 7 in hoofdstuk 2. Wonen en bouwen, niet in gezondheidszorg en niet op pagina 26. Alleen een dakloos deel: 200 plaatsen maal 67.500 euro, 14 miljoen euro per jaar, band 3,5 tot 56. De 1,6 miljard Wmo-uitgaven uit de CBS-longread blijven buiten dit veld. Het geboekte geld is het deel dat dit kader meet.
- Flex. `m-flex-transformatie` in woningbouw-aanbod blijft de bestaande stimuleringsregeling. `m-voorrang-tot-flex` boekt alleen sociaal beheer: 7 miljoen, band 1,7 tot 28. De 6.000 euro is een deel van het maximum van 14.000 euro. Het investeringsdeel buiten dit veld is 8.000 euro. `m-taak-af-vvd` boekt het hele maximum van 14.000 euro per woning, niet 20.000: 16,8 miljoen, band 4,2 tot 67,2.
- Briefadres. Maatschappelijke kosten blijven 8 miljoen, band 4 tot 16. Budgettair: scenario 1.000 extra rechthebbenden maal 16.818 euro bijstand plus 8 miljoen uitvoering is 25 miljoen, band 6 tot 100. De mensen die al in het bijstandsregister staan, zijn geen nieuwe overdracht.
- Huisvestingstaakstelling. Netto -396 miljoen euro per jaar, band -804 tot -186, geschat. Uitvoering 8 (band 4 tot 16) min 404 miljoen opvangbesparing. Volume: achterstand 12.105 personen op 1 januari 2025 (WON-1633). Eind 2025 bijna 19.000 statushouders in de COA-opvang, waarvan bijna twee derde langer dan 14 weken (WON-1631). Prijs: 33.400 euro per reguliere bewoner per jaar in 2025 (WON-1632). Aanname: die achterstand is een structureel plaatsjaar op de horizon 2030-2035. De MPP loopt tot en met 2030 (WON-1634) en noemt geen eindjaar. 2035 is gelijk verondersteld. Bijstand na uitstroom is in de kamerbrief genoemd en niet in euro's afgetrokken. `m-taak-af-pvv` is 0, omdat die rij hetzelfde is als het schrappen.
- EU-post. 13 miljoen alleen in 2026-2028. Het veld is nu het horizonbedrag 0, niet meer 13. Geen verlenging gevonden. De band is 0 tot 0.
- Wet regie. 59,172 miljoen is ongeveer 56 miljoen VRO plus 3 miljoen VWS, niet een afronding van 56,2. Geen tweede boeking.
- SGP. Geen invulling in het programma. Scenario: een kwart extra bovenop de 55 miljoen, 14 miljoen euro per jaar, band 3,5 tot 56. De 55 miljoen blijft bij `m-nad-55`.
- DENK. Geen procedure. Het bedrag is uitvoering, een kwart fte per gemeente, 7 miljoen euro per jaar, band 1,7 tot 28. De woning zelf is herverdeling. Geen `doelBuitenSubthema`: toegang tot een woning meet dit kader.
- GroenLinks-PvdA-pilots. Scenario tien pilots van 4 fte, 3,2 miljoen euro per jaar, band 0,8 tot 12,8. Geen woningaankoop in het midden.
- Volt-begeleiding. De bouw blijft bij `m-volt-tijdelijk`. Bruto 2.000 maal 14.100 euro is 28,2 miljoen. De groep is gemengd, dus de opvangbesparing is de helft van 20.100 euro. Netto 8,1 miljoen euro per jaar, band -106,8 tot 112,8. Prijspeil van de 14.100 euro is maart 2022.
- Finland, pagina van het ministerie (ym.fi): in de eerste ronde niet leesbaar. De gebruikte bron blijft Varke.
- Groep-Markuszower en Groep-Keijzer: geen programma geopend.

Schattingen die een aanname zijn, geen bron: uitvoering van urgentie en wachtlijstwijzigingen (enkele miljoenen); de uitvoering van de taakstelling (8, band 4 tot 16) en de toerekening van de opvangachterstand als een structureel plaatsjaar (netto -396, band -804 tot -186); ombouw van slaapzalen (40, band 20 tot 80); Finse toepassing (netto -12, band -106,8 tot 112,8, volume 2.000); terugkeerondersteuning (8, band 4 tot 16); gedeelde uitvoering van de uitzettingsbeperking op de PvdD-variant (10, band 5 tot 20), extra deel van CU en SP 0; toets 40 procent (5, band 2 tot 10), ook budgettair omdat de toets publiek is; quotumregeling (14, band 3,5 tot 56, half fte per gemeente). Briefadresloketten: 8 miljoen uitvoering. De PVV-afschaffing zonder bouw heeft geen eigen bedrag. De schattingen van 9 november 2026 staan in paragraaf 7. De herberekening van 10 november 2026 staat in de sectie na toets-4.

SearXNG (`https://search.lan/search`) gaf op 9 november 2026 geen bruikbare treffers (zoekmachines opgeschort of een captcha). De nieuwe bronnen zijn daarom rechtstreeks geopend.

## 7. Schattingen onder methodiek 1.12

Volumes die een programma niet noemt, zijn een benoemd scenario. De band is dan een kwart tot vier keer. Een bekend aantal (tien Wlz-regio's, 342 gemeenten als grondtal) met een geschatte prijs heeft een smallere band alleen bij de Wlz-coördinatie, omdat daar het aantal regio's in de bron staat en de fte de prijs is. Bij het recht en de slaapplekken is het aantal zaken of plaatsen per gemeente zelf het scenario, dus de brede band.

| ID | Volume | Eenheidsprijs | Bedrag (band), mln/jaar |
|---|---|---|---|
| `m-wlz-pilots` | 10 regio's bekend, 25 fte geschat | 80.000 euro per fte-jaar | 2 (1 tot 4). Doel buiten subthema vanwege de werking: toeleiding naar Wlz-zorg. |
| `m-voorrang-tot-flex` | scenario 12.000 woningen | 600 euro per jaar (6.000 euro beheer / 10 jaar) | 7 (1,7 tot 28). De 6.000 is deel van 14.000. Buiten dit veld: 8.000 investering. |
| `m-pilots-gemeente-gl` | scenario 10 pilots, 4 fte | 80.000 euro per fte-jaar | 3,2 (0,8 tot 12,8). |
| `m-taak-af-vvd` | scenario 12.000 woningen | 1.400 euro per jaar (14.000 euro / 10 jaar) | 16,8 (4,2 tot 67,2). Niet 20.000 per woning. |
| `m-skaev-ja21` | scenario 500 personen | netto -50.000 euro (midden van 35.000 tot 65.000 besparing) | -25 (-32,5 tot 60). De 25.000 tot 35.000 is de bruto prijs, niet nog eens afgetrokken. |
| `m-tijdelijk-volt` | scenario 2.000 personen | 14.100 min de helft van 20.100 euro | 8,1 (-106,8 tot 112,8). Geen bouwpost. Prijspeil 2022. Gemengde groep. |
| `m-fi-huurcontract` | scenario 2.000 personen | 14.100 min 20.100 euro | -12 (-106,8 tot 112,8). Langdurige dakloosheid, volle besparing. De Finse 3.000 zijn geen Nederlands volume. |
| `m-no-ambulant` | scenario 3.000 personen | 14.100 min de helft van 20.100 euro | 12,15 (-160,2 tot 169,2). Verbreid ambulant aanbod, niet het ACT-team. |
| `m-uitstroom-garantie` | scenario 1.500 personen | 14.100 min de helft van 20.100 euro | 6,075 (-80,1 tot 84,6). Uitstroom uit een instelling, niet de oorspronkelijke MKBA-groep. |
| `m-quotum-daklozen` | 342 gemeenten maal 0,5 fte, plus scenario 4.300 personen | 80.000 euro per fte-jaar, plus 14.100 min 20.100 euro | -12,12 (-226,2 tot 297,24). Uitvoering 13,68 blijft. Begeleiding en opvangbesparing komen erbij. |
| `m-nad-aanscherpen-sgp` | scenario: kwart van 55 miljoen | de bestaande uitkering als grondslag | 14 (3,5 tot 56). |
| `m-tehuizen-50plus` | scenario 200 dakloze plaatsen | 67.500 euro per jaar | 14 (3,5 tot 56). Geen doel buiten subthema. |
| `m-recht-huisvesting-denk` | 342 gemeenten, scenario 0,25 fte | 80.000 euro per fte-jaar | 7 (1,7 tot 28). |
| `m-zelfredzaamheid-pvdd` | scenario 1.000 extra plaatsen | 67.500 euro per jaar | 68 (17 tot 272). |
| `m-slaapplekken-pvdd` | scenario 1.710 plaatsen | 16.000 euro per plaats | 27 (6,7 tot 108). |
| `m-briefadres-volt` | scenario 1.000 extra uitkeringen | 16.818 euro plus 8 miljoen uitvoering | budgettair 25 (6 tot 100). Kosten blijven 8 (4 tot 16). |

`m-recht-huisvesting-denk`, `m-zelfredzaamheid-pvdd`, `m-skaev-ja21`, `m-slaapplekken-pvdd`, `m-pilots-gemeente-gl`, `m-nad-aanscherpen-sgp`, `m-voorrang-tot-flex`, `m-taak-af-vvd`, `m-tijdelijk-volt`, `m-tehuizen-50plus` en `m-quotum-daklozen` hebben geen `doelBuitenSubthema`. Hun hoofddoel, of het geboekte deel daarvan, is dakloosheid of de toegang tot een woning, en dat meet dit kader.

## 8. Nieuwe maatregelen, expertpakketten en afbouw

Nieuwe maatregelen onder 1.12, hoogstens tien, hier vijf. Onder 1.14 komen `m-housing-first` en `m-meldplicht-uitzetting` erbij. Die staan in de herstelsectie na `dossier.toets-3.md`. Stroming is de plek in het kwadrant, geen partijlabel in het latere sjabloon. Drie zitten in de hoek zorg en begeleiding (`m-fr-chez-soi`, `m-no-ambulant`, `m-uitstroom-garantie`). `m-delen-hospita` is markt en behoudend. `m-quotum-daklozen` is overheid en behoudend. Conservatief-liberaal, nationaal-conservatief en groen hebben in deze herziening geen nieuwe maatregel: die stromingen hadden al een steelman en meerdere maatregelen. Markt en vernieuwend heeft er nog steeds twee (`m-taak-af-vvd`, `m-voorrang-pvv`). De vier hoeken blijven gevuld.

- `m-fr-chez-soi`. Verspreide particuliere huur met een begeleidend team voor dakloze mensen met een ernstige psychische aandoening. Bron: Santé publique France, Un chez-soi d'abord (WON-V112-DAK-011). Stroming: overheid en vernieuwend. Bruto 2.000 maal 14.100 euro. Netto -6.000 euro per persoon, -12 miljoen, band -106,8 tot 112,8. Prijspeil 2022.
- `m-no-ambulant`. Gemeentewoning met ambulante begeleiding. Bron: NIBR voor Husbanken (WON-V112-DAK-010 en WON-V112-DAK-009). NIBR noemt geen euro. De besparing komt uit de MKBA, voor de helft, omdat het verbreide ambulante aanbod niet de complexe Housing First-groep is. Stroming: midden en vernieuwend. 3.000 maal 4.050 euro is 12,15 miljoen, band -160,2 tot 169,2. Geen startlening: die hoort bij de koopmarkt.
- `m-uitstroom-garantie`. Geen uitstroom uit een instelling zonder woning en begeleiding. Bron: Raad voor Volksgezondheid en Samenleving (WON-V112-DAK-008). De raad noemt geen euro. Stroming: overheid en behoudend. 1.500 maal 4.050 euro is 6,075 miljoen, band -80,1 tot 84,6. De helft van de opvangbesparing, omdat de groep een instelling verlaat en niet de oorspronkelijke MKBA-groep is. Extra opnamedagen hebben geen euro in de bron en zitten in de bovenkant.
- `m-quotum-daklozen`. Wettelijk verankerde quotumregeling. Bron: dezelfde raad (WON-V112-DAK-008). Stroming: overheid en behoudend. Onder 1.14: uitvoering 13,68 miljoen plus begeleiding 4.300 maal 14.100 euro min opvangbesparing 4.300 maal 20.100 euro. Netto -12,12 miljoen, band -226,2 tot 297,24. De bouw van de bufferzone blijft in woningbouw-aanbod. Geen voorrangsregel.
- `m-delen-hospita`. Hospita, Onder de Pannen en Kamers met Aandacht. Bron: evaluatie van Significant Public (WON-V112-DAK-006). Significant Public is een onderzoeksbureau in opdracht van VWS, geen adviesraad. Het formaat in `onderzoek/README.md` laat als herkomstsoort alleen kabinet, partij, adviesorgaan en buitenland toe. Daarom blijft de soort `adviesorgaan`. Stroming: markt en behoudend. Bruto 10,4 miljoen begeleiding. Aanname: de helft van de kamers vervangt opvang van 20.100 euro. Netto maatschappelijk -9,7 miljoen, band -124,6 tot 41,6. Budgettair -7,7 miljoen, inclusief een aangenomen vergoeding van 1.000 euro per kamer.

Een tweede Fins instrument is niet toegevoegd. De omzetting naar huurcontracten staat al als `m-fi-huurcontract`. Het SCP-rapport over solidariteit en wonen (2024) stelt geen pakket maatregelen tegen dakloosheid voor en is daarom geen expertpakket.

Afbouw (H11.55), standaard 10 jaar, alleen een reden:

- `m-dumo-opvang`. Opvangaanbieders hebben gebouwen, personeel en meerjarige contracten op de structurele uitkering gebaseerd.
- `m-nad-55`. Centrumgemeenten en aanbieders voeren preventie en Wonen Eerst met deze uitkering uit.
- `m-bw-integratie`. Aanbieders hebben vastgoed, personeel en lopende plaatsingen. De markering `doelBuitenSubthema` blijft ernaast staan. Dat is een bewuste keuze. Het rekenmodel past afbouw alleen toe bij schrappen, en een bevroren maatregel wordt niet geschrapt. De afbouw staat er voor het geval de bevriezing later vervalt. Zij doet in de huidige scoring niets.

Geen afbouw bij `m-eu-opvang-13` (de post loopt tot 2028, de horizon is 0), `m-taakstelling` (per toewijzing), `m-urgentie-wet` en `m-voorrang-tot-flex` (regels, geen geldregeling waarop een meerjarige verplichting rust), `m-wlz-pilots` (pilots en toolkits) en `m-vroegsignalering`. De bestuurlijke afspraken voor de impuls vervallen op 31 december 2029. Dat is korter dan een afbouw van 10 jaar. De wettelijke vroegsignalering bestond al voor de impuls.

## 9. Ramingen van expertpakketten

Deze bedragen zijn ijkpunten. Zij zijn niet de som van de maatregelen en niet de berekening van het rekenmodel. Na het schrappen van `p-expert-3` en `p-expert-4` zijn de zinnen over Trimbos, Finland en Noorwegen achtergrond bij de losse maatregelen, geen pakketraming.

Significant Public, evaluatie van het Nationaal Actieplan Dakloosheid (WON-V112-DAK-006): "Jaarlijks is er € 65 miljoen beschikbaar voor het NAD." Dat is het bestaande budget, waarvan 55 miljoen bij `m-nad-55` staat. De aanbevelingen hebben geen aparte pakketsom.

MKBA Wonen eerst (WON-V112-DAK-003): "1 euro investering binnen deze periode in de orde van 2,5 euro aan (im)materiële baten zou kunnen opleveren." Dat is een batenratio over kosten en baten, inclusief kwaliteit van leven. Die ratio is niet als vermenigvuldiger op de kosten gezet. Wel afgetrokken is de post "ongeveer 20.100 euro" voor voorkomen beroep op reguliere opvang. Volledig bij `m-fr-chez-soi`, `m-fi-huurcontract`, `m-housing-first`, `m-voorrang-daklozen-sp` en `m-quotum-daklozen`. Voor de helft bij `m-no-ambulant`, `m-tijdelijk-volt`, `m-uitstroom-garantie` en `m-delen-hospita`, omdat die populatie niet de oorspronkelijke MKBA-doelgroep is en de MKBA geen percentage noemt. Bij `m-skaev-ja21` blijft de Valente-netto van 50.000 euro per persoon de centrale waarde. Daarvan hangt 20.100 euro per persoon aan de opvanguitkering. De rest (beschermd wonen, ggz, detentie) blijft staan als die uitkering weg is. Dezelfde MKBA: "een kostenpost van ongeveer 14.100 euro" per cliënt per jaar. Die prijs is de bruto eenheidsprijs, prijspeil maart 2022, niet geïndexeerd, en niet een pakkettotaal. Het saldo van de MKBA (27,3 duizend euro per cliënt) is niet overgenomen, omdat dat saldo ook kwaliteit van leven, bijstand en justitie bevat.

Trimbos (WON-V112-DAK-007): "Een meerderheid (83%) van de deelnemers is niet meer dakloos geweest sinds de eerste HF woning." Dat is een effect in het onderzochte bestand, geen budget.

Finland, Varke (WON-1622): "Homelessness in Finland has decreased by about 80% since 1986." De pagina noemt ook een stijging in de recentere telling. De 80 procent is historisch en geen Nederlands budget.

Noorwegen (WON-V112-DAK-009): "Antall bostedsløse i Norge i uke 48 i 2020 omfatter 3.325 personer." NIBR (WON-V112-DAK-010): "fra 6.259 til 3.909" tussen 2012 en 2016, en "Det mest utbredte tilbudet er ambulante tjenester." De daling heeft meer oorzaken dan één instrument.

De Raad voor Volksgezondheid en Samenleving raamt het advies niet in euro's. Geciteerd: "loslaten van het zelfredzaamheidscriterium" en "niet 'los' te laten voordat huisvesting,". Over een quotum schrijft de raad dat snelle toegang tot woonruimte "iets anders" is dan dat de groep binnen de urgentieregeling valt. Daarom zit `m-voorrang-daklozen-sp` niet in `p-expert-2`. De quotumregeling zelf staat als `m-quotum-daklozen` in dat pakket. De bouw van de bufferzone staat niet in dit bestand.

## Herstel na inventaris.toets-3.md

Datum: 10 november 2026. Status blijft `concept`. Methodiekversie blijft 1.12. Geen effecten gescoord. Gezocht via SearXNG (`https://search.lan/search?q=Un+chez-soi+d%27abord+coût+annuel+14+000&format=json`). Die zoekactie gaf treffers, onder meer de pagina van Santé publique France. De citaten komen uit de al geregistreerde pdf en html, die in deze run opnieuw zijn geopend. Geen nieuw document, daarom geen bron-ID `WON-V112-DAK-H01`.

Blokkerend punt 1. `doelBuitenSubthema` is van `m-tehuizen-50plus` gehaald. De zin staat op pagina 7 in hoofdstuk 2. Wonen en bouwen (WON-1620), niet op pagina 26 en niet in gezondheidszorg. Het geboekte bedrag is 200 dakloze plaatsen maal 67.500 euro. Dat is het deel dat dit kader meet. Een telling van groepen is geen verdeling van het geld (H11.54). Paragraaf 3, 6 en 7 en de kolom Kosten zijn daarbij aangepast. De maatregel blijft buiten de pakketten, maar is wel scorebaar.

Herstelpunt 1. Bij `m-fr-chez-soi`, `m-no-ambulant`, `m-uitstroom-garantie`, `m-tijdelijk-volt` en `m-delen-hospita` is de besparing meegenomen. Centraal voor de eerste vier: 14.100 min 20.100 is -6.000 euro per persoon. De 20.100 euro is de MKBA-post voorkomen opvang. De Franse tekst noemt daarnaast een kost van 14.000 euro die volledig wordt gecompenseerd en netto 6.000 euro besparing per persoon. De band gaat door nul: bovenkant is geen besparing en vier keer het volume, onderkant is een opvangplaats van 67.500 euro. De batenratio 2,5 is niet vermenigvuldigd, omdat die ook kwaliteit van leven bevat. Bijstand is niet afgetrokken. Bij de hospita is het aandeel een aanname van de helft, omdat de MKBA lagere baten noemt bij een minder complexe populatie. `m-skaev-ja21` is niet herberekend: de toets noemt het niet aftrekken daar verdedigbaar.

Herstelpunt 2. Uit `p-expert-1` zijn `m-briefadres-volt` en `m-fi-huurcontract` gehaald. Uit `p-expert-2` is `m-voorrang-daklozen-sp` gehaald. `p-expert-3` is geschrapt: Trimbos en de MKBA evalueren Housing First en stellen geen pakket voor. `m-nad-55` en `m-briefadres-volt` stonden in geen van beide als onderdeel van een set. `p-expert-4` is geschrapt: dat was een eigen combinatie uit drie landen, geen voorstel van een planbureau of adviesraad (les 32). De maatregelen zelf blijven staan.

Herstelpunt 3. `m-taak-af-vvd` rekent nu 14.000 euro per woning, niet 20.000. 12.000 maal 1.400 euro is 16,8 miljoen, band 4,2 tot 67,2. Bij `m-voorrang-tot-flex` blijft 6.000 euro het beheerdeel. De tekst zegt nu dat het deel buiten dat veld 8.000 euro is.

Herstelpunt 4. De reden bij `m-wlz-pilots` zegt dat de werking beslist. Het geboekte bedrag is coördinatie. De brief noemt toeleiding naar passende woonzorg. De markering blijft.

Herstelpunt 5. `m-briefadres-volt` is niet opnieuw gewijzigd. De toets vroeg dat niet.

Herstelpunt 6. Paragraaf 6 noemt de tehuizen niet meer als zorgmarkering. De tabel in paragraaf 7 zegt dat de 25 fte van de Wlz-pilots een aanname is.

Verbeterpunten. Het onevenwicht van de vier nieuwe maatregelen staat in paragraaf 8. De herkomstsoort van Significant Public blijft `adviesorgaan`, omdat het formaat `evaluatie` niet toestaat. De overlap van de Housing First-achtige maatregelen en van de twee PvdD-opvangmaatregelen staat in de omschrijvingen. Het prijspeil 2022 staat bij de 14.100 euro. Het pakkettal (6.1 en 5.1) staat in paragraaf 3. De dubbele markering bij `m-bw-integratie` blijft, als bewuste keuze, omdat afbouw alleen bij schrappen werkt. Het veld `aanname` is niet toegevoegd: `onderzoek/README.md` vraagt dat bij effecten, niet bij inventariskosten. Afbouw (deel D) is niet gewijzigd. Een tweede zoektocht naar Denemarken, Ierland of Canada is niet gedaan. Het budgettaire bedrag van de hospita blijft hoger dan de maatschappelijke kosten door de vergoeding aan het huishouden, nu allebei netto na de opvangbesparing.

## Herstel na inventaris.toets-4.md

Datum: 10 november 2026. `status` blijft `goedgekeurd`, zoals het veld stond. Methodiekversie blijft 1.12. Geen effecten gescoord. Gezocht via SearXNG (`https://search.lan/search?q=quotumregeling+dakloosheid+RVS+flexibele+woonruimte&format=json`). Die zoekactie gaf geen treffer op het RVS-advies. De citaten komen uit de al geregistreerde pdf en html, die in deze run opnieuw zijn geopend. Geen nieuw document, daarom geen bron-ID `WON-V112-DAK-R01`.

Herstelpunt 1. `m-skaev-ja21` boekt de netto besparing die Valente noemt. Het midden van 35.000 en 65.000 euro is 50.000 euro per persoon. 500 maal -50.000 euro is -25 miljoen, band -32,5 tot 60. De 35.000 tot 65.000 is al het verschil met de alternatieven. Dat bedrag is niet nog eens van de bruto prijs van 30.000 euro afgetrokken. De band gaat door nul: bovenkant geen besparing en vier keer het volume, onderkant de hoge kant van de bron. `m-fi-huurcontract` boekt nu ook netto. De Finse pagina noemt geen euro. Zij beschrijft Housing First voor langdurige dakloosheid, dezelfde soort groep als de MKBA. Daarom de volle 20.100 euro. Scenario 2.000 personen, niet de historische Finse 3.000. 2.000 maal -6.000 euro is -12 miljoen, band -106,8 tot 112,8. De eerdere lumpsom van 30 miljoen had geen personen, waardoor die besparing per persoon niet te boeken was. 28,2 miljoen bruto ligt in de orde van de helft van de 55 miljoen.

Herstelpunt 2. De quotumregeling stond niet in een bestaande maatregel en niet als daklozenquotum in woningbouw-aanbod. Toegevoegd als `m-quotum-daklozen`, herkomst adviesorgaan, kwadrant overheid en behoudend. Het bedrag is uitvoering: 342 gemeenten maal een half fte maal 80.000 euro, afgerond 14 miljoen, band 3,5 tot 56. De raad noemt een bijpassend budget zonder euro. Dat is niet nog eens bovenop opvang, actieplan en uitstroomgarantie gezet. De bouw van de bufferzone blijft in woningbouw-aanbod. De maatregel zit in `p-expert-2`, omdat de raad haar in de actieagenda noemt. `m-voorrang-daklozen-sp` blijft erbuiten.

Herstelpunt 3. De volle 20.100 euro blijft bij `m-fr-chez-soi`: ernstige psychische aandoening, toegang vanaf de straat. Zij blijft ook bij `m-fi-huurcontract`: langdurige dakloosheid. Bij drie lichtere of andere groepen is de centrale besparing de helft, als aanname, omdat de MKBA geen percentage geeft. `m-no-ambulant`: NIBR noemt ambulante diensten als het verbreide aanbod en Housing First met ACT-teams als een zwaardere groep apart. 3.000 maal 4.050 euro is 12,15 miljoen, band -160,2 tot 169,2. `m-tijdelijk-volt`: mensen die dak- of thuisloos worden, al dan niet met begeleiding, en daarnaast verslaving of psychische bagage. 2.000 maal 4.050 euro is 8,1 miljoen, band -106,8 tot 112,8. `m-uitstroom-garantie`: uitstroom uit een instelling. De MKBA rekent de 20.100 euro voor mensen die al op straat of in de opvang verblijven, en zet ex-gedetineerden buiten die berekening. 1.500 maal 4.050 euro is 6,075 miljoen, band -80,1 tot 84,6. De band loopt bij alle drie van geen besparing tot een volle opvangplaats van 67.500 euro.

Herstelpunt 4. `m-nad-55` blijft in `p-expert-1`. De toelichting zegt nu dat aanbeveling 9a, preventief toewijzen volgens Wonen Eerst, geen eigen bedrag raamt en gedekt wordt door het bestaande actieplanbudget. De 55 miljoen is dat budget, niet de aanbeveling zelf.

Verbeterpunten uit toets-4 zijn niet verwerkt. De opdracht noemt de vier herstelpunten. De overlapfactor, het verschil tussen de Franse en de Nederlandse 6.000, het prijspeil 2022, de hospitavergoeding en de Wlz-markering blijven zoals de toets ze liet.

## Herstel na dossier.toets-3.md

Datum: 10 november 2026. `status` blijft `goedgekeurd`, zoals het veld stond. Methodiekversie is 1.14. Geen effecten, overlapfactoren, neveneffecten of checks in de scoringsbestanden gewijzigd. Gezocht via SearXNG (`https://search.lan/search?q=Significant+evaluatie+Nationaal+Actieplan+Dakloosheid+Housing+First&format=json`). Die zoekactie vond de pdf op significant.nl. De citaten komen uit de al geregistreerde kamer-pdf en de MKBA, die in deze run opnieuw zijn geopend, samen met de RVS-pdf en de Valente-pagina. Geen nieuw document, daarom geen bron-ID `WON-V114-DAK-001`. Het getal 639 in `publiek.json` hoort bij de publieksronde en is niet gebruikt. Het voorlopige CBS-cijfer 26,80 staat in de scoring, niet in deze inventaris, en is niet overgenomen.

Blokkerend 1. De opvangbesparing van `m-fr-chez-soi`, `m-delen-hospita` en `m-skaev-ja21` hangt aan `m-dumo-opvang` (`kostenAfhankelijkVan`, H11.60). Hetzelfde geldt voor de andere maatregelen die dezelfde post boeken: `m-fi-huurcontract`, `m-no-ambulant`, `m-uitstroom-garantie`, `m-tijdelijk-volt`, `m-voorrang-daklozen-sp`, `m-quotum-daklozen` en `m-housing-first`. `mlnPerJaar` is het besparingsdeel, negatief. Bij Skaeve Huse is dat een aanname: Valente bundelt maatschappelijke opvang, beschermd wonen, ggz en detentie (65.000 tot 70.000 euro). Alleen 20.100 euro per persoon, 500 maal, dus -10,05 miljoen, hangt aan de opvanguitkering. De rest van de netto -25 miljoen blijft staan als de uitkering weg is.

Blokkerend 2. `m-voorrang-daklozen-sp` en `m-quotum-daklozen` boeken nu begeleiding en opvangbesparing per persoon, dezelfde eenheden als `m-fr-chez-soi` (MKBA 14.100 en 20.100 euro, prijspeil maart 2022, niet geindexeerd). Volume voorrang: de drie runs schatten op dakloze mensen (x 1.000) een horizon-gemiddelde van 7,524, 9,5865 en 7,3955. Het gemiddelde daarvan is 8,169, afgerond 8.200 personen. Run 1: -6,27 in 2030 en -8,778 in 2035. Run 2: -8,217 en -10,956. Run 3: -6,574 en -8,217. Volume quotum: de drie runs geven klasse middel, zonder een eigen getal. Middel is 5 procent van de schaal. De schaal van dakloze mensen is 85,8 (p90 min p10). 5 procent is 4,29 duizend, afgerond 4.300 personen. De opdracht noemt ongeveer 6 tot 9 duizend en ongeveer 4 duizend. Voorrang: 8.200 maal 14.100 is 115,62 miljoen bruto, maal 20.100 is 164,82 miljoen besparing, netto -49,2. Band door nul: hoog 4 maal 115,62 is 462,48 (geen besparing), laag 8.200 maal (14.100 min 67.500) is -437,88. Het oude uitvoeringsbedrag van 8 miljoen zit in die band. Quotum: de uitvoering blijft 342 maal 0,5 fte maal 80.000 euro is 13,68 miljoen. Daar bovenop 4.300 maal 14.100 is 60,63 en maal 20.100 is 86,43. Netto 13,68 plus 60,63 min 86,43 is -12,12. Hoog: vier keer de fte (54,72) plus vier keer de bruto begeleiding (242,52) is 297,24. Laag: fte gedeeld door vier (3,42) plus 4.300 maal (14.100 min 67.500) is -226,2. De besparing hangt bij beide aan `m-dumo-opvang`.

Herstelpunt vast conflict urgentie. `m-urgentie-volt` en `m-voorrang-daklozen-sp` hebben `conflicteertMet` naar elkaar. `m-voorrang-daklozen-sp` `vervangt` `m-urgentie-wet`: de SP-tekst geeft alle dakloze mensen voorrang, breder dan de wettelijke categorie dakloze gezinnen. `m-urgentie-volt` en `m-urgentie-pvdd` vervangen diezelfde wet. Twee vervangers van een maatregel sluiten elkaar uit.

Herstelpunt Frankrijk tegen Finland. `m-fr-chez-soi` en `m-fi-huurcontract` zijn hetzelfde instrument (eerst een woning, daarna begeleiding) en hadden hetzelfde netto van -12 miljoen. Ze hebben `conflicteertMet` naar elkaar.

Herstelpunt 3 uit inventaris.toets-4. De volle 20.100 euro stond al bij de langdurige of complexe groep, en de helft bij de lichtere groepen, met de MKBA-kanttekening dat de bron geen percentage noemt. Dat is niet teruggedraaid. De dossiertoets noemde het niet verwerkt. De getallen in de inventaris kloppen met die helft. Onder 1.14 geldt de volle eenheid ook voor voorrang, quotum en de nieuwe Housing First-rij, omdat de opdracht die eenheid daar vraagt en aanbeveling 9c de complexe groep noemt.

Herstelpunt expertpakketten (les 32). `p-expert-1` bevat nu `m-housing-first`. Aanbeveling 9c noemt Housing First naast Skaeve Huse. De bestaande toelichting zei al dat die woonvorm niet de Finse en niet de Franse maatregel is. Daarom een nieuwe rij, geen hergebruik van `m-fr-chez-soi`. De evaluatie noemt geen landelijk aantal plaatsen. Scenario: 2.000 personen, dezelfde orde als de andere Nederlandse Housing First-toepassing, volle eenheden, netto -12 miljoen, band -106,8 tot 112,8, opvangdeel -40,2. `m-skaev-ja21` blijft de stand-in voor Skaeve Huse. De toelichting zegt dat kosten en effecten uit de JA21-formulering en de Valente-band komen, niet uit Significant. `p-expert-2` bevat `m-uitzetting-cu` voor de aanbeveling dat iemand bij huurachterstand in principe nooit meer ontruimd wordt. Kosten en effecten blijven de ChristenUnie-formulering (extra deel 0). Een tweede ontruimingsmaatregel is niet toegevoegd. De meldplicht voor corporaties en commerciele verhuurders stond er niet. Nieuwe maatregel `m-meldplicht-uitzetting`. Volume peiljaar 2018: 3.000 huisuitzettingen plus 1.600 huishoudens die zelf vertrokken, samen 4.600. De particuliere sector zonder deurwaarder is niet geteld. Het peiljaar is geen prognose voor 2030. Aanname: 4 uur per melding maal 50 euro. 4.600 maal 4 maal 50 euro is 0,92 miljoen, band een kwart tot vier keer (0,23 tot 3,68). Geen opvangbesparing. Geen conflict met het uitzettingsverbod: melden kan daarnaast.

### Beslissingen per signaal

| Groep | Beslissing |
|---|---|
| Opvangbesparing die alleen bestaat zolang de opvanguitkering bestaat (`m-fr-chez-soi`, `m-fi-huurcontract`, `m-no-ambulant`, `m-uitstroom-garantie`, `m-tijdelijk-volt`, `m-delen-hospita`, `m-skaev-ja21`, `m-voorrang-daklozen-sp`, `m-quotum-daklozen`, `m-housing-first`) | `kostenAfhankelijkVan` naar `m-dumo-opvang`, met het besparingsdeel. Bij Skaeve Huse alleen de smalle slice van 20.100 euro. |
| Zelfde Housing First-instrument (`m-fr-chez-soi`, `m-fi-huurcontract`, `m-housing-first`) | Vast conflict. De Noorse, Volt-, uitstroom- en hospitavariant zijn een ander instrument. Die overlap blijft in de runs. |
| `m-slaapzalen-cu` en `m-fi-huurcontract` | Vast conflict. De 40 miljoen is extra op de bestaande opvang en botst niet met `m-dumo-opvang`. |
| Vier uitzettingsvarianten | Vast conflict onderling. Geen huidige uitzettingsmaatregel, dus geen `vervangt`. `p-uitzetting` bevat alleen de GL-variant. |
| Urgentie: `m-voorrang-daklozen-sp`, `m-urgentie-volt`, `m-urgentie-pvdd` | Alle drie `vervangt` `m-urgentie-wet`. Daarmee sluiten ze elkaar ook uit. Extra vast conflict: voorrang-SP met Volt en PvdD, en Volt met `m-voorrang-pvv`. |
| Voorrang statushouders (`m-voorrang-terug-gl`, `m-voorrang-tot-flex`, `m-voorrang-pvv`, `m-wachtlijst-bbb`, `m-voorrang-fvd`, `m-taak-af-vvd`) | Vast conflict waar de tekst zegt dat ze niet in een pakket horen of een andere variant zijn. Geen `vervangt`: de runs schatten het volle effect, en de opdracht eist `vervangt` hier niet. `m-taak-af-vvd` is niet `zelfdeAlsSchrappen`: er zit flexbouw in. |
| `m-taak-af-pvv` | Blijft `zelfdeAlsSchrappen` naar `m-taakstelling`. De maatregel valt uit het dossier. Het tekstsignaal in de inventaris blijft staan, omdat de kosten zin zegt dat een tweede bedrag de post dubbel zou tellen. |
| `m-taakstelling` | Laten staan. De besparing is COA-opvang, geen maatregel in dit subthema. Geen `kostenAfhankelijkVan`. |
| `m-eu-opvang-13` | Laten staan. De tekst noemt EU-burgers, geen richtlijn, verordening of verdrag. Geen `verplichtDoor`. Horizonkosten zijn 0. |
| `m-wlz-pilots` en `m-bw-integratie` | Geen conflict. Beide staan in `p-huidig`. De Wlz-zorguitgaven zitten niet in het pilotbedrag. De zin die "naast" en "dubbel" zei is herschreven. |
| `instructieHash` ontbreekt in de spiegelrun en verschilt tussen de normale runs | Laten staan. Dat zit in de scoringsbestanden. Die zijn in deze ronde niet gewijzigd. |
| Overlap van 0,7 of hoger tussen verschillende instrumenten, en een conflict dat maar in een minderheid van de runs staat en hierboven niet vastligt | Laten staan als overlap. Een effectfactor hoort in een blinde herscoring. |

### Nodig voor blinde herscoring

- `m-housing-first` en `m-meldplicht-uitzetting` staan niet in `sjabloon-sleutel.json`. Zonder nieuwe blinde scoring vallen ze uit het dossier en uit de pakketten die `scripts/dossier.py` daaruit bouwt. In de inventaris zitten ze wel in `p-expert-1` en `p-expert-2`.
- `m-voorrang-daklozen-sp`, `m-urgentie-volt` en `m-urgentie-pvdd`: de bestaande effecten zijn het volle effect tegenover een wereld zonder de maatregel, niet het verschil met `m-urgentie-wet`. `vervangt` zet de wet terug in de berekening. Tot een herscoring telt de wet mee plus dat volle effect.
- Effectoverlap tussen de Housing First-familie, en tussen quotum, voorrang en uitstroom, blijft in de runs. Het rekenmodel corrigeert alleen de opvangbesparing via H11.60, niet de begeleidingsuren die twee maatregelen voor dezelfde persoon zouden boeken.
- Nul-effecten van `m-vroegsignalering` en `m-skaev-ja21` zijn niet aangepast.
- `instructieHash` is niet gelijkgemaakt.

## Besluit hoofdagent na het herstel (2026-11-10)

`m-voorrang-daklozen-sp`, `m-urgentie-volt` en `m-urgentie-pvdd` krijgen geen `vervangt` naar `m-urgentie-wet` maar een vast conflict ermee (H11.52f). Bij de gerichte herscoring worden ze gescoord als volledig effect tegenover een situatie zonder wettelijke voorrang voor dakloze mensen. Kiest het voorstel een van hen, dan valt de wettelijke urgentie weg en telt het volle effect van de gekozen vorm; zo telt de urgentie nooit dubbel, hoe de eerdere runs het effect ook hebben opgevat.

## Beslissingen hoofdagent na dossier.toets-4 (2026-11-10)

- m-voorrang-fvd en m-voorrang-pvv zijn varianten van hetzelfde besluit (geen voorrang statushouders): vast conflict.
- p-expert-2 bevat route 3 al via m-uitzetting-cu (huisuitzetting bij betalingsachterstand voorkomen) en de meldplicht via m-meldplicht-uitzetting; niet aangepast.
- Voorchecksignalen m-eu-opvang-13 (geen hoger recht, alleen een Kamerbrief) en m-taakstelling (besparing op COA-opvang, geen schrapbare maatregel) zijn vals alarm.
