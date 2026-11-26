# Doelgroepoverlap arbeidsongeschiktheid

Status: concept. Peildatum 27 november 2026. Gedeelde invoer voor scoringsruns (methodiek H11.45).

## Conclusie

De meetellende subdoelen hebben twee verschillende noemers. Armoede telt personen met CBS-SEC arbeidsongeschikte (544,3 duizend op 1 januari 2024, waarvan 5,1 procent arm). Participatie telt WGA-gedeeltelijk (73.780 einde 2024, waarvan 48,3 procent werk). Inkomensmaatregelen op IVA, WGA, WAO, WAZ en Wajong raken het UWV-bestand van 859.023 lopende AO-uitkeringen; die vijf regelingen plus WAZ vormen een partitie (overlapfactor 0). De tegemoetkoming arbeidsongeschikten dekt vrijwel het hele WIA- en Wajong-bestand (overlapfactor 1). De mix van die wetten binnen de kleinere SEC-groep is niet openbaar. Re-integratie en werk binnen WGA-gedeeltelijk overlappen deels (aanname).

Zekerheid: hoog voor de UWV-partitie, de SEC-noemer, het aandeel werkenden WGA-gedeeltelijk en de wettelijke dekking van de tegemoetkoming; laag voor huur- en zorgtoeslag binnen de SEC en voor het aandeel WGA-gedeeltelijk in ingekochte re-integratie.

## Wat deze file doet

Scoringsruns moeten overlap op armoede-arbeidsongeschikten en participatie-wga-gedeeltelijk paarsgewijs onderbouwen. Deze file is de gedeelde feitelijke basis: groepen en regelingen, geen maatregelnamen en geen partijen. Het rekenmodel leest haar niet zelf; de hoofdagent zet de cijfers in het sjabloon.

Twee populaties blijven naast elkaar:

- UWV-AO-bestand (deze file, inkomensregelingen): 859.023 uitkeringen eind 2024.
- CBS-SEC arbeidsongeschikte (kader-subdoel): 544,3 duizend personen, 1 januari 2024. Werkende uitkeringsgerechtigden tellen vaak als werknemer. Institutionele huishoudens vallen buiten 86127NED.

CBS 85692NED telt 813.930 personen met een AO-uitkering in december 2024. Dat is lager dan UWV omdat CBS personen telt en twee uitkeringen van dezelfde soort eenmaal neemt.

## Bereik: aandeel van het UWV-AO-bestand (859.023)

Broncellen, einde 2024:

| Regeling | Aantal | Aandeel | Soort |
|---|---|---|---|
| IVA | 181.843 | 0,212 | bron |
| WGA volledig | 199.021 | 0,232 | bron |
| WGA gedeeltelijk | 73.780 | 0,086 | bron |
| WGA totaal | 272.801 | 0,318 | bron |
| WIA totaal | 454.644 | 0,529 | bron |
| WAO | 152.441 | 0,178 | bron |
| WAZ | 5.088 | 0,006 | bron |
| Wajong | 246.850 | 0,287 | bron |
| Wajong met arbeidsvermogen | 103.281 | 0,120 | bron |
| Tegemoetkoming AO (1 juli 2024) | 826.000 | 0,962 (0,92-1,00) | bron |
| Ingekochte re-integratie WIA | 12.533 diensten | 0,015 | bron (diensten, geen unieke personen) |

IVA + WGA deels + WGA volledig + WAO + WAZ + Wajong = 859.023. Dat is een partitie van het bestand.

## Bereik: aandeel van SEC arbeidsongeschikte (544,3 duizend)

| Groep | Aandeel | Soort |
|---|---|---|
| Arm (CBS/SCP/Nibud) | 0,051 | bron |
| Huurtoeslag | 0,30 (0,15-0,45) | aanname |
| Zorgtoeslag | 0,75 (0,55-0,90) | aanname |

Geen openbare kruising van SEC met IVA, WGA of Wajong. Wel: 3,0 procent van de IVA werkt, 48,3 procent van WGA-gedeeltelijk. Werkenden vallen vaker buiten de SEC. Een verhoging van alleen de IVA raakt de armoede-indicator daardoor relatief sterker per ontvanger dan een verhoging van alleen WGA-gedeeltelijk, maar het exacte aandeel IVA in de SEC ontbreekt.

