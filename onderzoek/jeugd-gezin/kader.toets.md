# Toetsrapport kader Jeugd en gezin, Ronde 1

Ronde 1, na aanpassing aan methodiek v1.4. Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/jeugd-gezin/kader.json`, `kader.md` en `bronnen.json`.
Toetskader: `docs/methodiek.md` v1.4, hoofdstuk 11 punten 1 tot en met 39, `docs/bronarchitectuur.md`, `onderzoek/README.md` en de lessen in `.claude/agents/pc-onderzoeker.md`.
Uitkomst bronscript bij aanvang: 109 van 112 verwijzingen ok; drie URL-fouten bij JGD-007. Eigen hercontrole: 112 van 112 ok, geen ontbrekende of dubbelzinnige citaten en geen URL-fouten. JGD-007 was weer bereikbaar en draagt de drie claims.

## Oordeel: **afgekeurd** (top-level)

| Subthema | Status | Reden |
|---|---|---|
| `armoede-kinderen` | **goedgekeurd** | Twee meetellende subdoelen, symmetrische set, overlap onder de grens van H11.33 en ontbrekende bovenkant eerlijk als kennislacune vastgelegd. |
| `kinderopvang` | **afgekeurd** | Slechts één subdoel telt mee, in strijd met H11.38. Ouders en verzorgers zijn niet als groep zichtbaar, waardoor voor dit subthema een centrale groep ontbreekt. |
| `jeugdzorg` | concept | Voorlopige definities, geen waarde, richting of schaal. De terugvalzoektocht is vastgelegd, maar het subthema is volgens H11.17 nog niet ter goedkeuring gereed. |
| `kindregelingen` | concept | Voorlopige definities en geen meetellend subdoel. De terugvalzoektocht is vastgelegd, maar het subthema is volgens H11.17 nog niet ter goedkeuring gereed. |
| Top-level | **afgekeurd** | `kinderopvang` heeft twee blokkerende methodiekpunten. |

Dit is niet de laatste toetsronde. De twee voorlopige subthema's blijven daarom `concept` en zijn niet op `niet-gepubliceerd` gezet.

## Blokkerende punten

1. **`kader.json`, `kinderopvang.subdoelen`: minder dan twee meetellende subdoelen (H11.38).**
   - Alleen `opvang-arope-25uur` telt mee. `deelname-vanaf-3` en `deelname-onder-3` zijn context, `maatschappelijke-kosten` telt volgens H11.38 niet mee voor de grens en `administratieve-lasten-kinderopvang` heeft geen schaal en telt volgens de eigen toelichting niet mee.
   - H11.38 verduidelijkt dat de grens van twee tot vijf geldt voor subdoelen die in de score meetellen. Het subthema heeft er één.
   - De kennislacunes over opvang onder 3 jaar, prijs, kwaliteit en administratieve lasten zijn nuttig, maar vervangen het vereiste tweede meetellende subdoel niet.

2. **`kader.json`, `groepsindeling`, toegepast op `kinderopvang`: ouders en verzorgers zijn niet zichtbaar (H11.29).**
   - Kinderopvang raakt kinderen en hun ouders of verzorgers rechtstreeks. De hoofdindeling bevat minderjarigen, volwassenen van 18 tot en met 66 jaar en personen vanaf 67 jaar. Ouders en verzorgers verdwijnen daardoor in een groep van 11.466.108 volwassenen.
   - H11.29 vereist dat groepen waar het thema over gaat zichtbaar zijn. Ontbrekende armoededata maakt zo'n groep volgens dezelfde regel kwetsbaar en vraagt een kennislacune, maar rechtvaardigt niet dat de groep wordt weggelaten.
   - Dit kan de uitkomst eenzijdig maken: arbeidseffecten, administratieve lasten, kosten en keuzevrijheid van ouders kunnen niet als groepseffect voor ouders worden weergegeven en worden in de breedteberekening aan een veel grotere volwassenengroep toegerekend of onzichtbaar.
   - Dit punt blokkeert `armoede-kinderen` niet. Dat subthema meet minderjarigen rechtstreeks en beschermt huishoudens met een laag inkomen daarnaast via de verplichte inkomensindeling.

## Verbeterpunten, niet blokkerend

1. `kader.md` noemt in de inleiding hoofdstuk 11 punten 1 tot en met 37. De geldende opdracht omvat punten 1 tot en met 39. Punt 38 is juist de grond voor blokkerend punt 1.
2. De overlap tussen armoederisico en ernstige deprivatie bij kinderen ligt dicht bij de grens van H11.33. De doorsnedetabel komt voor ernstige deprivatie uit op 1,9%, terwijl de afzonderlijke SMSD-reeks 2,1% meldt. Met de gepubliceerde kleinste populatie is de overlap 1,0 / 2,1 = 48%, dus niet meer dan de helft. Controleer de overlapfactor opnieuw zodra niet-afgeronde gegevens beschikbaar zijn.
3. De richting van `opvang-arope-25uur` wordt gedragen voor toegang van kinderen in nood. De gekozen grens van 25 uur komt uit de indicatoropzet en is niet zelf als normatief optimum onderbouwd. Het kader beperkt de claim voldoende, maar de dossierbeoordeling moet voorkomen dat elk extra uur als zelfstandig positief effect wordt gescoord.
4. De schalen bevatten enkele landenwaarden met vlag `u`, `p` of `b`. De vlaggen zijn benoemd. Blijf bij publicatie duidelijk maken dat vooral de opvangvergelijking waarden met lage betrouwbaarheid bevat.

## Gecontroleerde claims

De cijfers zijn op 2026-10-31 opnieuw opgehaald bij Eurostat en CBS. Percentielen en trendlijnen zijn onafhankelijk nagerekend.

| # | Claim | Resultaat |
|---|---|---|
| 1 | JGD-007: SMSD is onderdeel van AROPE binnen het EU-doel voor 2030 | Klopt, letterlijk op de weer bereikbare Eurostat-pagina. |
| 2 | JGD-007: bij kinderen krijgen volwassenitems een lager gewicht | Klopt. |
| 3 | JGD-007: de uitkomst beschrijft kinderen in sociaal en materieel gedepriveerde huishoudens | Klopt. |
| 4 | Armoederisico kinderen, NL 2025: 10,9%, met reeks 2016-2025 zoals vermeld | Klopt. De vlag `b` staat alleen op 2016. |
| 5 | EU-27-percentielen armoederisico: 12,02 / 14,10 / 22,20 / 23,36 | Klopt, 27 landen en lineaire interpolatie. |
| 6 | Ernstige deprivatie kinderen, NL 2025: 2,1%, met 2024 als 4,2% | Klopt, geen statusvlag op deze cellen. |
| 7 | EU-27-percentielen ernstige deprivatie: 2,02 / 3,40 / 7,65 / 12,72 | Klopt. |
| 8 | Doorsnede 2025: overlap armoederisico en ernstige deprivatie 0,1 + 0,9 = 1,0 procentpunt | Klopt. De vier ernstige cellen sommeren tot 1,9%; de acht cellen tot 99,0% door afronding. |
| 9 | Opvang bij AROPE, 25 uur of meer: NL 2024 59,6%; NL 2025 43,6% met vlag `u` | Klopt. De keuze voor 2024 als huidige waarde is verdedigbaar onder H11.36. |
| 10 | EU-27-percentielen opvang 2024: 34,22 / 54,50 / 84,30 / 89,24 | Klopt. |
| 11 | OLS-hellingen armoederisico, deprivatie en opvang: -0,227273, +0,058788 en +3,739394 | Klopt. De begrensde middens en banden voor 2030 en 2035 volgen H11.23 en H11.27. |
| 12 | Leeftijdsgroepen: 3.285.727, 11.466.108 en 3.378.373 personen, totaal 18.130.208 | Klopt, opnieuw gesommeerd uit CBS 85510NED. Geen leeftijdsgroep is groter dan 80%. |
| 13 | Particuliere huishoudens 2026: 8.474.674 | Klopt, CBS 71486NED. |
| 14 | CBS-armoede kinderen 2024: 2,8%, 92,7 duizend van 3.260,0 duizend | Klopt, CBS 86128NED. De afwijkende populatie ten opzichte van alle minderjarigen is correct benoemd. |
| 15 | Kostensubdoelen volgen maatschappelijke kosten volgens 4.4 en H11.39 | Klopt. De door de hoofdagent vastgestelde tekst is niet als fout van de maker beoordeeld. |

Niet van toepassing in deze kaderfase: maatregelkwadranten, steelmans, kosten per maatregel, blind scoren en de spiegelrun.

## Verslag aan de hoofdagent

`armoede-kinderen` is goedgekeurd. `kinderopvang` is afgekeurd omdat maar één subdoel meetelt en ouders of verzorgers niet als groep zichtbaar zijn. `jeugdzorg` en `kindregelingen` blijven concept. JGD-007 is weer bereikbaar, alle drie citaten kloppen en de volledige bronnencheck is nu 112 van 112 ok.
