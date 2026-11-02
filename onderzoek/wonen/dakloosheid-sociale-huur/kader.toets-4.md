# Dakloosheid en sociale huur, kaderversie 2, toets 4

Toetser: pc-toetser (Finn). Datum: 2026-11-02.

Getoetst: `kader-subthema.json` en `kader-subthema.md`, met `bronnen-kader.json` als bronregister. Toetskader: `.claude/agents/pc-toetser.md` volledig, `docs/methodiek.md` v1.9, in het bijzonder 4.2, 8.9 en H11.47-51 inclusief de verduidelijking natuurlijke ondergrens, `docs/bronarchitectuur.md` en `onderzoek/README.md`.

Dit is de beperkte toets van de ankerwijziging in commit `3c2d426`, ten opzichte van het eerder goedgekeurde kader (`kader.toets-3.md`). De volledige wijziging in beide kaderbestanden is gelezen. In het JSON zijn alleen de drie opgegeven subdoelen en KL-WON-1301, KL-WON-1302 en KL-WON-1310 inhoudelijk veranderd, naast versie en status. De overige zes subdoelen zijn gelijk gebleven. Nieuwe bevindingen buiten die wijziging blokkeren uitsluitend bij integriteit (H11.48).

Bronscript volgens de opdracht: alle verwijzingen akkoord behalve WON-1354, waarvoor het script het CBS-portaal niet kon lezen. Die uitzondering is hieronder zelfstandig gecontroleerd. Dit rapport is geen nieuwe volledige bronscriptcontrole.

## Oordeel: **goedgekeurd**

De schaal van `dakloze-mensen` voldoet aan H11.50: 0 is zowel de natuurlijke ondergrens als de internationaal onderschreven uitbanning; 85,8 duizend is de hoogste relevante waarde, afkomstig uit de basislijnband voor 2035. De alternatieve ankers en beide horizonbanden zijn correct berekend. De schaal is herkenbaar als anker en wordt niet voorgesteld als Europese vergelijking of Nederlandse percentielschaal.

Huisuitzettingen en zoektijd blijven buiten de berekening, met expliciete ontbrekende basislijnen en kennislacunes. Hun aanvullende eis van een expliciet getalsoptimum moet worden hersteld wegens de verduidelijking over de natuurlijke ondergrens. Die tekstfout verandert nu geen score: een onderbouwde basislijn ontbreekt nog steeds. Het is geen verzonnen bronwaarde, onjuist citaat of overtreding van een harde regel uit 6.2, en daarom hier geen blokkerende integriteitsfout (H11.47).

Alleen de JSON-status is op `goedgekeurd` gezet. De inhoud herstellen blijft aan de maker. Deze goedkeuring betreft de afgebakende kaderwijziging, geen dossier, beleidsscore, publiekstekst of volledige goedkeuring van de signaleringscheck voor Wonen.

## Blokkerende punten

Geen.

## Zelfstandig gecontroleerde claims en bronnen

De volgende bronnen zijn in deze toets zelf opgehaald. De CBS-API's zijn rechtstreeks met Python gelezen. De overige documenten zijn via de webtool en/of rechtstreeks als PDF geopend en met `pdftotext` gecontroleerd. De webtool kon de grote WoON-2024-PDF niet verwerken; rechtstreeks ophalen en tekstextractie lukten wel.