Mediane kloof bij hoofdbon arbeidsongeschiktheid (andere groep dan SEC): 11 procent van de grens (p25 5, p75 23). Een euro extra schuift een deel van deze armen over de grens.

## Bereik: aandeel van WGA-gedeeltelijk (73.780)

| Groep | Aandeel | Soort |
|---|---|---|
| Werkend einde jaar | 0,483 | bron |
| Niet-werkend | 0,517 | bron |
| Ingekochte re-integratiedienst WIA | 0,046 (0,02-0,17) | aanname |
| Fleksjob | 0 | bron (niet ingevoerd) |

WIA 35-min is een aparte voorraad van ongeveer 82.000. Die groep heeft geen AO-uitkering. Overlap met IVA/WGA/Wajong is 0. Drempelverlaging haalt mensen uit 35-min de WGA in; dat is instroom, geen overlap in de huidige bestanden.

## Overlapmatrix

Elk paar staat in `doelgroepoverlap.json` onder `overlap`, met `aandeel`, `laag`, `hoog` en `bronOfAanname`. Bij elk paar staat `overlapfactorRichtlijn`.

Kernparen voor scoring van inkomensoverdrachten (noemer UWV-AO-bestand):

| Paar | Aandeel | Overlapfactor (richtlijn) | Soort |
|---|---|---|---|
| Twee verschillende AO-wetten (IVA, WGA deels, WGA volledig, WAO, WAZ, Wajong) | 0 (hoog 0,01) | 0 | bron (partitie) |
| WGA deels of volledig en WGA totaal | gelijk aan het deel | 1,00 | bron (deelverzameling) |
| IVA of WGA en WIA | gelijk aan het deel | 1,00 | bron (deelverzameling) |
| Wajong met arbeidsvermogen en Wajong | 0,120 | 1,00 | bron (deelverzameling) |
| Tegemoetkoming en WIA of Wajong | gelijk aan de kleinere groep | 1,00 | bron |
| Tegemoetkoming en WAO | 0,160 (0,133-0,178) | 0,90 | aanname (drempel 35 procent) |
| Re-integratie WIA en WGA-gedeeltelijk | klein, Frechet-band | aanname | aanname |

Kernparen voor scoring van participatie (noemer WGA-gedeeltelijk):

| Paar | Aandeel | Overlapfactor (richtlijn) | Soort |
|---|---|---|---|
| Werkend en niet-werkend | 0 | 0 | bron (partitie) |
| Werkend en WGA-gedeeltelijk | 0,483 | 1,00 | bron |
| Re-integratie en werkend | product, Frechet-band | aanname | aanname |
| Fleksjob en elke huidige groep | 0 | 0 | bron |

WIA 35-min maal elke AO-uitkering: 0.

## Niet gevonden

- Openbare kruistabel SEC arbeidsongeschikte maal IVA, WGA of Wajong.
- Armoede of toeslagen binnen die regimes.
- Aandeel WGA-gedeeltelijk in ingekochte re-integratie of in loonkostensubsidie/banenafspraak.
- Aantal personen met twee verschillende AO-wetten tegelijk.
- Eurostat-beperking maal Nederlandse AO-regeling.

Betaalde microdata (CBS Remote Access, UWV-polis intern) zijn geen gratis route.

## Gebruik in een volgende scoringsrun

1. Lees `bereik` en `overlap` hier, niet opnieuw schatten per run.
2. Zet `overlapMet.factor` op `overlapfactorRichtlijn` van het paar, met de band als laag/hoog. Kies de populatie die bij het subdoel hoort.
3. IVA, WGA, WAO, WAZ en Wajong niet optellen op armoede.
4. Tegemoetkoming plus een van die wetten: factor 1 (WAO/WAZ: 0,90).
5. Een vaste armoedegrens telt een passerend huishouden een keer. De kloof van wie achterblijft mag stijgen.
6. Participatie: werkend en niet-werkend niet optellen. Re-integratie deelt deels dezelfde mensen als wie al werkt.
7. Geen maatregel- of partijnamen in deze file houden.
