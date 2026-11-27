# Doelgroepoverlap toegankelijkheid en wachttijden

Status: concept. Peildatum 27 november 2026. Gedeelde invoer voor scoringsruns (methodiek H11.45).

## Conclusie

De meetellende subdoelen zijn **onvervuld-wachttijd** (0,2 procent van de 16-plus met hoofdreden wachtlijst, Eurostat 2025), **onvervuld-laag-inkomen** (1,3 procent van het eerste kwintiel, drie toegangsredenen) en **treeknorm-polikliniek** (50,6 procent van de gerapporteerde wachttijden tot een poliklinisch consult boven vier weken, CBS/VZinfo 2025). Binnen het eerste kwintiel is de wachtlijstreden 0,6 procent. Onder gelijke kwintielgrootte zit daarmee ongeveer **60 procent** van de landelijke Eurostat-wachtlijstgroep in het eerste kwintiel. De drie toegangsredenen sluiten elkaar uit per persoon (een hoofdreden).

NZa-wachtplekken ggz (ruim 100.000, waarvan 62.598 buiten de Treeknorm in 2024) en de schatting zonder huisarts (45.000 tot 194.000) zijn andere grootheden: puntmeting van wachtplekken of inschrijving, geen unieke personen, geen medisch-onderzoek-vraag. Die aandelen van de 16-plus (ongeveer 0,66 procent en 0,30 tot 1,28 procent) mogen niet bij 0,2 procent Eurostat-WLIST worden opgeteld. Overlap daartussen is aanname met Frechet-band.

Zekerheid: hoog voor de Eurostat-cellen, de CAK-onverzekerden (19.560 in 2025), de VWS-telling 62.598 en de 50,6 procent polikliniek-Treeknorm; midden voor de NZa-orde 100.000; laag voor elke kruising van zorgsoort of slots maal inkomen, en voor het aantal geslaagde bemiddelingen.

## Wat deze file doet

Scoringsruns moeten overlap op onvervuld-wachttijd, onvervuld-laag-inkomen en treeknorm-polikliniek paarsgewijs onderbouwen. Deze file is de gedeelde feitelijke basis: groepen en regelingen, geen maatregelnamen en geen partijen. Het rekenmodel leest haar niet zelf; de hoofdagent zet de cijfers in het sjabloon.

Het kostensubdoel heeft geen persoonsgroep.

## Bereik: aandeel van de 16-plus (onvervuld-wachttijd)

Noemerhulp: 15.144.750 personen van 16 jaar of ouder op 1 januari 2025 (som eenjarige klassen in Eurostat demo_pjan). CBS 7461BEV en Eurostat geven hetzelfde bevolkingstotaal 18.044.027.

| Groep | Aandeel | Soort |
|---|---|---|
| Eerste kwintiel | 0,20 (0,18-0,22) | aanname |
| Overige kwintielen | 0,80 (0,78-0,82) | aanname |
| Onvervuld wachtlijst (indicator) | 0,002 | bron |
| Onvervuld drie redenen, eerste kwintiel | 0,0026 | bron, omgerekend |
| Onvervuld wachtlijst, eerste kwintiel | 0,0012 | bron, omgerekend |
| Onvervuld te duur, eerste kwintiel | 0,0010 | bron, omgerekend |
| Onvervuld te ver, eerste kwintiel | 0,0004 | bron, omgerekend |
| Ggz-wachtlijst | 0,0066 (0,0033-0,0073) | aanname |
| Ggz buiten Treeknorm | 0,0041 (0,0020-0,0046) | aanname |
| Ggz-patient Zvw | 0,102 (0,079-0,102) | aanname |
| Geen huisarts | 0,0079 (0,0030-0,0128) | aanname |
| Onverzekerd | 0,0013 | bron |
| Verzekerd (rest) | 0,9987 | aanname |

Kwintielen zijn een partitie. De drie Eurostat-hoofdredenen in het eerste kwintiel zijn een partitie van de cel 1,3 procent (0,5 + 0,2 + 0,6).

