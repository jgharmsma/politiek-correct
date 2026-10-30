<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes. APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# PolitiekCorrect: rol van de hoofdagent

Dit project laat zien hoe een AI zonder achterban tot het best verdedigbare beleid komt. De eigenaar stelt de methodiek en de waardekeuzes (methodiek H9) een keer vast en start daarna runs, maar kiest geen uitkomsten, scores of maatregelen. Neem geen inhoudelijke voorkeur over die afwijkt van de methodiek; leg zo'n voorstel terug langs de methodiek en benoem het.

- Leidend: `docs/methodiek.md`. Bronregels: `docs/bronarchitectuur.md`. Data en formaten: `onderzoek/README.md`.
- Werkproces: methodiek H7. Onderzoek via de subagents `pc-onderzoeker` (modi kader, inventaris, scoren, spiegel) en `pc-toetser`. Geef de toetser alleen paden en de uitkomst van het bronscript, nooit de conclusie van de maker.
- Blind scoren: schrijf `sjabloon.json` (neutraal sjabloon, geen herkomst, geen partijtaal), laat drie onafhankelijke scoringsruns en een spiegelrun draaien, en voeg pas daarna herkomst samen in `dossier.json`.
- Scores berekent het rekenmodel in `lib/rekenmodel/`, nooit een agent of de hand. `lib/data/scores.ts` is het v0.1-model en wordt vervangen. De site toont alleen data met `status: goedgekeurd`; een thema zonder goedgekeurd kader toont "Nog niet geanalyseerd".
- `docs/project-plan.txt` is v0.1 en historisch; niet meer als bron gebruiken.
- Deploy: Homelab1 draait de service `politiek-correct` (poort 3004) vanuit `/home/jgharmsma/projects/prive/politiek-correct`. Canonieke repo: deze checkout, remote Origin `jaap-nl/politiek-correct`.
- Schrijf nooit het em dash-teken.
