# Inventaris Bestaanszekerheid: minimuminkomen en armoede

Status in `inventaris.json`: concept. Methodiekversie 1.17. Peildatum: 26 november 2026. Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's BES-INV-001 tot en met BES-INV-032).

Afbakening: hoogte, toegang en voorwaarden van het wettelijk minimumloon en de bijstand, kindregelingen voor zover zij het sociaal minimum dragen (inclusief de bestaande AKW en WKB), niet-gebruik, werken naast de bijstand, en stelselalternatieven (basisinkomen, NIB, werkgarantie, inwonerdividend). Schulden, AOW, toeslagenstelsel als geheel en arbeidsongeschiktheid horen bij andere subthema's, tenzij een expertpakket ze hier noemt als inkomensinstrument.

Kosten volgens methodiek 4.4: overdrachten (uitkering, toeslag, loonverschuiving, lastenverlichting) tellen in `budgettair`, niet in `kosten`. Uitvoering wel, ook als de bron alleen de overdracht raamt. Een post die vóór 2030 afloopt heeft op de horizon 0 (H11.53).

## 1. Huidig beleid op de peildatum

Op de peildatum 26 november 2026 regeert het minderheidskabinet-Jetten (D66, VVD, CDA), minister van SZW is J.A. Vijlbrief. De Tweede Kamer telt 17 fracties, waaronder PRO (20 zetels, opvolger GroenLinks-PvdA), Groep-Markuszower (7, uit PVV) en Groep-Keijzer (1, uit BBB). Wettelijk kader: WML-indexatie (15,29 euro per uur per 1 januari 2027), algemene bijstand Participatiewet met kostendelersnorm (netto 2.027,79 euro paar en 1.419,46 euro alleenstaande per 1 juli 2026), volume 354 duizend huishoudens in 2027, uitgaven algemene bijstand 7,39 mld euro. Bestaande kindregelingen artikel 10: AKW 5.128 mln in 2027 en 5.049 mln in 2030; WKB 4.985 mln in 2027 en 4.575 mln in 2030. Aangekondigd: proactieve dienstverlening bijstand (8 tot 30 mln), gedekt uit steilere WKB-afbouw; verzachting tweede knikpunt WKB (150 mln alleen in 2027, horizon 0); samenvoegen kinderbijslag en WKB; hervorming Participatiewet; basisniveau gemeentelijke regelingen; Noodfonds Energie (105 mln in de begroting 2027, 193 mln in het nieuwsbericht, horizon 0). Koopkracht 2027: arbeidskorting plus 173 euro; armoede gelijk op 2,6 procent.

Scorebare huidige maatregelen: `m-wml-indexatie`, `m-bijstand-participatiewet`, `m-akw`, `m-wkb`, `m-proactief-bijstand`, `m-wkb-afbouw-steiler`, `m-wkb-knikpunt-verzachting`, `m-kindregeling-samenvoeging`, `m-participatiewet-begeleiding`, `m-basisniveau-gemeente`, `m-noodfonds-energie`.

**VerplichtDoor.** Bij alle maatregelen `null`. Een nationale wet (Participatiewet, WML, AKW, WKB) legt de gekozen vorm en hoogte niet onveranderlijk vast via hoger recht. EU-recht en grondrechten eisen een vangnet, niet dit tarief of deze toets. Een volledige juridische beoordeling volgt bij het dossier.

**Wat ik niet zeker weet.**
- Of de kindregeling al een wetsvoorstel is; het coalitieakkoord noemt de richting, geen tarieven.
- Welk van de twee Noodfondsbedragen (105 of 193 mln) de kas in 2027 is; op 2030/2035 is beide 0.
- Actueel niet-gebruik van de bijstand na de meting per 1 januari 2018 (Inspectie SZW, rapport 30 april 2021: 35 procent, smalle definitie).
- NSC heeft geen zetels; Groep-Markuszower en Groep-Keijzer hebben geen eigen programma.
- De splitsing van de commissiepakketten 6,2 en 6,0 mld over instrumenten: WML 1,5 en bijstand 1,7 komen uit kader 4.1; de kind- en huurdelen zijn geschat.

## 2. Kandidaatmaatregelen

45 maatregelen.

