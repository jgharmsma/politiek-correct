# Doelgroepoverlap toeslagenstelsel

Status: concept. Peildatum 27 november 2026. Gedeelde invoer voor scoringsruns (methodiek H11.45).

## Conclusie

De twee meetellende uitkomstsubdoelen hebben verschillende noemers: rechthebbenden zorgtoeslag (Panteia 2021: 5.064.334, toeslagpartners als 1) en rechthebbenden huurtoeslag (1.581.762 huishoudens). Hun niet-gebruik overlapt weinig. Van de zorgtoeslag-niet-gebruikers heeft 6,8 procent ook niet-gebruik huurtoeslag (40.442 van 595.826). Van de huurtoeslag-niet-gebruikers heeft 21,4 procent ook niet-gebruik zorgtoeslag (37.210 van 173.832). Dat blijft onder de helft (H11.33). Wie al een toeslag ontvangt, gebruikt de andere bijna altijd: niet-gebruik zorgtoeslag onder huurtoeslagontvangers is 1,6 procent, niet-gebruik kindgebonden budget onder huur- of zorgtoeslagontvangst is 0,9 procent (automatische koppeling).

Zekerheid: hoog voor de Panteia-kruistabellen 2021 en de Dienst Toeslagen-ontvangst 2025; midden voor het verschil Panteia/CPB (11,8 tegen 12,4 procent zorgtoeslag; 11,0 tegen 12,0 procent huurtoeslag); laag voor volumes 2024/2025 van recht (alleen ontvangst is actueel) en voor Frechet-paren zonder cel.

## Wat deze file doet

Scoringsruns moeten overlap op niet-gebruik zorgtoeslag en niet-gebruik huurtoeslag paarsgewijs onderbouwen. Deze file is de gedeelde feitelijke basis: groepen en regelingen, geen maatregelnamen en geen partijen. Het rekenmodel leest haar niet zelf; de hoofdagent zet de cijfers in het sjabloon.

Twee tellingen blijven naast elkaar:

- Panteia/Universiteit Leiden 2021 (deze file voor overlap): toeslagpartners als 1 bij zorgtoeslag; kruistabellen 16, 37 en 58.
- CPB Onbenut recht 2021 (kader-huidig cijfer): personen bij zorgtoeslag, 12,4 procent en 679 duizend niet-gebruikers; huurtoeslag 12,0 procent en 196 duizend huishoudens.

De overlapfactor is `aandeel_beide / min(bereikA, bereikB)` binnen dezelfde populatie. Effecten op zorgtoeslag en huurtoeslag zijn verschillende indicatoren en worden niet tot een gezamenlijke populatie gerekend (H11.30).

## Populaties

| Populatie | Aantal | Jaar | Subdoel |
|---|---|---|---|
| Rechthebbenden zorgtoeslag (Panteia) | 5.064.334 | 2021 | niet-gebruik-zorgtoeslag |
| Rechthebbenden huurtoeslag (Panteia) | 1.581.762 | 2021 | niet-gebruik-huurtoeslag |
| Rechthebbenden kindgebonden budget (Panteia) | 1.248.599 | 2021 | context |
| Unieke toeslaghuishoudens (Dienst Toeslagen) | 6.000.000 | 2025 | ontvangst, geen recht |

CBS: 4.480.350 personen van 18 jaar of ouder met zorgtoeslag in 2024 (ontvangst). Dienst Toeslagen 2025: 4,79 miljoen zorgtoeslagen, 1,60 miljoen huurtoeslagen, 1,08 miljoen kindgebonden budget, 0,72 miljoen kinderopvangtoeslag, 8,1 miljoen toeslagen in totaal.

## Bereik binnen rechthebbenden zorgtoeslag (bron, 2021)

| Groep | Aandeel | Soort |
|---|---|---|
| Niet-gebruik zorgtoeslag | 0,118 | bron |
| Ontvangst zorgtoeslag | 0,882 | bron |
| Recht op huurtoeslag | 0,351 | bron |
| Ontvangst huurtoeslag | 0,315 | bron |
| Niet-gebruik huurtoeslag | 0,036 | bron |
| Recht op kindgebonden budget | 0,099 | bron |
| Ontvangst kindgebonden budget | 0,095 | bron |
| Niet-gebruik kindgebonden budget | 0,004 | bron |
| Zelfstandige | 0,064 | bron |
| WW of bijstand | 0,080 | bron |
| Pensioen | 0,251 | bron |
| Eenoudergezin | 0,134 | bron |
| Werknemer | 0,270 | bron |

88,8 procent van de zorgtoeslag-niet-gebruikers heeft geen recht op huurtoeslag. Een maatregel die alleen huurtoeslag raakt, raakt het zorgtoeslagsubdoel dus grotendeels andere mensen.

## Bereik binnen rechthebbenden huurtoeslag (bron, 2021)

