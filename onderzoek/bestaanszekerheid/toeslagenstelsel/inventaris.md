# Inventaris Bestaanszekerheid: toeslagenstelsel

Status in `inventaris.json`: concept. Methodiekversie 1.17. Peildatum: 26 november 2026. Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's BES-INV-TOE-001 tot en met BES-INV-TOE-019).

Afbakening: vorm, uitvoering en vervanging van de Awir-toeslagen zorgtoeslag, huurtoeslag en kindgebonden budget, plus stelselalternatieven. De kinderopvangtoeslag staat erin omdat zij op hetzelfde loket loopt, maar is `doelBuitenSubthema` (hoofddoel opvang, thema jeugd-gezin). Hoogte van WML, bijstand en AKW hoort bij minimuminkomen-armoede, behalve als een toeslagpakket ze noemt als dekking.

Kosten volgens methodiek 4.4: overdrachten (toeslag, huishoudtoelage, fiscale credit) tellen in `budgettair`, niet in `kosten`. Uitvoering wel, ook als de bron alleen de overdracht raamt. Een post die vóór 2030 afloopt heeft op de horizon 0 (H11.53). Gedeelde uitvoering van het Awir-loket staat één keer bij `m-dienst-toeslagen`; elke los kiesbare variant draagt eigen extra uitvoering.

## 1. Huidig beleid op de peildatum

Op de peildatum 26 november 2026 regeert het minderheidskabinet-Jetten (D66, VVD, CDA). De Tweede Kamer telt 17 fracties, waaronder PRO (20 zetels) en Groep-Markuszower. Vier Awir-toeslagen: zorgtoeslag 8.561 mln in 2030 (maximaal 1.680/3.223 euro in 2027), huurtoeslag 7.331 mln en circa 1,6 miljoen huishoudens, kindgebonden budget 4.575 mln, kinderopvangtoeslag 8.743 mln (hoofddoel opvang, buiten de beoordeling). Uitvoering Dienst Toeslagen 427 mln in 2030 (apparaat plus toerekening). Aangekondigd: samenvoegen kindregelingen, automatisch uitkeren, harmoniseren van begrippen, afschaffen KOT via directe financiering, eigen bijdrage huur plus 0,58 euro, lagere vermogensgrens zorg/WKB. IBO 2016: 2,3 miljoen terugvorderingen van 1,0 mld euro.

Scorebare huidige maatregelen: `m-zorgtoeslag`, `m-huurtoeslag`, `m-wkb`, `m-dienst-toeslagen`, `m-kindregeling-samenvoeging`, `m-automatisch-uitkeren`, `m-harmoniseren-begrippen`, `m-huur-eigen-bijdrage-plus`, `m-vermogensgrens-zorg-wkb`.

**VerplichtDoor.** Bij alle maatregelen `null`. De Awir en de vier toeslagwetten leggen de gekozen vorm, het voorschot en de bedragen niet onveranderlijk vast via hoger recht. EU-recht eist geen Nederlands toeslagenstelsel. Een volledige juridische beoordeling volgt bij het dossier.

**Wat ik niet zeker weet.**
- Of de kindregeling al een wetsvoorstel is; het coalitieakkoord noemt de richting, geen tarieven.
- IBO C1 optie 20: geen euro voor de corporatieroute; 15 procent / 250.000 private huurders is de IBO-stand rond 2020, niet 2026.
- Splitsing commissiepakket 2 (ongeveer 6,0 mld) over huurtoeslag en WKB: schatting, niet een bronregel.
- Uitvoeringskosten van parameterwijzigingen: geen regel in de geopende begroting, daarom geschat.
- PVV, BBB, PvdD, DENK, FvD, Groep-Markuszower en Groep-Keijzer: geen eigen toeslaginstrument in de geopende KiK-fiches of programma's (PVV: geld van toeslagen blijft in Nederland, geen parameter).
- NSC heeft geen zetels; de KiK-fiches blijven als partijvariant in de inventaris.

## 2. Kandidaatmaatregelen

46 maatregelen.