| ID | Maatregel | Huidig | Kwadrant | Budgettair mln/jaar | Kosten mln/jaar |
|---|---|---|---|---|---|
| `m-wml-indexatie` | Wettelijke indexatie van het minimumuurloon | ja | markt / behoudend | 0 (0 tot 0) | 8 (geschat) |
| `m-bijstand-participatiewet` | Algemene bijstand Participatiewet met kostendelersnorm | ja | overheid / behoudend | 7390 (3695 tot 14780) | 80 (geschat) |
| `m-akw` | Algemene Kinderbijslagwet (kinderbijslag) | ja | overheid / behoudend | 5089 (5049 tot 5128) | 40 (geschat) |
| `m-wkb` | Wet op het kindgebonden budget | ja | overheid / behoudend | 4598 (4541 tot 4985) | 40 (geschat) |
| `m-proactief-bijstand` | Uitbreiding proactieve dienstverlening algemene bijstand | ja | overheid / vernieuwend | 30 (15 tot 60) | 30 (bron) |
| `m-wkb-afbouw-steiler` | Steilere afbouw kindgebonden budget vanaf 57.950 euro | ja | markt / behoudend | -25 (-60 tot -15) | 5 (geschat) |
| `m-wkb-knikpunt-verzachting` | Verzachting tweede knikpunt kindgebonden budget 2027 | ja | overheid / behoudend | 0 (0 tot 0) | 0 (geschat) |
| `m-kindregeling-samenvoeging` | Kinderbijslag en kindgebonden budget samenvoegen tot één kindregeling | ja | overheid / vernieuwend | 40 (10 tot 160) | 40 (geschat) |
| `m-participatiewet-begeleiding` | Participatiewet: intensieve begeleiding en vertrouwen plus handhaving plichten | ja | midden / midden | 120 (30 tot 480) | 120 (geschat) |
| `m-basisniveau-gemeente` | Basisniveau aanvullende gemeentelijke armoederegelingen | ja | overheid / vernieuwend | 50 (12.5 tot 200) | 50 (geschat) |
| `m-noodfonds-energie` | Noodfonds Energie winter 2026-2027 | ja | overheid / behoudend | 0 (0 tot 0) | 0 (geschat) |
| `m-wml-18-gekoppeld` | Minimumloon naar 18 euro per uur, uitkeringen gekoppeld | nee | overheid / vernieuwend | 5325 (2650 tot 10600) | 25 (geschat) |
| `m-wml-5-gekoppeld` | Minimumloon plus 5 procent, bijstand en AOW gekoppeld | nee | overheid / midden | 3515 (400 tot 7000) | 15 (geschat) |
| `m-wml-volt-ontkoppeld` | Minimumloon geleidelijk naar 19 euro, uitkeringen niet gekoppeld | nee | markt / vernieuwend | 10 (0 tot 200) | 10 (geschat) |
| `m-kostendelersnorm-afschaffen` | Kostendelersnorm in de Participatiewet afschaffen | nee | overheid / vernieuwend | 415 (200 tot 800) | 15 (geschat) |
| `m-bijstand-70pct-pp` | Bijstand 70 procent WML per volwassene in het huishouden | nee | overheid / vernieuwend | 1820 (900 tot 3700) | 20 (geschat) |
| `m-bijstand-naar-aow` | Bijstandsnorm gelijk trekken met de AOW | nee | overheid / behoudend | 1415 (700 tot 2900) | 15 (geschat) |
| `m-bijstand-index-inflatie` | Bijstand twee jaar niet indexeren, daarna inflatie in plaats van WML | nee | markt / behoudend | -592 (-1200 tot -292) | 8 (geschat) |
| `m-koppeling-handhaven` | Koppeling van AOW en uitkeringen aan het wettelijk minimumloon handhaven | nee | overheid / behoudend | 0 (0 tot 0) | 2 (geschat) |
| `m-bijstand-geen-nederlands` | Geen bijstand zonder Nederlandse taal | nee | overheid / behoudend | -200 (-800 tot -50) | 15 (geschat) |
| `m-uitkeringen-na-tien-jaar` | Toeslagen en uitkeringen voor immigranten pas na tien jaar arbeid | nee | markt / behoudend | -400 (-1600 tot -100) | 10 (geschat) |
| `m-wkb-ouder-kinderen` | Kindgebonden budget verhogen voor derde kind en alleenstaande ouders (K3) | nee | overheid / behoudend | 310 (150 tot 600) | 10 (geschat) |
| `m-kind-4500` | Vast kindbedrag 4.500 euro per jaar in plaats van AKW en WKB | nee | overheid / vernieuwend | 40 (-2000 tot 2000) | 40 (geschat) |
| `m-ahk-verzilverbaar` | Algemene heffingskorting verzilverbaar maken | nee | overheid / vernieuwend | 4880 (2100 tot 9600) | 80 (geschat) |
| `m-basiskorting-gl` | Inkomensonafhankelijke verzilverbare basiskorting per huishouden en kind | nee | overheid / vernieuwend | 3080 (2000 tot 8000) | 80 (geschat) |
| `m-basiskorting-gl-lasten` | Verzilverbare basiskorting, verrekenbaar belastingdeel | nee | overheid / vernieuwend | 32600 (31400 tot 67600) | 0 (geschat) |
| `m-niet-gebruik-bijstand` | Terugdringen niet-gebruik bijstand via eenvoudiger aanvraag | nee | overheid / behoudend | 400 (100 tot 1600) | 25 (geschat) |
| `m-ambtshalve-bijstand` | Ambtshalve toekenning van de bijstandsnorm op inkomensregistratie | nee | overheid / vernieuwend | 1500 (375 tot 6000) | 90 (geschat) |
| `m-minder-sancties` | Minder strenge bijstandsvoorwaarden en sancties, vertrouwensjaar | nee | overheid / vernieuwend | 200 (50 tot 800) | -10 (geschat) |
| `m-verrekenservice` | Gemeentelijke verrekenservice bij werken naast de bijstand | nee | overheid / vernieuwend | 50 (12.5 tot 200) | 50 (geschat) |
| `m-verrekening-vast-variabel` | Verrekening van bijverdiensten met een vast en een variabel bedrag | nee | overheid / vernieuwend | 15 (-20 tot 50) | 15 (geschat) |
| `m-basisbaan` | Publieke basisbaan tegen volwaardig loon in plaats van een deel van de bijstand | nee | overheid / vernieuwend | 2000 (500 tot 8000) | 2500 (geschat) |
| `m-basisinkomen` | Universeel basisinkomen op bijstandsniveau, bijstand afgeschaft | nee | overheid / vernieuwend | 0 (-2000 tot 2000) | 400 (geschat) |
| `m-nib` | Negatieve inkomstenbelasting via verzilverbare box-1-kortingen | nee | markt / vernieuwend | 120 (-2000 tot 2000) | 120 (geschat) |
| `m-een-inkomensregeling` | Lange-termijn: één inkomensregeling in de sociale zekerheid met toeslagen | nee | overheid / vernieuwend | 0 (-5000 tot 5000) | 500 (geschat) |
| `m-inwonerdividend` | Onvoorwaardelijk inwonerdividend uit een publiek fonds | nee | markt / vernieuwend | 2000 (500 tot 8000) | 50 (geschat) |
| `m-huishoudtoelage-volt` | Inkomensonafhankelijke huishoudtoelage in plaats van toeslagen | nee | overheid / vernieuwend | 0 (-5000 tot 5000) | 300 (geschat) |
| `m-partnertoets-afschaffen` | Partnertoets in de bijstand schrappen | nee | overheid / vernieuwend | 820 (200 tot 3200) | 20 (geschat) |
| `m-bijstand-niet-willen-werken` | Geen bijstand voor wie kan maar niet wil werken | nee | overheid / behoudend | -150 (-600 tot -37.5) | 20 (geschat) |
| `m-commissie-wml-7pct` | Wettelijk minimumloon plus 7 procent, gedeeltelijk ontkoppeld | nee | overheid / midden | 1515 (750 tot 3000) | 15 (geschat) |
| `m-commissie-bijstand-plus` | Bijstand plus 94 euro per maand voor alleenstaanden en plus 135 euro voor paren | nee | overheid / behoudend | 1710 (850 tot 3400) | 10 (geschat) |
| `m-commissie-akw-plus` | Kinderbijslag plus 90 tot 128 euro per kind per kwartaal | nee | overheid / behoudend | 1510 (375 tot 3000) | 10 (geschat) |
| `m-commissie-wkb-plus` | Kindgebonden budget plus 51 tot 62 euro per kind per maand | nee | overheid / behoudend | 1510 (375 tot 3000) | 10 (geschat) |
| `m-commissie-huurtoeslag-plus` | Huurtoeslag plus 149 euro per maand | nee | overheid / behoudend | 2915 (1500 tot 6000) | 15 (geschat) |
| `m-commissie-wkb-103-114` | Kindgebonden budget plus 103 tot 114 euro per kind per maand | nee | overheid / behoudend | 3110 (775 tot 6000) | 10 (geschat) |

