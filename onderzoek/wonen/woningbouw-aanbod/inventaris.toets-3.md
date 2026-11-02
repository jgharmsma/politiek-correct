# Inventaris woningbouw-aanbod, ronde 3

Datum: 2026-11-02. Toetser: pc-toetser. Peildatum inventaris: 2026-10-31. Toetskader: methodiek v1.6, inclusief H11.1-46, bronarchitectuur en onderzoek/README.md.

Getoetst: `inventaris.json`, `inventaris.md` en `bronnen-inventaris.json`. Gelezen: `inventaris.toets-2.md` en de volledige herstelwijziging van Harvey, commit `02a7682`, ten opzichte van zijn ouder. Werkboom bij aanvang: `699b3f3`, schoon. Meegegeven bronscriptresultaat: alle verwijzingen ok. De inhoudelijke steekproef hieronder is zelfstandig opgehaald; de volledige URL- en citaatcontrole is niet herhaald. Dit is de laatste toets na twee herstelrondes.

## Oordeel: **goedgekeurd**

De vier blokkerende boekingspunten uit ronde 2 zijn opgelost. De gewijzigde bedragen, toelichtingen en betreffende pakketten ondersteunen dezelfde boeking. Bij deze hercontrole is geen nieuwe blokkerende fout vastgesteld. De geschatte kosten en eerlijk benoemde onbekenden zijn beoordeeld volgens H4.4 en H7 stap 5, niet als eis van exacte bronbedragen.

`inventaris.json.status` is op `goedgekeurd` gezet. Verder is alleen dit rapport toegevoegd; de inhoudelijke inventaris en het bronregister zijn niet gewijzigd.

## Blokkerende punten

Geen.

## Hercontrole van de vier blokkades uit ronde 2

| Punt | Uitkomst en controle op het herstel |
|---|---|
| 1. Bestaande realisatiesteun 2030 ontbreekt | **Opgelost.** `m-realisatiestimulans.kosten` en `.budgettair` boeken centraal 454,767 miljoen euro. De begroting noemt 459,767 miljoen op de totale regel en 5 miljoen bij mutatie 47: het verschil klopt. `huidigBeleid`, `m-envelop-7mld`, het huidige pakket en de leesbare inventaris benoemen hetzelfde restant buiten de envelop. De nul is expliciet 2031, geen weggevallen bedrag in 2030. |
| 2. JA21-basis dubbel afgetrokken | **Opgelost.** `m-ja21-bbp.kosten` en `.budgettair` boeken het volledige vervangende niveau van 7.156 miljoen euro, band 3.578-14.312, status `geschat`. `p-crisis-pvv` bevat JA21 en bevat geen envelop, realisatiestimulans, woningbouwimpuls of grondfaciliteit. De vergelijkingsbasis van 1.454,767 miljoen wordt alleen toegelicht en niet afgetrokken. Omschrijving en leesbare inventaris volgen deze keuze. |
| 3. Duitse variant mist eigen uitvoering | **Opgelost.** `m-de-grundsteuer-c.kosten` draagt nu zelfstandig 25 miljoen euro, band 10-50, status `geschat`. De post verdwijnt niet wanneer de Nederlandse grondwaardebelasting ontbreekt. De Nederlandse uitvoeringsroute en het aandeel in bestaande WOZ-kosten zijn herkenbare aannames. De Duitse bron wordt uitsluitend gebruikt voor het instrument. Het onbekende budgettaire saldo blijft onbekend, zonder verzonnen Nederlandse opbrengst. |
| 4. Grondheffingen missen uitvoering in budget | **Opgelost.** `m-grondwaardebelasting.budgettair` is -975 miljoen, band -990 tot -950: bruto -1.000 plus uitvoering 25, 10 of 50. `m-planbatenheffing.budgettair` is centraal -1.275: bruto -1.300 plus 25; laag -1.290 en hoog 50 volgen de expliciet beschreven combinatie van beleidsvarianten en uitvoering. Beide toelichtingen houden brutoheffing en publieke uitvoering herkenbaar. De CDA-besteding blijft een afzonderlijke uitgave. Bij samenloop moet de gedeelde registratie één keer tellen, zoals ook `p-grond` vermeldt. |

## Zelf opgehaalde claims en rekencontroles

Opgehaald op 2026-11-02. Bedragen zijn miljoen euro tenzij anders vermeld. De berekeningen zijn met Python gecontroleerd; dit zijn geen beleidsscores.

