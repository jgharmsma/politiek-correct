# Inventaris Zorg: kosten en eigen risico

Status in `inventaris.json`: concept. Methodiekversie 1.17. Peildatum: 27 november 2026. Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's ZRG-INV-ER-001 tot en met ZRG-INV-ER-031).

Afbakening: hoogte, vorm en timing van het verplicht en vrijwillig eigen risico Zvw, eigen betalingen die hetzelfde drempelprobleem raken (dbc, huisarts, HAP, recept), en stelselalternatieven. Zorgtoeslag hoort bij bestaanszekerheid/toeslagenstelsel (compensatie van premie en eigen risico); hier alleen genoemd als betrokken stroom, niet als maatregel. Wlz-eigen bijdragen horen bij ouderenzorg.

Kosten volgens methodiek 4.4: het eigen risico en de premie zijn overdrachten (`budgettair`), niet `kosten`. Extra of minder zorggebruik (remgeld) en uitvoering wel. Een lager eigen risico verschuift lasten naar de premie en verhoogt zorggebruik; dat staat eenmaal in budgettair (opbrengst plus remgeld) en het remgeld eenmaal in kosten, niet als twee premie-effecten.

## 1. Huidig beleid op de peildatum

Op 27 november 2026 regeert kabinet-Jetten (D66, VVD, CDA), minister VWS S.Th.M. Hermans. De Kamer heeft 17 fracties (PRO 20 zetels, Groep-Markuszower). Het verplicht eigen risico is 385 euro in 2026 en 400 euro in 2027 (indexatie, Stcrt. 2026, 34372). De extra 60 euro uit het coalitieakkoord is uitgesteld naar 2028. Wetsvoorstel 36943 is op de peildatum in behandeling: de voorbereiding is voltooid, debat en stemming zijn niet afgerond (Tweede Kamer-statuspagina). 455 euro in 2027 is geen vastgesteld bedrag. Tranchering tot 150 euro per msz-behandelprestatie is voorbereid voor 2028. Vrijwillig eigen risico tot 500 euro en gespreid betalen in termijnen bestaan. Huisarts, wijkverpleging, verloskunde en kraamzorg zijn uitgezonderd. Nominale premie gemiddeld 2.029 euro in 2027. Ontvangsten eigen risico, stand Ontwerpbegroting 2027: 3.648 mln (2027) en 4.269 mln (2030), inclusief CA 35 en CA 36.

Scorebare huidige maatregelen: `m-er-verplicht`, `m-er-vrijwillig`, `m-er-gespreid`, `m-er-plus60`, `m-er-tranche150`.

**VerplichtDoor.** Overal `null`. De Zvw is nationale wet, geen EU-plicht tot dit bedrag.

**Wat ik niet zeker weet.**
- Wanneer debat en stemming over wetsvoorstel 36943 plaatsvinden; op de peildatum zijn beide onvoltooid. De ministeriele regeling 2027 stelt 400 euro vast en schuift de extra 60 euro naar 2028.
- Het eigen risico in 2030/2035 bij voortgezette indexatie (geen tienjaarsreeks geopend).
- BBB en 50PLUS: geen bedrag in het geopende programma; BBB alleen via KiK (170-pad).
- Groep-Markuszower en Groep-Keijzer: geen programma.
- IBO's: geen IBO dat eigen betalingen als samenhangend pakket kiest; ZiK-fiches zijn losse maatregelen (les 32), geen `p-expert`.
- Hong en Mommaerts (AEJ 2024) over kortere reset: PMC gaf een captcha; mechanisme onderbouwd met Klein e.a. (Nederlandse claims, IZA).

## 2. Kandidaatmaatregelen