## 3. Verkenning en ideeënregister

Alle twaalf oplossingen o-mia-01 tot en met o-mia-12 zijn opgenomen, als eigen maatregel of samengevoegd:
- o-mia-01: `m-bijstand-naar-aow` en `m-wml-18-gekoppeld` / commissie-WML en commissie-bijstand
- o-mia-02: `m-wkb-ouder-kinderen` (K3: derde kind en alleenstaande ouders, geen leeftijdsvariant)
- o-mia-03: `m-niet-gebruik-bijstand`
- o-mia-04: `m-een-inkomensregeling`
- o-mia-05: `m-basisinkomen`
- o-mia-06: `m-ahk-verzilverbaar` en `m-nib` (NIB is de bronvariant 5.2.2, niet A1a)
- o-mia-07: `m-kostendelersnorm-afschaffen` en `m-bijstand-70pct-pp`
- o-mia-08: `m-minder-sancties`
- o-mia-09: `m-basisbaan`
- o-mia-10: `m-inwonerdividend`
- o-mia-11: samengevoegd met U1b in `m-bijstand-70pct-pp`
- o-mia-12: `m-ambtshalve-bijstand`

Nieuw uit IBO (toetspunt 5), niet gedekt door o-mia: `m-verrekenservice` en `m-verrekening-vast-variabel`.

