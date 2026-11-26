# Doelgroepoverlap schulden

Status: concept. Peildatum 27 november 2026. Gedeelde invoer voor scoringsruns (methodiek H11.45).

## Conclusie

De meetellende subdoelen zijn `problematische-schulden-register` (8,6 procent van de particuliere huishoudens op 1 januari 2025, 724.110 huishoudens) en `betalingsachterstand-lage-inkomens` (11,2 procent van de personen onder 60 procent van de mediaan in 2025). Zij meten niet dezelfde mensen. Openbare CBS-tabellen geven geen kruising van SILC-achterstand met de registervoorraad. Binnen de registervoorraad zijn Wsnp, NVVK-aanmeldingen, BKR, zorgpremie, bijstand en driejaarsduur wél te onderbouwen; toeslagen, CJIB, vroegsignalering en CBS-armoede zijn aannames met band. Scoringsruns gebruiken dezelfde noemer (724.110 huishoudens) en rekenen de overlapfactor als `aandeel_beide / min(bereikA, bereikB)`.

Zekerheid: hoog voor de omvang van de registervoorraad, SILC-achterstand, NVVK-instroom, Wsnp-voorraad en de 2018-kruisingen BKR/zorg/bijstand/hulpverlening. Laag tot midden voor vroegsignalering, toeslagen, CJIB en de overlap tussen de twee meetellende subdoelen.

## Wat deze file doet

Deze file is de gedeelde feitelijke basis: groepen en regelingen, geen maatregelnamen en geen partijen. Het rekenmodel leest haar niet zelf; de hoofdagent zet de cijfers in het sjabloon voor blinde scoring.

Twee populaties blijven naast elkaar:

- CBS-register (deze file): 8,6 procent, 724.110 huishoudens op 1 januari 2025.
- Eurostat ilc_mdes05 onder 60 procent van de mediaan (kader-subdoel): 11,2 procent in 2025. Daarvoor is geen open registerkruising gevonden.

Divosa geeft het absolute aantal 724.110 als weergave van het CBS-dashboard. 8,6 procent van 8.430.352 particuliere huishoudens (71486ned, 1 januari 2025) is 725.010. Het verschil is afronding van 8,6 procent. De noemer van bereik en overlap is 724.110.

## Bereik: aandeel van de huishoudens met geregistreerde problematische schulden

Broncellen:

| Regeling | Aandeel | Soort |
|---|---|---|
| BKR-achterstand | 0,50 | bron (2018; band 0,40-0,55) |
| Langdurig drie jaar | 0,66 | bron (2025) |
| Zorgpremie-wanbetaler | 0,33 | bron (2018; band 0,30-0,40) |
| Bijstand | 0,26 | bron (2018; band 0,22-0,35) |
| Schuldhulp in beeld | 0,144 | aanname op bron 2018 14,4 procent |
| Wsnp (lopend) | 0,012 | bron (2024) |

Aannamecellen:

| Regeling | Aandeel (band) | Reden |
|---|---|---|
| Minnelijke aanmelding | 0,113 (0,08-0,15) | 82.120 NVVK-aanmeldingen 2024 op de voorraad; instroom is geen stand |
| Minnelijke schuldregeling | 0,024 (0,018-0,05) | 17.179 regelingen 2024; IBO: één op vijf à zes aanmeldingen |
| Vroegsignalering | 0,25 (0,10-0,40) | 705.000 meldingen 2024, 1 miljoen signalen; unieke huishoudens ontbreken; 66 procent is al langdurig |
| Belastingaanslag | 0,33 (0,30-0,53) | 2018 een derde; armen 2023 52,5 procent |
| Toeslagschuld | 0,15 (0,08-0,22) | Geen totaalkruising; armen 2023 22,4 procent |
| CJIB | 0,15 (0,08-0,28) | Geen totaalkruising; armen 2023 28,4 procent |
| CBS-arm | 0,09 (0,07-0,16) | 163 duizend arme personen met schulden op 9,9 procent van de bevolking met schulden |
| Budgetbeheer | 0,065 (0,04-0,09) | 47.011 NVVK-rekeningen; niet alle gemeenten zijn lid |

66 procent van de registervoorraad heeft de schulden al drie peilmomenten. Dat beperkt het bereik van vroegsignalering (beginnende achterstand) binnen deze noemer.

NVVK-leden dekken niet alle gemeenten; vier leden leverden 2024 later aan.

## Overlapmatrix

