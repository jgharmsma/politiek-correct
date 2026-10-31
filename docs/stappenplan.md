# Stappenplan en overdracht

Laatst bijgewerkt: 2026-10-31, 10:30. Dit document is het startpunt voor elke nieuwe sessie: wat het project is, wat er gedaan is, wat er loopt en wat de volgende stap is. Werk het bij aan het eind van elke sessie.

## In het kort

PolitiekCorrect laat zien hoe een AI zonder achterban tot het best verdedigbare beleid komt, en vergelijkt dat met het huidige kabinetsbeleid. De eigenaar (Jaap) stelt de methodiek en waardekeuzes vast en zet runs aan, maar kiest geen uitkomsten.

| Rol | Wie | Waar |
|---|---|---|
| Hoofdagent | Claude (Opus) in een sessie in deze map | regie, rekenmodel, site, samenvoegen |
| Onderzoeker | Harvey, Grok 4.7, via de Specialist Runner | `.claude/agents/pc-onderzoeker.md` |
| Toetser | Claude-subagent: Sonnet voor kaders, Opus voor inventarissen, dossiers en publiekstekst | `.claude/agents/pc-toetser.md` |
| Bronscript | code | `npm run bronnencheck -- <thema> [bestand]` |
| Rekenmodel | code | `lib/rekenmodel/`, `npm test`, `npm run reken -- <thema>` |

## Waar staat wat

| Wat | Waar |
|---|---|
| Regels voor de hoofdagent | `AGENTS.md` |
| Methodiek (leidend, v1.3 vastgesteld) | `docs/methodiek.md`; uitwerking in hoofdstuk 11, waardekeuzes in hoofdstuk 9 |
| Bronregels | `docs/bronarchitectuur.md` |
| Onderzoeksdata en formaten | `onderzoek/README.md`, `onderzoek/<thema>/` |
| Toetsrapporten | `onderzoek/<thema>/kader.toets.md` |
| Runner-wachtrijen en log | `onderzoek/runner/` |
| Repo | Origin `jaap-nl/politiek-correct`, checkout `~/projects/politiek-correct` op Homelab3 |
| Live site | https://politiekcorrect.com, Homelab1; deploy-route in `~/homelab/apps/politiek-correct.md` |

## Wat er gedaan is

**Methodiek**
- v0.1 (maart 2026) vervangen door v1.0, na onafhankelijke review v1.1 (vastgesteld 2026-10-30), na de eerste toetsrondes v1.2 (vastgesteld 2026-10-31).
- 8 uitkomstdoelen (Brede Welvaart plus vrijheid en rechtsstaat), 14 thema's, schaal tegen de Europese top (P10 tot P90), kosten verplicht, blind scoren, harde regels voor kwetsbare groepen, alles berekend in code.
- Waardekeuzes in H9, onder meer: elke persoon telt even zwaar, € 500 per huishouden per jaar = 50 punten op het kostensubdoel, laagste inkomensgroep altijd beschermd, onbekend = kwetsbaar.

**Code**
- Rekenmodel met Monte Carlo, voorzichtige pakketkeuze, gevoeligheidsanalyse en harde regels; 14 tests.
- Bronscript: haalt elke bron op, controleert of het citaat er letterlijk in staat, en keurt kale getallen af die meer dan eens in de bron staan.
- `scripts/runner.sh` voor status en doorsturen van runner-taken.

**Site (live)**
- Verzonnen scores en onware cijfers verwijderd; homepage toont 14 thema's met echte onderzoeksstatus.
- Oude woningbeleid-pagina gemarkeerd als niet-getoetste proefversie v0.1.
- Nieuwe pagina "Hoe de AI werkt" (`/werkwijze`), donker thema, mobiele navigatie.
- Methodiekpagina herschreven in gewone taal volgens v1.3 (2026-10-31).