| ID | Maatregel | Huidig | Kwadrant | Budgettair mln/jaar | Kosten mln/jaar |
|---|---|---|---|---|---|
| `m-er-verplicht` | Wettelijk verplicht eigen risico met indexatie | ja | markt / behoudend | -3975 (-7950 tot -1988) | 80 (geschat) |
| `m-er-vrijwillig` | Vrijwillig hoger eigen risico tegen premiekorting | ja | markt / behoudend | -100 (-200 tot -50) | 15 (geschat) |
| `m-er-gespreid` | Gespreid betalen van het eigen risico in termijnen | ja | midden / behoudend | 20 (5 tot 80) | 20 (geschat) |
| `m-er-plus60` | Extra verhoging verplicht eigen risico met 60 euro vanaf 2028 | ja | markt / behoudend | -1035 (-2070 tot -518) | -420 (geschat) |
| `m-er-tranche150` | Maximering eigen risico 150 euro per behandelprestatie msz vanaf 2028 | ja | overheid / vernieuwend | -200 (-400 tot -100) | 40 (geschat) |
| `m-er-0` | Verplicht eigen risico naar 0 euro | nee | overheid / vernieuwend | 5500 (2750 tot 11000) | 2180 (geschat) |
| `m-er-stapsgewijs` | Stapsgewijs afschaffen verplicht eigen risico, vrijwillig eigen risico weg | nee | overheid / vernieuwend | 4000 (1000 tot 16000) | 1500 (geschat) |
| `m-er-170` | Verplicht eigen risico naar ongeveer 170 euro in 2030 | nee | overheid / midden | 3500 (1750 tot 7000) | 1400 (geschat) |
| `m-er-200` | Verplicht eigen risico naar 200 euro | nee | overheid / behoudend | 2500 (1250 tot 5000) | 1250 (geschat) |
| `m-er-220` | Verplicht eigen risico naar 220 euro | nee | overheid / midden | 2300 (1150 tot 4600) | 1280 (geschat) |
| `m-er-285` | Verplicht eigen risico naar 285 euro | nee | overheid / midden | 1300 (650 tot 2600) | 780 (geschat) |
| `m-er-385` | Verplicht eigen risico bevriezen op 385 euro | nee | midden / behoudend | 400 (100 tot 1600) | 200 (geschat) |
| `m-er-440` | Verplicht eigen risico naar 440 euro in 2030, 150 euro per dbc | nee | markt / behoudend | -800 (-1600 tot -200) | -200 (geschat) |
| `m-er-485` | Verplicht eigen risico naar 485 euro | nee | markt / behoudend | -1400 (-2800 tot -700) | -620 (geschat) |
| `m-er-220-chronisch` | Gericht eigen risico 220 euro voor wie vijf jaar het maximum volmaakt | nee | overheid / vernieuwend | 800 (200 tot 3200) | 400 (geschat) |
| `m-er-vrijwillig-afschaffen` | Afschaffen vrijwillig eigen risico | nee | overheid / behoudend | 100 (50 tot 200) | 100 (bron) |
| `m-er-procentueel` | Procentueel eigen risico tot een maximum | nee | markt / vernieuwend | 450 (-1800 tot 500) | 80 (geschat) |
| `m-er-twotier` | Two-tier eigen risico naar Zwitsers model | nee | markt / vernieuwend | -95 (-190 tot -47) | 50 (geschat) |
| `m-er-inkomen` | Inkomensafhankelijk verplicht eigen risico | nee | overheid / vernieuwend | 0 (-55 tot 50) | 60 (geschat) |
| `m-er-dbc-150` | Vaste eigen bijdrage 150 euro per dbc naast eigen risico 385 euro | nee | markt / vernieuwend | -50 (-100 tot -25) | 40 (geschat) |
| `m-er-huisarts-onder` | Huisartsenzorg onder het verplicht eigen risico | nee | markt / behoudend | -810 (-1620 tot -405) | -200 (geschat) |
| `m-er-hap-bijdrage` | Eigen bijdrage voor bezoek aan de huisartsenpost | nee | markt / behoudend | -95 (-190 tot -47) | 15 (geschat) |
| `m-er-recept-bijdrage` | Vaste eigen bijdrage per receptregel extramurale geneesmiddelen | nee | markt / behoudend | -340 (-680 tot -170) | 25 (geschat) |
| `m-er-noclaim` | Herintroductie verplichte no-claimkorting | nee | markt / behoudend | 800 (400 tot 1600) | 800 (bron) |
| `m-er-verschoven` | Verschoven eigen risico (drempel niet vanaf de eerste euro) | nee | overheid / vernieuwend | 80 (40 tot 160) | 40 (geschat) |
| `m-er-zorgfonds` | Nationaal zorgfonds zonder eigen risico, inkomensafhankelijke premie | nee | overheid / vernieuwend | 6000 (1500 tot 24000) | 2500 (geschat) |
| `m-er-oregon` | Publieke dekking zonder eigen betaling (Oregon-model) | nee | overheid / vernieuwend | 2100 (525 tot 8400) | 2100 (geschat) |
| `m-er-maandelijks` | Maandelijks rollend eigen risico in plaats van een jaarbedrag (AI) | nee | markt / vernieuwend | 200 (50 tot 800) | 120 (geschat) |
| `m-er-nul-kwintiel` | Eigen risico 0 onder een inkomensdrempel, daarboven het wettelijk bedrag (AI) | nee | overheid / vernieuwend | 1200 (300 tot 4800) | 500 (geschat) |

29 maatregelen.

## 3. Verkenning en ideeënregister

