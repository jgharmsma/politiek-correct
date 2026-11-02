# Dossiertoets koopmarkt-starters, ronde 2 (hertoets)

Datum: 2026-11-02. Toetser: pc-toetser. Toetskader: methodiek v1.10 (4.4, H5.3, H7 stap 5, H11.47-53, vooral H11.52d en e), pc-toetser Reikwijdte v1.7 (hertoets: alleen de blokkerende punten van ronde 1 en de wijzigingen daarvoor).

## Oordeel: **afgekeurd**

Punt 1 van ronde 1 (dubbeltelling) is opgelost. Punt 2 (bewijslabel op onbewezen nullen) is niet opgelost: het label "gemiddeld (33,7%)" rust nog steeds op nullen zonder bron.

Getoetst: `dossier.json` (versie 2, 43 maatregelen, vier runs, zelfde `instructieHash`), `bronnen-scoring-*.json`, `sjabloon-sleutel.json`, `resultaat.json` (seed 20261030, 1.000 trekkingen), `lib/rekenmodel/subthema.ts` (rekenSet) en de test. Bronscript (meegegeven): alle 1.793 verwijzingen ok. `npm test`: 27 van 27 geslaagd.

Herberekening: `berekenSubthema` met seed en iteraties uit `resultaat.json` reproduceert voorstel, beleidsscore (67,3), bewijs en robuust exact. Daarnaast heb ik vaste pakketten doorgerekend met `vastPakket` (zelfde seed).

## Blokkerende punten

1. **Het bewijslabel "gemiddeld" rust nog op nullen zonder bron (was punt 2 in ronde 1).** Bestanden/velden: `resultaat.json.bewijs` (0,3367 = 100 van 297 effecten), `dossier.json.scoringen[0..2]`. Bij de negen geschrapte maatregelen in de drie normale runs staan 100 effecten als gekwantificeerd (soort afgeleid, `aanname: false`). Daarvan zijn 97 exacte nullen (waarde, laag en hoog 0 in 2030 en 2035): 91 met formule `0`, zonder variabelen en zonder bron (bijvoorbeeld "De maatregel wijzigt de leennormtabel niet", `bronnen: []`) en 6 kostenrijen met 0 miljoen. Slechts 3 effecten zijn niet nul, en dat zijn de kostenrijen uit het sjabloon (`maatschappelijke-kosten`). Geen enkel effect op de twee meetellende subdoelen (`overbelasting-jong-laag`, `prijs-inkomen`) is gekwantificeerd zonder aanname. Het herstel van de runs heeft dus de aanname-markering toegevoegd waar een bron werd aangehaald, maar de nullen zonder bron staan er nog (ronde 1: 125 nullen en 22 kostenrijen van 147 uit 429; nu 97 van 100 uit 297). Zonder deze nullen is het aandeel circa 1% en het label "zwak" (voorlopige score). **Blokkeert volgens H11.47a: een nul zonder bron telt als gekwantificeerd bewijs (5.3: wat niet uit een bron volgt is een aanname), waardoor de site een sterker label toont dan de data dragen.** Herstel: markeer deze nullen met `aanname: true` (of zet ze op `indicatief`), of laat het rekenmodel een effect zonder variabelen en zonder bron niet als gekwantificeerd tellen, en draai dossier.py en reken opnieuw. Het voorstel zelf verandert daardoor niet; het label wordt "zwak" en de score heet voorlopig.

## Punt 1 van ronde 1: opgelost