**Onderzoek**
- Wonen: kader na twee toetsrondes en twee herstelrondes; inventaris betaalbaarheid huur (42 maatregelen, 140 citaten bevestigd); neutraal sjabloon voor blind scoren.
- Zes themakaders gemaakt door Harvey: bestaanszekerheid, economie, zorg, onderwijs, klimaat en energie, landbouw en natuur. Alle zes afgekeurd in toetsronde 1, niet op cijfers (die klopten overal) maar op regeltoepassing. De structurele oorzaken zijn verwerkt in methodiek v1.2 en in de onderzoekersinstructie (lessen 11 tot en met 19).
- Jeugd en gezin: kader gemaakt (`task_495703065f`) met de oude instructie, nog niet samengevoegd of getoetst. Staat op branch `task/task_495703065f`.

## Wat er nu loopt

Controleer altijd eerst: `scripts/runner.sh status`.

| Thema | Wat | Runner-taak | Daarna |
|---|---|---|---|
| Wonen | **pilot betaalbaarheid-huur goedgekeurd** (ronde 3); andere vier subthema's niet gepubliceerd in kaderversie 1 | kaderversie 2: task_73bbd0707b | kaderversie 2 voor de pilot loopt: toegangsindicator en groep particuliere verhuurders (zie Volgende stappen) |
| Bestaanszekerheid | **goedgekeurd** (ronde 2): minimuminkomen-armoede, schulden, aow-ouderen; toeslagen en arbeidsongeschiktheid nog concept | task_594879d66d | score Nu: 92, 97, 77; volgende: inventaris per goedgekeurd subthema |
| Economie | ronde 2: **belastingstelsel-lastendruk goedgekeurd**; arbeidsmarkt-flexwerk afgekeurd (H11.30 dubbele populatie, restgroep kwetsbaar) | task_66e112b19d | herstelronde 2 (laatste) |
| Zorg | ronde 2: **toegankelijkheid-wachttijden en kosten-eigen-risico goedgekeurd**; ggz, ouderenzorg, preventie concept | task_dc0b012de4 | volgende: inventaris per goedgekeurd subthema |
| Onderwijs | ronde 2: geen blokkerende punten, maar geen subthema goedkeurbaar: geen meetellende verdelingsindicator (structureel punt S1) | task_208542b8da | eerst methodiekbesluit S1, dan gericht data zoeken |
| Klimaat en energie | ronde 2: **energierekening goedgekeurd**; co2-reductie en energietransitie afgekeurd (geen verdelingsdata) | task_be99804ec6 | eerst methodiekbesluit (terugvalregel verdeling), dan herstelronde 2 |
| Landbouw en natuur | herstelronde 1 van 2 | task_de7559b144 | idem |

Alle zeven taken zijn ingediend en draaien op Grok (log: `onderzoek/runner/doorstuur.log`). Moet je later een wachtrij opnieuw indienen: `scripts/runner.sh doorstuur <bestand>` op de achtergrond; die lus stopt als de sessie stopt.

## Werkwijze per stap

1. **Runner-taak klaar:** `git diff --name-only main...task/<id>` (mag alleen `onderzoek/<thema>/` raken), dan `git merge --no-edit task/<id>`, push.
2. **Bronscript:** `npm run bronnencheck -- <thema> onderzoek/<thema>/kader.json`. Alles moet ok zijn.
3. **Toetser:** Claude-subagent (Sonnet voor kaders) met `.claude/agents/pc-toetser.md`, alleen paden en de uitkomst van het bronscript meegeven. Rapport in `kader.toets.md`, statussen in `kader.json`.
4. **Afgekeurd:** herstelronde via Harvey met het toetsrapport als opdracht. Maximaal twee herstelrondes; daarna wordt een subthema niet gepubliceerd.
5. **Structurele punten** die in meerdere kaders terugkomen: eerst methodiek of instructie aanpassen, dan pas nieuwe taken starten. Methodiekwijzigingen laat de eigenaar vaststellen.

## Volgende stappen

