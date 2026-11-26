# Inventaris Bestaanszekerheid: minimuminkomen en armoede

Status in `inventaris.json`: concept. Methodiekversie 1.17. Peildatum: 26 november 2026. Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's BES-INV-001 tot en met BES-INV-031).

Afbakening: hoogte, toegang en voorwaarden van het wettelijk minimumloon en de bijstand, kindregelingen voor zover zij het sociaal minimum dragen, niet-gebruik, en stelselalternatieven (basisinkomen, NIB, werkgarantie, inwonerdividend). Schulden, AOW, toeslagenstelsel als geheel en arbeidsongeschiktheid horen bij andere subthema's, tenzij een expertpakket ze hier noemt.

Kosten volgens methodiek 4.4: overdrachten (uitkering, toeslag, loonverschuiving) tellen in `budgettair`, niet in `kosten`. Uitvoering wel.

## 1. Huidig beleid op de peildatum

Op de peildatum 26 november 2026 regeert het minderheidskabinet-Jetten (D66, VVD, CDA), minister van SZW is J.A. Vijlbrief. De Tweede Kamer telt 17 fracties, waaronder PRO (20 zetels, opvolger GroenLinks-PvdA), Groep-Markuszower (7, uit PVV) en Groep-Keijzer (1, uit BBB). Wettelijk kader: WML-indexatie (15,29 euro per uur per 1 januari 2027), algemene bijstand Participatiewet met kostendelersnorm (netto 2.027,79 euro paar en 1.419,46 euro alleenstaande per 1 juli 2026), volume 354 duizend huishoudens in 2027, uitgaven algemene bijstand 7,39 mld euro. Aangekondigd: proactieve dienstverlening bijstand (8 tot 30 mln), gedekt uit steilere WKB-afbouw; verzachting tweede knikpunt WKB (150 mln in 2027); samenvoegen kinderbijslag en WKB; hervorming Participatiewet (begeleiding, vertrouwen, taaleis); basisniveau gemeentelijke regelingen; Noodfonds Energie (105 mln in de begroting, 193 mln in het nieuwsbericht). Koopkracht 2027: arbeidskorting plus 173 euro; armoede gelijk op 2,6 procent. Uitgesteld: onder meer WW-duurverkorting. Besparing bijstand asiel uit kabinet-Schoof komt in 2027 niet (111 mln).

Scorebare huidige maatregelen: `m-wml-indexatie`, `m-bijstand-participatiewet`, `m-proactief-bijstand`, `m-wkb-afbouw-steiler`, `m-wkb-knikpunt-verzachting`, `m-kindregeling-samenvoeging`, `m-participatiewet-begeleiding`, `m-basisniveau-gemeente`, `m-noodfonds-energie`.

**Wat ik niet zeker weet.**
- Of de kindregeling al een wetsvoorstel is; het coalitieakkoord noemt de richting, geen tarieven.
- Welk van de twee Noodfondsbedragen (105 of 193 mln) de kas is.
- Actueel niet-gebruik van de bijstand na 2021 (35 procent is de geopende synthese).
- NSC heeft geen zetels; Groep-Markuszower en Groep-Keijzer hebben geen eigen programma.

## 2. Kandidaatmaatregelen

36 maatregelen.