- **Geen effect meer dubbel.** Het voorstel schrapt negen huidige regelingen en voegt niets toe. De vijf kandidaten met `zelfdeAlsSchrappen` (`m-financieringskosten-af-ja21`, `m-ewf-af-volt`, `m-ewf-af-fvd`, `m-zelfbewoning-weg-vvd`, `m-hillen-af`) staan in `dossier.json.samengevoegd` en niet meer in `maatregelen` (48 naar 43). Beleidsscore 67 is gelijk aan de som-vrije variant van ronde 1 (alleen schrappen: 67,9).
- **Keuzes per maatregel kloppen met de inventaris.** `zelfdeAlsSchrappen`: financieringskosten (volledig en per direct afschaffen), eigenwoningforfait (Volt, FvD: volledig afschaffen), lokale zelfbewoningsplicht (schrappen), resterende Hillen-aftrek (volledig afschaffen in de kabinetsperiode, structureel nul). `vervangt` (17 maatregelen): de HRA-afbouw- en begrenzingsvarianten, de forfaitvarianten, `m-hillen-herstel`, `m-leennorm-sgp` en de drie OVB-varianten. Een vierjaarsafbouw (`m-hra-4-volt`) is terecht `vervangt` en niet gelijk aan schrappen.
- **Het rekenmodel werkt zoals bedoeld.** `rekenSet` voegt de vervangen maatregel toe, zodat een variant alleen het verschil telt; twee varianten van dezelfde maatregel sluiten elkaar uit; in het voorstel valt de vervangen maatregel weg. De test (`een variant die een huidige maatregel vervangt...`) slaagt. Controle met vaste pakketten (basis = voorstel, verwacht verbeterde score, hoger is beter): schrappen 32,7; `m-hra-4-volt` 27,4; `m-hra-12-gl` 22,3; `m-hra-30-cda` 18,4; HRA behouden 15,2. Dat is monotoon in de snelheid van afbouw, zoals verwacht, en er is geen optelling meer van schrappen plus variant.
- **Waarom schrappen wint van een afbouwvariant, en dat klopt met de runs.** Op het meetellende subdoel `prijs-inkomen` is het gescoorde effect van `m-hra-4-volt` bijna het spiegelbeeld van het schrappen van `m-hra-huidig` (run 2: -12,87 tegenover +12,87; run 3: -9,50 en -5,85 tegenover +9,50 en +5,85; run 1: -5,28 en -6,96 tegenover +6,62 en +7,04). De afbouwvarianten met een langer pad (12, 15, 30 jaar, 600.000, NHG) hebben in alle runs een kleiner effect in 2030 en 2035. Ook als ik alle neveneffecten en checks op nul zet blijft de volgorde gelijk (schrappen 14,2; vier jaar 12,1; twaalf jaar 8,7; dertig jaar 6,1; behouden 5,0), dus de keuze rust niet op de neveneffecten. Schrappen wint van de vierjaarsafbouw op de gemeten effecten en op de uitvoeringskosten.
- **OVB-varianten.** `m-ovb-af-ja21` en `m-ovb-2-fvd` zijn in de zoekruimte uitgesloten vanwege het conflict met `m-ovb-naar-7`; zelfs als `m-ovb-naar-7` wordt geschrapt scoren zij slechter dan het voorstel (verwachte verbetering 19,3 en 26,4 tegenover 32,7). `m-ovb-vrijstelling-weg-volt`: 26,4. Het voorstel verandert hier dus niet door.

## Maakt het herstel een nieuwe fout?

Geen blokkerende. Geen integriteitsfout gevonden in de wijzigingen. Wel herstelpunten.

## Herstelpunten (H11.48), naar invloed

