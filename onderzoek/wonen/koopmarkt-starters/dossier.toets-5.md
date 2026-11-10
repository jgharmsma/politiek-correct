# Dossiertoets koopmarkt-starters, ronde 5 (gerichte hertoets)

Datum: 2026-11-10. Toetser: pc-toetser. Reikwijdte: hertoets (pc-toetser v1.7, H11.48): alleen de blokkerende punten van `dossier.toets-4.md` en de wijzigingen daarvoor, plus de vraag over de fiscale overlap in het prijskanaal.

Getoetst: `dossier.json` (versie 4, methodiek 1.14, 47 maatregelen), `resultaat.json` (voorstel, uitgesloten, kandidaten), `inventaris.json` (afstemming), `scoring-1/2/3/spiegel.json` met `sjabloon-sleutel.json`, `lib/rekenmodel/subthema.ts` (conflict- en overlapregels). `scripts/voorcheck.py` zelf gedraaid: 0 fouten, 159 signalen. Ik heb `berekenSubthema` niet opnieuw gedraaid; de getallen hieronder komen uit `resultaat.json` en de scoringsbestanden.

## Oordeel: **goedgekeurd met herstelpunten**

Het blokkerende punt van ronde 4 (D4-dubbeltelling via de prijs) is opgelost. De drie punten die toen de grootste invloed op het getal hadden (samenloop in het prijskanaal, studieschuld driemaal, OVB-lijsten) zijn ook verwerkt. Het voorstel (13 maatregelen, achterstand P50 69, was 127; duiding "veel"; robuust true; kosten per huishouden P50 -0,21 euro, was 1,10; verwaarloosbaar) combineert geen twee varianten van dezelfde knop, op een kleine uitzondering bij de opkoopbescherming na. Geen nieuwe blokkerende bevinding.

## Status per oud punt

Blokkerend in ronde 4:

1. **D4-dubbeltelling via de prijs: opgelost.** In `scoring-1/2/3.json` hebben `m-hra-4-volt`, `m-ozb-verdubbelen`, `m-ovb-2`, `m-ewf-grens-d66`, `m-ewf-huidig`, `m-hra-huidig`, `m-startersvrijstelling`, `m-hillen-rest` en `m-box3-volt` geen D4-neveneffect meer. D1 bij `m-hra-4-volt` zegt nu letterlijk "de koopprijs zelf telt hier niet nog eens". Resterende D4 via prijs: alleen `m-financieringskosten-aftrek` (-1) en `m-financieringskosten-af-ja21` (+1) in run 3; de mediaan over drie runs is 0, dus geen effect op het getal. In de spiegelrun staat D4 +1 bij de OVB-maatregelen, maar met een eigen kanaal (vooraf te betalen bedrag voor wie weinig spaargeld heeft), uitdrukkelijk "de prijsstijging zit al in de index". Geen dubbeltelling.

Herstelpunten uit ronde 4, naar invloed:

2. **Samenloop in het prijskanaal: opgelost, met een kanttekening.** Alle fiscale prijsmaatregelen hebben nu in alle vier runs `overlapMet` op `prijs-inkomen` met elkaar (0,15 tot 0,75, ook `m-hra-4-volt` met `m-ozb-verdubbelen`, `m-ovb-2` en `m-ewf-grens-d66`); het model neemt per paar de hoogste factor. De inkomenskant zit nu in de afleiding van alle runs (bijvoorbeeld `m-hra-4-volt` ink -2,44 / -2,25 / -1,84). Gevolg: meetcijfers 84,3 naar 42,6, bijeffecten 42,9 naar 26,3. Kanttekening: de factor voor hetzelfde paar loopt tussen runs van 0,2 tot 0,75 (bijvoorbeeld `m-hra-huidig` met `m-ozb-verdubbelen`: 0,4 / 0,2 / 0,75), en `m-ozb-verdubbelen` heeft in run 2 inkomen 0 terwijl run 1 en 3 -0,41 en -1,07 zetten. Dat is eerlijk benoemde onzekerheid, niet blokkerend. Toon op de site dat de prijsdaling een samenloopschatting is.
3. **Drie studieschuldmaatregelen: opgelost.** `dossier.json` heeft onderling vaste `conflicteertMet` voor `m-studieschuld-niet`, `-maatwerk-gl` en `-garantie-volt`; het voorstel bevat alleen `m-studieschuld-niet`, de kosten tellen dus eenmaal.
4. **OVB-lijsten: opgelost.** `m-ovb-af-ja21` en `m-ovb-woningen-af` vervangen `m-ovb-2`, `m-startersvrijstelling`, `m-ovb-naar-7` en `m-ovb-terugkoop`; `m-ovb-2-fvd` vervangt de eerste drie; `m-ovb-vrijstelling-weg-volt` staat onder `samengevoegd` als `zelfdeAlsSchrappen` van `m-ovb-2` en `m-startersvrijstelling`. Het model maakt van varianten met dezelfde vervangen maatregel een conflict.
5. **Studieschuld driemaal in kosten: zie 3.** Opgelost.
6. **Herkomst (`instructieHash`): opgelost.** Alle vier runs en de runs in `dossier.json` hebben dezelfde hash.
7. **Pakketten met een variant naast de vervangen huidige maatregel (6.1): niet gewijzigd.** `pakketten` in `dossier.json` bevatten nog steeds bijvoorbeeld `m-hra-huidig` met `m-hra-12-gl`. Het model lost dit op via `vervangt` en conflicten (aanvulling op huidig beleid) en het voorstel is er niet door geraakt. Herstelpunt voor de publicatie, geen blokkade.
8. **`m-box3-volt`-tegenstrijdigheid: nog open.** Zie hieronder bij vraag 2.

## Vraag 2: overlap 0,75 tussen fiscale maatregelen in het prijskanaal

**De hoofdagent heeft gelijk voor de grote massa.** `m-ewf-*`, `m-hra-*`, `m-ozb-verdubbelen`, `m-hillen-*` en `m-financieringskosten-aftrek` zijn verschillende instrumenten (forfait, aftrek, gemeentelijke belasting, aftoppingsregel) die wetstechnisch naast elkaar kunnen bestaan en elk de gekapitaliseerde belastingvoordelen van eigen woningbezit raken. Dat is overlap in het effect, geen uitsluiting. Een conflict zou het voorstel onterecht beperken. De paren waarin twee varianten van dezelfde knop zitten (alle `m-hra-*` onderling, alle `m-ewf-*` onderling, `m-ewf-245-hra-31` met beide) zijn al conflict via `vervangt` (3 van 3 runs en modelregel "varianten met dezelfde vervangen maatregel sluiten elkaar uit"). De signalen van de voorcheck voor `m-ewf-ja21` en `m-ewf-grens-d66` met `m-hra-*` en `m-ozb-verdubbelen` zijn dus bewuste overlap.

**Echte alternatieven die nog niet vast liggen (herstelpunten, geen blokkade):**

- `m-box3-volt` met `m-hra-huidig`, `m-ewf-huidig`, `m-hra-4-volt`, `m-hra-12-gl`, `m-ewf-*`. De omschrijving in `inventaris.json` en `dossier.json` zegt "naast het afschaffen van de aftrek en van het forfait: niet salderen, wel optellen" (en `p-volt-snel` combineert `m-hra-4-volt` met `m-box3-volt`), terwijl drie van drie runs een conflict zetten en de spiegelrun overlap 0,7 tot 0,75. Het model volgt de runs (nu `uitgesloten`: "conflict: m-ewf-huidig en m-box3-volt"). Kies en leg het vast: bij verplaatsing naar box 3 vervallen forfait en aftrek als aparte regeling, dus conflict is inhoudelijk het aannemelijkste; pas dan de omschrijving en `p-volt-snel` aan. Het voorstel bevat `m-box3-volt` niet, dus geen invloed op het getal.
- `m-opkoop-lokaal` met `m-opkoop-leefbaarheid` en `m-opkoop-lokaal` met `m-opkoop-landelijk-gl`: `m-opkoop-leefbaarheid` is volgens de omschrijving een beperking van dezelfde regeling; alleen run 2 zet het conflict (ruis, H11.52b) en run 1/3 overlap 0,45 tot 0,5. Alleen `m-opkoop-leefbaarheid` met `m-opkoop-landelijk-gl` is vast gelegd. Leg ook `lokaal` met `leefbaarheid` vast.

