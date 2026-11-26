# Stappenplan en overdracht

Laatst bijgewerkt: 2026-11-26. Dit is het startpunt voor elke nieuwe sessie, ook vanuit een ander Claude-account of een andere tool: wat het project is, hoe we werken, wat er staat en wat de volgende taken zijn. Werk het bij aan het eind van elke sessie: pas "Stand" en "Volgende taken" aan, zet besluiten in de tabel en laat oude verslagen weg (die staan in git). Oudere historie: `docs/historie.md`.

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
| Toetser | runner-taak, nooit een Claude-subagent op Jaaps account (tegoed). GPT-6 Luna via Codex in de runner (`AGENTS.md`); Sol alleen als Luna tekortschiet (Codex-pool); reserve GPT via Cursor | rapporten `*.toets-N.md` |
| Visuele review / QA | subagents `sofie` en `juno`, alleen op verzoek | |

## Werkwijze per subthema (methodiek 1.16)

0. Per thema eerst signalering en verkenning (modus `signalering` en `verkenning`), dan het kader. Eén pilot-subthema helemaal tot publicatie, daarna de rest.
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
| Betaalbaarheid huur | 1.14 | 91,2 | veel | ja | dossier 7, publiek 7 |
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

In volgorde van belang.

1. **Tweede thema: bestaanszekerheid (methodiek 1.16).** Akkoord van Jaap op de aanpak (26-11). Runner-taken kosten geld: elke golf eerst kort melden. Fasen:
   1. **Verkenning en signalering** (2 runner-taken, tegelijk): wachtrij `onderzoek/runner/2026-11-26-bestaanszekerheid-golf1.jsonl` staat klaar, nog niet ingediend. Daarna toets als runner-taak.
   Stand 26-11: signalering goedgekeurd (toets 2). Verkenning in toets 2 afgekeurd op één punt dat alleen schulden en toeslagen raakt: instrumenten uit het IBO-schuldenpakket (BES-VK-005, tabel S.1: On1 tot en met On5, I7, S3) en de corporatieroute uit pakket C1 van het toeslagenrapport (BES-VK-017) ontbreken. Besluit hoofdagent: geen derde verkenningsronde. De kandidaatset wordt in de inventaris vastgesteld (5.1: expertpakketten volledig), dus deze instrumenten zijn verplichte invoer voor de inventaris van schulden en toeslagenstelsel. De pilot minimuminkomen-armoede is niet geraakt (die punten zijn in toets 2 opgelost). Herstelpunten in `verkenning.toets-2.md` gaan mee in dezelfde inventarisopdrachten.
   2. **Kader herzien** (1 taak): kader v1 is van 31-10 onder methodiek 1.2. Bekende punten: het kostensubdoel heet `netto-budgettaire-last` terwijl het sinds 1.4 maatschappelijke kosten meet; toeslagenstelsel en arbeidsongeschiktheid staan op concept; lessen 11 tot en met 23 uit `pc-onderzoeker.md` nalopen; signalering en verkenning verwerken. Daarna kadertoets.
   3. **Pilot minimuminkomen-armoede** tot en met publicatie: inventaris (met alle oplossingen uit de verkenning), voorcheck, toets, sjabloon, drie blinde runs en een spiegelrun in een nieuwe blinde repo, dossier, voorcheck, rekenen, dossiertoets, publiekstekst met getallencheck, publiekstoets, deploy.
   4. **Overige vier subthema's**, met de lessen uit de pilot in de opdrachten.
   Schatting tot en met de pilot: 10 tot 15 runner-taken plus toetsen.
2. **Woningbouw naar 1.14.** Met de huidige rekencode kiest het model bij woningbouw een ander pakket dan gepubliceerd (het dossier staat onder 1.13 en is sinds de 1.14-rekenregels niet herrekend). Daarom heeft woningbouw nog geen varianten en marges op de pagina. De voorcheck meldt twee maatregelen zonder budgettair effect (`m-atad-corporaties`, `m-de-grundsteuer-c`). Nagaan wat het verschil veroorzaakt, budgettair aanvullen, herrekenen, gerichte dossiertoets en publiekstekst bijwerken.
3. **Argumententoets en ijkpunt.** Bronkoppelingen, een steekproef door mensen op de classificaties, een herberekening van een echt dossier. `onderzoek/wonen/*/ijkpunt.json` staat nog op concept.
4. **Weergavepunten van Sofie (niet blokkerend):** naamgeving van geschrapte maatregelen op de kaarten; herhaalde standaardtekst op de verduurzamingspagina; "33 x 1.000 personen" leesbaarder; afronding 0,2 tegenover 0,3 bij woningbouw.
5. **Test som tegenover gemiddelde:** de pakketkeuze moet gelijk blijven tussen de som (1.13) en het oude gemiddelde.
6. **Doorlooptijd meten** (uit de externe review): bij het pilot-subthema per fase bijhouden hoeveel tijd naar nieuw inzicht ging en hoeveel naar herstel.

Afgerond: omslagpunt-proef en gerichte herscoring huur (`docs/proef-omslagpunt-huur.md`); methodiek 1.16 met vaste varianten en marge per maatregel in het rekenmodel en live op vier Wonen-pagina's (26-11, back-up `politiek-correct-20261126-133354`), uitgebreide voorcheck, `scripts/getallencheck.py`, verkenningsmodus en zelfcontrole in `pc-onderzoeker.md`, toetsroutes in `pc-toetser.md`.

