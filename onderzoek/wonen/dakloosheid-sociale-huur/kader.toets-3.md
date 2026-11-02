# Subthema dakloosheid-sociale-huur, nieuwe versie, ronde 3

Toetser: pc-toetser (Finn). Datum: 2026-11-02.
Getoetst: `kader-subthema.json`, `kader-subthema.md` en `bronnen-kader.json` in deze map. Ronde 2: `kader.toets-2.md`. Laatste herstelcommit: `aaac9442df93ac0eaccb32a0e24826f6bce1abd5`; de volledige diff is gelezen. Deze drie bestanden zijn daarna tot de huidige toets niet gewijzigd.
Toetskader: `.claude/agents/pc-toetser.md`, `docs/methodiek.md` v1.6, inclusief H11.1-46, `docs/bronarchitectuur.md` en `onderzoek/README.md`.
Bronscript volgens de opdracht: alle verwijzingen ok. De inhoudelijke bronsteekproef hieronder is zelfstandig opgehaald.

## Oordeel: **goedgekeurd**

Het enige blokkerende punt uit ronde 2 is opgelost. Het deelnemersvoorbehoud wordt nu volgens H11.36 verwerkt. De huisuitzettingsindicator behoudt de actuele schatting, maar heeft geen schaal of berekende basislijn meer. De twee andere meetellende subdoelen blijven behouden; het minimum van H11.38 wordt gehaald. Het herstel introduceert geen nieuwe blokkerende fout.

Alleen `status` in `kader-subthema.json` is op `goedgekeurd` gezet. Deze goedkeuring betreft de nieuwe kaderversie, niet een dossier, beleidsscore of publiekstekst. Het themakader en de afzonderlijke status van de oude subthemaversie zijn niet gewijzigd. Dit is de laatste toets na twee herstelrondes; er wordt geen extra herstelronde voorgesteld.

## Hercontrole van ronde 2

Ronde 2 bevatte één blokkerend punt met de volgende herstelvoorwaarden:

| Voorwaarde | Bevinding ronde 3 | Opgelost? |
| --- | --- | --- |
| Verwerk het bronvoorbehoud volgens H11.36 | `subdoelen[id=huisuitzettingen-corporaties].basislijn` en `.toelichting`, KL-WON-1310 en paragraaf 4.6 erkennen dat de wisselende deelnemers de jaarvergelijkbaarheid raken en daarom als reeksbreuk tellen. | Ja |
| Onderbouw een vergelijkbaar venster; kies geen willekeurig breukjaar | De bron wijst geen vergelijkbare deelreeks aan. Het kader kiest geen breukjaar en construeert geen trend uit een willekeurige selectie. | Ja |
| Zonder tien vergelijkbare metingen: actuele schatting behouden, schaal null met lacune | `huidig` blijft 1.300 huishoudens in 2024. `schaal` en `schaalAlternatief` zijn null; KL-WON-1310 verklaart waarom. | Ja |
| Verwerk de consequentie voor de basislijn | Beide horizonwaarden zijn null. De eerdere trend en de band 0-1.300 worden niet meer gebruikt als uitkomst of correctie voor meetonzekerheid. | Ja |
| Geen register of exacte kwantificering van meetonzekerheid verlangen | Beide eisen worden uitdrukkelijk afgewezen. De ontbrekende broninformatie betreft vergelijkbaarheid. | Ja |
| Behoud voldoende meetellende subdoelen | De twee deprivatie-indicatoren zijn inhoudelijk ongewijzigd en voldoen samen aan H11.38. Kosten en context tellen niet mee voor die grens. | Ja |

De samenvatting, subdoelentabel, overlapbespreking en slottekst sluiten op deze verwerking aan. Het herstel maakt van een ontbrekende basislijn geen nulwaarde. Het veld `methode: standaardtrend` blijft staan als methodeaanduiding; de expliciete nulls en toelichting maken duidelijk dat geen trend is berekend.

## Blokkerende punten

Geen.

## Zelfstandige bron- en cijfersteekproef

