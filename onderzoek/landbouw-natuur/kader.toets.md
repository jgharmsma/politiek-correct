# Toetsrapport kader Landbouw, stikstof en natuur, Ronde 2

Ronde 2 (na herstelronde 1 van maximaal 2). Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/landbouw-natuur/kader.json`, `kader.md`, `bronnen.json`.
Toetskader: `docs/methodiek.md` v1.4, inclusief hoofdstuk 11 punten 1 tot en met 37, `docs/bronarchitectuur.md`, `onderzoek/README.md` en de lessen in `.claude/agents/pc-onderzoeker.md`.
Uitkomst bronscript: 47 verwijzingen, alle 47 citaten letterlijk gevonden, geen dubbelzinnige getallen, onbekende ID's of URL-fouten.

## Oordeel: **afgekeurd**

| Subthema | Status | Reden |
|---|---|---|
| `stikstof-vergunningen` | **afgekeurd** | De punten uit ronde 1 zijn opgelost, maar het kostensubdoel schendt v1.4 en de meetellende set blijft eenzijdig op D7 |
| `toekomst-van-boeren` | concept | Voorlopig: de armoedereeks heeft drie meetjaren en geen schaal of basislijn |
| `natuurherstel` | concept | Voorlopig: geen meetellend uitkomstsubdoel |
| `water-en-bodem` | concept | Voorlopig: verdeling ontbreekt en de terugvalregel is niet onderbouwd; het kostensubdoel schendt v1.4 |
| Top-level | **afgekeurd** | Geen subthema is goedgekeurd |

De twee blokkerende punten uit ronde 1 zijn hersteld. De ammoniakbasislijn blijft nu terecht op 53,6 in 2030 en 2035, met de voorgeschreven band. `lasten-lage-inkomens` en `armoede-agrarische-huishoudens` dragen alleen D1. Goedkeuring is alsnog niet mogelijk door de nieuwe, vastgestelde v1.4-regels en de resterende eenzijdigheid.

## Blokkerende punten

1. **Alle vier subthema's, `netto-budgettaire-last`: het kostensubdoel meet de verkeerde grootheid (methodiek 4.4, H9.14 en H11.37).** Omschrijving en indicator meten telkens netto overheidsuitgaven min ontvangsten. V1.4 verplicht maatschappelijke kosten: extra overheidsuitgaven plus verplicht opgelegde private kosten, min besparingen. Belastingen, premies en toeslagen zijn overdrachten en mogen niet als kosten of opbrengst tellen. De huidige definitie kan belastingverhoging ten onrechte als kostenverlaging belonen en maakt de pakketkeuze eenzijdig. Herstel de vier kostensubdoelen en de toelichting in `kader.md` naar maatschappelijke kosten per huishouden; budgettaire effecten blijven apart in de latere dossiers.
2. **`stikstof-vergunningen`: alleen `ammoniak-per-hectare` telt mee, waardoor de uitkomst eenzijdig op D7 blijft (methodiek 4.1 en H11.21).** `areaal-onder-kdw` heeft geen schaal, `lasten-lage-inkomens` heeft geen meting en `vergunningplicht-stikstof` is context zonder waarde. Inkomen, vergunningverlening, woningbouw en bedrijfscontinuïteit kunnen daardoor alleen als klein neveneffect meetellen. KL-LAN-003 en KL-LAN-005 erkennen dit, maar lossen de scheve weging niet op. De terugvalregel voor ontbrekende verdelingsdata is niet toepasbaar: `kader.md` noemt niet per onderzochte kandidaatbron (CBS, Eurostat, OESO en planbureaus) waarom die onbruikbaar is.
3. **Top-level `groepsindeling`: boeren zijn niet zichtbaar als groep, in strijd met H11.29.** De vijf stedelijkheidsklassen tellen iedereen eenmaal en geen groep is groter dan 80 procent, maar de groep waar dit thema rechtstreeks over gaat ontbreekt. KL-LAN-004 erkent dat agrarische huishoudens niet zijn afgezonderd. Daardoor kunnen breedte en de harde kwetsbaarheidsregel effecten op boeren niet als groep laten zien. Een passende hoofdindeling of toegestane extra indeling met brondata is nodig.

## Controle van de blokkerende punten uit ronde 1

| # | Punt ronde 1 | Resultaat |
|---|---|---|
| 1 | Ammoniakbasislijn niet begrensd volgens H11.16 en H11.23 | **Opgelost.** Midden is 53,6 in 2030 en 2035; band 43,68 tot 53,6 en 35,41 tot 53,6 |
| 2 | D4 op `lasten-lage-inkomens` | **Opgelost.** Alleen D1; ook D4 bij `armoede-agrarische-huishoudens` is verwijderd |

## Verbeterpunten (niet blokkerend)

1. `kader.md` noemt methodiek v1.2 en H11 punten 1 tot en met 31. Werk dit bij naar v1.4 en punten 1 tot en met 37.
2. `ammoniak-per-hectare` gebruikt als richtingbron reductieverplichtingen voor totale ammoniakemissie. De tekst benoemt terecht dat kilogram per hectare een andere grootheid is. Zoek bij een volgende versie een bron die de richting van deze intensiteitsindicator zelf draagt.
3. `areaal-onder-kdw` heeft een herberekende reeks 2005-2024 in figuren, maar geen uitgeschreven jaartabel en daarom geen schaal. Dit is correct als lacune behandeld; een machineleesbare jaartabel kan het subdoel laten meetellen.
4. `water-en-bodem` meet alleen nitraat in grondwater. Bodemkwaliteit en ecologische waterkwaliteit blijven lacunes. De naam van het subthema is dus breder dan de meetellende set.
5. Alle stedelijkheidsklassen zijn als kwetsbaar gemarkeerd omdat armoededata per klasse ontbreken. Dat volgt de voorzichtigheidsregel, maar maakt de harde regel weinig onderscheidend. Zoek de armoede-uitsplitsing voordat dossiers worden gescoord.

## Gecontroleerde claims

Op 2026-10-31 opnieuw opgehaald: Eurostat `sdg_02_60` en `sdg_06_40`, CBS 70072ned en 83932NED, en het CBS-bericht over agrarische huishoudens. Percentielen en OLS-hellingen zijn opnieuw berekend. Het bronscript controleerde daarnaast alle 47 verwijzingen.

| # | Claim | Resultaat |
|---|---|---|
| 1 | NL ammoniak 2024 is 53,6 kg/ha | Klopt |
| 2 | NL ammoniak 2015-2024 is 62,0; 64,0; 65,4; 63,4; 60,2; 60,0; 59,1; 58,1; 55,9; 53,6 | Klopt |
| 3 | EU-27-percentielen ammoniak 2024 zijn P10 9,90, P25 13,05, P75 25,80 en P90 45,92 | Klopt, opnieuw berekend uit 27 lidstaten |
| 4 | OLS-helling ammoniak 2015-2024 is -1,102424 | Klopt |
| 5 | Nitraat NL 2007-2023 bevat 17 waarden en eindigt drie jaar op 8,34 mg/l | Klopt |
| 6 | Nederlandse nitraatpercentielen zijn P10 7,762, P25 8,34, P75 11,44 en P90 12,642 | Klopt, opnieuw berekend |
| 7 | OLS-helling nitraat over 2014-2023 is -0,554727 | Klopt |
| 8 | Bevolking 2026 is 18.130.208; de vijf stedelijkheidsklassen tellen door afronding op tot 18.130.210 | Klopt |
| 9 | Stedelijkheidsklassen: 4.714.670; 4.470.290; 3.026.300; 2.976.850; 2.942.100 | Klopt |
| 10 | CBS 83932NED telt 8.262.200 particuliere huishoudens in 2024 en 826.200 per decielgroep | Klopt |
| 11 | Laag, midden en hoog zijn daardoor 1.652.400; 4.957.200; 1.652.400 huishoudens | Klopt |
| 12 | Agrarische huishoudens: 0,7 procent arm in 2022, 400 van 56 duizend; reeks 0,8, 0,7, 0,7 in 2020-2022 | Klopt |
| 13 | 6,0 procent van agrarische huishoudens valt in het laagste inkomenskwintiel en 55,7 procent in het hoogste | Klopt |
| 14 | Alle bron-ID's uit `kader.json` bestaan en het bronscript meldt 47 van 47 citaten akkoord | Klopt |

Niet van toepassing in de kaderfase: kwadranten, steelman, spiegelrun, blind scoren en publiekstekst.

## Verslag aan de hoofdagent

Ronde 2: kader afgekeurd. `stikstof-vergunningen` is afgekeurd; `toekomst-van-boeren`, `natuurherstel` en `water-en-bodem` blijven concept. De twee fouten uit ronde 1 zijn opgelost. Blokkerend blijven de v1.4-kostendefinitie, de eenzijdige meetellende set bij stikstof en vergunningen, en het ontbreken van boeren in de groepsindeling.