| ID | Maatregel | Huidig | Kwadrant | Budgettair mln/jaar | Kosten mln/jaar |
|---|---|---|---|---|---|
| `m-zorgtoeslag` | Zorgtoeslag (Awir) | ja | overheid / behoudend | 8561 (8120 tot 8791) | 5 (geschat) |
| `m-huurtoeslag` | Huurtoeslag (Wet op de huurtoeslag) | ja | overheid / behoudend | 7331 (6746 tot 7550) | 5 (geschat) |
| `m-wkb` | Kindgebonden budget | ja | overheid / behoudend | 4575 (4541 tot 4985) | 5 (geschat) |
| `m-kinderopvangtoeslag` | Kinderopvangtoeslag | ja | overheid / behoudend | 8743 (6607 tot 8810) | 10 (geschat) |
| `m-dienst-toeslagen` | Uitvoering Dienst Toeslagen (Awir-loket) | ja | overheid / behoudend | 427 (210 tot 658) | 427 (bron) |
| `m-kindregeling-samenvoeging` | Samenvoegen kinderbijslag en kindgebonden budget | ja | overheid / midden | 40 (0 tot 160) | 40 (geschat) |
| `m-automatisch-uitkeren` | Proactieve dienstverlening en automatisch uitkeren van toeslagen | ja | overheid / vernieuwend | 50 (12.5 tot 200) | 50 (geschat) |
| `m-harmoniseren-begrippen` | Harmoniseren van begrippen en voorwaarden van inkomensregelingen | ja | overheid / midden | 20 (5 tot 80) | 20 (geschat) |
| `m-kot-directe-financiering` | Afschaffen kinderopvangtoeslag door directe financiering | ja | overheid / vernieuwend | 80 (20 tot 320) | 80 (geschat) |
| `m-huur-eigen-bijdrage-plus` | Hogere eigen bijdrage huurtoeslag met 0,58 euro per maand | ja | markt / behoudend | -11 (-22 tot -5.5) | 2 (geschat) |
| `m-vermogensgrens-zorg-wkb` | Lagere vermogensgrens zorgtoeslag en kindgebonden budget | ja | markt / behoudend | -200 (-800 tot -50) | 5 (geschat) |
| `m-c1-zorg-onafhankelijk` | Zorgtoeslag inkomensonafhankelijk, compensatie in de inkomstenbelasting (IBO C1 optie 13) | nee | overheid / vernieuwend | 80 (20 tot 320) | 80 (geschat) |
| `m-c1-wkb-in-akw` | Kindgebonden budget inkomensonafhankelijk in de kinderbijslag (IBO optie 11) | nee | overheid / vernieuwend | 30 (7.5 tot 120) | 30 (geschat) |
| `m-c1-huur-corporaties` | Huurtoeslag corporatiehuurders via corporaties, behoud voor private huur (IBO C1 optie 20) | nee | midden / vernieuwend | 200 (50 tot 800) | 200 (geschat) |
| `m-b1-basisbehoeftentoeslag` | Basisbehoeftentoeslag: zorg, huur en WKB in één voorschot (IBO B1) | nee | overheid / vernieuwend | 60 (15 tot 240) | 60 (geschat) |
| `m-b2-integratie-fiscaliteit` | Integratie van toeslagen in de inkomstenbelasting (IBO B2) | nee | markt / vernieuwend | 400 (100 tot 1600) | 400 (geschat) |
| `m-c2-zorg-via-wml` | Sociaal minimum 16 procent hoger en zorgtoeslag afschaffen (IBO C2) | nee | markt / vernieuwend | -8561 (-8791 tot -4060) | 40 (geschat) |
| `m-optie-14-kind` | Eén kindregeling met basisbedrag en inkomensafhankelijke aanvulling (optie 14) | nee | overheid / vernieuwend | 700 (175 tot 2800) | 40 (geschat) |
| `m-optie-16-bbt` | Basisbehoeftetoeslag bij Dienst Toeslagen (optie 16) | nee | overheid / vernieuwend | 60 (15 tot 240) | 60 (geschat) |
| `m-commissie-huur-plus` | Huurtoeslag plus 149 euro per maand (commissie voorbeeld 2) | nee | overheid / behoudend | 2915 (1500 tot 6000) | 15 (geschat) |
| `m-commissie-wkb-plus` | Kindgebonden budget plus 103 tot 114 euro per kind per maand (commissie voorbeeld 2) | nee | overheid / behoudend | 3110 (778 tot 6000) | 10 (geschat) |
| `m-actuele-inkomensgegevens` | Actuelere inkomensgegevens en minder mutaties binnen het voorschotstelsel | nee | overheid / midden | 80 (20 tot 320) | 80 (geschat) |
| `m-proportionele-terugvordering` | Geen stopzetting van het hele voorschot bij twijfel; proportionele correctie | nee | overheid / behoudend | 15 (3.75 tot 60) | 15 (geschat) |
| `m-universal-credit` | Eén digitale inkomensuitkering naar Brits model (Universal Credit) | nee | overheid / vernieuwend | 1200 (300 tot 4800) | 1200 (geschat) |
| `m-jaarlijkse-belastingkorting` | Toeslagen als jaarlijkse verzilverbare belastingkorting zonder voorschot | nee | markt / vernieuwend | 250 (62.5 tot 1000) | 250 (geschat) |
| `m-kind-clawback-uk` | Universeel kindbedrag met fiscale terugvordering bij hoog inkomen | nee | markt / vernieuwend | 2200 (550 tot 8800) | 40 (geschat) |
| `m-nabetaling-loonheffing` | Maandelijkse nabetaling op gerealiseerd inkomen, zonder voorschot (AI) | nee | markt / vernieuwend | 300 (75 tot 1200) | 300 (geschat) |
| `m-universeel-clawback-drie` | Universeel basisbedrag kind, huur en zorg met fiscale clawback (AI) | nee | markt / vernieuwend | 5000 (1250 tot 20000) | 150 (geschat) |
| `m-d66-kindregeling` | Inkomensafhankelijke kindregeling, maximaal 4.710 euro (D66) | nee | overheid / vernieuwend | 7240 (3620 tot 14480) | 40 (geschat) |
| `m-d66-huur-onzelfstandig` | Huurtoeslag voor onzelfstandige woonruimte (D66) | nee | overheid / vernieuwend | 1320 (660 tot 2640) | 20 (geschat) |
| `m-d66-zorg-uitfaseren` | Zorgtoeslag in acht jaar uitfaseren (D66) | nee | markt / vernieuwend | -6350 (-8500 tot -4200) | 20 (geschat) |
| `m-vvd-huurgrenzen` | Lagere kwaliteitskortings- en aftoppingsgrens huurtoeslag met 50 euro (VVD) | nee | markt / behoudend | -500 (-1000 tot -250) | 5 (geschat) |
| `m-vvd-wkb-lager` | Kindgebonden budget 400 euro lager, afbouw 6,75 procent (VVD) | nee | markt / behoudend | -400 (-800 tot -200) | 5 (geschat) |
| `m-vvd-max-drie-kinderen` | Kinderbijslag en kindgebonden budget voor maximaal drie kinderen (VVD) | nee | markt / behoudend | -300 (-600 tot -150) | 5 (geschat) |
| `m-cda-kind-samenvoeg` | Samenvoegen WKB en kinderbijslag met schuif in bedragen (CDA) | nee | overheid / midden | 740 (370 tot 1480) | 40 (geschat) |
| `m-cda-huur-eigen-bijdrage-omlaag` | Eigen bijdrage huurtoeslag 13 euro per maand lager (CDA) | nee | overheid / behoudend | 300 (150 tot 600) | 5 (geschat) |
| `m-cu-huursubsidie-t2` | Huursubsidie op inkomen t-2 met vangnet (ChristenUnie) | nee | overheid / vernieuwend | 950 (475 tot 1900) | 50 (geschat) |
| `m-cu-verzilverbare-basiskorting` | Verzilverbare basiskorting 5.000 euro voor een alleenstaande (ChristenUnie) | nee | markt / vernieuwend | 64550 (63500 tot 65600) | 80 (geschat) |
| `m-cu-verzilverbare-kinderkorting` | Verzilverbare kinderkorting 4.500 euro per kind (ChristenUnie) | nee | markt / vernieuwend | 13900 (6950 tot 27800) | 40 (geschat) |
| `m-nsc-kindregeling` | Kindregeling 4.519 euro per kind (NSC) | nee | overheid / vernieuwend | 9540 (4770 tot 19080) | 40 (geschat) |
| `m-nsc-premie-zorg` | Lagere nominale zorgpremie waardoor de zorgtoeslag vervalt (NSC) | nee | markt / vernieuwend | -8400 (-16800 tot -4200) | 20 (geschat) |
| `m-esb-zorg-premie-algemeen` | Zorgtoeslag afschaffen en nominale premie uit algemene middelen (ESB) | nee | markt / vernieuwend | 0 (-8400 tot 8400) | 20 (geschat) |
| `m-esb-een-toelage` | Eén inkomensonafhankelijke toelage, inkomensafhankelijkheid in de IB (ESB) | nee | markt / vernieuwend | 200 (50 tot 800) | 200 (geschat) |
| `m-volt-huishoudtoelage` | Inkomensonafhankelijke huishoudtoelage in plaats van toeslagen (Volt) | nee | overheid / vernieuwend | 60100 (30050 tot 120200) | 200 (geschat) |
| `m-ja21-huishoudtoelage` | Huishoudtoelage per lid van het huishouden (JA21) | nee | markt / vernieuwend | 40600 (20300 tot 81200) | 200 (geschat) |
| `m-sgp-huur-bevriezen` | Bevriezen van huurtoeslaggrenzen tijdens de kabinetsperiode (SGP) | nee | markt / behoudend | -1000 (-1000 tot 0) | 2 (geschat) |