| ID | Maatregel | Huidig | Kwadrant | Budgettair mln/jaar | Kosten mln/jaar |
|---|---|---|---|---|---|
| `m-wml-indexatie` | Wettelijke indexatie van het minimumuurloon | ja | markt / behoudend | 0 (0 tot 0) | 8 (geschat) |
| `m-bijstand-participatiewet` | Algemene bijstand Participatiewet met kostendelersnorm | ja | overheid / behoudend | 7390 (3695 tot 14780) | 80 (geschat) |
| `m-proactief-bijstand` | Uitbreiding proactieve dienstverlening algemene bijstand | ja | overheid / vernieuwend | 30 (15 tot 60) | 30 (bron) |
| `m-wkb-afbouw-steiler` | Steilere afbouw kindgebonden budget vanaf 57.950 euro | ja | markt / behoudend | -30 (-60 tot -15) | 0 (bron) |
| `m-wkb-knikpunt-verzachting` | Verzachting tweede knikpunt kindgebonden budget 2027 | ja | overheid / behoudend | 150 (0 tot 150) | 0 (bron) |
| `m-kindregeling-samenvoeging` | Kinderbijslag en kindgebonden budget samenvoegen tot één kindregeling | ja | overheid / vernieuwend | 0 (0 tot 7200) | 40 (geschat) |
| `m-participatiewet-begeleiding` | Participatiewet: intensieve begeleiding en vertrouwen plus handhaving plichten | ja | midden / midden | 120 (30 tot 480) | 120 (geschat) |
| `m-basisniveau-gemeente` | Basisniveau aanvullende gemeentelijke armoederegelingen | ja | overheid / vernieuwend | 50 (12.5 tot 200) | 50 (geschat) |
| `m-noodfonds-energie` | Noodfonds Energie winter 2026-2027 | ja | overheid / behoudend | 105 (52.5 tot 193) | 0 (bron) |
| `m-wml-18-gekoppeld` | Minimumloon naar 18 euro per uur, uitkeringen gekoppeld | nee | overheid / vernieuwend | 5300 (2650 tot 10600) | 0 (bron) |
| `m-wml-5-gekoppeld` | Minimumloon plus 5 procent, bijstand en AOW gekoppeld | nee | overheid / midden | 3500 (400 tot 7000) | 0 (bron) |
| `m-wml-volt-ontkoppeld` | Minimumloon geleidelijk naar 19 euro, uitkeringen niet gekoppeld | nee | markt / vernieuwend | 0 (0 tot 200) | 0 (bron) |
| `m-kostendelersnorm-afschaffen` | Kostendelersnorm in de Participatiewet afschaffen | nee | overheid / vernieuwend | 400 (200 tot 800) | 0 (bron) |
| `m-bijstand-70pct-pp` | Bijstand 70 procent WML per volwassene in het huishouden | nee | overheid / vernieuwend | 1800 (900 tot 3700) | 0 (bron) |
| `m-bijstand-naar-aow` | Bijstandsnorm gelijk trekken met de AOW | nee | overheid / behoudend | 1400 (700 tot 2900) | 0 (bron) |
| `m-bijstand-index-inflatie` | Bijstand twee jaar niet indexeren, daarna inflatie in plaats van WML | nee | markt / behoudend | -600 (-2200 tot -300) | 0 (bron) |
| `m-koppeling-handhaven` | Koppeling van AOW en uitkeringen aan het wettelijk minimumloon handhaven | nee | overheid / behoudend | 0 (0 tot 0) | 0 (bron) |
| `m-bijstand-geen-nederlands` | Geen bijstand zonder Nederlandse taal | nee | overheid / behoudend | -200 (-800 tot -50) | 15 (geschat) |
| `m-uitkeringen-na-tien-jaar` | Toeslagen en uitkeringen voor immigranten pas na tien jaar arbeid | nee | markt / behoudend | -400 (-1600 tot -100) | 10 (geschat) |
| `m-wkb-ouder-kinderen` | Kindgebonden budget verhogen, vooral voor oudere kinderen | nee | overheid / behoudend | 300 (150 tot 600) | 0 (bron) |
| `m-kind-4500` | Vast kindbedrag 4.500 euro per jaar in plaats van AKW en WKB | nee | overheid / vernieuwend | 0 (-2000 tot 2000) | 0 (bron) |
| `m-ahk-verzilverbaar` | Algemene heffingskorting verzilverbaar maken | nee | overheid / vernieuwend | 4800 (2100 tot 9600) | 0 (bron) |
| `m-basiskorting-gl` | Inkomensonafhankelijke verzilverbare basiskorting per huishouden en kind | nee | overheid / vernieuwend | 4000 (2000 tot 8000) | 0 (bron) |
| `m-niet-gebruik-bijstand` | Terugdringen niet-gebruik bijstand via eenvoudiger aanvraag | nee | overheid / behoudend | 400 (100 tot 1600) | 25 (geschat) |
| `m-ambtshalve-bijstand` | Ambtshalve toekenning van de bijstandsnorm op inkomensregistratie | nee | overheid / vernieuwend | 1500 (375 tot 6000) | 90 (geschat) |
| `m-minder-sancties` | Minder strenge bijstandsvoorwaarden en sancties, vertrouwensjaar | nee | overheid / vernieuwend | 200 (50 tot 800) | -10 (geschat) |
| `m-basisbaan` | Publieke basisbaan tegen volwaardig loon in plaats van een deel van de bijstand | nee | overheid / vernieuwend | 2000 (500 tot 8000) | 2500 (geschat) |
| `m-basisinkomen` | Universeel basisinkomen op bijstandsniveau, bijstand afgeschaft | nee | overheid / vernieuwend | 0 (-2000 tot 2000) | 400 (geschat) |
| `m-nib` | Negatieve inkomstenbelasting via verzilverbare box-1-kortingen | nee | markt / vernieuwend | 4800 (2400 tot 9600) | 0 (bron) |
| `m-een-inkomensregeling` | Lange-termijn: één inkomensregeling in de sociale zekerheid met toeslagen | nee | overheid / vernieuwend | 0 (-5000 tot 5000) | 500 (geschat) |
| `m-inwonerdividend` | Onvoorwaardelijk inwonerdividend uit een publiek fonds | nee | markt / vernieuwend | 2000 (500 tot 8000) | 50 (geschat) |
| `m-huishoudtoelage-volt` | Inkomensonafhankelijke huishoudtoelage in plaats van toeslagen | nee | overheid / vernieuwend | 0 (-5000 tot 5000) | 300 (geschat) |
| `m-partnertoets-afschaffen` | Partnertoets in de bijstand schrappen | nee | overheid / vernieuwend | 800 (200 tot 3200) | 0 (bron) |
| `m-bijstand-niet-willen-werken` | Geen bijstand voor wie kan maar niet wil werken | nee | overheid / behoudend | -150 (-600 tot -37.5) | 20 (geschat) |
| `m-huurtoeslag-plus-wkb` | Huurtoeslag plus 149 euro per maand en hoger kindgebonden budget | nee | overheid / behoudend | 6000 (3000 tot 12000) | 0 (bron) |
| `m-commissie-pakket-wml-bijstand-kind` | Verhoging WML 7 procent, bijstand en kinderregelingen | nee | overheid / midden | 6000 (3000 tot 12000) | 0 (bron) |