Alle twaalf oplossingen o-ker-01 tot en met o-ker-ai-02 zijn opgenomen:
- o-ker-01: `m-er-0`
- o-ker-02: `m-er-285` en `m-er-220`
- o-ker-03: `m-er-485`
- o-ker-04: `m-er-procentueel`
- o-ker-05: `m-er-twotier`
- o-ker-06: `m-er-inkomen`
- o-ker-07: `m-er-dbc-150` (kabinets-tranchering als huidige `m-er-tranche150`)
- o-ker-08: `m-er-huisarts-onder`
- o-ker-09: `m-er-vrijwillig-afschaffen`
- o-ker-10: `m-er-oregon`
- o-ker-ai-01: `m-er-maandelijks` (mechanisme: Klein e.a., reset aan het begin van het jaar)
- o-ker-ai-02: `m-er-nul-kwintiel`

Extra uit ZiK eigen betalingen, niet als o-ker genummerd: no-claim, verschoven eigen risico, HAP-bijdrage, receptbijdrage.

Ideeënregister: geen record met subthema `kosten-eigen-risico`. IDEE-0007 (ggz, nationale volksverzekering) blijft `nieuw` voor de ggz-inventaris; hoofddoel buiten dit subthema (H11.54), geen toegestane afwijsreden.

## 4. Expertpakketten

ZiK 2020 rekent losse fiches 54 tot en met 65, geen door de bron gekozen samenhangend pakket (les 32). Geen IBO-pakket voor dit subthema gevonden. Daarom geen `p-expert-n`.

Beleidspakketten in `inventaris.json` (geen expertbron als samenhangend geheel): `p-huidig-kabinet` (verplicht, vrijwillig, gespreid, plus60, tranche150), `p-afschaffen`, `p-premie-eerste`, `p-385-gericht` (385 + tranche + gespreid; gericht 220 voor chronisch volmakers staat los omdat 385 en 220-chronisch in de conflictlijst staan), `p-laag-inkomen`, `p-stelsel-procentueel`, `p-stelsel-zwitserland`, `p-timing` (maandelijks rollend).

## 5. Kwadranten

Gedekt: overheid/behoudend (385 bevriezen, FvD 200), overheid/vernieuwend (afschaffen, inkomensafhankelijk, nul kwintiel, zorgfonds), markt/behoudend (huidig 400, 440, 485, huisarts onder ER), markt/vernieuwend (procentueel, two-tier, maandelijks rollend), midden (gespreid betalen, 170-pad, tranchering).

## 6. Premie en dubbeltelling

Een lager eigen risico verhoogt de collectieve Zvw-last en daarmee de nominale premie, en verhoogt zorggebruik (remgeld). In `budgettair` staat het collectieve bedrag inclusief remgeld. In `kosten` alleen het remgeld (reele zorg) plus uitvoering. Geen tweede premiepost.

**Boekingsbasis begroting (herstel 27-11-2026).** De VWS-begroting 2027 splitst bruto uitgaven (Tabel 68) en ontvangsten eigen risico (Tabel 69). Netto zorguitgaven = bruto uitgaven minus niet-belastingontvangsten. CA 35 en CA 36 staan in beide tabellen als aparte mutaties; de ontvangstenpost is niet al in de uitgavenkolom verrekend. `m-er-plus60` boekt daarom -622,5 plus -412,5 = -1.035 mln (was -610, alleen uitgaven). `m-er-tranche150` bleef -200 (-318 uitgaven en -118 ontvangsten). `m-er-verplicht` boekt de residuale ontvangsten zonder CA 35 en CA 36: 4.269,3 - 412,5 + 118,0 = 3.974,8, afgerond -3.975 mln (was -4.269, de volle stand). ZiK-fiches geven al een netto collectieve last; die budgettaire bedragen zijn niet herberekend.

Dekking: waar het programma geen eigen dekking noemt is `eigen` false. `verplichtDoor` overal null.

## 7. Twijfel en niet gevonden

- Wetsvoorstel 36943: debat en stemming op de peildatum niet afgerond; de ministeriele regeling 2027 stelt 400 euro vast en schuift de extra 60 euro naar 2028.
- Indexatiepad 2030 tot 2035: geen tienjaarsreeks geopend; 2035 gelijk gehouden aan 2030 (H11.53).
- BBB en 50PLUS: geen bedrag in het geopende programma; BBB alleen via KiK (170-pad).
- Groep-Markuszower en Groep-Keijzer: geen programma.
- Hong en Mommaerts (AEJ 2024) over kortere reset: PMC gaf een captcha; mechanisme onderbouwd met Klein, Salm en Upadhyay, IZA DP 13108 (Nederlandse claims, jaarreset).
- Geen IBO dat eigen betalingen als samenhangend pakket kiest.
- DNPP-PDF FvD (dnpprepo 88769) was niet fetchbaar voor het bronscript; citaat staat op fvd.nl/standpunten/zorg. SGP-PDF had afbreekstreepjes; citaat staat letterlijk op sgp.nl/standpunten/eigen-risico.