## 3. Verkenning en ideeënregister

Alle dertien oplossingen o-tsl-01 tot en met o-tsl-13 zijn opgenomen:
- o-tsl-01: `m-actuele-inkomensgegevens` en `m-automatisch-uitkeren`
- o-tsl-02: uitgewerkt als IBO C1 (`m-c1-zorg-onafhankelijk`, `m-c1-wkb-in-akw`, `m-c1-huur-corporaties`), B1, B2, C2 en de opties 14 en 16; C1 optie 20 is de verplichte corporatieroute
- o-tsl-03: `m-kindregeling-samenvoeging` plus partijvarianten D66, CDA, NSC
- o-tsl-04: `m-proportionele-terugvordering` (geen landelijke raming; IBO-citaat over uitvoering, ombudsmanrapport 2017 niet opnieuw als pdf geopend in deze run)
- o-tsl-05: `m-universal-credit`
- o-tsl-06: `m-b1-basisbehoeftentoeslag`
- o-tsl-07: `m-c2-zorg-via-wml` plus `m-c1-wkb-in-akw`
- o-tsl-08: `m-optie-14-kind`
- o-tsl-09: `m-optie-16-bbt`
- o-tsl-10: `m-jaarlijkse-belastingkorting`
- o-tsl-11: `m-kind-clawback-uk`
- o-tsl-12: `m-nabetaling-loonheffing` (herkomst ai)
- o-tsl-13: `m-universeel-clawback-drie` (herkomst ai)

