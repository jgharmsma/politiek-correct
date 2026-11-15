# Stappenplan en overdracht

Laatst bijgewerkt: 2026-11-15. Dit is het startpunt voor elke nieuwe sessie, ook vanuit een ander Claude-account of een andere tool: wat het project is, hoe we werken, wat er staat en wat de volgende taken zijn. Werk het bij aan het eind van elke sessie: pas "Stand" en "Volgende taken" aan, zet besluiten in de tabel en laat oude verslagen weg (die staan in git). Oudere historie: `docs/historie.md`.

## In het kort

PolitiekCorrect (https://politiekcorrect.com) laat zien hoe een AI zonder achterban tot het best verdedigbare beleid komt en vergelijkt dat met het huidige kabinetsbeleid. Per subthema: kader (doelen en meetlatten), inventaris van maatregelen, blind scoren, rekenmodel kiest het beste pakket, publiekstekst, pagina.

## Werkafspraken met de eigenaar (Jaap)

Deze staan ook in het Claude-geheugen van één account; hier zijn ze voor iedereen.

- **De AI beslist over de methodiek en zet die live.** Methodiekkeuzes (regels, rekenkeuzes, wat telt als conflict, hoe een tekst iets mag zeggen) maakt de hoofdagent en legt hij vast in `docs/methodiek.md` en de inventaris. Jaap discussieert mee maar beslist niet. Een gewone publicatie en deploy, na tests, build en back-up, hoort bij dat onderhoud. Jaap keurt alleen goed: geld uitgeven (runner-taken, betaalde modellen) en alles wat met veiligheid of dataverlies te maken heeft.
- **Nooit van voren af aan.** Bij een afgekeurd dossier of een fout: alleen de geraakte laag overdoen (inventarisveld, code, gerichte blinde herscoring van enkele maatregelen, hertoets alleen op de blokkerende punten). Mechanische fouten eerst met een script vangen (`scripts/voorcheck.py`) voordat er gerekend of getoetst wordt.
- **Tokens zuinig.** Blinde runs en toetsen zijn de dure lagen, rekenen kost alleen CPU. Geen toets of run opnieuw als de wijziging de uitkomst niet raakt (eerst nagaan, bijvoorbeeld door het dossier opnieuw op te bouwen en te vergelijken).
- **Getallen in publieksteksten komen uit datavelden.** Schrijvers en toetsers rekenen niets zelf uit; elk getal en elk duidingsniveau in `publiek.json` staat letterlijk in de publicatiedata, met herkomst in `publiek.herkomst.md`.
- **Schrijf nooit het em dash-teken.** Push naar origin na een afgeronde wijziging. Geen force-push.

## Rollen

| Rol | Wie | Waar |
|---|---|---|
| Hoofdagent | Claude (Opus) in een sessie in deze map | regie, methodiek, rekenmodel, site, samenvoegen, deploy |
| Onderzoeker | Harvey (Grok) via de Specialist Runner, zie `AGENTS.md` | `.claude/agents/pc-onderzoeker.md` |
| Toetser | in de 1.14-ronde: Claude Sonnet-subagent (general-purpose) die `.claude/agents/pc-toetser.md` volgt; Codex/GPT via de runner als dat tegoed heeft | rapporten `*.toets-N.md` |
| Visuele review / QA | subagents `sofie` en `juno`, alleen op verzoek | |

## Werkwijze per subthema (methodiek 1.14)

1. Inventaris (`inventaris.json`/`.md`) met vaste structuur: `vervangt`, `conflicteertMet`, `dekking.vereist`, `zelfdeAlsSchrappen`, `verplichtDoor`, `kostenAfhankelijkVan`.
2. Neutraal `sjabloon.json`, blind scoren in een aparte blinde repo (drie runs en een spiegelrun). Blinde repo's: `politiek-correct-blind` (huur), `-blind-2` (dakloosheid), `-blind-3` (koopmarkt), `-blind-4` (verduurzaming). De sleutel (`sjabloon-sleutel.json`) nooit naar een blinde repo.
3. `python3 scripts/dossier.py onderzoek/wonen/<subthema> <versie> [toelichting]` bouwt `dossier.json`; daarna `python3 scripts/voorcheck.py onderzoek/wonen/<subthema>` (FOUT eerst herstellen).
4. `npm run -s reken -- wonen <subthema> --concept` (ongeveer 25 minuten CPU, vaste seed). Wachten: `pgrep -f "node .*[r]eken.ts wonen"` (de haakjes voorkomen dat de lus zichzelf vindt). Processen stoppen op PID, nooit met `pkill -f`.
5. Dossiertoets; bij goedkeuring status `goedgekeurd` in het dossier en definitief rekenen (zonder `--concept`).
6. `python3 scripts/publicatie.py wonen <subthema>` schrijft `lib/data/publicatie/wonen-<subthema>.json`.
7. `publiek.json` en `publiek.herkomst.md`, publiekstoets, dan `npm test` en `npm run build`, daarna deployen. Sofie en Juno alleen op verzoek.

Deploy naar Homelab1: `~/homelab/apps/politiek-correct.md` (staging, build, back-up, rsync met verwachte exitcode 23, `homelab-appctl restart`, curl lokaal en publiek).

## Stand (2026-11-15)

Methodiek 1.15 (publieke argumententoets) staat live sinds 2026-11-15, commit `a9f192b`. Back-up van de vorige site: `~/backups/politiek-correct-20261115-095223.tar.gz` op Homelab1 (`cursor-admin`). De gepubliceerde Wonen-scores zijn niet herberekend. De site toont een proef op `/argumenten`: 13 zelf aangeleverde inzendingen, geen uitspraak over het belastingstelsel, geen wijziging van een beleidsscore. Technische grenzen: `docs/argumententoets.md`.

Wonen is volledig gepubliceerd. Live sinds 2026-11-11 08:34, back-up van de vorige versie: `~/backups/politiek-correct-20261111-083340.tar.gz` op Homelab1 (`cursor-admin`). Laatste gepubliceerde commit vóór 1.15: "Wonen-pagina's: kostenlabel bij schrappen, kleine kosten en waarden op de schaalrand."

| Subthema | Methodiek | Ruimte voor beter beleid (P50) | Duiding | Robuust | Toetsen |
|---|---|---|---|---|---|
| Woningbouw en aanbod | 1.13 | 37,7 | duidelijk | ja | dossier 8, publiek 5 |
| Betaalbaarheid huur | 1.14 | 91,2 | veel | ja | dossier 5, publiek 7 |
| Koopmarkt en starters | 1.14 | 66,3 | veel | ja | dossier 5, publiek 4 |
| Verduurzaming woningvoorraad | 1.14 | 31,4 | beperkt | ja | dossier 5, publiek 3 |
| Dakloosheid en sociale huur | 1.14 | 14,1 | beperkt | nee | dossier 4, publiek 3 |

Kanttekeningen bij de uitkomsten:
- Verduurzaming: uitstoot staat op de rand van de schaal (100); de pakketkeuze rekent onbegrensd (H11.15), de pagina meldt dat de uitkomst voorbij de schaalgrens ligt. Klimaatmaatregelen vallen weg door klein effect tegenover de kosten.
- Koopmarkt: box 3 van Volt sluit alle box-1-varianten van de renteaftrek uit (vast conflict in de inventaris).
- Pagina-regel: een score die afgerond 0 of 100 is, staat er als "schaal stopt bij ..., de uitkomst ligt daar voorbij"; het verschil wordt dan niet als exact getal getoond.

Andere thema's: kaders van zes thema's (bestaanszekerheid, economie, zorg, onderwijs, klimaat en energie, landbouw en natuur) en jeugd en gezin zijn eind oktober gemaakt en deels goedgekeurd, maar nog onder een oude methodiek. Stand per thema: `docs/historie.md` en `onderzoek/<thema>/`. Nog niet gestart: mobiliteit, veiligheid, migratie, Europa en defensie, digitalisering, democratie.

Losse branch: `task/task_60e645daa3` (rooktest runnerketen, 31-10), niet samengevoegd en niet nodig.

## Volgende taken

In volgorde van belang. Kleine punten mogen samen in één ronde.

1. **Argumententoets verder uitbouwen.** Live staan methodiek 1.15 en `/argumenten`. Nog niet gebouwd: bronkoppelingen, een steekproef door mensen op de classificaties, en een herberekening van een echt dossier.
2. **Themapagina Wonen bijwerken.** De intro zegt nog dat onderdelen "volgens de oude regels" een beleidsscore van 0 tot 100 tonen; alle vijf staan nu op 1.13 of 1.14. Tekst en eventueel het themagetal nalopen (methodiek 1.13: themagetal pas als alle onderdelen op de nieuwe maat staan). Daarna deployen.
3. **Vaste modelvarianten in het rekenmodel.** Toetsers vroegen bij drie subthema's naar uitkomsten "zonder het deel boven 100" en "pakket zonder bijeffecten". Die mogen nu niet in teksten omdat ze niet uit datavelden komen. Laat `reken.ts`/`publicatie.py` ze vast berekenen en opslaan, zodat publieksteksten ze kunnen gebruiken.
4. **Weergavepunten van Sofie (niet blokkerend):** naamgeving van geschrapte maatregelen op de kaarten; herhaalde standaardtekst op de verduurzamingspagina; "33 x 1.000 personen" leesbaarder; het label "Besparing door schrappen" bij afbouw; afronding 0,2 tegenover 0,3 bij woningbouw.
5. **Ijkpunt planbureaus bijwerken.** `onderzoek/wonen/*/ijkpunt.json` staat nog op concept en kent de nieuwe voorstellen van de 1.14-ronde niet.
6. **Test som tegenover gemiddelde:** de pakketkeuze moet gelijk blijven tussen de som (1.13) en het oude gemiddelde.
7. **Woningbouw naar 1.14?** Nagaan of 1.14 (verplicht door hoger recht, afhankelijke kosten, pakket met variant) woningbouw raakt. Zo niet: zo laten en vastleggen.
8. **Volgende thema's.** De oudere kaders opnieuw opzetten volgens de werkwijze van Wonen (methodiek 1.14), te beginnen met de thema's waarvan het kader al goedgekeurd is. Runner-taken kosten geld: eerst akkoord van Jaap.

## Besluiten (recent)

| Datum | Besluit |
|---|---|
| 2026-11-15 | Gewone deploy na tests, build en back-up hoort bij het AI-onderhoud. Geen apart akkoord. |
| 2026-11-15 | Methodiek 1.15 live: publieke argumententoets als bron van hypotheses onder stap 2. Geen score zonder nieuw dossier en rekenmodel. Commit `a9f192b`, back-up `politiek-correct-20261115-095223`. |
| 2026-11-11 | Wonen huur, koopmarkt, verduurzaming en dakloosheid onder 1.14 gepubliceerd (akkoord Jaap) |
| 2026-11-10 | Methodiek 1.14: verplicht door hoger recht (6.2 regel 2), afhankelijke kosten (H11.60), pakket met variant laat het vervangen deel vallen (6.1) |
| 2026-11-10 | Hoofdagent: getallen en duiding in publieksteksten alleen uit datavelden |
| 2026-11-10 | Werkwijze: alleen de geraakte laag overdoen, voorcheck voor dure stappen |
| 2026-11-09 | Methodiek 1.12 (eerlijk schatten) en 1.13 (ruimte voor beter beleid als hoofdgetal) |
| 2026-11-09 | Methodiekkeuzes liggen bij de AI; Jaap keurt geld, publicatie en veiligheid goed |

Oudere besluiten: `docs/historie.md` en de versietabel in `docs/methodiek.md`.
