# Toetsrapport kader Klimaat en energie, Ronde 2

Ronde 2 (na herstelronde 1; maximaal een herstelronde volgt). Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/klimaat-energie/kader.json` (versie 2), `kader.md`, `bronnen.json`.
Toetskader: `docs/methodiek.md` v1.3 met hoofdstuk 11 punten 1-31, `docs/bronarchitectuur.md`, `onderzoek/README.md`, de lessen in `.claude/agents/pc-onderzoeker.md`. Vorig rapport: ronde 1 (afgekeurd), dat dit bestand vervangt.
Uitkomst bronscript (aangeleverd): 54 verwijzingen, alle citaten letterlijk gevonden, geen dubbelzinnige getallen, geen URL-fouten. Eigen controle: alle `KLE`-ID's in `kader.json` staan in `bronnen.json` en omgekeerd, alle `KL-KLE`-verwijzingen bestaan en elke lacune wordt aangehaald, geen em dash in de drie bestanden.

## Oordeel: `energierekening` **goedgekeurd**, twee subthema's **afgekeurd**, twee blijven **concept**

| Subthema | Status | Reden |
|---|---|---|
| `co2-reductie` | **afgekeurd** | Blokkerend punt 1: geen verdelingsindicator die meetelt (4.1); de rest van het subthema is in orde |
| `energietransitie` | **afgekeurd** | Blokkerend punt 1: geen verdelingsindicator die meetelt (4.1); de rest van het subthema is in orde |
| `energierekening` | **goedgekeurd** | Alle blokkerende punten van ronde 1 zijn opgelost. Geen nieuw blokkerend punt. |
| `netcongestie` | concept | Voorlopige definitie, geen meetellend subdoel naast kosten (H11.17); niet ter goedkeuring aangeboden |
| `klimaatadaptatie` | concept | Idem |
| Top-level (`groepsindeling`) | **goedgekeurd** | De indeling voldoet aan H11.29 en er is een goedgekeurd subthema (zelfde lijn als Wonen ronde 3) |

## Status van de blokkerende punten uit ronde 1

| # | Punt ronde 1 | Status | Toelichting |
|---|---|---|---|
| 1 | D8 op de broeikasgasindex sloot houdbaarheid uit | **Opgelost** | `broeikas-index` heeft alleen D7. Het kosten-subdoel draagt D8 en D1 (H11.19, geen uitsluiting). |
| 2 | Geen verdelingsindicator die meetelt (`co2-reductie`, `energietransitie`) | **Niet opgelost** | Zie blokkerend punt 1 hieronder. |
| 3 | D7 op het hernieuwbare aandeel maakte het pakket eenzijdig | **Opgelost** | Het aandeel is nu `context` (H11.24). Het meetellende doel is `energieafhankelijkheid` (Eurostat `nrg_ind_id`), technologie-neutraal: kernenergie telt als binnenlands (KLE-020), dus wind, zon, kernenergie, besparing en eigen gaswinning krijgen via dezelfde indicator krediet. De klimaatkant telt via `co2-reductie` en als neveneffect D7. De richting is `consensus` met de Energiewet (art. 6.4 lid 2 onder b: bevorderen strategische onafhankelijkheid), die de richting zelf draagt (H11.25). |
| 4 | D1 op de achterstandsindicatoren sloot koopkracht van de rekening uit | **Opgelost** | Onder H11.6 (v1.2) sluit een label niets uit. Het label D1 is bovendien juist onder H11.20 (betalingsachterstand op nutsvoorzieningen is een vaste last, D1). Het kader schrijft de scorer voor bij neveneffect D1 alleen het gemeten deel weg te laten. Zie verbeterpunt 1 en structureel punt 1 voor wat dit in de weging betekent. |
| 5 | Midden basislijn `achterstand-lage-inkomens` boven de hoogste meting | **Opgelost** | Midden 2030 en 2035 is 7,6 (hoogste gemeten waarde, 2025). Zelf nagerekend: helling +0,05697, band 7,6 tot 8,0 (2030, 8,03 afgerond) en 7,6 tot 8,5 (2035, 8,455). |
| 6 | Groepsindeling: 98% in een groep, kwetsbaarheid niet getoetst | **Opgelost** | Zes groepen op woonsituatie (86127NED, zoals Wonen), grootste groep 63,2%, geen groep boven 80% (H11.29). Alle bevolkingscijfers en armoedepercentages opnieuw uit CBS opgehaald: eigenaar-bewoners 11.341,2 (0,6%), huur met toeslag 2.443,8 (9,4%), huur zonder toeslag 3.722,3 (6,9%), totaal 17.507,3 (x 1000), bevolking 2024 17.942.942, institutioneel 289. De drie groepen onder de helft armoede zijn niet kwetsbaar; dak- en thuisloos, institutioneel en de restgroep zijn kwetsbaar (H9.12, H11.29). Laag inkomen is kwetsbaar voor harde regel 6.2.1 (H11.13, H11.18). De overlap van dakloze mensen met de andere groepen blijft kennislacune KL-KLE-010. |

De verbeterpunten uit ronde 1 zijn verwerkt: kader.md noemt H11 punt 1-31 (verbeterpunt 1), `soort` van de energiearmoede- en hernieuwbaardoelen is `consensus` of `null` (2, 3, 9), LULUCF en de definitie-asymmetrie staan in KL-KLE-013 (4), `bereik` staat op alle indicatoren (5), de dubbele telling is opgelost met H11.30 (6) en de stijging 4,5 naar 7,6 staat in kader.md (7).

## Blokkerende punten

1. **`kader.json`, `co2-reductie` > `uitstoot-lage-inkomens` en `energietransitie` > `verdeling-inkomen`: nog steeds geen verdelingsindicator die meetelt (methodiek 4.1).** Beide hebben `eenheid: "niet vastgesteld"`, geen `huidig`, geen `schaal` en geen basislijn en tellen dus niet mee. Methodiek 4.1 verplicht minstens één verdelingsindicator per subthema; in Wonen ronde 3 is een subthema zonder meetellende verdeling om dezelfde reden afgekeurd. Het kader zegt zelf dat er geen reeks bestaat (KL-KLE-004; de CBS Monitor Energiearmoede heeft zes jaren en alleen Nederland, dus geen H11.26). Mijn eigen zoektocht in de CBS-catalogus (titels met energie, broeikas, inkomen, huishoudens) vond ook geen inkomensindeling bij uitstoot of invoerafhankelijkheid. Herstel (een van de twee): (a) een verdelingsindicator met data, bijvoorbeeld een bestaande EU-27-reeks over de positie van lage inkomens bij energie (zoals `ilc_mdes07` of `ilc_mdes01` naar armoedestatus) voor de transitie, met uitleg waarom die de lasten van dit subthema meet; (b) de eigenaar besluit over een terugvalregel voor thema's zonder inkomensreeks (dit is structureel punt 2). De overige onderdelen van beide subthema's zijn in orde (zie "Gecontroleerde claims").

## Verbeterpunten (niet blokkerend)

1. **`energierekening`: geen indicator voor de energielast van het gemiddelde huishouden.** Het subthema heet energierekening maar meet alleen betalingsachterstand onder lage inkomens (7,6%, onder P10) plus kosten. Het kader laat de prijs per kWh weg om een onverklaarde sprong in 2022-S1 (0,0336 naar 0,1418 euro, KL-KLE-017). Een algemene energiebelasting verbetert het kosten-subdoel (extra opbrengst) en raakt de achterstand hooguit indicatief, terwijl de koopkrachtlast voor de brede middengroep alleen als neveneffect D1 (2% van de schaal per stap) meetelt. Voeg in een volgende kaderversie een energielast-indicator toe (bijvoorbeeld uit de CBS Monitor Energiearmoede of Eurostat-prijzen na verklaring van de sprong). Zie structureel punt 1.
2. **`energierekening.achterstand-*`: `ilc_mdes07` meet nutsvoorzieningen, niet alleen energie** (KL-KLE-006), terwijl de richtingsbron (Energiewet art. 1.7) energiearmoede noemt. Laat de omschrijving "nutsvoorzieningen" dragen op laag 2 en noem het bij een score.
3. **`energietransitie.energieafhankelijkheid.uitkomstdoelen` is leeg.** Het subdoel meet leveringszekerheid en dient dus een uitkomstdoel (waarschijnlijk D3, nationale veiligheid). H11.6 maakt het label informatief, maar README en methodiek 4.1 vragen "dient uitkomstdoel(en)". Zet het alleen als de indicator het direct meet (H11.20).
4. **Reeksbreuk 2014 naar 2015 in `nrg_ind_id` voor Nederland.** Zelf opgehaald: 30,948 (2014) naar 48,372 (2015), zonder statusvlag. De KEV (andere maatstaf, CBS-methode, 70% in 2015) laat die sprong niet zien. Het gebruikte venster 2015-2024 begint precies na de sprong, dus de standaardtrend is niet vertekend, maar noem de sprong in KL-KLE-016 als mogelijke meetwijziging (H11.16).
5. **`co2-reductie.broeikas-index` basislijn 2035 (35,4) wijkt letterlijk af van H11.28/H11.27.** H11.28 zegt "begrensd volgens punt 27", wat het midden op het gemeten minimum (63,7) zet, boven de KEV-waarde voor 2030 (50,7). Het kader laat de prognose plus helling staan en legt dat uit in KL-KLE-018. Dat is verdedigbaar en openbaar, en het verandert het verschil tussen huidig beleid en AI-voorstel niet (beide scenario's delen de basislijn, H11.15). Maar het is een gat in de regel: de eigenaar moet het vastleggen (structureel punt 3). Zelf nagerekend: helling -3,0582, 50,7 + 5 x helling = 35,41, band 27,8 tot 50,7.
6. **`energietransitie.energieafhankelijkheid` basislijn volgt Eurostat (80,2 in 2030 en 2035) terwijl de KEV 67% (65-70) in 2030 raamt.** Het kader legt uit waarom (andere maatstaf: KEV 79% in 2023 tegen Eurostat 70,4; KL-KLE-016). Dat is aanvaardbaar, maar bij aandeel-hernieuwbaar is de KEV-raming wel als basislijn gebruikt bij ook afwijkende definitie (KL-KLE-002). Leg bij publicatie uit waarom de twee verschillend behandeld zijn.
7. **Typefout `kader.md` sectie 0: "Energie-invoarafhankelijkheid"** moet "invoerafhankelijkheid" zijn. De kopregel noemt methodiek v1.2; v1.3 is vastgesteld (geen inhoudelijk verschil voor het kader).
8. **Energiewet artikel- en lidverwijzingen** (art. 6.4 lid 2 onder b en art. 1.7 lid 1): het bronscript bevestigt de letterlijke zinnen; de artikelnummering heb ik niet onafhankelijk kunnen openen (wetten.overheid.nl gaf een protocolfout). Controleer ze bij publicatie.
9. **`netcongestie` en `klimaatadaptatie` blijven lege subthema's** (les 4). Beslis (hoofdagent) of ze data krijgen in de laatste herstelronde of uit het kader gaan.
10. **Kosten-subdoel van de subthema's heeft `richtingOnderbouwing.bron: null`**, in lijn met de goedgekeurde Wonen- en Bestaanszekerheidskaders. Geen actie.

## Structurele punten (waarschijnlijk ook in andere thema's)

1. **Kosten-subdoel telt alleen de overheidskant.** Een maatregel die belasting op huishoudens verhoogt, scoort op het kosten-subdoel gunstig (50 punten per 500 euro minder netto last), terwijl de last voor huishoudens alleen via een neveneffect van maximaal 2 stappen van 2% meetelt. In subthema's zonder indicator voor de lasten van huishoudens zelf (zoals nu `energierekening`) bevoordeelt dat lastenverzwaring boven lastenverlichting. Voorstel voor de eigenaar: verplicht per subthema een indicator voor de huishoudenslast, of laat het rekenmodel de dekking bij huishoudens als eigen post meetellen (H11.7 vervalt dan deels).
2. **Terugvalregel voor thema's zonder inkomensreeks** (zoals in ronde 1, structureel 7). Klimaat en energie heeft nu twee subthema's die hier op blijven steken. Zonder regel blijft vrijwel elk thema met uitstoot- of netindicatoren concept.
3. **H11.28 en H11.27 conflicteren zodra de prognose al buiten het gemeten bereik ligt.** Voeg een regel toe: bij `prognose+trend` begrenst alleen het fysieke `bereik`, of begrens de trend op de prognosewaarde zelf (zie verbeterpunt 5).
4. **Planbureau-reeks tegenover Eurostat-reeks voor hetzelfde begrip** (KEV-afhankelijkheid, REDIII-aandeel): regel vast wanneer een prognose als basislijn mag dienen als de definitie afwijkt (H4.3).

## Gecontroleerde claims

Opnieuw opgehaald op 2026-10-31: Eurostat (`sdg_13_10`, `nrg_ind_id`, `ilc_mdes07` B_60 en TOTAL, `nrg_ind_ren`), de KEV 2026 (PDF), CBS (`86127NED`, `85496NED`).

| # | Claim | Resultaat |
|---|---|---|
| 1 | `sdg_13_10` TOTXMEMO I90 2024: NL 63,7; EU-27 P10/P25/P75/P90 31,18 / 48,15 / 83,2 / 97,02; reeks 2015-2024 en helling -3,058 | Klopt (27 landen, geen vlaggen) |
| 2 | `nrg_ind_id` TOTAL PC 2024: NL 70,564; EU-27 29,9176 / 40,496 / 72,224 / 82,8022 | Klopt |
| 3 | `nrg_ind_id` NL 2015-2024: 48,372 ... 80,242 (2022) ... 70,564; helling +3,1195; midden 80,242 (begrensd op maximum), banden 70,564 tot 98,64 en 122,036 (11 x 3,12 x 1,5 = 51,48) | Klopt. Sprong 2014 naar 2015: verbeterpunt 4 |
| 4 | `nrg_ind_ren` REN PC 2024: NL 20,18; 16,75 / 18,74 / 35,86 / 45,91 (context) | Klopt |
| 5 | `ilc_mdes07` B_60 2025: NL 7,6; 7,78 / 9,30 / 18,70 / 27,20; reeks 2016-2025 met b op 2016; helling +0,05697; maximum 7,6 | Klopt |
| 6 | `ilc_mdes07` TOTAL 2025: NL 2,2; 2,72 / 4,25 / 7,80 / 12,40; helling -0,00848; bereik 1,2 tot 2,2; midden 2,2 en 2,1 | Klopt |
| 7 | KEV Kerntabel 1: 1990=227, 2024=144, 2025=145, 2030=115 (106-122); index 50,7 (46,7-53,7) | Klopt |
| 8 | KEV: energie-importafhankelijkheid 67 [65-70] in 2030, 49-63 in 2040, 79% in 2023, CBS-methode; "niet verantwoord om uit te gaan van rekenwaarden" voor 2040 | Klopt; maatstaf wijkt af van Eurostat, dus terecht niet als basislijn (verbeterpunt 6) |
| 9 | CBS 86127NED 2024: eigenaar 11.341,2 / 0,6%; huur met toeslag 2.443,8 / 9,4%; huur zonder toeslag 3.722,3 / 6,9%; totaal 17.507,3 / 3,1%; eenheid x 1000, `PersonenArmRelatief_22` is een percentage | Klopt |
| 10 | CBS 85496NED 1 januari 2024: bevolking 17.942.942; institutioneel 289 (x 1000); restgroep 17.942.942 - 17.507.300 - 289.000 - 33.000 = 113.642 | Klopt rekenkundig; overlap dakloos niet geverifieerd (KL-KLE-010, benoemd) |
| 11 | Klimaatwet art. 2 (netto nul 2050, streven 55% in 2030), artikel 1 begrip CO2-neutrale elektriciteitsproductie | Klopt (ronde 1 gecontroleerd; citaten door script bevestigd); draagt richting `wet` voor de index en indirect politiek doel 45 |
| 12 | Energiewet art. 6.4 lid 2 onder b en art. 1.7 lid 1 | Citaat letterlijk bevestigd door script; artikelnummer niet onafhankelijk geopend (verbeterpunt 8). Draagt de richting zelf (H11.25) |
| 13 | Gemeenschappelijke groepsindeling: geen groep boven 80% (63,2%), kwetsbaarheid uit CBS-data, restgroep kwetsbaar per H9.12 | Voldoet aan H11.29 |

Niet van toepassing in de kaderfase: kwadranten, steelman, spiegelrun, blind scoren en publiekstekst. Eenzijdigheid is getoetst op indicatorniveau met als testgevallen kernenergie (conservatief-liberaal, christendemocratisch, nationaal-conservatief), wind- en zonbeleid, isolatiesubsidie (groen, sociaaldemocratisch), eigen gaswinning, een algemene energiebelasting (markt) en een gerichte energietoeslag (overheid). `energieafhankelijkheid` en de broeikasgasindex behandelen alle productieroutes gelijk; de enige resterende scheefheid is de kostenkant (structureel punt 1), die in alle goedgekeurde kaders voorkomt.

## Verslag aan de hoofdagent

Ronde 2: een subthema goedgekeurd, twee afgekeurd op een enkel punt, twee nog concept. De cijfers kloppen opnieuw, de labels zijn hersteld en de groepsindeling is nu goed.

- `energierekening`: goedgekeurd. Alle blokkerende punten van ronde 1 zijn opgelost (D1 onder H11.6/H11.20, midden begrensd op 7,6, dubbele telling via H11.30).
- `co2-reductie`: afgekeurd. Alleen nog blokkerend punt 1: geen verdelingsindicator die meetelt.
- `energietransitie`: afgekeurd. Alleen nog blokkerend punt 1: geen verdelingsindicator die meetelt. De omschakeling naar `energieafhankelijkheid` is goed gedaan.
- `netcongestie` en `klimaatadaptatie`: concept (H11.17).
- Top-level `groepsindeling`: goedgekeurd.
- Besluit voor de eigenaar: een terugvalregel voor de verdeling (structureel punt 2), anders blijven `co2-reductie` en `energietransitie` hangen; en een regel voor H11.27/H11.28 (structureel punt 3).