Op 2026-11-02 zijn de Aedes-monitor en de Lissabon-verklaring via de webtool geopend. Zeven gefilterde CBS-/Eurostat-responsen zijn rechtstreeks met Python opgehaald: WON-1311, 1313, 1314, 1316, 1326, 1329 en 1330. De percentielen zijn opnieuw uit de opgehaalde landenwaarden berekend. Er zijn geen nieuwe numerieke ramingen toegevoegd door de laatste herstelcommit; vooral de ingetrokken schaal en basislijn zijn daarom gecontroleerd, naast de behouden cijfers.

| Claim | Controle en resultaat |
| --- | --- |
| Actuele Aedes-schatting | Pagina 1 bevestigt circa 1.300 uitgezette huishoudens in 2024. Het betreft corporaties, niet alle verhuurders. WON-1327. |
| Definitie | Pagina 1 onderscheidt daadwerkelijke uitzetting van het rechterlijke vonnis. WON-1327. |
| Vonnissen en verhouding | Pagina 1 noemt 4.400 vonnissen en circa 30% uitzettingen. 1.300 / 4.400 is afgerond 30%. WON-1327. |
| Enquêtedekking | Pagina 1 noemt meer dan 120 corporaties, samen 50% van de corporatiewoningen, met extrapolatie naar de sector. WON-1327. |
| Vergelijkbaarheid | Voetnoot 1 waarschuwt voor verschillen tussen jaren door wisselende deelnemers. De bron benoemt geen bruikbaar deelvenster. De verwerking als reeksbreuk volgt uit H11.36. WON-1327. |
| Behouden jaarlabels | De PDF-tekst bevat de tien uitzettingsramingen 2015-2024. Ze worden uitsluitend beschreven; de schaal is ingetrokken. WON-1327. |
| Richting uitzettingen | Lissabon, pagina 4, ondersteunt preventie waar mogelijk. Dit is geen wettelijk nuldoel. WON-1307. |
| Nederlandse deprivatie lage inkomens | De gefilterde cel bevestigt 5,4% in 2023 met vlag e; de afbakening is onder 60% mediaan. WON-1311. |
| Nederlandse deprivatie kinderen | De gefilterde cel bevestigt 2,2% in 2023 met vlag e; leeftijd onder 18, alle inkomens. WON-1314. |
| EU-schaal lage inkomens | Zelf opgehaald: 26 EU-landen, Ierland ontbreekt. P10/P25/P75/P90 zijn 3,7 / 5,1 / 14,65 / 15,95. WON-1313. |
| EU-schaal kinderen | Dezelfde landendekking. Percentielen opnieuw berekend: 1,85 / 3,225 / 8,775 / 11,4. WON-1316. |
| Nederlandse reeks lage inkomens | Breukvlag b op 2016 bevestigd. Daarna 2017/2018/2019/2020/2023: 4,3 / 3,5 / 4,4 / 5,6 / 5,4. WON-1329. |
| Nederlandse reeks kinderen | Dezelfde breukvlag en meetjaren; waarden 1,0 / 1,6 / 2,2 / 2,1 / 2,2 bevestigd. WON-1330. |
| Resterende standaardtrends | Met code nagerekend op bovengenoemde reeksen: midden lage inkomens 5,6 in beide horizons, band 5,4-8,3 en 5,4-10,3; kinderen midden 2,2, band 2,2-4,0 en 2,2-5,3. H11.16, 23 en 27 correct toegepast. |
| Kostensubdoelnoemer | CBS 71486NED bevestigt 8.474.674 particuliere huishoudens in 2026. WON-1326. |

