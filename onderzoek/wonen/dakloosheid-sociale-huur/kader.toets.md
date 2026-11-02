# Subthema dakloosheid-sociale-huur, nieuwe versie, ronde 1

Toetser: pc-toetser (Finn). Datum: 2026-11-02.
Getoetst: `kader-subthema.json`, `kader-subthema.md` en `bronnen-kader.json` in deze map, tegen het goedgekeurde `onderzoek/wonen/kader.json` en `onderzoek/wonen/kader.toets.md`.
Toetskader: `docs/methodiek.md` v1.6, inclusief H11.1-46, `docs/bronarchitectuur.md`, `onderzoek/README.md` en alle lessen in `.claude/agents/pc-onderzoeker.md`.
Bronscript volgens de opdracht: alle verwijzingen ok. De inhoudelijke steekproef hieronder is onafhankelijk opnieuw opgehaald.

## Oordeel: **afgekeurd**

De eerdere afkeurpunten zijn opgelost. Er resteert één nieuwe fout: de uitsluiting van de huisuitzettingsreeks berust op een onjuiste beschrijving van de beschikbare bron en een niet voorgeschreven registereis. De ontbrekende schalen voor dakloosheid en huurzoektijd zijn op zichzelf geen afkeurreden. Eerlijk benoemde onzekerheid, geschatte cijfers en het ontbreken van Ierland zijn evenmin afkeurgronden.

Alleen `status` in dit `kader-subthema.json` is op `afgekeurd` gezet. Het goedgekeurde themakader en de inhoud van de drie aangeleverde bestanden zijn verder ongewijzigd.

## Eerdere afkeurpunten

De relevante rapporten zijn gelezen via `git show e0175ed:onderzoek/wonen/kader.toets.md`, `41c2c20` en `fef5ece`. Het huidige themarapport van kaderversie 3 behandelt dit subthema niet opnieuw.

| Eerder punt | Nieuwe versie | Beoordeling |
| --- | --- | --- |
| Ronde 1, punt 4: vrijheid bij verplichte urgentie ontbreekt | `urgentieregeling` is context; `administratieve-lasten-urgentie` en KL-WON-1304 benoemen de niet gemeten lasten bij gelijk doelbereik | Opgelost volgens H4.1 en H11.14. De ontbrekende waarde wordt niet verzonnen. |
| Ronde 1, punt 5, en ronde 2: zoektijd heeft een voorlopige definitie | `zoektijd-corporatie` definieert actieve zoektijd van huishoudens die in de afgelopen twee jaar naar een corporatiewoning verhuisden, in maanden | Opgelost. Dit is uitdrukkelijk geen inschrijfduur en geen meting onder alle zoekenden. |
| Ronde 3, punt 4: geen enkel doel telt mee | Twee afzonderlijke deprivatie-indicatoren met EU-schalen; één heeft rol `verdeling` | Opgelost voor de telregel H11.38. Beperkingen van deze benadering staan hieronder. |
| Verbeterpunt ronde 3: memorie ten onrechte als parlementaire richtingbron | Dakloosheid heeft `consensus`, gedragen door de actieplanbrief en Lissabon; het nuldoel heeft soort `kabinet` | Opgelost. De memorie is alleen bron voor het voorgestelde gebod. |
| Dakloosheid heeft te weinig vergelijkbare meetjaren voor een Nederlandse schaal | Schaal blijft null, met KL-WON-1301 en een basislijn zonder verandering in het midden | Correct gehandhaafd, geen fout die een verzonnen schaal rechtvaardigt. |

## Blokkerende punten