| Claim | Controle en resultaat |
| --- | --- |
| Dakloze mensen in 2022 | WON-1303: gefilterde CBS-respons bevestigt 26,6 duizend, totaal T009002, 2022JJ00. |
| Dakloze mensen in 2023 | WON-1302: dezelfde populatie, 30,6 duizend, 2023JJ00. |
| Dakloze mensen in 2024 | WON-1301: dezelfde populatie, 33,0 duizend, 2024JJ00. |
| Begin en status van de reeks | WON-1304: tabel 85616NED begint in 2022; cijfers voorlopig; laatste wijziging 28 januari 2025. De toelichting kondigt 2025 aan voor eind 2025 of begin 2026. |
| Ontbrekende rij voor 2025 | WON-1354: de exacte geregistreerde URL retourneert geldig JSON met `value: []`, dus nul rijen. Dit is geen nulmeting en geen onleesbare respons. De claim in KL-WON-1301 is bevestigd. |
| Oudere metingen voor het slechte anker | WON-1306: alle vijftien beschikbare jaartotalen uit 2009-2024 opnieuw in code opgeteld uit registers en bijschatting. Maximum 39,3 duizend in 2018. Ook deze door CBS naast elkaar gepubliceerde waarden liggen onder 85,8; 2019 ontbreekt. De oudere reeks hoeft daarvoor niet aan de standaardtrend te worden vastgeplakt. |
| Internationaal doel en richting | WON-1307: beëindiging en uitbanning van dakloosheid staan in de verklaring. De handtekeningenlijst bevat de 27 genoemde landen en de genoemde Europese instellingen en organisaties. Nederland staat met Paul Blokhuis op pagina 12. Een Nederlands kabinetsdoel is dus niet de enige grondslag voor het optimum. |
| Politieke markering | WON-1308: de drie pagina's tellende kamerbrief noemt beëindiging in 2030 en reductie naar nul. Het kabinetsoordeel blijft terecht een markering; het vervangt de ankergrondslag niet. |
| Actieplan en opvangduur | WON-1353: pagina's 5-6 verbinden terugdringing met de Lissabon-ambitie. Doelstelling 2 betreft verblijf in opvang, niet actieve zoektijd van geslaagde verhuizers. De volledige tekstextractie bevat geen zoektijd of wachttijd. |
| Uitzettingsdoelstellingen | WON-1307, pagina 4, en WON-1353, pagina 6, betreffen preventie waar mogelijk en hulp naar passende huisvesting. De brochure met nul in de titel is op pagina 28 van het actieplan aanvullende informatie, geen zelfstandige doelstelling. |
| Actuele uitzettingen en definitie | WON-1327, pagina 1: circa 1.300 daadwerkelijke uitzettingen in 2024; rechterlijke vonnissen zijn een andere grootheid. Het betreft een enquête, naar corporatiesector geëxtrapoleerd. |
| Vergelijkbaarheidsvoorbehoud | WON-1327, voetnoot 1 op pagina 1: wisselende deelnemers kunnen verschillen tussen jaaruitkomsten veroorzaken. De verwerking als reeksbreuk en het niet kiezen van een willekeurig vergelijkbaar venster blijven terecht behouden. Dat een uitzetting soms onvermijdelijk is, is geen bewijs dat een uitkomst dichtbij nul zelf schadelijk is. |
| Actieve zoektijd 2024 | WON-1323, tekst bij figuur 4.6: 28 maanden voor recent verhuisde corporatiehuurders; de figuurkop noemt inderdaad 29. De beperking tot geslaagde verhuizers is benoemd. |
| Actieve zoektijd 2021 | WON-1351, hoofdstuk 4: 27 maanden voor dezelfde grootheid. Met twee metingen ontbreekt een basislijnband volgens de toegepaste trendregels. |
| Frequentie en andere wachttijdmaat | WON-1321 bevat de aangehaalde vierjaarsfrequentie. WON-1324 bevestigt dat de uiteenlopende verdeelsystemen niet tot één landelijk gemiddelde inschrijftijd of zoekduur kunnen worden samengevoegd. Dat is geen weerlegging van de afzonderlijke WoON-meting en levert geen optimum op. |

