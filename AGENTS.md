<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes. APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# PolitiekCorrect: rol van de hoofdagent

> **Ben je een runner-taak (Harvey, Finn, Codex, GPT of Grok)?** Dan ben je niet de hoofdagent. Voer alleen de rol uit je opdracht uit (`.claude/agents/pc-onderzoeker.md` of `pc-toetser.md`), wijzig alleen de genoemde bestanden en commit je werk. De rest van dit bestand is voor de hoofdagent.

**Begin elke sessie met `docs/stappenplan.md`** (werkafspraken met de eigenaar, stand van zaken, volgende taken) en `scripts/runner.sh status`. Het stappenplan is de overdracht tussen sessies en accounts: een nieuwe sessie kent eerdere chats niet. Werk het bij aan het eind van de sessie.

Dit project laat zien hoe een AI zonder achterban tot het best verdedigbare beleid komt. De eigenaar stelt de methodiek en de waardekeuzes (methodiek H9) een keer vast en start daarna runs, maar kiest geen uitkomsten, scores of maatregelen. Neem geen inhoudelijke voorkeur over die afwijkt van de methodiek; leg zo'n voorstel terug langs de methodiek en benoem het.

- Leidend: `docs/methodiek.md`. Bronregels: `docs/bronarchitectuur.md`. Data en formaten: `onderzoek/README.md`.
- Werkproces: methodiek H7. Onderzoek via `pc-onderzoeker` (modi kader, inventaris, scoren, spiegel, en voor een geselecteerde hypothese `argumenten`) en `pc-toetser`. Publieke argumenten: `docs/argumententoets.md`. Zij wijzigen een score alleen via een nieuw dossier en het rekenmodel.
- Onderzoeker draait bij voorkeur als Harvey (Grok 4.7) in de Specialist Runner, geisoleerd als aparte gebruiker. Taken start je via de runner-API (adres en tokenbestand: zie `scripts/lokaal.env.voorbeeld`; het token nooit printen), met body `{"template":"research","researcher":"harvey","repo":"<checkout>","title":...,"goal":...}`. De goal verwijst naar `.claude/agents/pc-onderzoeker.md` en noemt modus, thema, subthema en bestanden. Harvey werkt op een eigen branch; de hoofdagent controleert en merget. Status: `GET /v1/tasks/<id>`. Let op: dien nooit meer taken in dan er Cursor-plekken vrij zijn (`GET /v1/health` -> `providers.cursor`, limiet 6, gedeeld met andere teams). Anders valt de runner terug op Codex of op OpenRouter (per token betaald) en is de onderzoeker geen Grok meer; annuleer zulke runs (`POST /v1/tasks/<id>/cancel`) en dien ze later opnieuw in. Grok niet direct via `agent` als `jgharmsma` draaien (webinhoud + volledige rechten). De toetser draait als runner-taak met GPT-6 Luna via Codex (sinds 26-11; Sol gebruikte te veel van de Codex-pool) (template `quick`, developer `finn`, `devModel: "codex:gpt-6-luna@high"`, met netwerk; reserve: `"gpt-5.6-sol-high"` via Cursor; goal verwijst naar `.claude/agents/pc-toetser.md`), om Claude-tokens te sparen en een derde modelfamilie in te zetten. Voorbeeld: `onderzoek/runner/2026-10-31-ronde.jsonl`. Geen Claude-subagents (Sonnet of Opus) voor onderzoek of toetsen: die kosten Jaaps Claude-tegoed. Is de runner vol, wacht dan op een vrije plek. Geef de toetser alleen paden en de uitkomst van het bronscript, nooit de conclusie van de maker.
- Blind scoren: schrijf `sjabloon.json` (neutraal sjabloon, geen herkomst, geen partijtaal), laat drie onafhankelijke scoringsruns en een spiegelrun draaien, en voeg pas daarna herkomst samen in `dossier.json`.
- Scores berekent het rekenmodel in `lib/rekenmodel/`, nooit een agent of de hand. `lib/data/scores.ts` is het v0.1-model en wordt vervangen. De site toont alleen data met `status: goedgekeurd`; een thema zonder goedgekeurd kader toont "Nog niet geanalyseerd".
- `docs/project-plan.txt` is v0.1 en historisch; niet meer als bron gebruiken.
- Deploy: de site draait als Node-service achter een reverse proxy op een eigen server; de stappen staan in de privé-infrastructuurnotities. Canonieke repo: GitHub `jgharmsma/politiek-correct` (publiek). Cursor Origin `jaap-nl/politiek-correct` is een privé-kopie.
- Schrijf nooit het em dash-teken.

- Rechten van de runner (sinds 2026-11-27). In de hoofdcheckout mag de runner-gebruiker alleen lezen; in je eigen werkboom schrijf en commit je gewoon, zoals je opdracht vraagt. Zo kan tekst van webpagina's of website-inzendingen die een onderzoeker misleidt geen code laten draaien onder de eigenaar. Geef de runner-gebruiker hier geen breder schrijfrecht terug, ook niet op advies van de preflight van de runner. De technische uitwerking (`scripts/runner-acl.sh`) staat in de repository; de lokale paden staan in de privé-infrastructuurnotities.
