# Toetsrapport kader Landbouw, stikstof en natuur, Ronde 3

Ronde 3, de laatste na herstelronde 2. Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/landbouw-natuur/kader.json`, `kader.md`, `bronnen.json`.
Toetskader: `docs/methodiek.md` v1.4, inclusief hoofdstuk 11 punten 1 tot en met 39, `docs/bronarchitectuur.md`, `onderzoek/README.md` en de lessen in `.claude/agents/pc-onderzoeker.md`.
Uitkomst bronscript: 70 verwijzingen, alle 70 citaten letterlijk gevonden, geen dubbelzinnige getallen, onbekende ID's, onleesbare bronnen of URL-fouten.

## Oordeel: gedeeltelijk goedgekeurd

| Subthema | Status | Reden |
|---|---|---|
| `stikstof-vergunningen` | **goedgekeurd** | Twee meetellende, tegengestelde uitkomsten, geldige verdelingsterugval, maatschappelijke kosten en boeren als extra indeling |
| `toekomst-van-boeren` | **niet-gepubliceerd** | Geen twee meetellende subdoelen: de armoedereeks heeft drie meetjaren en geen schaal |
| `natuurherstel` | **niet-gepubliceerd** | Geen meetellend uitkomstsubdoel |
| `water-en-bodem` | **niet-gepubliceerd** | Alleen nitraat telt mee; de verdelingsterugval is niet per kandidaatbron onderbouwd |
| Top-level | **concept** | Een subthema is goedgekeurd; drie zijn na de laatste ronde niet gepubliceerd |

De top-level status blijft `concept`, in lijn met kaders waarin slechts een deel van de subthema's is goedgekeurd.

## Blokkerende punten

1. **`toekomst-van-boeren`, `subdoelen`: minder dan twee meetellende subdoelen (methodiek 4.1 en H11.38).** `armoede-agrarische-huishoudens` heeft geen schaal en basislijn door slechts drie meetjaren. Het kostensubdoel en de context-indicatoren tellen niet mee voor de grens van twee tot vijf. Dit subthema is na de laatste ronde `niet-gepubliceerd`.
2. **`natuurherstel`, `subdoelen`: geen meetellend uitkomstsubdoel (methodiek 4.1, H11.17 en H11.38).** `boerenlandvogels` heeft geen Nederlandse waarde, richting of schaal. Verdeling en herstelverplichting zijn eveneens leeg of context. Dit subthema is na de laatste ronde `niet-gepubliceerd`.
3. **`water-en-bodem`, `subdoelen`: slechts één meetellend uitkomstsubdoel en geen geldige terugvalregel voor verdeling (methodiek 4.1 en H11.38).** Alleen `nitraat-grondwater` telt mee. Bij `lasten-water` staat alleen dat geen bron is geopend; `kader.md` noemt niet per onderzochte kandidaatbron waarom die onbruikbaar is. Dit subthema is na de laatste ronde `niet-gepubliceerd`.

## Controle van de herstelpunten uit ronde 2

| Punt ronde 2 | Resultaat |
|---|---|
| Kostensubdoelen gebruikten de oude budgettaire definitie | **Opgelost.** Alle vier omschrijven maatschappelijke kosten volgens 4.4. De hoofdagent heeft deze verplichte tekst gezet. |
| `stikstof-vergunningen` telde alleen D7 | **Opgelost.** `factorinkomen-per-aje` voegt een afzonderlijke meetellende D1-uitkomst toe naast ammoniak per hectare. |
| Terugvalregel voor verdeling bij stikstof was niet onderbouwd | **Opgelost.** CBS, Eurostat, OESO, PBL en CPB zijn per kandidaatbron beoordeeld, met bronverwijzing en reden van onbruikbaarheid. KL-LAN-003 blijft zichtbaar. |
| Boeren waren niet zichtbaar in de groepsindeling | **Opgelost.** Agrarische huishoudens staan als extra indeling volgens H11.34, tellen mee voor de harde regel en niet voor de breedte. |
| H11 punten 38 en 39 ontbraken in de verantwoording | **Opgelost.** Het kader noemt v1.4 en punten 1 tot en met 39; het goedgekeurde subthema heeft twee meetellende subdoelen. |

## Verbeterpunten, niet blokkerend

1. `ammoniak-per-hectare` gebruikt een richtingbron over totale ammoniakemissie. Het kader benoemt de definitie-asymmetrie correct. Zoek bij een volgende kaderversie een bron die de richting van kilogram per hectare rechtstreeks draagt.
2. `areaal-onder-kdw` kan gaan meetellen zodra de herberekende jaartabel beschikbaar is. De huidige schaal `null` en prognoseband zonder midden zijn correct verantwoord.
3. Alle stedelijkheidsklassen zijn uit voorzichtigheid kwetsbaar omdat armoededata per klasse ontbreken. Dat volgt H9.12 en H11.29, maar maakt de harde regel weinig onderscheidend.
4. De naam `water-en-bodem` is breder dan de enige uitgewerkte uitkomst, nitraat in grondwater. Bodemkwaliteit en ecologische waterkwaliteit blijven kennislacunes.

## Gecontroleerde claims

Op 2026-10-31 opnieuw opgehaald: Eurostat `sdg_02_60`, `sdg_02_20` en `sdg_06_40`, CBS 70072ned en 83932NED, en het CBS-bericht over agrarische huishoudens. Percentielen en OLS-hellingen zijn onafhankelijk opnieuw berekend.

| # | Claim | Resultaat |
|---|---|---|
| 1 | NL ammoniak 2024 is 53,6 kg/ha | Klopt |
| 2 | EU-27-percentielen ammoniak 2024 zijn P10 9,90, P25 13,05, P75 25,80 en P90 45,92 | Klopt, opnieuw berekend uit 27 lidstaten |
| 3 | OLS-helling ammoniak 2015-2024 is -1,102424 | Klopt |
| 4 | NL reëel factorinkomen 2024 is 58.145,58 euro per arbeidsjaareenheid | Klopt |
| 5 | EU-27-percentielen factorinkomen 2024 zijn P10 7.686,71, P25 10.995,84, P75 33.870,82 en P90 49.838,54 | Klopt, opnieuw berekend uit 27 lidstaten |
| 6 | OLS-helling factorinkomen 2015-2024 is 165,441576 euro per jaar | Klopt |
| 7 | Nitraat NL 2007-2023 bevat 17 waarden en eindigt drie jaar op 8,34 mg/l | Klopt |
| 8 | Nederlandse nitraatpercentielen zijn P10 7,762, P25 8,34, P75 11,44 en P90 12,642 | Klopt, opnieuw berekend |
| 9 | OLS-helling nitraat over 2014-2023 is -0,554727 | Klopt |
| 10 | Bevolking 2026 is 18.130.208 en de vijf stedelijkheidsklassen tellen door afronding op tot 18.130.210 | Klopt |
| 11 | Stedelijkheidsklassen zijn 4.714.670, 4.470.290, 3.026.300, 2.976.850 en 2.942.100 personen | Klopt |
| 12 | CBS 83932NED telt 8.262.200 particuliere huishoudens in 2024 en 826.200 per decielgroep | Klopt |
| 13 | Laag, midden en hoog zijn daardoor 1.652.400, 4.957.200 en 1.652.400 huishoudens | Klopt |
| 14 | Agrarische huishoudens: 0,7 procent arm in 2022, 400 van 56 duizend; reeks 0,8, 0,7 en 0,7 in 2020-2022 | Klopt |
| 15 | 6,0 procent van agrarische huishoudens valt in het laagste inkomenskwintiel, 55,7 procent in het hoogste en het gemiddelde is 3,1 gezinsleden | Klopt |
| 16 | Alle 70 bronverwijzingen zijn door het bronscript gevonden, zonder URL-fout of dubbelzinnig getal | Klopt |

De citaten bij de terugvalregel dragen de genoemde beperkingen: CBS meet de inkomenspositie van agrarische huishoudens, Eurostat mist een inkomensdimensie, OESO waarschuwt dat de steunindicatoren geen inkomenseffect meten, PBL meet geen kostendrager en CPB geeft geen kwintielreeks. Niet van toepassing in de kaderfase: maatregelenkwadranten, steelman, spiegelrun, blind scoren en publiekstekst.

## Verslag aan de hoofdagent

Ronde 3, laatste: `stikstof-vergunningen` is goedgekeurd. `toekomst-van-boeren`, `natuurherstel` en `water-en-bodem` zijn niet gepubliceerd met reden. De ronde-2-blokkers voor maatschappelijke kosten, symmetrie, verdelingsterugval en zichtbaarheid van boeren zijn opgelost; de opnieuw opgehaalde cijfers kloppen.
