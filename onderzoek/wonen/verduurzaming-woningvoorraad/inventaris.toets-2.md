# Inventaris verduurzaming-woningvoorraad, ronde 2

Datum: 2026-11-02. Toetser: pc-toetser. Peildatum inventaris: 2026-10-31. Toetskader: pc-toetser v1.7, methodiek v1.9, H7 stap 5 en H11.47-49, bronarchitectuur en onderzoek/README.md.

Getoetst: `inventaris.json`, `inventaris.md` en `bronnen-inventaris.json`. Dit is de beperkte hertoets volgens H11.48: de vijf blokkerende punten uit `inventaris.toets.md` en het herstel in commit `0a939ec916151eebf2de4468fcbabfa929137c71`. De drie bestanden zijn daarna inhoudelijk niet meer gewijzigd. Meegegeven bronscriptresultaat: alle verwijzingen ok. De volledige URL- en citaatcontrole is niet herhaald; de onderstaande inhoudelijke steekproef is zelfstandig opgehaald.

## Oordeel: **afgekeurd**

De punten 1 tot en met 4 uit ronde 1 zijn opgelost. Bij punt 5 zijn de zoek- en schattingsstappen uitgevoerd, maar het herstel introduceert een dubbelboeking tussen de hybride norm en ISDE. Dat is één blokkerend integriteitspunt binnen het herstel, H11.47a. De aannames over volume, eenheidsprijs, uitvoering en levensduur en de ruime schattingsbanden zijn op zichzelf geen afkeuringsgrond.

`inventaris.json.status` is op `afgekeurd` gezet. Verder is alleen dit rapport toegevoegd; inhoudelijk herstel blijft bij de maker.

## Blokkerend punt

