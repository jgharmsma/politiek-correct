# Doelgroepoverlap AOW en ouderen

Status: concept. Peildatum 27 november 2026. Gedeelde invoer voor scoringsruns (methodiek H11.45).

## Conclusie

De meetellende subdoelen zijn armoederisico van 65-plussers (Eurostat 15,2 procent, 549 duizend personen in 2025) en niet-gebruik van de AIO. Openbare kruistabellen van toeslagen en AIO bestaan alleen bij de CBS/SCP/Nibud-grens. Die noemer is 53,8 duizend arme personen van 65 jaar of ouder in 2024 (som van 31,8 + 16,7 + 5,3 duizend). Dat is ongeveer een factor tien kleiner dan de Eurostat-groep. Scoringsruns gebruiken dezelfde CBS-noemer voor overlap op inkomensmaatregelen, en rekenen de overlapfactor als `aandeel_beide / min(bereikA, bereikB)`. Voor niet-gebruik AIO is de noemer 73.500 (potentieel) rechthebbende huishoudens in januari 2023.

Zekerheid: hoog voor de CBS-woonsituatie, hoofdbon pensioen, huishoudenstypen en de AIO-partitie ontvangers/niet-gebruikers; midden voor AIO onder de armen (huishouden naar persoon, peil 2023); laag voor zorgtoeslag, ouderenkorting, onvolledige AOW onder de armen, en alles binnen de Eurostat-65-plusgroep.

## Wat deze file doet

Deze file is de gedeelde feitelijke basis: groepen en regelingen, geen maatregelnamen en geen partijen. Het rekenmodel leest haar niet zelf; de hoofdagent zet de cijfers in het sjabloon voor blinde scoring.

Twee armoedegrenzen blijven naast elkaar:

- CBS/SCP/Nibud (operationele noemer): 53,8 duizend personen van 65-plus in 2024, 1,5 tot 1,6 procent van 3.531,7 duizend 65-plussers in de armoedetabel.
- Eurostat 60 procent van de mediaan (kader-subdoel armoederisico-65plus): 15,2 procent, 549 duizend personen in 2025. Daarvoor is geen open toeslagenkruising gevonden.

CPB 2023 zegt dat armoede-effecten van aparte inkomensmaatregelen niet mogen worden opgeteld, omdat zij deels dezelfde huishoudens bereiken.

## Bereik: aandeel van de arme personen van 65 jaar of ouder

Broncellen (86127NED, 2024, som 65 tot 75 + 75 tot 85 + 85-plus / 53,8):

| Regeling | Aandeel | Soort |
|---|---|---|
| Huurwoning | 0,807 | bron |
| Pensioen als hoofdbon | 0,768 | bron |
| Alleenstaande vanaf AOW-leeftijd | 0,422 | bron |
| Huurtoeslag | 0,420 | bron |
| Huur zonder huurtoeslag | 0,385 | bron |
| Paar zonder kind vanaf AOW-leeftijd | 0,310 | bron |
| Eigen woning | 0,190 | bron |
| Alleenstaande onder AOW-leeftijd | 0,106 | bron |
| Bijstand als hoofdbon | 0,061 | bron |

Huur en eigen woning zijn een partitie (samen 0,997 door afronding). Huurtoeslag en huur zonder huurtoeslag zijn een partitie binnen de huurders. Alleenstaand vanaf AOW, paar vanaf AOW en alleenstaand onder AOW sluiten elkaar uit; zij dekken niet alle arme 65-plussers (rest: andere huishoudenstypen).

Aannamecellen:

| Regeling | Aandeel (band) | Reden |
|---|---|---|
| Zorgtoeslag | 0,85 (0,70-0,95) | Geen kruistabel. CBS-armen zitten onder inkomen- en vermogensgrens van de zorgtoeslag. |
| Onvolledige AOW | 0,70 (0,55-0,90) | Longread: resterende armoede boven de AOW-leeftijd is meestal onvolledige AOW zonder veel aanvullend pensioen. |
| Ouderenkorting | 0,70 (0,40-0,90) | Geen kruistabel. Verzilvering bij laag inkomen onzeker. |
| AIO-niet-gebruik | 0,154 (0,10-0,25) | 8.300 arme niet-ontvangers met (potentieel) recht in januari 2023, omgerekend naar de personennoemer 2024. |
| AIO-ontvangst | 0,110 (0,08-0,22) | 5.900 AIO-huishoudens onder de grens in januari 2023, omgerekend. |

CBS-longread (voorlopig 2024): 1,5 procent van de 65-plussers is arm. Minima met volledige AOW en huurtoeslag komen boven de CBS-grens. Wie toch arm is, heeft meestal onvolledige AOW.

## Bereik: AIO-rechthebbenden (subdoel niet-gebruik-aio)

Dashboard januari 2023, huishoudens:

| Groep | Aantal | Aandeel |
|---|---|---|
| (Potentieel) gerechtigd | 73.500 | 1 |
| AIO-ontvanger | 52.400 | 0,713 |
| Niet-ontvanger met recht | 21.100 | 0,287 |