1. **`m-ovb-af-ja21` kan maar een huidige maatregel vervangen.** `inventaris.json` zegt dat deze variant ook `m-startersvrijstelling`, `m-ovb-naar-7` en `m-ovb-terugkoop` laat vervallen, maar `vervangt` noemt alleen `m-ovb-2`. Een pakket met deze variant en een geschrapte startersvrijstelling telt die laatste dus apart. Dit verandert nu het voorstel niet (19,3 tegenover 32,7), maar leg het vast, bijvoorbeeld als conflict met de drie andere OVB-posten, zodat het bij een andere basislijn niet alsnog doorwerkt. Hetzelfde geldt voor `m-ovb-vrijstelling-weg-volt` en `m-startersvrijstelling`.
2. **Robuustheid.** `robuust: false`: de variant zonder `prijs-inkomen` heeft overlap 0,31 met het voorstel (houdt onder meer `m-financieringskosten-aftrek`, `m-erfpacht-aftrek` en `m-startersvrijstelling`, schrapt wel `m-hra-huidig` en `m-ovb-2`, en kiest `m-ewf-ja21`). De site moet zeggen dat alleen de richting (schrappen van HRA-gerelateerde posten) gedeeld is en de samenstelling niet. De overlap van de variant zonder `overbelasting-jong-laag` is 1 en bij schaal P25-P75 0,82.
3. **Herstelpunten 1, 3, 4, 5, 7 en 8 van ronde 1** (neveneffecten die een groot deel dragen, prijsaanname en inkomenscorrectie, standaarddekking van huidige posten, twaalf maatregelen met onbekende kosten, ontbrekende instructieHash, ruis van kleine posten als `m-ovb-terugkoop` en `m-restschuld-renteaftrek`) zijn buiten de reikwijdte van de hertoets niet opnieuw beoordeeld. `instructieHash` is nu in alle vier de runs aanwezig en gelijk, wat consistent is. De kleine posten worden nog steeds geschrapt op effecten van enkele honderdsten indexpunt, terwijl hun effecten in de runs vrijwel allemaal nullen zijn.

## Verbeterpunten (niet blokkerend)

- Vermeld op de site dat de score op aannames rust (alle prijseffecten zijn `aanname: true`, uit CPB K3 en PBL 2016 afgeleid).
- Toon naast de beleidsscore de indexwaarden van prijs-inkomen (basislijn boven P90).

## Zelf gecontroleerde claims

| # | Claim | Resultaat |
|---|---|---|
| 1 | Reproductie: voorstel, beleidsscore 67,3 (58,0-76,0), bewijs 0,3367, robuust false | Exact gelijk aan `resultaat.json` |
| 2 | Voorstel schrapt negen posten (`m-hra-huidig`, `m-ovb-2`, `m-startersvrijstelling`, `m-financieringskosten-aftrek`, `m-hillen-rest`, `m-opkoop-leefbaarheid`, `m-ovb-terugkoop`, `m-erfpacht-aftrek`, `m-restschuld-renteaftrek`) en voegt niets toe | Bevestigd |
| 3 | Vijf `zelfdeAlsSchrappen`-keuzes tegen de omschrijving in de inventaris | Kloppen; ze zijn uit `maatregelen` gehaald |
| 4 | Zeventien `vervangt`-keuzes tegen de omschrijving in de inventaris | Kloppen, met herstelpunt 1 |
| 5 | Vaste pakketten voor alle HRA-varianten, OVB-varianten, Hillen, behouden-per-post | Schrappen is het beste; zie hierboven |
| 6 | Effecten `prijs-inkomen` en `overbelasting-jong-laag` voor `m-hra-huidig`, `m-hra-4-volt`, `m-hra-12-gl`, `m-ovb-2`, `m-ovb-vrijstelling-weg-volt` in runs 1 tot 3 | Spiegelbeeld bij schrappen en vierjaarsafbouw; kleiner bij de langere afbouw; allemaal `aanname: true` |
| 7 | Bewijsaandeel: 100 van 297 effecten bij de negen geschrapte maatregelen | Reproduceert; 97 daarvan zijn nullen, blokkerend punt 1 |
| 8 | Unit test rekenmodel | 27 van 27 geslaagd |
| 9 | `instructieHash` in alle vier de runs | Aanwezig en gelijk |

## Verslag aan de hoofdagent

Afgekeurd. Blokkerend: (1) het bewijslabel "gemiddeld" rust nog op 97 van de 100 gekwantificeerde effecten die exacte nullen zonder bron of kostenrijen met 0 zijn (91 met formule 0 zonder variabelen of bron), zodat het label eigenlijk "zwak" is. De dubbeltelling (punt 1 van ronde 1) is opgelost: geen optelling meer, keuzes per maatregel kloppen, het rekenmodel werkt, en schrappen wint op de gemeten effecten van afbouwvarianten.