1. **De nieuwe hybride raming telt het gesubsidieerde aanschafdeel dubbel.** Bestanden en velden: `inventaris.json`, `m-hybride-norm.kosten.toelichting`, in samenhang met `m-isde.kosten` en `p-huidig`; `inventaris.md`, §2, hybride norm. De nieuwe raming neemt 6.200 euro per pomp vóór subsidie als verplichte private meerkosten. Dezelfde toelichting zegt dat de subsidie al in `m-isde` zit en daarom hier niet is afgetrokken. `m-isde.kosten` boekt echter de publieke subsidie juist wel, naast de uitvoering. [WON-1524, Milieu Centraal, kostentabel](https://www.milieucentraal.nl/energie-besparen/duurzaam-verwarmen-en-koelen/hybride-warmtepomp/) onderscheidt de bruto aanschafprijs en 2.125 euro subsidie; [WON-1504, RVO](https://www.rvo.nl/subsidies-financiering/isde/budget) bevestigt dat ISDE ook hybride pompen financiert. Per pomp met die subsidie zijn de private kosten 4.075 en de publieke bijdrage 2.125, samen 6.200; bruto aanschaf plus dezelfde subsidie geeft ten onrechte 8.325. Het totale ISDE-budget is geen reden om de overlap nul te maken: het begrenst het toe te rekenen subsidiedeel en financiert daarnaast andere ingrepen. De inventaris legt geen uitsluiting of verrekening voor die gedeelde pompen vast. **Waarom blokkerend:** dezelfde financiering komt bij de gesubsidieerde pompen zowel in de bruto verplichte aanschaf als in de publieke kosten terug, wat de integriteit van het kostensubdoel aantast ongeacht de omvang (H11.47a).

   **Herstel:** boek het aan deze verplichte aankopen toegerekende ISDE-deel eenmaal, met een expliciete toedeling en zo nodig een benoemde schatting. Bij behoud van de afzonderlijke ISDE-boeking horen bij de norm de private kosten na die bijdrage; bij schrappen van ISDE vervalt die aftrek. Houd de toedeling binnen de beschikbare subsidie en voorkom overlap met de labelnorm. Trek niet zonder meer 2.125 euro van alle aangenomen 217.000 pompen af: dat zou het totale ISDE-budget al overschrijden. Budgettaire subsidie en publieke uitvoering blijven afzonderlijk herkenbaar. Dit betreft de nieuwe boeking voor ronde-1-punt 5, geen nieuwe volledige kostentoets buiten de opdracht.

## Afhandeling van de vijf punten uit ronde 1

| Punt | Uitkomst hertoets | Materialiteit van het oorspronkelijke punt |
|---|---|---|
| 1. Ontbrekend huidig beleid en uitvoering | **Opgelost.** SAH-warmteprojecten, Renovatieversneller, Energiehuis en soortenmanagement zijn afzonderlijk opgenomen; Groningen bundelt de deelregels eenmaal, en NPLW bevat nu ook de uitvoeringsopdracht. Kosten, budget en dekking zijn ingevuld. De nieuwe huidige maatregelen staan in zowel `huidigBeleid` als `p-huidig`. | De ontbrekende eigen instrumenten en uitvoeringsposten veranderden de beschreven basis en kosten van huidig beleid. |
| 2. CU-renovatienorm ontbreekt | **Opgelost.** `m-cu-weii` bevat CU_315 met ingangsjaar 2028, werkelijk gebouwgebonden energiegebruik en differentiatie naar gebruiksfunctie; steelman en partijpositie zijn aangevuld. De norm wordt onderscheiden van Volt, labels en biobased materiaal. De ontbrekende renovatieomvang is benoemd; onbekende kosten zijn geen nul geworden. | Een zelfstandige serieuze norm bij renovatie ontbrak uit de beleidskeuze. |
| 3. Kostennul warmtedeelneming | **Opgelost.** `m-warmtenet-staat` boekt de organisatie; kapitaal en onbekende overnameprijs zijn onderscheiden in toelichting en `m-warmtenet-overname`. De bestaande financiële kaders worden niet langer als bewijs van kosteloosheid gebruikt. | De bron onderbouwde financiering, terwijl de inventaris daar ten onrechte bewezen kosteloosheid van maakte, een integriteitsfout. |
| 4. Populatie en uitvoeringsraming labelnorm | **Opgelost.** Private naleving vervangt het totaal inclusief corporaties; de Sira-raming en latere reservering zijn verwerkt. De jaarverdeling en twintigjarige uitsmering zijn expliciete aannames. De subsidieaftrek is afhankelijk gemaakt van behoud van de subsidieposten. | De verkeerde populatie en het ontkennen van aanwezige bronbedragen maakten de kostenonderbouwing onjuist, een integriteitsfout. |
| 5. Kostenzoektocht en schatting overgeslagen | **Zoekstap opgelost; herstel bevat blokkerend punt 1 hierboven.** Beide instrumenten hebben nu externe prijs- en volumeankers, benoemde aannames en half-dubbelbanden. Bestaande inregelplicht is onderzocht. De hybride boeking moet nog eenmaal met de subsidie worden verrekend. | Het overslaan van beschikbare prijs- en volumeankers hield concrete instrumenten onterecht buiten de berekenbare keuze. |

## Zelf gecontroleerde claims

Opgehaald op 2026-11-02. Bedragen in miljoen euro tenzij anders vermeld. De controles zijn gericht op het herstel. De tabel bevat 18 claims; een bevestigde bronwaarde bevestigt niet automatisch de volledige kostenraming.

| # | Claim en vindplaats | Resultaat |
|---|---|---|
| 1 | [WON-1502, VRO tabel 15, SAH-warmteprojecten](https://www.rijksfinancien.nl/memorie-van-toelichting/2027/OWB/XXII), 2030 | 38,5 bevestigd, los van SAH 10,2; afgerond 39. |
| 2 | WON-1502, dezelfde tabel, Renovatieversneller | 2,350 bevestigd; afgerond 2. |
| 3 | WON-1502, Energiehuis, twee instrumentcategorieën | 3,800 + 0,467 = 4,267 bevestigd; afgerond 4. |
| 4 | WON-1502, soortenmanagement, 2030 | 6 bevestigd; de KEF-regel is 0. |
| 5 | WON-1502, Groningen, 2030 | 127,779 + 5,015 + 3,501 + 4,478 + 1 + 0,5 + 0,75 = 143,023 bevestigd; corporatieregel 0. |
| 6 | WON-1502, NPLW, twee instrumentcategorieën | 9 + 2,023 = 11,023 bevestigd. |
| 7 | [WON-1503, KGG artikel 31, organisatie warmte](https://www.rijksfinancien.nl/memorie-van-toelichting/2027/OWB/XXIII) | Subsidie 4 in 2030 en personele opbouw bevestigd. |
| 8 | WON-1503, kapitaalstorting warmte | 21 in 2026, 40 in 2027 en 0 in 2030 bevestigd; geen bewijs van een overnameprijs. |
| 9 | [WON-1507, KiK, CU_315, p. 277](https://www.cpb.nl/system/files/cpbmedia/CPB_Keuzes-in-Kaart-2027-2030.pdf) | WEii-norm na renovatie vanaf 2028 en onderscheid naar gebruiksfunctie bevestigd. |
| 10 | WON-1507, GL-PvdA_204 | Inregelen bij vervanging of onderhoud bevestigd; het fiche geeft geen prijs. |
| 11 | [WON-1508, ontwerpbesluit, §5.1.3, p. 17](https://zoek.officielebekendmakingen.nl/blg-1262698.pdf) | Private naleving 77,718814 en corporaties 13,389300 bevestigd; totaal 91,108114 is niet de private populatie. |
| 12 | WON-1508, §5.1.4, p. 18 | Private investering 1.798,186233, corporaties niet additioneel en gemiddeld 25% subsidie buiten de bruto raming bevestigd. |
| 13 | WON-1508, §5.2, p. 19 | 39,4 totaal, piek 2029-2030, middelen beschikbaar en reservering 29 voor een later scenario van circa 19 bevestigd; 20 per jaar is herkenbaar een aanname. |
| 14 | [WON-1523, Techniek Nederland, p. 3](https://www.tweedekamer.nl/downloads/document?id=2025D15017), inregelprijs | Circa 500 euro per woning bevestigd als brancheanker, geen landelijke jaarraming. |
| 15 | WON-1523, p. 2-3, populatie en bestaande plicht | 80% van 7 miljoen niet optimaal ingesteld en formele inregelplicht bij nieuwe ketels bevestigd; extrapolatie naar de vervangingsstroom is een aanname. |
| 16 | [WON-1524, Milieu Centraal, kostentabel](https://www.milieucentraal.nl/energie-besparen/duurzaam-verwarmen-en-koelen/hybride-warmtepomp/) | Bruto 6.200 euro, 8.300 met nieuwe ketel en subsidie 2.125 bevestigd; zie blokkerend punt 1 voor de verwerking. |
| 17 | [WON-1525, Installatie.nl, 30 januari 2025](https://www.installatie.nl/nieuws/markt-cv-ketels-weer-op-ouderwets-niveau/), leveringen 2024 | 434.000 ketels en 110.000 pompen bevestigd als gerapporteerde branchecijfers; geen woningvervangingsprognose voor 2030. |
| 18 | [WON-1526, CBS, 5 oktober 2026](https://www.cbs.nl/nl-nl/nieuws/2026/41/minder-nieuwbouwwoningen-verkocht-in-tweede-kwartaal-meer-bestaande-woningen) | Bijna 59.000 bestaande koopwoningen in het tweede kwartaal bevestigd; geen jaartotaal of labelverdeling. |

De webtool kon de KiK-PDF niet ophalen; een rechtstreekse download van exact de geregistreerde URL gaf HTTP 200. CU_315 en GL-PvdA_204 zijn met `pdftotext -layout` in het geheugen gelezen. Screenshots van de labeltabellen gaven een cachefout; de beschikbare PDF-tekstlaag onderscheidt de kolommen en populaties. Deze technische beperkingen zijn niet als inhoudelijke fouten gerekend.

## Gerichte technische controle

Een tijdelijke Python-controle in het geheugen slaagt voor JSON, unieke maatregel- en bron-ID's, bestaande pakketverwijzingen zonder doublures, overeenkomst van huidige vlaggen met `huidigBeleid` en `p-huidig`, volledige lokale bronobjecten, geordende numerieke banden, half-dubbelbanden bij schattingen en nullvelden bij onbekende kosten. Resultaat: 55 maatregelen, 23 huidig, negen pakketten, 26 bronnen en 219 bronobjecten; kostenstatussen 25 bron, negen geschat, 21 onbekend. Zes stromingen en alle vier hoekkwadranten zijn aanwezig.

De herstelberekeningen zijn rekenkundig bevestigd: Groningen 143,023; labelnorm circa 91,3 afgerond 91; hybride norm 1.350,4 afgerond 1.350; waterzijdig inregelen 173,6 afgerond 174. Dit is controle van de invoerberekeningen, geen berekening van beleidsscores. Rekenkundige juistheid verhelpt de subsidiedubbeltelling niet.

## Herstelpunten en verbeterpunten, niet blokkerend

1. **Inregelbasis expliciet als aanname formuleren.** `m-gl-waterzijdig.kosten.toelichting` stelt na de beperkte feitelijke naleving dat de basis die kosten niet bevat. Een lage slagingskans van offertes bewijst geen landelijke nul. Het gehanteerde additionele aandeel van 80% is al als aanname gemarkeerd en de band is ruim; maak de basiszin daarmee consistent en onderscheid verbetering van naleving van uitbreiding naar onderhoud. Er is hier geen bewezen materiële bedragfout en de bestaande verplichting wordt niet verzwegen.
2. **Behoud de aandachtspunten bij overdracht.** De verschillende investeringsbases van SP en labelnorm zijn nu benoemd, maar moeten vóór scoring gelijk worden gemaakt. Leg bij het sjabloon de subsidieafhankelijkheid, gedeelde woningen en conflicten vast en normaliseer onbekende kosten volgens H11.46. De aanvullende zoektoelichtingen bij andere onbekende normen gelden niet als volledige kostentoets; waar een volume wel kan worden bepaald, blijft de schattingsroute uit H4.4 verplicht. Dit vormt geen aanvullende inventarisronde buiten H11.48.
3. **Synchroniseer de leesbare status bij inhoudelijk herstel.** `inventaris.md` noemt nog concept. Alleen de JSON-status is door deze toets gewijzigd, volgens de opleverregel voor de toetser.

Er zijn geen afzonderlijke verbeterpunten die een extra toetsronde vragen. De volgende toets controleert deze herstelpunten steekproefsgewijs; de volledige controle van beslissende kosten en effecten blijft bij de dossiertoets volgens H11.49. `kader-subthema.*` en andere mappen zijn niet gewijzigd.

## Verslag aan de hoofdagent

Oordeel: afgekeurd, inventaris verduurzaming-woningvoorraad, ronde 2.
Blokkerende punten: één, de nieuwe hybride kostenraming telt het gesubsidieerde aanschafdeel dubbel met ISDE; ronde-1-punten 1 tot en met 4 zijn opgelost.