**Het voorstel combineert geen twee varianten van dezelfde knop**, met drie opmerkingen:

- `m-ewf-grens-d66` is toegevoegd en `m-ewf-huidig` geschrapt: dat is precies de `vervangt`-relatie, dus een knop in één stand.
- `m-hra-huidig` wordt in tien jaar geschrapt zonder HRA-variant erbij: één knop, geen dubbele.
- `m-opkoop-lokaal` wordt geschrapt terwijl `m-opkoop-leefbaarheid` blijft staan. Dat zijn twee varianten van dezelfde knop en beide staan als huidig beleid in de uitgangssituatie. Omdat `leefbaarheid` onveranderd blijft en de effecten van beide klein zijn (D4 1, vrijheid -1 / +1, kosten 5 en 1 miljoen), is dit een herstelpunt (conflict vastleggen en baseline controleren), niet blokkerend.
- `m-ltv-90` naast `m-leennormen`: verschillende knoppen (LTV-limiet tegenover indexatie van de leennorm), de omschrijving zegt dat ze niet dezelfde zijn. Geen probleem.
- Beperkte samenhang: `m-restschuld-renteaftrek` (3 miljoen) en `m-erfpacht-aftrek` (39 miljoen) blijven staan terwijl de hypotheekrenteaftrek wordt afgebouwd; ze zijn in `inventaris.json` als aparte posten buiten de rente-aftrek gedefinieerd, dus verdedigbaar, maar de samenhang is niet benoemd.

## Herstelpunten (naar invloed, geen nieuwe toetsronde, H11.48)

1. Leg de conflicten vast die de runs al majoritair zetten maar de inventaris niet noemt: `m-box3-volt` met de HRA- en EWF-posten (of pas de omschrijving aan), en `m-opkoop-lokaal` met `m-opkoop-leefbaarheid`.
2. Zet de `pakketten` in lijn met `vervangt` (geen huidige maatregel naast de variant die hem vervangt, geen `m-box3-volt` met `m-hra-4-volt`).
3. Benoem op de site dat de prijsdaling van het voorstel een gecombineerde schatting is met samenloopfactoren die per run uiteenlopen, en dat zonder bijeffecten het pakket anders wordt (uit ronde 4, zie `gevoeligheid` in `resultaat.json`; de varianten in `resultaat.json` houden het voorstel stabiel: overlap 0,93 tot 1,0 en `robuust: true`).

## Gecontroleerd

Neveneffecten D4 en D1 van de negen fiscale maatregelen in vier runs; `overlapMet` en `conflicteertMet` per fiscaal paar in vier runs; `vervangt`, `zelfdeAlsSchrappen` en `conflicteertMet` in `dossier.json`; voorstel tegen `vervangt` en vaste conflicten; modelregels voor conflict (meerderheid van de runs, vaste conflicten, gedeelde `vervangt`) en overlap (hoogste factor); `instructieHash` in alle runs.

## Verslag aan de hoofdagent

Goedgekeurd met herstelpunten. De dubbele D4-telling, de onbenoemde samenloop in het prijskanaal, de studieschuld-conflicten, de OVB-lijsten en de instructieHash zijn opgelost. De 0,75-paren tussen forfait, aftrek, ozb en hillen zijn terecht overlap en geen conflict. Open: `m-box3-volt` is inhoudelijk een alternatief voor aftrek en forfait en staat nog niet vast, en `m-opkoop-lokaal` en `m-opkoop-leefbaarheid` zijn twee varianten van dezelfde regeling (in het voorstel wordt de een geschrapt en blijft de ander, klein effect). Pakketten zijn nog niet in lijn met `vervangt`. Geen daarvan verandert het voorstel of de duiding.
