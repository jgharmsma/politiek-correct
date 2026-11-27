# Hertoets dossier toeslagenstelsel

Datum: 2026-11-27  
Getoetst: `dossier.json` versie 2 en concept `resultaat.json`, beperkt tot het blokkerende punt uit `dossier.toets.md` en de wijzigingen daarvoor, volgens H11.47 en H11.48.

## Oordeel

**Goedgekeurd.** Er zijn geen huidige blokkerende punten.

## Blokkerende punten uit de vorige toets

Geen openstaand blokkerend punt. De vorige toets stelt dat de twee indicatieve Volt-effecten in run 1 een klasse missen. Dat blijkt niet uit de bestanden: zowel in dossier versie 1 als versie 2 hebben `niet-gebruik-zorgtoeslag` en `niet-gebruik-huurtoeslag` de klasse `zeer-groot` en richting `positief`. De vorige toets beschrijft dus een ontbrekende klasse die niet in de toenmalige dossierdata stond. Een numerieke omvang voor 2030 en 2035 is bij `indicatief` niet vereist; het formaat vraagt daar een klasse. De herstelroute `onderzoeker` uit de vorige toets is daarom niet nodig.

## Effect op resultaat

De velden `voorstel`, `uitsplitsing`, `varianten`, `marges`, `waarschuwingen`, `verschilAantoonbaar` en `duiding` zijn gelijk aan de vorige conceptberekening. Alleen `berekend` is vernieuwd. De voorgestelde maatregelen en de conclusie `verschilAantoonbaar: false` veranderen dus niet. De wijziging volgt uitsluitend uit een nieuwe berekeningstijdstempel; er is geen inhoudelijke uitkomstwijziging.

## Steekproef herstelpunt

De twee beslissende Volt-effecten in run 1 zijn vergeleken met de spiegelrun en runs 2 en 3. De run 1-schatting is als indicatief en aanname gemarkeerd en benoemt het mechanisme en de orde van grootte. Runs 2 en 3 en de spiegelrun bevatten onderbouwde afleidingen. Geen integriteitsprobleem gevonden binnen deze beperkte steekproef.

## Mechanische controle

`python3 scripts/voorcheck.py onderzoek/bestaanszekerheid/toeslagenstelsel`: **0 fouten, 137 signalen**. De signalen zijn indicatief en vallen buiten de beperkte hertoets; er is geen nieuw integriteitsprobleem vastgesteld.