## 3. Verkenning en ideeënregister

Alle twaalf oplossingen o-mia-01 tot en met o-mia-12 zijn opgenomen, als eigen maatregel of samengevoegd:
- o-mia-01: `m-bijstand-naar-aow` en `m-wml-18-gekoppeld` / `m-commissie-pakket-wml-bijstand-kind`
- o-mia-02: `m-wkb-ouder-kinderen`
- o-mia-03: `m-niet-gebruik-bijstand`
- o-mia-04: `m-een-inkomensregeling`
- o-mia-05: `m-basisinkomen`
- o-mia-06: `m-ahk-verzilverbaar` en `m-nib`
- o-mia-07: `m-kostendelersnorm-afschaffen` en `m-bijstand-70pct-pp`
- o-mia-08: `m-minder-sancties`
- o-mia-09: `m-basisbaan`
- o-mia-10: `m-inwonerdividend`
- o-mia-11: samengevoegd met U1b in `m-bijstand-70pct-pp` (herstelpunt verkenningstoets)
- o-mia-12: `m-ambtshalve-bijstand`

Ideeënregister: geen record met subthema `minimuminkomen-armoede`. IDEE-0003 (thema bestaanszekerheid, subthema toeslagenstelsel) blijft `nieuw` voor de inventaris toeslagen.

## 4. Expertpakketten

- `p-expert-1`: Commissie sociaal minimum, voorbeeldpakket 1.
- `p-expert-2`: Commissie sociaal minimum, voorbeeldpakket 2.
Kansrijk armoedebeleid en het IBO bieden losse opties, geen door de bron gekozen samenhangend pakket (les 32).

## 5. Kwadranten

Gedekt: overheid/behoudend (bijstand, SGP/commissie), overheid/vernieuwend (kostendelers, ambtshalve, 18 euro), markt/behoudend (VVD-indexatie, FvD-wachttijd), markt/vernieuwend (Volt-WML ontkoppeld, NIB, inwonerdividend), midden (Participatiewet-begeleiding).

## 6. Twijfel en niet gevonden

- Nederlandse raming van een werkgarantie of Alaska-achtig dividend: niet gevonden (gratis bronnen).
- Keuzes in Kaart-maatregelenbestand als open data: niet geopend; alleen het PDF-rapport.
- SearXNG gaf in deze run geen resultaten (engines onbeschikbaar); gezocht via Exa en directe URL's.
- Uitvoeringskosten van de bijstand in euro's: geen regel in de geopende begroting, daarom geschat.
