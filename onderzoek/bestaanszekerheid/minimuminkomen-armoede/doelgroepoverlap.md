# Doelgroepoverlap minimuminkomen en armoede

Status: concept. Peildatum 26 november 2026. Gedeelde invoer voor scoringsruns (methodiek H11.45).

## Conclusie

De openbare CBS-tabellen geven het aandeel van de armen per voornaamste inkomstenbron en voor huurtoeslag, plus de mediane afstand tot de CBS-armoedegrens per bron. Ze geven geen kruistabel van zorgtoeslag, kindgebonden budget of wettelijk minimumloon onder de armen. Voor die cellen staan benoemde aannames met band. CPB 2023 zegt dat armoede-effecten van aparte inkomensmaatregelen niet mogen worden opgeteld, omdat zij deels dezelfde huishoudens bereiken. Scoringsruns gebruiken dezelfde noemer (523,8 duizend arme personen in 2024, CBS 86127NED, definitief) en rekenen de overlapfactor als `aandeel_beide / min(bereikA, bereikB)`.

Zekerheid: hoog voor de hoofdbonnen, huurtoeslag en de kloof per bron; laag tot midden voor zorgtoeslag, WKB, minimumloon, AIO-personen en kostendelers.

## Wat deze file doet

De dossiertoets (ronde 1 en 2) blokkeerde omdat de runs overlap op armoederisico en armoedekloof niet paarsgewijs onderbouwden. Deze file is de gedeelde feitelijke basis: groepen en regelingen, geen maatregelnamen en geen partijen. Het rekenmodel leest haar niet zelf; de hoofdagent zet de cijfers in het sjabloon voor blinde scoring.

Twee armoedegrenzen blijven naast elkaar:

- CBS/SCP/Nibud (deze file): 3,0 procent, 523,8 duizend personen in 2024.
- Eurostat 60 procent van de mediaan (kader-subdoel armoederisico): 13,4 procent in 2025. Daarvoor is geen open toeslagenkruising gevonden.

De longread *Leven in Armoede 2025* gebruikte het voorlopige cijfer 551,3 duizend voor 2024. StatLine van 25 november 2026 zet 2024 definitief op 523,8 duizend. De noemer volgt StatLine.

## Bereik: aandeel van de arme personen

Broncellen (86127NED, 2024, personen arm / 523,8):

| Regeling | Aandeel | Soort |
|---|---|---|
| Werknemer (hoofdbon) | 0,323 | bron |
| Sociale voorziening (hoofdbon, inclusief bijstand) | 0,303 | bron |
| Bijstand (hoofdbon) | 0,208 | bron |
| Huurtoeslag | 0,427 | bron |
| Huur zonder huurtoeslag | 0,452 | bron |
| Zelfstandige (hoofdbon) | 0,138 | bron |
| Pensioen/AOW (hoofdbon) | 0,126 | bron |
| Arbeidsongeschiktheid (hoofdbon) | 0,085 | bron |
| WW (hoofdbon) | 0,016 | bron |
| Studiefinanciering (hoofdbon) | 0,009 | bron |

De voornaamste inkomstenbron is een partitie: die aandelen tellen tot 1 (met afronding). Wie bijstand als hoofdbon heeft, heeft niet tegelijk loon als hoofdbon. Iemand kan wél bijstand als hoofdbon hebben én huurtoeslag ontvangen.

Aannamecellen:

| Regeling | Aandeel (band) | Reden |
|---|---|---|
| Zorgtoeslag | 0,82 (0,70-0,93) | Geen kruistabel. CBS-armen zitten onder inkomen- en vermogensgrens van de zorgtoeslag; niet-gebruik in de synthesestudie is `na`. |
| Kinderbijslag | 0,26 (0,245-0,38) | Universeel bij minderjarige kinderen. Onderkant: huishoudens waarvan alle kinderen minderjarig zijn (128,6 duizend). Bovenkant: alle huishoudens met kinderen. |
| Kindgebonden budget | 0,16 (0,10-0,25) | Gezinnen mét WKB en huurtoeslag komen vaak boven de grens; onder de resterende armen is WKB dus lager dan het aandeel gezinnen. |
| Werknemer rond minimumloon | 0,12 (0,06-0,20) | Geen StatLine-kruising. Deel van de 32 procent werkende armen. |
| AIO | 0,012 (0,010-0,025) | 5.900 AIO-huishoudens onder de grens in januari 2023 (dashboard), omgerekend naar personen met band. |
| Kostendelers | 0,022 (0,015-0,05) | 10,5 procent van de bijstandshuishoudens; geen armoedekruising. |
| Niet-gebruik bijstand | 0,15 (0,08-0,30) | Inspectie SZW 35 procent van de rechthebbenden in 2018, niet van de armen in 2024. |

88 procent van de armen huurt. 51 procent van die huurders heeft geen huurtoeslag. Dat is niet-gebruik plus geen recht.

Studentenhuishoudens (232,6 duizend personen) worden niet als arm of niet-arm ingedeeld.

## Overlapmatrix