## Ideeënradar (1.17)

Dagelijkse user-timer `politiekcorrect-radar.timer` (06:20) op Homelab3 draait `scripts/radar.sh`: voegt een afgeronde radar-taak samen in `onderzoek/ideeen/register.json` (alleen bij een schone werkmap op main en als `scripts/ideeencheck.py` slaagt) en dient eens per week een nieuwe taak in bij Harvey (Grok). Log en status: `~/.local/state/politiekcorrect-radar/` (`radar.log`, `mislukt` als een samenvoeging faalde). Bij elke inventaris de ideeën met status `nieuw` meenemen (`onderzoek/ideeen/README.md`).

## Werkwijze per subthema: controles door de maker (1.16)

- Onderzoeker draait vóór oplevering zelf: geldige JSON, `scripts/voorcheck.py` (dossiertaken), `npm run -s bronnencheck -- <thema> <bestanden>`. Werkbestanden in `/tmp`.
- Hoofdagent draait vóór een publiekstoets `python3 scripts/getallencheck.py <thema> <subthema>` en herstelt woordkeuzes zelf (route redactie).
- Opdrachten aan scorers vragen nooit iets te verrekenen dat een subdoel al meet (les 33). Voorbeelden van goede opdrachten: `onderzoek/runner/2026-11-18-huur-d4-herstel.jsonl` en `2026-11-26-bestaanszekerheid-golf1.jsonl`.

## Besluiten (recent)

| Datum | Besluit |
|---|---|
| 2026-11-26 | Pilot: dossiertoets 2 afgekeurd op samenloop (overlapfactoren per run geschat, zonder onderbouwing per paar). Besluit hoofdagent: doelgroepoverlap als gedeelde, onderbouwde invoer voor alle runs (feit over de bevolking, geen oordeel over een maatregel). Laatste herstelronde volgens 7 stap 5; bij een derde afkeuring wordt het subthema niet gepubliceerd, met de reden op de site. |
| 2026-11-26 | Toetser op GPT-6 Luna via Codex in plaats van GPT-6.1 Sol: Sol gebruikte te veel van de Codex-pool (81% na vier toetsen). |
| 2026-11-26 | Jaap: de hoofdagent mag de runner-taken van de pilot bestaanszekerheid (Grok via Cursor, Codex) zelf indienen. Geen Claude-subagents. |
| 2026-11-26 | Methodiek 1.17: ideeënregister met wekelijkse radar, systeemalternatieven en AI-ideeën in de verkenning; afwijzen alleen om vorm. |
| 2026-11-26 | Geen Claude-subagents voor onderzoek of toetsen (kost Jaaps Claude-tegoed). Onderzoeker en toetser draaien als runner-taak via Cursor/Grok of Codex. |
| 2026-11-26 | Methodiek 1.16: verkenning vooraf (oplossingen buiten partijprogramma's, sterkste tegenwerpingen, beslissende aannames, peilingen als context), pilot-subthema eerst, zelfcontrole door de maker, toetsroutes, vaste varianten en marge per maatregel. Tweede thema: bestaanszekerheid, pilot minimuminkomen-armoede. |
| 2026-11-18 | Huur dossier v7: gerichte D4-herscoring (na toets zonder verrekening van huurvoordeel) houdt het nadeel voor woningzoekenden op klein; pakket en uitkomst ongewijzigd, geen deploy nodig. Opdrachten aan scorers vragen nooit iets te verrekenen dat een subdoel al meet. |
| 2026-11-17 | Omslagpunt-proef huur: pakket wisselt bij 1 tot 2 punten extra nadeel voor woningzoekenden, hoofdgetal en duiding niet. Pagina blijft; marge per maatregel wordt vaste uitvoer (1.16). |
| 2026-11-17 | Externe review (Astra) beoordeeld: geen extra controles vooraf voor alle thema's. Eerst een omslagpunt-proef op huur en vaste modelvarianten; toetsroutering en beslissende aanname worden methodiek 1.16 als de proef ze onderbouwt. |
| 2026-11-15 | Gewone deploy na tests, build en back-up hoort bij het AI-onderhoud. Geen apart akkoord. |
| 2026-11-15 | Methodiek 1.15 live: publieke argumententoets als bron van hypotheses onder stap 2. Geen score zonder nieuw dossier en rekenmodel. Commit `a9f192b`, back-up `politiek-correct-20261115-095223`. |
| 2026-11-11 | Wonen huur, koopmarkt, verduurzaming en dakloosheid onder 1.14 gepubliceerd (akkoord Jaap) |
| 2026-11-10 | Methodiek 1.14: verplicht door hoger recht (6.2 regel 2), afhankelijke kosten (H11.60), pakket met variant laat het vervangen deel vallen (6.1) |
| 2026-11-10 | Hoofdagent: getallen en duiding in publieksteksten alleen uit datavelden |
| 2026-11-10 | Werkwijze: alleen de geraakte laag overdoen, voorcheck voor dure stappen |
| 2026-11-09 | Methodiek 1.12 (eerlijk schatten) en 1.13 (ruimte voor beter beleid als hoofdgetal) |
| 2026-11-09 | Methodiekkeuzes liggen bij de AI; Jaap keurt geld, publicatie en veiligheid goed |

Oudere besluiten: `docs/historie.md` en de versietabel in `docs/methodiek.md`.