Bronlinks: [CBS 2022](https://opendata.cbs.nl/ODataApi/odata/85616NED/TypedDataSet?$filter=Persoonskenmerken%20eq%20%27T009002%27%20and%20Perioden%20eq%20%272022JJ00%27&$format=json), [CBS 2023](https://opendata.cbs.nl/ODataApi/odata/85616NED/TypedDataSet?$filter=Persoonskenmerken%20eq%20%27T009002%27%20and%20Perioden%20eq%20%272023JJ00%27&$format=json), [CBS 2024](https://opendata.cbs.nl/ODataApi/odata/85616NED/TypedDataSet?$filter=Persoonskenmerken%20eq%20%27T009002%27%20and%20Perioden%20eq%20%272024JJ00%27&$format=json), [CBS 2025, lege respons](https://opendata.cbs.nl/ODataApi/odata/85616NED/TypedDataSet?$filter=Persoonskenmerken%20eq%20%27T009002%27%20and%20Perioden%20eq%20%272025JJ00%27&$format=json), [CBS toelichting](https://opendata.cbs.nl/ODataApi/odata/85616NED/TableInfos?$format=json), [CBS historische waarden](https://www.cbs.nl/nl-nl/nieuws/2025/05/33-duizend-mensen-dakloos-begin-2024), [Lissabon](https://ec.europa.eu/social/BlobServlet?docId=24120&langId=en), [kamerbrief](https://open.overheid.nl/documenten/ronl-2639de7032d6cb6bdfecdfb3581259dfd10c6218/pdf), [actieplan](https://zoek.officielebekendmakingen.nl/blg-1065860.pdf), [Aedes-monitor](https://aedes.nl/media/document/corporatiemonitor-huurschulden-en-huisuitzettingen-2025), [WoON 2024](https://www.rijksoverheid.nl/site/binaries/site-content/collections/documents/2025/04/10/kernpublicatie-woon-24/Tussen+wensen+en+wonen+Resultaten+van+het+WoonONderzoek+Nederland+2024.pdf), [WoON 2021](https://www.volkshuisvestingnederland.nl/site/binaries/site-content/collections/documents/2022/06/08/kernpublicatie-van-het-woon2021-onderzoek/Kernpublicatie-WoON-2021.pdf), [Aw](https://zoek.officielebekendmakingen.nl/blg-1235507.pdf) en [RIGO](https://www.rijksfinancien.nl/sites/default/files/extrainfo/ibos/2025%20IBO%20Huursector%20Bijlage%203%20Rapportage%20Stand%20van%20de%20woonruimteverdeling.pdf).

## Ankers, basislijn en gevolgen elders

Met Python opnieuw berekend uit de drie CBS-waarnemingen: OLS-helling 3,2 duizend per jaar. Met minder dan vijf metingen na de breuk blijft het midden 33,0. De onbegrensde veranderingen zijn 19,2 voor 2030 en 35,2 voor 2035. De factor 1,5 wordt op die verandering toegepast: de bovengrenzen zijn 61,8 en 85,8, met ondergrens 33,0. Het fysieke bereik bindt niet. Dit zijn methodische trendbanden, geen CBS-betrouwbaarheidsintervallen.

De ankerbreedte is 85,8. Een kwart naar binnen geeft 21,45 en 64,35, exact de opgeslagen `schaalAlternatief`. De reeks heeft drie metingen en de basislijn heeft een band. De uitzonderingsvoorwaarden van H11.50 leveren geen blokkade op. Een bron voor Europese vergelijkbaarheid wordt niet gesuggereerd.

Door de wijziging tellen drie in plaats van twee subdoelen mee, binnen H11.38. `dakloze-mensen` meet ontbreken van huisvesting, de twee deprivatie-indicatoren een ander kenmerk bij particuliere huishoudens. Er is geen nieuw totaal naast een deelgroep van dezelfde indicator ingevoerd (H11.30). De bekende dekkings- en overlapbeperkingen blijven benoemd; effecten mogen bij latere scoring niet dubbel worden geboekt (H11.6, 33 en 45). Groepen, kwetsbaarheid, vrijheid en kosten zijn niet aangepast. Inventaris, sjabloon, scoring, maatregelkosten en pakketkeuze vallen buiten deze toets.

## Herstelpunten, zonder nieuwe toetsronde

1. **Natuurlijke ondergrens:** `huisuitzettingen-corporaties.toelichting`, `zoektijd-corporatie.toelichting`, KL-WON-1310, KL-WON-1302 en de overeenkomstige passages in `kader-subthema.md` verlangen ten onrechte steeds een expliciet getalsoptimum. H11.50 laat ook een natuurlijke probleemvrije ondergrens toe bij vastgestelde richting. Ontbrekende doeltaal is op zichzelf geen afwijzingsgrond; onvermijdelijkheid is niet hetzelfde als een schadelijk niveau dichtbij nul. Beschrijf voor zoektijd bovendien de reeds benoemde beperking van de richtingbron. Handhaaf de ontbrekende basislijnen zolang de data ze niet dragen; verzin geen horizonwaarden. De drie-metingenvoorwaarde voor een anker mag niet zonder toelichting gelijk worden gesteld aan de eis van een lange vergelijkbare percentiel- of trendreeks: H11.50 laat expliciet oudere, naast elkaar gepubliceerde metingen toe. Dit herstel verandert met de nu ontbrekende basislijnen geen geldige beleidsscore en is daarom niet blokkerend.
2. **Signalering actualiseren:** `onderzoek/wonen/signalering.json`, P-14, koppelt correct aan `dakloze-mensen`, maar zegt nog dat de schaal null is en het subdoel niet meetelt. Dat is door versie 2 achterhaald. Werk die toelichting bij wanneer het goedgekeurde kader wordt overgenomen. Het probleem blijft gekoppeld; deze tekstboeking verandert geen berekening. De wijziging valt buiten de schrijfbevoegdheid van deze toets.
3. **Vindplaats:** `dakloze-mensen.schaal.bron.vindplaats` noemt pagina 4 voor het citaat over de voortgang naar uitbanning. Die passage staat op PDF-pagina 5, terwijl de overeenkomst over beëindiging wel op pagina 4 staat. De passage bestaat en draagt het anker; alleen de paginaverwijzing is fout.

Deze punten raken geen verkeerd overgenomen bronwaarde of hard pakketverbod. Volgens H11.47-48 verwerkt de maker ze zonder extra toetsronde.

## Controle 11: signalering en beperkte reikwijdte

`onderzoek/wonen/signalering.json` is mede gelezen. De zoektocht noemt alle zes hoofdgroepen en zes stromingen, plus aanvullende betrokkenen; niet gevonden onderzoek is herkenbaar als zodanig vermeld. P-06 (zoektijd) en P-14 (dakloosheid) zijn breed en gekoppeld aan bestaande subdoelen. P-16 (uitzettingen), P-15 (urgentiecasus) en P-21 (voorrang) blijven signalen; de casus en partijposities worden niet als gemeten verdeling gepresenteerd. Hun koppelingen verdwijnen niet door de ankerwijziging. Signalen bepalen geen ankers of punten.

De themabrede conceptcheck bevat daarnaast vijf brede problemen met koppeling `geen`: P-01, P-09, P-13, P-18 en P-26. H8.9 en H11.51 vragen hiervoor nog een kaderkoppeling of kennislacune. Dit bestaande volledigheidspunt is niet veroorzaakt door de drie gewijzigde subdoelen en is geen nieuwe integriteitsbevinding. Het blijft een herstelopgave voor de themabrede signaleringscheck en wordt onder de expliciete beperkte reikwijdte van H11.48 geen nieuw afkeurpunt van deze ankerwijziging. De bronclassificaties van die andere problemen zijn hier niet volledig hertoetst.

## Verbeterpunten

Houd bij publicatie de markering van het anker en de beperkte leeftijds- en registerdekking direct zichtbaar. Pas bij de latere dossiertoets het bewijslabel en de effectschaling voor indicatieve effecten consequent toe op de ankerbreedte. De eerdere verbeterpunten uit ronde 3 buiten deze wijziging blijven staan; die worden hier niet opnieuw geopend.

## Technische controle en oplevering

Gerichte Python-controle geslaagd: JSON leesbaar, 34 unieke bron-ID's en 83 complete verwijzingen met bestaand ID, citaat en vindplaats. De wijzigingsafbakening is met de ouder van `3c2d426` vergeleken. Trendbanden, alternatieve ankers en het maximum van de gepubliceerde historische CBS-reeks zijn in code nagerekend. WON-1354 is handmatig via de exacte API-URL gecontroleerd, met nul rijen als resultaat.

Bij oplevering zijn JSON en schrijfbereik opnieuw gecontroleerd: uitsluitend de status in het bestaande kader en dit nieuwe rapport verschillen van de startversie. De controle op het verboden leesteken slaagt; `git diff --check` slaagt eveneens. Een applicatiebuild is niet van toepassing op een toetsrapport en statuswijziging. Volgens de expliciete omgevingsnotitie worden geen git-schrijfacties uitgevoerd; de runner legt deze twee bestanden na afloop vast.

## Verslag aan de hoofdagent

Oordeel: goedgekeurd, dakloosheid-sociale-huur, kaderversie 2, beperkte ankerschaaltoets.
Blokkerende punten: geen; drie herstelpunten zonder nieuwe toetsronde.