| Groep | Aandeel | Soort |
|---|---|---|
| Niet-gebruik huurtoeslag | 0,110 | bron |
| Ontvangst huurtoeslag | 0,890 | bron |
| Ontvangst zorgtoeslag | 0,857 | bron |
| Niet-gebruik zorgtoeslag | 0,032 | bron |
| Recht op kindgebonden budget | 0,091 | bron |
| Corporatiehuur | 0,808 | bron |
| Private huur | 0,139 | bron |
| Pensioen | 0,333 | bron |
| WW of bijstand | 0,151 | bron |
| Zelfstandige | 0,036 | bron |

88,9 procent van de huurtoeslagrechthebbenden heeft recht op zorgtoeslag. Automatisch uitkeren van huurtoeslag aan wie al zorgtoeslag heeft, dekt 127.277 van de 173.832 huurtoeslag-niet-gebruikers (73 procent).

Niet-gebruik is hoog onder zelfstandigen (24,7 procent) en private huur (19,3 procent), laag onder WW/bijstand (3,3 procent; CPB bijstand 2,2 procent) en eenoudergezinnen (4,5 procent).

## Overlapmatrix (kern voor scoring)

Elk paar staat in `doelgroepoverlap.json` onder `overlap`, met `aandeel`, `laag`, `hoog` en `bronOfAanname`.

Paren met bron:

| Paar (populatie) | Aandeel | Overlapfactor (richtlijn) | Soort |
|---|---|---|---|
| Niet-gebruik zorg en niet-gebruik huur (zorgtoeslagpopulatie) | 0,008 | 0,219 | bron |
| Niet-gebruik zorg en niet-gebruik huur (huurtoeslagpopulatie) | 0,024 | 0,732 | bron |
| Niet-gebruik zorg en niet-gebruik WKB (zorgtoeslagpopulatie) | 0,003 | 0,784 | bron |
| Niet-gebruik WKB en ontvangst huur (WKB-populatie) | 0,002 | 0,030 | bron |
| Niet-gebruik huur en ontvangst zorg (huurtoeslagpopulatie) | 0,080 | 0,732 | bron |
| Gebruik en niet-gebruik van dezelfde toeslag | 0 | 0 | bron (partitie) |
| Twee verschillende hoofdbonnen | 0 | 0 | bron (partitie) |
| Corporatiehuur en private huur | 0 | 0 | bron (partitie) |

Overige paren: Frechet-interval (ondergrens max(0, pA+pB-1), bovengrens min(pA,pB)). Bij inkomensregelingen ligt het midden tussen onafhankelijkheid en de bovengrens. Ontvangst 2025 van twee toeslagen: Panteia-aandelen 2021 toegepast op Dienst Toeslagen-volumes, met Frechet als band.

## Gevolg voor scoring

1. Twee maatregelen die beide het niet-gebruik zorgtoeslag verlagen via verschillende groepen (zelfstandigen versus huurtoeslagontvangers) hebben lage overlap op dat subdoel: huurtoeslag-niet-gebruik is maar 3,6 procent van de zorgtoeslagpopulatie.
2. Twee maatregelen die beide het niet-gebruik huurtoeslag verlagen, waarvan een via bestaande zorgtoeslag, hebben hoge overlap: 85,7 procent ontvangt al zorgtoeslag.
3. Automatisch toekennen van kindgebonden budget bij een andere toeslag telt bijna dezelfde gezinnen niet dubbel: niet-gebruik WKB is dan 0,9 procent. Dat subdoel is context.
4. Maatschappelijke kosten: toeslagen zijn overdrachten. Gedeelde Awir-uitvoering telt eenmaal.

## Niet gevonden

- Openbare kruistabel recht of niet-gebruik 2024 of 2025.
- SCP, Inspectie SZW, UWV, SVB of NVVK met een toeslagenkruistabel.
- Driehoek zorg maal huur maal kindgebonden budget in een cel.
- Kruising kinderopvangtoeslag met de andere drie (Panteia: steekproef).
- CBS StatLine-kruising van zorgtoeslag met huurtoeslag (85983NED is ontvangst zorgtoeslag, geen kruis).
- Betaalde microdata (CBS Remote Access, MIMOSI intern bij CPB) zijn geen gratis route.

## Gebruik in een volgende scoringsrun

1. Lees `bereik` en `overlap` per populatie die bij het subdoel hoort, niet opnieuw schatten per run.
2. Zet `overlapMet.factor` op `overlapfactorRichtlijn` van het paar, met de band als laag/hoog.
3. Tel zorgtoeslag- en huurtoeslageffecten niet op alsof het dezelfde mensen en dezelfde indicator zijn.
4. Hoofdbonnen en gebruik/niet-gebruik van dezelfde toeslag niet optellen.
5. Geen maatregel- of partijnamen in deze file houden.