1. **`kader-subthema.json`, `kennislacunes[id=KL-WON-1310].omschrijving` en `.benodigdeData`; `kader-subthema.md`, paragrafen 1 en 6: foutieve afwijzing van de beschikbare huisuitzettingsmetingen.**

   WON-1327 bevat op pagina 1, grafiek 2, tien gelabelde sectorramingen voor 2015-2024: 5.550, 4.800, 3.700, 3.000, 2.350, 1.700, 1.400, 1.200, 1.200 en 1.300 uitzettingen. De getallen staan ook in de uitgelezen tekst. De bron ondersteunt dus niet de afwijzing wegens een ontbrekende volledige reeks afleesbare jaartotalen. `benodigdeData` vraagt bovendien een registerreeks; H11.22 en H11.26 eisen vergelijkbare metingen, geen register of ongeschatte populatietotalen. De bron waarschuwt wel voor verschillen door wisselende enquêtedeelnemers. Dat vraagt beoordeling volgens H11.36. Het kader noemt dit voorbehoud niet en beoordeelt de feitelijk beschikbare reeks niet. [Aedes-monitor 2025, pagina 1](https://aedes.nl/media/document/corporatiemonitor-huurschulden-en-huisuitzettingen-2025).

   **Herstel:** beoordeel de tien sectorramingen, hun definitie en het vergelijkbaarheidsvoorbehoud. Zijn ze bruikbaar, werk huisuitzettingen uit met passende schaal en onzekerheid. Zijn ze onvergelijkbaar, onderbouw dat concreet en behoud een lacune zonder registereis. Dit punt verplicht geen scorebare reeks ongeacht bronkwaliteit. De fout raakt de uitsluiting van een kernuitkomst, niet alleen een formulering (H7 stap 5).

## Meetlat, symmetrie en inpassing

- **H4.1, H11.22, 26, 30, 33 en 38:** twee meetellende subdoelen, waaronder verdeling. Beide EU-schalen zijn nagerekend over 26 lidstaten in 2023. De ene populatie omvat de andere niet. De geschatte overlap is 14,85% van de kleinste populatie, ruim onder 50%. Het gebruik van januaribevolking en armoedecijfers uit 2025 voor indicatoren uit 2023 is herkenbaar een benadering, geen exacte kruistabel.
- **H4.2 en H11.25:** adequate huisvesting voor iedereen uit Lissabon draagt de richting van minder ernstige woongebreken. De SDG-metadata verbindt juist deze indicator aan dat doel. Dit is een inhoudelijke koppeling, sterker dan alleen een datasettitel of definitie. Er wordt geen wet aangevoerd die het percentage zou noemen. KL-WON-1312 beschrijft de beperking voldoende. [Lissabon, pagina 2](https://ec.europa.eu/social/BlobServlet?docId=24120&langId=en), [Eurostat, onderdelen 3 en 4](https://ec.europa.eu/eurostat/cache/metadata/en/sdg_11_11_esmsip2.htm).
- **H11.11-12, 16, 23, 27 en 35-36:** beide volledige Nederlandse deprivatiereeksen zijn opnieuw opgehaald. Na de breuk van 2016 worden vijf metingen gebruikt; 2021 en 2022 ontbreken wegens het publicatieschema. Kalenderjaren zijn correct gebruikt in de regressie. Middens, banden en fysieke begrenzing kloppen. Geen officiële prognose wordt als standaardtrend gepresenteerd. Het bronvoorbehoud bij huisuitzettingen is het afzonderlijke blokkerende punt.
- **H11.20-21 en 24:** deprivatie meet de toestand van bestaande woningen, alleen D1. Dakloosheid en zoektijd houden de toegangskant zichtbaar, zonder scorebare schaal. Voorraad en regulering zijn terecht context. De afbakening en onvolledige dekking van de CBS-schatting zijn correct beschreven. [CBS, afbakening](https://www.cbs.nl/nl-nl/nieuws/2025/05/33-duizend-mensen-dakloos-begin-2024/dakloze-mensen).
- **H11.6, 19 en 45, overlap met betaalbaarheid-huur:** `toegang-huurwoning` in het goedgekeurde kader is context met null-schaal en KL-WON-018. De nieuwe zoektijd heeft eveneens geen schaal. Er is dus geen dubbele meetellende toegangsindicator. Woondeprivatie meet een ander kenmerk dan woonlastenoverbelasting. Bij latere scoring blijven nog niet gemeten toegangseffecten op D4 meetellen. Eenzelfde toegangseffect mag daarbij niet zowel als indicatorverbetering als volledig neveneffect worden opgevoerd. Deze toets beoordeelt nog geen dossier of themapakket.
- **H5.4, H11.13, 18, 29, 32 en 34:** het subthema gebruikt de bestaande woongroepen, inkomenskwintielen en aanvullende verhuurdersgroep. Hoofdgroepen tellen op tot 17.942.942, grootste groep 63,2%, restgroep 0,63%. Onbekende kwetsbaarheid blijft beschermd. De onzekerheid over overlap van dakloze personen met andere woongroepen staat al in KL-WON-014; sociale huur en inwonende zoekenden in KL-WON-005 en KL-WON-019. KL-WON-1311 benoemt de beperkingen opnieuw, zonder onterecht een sluitende nieuwe groepsindeling te claimen.
- **H4.1, H4.4, H11.1, 14, 37-39:** kostentekst is gelijk aan de voorgeschreven maatschappelijke kostentekst in het goedgekeurde kader. Overdrachten worden uitgesloten; de huishoudensnoemer is gelijk. Vrijheidsmeting en bovenkant hebben expliciete lacunes. Administratieve kosten mogen later niet dubbel als maatschappelijke kosten en volledig D5-effect tellen.
- **Vervolgfases:** kwadranten, zes steelmans, maatregeldekking, incidentie, blinde runs, spiegelrun, pakketkeuze, robuustheid en onbekende maatregelkosten (onder meer H11.2-10 en 40-46) zijn nog niet beschikbaar. Ze zijn geen ontbrekende kaderonderdelen en worden hier niet goedgekeurd.

## Onafhankelijke claim- en cijfersteekproef

Op 2026-11-02 zijn 17 bronresponsen opnieuw opgehaald: WON-1301 t/m 1304, 1311, 1313, 1314, 1316 t/m 1320, 1325, 1326 en 1328 t/m 1330. Daarnaast zijn onderstaande rapporten en metadata inhoudelijk geopend. Er zijn geen beleidsscores berekend.

| Claim | Controle en resultaat |
| --- | --- |
| Dakloosheid 26,6 / 30,6 / 33,0 duizend in 2022-2024 | Bevestigd in de drie gefilterde CBS-responsen, WON-1301/1302/1303. |
| Drie voorlopige meetjaren, tabel start 2022 | Bevestigd in CBS TableInfos, WON-1304. De verouderde aankondiging van 2025 staat er inderdaad nog. |
| CBS dekt niet alle ETHOS-categorieën, kinderen of ouderen | Bevestigd op de methodepagina, WON-1305; geen gelijkstelling met alle dakloosheid. |
| Dakloosheidsbasislijn 33,0; bovengrenzen 61,8 en 85,8 | Helling 3,2 en berekening bevestigd volgens H11.12 en 27. |
| Ernstige woondeprivatie lage inkomens 5,4%, kinderen 2,2%, 2023 | Beide gefilterde Eurostat-cellen bevestigd, inclusief vlag e, WON-1311/1314. |
| Lage inkomens EU-P10/P25/P75/P90 | 3,7 / 5,1 / 14,65 / 15,95 bevestigd; 26 lidstaten, Ierland ontbreekt, WON-1313. |
| Kinderen EU-P10/P25/P75/P90 | 1,85 / 3,225 / 8,775 / 11,4 bevestigd; dezelfde 26 landen, WON-1316. |
| Deprivatietrend lage inkomens | Reeks 2017/2018/2019/2020/2023 = 4,3/3,5/4,4/5,6/5,4. Helling 0,274528; middens 5,6, banden 5,4-8,3 en 5,4-10,3 bevestigd, WON-1329. |
| Deprivatietrend kinderen | Dezelfde jaren = 1,0/1,6/2,2/2,1/2,2. Helling 0,172642; middens 2,2, banden 2,2-4,0 en 2,2-5,3 bevestigd, WON-1330. |
| Geen publicatie 2021 en 2022, EU-SILC dekt particuliere huishoudens | Bevestigd door SDG- en EU-SILC-metadata, WON-1309/1310. |
| Armoederisico 10,9% onder 18 en 13,4% totaal in 2025 | Bevestigd in WON-1317/1318. |
| Bevolking 18.044.027 en 3.293.205 kinderen | Totaal en som van leeftijden 0-17 bevestigd, WON-1319/1320. Overlapformule geeft 14,8459%. |
| Bevolking 2024: 17.942.942; huishoudens 2026: 8.474.674 | Bevestigd in WON-1325/1326; gelijk aan de noemers in het themakader. |
| WoON: 28 maanden corporatie en 9 maanden private huur | PDF zelfstandig opgehaald en met `pdftotext -layout` uitgelezen. Tekst bij figuren 4.6/4.7 bevestigt cijfers en geslaagde-verhuizerspopulatie; kop noemt afwijkend 29, WON-1323. |
| RIGO: regionale inschrijf- en zoekduren niet tot één landelijk cijfer samenvoegen | Methodepassage bevestigt de beperking. Geen verbod op de andere WoON-enquêtegrootheid, WON-1324. |
| Corporatievoorraad 27%, 2,4 miljoen huishoudens | Bevestigd op pagina 5 van Staat corporatiesector 2026, WON-1321. Een middel, geen toegangsuitkomst. |
| Achterstand huur/hypotheek 7,1% bij lage inkomens, 2025 | Gefilterde Eurostat-cel bevestigd, WON-1328. Geen gelijkstelling met huisuitzettingen. |
| Huisuitzettingen: 1.300 in 2024 en tien jaartotalen | Laatste waarde klopt; de afwijzing van de reeks niet. Zie blokkerend punt 1, WON-1327. |

API-selecties zijn reproduceerbaar via de exacte URL's van de genoemde bron-ID's in `bronnen-kader.json`. Bronpassages zijn ook gelezen in [de actieplanbrief](https://open.overheid.nl/documenten/ronl-2639de7032d6cb6bdfecdfb3581259dfd10c6218/pdf), [de Aw-monitor](https://zoek.officielebekendmakingen.nl/blg-1235507.pdf), [RIGO](https://www.rijksfinancien.nl/sites/default/files/extrainfo/ibos/2025%20IBO%20Huursector%20Bijlage%203%20Rapportage%20Stand%20van%20de%20woonruimteverdeling.pdf) en [EU-SILC-metadata](https://ec.europa.eu/eurostat/cache/metadata/en/ilc_sieusilc.htm).

## Verbeterpunten, niet blokkerend

1. Maak bij publicatie prominent dat een eventuele subthemascore zware woondeprivatie bij reeds gehuisveste personen meet. Dakloosheid zelf, wachtende woningzoekenden en uitstroom uit opvang krijgen daarmee geen kwantitatieve score. Dat is een expliciete databeperking volgens H11.21, geen reden om een schaal te verzinnen.
2. `zoektijd-corporatie.basislijn.toelichting` en de toelichting spreken over één meting. Het goedgekeurde kader bevat ook WoON 2021: 27 maanden. Neem die bij vervolgonderzoek mee. Ook twee golven leveren nog geen toelaatbare schaal op, zodat deze onvolledigheid het huidige schaalbesluit niet verandert.
3. De richtingbron bij zoektijd gaat over dakloosheid voorkomen en verblijf in opvang; dat is indirect bewijs voor een kortere WoON-zoektijd van alle geslaagde verhuizers. Voor een toekomstige meetellende versie verdient een bron over die concrete zoektijd de voorkeur. Nu verandert dit geen score.
4. De overlapberekening gebruikt andere populaties en jaren, met expliciete aannames. Gebruik bij het latere sjabloon zo mogelijk SILC-populaties uit 2023. De grote afstand tot de 50%-grens maakt de huidige benadering verdedigbaar.
5. De actuele inwerkingtreding van de Regiewet is niet onderzocht. Het kader beweert ook niet dat de verwachting uit januari 2026 is uitgekomen. Actualiseer dit bij de inventaris van huidig beleid; de huidige contextrol is hierdoor niet fout.
6. Deprivatie bevat overbewoning als voorwaarde en raakt daarmee de meetlat van woningbouw-aanbod. Het is een ander kenmerk, geen identieke indicator. Maak bij latere maatregelen en neveneffecten zichtbaar welk resterend effect wordt gemeten en voorkom herhaling van hetzelfde effect binnen één subthema.

## Technische controle

Gerichte Python-controle: JSON leesbaar; 30 unieke bron-ID's; 52 volledige verwijzingen met bestaande ID, citaat en vindplaats; alle genoemde KL-ID's bestaan; twee meetellende subdoelen; geen verboden leesteken. EU-percentielen, drie regressies en horizonbanden zijn met code nagerekend. Het aangeleverde positieve bronscriptresultaat is gebruikt; geen tweede volledige URL-check geclaimd. Een applicatiebuild is niet van toepassing op deze rapport- en statuswijziging.

## Verslag aan de hoofdagent

Oordeel: afgekeurd, nieuwe versie, ronde 1; de eerdere afkeurpunten zijn opgelost.
Blokkerende punten: één, de Aedes-reeks van tien huisuitzettingsramingen is op een onjuiste bronbeschrijving en een niet voorgeschreven registereis uitgesloten.