## Bereik: aandeel van het eerste kwintiel (onvervuld-laag-inkomen)

| Groep | Aandeel | Soort |
|---|---|---|
| Eerste kwintiel | 1,00 | bron (noemer) |
| Overige kwintielen | 0 | bron |
| Drie redenen (indicator) | 0,013 | bron |
| Wachtlijst | 0,006 | bron |
| Te duur | 0,005 | bron |
| Te ver | 0,002 | bron |
| Ggz-wachtlijst | 0,033 (0,01-0,08) | aanname |
| Geen huisarts | 0,039 (band ruim) | aanname |
| Onverzekerd | 0,006 (0-0,02) | aanname |

## Bereik: aandeel van gerapporteerde polikliniekslots (treeknorm-polikliniek)

Noemer: gerapporteerde wachttijden tot een poliklinisch consult (derde vrije plek, tweewekelijks, ziekenhuizen en zbc). Geen unieke personen. Geen openbare telling van het aantal slots. Acute zorg en herhaalconsulten zitten er niet in. Ziekenhuispsychiatrie vanaf 1 juli 2023 niet.

| Groep | Aandeel | Soort |
|---|---|---|
| Boven Treeknorm (indicator) | 0,506 | bron |
| Binnen Treeknorm | 0,494 | bron (complement) |
| Wachtnorm vier weken | 1,00 | bron |
| Rapportage per specialisme | 1,00 | bron |
| Bemiddelingsplicht (Treeknorm overschreden) | 0,506 | bron (plicht, niet gebruik) |
| Eerste kwintiel | 0,20 (0,10-0,35) | aanname |
| Overige kwintielen | 0,80 (0,65-0,90) | aanname |
| Ggz-wachtlijst / ggz buiten Treeknorm | 0 (0-0,02) | bron (afbakening) |
| Onverzekerd | 0 (0-0,01) | aanname |
| Geen huisarts | 0,005 (0-0,02) | aanname |
| Eurostat-wachtlijst | 0,01 (0-0,05) | aanname |

Overschrijding en binnen-norm zijn een partitie. Bemiddelingsplicht dekt in deze file dezelfde slots als overschrijding; het aantal uitgevoerde bemiddelingen is niet gevonden.

## Overlapmatrix (kernparen)

Elk paar staat in `doelgroepoverlap.json` onder `overlap`, met `subdoel`, `aandeel`, `laag`, `hoog` en `bronOfAanname`. Factor: `aandeel_beide / min(bereikA, bereikB)`.

| Paar | Aandeel van 16-plus | Overlapfactor (richtlijn) | Soort |
|---|---|---|---|
| Kwintiel 1 en overige kwintielen | 0 | 0 | bron (partitie) |
| Wachtlijst en te duur (hoofdreden) | 0 | 0 | bron (partitie) |
| Wachtlijst QU1 en landelijke wachtlijst | 0,0012 | 0,60 | aanname (deelverzameling) |
| Drie redenen QU1 en wachtlijst QU1 | 0,0012 | 1,00 | bron (deelverzameling) |
| Ggz buiten Treeknorm en ggz-wachtlijst | 0,0041 | 0,63 | aanname (deelverzameling) |
| Onverzekerd en verzekerd | 0 | 0 | bron (partitie) |
| Geen huisarts en onverzekerd | 0 | 0 | bron (definitie Rekenkamer) |
| Ggz-wachtlijst en Eurostat-wachtlijst | 0,0006 (0,0001-0,002) | 0,30 | aanname |
| Kwintiel 1 en Eurostat-wachtlijst | 0,0012 | 0,60 | aanname |
| Overschrijding en binnen-norm (slots) | 0 | 0 | bron (partitie) |
| Overschrijding en wachtnorm | 0,506 | 1,00 | bron (deelverzameling) |
| Bemiddelingsplicht en overschrijding | 0,506 | 1,00 | bron (zelfde drempel) |
| Ggz-wachtlijst en overschrijding | 0 (0-0,02) | 0 | bron (afbakening) |
| Kwintiel 1 en overschrijding | 0,1506 (0,05-0,20) | 0,75 | aanname |
| Eurostat-wachtlijst en overschrijding | 0,005 (0-0,01) | 0,50 | aanname |