Kadermeting 2018: 64.600 rechthebbenden, 45.400 ontvangers, 19.300 niet-gebruik (29,8 procent). Rekenkamer 2017, andere methode: 48 tot 56 procent. Niet optellen.

SVB eind 2025: 3.698.905 AOW-gerechtigden, 75.840 AIO-personen, 56.845 AIO-huishoudens (jaarverslag). Onvolledige AOW in Nederland: 385.355 personen. AIO is ongeveer 2 procent van alle AOW-gerechtigden.

## Overlapmatrix

Elk paar regelingen onder de CBS-arme 65-plussers staat in `doelgroepoverlap.json` onder `overlap`, met `aandeel`, `laag`, `hoog` en `bronOfAanname`. Bij elk paar staat `overlapfactorRichtlijn`.

Paren met bron of een sterke, benoemde aanname:

| Paar | Aandeel van arme 65-plus | Overlapfactor (richtlijn) | Soort |
|---|---|---|---|
| Huurtoeslag en huur | 0,420 | 1,00 | bron (deelverzameling) |
| Huur zonder huurtoeslag en huur | 0,385 | 1,00 | bron (deelverzameling) |
| Huur en eigen woning | 0 | 0 | bron (partitie) |
| Huurtoeslag en huur zonder huurtoeslag | 0 | 0 | bron (partitie) |
| Huurtoeslag en eigen woning | 0 | 0 | bron (definitie) |
| Alleenstaand AOW en paar AOW | 0 | 0 | bron (partitie) |
| AIO en AIO-niet-gebruik | 0 | 0 | bron (definitie) |
| AIO en onvolledige AOW | 0,110 | 1,00 | aanname (deelverzameling) |
| AIO-niet-gebruik en onvolledige AOW | 0,154 | 1,00 | aanname (deelverzameling) |
| AIO en pensioen-hoofdbon | 0,110 | 1,00 | aanname |

Onder AIO-rechthebbenden: ontvangers en niet-gebruikers zijn een partitie (overlap 0, factor 0).

Overige paren: Frechet-interval (ondergrens max(0, pA+pB-1), bovengrens min(pA,pB)). Bij toeslagen ligt het midden tussen onafhankelijkheid en de bovengrens, omdat inkomensregelingen positief samenhangen.

Mechanisme uit de CBS-longread, niet uit een kruistabel: volledige AOW plus huurtoeslag tilt minima over de CBS-grens. Wie van die regelingen nog arm is, heeft die combinatie vaak juist niet. Daardoor blijft AIO maal huurtoeslag onder de armen lager dan onder alle AIO-ontvangers (van de 52.400 AIO-huishoudens zaten er 5.900 onder de armoedegrens).

## Mediane afstand tot de grens

86130NED, 2024, pensioen als hoofdbon, ten minste een jaar arm, mediaan inkomenstekort 18 procent van de grens (p25 7, p75 46). Geen leeftijdssplit. Eurostat-65-plus heeft geen open kloofkruising in deze run.

Gevolg voor scoring: een euro extra AIO of huurtoeslag bij wie net onder de CBS-grens zit, schuift vaker over de grens. Dezelfde euro bij wie een onvolledige AOW en geen toeslag heeft, vult vaker alleen de kloof. Een pakket van AOW plus AIO plus huurtoeslag plus ouderenkorting telt dezelfde overschrijdingen meer dan eens als de overlapfactor 0 blijft.

## Niet gevonden

- Openbare kruistabel Eurostat 65-plus maal huurtoeslag, zorgtoeslag, AIO of ouderenkorting.
- Armoede 65-plus maal wettelijke ouderenkorting of verzilvering.
- Actuele niet-gebruikcijfers van huur- en zorgtoeslag onder 65-plus.
- AIO-personen (in plaats van huishoudens) onder de CBS-grens in 2024.
- Pairwise ontvangst van twee uitkeringen als neveninkomen.

Betaalde microdata (CBS Remote Access, MIMOSI intern bij CPB) zijn geen gratis route.

## Gebruik in een volgende scoringsrun

1. Lees `bereik` en `overlap` hier, niet opnieuw schatten per run.
2. Zet `overlapMet.factor` op `overlapfactorRichtlijn` van het paar, met de band als laag/hoog.
3. Partities niet optellen: huur tegenover eigen woning, huurtoeslag tegenover huur zonder, AIO-ontvangst tegenover AIO-niet-gebruik, huishoudenstypen.
4. Een vaste grens telt een passerend huishouden een keer. De kloof van wie achterblijft mag stijgen; dat is geen verslechtering van dezelfde mensen.
5. Effecten op niet-gebruik AIO meten een andere noemer (rechthebbenden). Wie de AIO al ontvangt, telt daar niet als winst op niet-gebruik.
6. Geen maatregel- of partijnamen in deze file houden.