Elk paar regelingen staat in `doelgroepoverlap.json` onder `overlap`, met `aandeel`, `laag`, `hoog` en `bronOfAanname`. Bij elk paar staat `overlapfactorRichtlijn`.

Paren met bron of een sterke, benoemde aanname:

| Paar | Aandeel van de registervoorraad | Overlapfactor (richtlijn) | Soort |
|---|---|---|---|
| Minnelijke regeling en aanmelding | 0,024 | 1,00 | aanname (deelverzameling) |
| Wsnp en schuldhulp in beeld | 0,012 | 1,00 | bron (deelverzameling 2018) |
| Minnelijke regeling en schuldhulp in beeld | 0,024 | 1,00 | aanname (deelverzameling) |
| Wsnp en minnelijke regeling | 0 | 0 | aanname (niet gelijktijdig) |
| BKR en zorgpremie | midden naar Frechet-bovengrens | hoog | aanname; 2018: vaak gecombineerd |
| Langdurig en bijstand | midden naar bovengrens | hoog | aanname (positieve samenhang) |

Overige paren: Frechet-interval (ondergrens max(0, pA+pB-1), bovengrens min(pA,pB)). Bij registraties en bijstand ligt het midden tussen onafhankelijkheid en de bovengrens.

Mechanisme, niet uit een 2025-kruistabel: wie al drie jaar in het register zit, zit zelden nog in de doelgroep van vroegsignalering. Wie een minnelijke regeling heeft, telt in het register via BKR-schuldregeling of blijft via andere gronden staan tot de regeling afloopt. Wsnp is een kleine voorraad (8.381 zaken) op 724.110 huishoudens.

## Overlap van de twee meetellende subdoelen

Geen openbare kruistabel van ilc_mdes05 onder 60 procent van de mediaan met het CBS-register.

- 31 procent van de CBS-armen (andere, smallere grens; 540 duizend personen in 2023) zat in een huishouden met registerschuld (163 duizend).
- 10 procent van alle personen zat in 2023 in zo'n huishouden (9,9 procent in de tabel).
- Aanname voor personen onder 60 procent van de mediaan: 18 procent (12-28) heeft registerschuld.
- Aanname voor personen onder 60 procent van de mediaan mét SILC-achterstand: 50 procent (30-80) heeft ook registerschuld. SILC telt huur, hypotheek, energie en huurkoop; het register telt BKR, zorgpremie, belasting, CJIB en DUO.

Gevolg voor scoring: een euro extra minnelijke hulp of Wsnp raakt vooral de registervoorraad. Vroegsignalering raakt vooral beginnende vaste-lastenachterstand, dichter bij SILC. Die effecten optellen zonder overlapfactor telt dezelfde huishoudens meer dan eens waar de groepen samenvallen. IBO: ongeveer 80.000 huishoudens per jaar vragen hulp, op meer dan 700.000 in het register.

## Niet gevonden

- Openbare kruistabel SILC-achterstand (ilc_mdes05) maal CBS-register, ook niet onder 60 procent van de mediaan.
- Unieke huishoudens in vroegsignalering 2024 of 2025 (alleen signalen en meldingen).
- Aandeel toeslagschuld, CJIB, UWV, SVB of CAK in de hele registervoorraad 2025 (wel onder CBS-armen in 2023).
- Actuele kruising BKR, zorgpremie en bijstand voor 2025 (laatste open tabel: 1 januari 2018).
- Voorraad minnelijke regelingen (alleen jaarvolume NVVK).
- Inspectie SZW-meting van niet-gebruik schuldhulp als percentage van de registervoorraad.

Betaalde microdata (CBS Remote Access) zijn geen gratis route. Het CBS-dashboard zelf laadt cijfers via JavaScript; het absolute aantal 724.110 is overgenomen uit de Divosa-weergave van dat dashboard.

## Gebruik in een volgende scoringsrun

1. Lees `bereik` en `overlap` hier, niet opnieuw schatten per run.
2. Zet `overlapMet.factor` op `overlapfactorRichtlijn` van het paar, met de band als laag/hoog.
3. Wsnp en minnelijke regeling niet optellen als gelijktijdige voorraad.
4. Een vaste registerdrempel telt een uitstromer één keer.
5. Voor `betalingsachterstand-lage-inkomens` de aanname over overlap met het register gebruiken, niet de registernoemer één-op-één.
6. Geen maatregel- of partijnamen in deze file houden.