Overige paren: Frechet-interval. Bij inkomens- en toegangsachterstanden ligt het midden tussen onafhankelijkheid en de bovengrens.

## Gevolg voor scoring

1. Een extra ggz-slot en een extra MSZ-slot raken grotendeels verschillende wachtenden. Lage overlapfactor, tenzij de maatregel landelijke bemiddeling is.
2. Landelijke bemiddeling, Treeknormen en wachtinformatie raken dezelfde wachtenden als zorgsoort-specifieke capaciteit. Gebruik de deelverzameling ggz of de Eurostat-WLIST-groep, niet beide vol.
3. Inkomensvoorrang raakt de QU1-wachtlijstcel (0,6 procent van QU1, 60 procent van landelijke WLIST). Op onvervuld-laag-inkomen telt daarnaast te ver; te duur hoort bij het zustersubthema.
4. Huisartsinschrijving verschuift de Eurostat-wachtlijstindicator alleen als mensen daardoor een nodig onderzoek wel kregen. Dat is een andere drempel; overlapfactor laag.
5. Overlap in doelgroep is een bovengrens van overlap in effect.
6. Capaciteit of bemiddeling MSZ-polikliniek en ggz-wachtlijst raken grotendeels verschillende wachttijden (factor richtlijn 0). Tel ze niet op.
7. Treeknorm, wachtinformatie en bemiddelingsplicht MSZ raken dezelfde polikliniekslots boven vier weken (factor 1 op treeknorm-polikliniek). Gebruik is onbekend; de plicht dekt de overschrijding.
8. Extra slots in één specialisme raken niet automatisch alle slots: de reeks is per specialisme aangeleverd maar niet naar omvang gewogen. Zonder volumedeling blijft de overlap tussen twee specialismen onbekend (kennislacune).
9. Een effect op treeknorm-polikliniek is geen SILC-effect. Lage overlapfactor met onvervuld-wachttijd.

## Niet gevonden

- Openbare kruistabel Eurostat-onvervuld maal NZa-wachtplek of huisartsinschrijving.
- Unieke personen op de ggz-wachtlijst (alleen wachtplekken).
- Unieke wachtenden MSZ in dezelfde eenheid als Eurostat.
- Officiele SILC-noemer personen 16-plus Nederland 2025.
- Inkomensverdeling van ggz-wachtplekken, huisartsinschrijving of CAK-onverzekerden.
- SCP- of RIVM-kruising van onvervulde medische behoefte maal deze groepen in een geopende tabel.
- Gratis microdata (CBS Remote Access, EU-SILC UDB).
- Openbare telling van het aantal gerapporteerde polikliniekslots (noemer van 50,6 procent).
- Naar omvang gewogen aandeel boven de Treeknorm per specialisme.
- Landelijk aantal gevraagde of geslaagde wachtlijstbemiddelingen MSZ.
- Inkomensverdeling van NZa-polikliniekslots.
- Vektis-tabel unieke verzekerden boven de Treeknorm polikliniek (gratis open data niet gevonden).

## Gebruik in een volgende scoringsrun

1. Lees `bereik` en `overlap` hier, niet opnieuw schatten per run.
2. Zet `overlapMet.factor` op `overlapfactorRichtlijn` van het paar en het subdoel, met de band als laag/hoog.
3. Hoofdredenen niet optellen.
4. Ggz-wachtplekken niet optellen bij Eurostat-WLIST.
5. Geen maatregel- of partijnamen in deze file houden.
6. Op treeknorm-polikliniek: bemiddeling en Treeknorm als dezelfde 50,6 procent slots, tenzij een bron het gebruik van bemiddeling raamt.