1. **Herstelrondes afronden** (hierboven) en hertoetsen.
2. **Jeugd en gezin** samenvoegen, toetsen en een herstelronde geven.
3. **Zes resterende kaders** starten zodra de hertoetsen laten zien dat de v1.2-instructie werkt: mobiliteit, veiligheid, migratie, Europa en defensie, digitalisering, democratie. De opdrachten in `onderzoek/runner/later-zeven-kaders-v1.1.jsonl` zijn van vóór v1.2: verwijs ze eerst naar H11 punten 1 tot en met 31 en lessen 1 tot en met 19, en haal Jeugd en gezin eruit.
4. **Pilot Wonen, betaalbaarheid huur.** Kader goedgekeurd, maar toegang voor woningzoekenden wordt nog niet gemeten, waardoor regulerende maatregelen structureel voordeel krijgen (toetsronde 3). Daarom eerst kaderversie 2: Harvey zoekt een toegangsindicator en voegt de groep particuliere verhuurders toe (`onderzoek/runner/2026-10-31-wonen-toegang.jsonl`), daarna bronscript en toets. Vindt hij geen bruikbare indicator, dan wordt er gescoord met de verplichte melding op de site dat toegang niet is gemeten. Daarna:
   - Blind scoren: drie runs plus een spiegelrun door Harvey, **zonder repo** (research-taak zonder `repo`; sjabloon met neutrale ID's en de subdoelen in de opdracht, want de repo bevat de herkomst).
   - Dossier samenvoegen, bronscript, toetser (Opus).
   - Rekenmodel draaien, uitkomst en gevoeligheid bespreken met de eigenaar.
   - Pilotcriterium: is de spreiding tussen runs kleiner dan de verschillen die we willen publiceren? Zo nee, eerst de methode aanscherpen.
5. **Publicatielaag:** site leest goedgekeurde data uit `onderzoek/`; themapagina met drie lagen (methodiek H10); v0.1-proefpagina weg zodra Wonen gepubliceerd is; publiekstekst door de toetser (Opus).
6. **Opschalen** per thema in de volgorde van methodiek H3.

## Open vraag aan de eigenaar

- **Vaststellen methodiek v1.4-concept:** kostensubdoel meet maatschappelijke kosten (belastingen, premies en toeslagen zijn overdrachten), terugvalregel bij ontbrekende verdelingsdata, onder- en bovenkant, H11.32-37. Na vaststelling: methodiekpagina bijwerken, en de kosten in `onderzoek/wonen/betaalbaarheid-huur/inventaris.json` opnieuw laten bepalen volgens 4.4 (twee velden: `kosten` en `budgettair`) vóór het blind scoren.

## Besluiten

| Datum | Besluit |
|---|---|
| 2026-10-30 | Methodiek v1.1 vastgesteld |
| 2026-10-31 | Onderzoeker draait als Harvey (Grok 4.7) in de Specialist Runner; `agent-exec` heeft ACL op deze repo |
| 2026-10-31 | Toetser: Sonnet voor kaders, Opus voor inventarissen, dossiers en publiekstekst |
| 2026-10-31 | Methodiek v1.2 vastgesteld (H11.1-31, waardekeuzes H9.10-12) |
| 2026-10-31 | Nieuwe kaders pas starten na hertoets van de eerste zes |
| 2026-10-31 | Methodiek v1.3 vastgesteld: hoofdgetal is de beleidsscore (afstand van huidig beleid tot het AI-voorstel); positie in Europa is context |

## Aandachtspunten

- **Runner niet overvragen:** maximaal 6 Grok-plekken, gedeeld met andere teams. Bij overvraag valt de runner terug op Codex of OpenRouter (per token betaald). `scripts/runner.sh doorstuur` voorkomt dat.
- **Max** krijgt na elke runner-taak een seintje en kan via Telegram rapporteren. Hij heeft tot nu toe niets aan de repo veranderd.
- **Mission Control** toont runner-taken niet als "geleverd": de hoofdagent voegt branches zelf samen.
- **Back-ups op Homelab1:** elke deploy maakt een tar van ongeveer 150 MB in `/home/cursor-admin/backups/`. Af en toe opruimen (alleen met akkoord).

## Later

- Actuele beleidsmonitor (`docs/actuele-beleidsmonitor.md`).
- Tweede scorer van een derde modelfamilie (methodiek 8.8).