Ideeënregister: geen record met subthema `minimuminkomen-armoede`. IDEE-0003 (toeslagenstelsel) blijft `nieuw` voor die inventaris.

## 4. Expertpakketten

- `p-expert-1`: Commissie sociaal minimum, voorbeeldpakket 1, vier instrumenten: WML plus 7 procent, bijstand plus 94/135 euro, hogere AKW, hogere WKB. Gezamenlijk ongeveer 6,2 mld hoort in het ijkpunt.
- `p-expert-2`: voorbeeldpakket 2, twee instrumenten: huurtoeslag plus 149 euro en WKB plus 103 tot 114 euro. Gezamenlijk ongeveer 6,0 mld hoort in het ijkpunt. Geen `doelBuitenSubthema`: de bron verhoogt besteedbaar inkomen.

Kansrijk armoedebeleid en het IBO bieden losse opties, geen door de bron gekozen samenhangend pakket (les 32), behalve de IBO-instrumenten hierboven als aparte maatregelen.

## 5. Kwadranten

Gedekt: overheid/behoudend (bijstand, AKW/WKB, commissie-bijstand), overheid/vernieuwend (kostendelers, ambtshalve, 18 euro, verrekenservice), markt/behoudend (VVD-indexatie, FvD-wachttijd), markt/vernieuwend (Volt-WML ontkoppeld, NIB, inwonerdividend), midden (Participatiewet-begeleiding, commissie-WML).

## 6. Herstelronde (26 november 2026)

1. Basiskorting: uitkeringsdeel (`m-basiskorting-gl`, gemiddelde 3,0 mld plus uitvoering) en belastingdeel (`m-basiskorting-gl-lasten`, gemiddelde 32,6 mld), onderling `dekking.vereist`.
2. Bestaande AKW en WKB als huidige maatregelen; samenvoeging, kind-4500 en huishoudtoelage `vervangt` die basis.
3. Commissiepakketten gesplitst in instrumenten; pakket 2 kiesbaar.
4. NIB is de budgetneutrale variant 5.2.2 (6,2 mld onbenutte korting, hogere schijftarieven), niet A1a, zonder bijstandsafschaffing.
5. IBO-verrekenservice en vast/variabel verrekenen opgenomen.
6. Conflict WKB-afbouw versus K3 geschrapt; `p-kindgericht` bevat de vereiste afbouw.
7. Basisinkomen `vervangt` alleen de huidige bijstand; minder sancties `kostenAfhankelijkVan` de bijstandsuitvoering.
8. Uitvoering geschat waar de bron alleen de overdracht raamt; uitvoering ook in `budgettair`.
9. WKB-knikpunt en Noodfonds: horizon 0.

Dekking: waar de tekst geen eigen dekking noemt is `eigen` false, met de standaarddekkingen uit 4.4. `verplichtDoor` overal null, toelichting in paragraaf 1.

## 7. Twijfel en niet gevonden

- Nederlandse raming van een werkgarantie of Alaska-achtig dividend: niet gevonden (gratis bronnen).
- Keuzes in Kaart-maatregelenbestand als open data: niet geopend; alleen het PDF-rapport.
- Uitvoeringskosten van AKW, WKB, bijstand en nieuwe fiscale kortingen in euro's: geen regel in de geopende begroting, daarom geschat.
- Exacte euro-splitsing van commissiepakket 1 over AKW en WKB, en van pakket 2 over huurtoeslag en WKB: de bron telt CPB-bedragen op tot 6,2 en 6,0 mld zonder aparte regels; WML 1,5 en bijstand 1,7 zijn wel bron.