| # | Claim en primaire bron | Resultaat |
|---|---|---|
| 1 | [WON-1002, begroting, tabel 11](https://www.rijksfinancien.nl/memorie-van-toelichting/2027/OWB/XXII): totale realisatiestimulans 2030 | 459,767 bevestigd, met de juiste jaarkolom en eenheid duizend euro. |
| 2 | WON-1002, tabel 2 en toelichting mutatie 47: nieuwe realisatiemiddelen 2030 | 5 bevestigd; 459,767 - 5 = 454,767. |
| 3 | WON-1002, dezelfde twee tabellen: realisatiestimulans 2031 | Beide 380; het verschil buiten de envelop is dan nul. |
| 4 | WON-1002, beleidsagenda: nieuwe bouwmiddelen | Zeven jaarlijkse miljarden bevestigd. Nieuwe realisatie- en impulsmiddelen zijn bestedingen daarvan. |
| 5 | [WON-1015, JA21-programma, p. 32](https://ja21.nl/fileadmin/user_upload/04_Documenten/Verkiezingsprogramma_TK_25_A4_v15.pdf): ondersteuning op 0,5% bbp | Bevestigd als politieke positie, zonder eurobedrag of afgebakende begrotingsmand. De inventaris noemt die mand een aanname. |
| 6 | [WON-1054, aanvullende CEP-kerngegevens, p. 2](https://www.cpb.nl/system/files/cpbmedia/CPB-CEP-2026-MLT-kerngegevens.pdf): bbp 2030 | 1.431,2 miljard bevestigd, kolom 2027/2030, niveaus in eindjaar. 0,005 × 1.431,2 × 1.000 = 7.156. Half en dubbel zijn 3.578 en 14.312. |
| 7 | [WON-1052, CBS-cel 2025](https://opendata.cbs.nl/ODataApi/odata/85865NED/TypedDataSet?$filter=Perioden%20eq%20%272025JJ00%27&$select=Perioden,BrutoBinnenlandsProduct_21) en [WON-1053, eenheid](https://opendata.cbs.nl/ODataApi/odata/85865NED/DataProperties?$filter=Key%20eq%20%27BrutoBinnenlandsProduct_21%27) | 1.170.579 miljoen euro bevestigd. 0,5% is 5.852,895 miljoen, afgerond 5.853. Terecht alleen ordecontrole voor 2025. |
| 8 | [WON-1051, WOZ-kosten 2024](https://www.waarderingskamer.nl/over-ons/woz-in-cijfers/kosten-van-de-woz-uitvoering) | Ongeveer 225 miljoen bevestigd als totale bestaande uitvoering. De aanvullende 25 miljoen is een eigen afgeronde schatting, geen bronwaarde. Band 10-50 voldoet aan half-dubbel. |
| 9 | [WON-1005, KiK, GL-PvdA_255](https://www.cpb.nl/system/files/cpbmedia/CPB_Keuzes-in-Kaart-2027-2030.pdf): grondwaardebelasting | Bruto 1,0 miljard taakstellende lastenverzwaring voor bedrijven bevestigd. Publieke uitvoering erbij geeft de geboekte -975. |
| 10 | WON-1005, GL-PvdA_255: aanvullende registratie | Noodzaak en mogelijke uitvoeringsproblemen bevestigd; de fiche geeft geen eurobedrag voor de nieuwe registratie. |
| 11 | WON-1005, D66_278: planbatenheffing en afroming | Bruto 1,3 miljard en afroming via gemeentefonds bevestigd. Met uitvoering wordt dat centraal -1.275; afroming is niet als bouwuitgave behandeld. |
| 12 | WON-1005, CDA_128_b: afzonderlijke woningbouwbesteding | Beperkte intensivering in 2030 en structureel 0,2 miljard in 2037 bevestigd. Niet verward met de heffing of met een bedrag voor 2035. |
| 13 | [WON-1056, Duitse FAQ, §1.4](https://www.bundesfinanzministerium.de/Content/DE/FAQ/faq-die-neue-grundsteuer.html): Grundsteuer C | Gemeentelijk hoger tarief voor bouwrijpe onbebouwde grond sinds 1 januari 2025 bevestigd. Geen Nederlandse opbrengst of uitvoeringsraming aangetroffen. |
| 14 | [WON-1006, IBO, p. 47](https://www.rijksfinancien.nl/sites/default/files/extrainfo/ibos/2024%20IBO%20Woningbouw%20en%20grond.pdf): gedeelde grondwaarderegistratie | Splitsing van WOZ in grond en opstal als bruikbare grondslag voor meerdere instrumenten bevestigd. Dat ondersteunt de beschreven route; het exacte aandeel van gedeelde uitvoering blijft een aanname. |
| 15 | [WON-1012, SP-conceptprogramma](https://dnpprepo.ub.rug.nl/88738/1/SP%20Concept-verkiezingsprogramma%20TK%202025.pdf): Nationaal Woonfonds | 30 miljard bovenop bestaande investeringen bevestigd. De inventaris presenteert 3.000 per jaar, band 1.500-6.000, als schatting op basis van een aangenomen looptijd. |

De webtool kon de CPB-PDF's en de Duitse FAQ niet ophalen. Rechtstreekse downloads van exact de geregistreerde URL's gaven HTTP 200. De PDF's zijn zonder opslag uitgelezen met `pdftotext -layout`; de FAQ is rechtstreeks inhoudelijk gecontroleerd. Het IBO, het SP-programma en de twee CBS-responses zijn eveneens rechtstreeks opgehaald. Toegangsverschillen zijn niet als inhoudelijke fouten aangemerkt.

## Structuur, neutraliteit en fasegrenzen

De gerichte Python-asserties slagen: 60 unieke maatregelen, 22 huidige maatregelen, tien pakketten, zes verschillende steelmans, alle vier hoekkwadranten, 24 unieke lokale bron-ID's en 291 bronobjecten met bestaand ID, citaat en vindplaats. Alle pakketverwijzingen bestaan en bevatten geen dubbele ID's. Huidige vlaggen, `huidigBeleid.maatregelIds` en `p-huidig-kabinet` komen exact overeen. Alle maatregelen hebben kosten, budgettair en dekking. Numerieke banden zijn geordend; onbekende kosten hebben drie nullvelden. De vijf schattingen hebben een benoemde redenering en voldoen aan half-dubbel. Kostenstatussen: 28 `bron`, vijf `geschat`, 27 `onbekend`.

De rekencontrole bevestigt de vier herstelpunten, inclusief uitsluiting van de vervangen basisposten in het JA21-pakket en de budgettaire uitvoering van beide heffingen. Er is geen berekende pakketuitkomst gemaakt. Gedeelde registratiekosten zijn in de inventaris expliciet benoemd; de verwerking daarvan moet bij het neutrale sjabloon en de scoring behouden blijven.

Dezelfde bewijsstandaard geldt voor tegengestelde politieke richtingen: de SP-looptijd en de JA21-mand mogen beide aannames zijn met een ruime kostenband. Bij grondheffingen wordt de overdracht niet als maatschappelijke opbrengst behandeld, maar de publieke uitvoering wel als kostenpost. De drie groene instrumenten en de overige maatregelen zijn door deze herstelcommit niet verwijderd of inhoudelijk veranderd; steelmans en betrokken partijen zijn ongewijzigd. De groepsindeling en het bevroren kader zijn evenmin aangepast. Groepseffecten, incidentie, vier checks, effectafleidingen en spiegeluitkomsten worden in de volgende onderzoeksfase getoetst. Een goedgekeurde inventaris vervangt die dossiertoets niet.

## Verbeterpunten, niet blokkerend

1. Zet de beschreven kaspaden en beleidsvarianten vóór scoring om in afzonderlijke invoer voor 2030 en 2035. De nul van de realisatiestimulans betreft 2031; de band van planbaten bevat verschillende beleidsvarianten. Die mogen niet als willekeurige onzekerheidsband rond één horizonraming worden getrokken. Gebruik 2037 niet stilzwijgend voor 2035.
2. Leg de gedeelde registratiepost uitvoerbaar vast, zodat zij zowel maatschappelijk als budgettair één keer telt bij samenloop en aanwezig blijft bij een afzonderlijke variant. Bewaar ook de volledige JA21-vervangingsboeking bij het blind maken. De huidige tekst maakt de bedoelde boeking voldoende duidelijk; er is nog geen dubbele pakketberekening gemaakt.
3. Verduidelijk bij redactie de resterende algemene zin in `m-realisatiestimulans.kosten.toelichting`, "Niet optellen bij m-envelop-7mld": dat betreft de nieuwe voortzetting. Het expliciet afgezonderde restant van 454,767 moet juist naast de envelop in het huidige pakket blijven, zoals de bijgewerkte bedragen en overige toelichtingen aangeven.
4. Neem de bestaande onderhoudspunten mee bij samenvoeging: WON-1056 heeft een zichtbare paginadatum 03.07.2026; synchroniseer de conceptregel bovenaan `inventaris.md` met deze toets en voeg het lokale register samen. De verkeerde toelichting over de paginadatum verandert geen inhoudelijke claim of boeking en was in ronde 2 al een niet-blokkerend onderhoudspunt.
5. Bewaar de 27 eerlijk benoemde kostenlacunes. H11.46 houdt maatregelen met onbekende maatschappelijke kosten in hun huidige stand. De Nederlandse opbrengst van Grundsteuer C is eveneens onbekend; een Nederlands pakket vraagt bij concretisering een passende begrotingsboeking en dekking. Onbekende opbrengsten mogen niet als zekere dekking worden gebruikt.

## Verslag aan de hoofdagent

Oordeel: goedgekeurd, inventaris woningbouw-aanbod, ronde 3.
Blokkerende punten: geen; alle vier punten uit ronde 2 zijn opgelost.