Elk paar regelingen staat in `doelgroepoverlap.json` onder `overlap`, met `aandeel`, `laag`, `hoog` en `bronOfAanname`. Bij elk paar staat `overlapfactorRichtlijn`: het deel van de kleinste groep dat ook de andere regeling heeft.

Paren met bron of een sterke, benoemde aanname (kern voor scoring van inkomensoverdrachten):

| Paar | Aandeel van alle armen | Overlapfactor (richtlijn) | Soort |
|---|---|---|---|
| Bijstand en sociale voorziening | 0,208 | 1,00 | bron (deelverzameling) |
| Bijstand en huurtoeslag | 0,12 (0,08-0,18) | 0,58 | aanname |
| Bijstand en zorgtoeslag | 0,18 (0,14-0,20) | 0,87 | aanname |
| Bijstand en WKB | 0,04 (0,02-0,08) | 0,25 | aanname |
| Bijstand en kinderbijslag | 0,07 (0,04-0,12) | 0,34 | aanname |
| Huurtoeslag en zorgtoeslag | 0,39 (0,32-0,42) | 0,91 | aanname |
| Huurtoeslag en WKB | 0,10 (0,06-0,16) | 0,63 | aanname |
| WKB en kinderbijslag | 0,16 | 1,00 | aanname (WKB vereist een kind) |
| Werknemer en huurtoeslag | 0,16 (0,10-0,25) | 0,50 | aanname |
| Werknemer en zorgtoeslag | 0,26 (0,20-0,31) | 0,81 | aanname |
| AO en huurtoeslag | 0,05 (0,03-0,075) | 0,60 | aanname |
| Pensioen en huurtoeslag | 0,07 (0,04-0,11) | 0,55 | aanname |
| Twee verschillende hoofdbonnen | 0 | 0 | bron (partitie) |
| Bijstand en niet-gebruik bijstand | 0 | 0 | bron (definitie) |
| Huurtoeslag en huur zonder huurtoeslag | 0 | 0 | bron (partitie) |

Overige paren: Frechet-interval (ondergrens max(0, pA+pB-1), bovengrens min(pA,pB)). Bij toeslagen ligt het midden tussen onafhankelijkheid en de bovengrens, omdat inkomensregelingen positief samenhangen.

Mechanisme uit CBS bijlage B, niet uit een kruistabel: eenoudergezinnen op bijstand mét huurtoeslag en WKB komen in 2024 boven de CBS-grens. Wie van die regelingen nog arm is, heeft die combinatie vaak juist niet. Alleenwonenden tot AOW op het sociaal minimum inclusief gemiddelde huurtoeslag zitten nét onder de grens (1.575 tegen 1.600 euro per maand). Daardoor blijft bijstand×huurtoeslag onder de armen lager dan onder alle bijstandsontvangers.

## Mediane afstand tot de grens

86130NED, 2024, ten minste één jaar arm, mediaan inkomenstekort als percentage van de grens:

| Groep | Mediaan | p25 | p75 |
|---|---|---|---|
| Totaal | 18 | 7 | 43 |
| Bijstand | 9 | 3 | 23 |
| Arbeidsongeschiktheid | 11 | 5 | 23 |
| Sociale voorziening | 13 | 4 | 38 |
| WW | 18 | 7 | 39 |
| Pensioen | 18 | 7 | 46 |
| Werknemer | 21 | 9 | 46 |
| Zelfstandige | 32 | 14 | 57 |

Eurostat-kloof (andere grens, kader-subdoel armoedekloof): 16,0 procent in 2025.

Gevolg voor scoring: een euro extra bijstand schuift veel bijstandsarmen over de CBS-grens (klein tekort). Dezelfde euro bij werkende armen of zelfstandigen vult vaker alleen de kloof. Een pakket van bijstand plus huurtoeslag plus WKB telt dezelfde overschrijdingen meer dan eens als de overlapfactor 0 blijft. CPB: de gerapporteerde effecten per maatregel kunnen niet worden opgeteld.

## Niet gevonden

- Openbare kruistabel armoede × zorgtoeslag, WKB of kinderbijslag.
- Armoede × wettelijk minimumloon.
- Eurostat 60-procent-mediaan × Nederlandse toeslagen.
- Kostendelers × armoede.
- Actuele niet-gebruikcijfers van huur- en zorgtoeslag (synthesestudie: `na`).
- Pairwise ontvangst van twee uitkeringen als neveninkomen (alleen hoofdbon is openbaar).

Betaalde microdata (CBS Remote Access, MIMOSI intern bij CPB) zijn geen gratis route.

## Gebruik in een volgende scoringsrun

1. Lees `bereik` en `overlap` hier, niet opnieuw schatten per run.
2. Zet `overlapMet.factor` op `overlapfactorRichtlijn` van het paar, met de band als laag/hoog.
3. Hoofdbonnen niet optellen.
4. Een vaste grens telt een passerend huishouden één keer. De kloof van wie achterblijft mag stijgen; dat is geen verslechtering van dezelfde mensen (kader, armoedekloof).
5. Geen maatregel- of partijnamen in deze file houden.