Bronnen: [Aedes-monitor 2025, pagina 1](https://aedes.nl/media/document/corporatiemonitor-huurschulden-en-huisuitzettingen-2025), [Lissabon-verklaring, pagina 4](https://ec.europa.eu/social/BlobServlet?docId=24120&langId=en). De exact gefilterde API-URL's staan onder de genoemde bron-ID's in `bronnen-kader.json`. De steekproef bevestigt de bronwaarden; de EU-percentielen en trendbanden zijn eigen verificatieberekeningen, geen door de bron gepubliceerde prognoses.

## Overige methodiekcontrole en gevolgen van het herstel

- H4.1, H4.4 en H11.1, 14, 20-26, 38-39: verdeling, kosten en vrijheid blijven aanwezig. De ontbrekende bovenkant, dakloosheidsmeting buiten de huidige populatie en toegang tot sociale huur zijn als lacunes beschreven. De beperkte meetbaarheid wordt niet als volledige dekking gepresenteerd. De twee meetellende indicatoren houden uitsluitend D1.
- H11.11-12, 16, 23, 26-28 en 35-36: de resterende trends zijn ongewijzigd en gecontroleerd. De Aedes-basislijn is volledig ingetrokken; er is geen nieuwe prognose of willekeurig breukjaar ingevoerd.
- H11.6, 19, 30, 33 en 45: de ondeugdelijke vergelijking van huishoudens met gedepriveerde personen uit ronde 2 is verwijderd. Voor huisuitzettingen wordt geen overlapfactor meer afgeleid. De twee deprivatie-indicatoren houden hun eerder gemotiveerde overlap van circa 14,8%, met expliciete verschillen in jaar en populatie. De aanwijzing voor latere scoring blijft nodig; zij is geen exacte effectoverlap.
- H5.4 en H11.13, 18, 29, 32 en 34: dit herstel verandert geen groepsindeling of kwetsbaarheidsregel. De beperkingen van de bestaande indeling staan nog in KL-WON-1311. De 60%-mediaangrens wordt niet gelijkgesteld aan het eerste inkomenskwintiel.
- H11.2-10, 15, 17, 31, 37 en 40-46 zijn voor zover van toepassing nagelopen: geen beleidsscores berekend, geen herkomst aan blinde scoring toegevoegd, bronverwijzingen behouden. Inventaris, steelmans, maatregelkosten, dekking, incidentie, spiegelrun, pakketkeuze en robuustheid horen bij vervolgfases en worden met dit kader niet goedgekeurd.

## Verbeterpunten, niet blokkerend

1. Het eerste verbeterpunt uit ronde 2 blijft staan: KL-WON-1304 zegt nog dat de inwerkingtreding niet in de geopende bronnen is vastgesteld, terwijl WON-1352 elders al correct is verwerkt. De indicator voor administratieve lasten krijgt hierdoor geen onjuiste waarde of score. Werk de lacunetekst bij een volgende inhoudelijke kaderversie bij.
2. Houd bij publicatie de beperkte dekking uit de samenvatting zichtbaar. De score kan zware woondeprivatie van al gehuisveste personen meten, niet de volledige dakloosheid, de toegang van alle woningzoekenden of uitzettingen bij alle verhuurders. H11.21 staat de benoemde kennislacunes toe.
3. De richting van de deprivatie-indicatoren steunt op adequate huisvesting en de SDG-koppeling; KL-WON-1312 benoemt de indirecte koppeling. Ook de overlapaanwijzing gebruikt verschillende jaren en populaties. Dit zijn benoemde beperkingen, geen nieuwe fout door het herstel.

## Technische controle en afbakening

Gerichte Python-controle met assertions geslaagd: JSON leesbaar, 32 unieke bron-ID's en 69 volledige bronverwijzingen met bestaande ID, citaat en vindplaats. Vergelijking met de ouder van de herstelcommit bevestigt dat alleen het huisuitzettingssubdoel en KL-WON-1310 inhoudelijk zijn aangepast in het kader. De overige acht subdoelen, inclusief het kostensubdoel, en het bronregister zijn ongewijzigd. De beide EU-percentielsets en vier resterende horizonbanden zijn nagerekend. Dit is geen nieuwe volledige bronscriptcontrole.

Bij oplevering zijn uitsluitend dit toetsrapport en de statusregel in `kader-subthema.json` gewijzigd. `git diff --check` en een vergelijking met de startversie controleren die afbakening. Een applicatiebuild is niet van toepassing op een toetsrapport en statuswijziging. Volgens de expliciete sandboxnotitie worden geen git-schrijfacties uitgevoerd; de runner legt de wijzigingen na afloop vast.

## Verslag aan de hoofdagent

Oordeel: goedgekeurd, subthema dakloosheid-sociale-huur, nieuwe versie, ronde 3.
Blokkerende punten: geen, het H11.36-punt uit ronde 2 is opgelost.