Ideeënregister: IDEE-0003 opgenomen als `m-esb-zorg-premie-algemeen` en `m-esb-een-toelage`, status `in-inventaris`.

## 4. Expertpakketten

- `p-expert-c1`: IBO Toeslagen deel 2, beleidspakket C1, precies optie 13, 11 en 20 (corporatieroute met behoud voor private huur). Gezamenlijke inkomensraming hoort in het ijkpunt; optie 20 is in de bron niet doorgerekend.
- `p-expert-b1`: IBO pakket B1, één instrument.
- `p-expert-c2`: IBO pakket C2, zorgtoeslag via hoger sociaal minimum plus WKB in de kinderbijslag. WML zelf staat in minimuminkomen-armoede.
- `p-expert-2`: Commissie sociaal minimum, voorbeeldpakket 2, twee toeslaginstrumenten. Gezamenlijk ongeveer 6,0 mld hoort in het ijkpunt.

Overige pakketten zijn politiek of stelsel: `p-huidig-kabinet`, `p-d66-kind-zorg`, `p-vvd-versoberen`, `p-cu-huur` (huursubsidie t-2 plus CU_102 en CU_103), `p-stelsel-clawback`, `p-stelsel-volt`.

Herstelronde 26-11 (inventaristoets): `m-cu-verzilverbare-basiskorting` (CU_102_a/b) en `m-cu-verzilverbare-kinderkorting` (CU_103_a/b) als eigen kandidaten. Budgettair is de som van het uitgavendeel en het lastendeel; `m-jaarlijkse-belastingkorting` blijft het algemene jaarlijkse-credit-alternatief zonder deze bedragen.

## 5. Kwadranten

Gedekt: overheid/behoudend (lopende toeslagen, commissie-plus), overheid/vernieuwend (kindregelingen, B1, optie 14/16, Volt), markt/behoudend (VVD-grenzen, SGP-bevriezen, hogere eigen bijdrage), markt/vernieuwend (ESB, jaarlijkse credit, clawback, JA21, D66-uitfasering zorg), midden (C1-corporaties, CDA-samenvoeging, actuelere gegevens).

## 6. Twijfel en niet gevonden

- Nationale ombudsman 2017 (o-tsl-04, 232 gezinnen): pdf niet geopend in deze run; de maatregel steunt op IBO deel 1 over uitvoering.
- Splinter, Elwell en Xu, Advance Tax Credits: niet geopend; o-tsl-10/12 steunen op IRS en IBO.
- KiK-maatregelenbestand als open data: niet geopend; alleen het PDF-rapport. CU_102 en CU_103 staan in dat PDF (paragraaf 13.8).
- IBO C1 optie 20: de bron rekent geen kosten of inkomenseffecten; uitvoeringskosten blijven een schatting. Die onzekerheid hoort bij het dossier zichtbaar te blijven.
- Uitvoeringskosten van de Awir-varianten in euro's buiten artikel 13: geen regel, daarom geschat.
- Actueel niet-gebruik zorgtoeslag en huurtoeslag na de kadermeting: niet opnieuw gemeten.
- PVV/BBB/PvdD/DENK/FvD: geen concrete toeslagparameter in de geopende bronnen.

## 7. SIGNAAL uit voorcheck

`python3 scripts/voorcheck.py onderzoek/bestaanszekerheid/toeslagenstelsel`: 0 fouten, 0 signalen. Geen SIGNAAL om te beantwoorden.
