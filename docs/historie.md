# Historie tot en met 2026-11-10

Archief van het oude `docs/stappenplan.md` (tot en met de start van de 1.14-ronde Wonen). Alleen naslag; de actuele stand en de volgende taken staan in `docs/stappenplan.md`. Verouderde aanwijzingen hieronder (rollen, wachtrijen, volgende stappen) gelden niet meer.


Laatst bijgewerkt: 2026-10-31 (eind middag). Dit document is het startpunt voor elke nieuwe sessie: wat het project is, wat er gedaan is, wat er loopt en wat de volgende stap is. Werk het bij aan het eind van elke sessie.

## In het kort

PolitiekCorrect laat zien hoe een AI zonder achterban tot het best verdedigbare beleid komt, en vergelijkt dat met het huidige kabinetsbeleid. De eigenaar (Jaap) stelt de methodiek en waardekeuzes vast en zet runs aan, maar kiest geen uitkomsten.

| Rol | Wie | Waar |
|---|---|---|
| Hoofdagent | Claude (Opus) in een sessie in deze map | regie, rekenmodel, site, samenvoegen |
| Onderzoeker | Harvey, Grok 4.7, via de Specialist Runner | `.claude/agents/pc-onderzoeker.md` |
| Toetser | GPT-6.1 Sol (OpenAI) via Codex als runner-taak (zie `AGENTS.md`); GPT-5.6 Sol via Cursor en Claude als reserve | `.claude/agents/pc-toetser.md` |
| Bronscript | code | `npm run bronnencheck -- <thema> [bestand]` |
| Rekenmodel | code | `lib/rekenmodel/`, `npm test`, `npm run reken -- <thema>` |

## Waar staat wat

| Wat | Waar |
|---|---|
| Regels voor de hoofdagent | `AGENTS.md` |
| Methodiek (leidend, v1.4 vastgesteld) | `docs/methodiek.md`; uitwerking in hoofdstuk 11, waardekeuzes in hoofdstuk 9 |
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

Controleer altijd eerst: `scripts/runner.sh status`. Wachtrij van deze ronde: `onderzoek/runner/2026-10-31-ronde.jsonl` (log: `onderzoek/runner/doorstuur.log`).

| Thema | Stand | Lopende taak | Daarna |
|---|---|---|---|
| Wonen | **kaderversie 3 goedgekeurd**: betaalbaarheid-huur (pilot; toegang = kennislacune) en woningbouw-aanbod (nieuwe versie); drie andere subthema's niet gepubliceerd | geen (pilot: dossiertoets afgekeurd, zie Pilotevaluatie) | herstel dossier pilot; daarna inventaris voor woningbouw-aanbod |
| Bestaanszekerheid | **goedgekeurd**: minimuminkomen-armoede, schulden, aow-ouderen | geen | inventaris per goedgekeurd subthema |
| Zorg | **goedgekeurd**: toegankelijkheid-wachttijden, kosten-eigen-risico | geen | inventaris per goedgekeurd subthema |
| Economie | belastingstelsel-lastendruk goedgekeurd; herstelronde 2 klaar | toets ronde 3, laatste (GPT) | |
| Klimaat en energie | energierekening goedgekeurd; herstelronde 2 klaar (terugvalregel) | toets ronde 3, laatste (GPT) | |
| Onderwijs | herstelronde 2 klaar (terugvalregel) | toets ronde 3, laatste (GPT) | |
| Landbouw en natuur | herstelronde 2 klaar | toets ronde 3, laatste (GPT) | |
| Jeugd en gezin | toets ronde 1: armoede-kinderen goedgekeurd, kinderopvang afgekeurd, twee subthema's concept | geen | herstel kinderopvang: tweede meetellend subdoel en ouders/verzorgers zichtbaar maken |
| Overige zes thema's | nog niet gestart | | starten zodra de hertoetsen goed zijn; opdrachten in `onderzoek/runner/later-zeven-kaders-v1.1.jsonl` eerst bijwerken naar v1.4 en Jeugd eruit |

Wachtrij van deze toetsronde: `onderzoek/runner/2026-10-31-toetsen-2.jsonl`.

**Let op bij samenvoegen:** de kostensubdoel-tekst is in alle kaders door de hoofdagent naar v1.4 gezet (H11.39). Taken die eerder startten, kunnen die tekst terugzetten; draai na het samenvoegen het stukje uit commit "Kostensubdoel in alle kaders volgens v1.4" opnieuw.

**Na elke taak:** branch samenvoegen (alleen `onderzoek/<thema>/`), bronscript, en bij een onderzoekstaak de toets als runner-taak met GPT (zie de toets-regels in de wachtrij hierboven als voorbeeld). Toetsrapporten van GPT komen als commit op de taakbranch mee.

## Pilotevaluatie (2026-10-31)

De keten werkt van begin tot eind: blinde repo, drie runs, spiegelrun, dossier, bronscript (104/105), rekenmodel. De uitkomst is nog niet publiceerbaar:

1. **Alle effecten zijn indicatief** (geen enkele kwantitatieve of afgeleide schatting). Met de voorzichtige keuze (20e percentiel) wint dan niets van het huidige beleid. Volgende ronde: scorer eerst afgeleide effecten laten zoeken voor de belangrijkste maatregelen (o.a. CPB/PBL Kansrijk woonbeleid, IBO Huursector).
2. **Toegangssubdoel is leeg** (geen schaal, geen waarde), dus telt niet mee; de scheefheid naar regulering bestaat dus nog. Opnieuw data zoeken of als kennislacune op de site melden.
3. **12 van 40 maatregelen zonder maatschappelijke kosten** (op 0 gezet).
4. **Overeenstemming tussen runs:** richting gelijk in 56 van 80 cellen, tegengesteld in 1.
5. **Spiegelrun:** de politieke woordkeus veranderde de beoordeling in 3 van 8 cellen (o.a. uitbreiding huurregulering naar 250 punten: +2/+2/0 neutraal, -1 in rechtse woordkeus). Het rekenmodel neemt de spiegel nog niet mee als onzekerheid (methodiek 8.4 vraagt dat wel).

**Pilotronde 2 loopt automatisch:** `scripts/pilot-ronde2.sh` (log `onderzoek/runner/pilot-ronde2.log`) wacht op de inventaristoets en doet daarna zelf sjabloon (Codex), lekcontrole, blinde repo, vier runs (Grok), dossier en `npm run reken`. Bij een onverwachte uitkomst stopt het met "GESTOPT" in de log; ronde 1 staat in `onderzoek/wonen/betaalbaarheid-huur/ronde-1/`. Het script draait in de sessie die het startte en stopt als die sessie stopt. Opnieuw starten begint vooraan; bekijk bij een onderbreking eerst de log en `scripts/runner.sh status`, en voer de resterende stappen zo nodig met de hand uit.

**Pilotronde 2 (voorbereiding):**
1. Klaar: rekenmodel neemt de spiegelrun mee als onzekerheid (H11.40); scorer zoekt eerst gekwantificeerde effecten (H11.41, `pc-onderzoeker.md`).
2. Loopt (Harvey, `onderzoek/runner/2026-10-31-pilot-ronde2-voorbereiding.jsonl`): toegangsdata voor kaderversie 3, en ontbrekende kosten van twaalf maatregelen.
3. Daarna: toets kader v3 en inventaris (Codex); sjabloon opnieuw genereren (Codex, zoals `2026-10-31-pilot-sjabloon.jsonl`) en controleren op lekken; blinde repo bijwerken (sjabloon, kader-subthema, methodiek, OPDRACHT.md uit de nieuwe `pc-onderzoeker.md`); drie runs plus spiegel opnieuw; dossier samenstellen (script zoals in commit "Pilot betaalbaarheid-huur: drie blinde runs"); `npm run reken -- wonen --concept`.

**Woningbouw en aanbod (nieuwe kaderversie, loopt):** de kern van het woondebat ontbrak in de pilot. Harvey maakt een nieuwe versie in `onderzoek/wonen/woningbouw-aanbod/` (`kader-subthema.json`, `.md`, `bronnen-kader.json`), apart van `kader.json` om botsingen met de pilottaak te voorkomen. Daarna voegt de hoofdagent het subthema-object in `onderzoek/wonen/kader.json` in, en volgen bronscript en toets (Codex). Zonder woningbouw geen themascore voor Wonen.

**Les (2026-10-31):** een kader begint voortaan met een verkenning van het debat (planbureaus, monitors, Kamerbrieven), zodat de kern van het debat gemeten wordt en niet alleen wat makkelijk meetbaar is (`pc-onderzoeker.md`). Aanleiding: een vergelijking met een Perplexity-antwoord liet zien dat woningbouw, de kern van het woondebat, in de pilot ontbrak.

**Pilotronde 2, uitkomst (concept, 2026-10-31 17:30):** ~40% van de effecten nu afgeleid uit bronnen (ronde 1: 0%). Met alleen de 10 vooraf samengestelde pakketten won niets (beste verwacht +1,2). Na toevoeging van lokaal zoeken (H11.42; 430 pakketten bekeken): **beleidsscore 77 (70-84)**, AI-voorstel 43 tegenover huidig beleid 36, verschil aantoonbaar, **niet robuust**. Voorstel: 8 maatregelen erbij (o.a. normhuur in huurtoeslag, huurverhoging max. laagste van loon/inflatie, tijdelijke contracten 5-7 jaar, huurverlaging bij slecht label, huurtoeslag voor kamers, hogere inkomensgrens sociale huur, WOZ-cap los, hogere grens passend toewijzen), 4 eraf (verplichte inkomensafhankelijke huurverhoging, lagere overdrachtsbelasting beleggers, vermogenstoets, WWS-optimalisatie).
Stand 18:00: controle met nieuwe trekkingen ok (voorzichtig +18,4), robuust op richting (overlap 0,61-0,71), **bewijs zwak (21% gekwantificeerd)**: onder de drempel van v1.5 dus nog geen publiceerbare score. v1.5 is vastgesteld.

Stand avond 31-10: **ijkpunt planbureaus** klaar (`ijkpunt.md`, bronscript 38/38 ok). Overeenstemming ja: normhuur, tijdelijke contracten 5 jaar, huurtoeslag kamers. Nee: WOZ-cap loslaten, ovb beleggers 7% schrappen, Wbh-optimalisatie schrappen. Gemengd: passend toewijzen hoger, huurverhoging laagste loon/inflatie, inkomensgrens sociale huur hoger, iah schrappen. Onbekend: huurverlaging slecht label, vermogenstoets. Die afwijkingen vragen uitleg (uitlegplicht v1.5) of herziening.

**Dossiertoets ronde 1 (Codex): afgekeurd** (`dossier.toets.md`; getoetst tegen v1.4). Herstelplan per punt:
1. Onbekende maatschappelijke kosten staan als zekere 0 in het dossier. Rekenmodel moet `kostenOnbekend` meenemen (hoofdagent: brede band of uitsluiten van pakket; eerst regel bepalen). Isolatie-maatregel heeft private kosten.
2. Afleidingen met parameters die niet uit de bron volgen (S01, S07, S14 run 1; S07 run 3 dichtheid 1,5 vs 0,65). Herstel door Harvey in blinde repo: parameter onderbouwen of indicatief.
3. Spiegel S08: omkering -18,5% moet 0,185/(1-0,185) zijn. Herstel spiegelrun (Harvey). Bronscript vindt dezelfde EIB-waarde ook niet eenduidig (12 meldingen).
4. Dossier mist dekking en instrumentvelden; S03 (1,3 mld) zonder betalers in de mediaan; groep particuliere-verhuurders niet in kader. Hoofdagent: dossieropbouw uit sjabloon aanvullen; incidentie van dekking door Harvey.
5. Overlap S12/S40 in toegang (D4) dubbel geteld; rekenmodel past overlap niet toe op neveneffecten. Hoofdagent: overlap ook op neveneffecten of S12 en S40 vervangend.
6. Robuustheid: opgelost door v1.5 (H11.43); H6.3 verwijst nu naar H11.43.
7. Bronscript: opgelost. Herkent nu ID's als SCR-1-002 en slaat archiefmappen `ronde-N/` over. Over de vier scoringsbestanden: 1.889 verwijzingen, 1.877 ok, 12 niet eenduidig (allemaal EIB -18,5%, zie punt 3).
Daarna: herberekenen, dossiertoets ronde 2.

**Besluit eigenaar 31-10 (avond):** keuze C voor onbekende kosten (eerst zoeken, dan realistisch schatten met ruime band, pas onbekend als zelfs de orde van grootte ontbreekt), en een eerste thema mét score uitwerken. Zorg: methodiek niet zo streng dat er nooit een score komt. Daarom **v1.6-concept (werkbaarheid)** in `docs/methodiek.md`, wacht op vaststelling. Na vaststelling: rekenmodel H11.45-46 en bewijslabel (aanname telt als indicatief), pc-onderzoeker en pc-toetser bijwerken, herstel pilot via Harvey (kosten zoeken/schatten, afleidingen, spiegel S08, dekking/incidentie), herberekenen, dossiertoets ronde 2, proefpagina met score. Daarna woningbouw-aanbod voor de themascore Wonen.

**v1.6 vastgesteld (31-10, 21:30) en doorgevoerd:** rekenmodel (H11.45 overlap op neveneffecten, H11.46 kosten onbekend vast op huidig beleid, `aanname` telt als indicatief; 19 tests), pc-onderzoeker lessen 24-27, pc-toetser (afkeuren alleen om fouten), onderzoek/README.md (`kostenStatus`, `aanname`), site methodiek v1.6 live. Blinde repo: methodiek v1.6, OPDRACHT lessen 24-28, `herstel-{1,2,3,spiegel}.md`, actuele scoringsbestanden gekopieerd (commit 3f6d6ff).
**Loopt:** wachtrij `onderzoek/runner/2026-10-31-pilot-herstel-v16.jsonl` (vier herstelruns in de blinde repo plus kosten zoeken/schatten in de inventaris). Daarna (hoofdagent): taakbranches samenvoegen (blinde runs: bestanden overnemen naar `onderzoek/wonen/betaalbaarheid-huur/`), bronscript, dossier opnieuw opbouwen met `kostenStatus`, `dekking` en instrumentvelden uit het sjabloon (toetspunt 4; liefst als script), `npm run reken -- wonen --concept`, dossiertoets ronde 2 door Codex volgens v1.6.

**Stand 31-10 nacht:** herstel samengevoegd. Kosten: 29 met bron, 13 geschat, 0 onbekend. Effecten: 56 afgeleid, 106 afgeleid met aanname, 300 indicatief. Dossier v3 via `scripts/dossier.py` (met kostenStatus, dekking, instrumentvelden). Bronscript 2.123 verwijzingen ok op SCR-1-010 (handmatig ok) en WON-525 (site onbereikbaar) na; EIB-citaat in spiegelrun letterlijk gemaakt. Rekenmodel: **beleidsscore 78 (72-85), bewijs zwak (18%) = voorlopige score**, huidig 36 vs AI 44, controle voorzichtig +17,2, robuust (overlap 0,58-0,85), kosten +14 euro per huishouden per jaar, niemand netto negatief. Eerste toets hernoemd naar `dossier.toets-1.md`. **Loopt:** dossiertoets ronde 2 (Codex), wachtrij `onderzoek/runner/2026-10-31-pilot-dossiertoets-2.jsonl`. Bij goedkeuring: publiekstekst en proefpagina met voorlopige score; uitlegplicht ijkpunt (afwijkingen WOZ-cap, ovb, Wbh) in de publiekstekst.

**Dossiertoets 2 (Codex): afgekeurd** (`dossier.toets-2.md`). Alle zeven oude punten opgelost of vervallen; 13 kostenschattingen en aannames akkoord. Twee nieuwe blokkerende punten, beide fouten in het rekenmodel van de hoofdagent: (1) extra kwetsbare groep `particuliere-verhuurders` (kader extraIndeling, H11.34) werd niet beschermd; (2) overlapcorrectie op neveneffecten werkte op de netto som i.p.v. per uitkomstdoel. Beide hersteld met tests (21 tests). Herberekend: **voorlopig 80 (74-88)**, huidig 36 vs AI 41, bewijs zwak (19%), robuust (overlap 0,50-0,77), 8 pakketten uitgesloten omdat particuliere verhuurders er sterk op achteruitgaan. Methodiektitel naar v1.6. **Loopt:** dossiertoets ronde 3 = laatste herstelronde (H7 stap 5: maximaal twee herstelrondes), wachtrij `onderzoek/runner/2026-11-01-pilot-dossiertoets-3.jsonl`.

**Dossiertoets 3: goedgekeurd** (`dossier.toets-3.md`). Definitief berekend: **voorlopige beleidsscore 80 (74-88), bewijs zwak**. Sitedata via `scripts/publicatie.py wonen betaalbaarheid-huur` naar `lib/data/publicatie/`; proefpagina `app/proef/wonen-betaalbaarheid-huur/page.tsx` live op /proef/wonen-betaalbaarheid-huur (noindex, niet in menu of sitemap). Uitleg afwijkingen planbureaus (WOZ-cap, ovb, Wbh) in de pagina op basis van mediane neveneffecten. **Loopt:** toets publiekstekst (Codex), wachtrij `onderzoek/runner/2026-11-01-publiekstekst-toets.jsonl`. Open: ijkpunt kent het nieuwe voorstel nog niet volledig (inflatievolgend huurbeleid sociale huur niet vergeleken); eigenaar beoordeelt de proefpagina. Daarna: woningbouw-aanbod (inventaris, sjabloon, blind scoren) voor de themascore Wonen.

**Besluit eigenaar 1-11:** Wonen compleet maken in twee sporen. Wachtrij `onderzoek/runner/2026-11-01-wonen-compleet.jsonl`: (1) inventaris woningbouw-aanbod (Harvey, WON-1001+), daarna toets inventaris (Codex), sjabloon en sleutel (Codex), blinde repo voor dit subthema, 3 runs + spiegel, `scripts/dossier.py`, dossiertoets, reken, `scripts/publicatie.py`, publiekstekst; (2) nieuwe kaderversie voor koopmarkt-starters (WON-1101+), verduurzaming-woningvoorraad (WON-1201+) en dakloosheid-sociale-huur (WON-1301+) in `onderzoek/wonen/<id>/kader-subthema.*`, daarna kadertoets (Codex) en bij goedkeuring opnemen in kader.json. Themascore = gemiddelde van de subthema's (4.3); ontbrekende subthema's worden op de site benoemd.

**Stand 2-11:** alle vier Harvey-taken klaar en samengevoegd; bronscript ok voor alle nieuwe bestanden (4704/4712, de 8 meldingen zijn bekend en betreffen oudere bestanden). Publiekstoets huur ronde 2 afgekeurd op drie onvolledige maatregelteksten (normhuur, vermogenstoets, puntenstelsel); voorgestelde teksten overgenomen en live gezet. **Loopt bij Codex** (`onderzoek/runner/2026-11-02-wonen-toetsen.jsonl`): toets inventaris woningbouw-aanbod, toetsen van de drie nieuwe subthemakaders (rapport en status in de eigen map, de hoofdagent neemt goedgekeurde subthema's over in kader.json) en publiekstoets huur ronde 3 (laatste ronde).

**Uitslag toetsen ronde 1 (2-11):** inventaris woningbouw afgekeurd (5 punten: bestaand beleid en bedragen, PvdD-instrumenten, uitvoeringskosten grondwaardebelasting, planbaten, JA21-kosten); koopmarkt afgekeurd op één omschrijving (startersvrijstelling), door de hoofdagent hersteld; verduurzaming afgekeurd (begrenzing trend 2035, toerekenregel met Klimaat). Toets dakloosheid wordt door het doorstuurscript opnieuw ingediend. **Loopt** (`onderzoek/runner/2026-11-02-wonen-herstel-1.jsonl`): herstel woningbouw-inventaris en verduurzaming door Harvey, hertoets koopmarkt door Codex.

**Ronde 2 (2-11):** koopmarkt-starters **goedgekeurd** (nog overnemen in kader.json, daarna inventaris en scoring); publiekstekst huur **goedgekeurd** (ronde 3); dakloosheid afgekeurd op één punt (huisuitzettingsreeks Aedes ten onrechte afgewezen), herstel bij Harvey (`2026-11-02-dakloosheid-herstel-1.jsonl`). Doorstuurscript wacht nu per leverancier op een vrij slot (Codex max 3, Cursor/Harvey max 6).

**Herstel ronde 1 klaar (2-11):** samengevoegd, bronscript ok (4854/4858, 4 bekende niet-leesbare CBS-URL's). Koopmarkt-starters overgenomen in kader.json en kader.md (status nu: huur, woningbouw en koopmarkt goedgekeurd). **Loopt** (`2026-11-02-wonen-ronde-2.jsonl`): inventaris koopmarkt-starters (Harvey, WON-1401+), hertoets inventaris woningbouw, hertoets kaders verduurzaming en dakloosheid (Codex).

**Ronde 2 uitslag (2-11):** alle drie opnieuw afgekeurd op kleine, echte fouten: woningbouw-inventaris 4 boekingsfouten (restant realisatiestimulans 2030, JA21 dubbele aftrek, uitvoering Duitse variant, uitvoering in budgettair saldo grondheffingen); verduurzaming: verschoven productie-uitstoot zonder boekingsplaats (route: D7-neveneffect); dakloosheid: H11.36 niet toegepast op Aedes-voorbehoud (route: schaal null + lacune). Inventaris koopmarkt klaar (40 maatregelen, 27 bron, 13 onbekend, 0 geschat), bronscript 4996/5000 ok. **Loopt** (`2026-11-02-wonen-herstel-2.jsonl`): laatste herstelronde (2 van 2) voor de drie door Harvey, toets inventaris koopmarkt door Codex.

**Herstelronde 2 klaar (2-11):** samengevoegd, bronscript 5007/5011 ok. Inventaris koopmarkt ronde 1 afgekeurd (5 punten: huidig/aangekondigd beleid, ontbrekende partijvarianten, Volt-fiches, fiscale uitvoeringskosten op nul, kostenzoektocht niet uitgeput). Terugkerend patroon (ook bij woningbouw) vastgelegd als lessen 28-30 in pc-onderzoeker.md. **Loopt** (`2026-11-02-wonen-ronde-3.jsonl`): laatste toetsen (ronde 3) woningbouw-inventaris, verduurzaming en dakloosheid (Codex); herstel inventaris koopmarkt (Harvey).

**Ronde 3 (2-11): alle vijf subthemakaders van Wonen goedgekeurd** en in kader.json/kader.md opgenomen; inventaris woningbouw-aanbod goedgekeurd. Codex had tot 13:14 geen tegoed; besluit eigenaar: werk dat anders naar Codex gaat mag naar een Claude Sonnet-subagent (één tegelijk). **Loopt:** sjabloon, sleutel en spiegel woningbouw (Sonnet-subagent); inventarissen verduurzaming (WON-1501+) en dakloosheid (WON-1601+) en herstel inventaris koopmarkt (Harvey, `2026-11-02-wonen-inventarissen.jsonl`). Daarna voor woningbouw: blinde repo vullen, drie runs + spiegel (Harvey).

**Stand 2-11 middag:** sjabloon, sleutel en spiegel woningbouw klaar (Sonnet, 60 maatregelen). Herstel inventaris koopmarkt samengevoegd; toets ronde 2 door Sonnet-subagent: **goedgekeurd** (`koopmarkt-starters/inventaris.toets-2.md`). Inventarissen verduurzaming (49 maatregelen) en dakloosheid (32) samengevoegd; bronnencheck wonen: alle verwijzingen ok behalve de 4 bekende CBS-portaalmeldingen. Blinde repo gevuld voor woningbouw (vorige ronde onder tag `archief/betaalbaarheid-huur`). Mission Control toont nu het AI-model per live taak. **Loopt:** blind scoren woningbouw run 1-3 + spiegel (Harvey, `2026-11-02-woningbouw-blind-scoren.jsonl`); toets inventaris verduurzaming en dakloosheid ronde 1 (Codex weer beschikbaar, `2026-11-02-wonen-inventaris-toetsen.jsonl`). **Volgende:** koopmarkt sjabloon/sleutel/spiegel; woningbouw dossier, dossiertoets, reken en publicatie na de runs.

**Methodiek v1.7 vastgesteld (2-11).** Aanleiding: veel afkeuringen bij inventarissen die de uitkomst niet konden veranderen. Nieuw: blokkerend alleen bij integriteit of materiële fout (H11.47), herstelpunten zonder nieuwe toetsronde en hertoets alleen op de vorige punten (H11.48), volledige kostencontrole bij de beslissende maatregelen in de dossiertoets (H11.49), kosten `onbekend` alleen bij onbekend volume (4.4). Toetser- en onderzoekerinstructies en de blinde repo bijgewerkt. Analyse in `docs/voorstel-methodiek-1.7.md`. Ook: blinde runs woningbouw klaar, dossier v1 samengesteld (60 maatregelen, kosten 28 bron, 5 geschat, 27 onbekend); bronnencheck zoekt scoringsbronnen voortaan per subthema. Inventarissen verduurzaming en dakloosheid in ronde 1 afgekeurd (vijf punten elk); **loopt:** herstelronde 1 voor beide (Harvey). Hertoetsen volgen v1.7. **Volgende:** dossiertoets woningbouw volgens v1.7 (eerst rekenen voor de lijst beslissende maatregelen), koopmarkt sjabloon.

**Methodiek v1.8 vastgesteld (2-11): ankerschaal.** Rekenen van woningbouw (concept) gaf beleidsscore 100 zonder wijziging: het woningtekort had geen schaal en telde niet mee. Bij dakloosheid tellen dakloze mensen, huisuitzettingen en zoektijd om dezelfde reden niet mee. Nieuw (4.2, H11.50): ankerschaal tussen optimum met bron en slechtste gemeten of verwachte waarde. Daarnaast een fout in het rekenmodel hersteld: een conflict tussen twee maatregelen die allebei huidig beleid zijn, sloot elk alternatief uit (6.2 regel 4; test toegevoegd; huurresultaat nagerekend en ongewijzigd). Proefberekening woningbouw met voorlopige ankerschaal (2 tot 4,9%): beleidsscore 92, voorstel schrapt envelop 7 mld, Wet regie en woningbouwimpuls en voegt CDA-planbatenbesteding toe, verschil niet aantoonbaar. Dit is een proef, geen uitkomst. **Loopt:** kaderherziening ankerschaal woningbouw en dakloosheid (Harvey, `2026-11-02-wonen-ankerschaal.jsonl`). **Daarna:** kadertoets, kader.json bijwerken, opnieuw rekenen, dossiertoets woningbouw (H11.49).

**Methodiek v1.9 vastgesteld (2-11): signaleringscheck** (7 stap 1, 8.9, H10, H11.51). Per thema vastleggen welke problemen mensen en betrokkenen van alle kanten zelf noemen en of het kader die ziet; breed gedragen probleem zonder koppeling is materieel voor de kadertoets; geen invloed op scores. Site: beleidsscore altijd naast de huidige situatie en 'wat mensen ervaren'. Nieuwe modus `signalering` voor de onderzoeker, controle 11 voor de toetser, formaat in `onderzoek/README.md`. **Loopt:** signaleringscheck wonen (Harvey, `2026-11-02-wonen-signalering.jsonl`), met de Perplexity-uitkomst van de eigenaar als startpunten om te controleren. **Daarna:** toets van de signalering samen met de kaderherzieningen; site-onderdelen 'huidige situatie' en 'wat mensen ervaren' bouwen.

**Stand 2-11 avond.** Inventarissen: alle vijf goedgekeurd (verduurzaming ronde 3, dakloosheid ronde 2). Kaders: woningbouw v5 (ankerschaal woningtekort 0-4,9%, natuurlijke ondergrens) en dakloosheid v2 (dakloze mensen 0 tot 85,8 duizend) goedgekeurd en in kader.json (versie 5). Sjabloon dakloosheid klaar (36 maatregelen, Sonnet). Signalering wonen: 27 problemen, ronde 1 afgekeurd (vocht/schimmel ontbreekt, vier brede problemen zonder kaderkoppeling); herstel loopt. Dossier woningbouw ronde 1 afgekeurd: zes punten, waarvan drie verwerkingsfouten in het rekenmodel en de kostenboeking die het schrappen van bouwsteun beloonden. **Methodiek v1.10 opgesteld, nog niet vastgesteld** (H11.52-53: overlap per effect één keer, conflict bij meerderheid van runs, dekkingseis, kosten op horizon), met drie tests; gevolg voor huur: beleidsscore 80 wordt 77, twee maatregelen erbij, live pagina nog op v1.6. Runner-les: een opdracht met 'Beoordeel' en 'Commit' zonder schrijfwerkwoord wordt automatisch als alleen-lezen review gerouteerd; controleer met goalLooksReviewOnly. **Loopt:** herstel blinde runs 1-3 en spiegel woningbouw, kosten op horizon en dekkingseis in de inventaris woningbouw, herstel signalering met kaderkoppelingen (Harvey). **Daarna:** dossier woningbouw opnieuw samenstellen, rekenen, dossiertoets ronde 2; blind scoren dakloosheid; huur herpubliceren na vaststelling v1.10.

**Stand 2-11 nacht: alle vijf dossiers Wonen goedgekeurd** (woningbouw ronde 3, koopmarkt ronde 3, dakloosheid ronde 2, verduurzaming ronde 3; huur eerder). Ijkpunt planbureaus klaar voor woningbouw (envelop gemengd, Wet regie nee), koopmarkt (richting renteaftrek ja, tempo en ovb-2% nee) en dakloosheid (beschermd wonen en urgentiewet nee); verduurzaming loopt. Codex zonder tegoed sinds ca. 18:30; toetsen door Sonnet-subagent (één tegelijk). Drie blinde werkmappen (politiek-correct-blind, -blind-2, -blind-3, ACL als de eerste). Rekenmodel en gereedschap na de toetsen aangepast (alles onder v1.10, met tests, 29 totaal): overlap per effect één keer, conflict bij meerderheid, dekkingseis, kosten op horizon, afschaffing gelijk aan schrappen (52d), variant vervangt huidig (52e), indicatief met ? telt 0 (was NaN, raakte ook live huur), bewijslabel telt alleen afgeleid uit variabele met bron op meetellende subdoelen, dossier.py waarschuwt bij ontbrekend groepseffect, bronnencheck per subthema en met afbreekstreepjes. Concept-uitkomsten: woningbouw 93 niet aantoonbaar; koopmarkt 67 aantoonbaar (renteaftrek en 8 andere fiscale regelingen schrappen), niet robuust; dakloosheid 82 niet aantoonbaar (schrapt beschermd wonen 2 mld en urgentiewet); verduurzaming 87 niet aantoonbaar, niet robuust; bewijslabel overal zwak. Huur herberekend 78 (live 80). **Wacht op eigenaar:** vaststelling v1.10; keuze bewijslabel (alles voorlopig); keuze over maatregelen waarvan het doel buiten het subthema ligt (beschermd wonen) en over overgangsschade (direct schrappen tegenover afbouwen); houdbaarheid D8 mechanisch uit budget. **Daarna:** publiekstekst per subthema met toets, themascore Wonen, herpublicatie huur.

**Stand 3-11: methodiek v1.10 vastgesteld door de eigenaar.** Ijkpunt verduurzaming klaar (48 bronnen ok): ISDE schrappen en thuisbatterijen toevoegen wijken af van de planbureaus (nee), isolatieprogramma, hybride-norm en SAH gemengd, huurkorting bij slecht label onbekend. Daarmee hebben alle vijf subthema's een goedgekeurd dossier en een ijkpunt. Bewijslabel: voorlopig publiceren (besluit eigenaar). Doel buiten het subthema: bevriezen (besluit eigenaar, uitwerking v1.11).

**Stand 3-11 middag: methodiek v1.11 vastgesteld** (besluiten eigenaar: voorlopig publiceren bij zwak bewijs, bevriezen bij doel buiten het subthema, afbouw bij schrappen). Rekenmodel: `doelBuitenSubthema` bevriest net als onbekende kosten (ook een variant die zo'n maatregel vervangt); `afbouw` laat een geschrapte regeling per horizon meetellen voor het nog niet afgebouwde deel (40% afgebouwd in 2030, 90% in 2035); harde regels op de eindstand; uitkomst krijgt `voorstel.afgebouwd` en `buitenBeoordeling`. 31 tests, QA-review Juno PASS met herstelpunten (verwerkt: variant van bevroren maatregel, jaren > 0, bron in typen, tekst verduidelijkt, SAH geen afbouw, Hillen-pad). Markeringen door de hoofdagent: beschermd wonen (buiten, thema zorg); afbouw bij renteaftrek, erfpacht-aftrek, Hillen en restschuld-aftrek. Concept onder v1.11: huur 78 (live nog 80, v1.6), woningbouw 93, koopmarkt 73 aantoonbaar (kiest nu de Volt-variant: renteaftrek in vier jaar afschaffen, die als eigen pad telt; erfpacht, Hillen en restschuld in 10 jaar afgebouwd), dakloosheid 90 (beschermd wonen blijft, schrapt urgentiewet), verduurzaming 87. **Open voor publicatie:** `scripts/publicatie.py` en de site moeten `afgebouwd` en `buitenBeoordeling` tonen (H11.54-55); de toetser controleert de markeringen bij de publicatietoets (twijfelgeval: Groningen-isolatie, deels regionale veiligheid). **Daarna:** publiekstekst per subthema met toets, themascore Wonen, herpublicatie huur.

**Stand 3-11 middag: Wonen gepubliceerd** (akkoord eigenaar; live op https://politiekcorrect.com/thema/wonen, deploy 3-11 12:22, back-up `~/backups/politiek-correct-20261103-122251.tar.gz` op Homelab1). Site: themapagina `app/thema/wonen/page.tsx` (themascore 84, gemiddelde van vijf subthema's, voorlopig) en subthemapagina `app/thema/wonen/[subthema]/page.tsx`, die `lib/data/publicatie/wonen-<subthema>.json` leest (scripts/publicatie.py, nu met afbouw, vervanging, buiten beoordeling, uitsplitsing en het veld `publiek` uit `onderzoek/wonen/<subthema>/publiek.json`; formaat in `onderzoek/README.md`). Proefpagina huur verwijderd; homepage, footer, sitemap, werkwijze en methodiekpagina (v1.11) bijgewerkt. Publiekstekst door Harvey, ingekort tot ongeveer 9.500 tekens; toetsen door Claude Sonnet (Codex zonder tegoed): koopmarkt en dakloosheid goedgekeurd in ronde 2, huur (toets-5), woningbouw en verduurzaming goedgekeurd in een gezamenlijke hertoets ronde 2. Ijkpunt aangevuld voor drie nieuwe maatregelen (huur twee keer gemengd, vierjarige afschaffing renteaftrek gemengd). Nieuw in het rekenmodel: `uitsplitsing` (achterstand uit meetcijfers, kosten en bijeffecten), 32 tests. **Bevinding voor de eigenaar:** in vier van vijf subthema's komt het grootste deel van de achterstand uit bijeffecten (huur 18 van 22, dakloosheid 10 van 10, verduurzaming 11 van 13, koopmarkt 15 van 27; woningbouw 4 van 7). De pagina's tonen dit. Methodiekvraag voor na Wonen: wegen bijeffecten (2 punten per stap, H11.6) niet te zwaar ten opzichte van de meetcijfers? **Open herstelpunten (niet blokkerend, H11.48):** telegramachtige zinnen in huur, woningbouw en verduurzaming; `dekking.eigen` in de dossiers wijkt af van de standaarddekking in de runs (koopmarkt, woningbouw); ijkpunt.json noemt beschermd wonen nog als geschrapt; instrumentzin urgentiewet in dossier breder dan gescoord; laag 1 toont nog geen positie in Europa in woorden (H10). Tegoed van de eigenaar is beperkt: geen nieuwe rondes gestart.

## Werkwijze per stap

1. **Runner-taak klaar:** `git diff --name-only main...task/<id>` (mag alleen `onderzoek/<thema>/` raken), dan `git merge --no-edit task/<id>`, push.
2. **Bronscript:** `npm run bronnencheck -- <thema> onderzoek/<thema>/kader.json`. Alles moet ok zijn.
3. **Toetser:** Claude-subagent (Sonnet voor kaders) met `.claude/agents/pc-toetser.md`, alleen paden en de uitkomst van het bronscript meegeven. Rapport in `kader.toets.md`, statussen in `kader.json`.
4. **Afgekeurd:** herstelronde via Harvey met het toetsrapport als opdracht. Maximaal twee herstelrondes; daarna wordt een subthema niet gepubliceerd.
5. **Structurele punten** die in meerdere kaders terugkomen: eerst methodiek of instructie aanpassen, dan pas nieuwe taken starten. Methodiekwijzigingen laat de eigenaar vaststellen.

## Waarom Wonen hoog scoort (analyse 2026-11-08)

Aanleiding: een externe beoordeling noemt het woonbeleid "matig tot zwak", terwijl Wonen een beleidsscore van 84 heeft. De situatie is in beide gelijk; de vraag was of de methode de score kunstmatig hoog houdt.

- **Beslisregel getoetst, niet de oorzaak.** Kiezen op het midden (P50) in plaats van de voorzichtige schatting (P20) verandert vier van vijf subthema's niet (koopmarkt 73 naar 64). Bijeffecten halveren (1 in plaats van 2 punten per stap) verhoogt de scores juist (huur 88, koopmarkt 81, woningbouw 95).
- **Oorzaak 1: bevroren maatregelen.** 70 van de 233 maatregelen hebben `kostenStatus` onbekend en blijven daardoor in de stand van het huidige beleid (H11.46). Bij woningbouw 27 van 60, waaronder de hefbomen uit het publieke debat: procedures versnellen, industrieel bouwen, grondbeleid, netcongestie, betaalmix. Verduurzaming 21 van 53, koopmarkt 11 van 43, dakloosheid 11 van 35, huur 0.
- **Oorzaak 2: alle effecten klein.** Bij woningbouw zijn 271 van de 275 gerichte indicatieve effecten "klein" (2% van de schaal), bij bevroren en vrije maatregelen gelijk. Geen enkele maatregel geldt als echte hefboom, dus geen alternatief komt ver van het huidige beleid af en de score blijft hoog. Ook is bij alle vijf subthema's 0% van de beslissende effecten gemeten of afgeleid.
- **Conclusie:** het gat zit in het onderzoek (kosten van de bevroren maatregelen, en afgeleide effecten in woningen of personen voor de grote hefbomen), niet in de strengheid. Een disclaimer lost het niet op.

**Uitkomst woningbouw (gepubliceerd 2026-11-09):** inventaris goedgekeurd na toets 5 (16 van 27 bevroren maatregelen kregen kosten, 2 nieuwe hefbomen), alle 62 maatregelen opnieuw blind gescoord, dossier v6 goedgekeurd na toets 6, publiekstekst na toets 4. Beleidsscore 93 werd 83 (77-88); Wonen 84 werd 82. Het voorstel schrapt de envelop van 1 miljard en het streven naar twee derde betaalbaar en voegt de stikstofgrens van 1 mol, een grondwaardebelasting en natuurinclusief bouwen toe. Het verschil komt nog steeds niet uit het woningtekort (meetcijfers 0, kosten 5,6, bijeffecten 11,6), is niet aantoonbaar en niet robuust; geen groep gaat erop vooruit. Dat maakt de methodiekvraag over het gewicht van bijeffecten (2 punten per stap) dringender: besluit van de eigenaar. Open: ijkpunt voor de vier nieuwe wijzigingen, herstelpunt run 3 S39, uitvoeringskosten procedures versnellen, volume werkgever- en onderwijshuisvesting, en dezelfde aanpak voor de andere vier subthema's.

**Vervolg, woningbouw eerst** (uitgevoerd):

1. Inventaris aanvullen door Harvey: kosten van de 27 bevroren maatregelen en hoogstens 8 ontbrekende hefbomen (financieringstekort, capaciteit gemeenten, netcongestie, stikstof en procedures, bouwcapaciteit). Opdracht: `onderzoek/runner/2026-11-08-woningbouw-hefbomen.jsonl`.
2. Toets van de inventaris (Sonnet-subagent), alleen de gewijzigde maatregelen.
3. Sjabloon bijwerken met de nieuwe kandidaten en de gewijzigde en nieuwe maatregelen opnieuw blind laten scoren (drie runs en een spiegelrun). In de blinde opdracht expliciet: een maatregel die het aantal woningen verandert, krijgt een afgeleid effect via extra woningen naar procentpunt tekort (voorraad ongeveer 8,2 miljoen, dus 1 procentpunt is ongeveer 82.000 woningen). Indicatief alleen als er aantoonbaar geen bron voor het aantal woningen is.
4. Dossier, bronscript, rekenen, en pas daarna publiceren. Gaat de score niet omlaag, dan is dat een uitkomst en geen fout.

## Volgende stappen

1. **Herstelrondes afronden** (hierboven) en hertoetsen.
2. **Jeugd en gezin** samenvoegen, toetsen en een herstelronde geven.
3. **Zes resterende kaders** starten zodra de hertoetsen laten zien dat de v1.2-instructie werkt: mobiliteit, veiligheid, migratie, Europa en defensie, digitalisering, democratie. De opdrachten in `onderzoek/runner/later-zeven-kaders-v1.1.jsonl` zijn van vóór v1.2: verwijs ze eerst naar H11 punten 1 tot en met 31 en lessen 1 tot en met 19, en haal Jeugd en gezin eruit.
4. **Pilot Wonen, betaalbaarheid huur.** Kader goedgekeurd, maar toegang voor woningzoekenden wordt nog niet gemeten, waardoor regulerende maatregelen structureel voordeel krijgen (toetsronde 3). Daarom eerst kaderversie 2: Harvey zoekt een toegangsindicator en voegt de groep particuliere verhuurders toe (`onderzoek/runner/2026-10-31-wonen-toegang.jsonl`, task_73bbd0707b), daarna bronscript en toets. Tegelijk herziet Harvey de kosten in de inventaris volgens methodiek v1.4 (velden `kosten` en `budgettair`, `onderzoek/runner/2026-10-31-pilot-kosten.jsonl`); daarna bronscript en toets van de inventaris (Opus). Vindt hij geen bruikbare indicator, dan wordt er gescoord met de verplichte melding op de site dat toegang niet is gemeten. Daarna:
   - Blind scoren: drie runs plus een spiegelrun door Harvey in een **aparte blinde repo** (`/data/jgharmsma/projects/politiek-correct-blind`: alleen sjabloon, kader-subthema, methodiek en OPDRACHT.md; geen herkomst). Sleutel S-nummer naar maatregel: `onderzoek/wonen/betaalbaarheid-huur/sjabloon-sleutel.json` (nooit naar de blinde repo kopiëren). Resultaten (`scoring-*.json`, `bronnen-scoring-*.json`) per taakbranch van de blinde repo overnemen naar `onderzoek/wonen/betaalbaarheid-huur/`.
   - Dossier samenvoegen, bronscript, toetser (Opus).
   - Rekenmodel draaien, uitkomst en gevoeligheid bespreken met de eigenaar.
   - Pilotcriterium: is de spreiding tussen runs kleiner dan de verschillen die we willen publiceren? Zo nee, eerst de methode aanscherpen.
5. **Publicatielaag:** site leest goedgekeurde data uit `onderzoek/`; themapagina met drie lagen (methodiek H10); v0.1-proefpagina weg zodra Wonen gepubliceerd is; publiekstekst door de toetser (Opus).
6. **Opschalen** per thema in de volgorde van methodiek H3.

## Besluiten

| Datum | Besluit |
|---|---|
| 2026-10-30 | Methodiek v1.1 vastgesteld |
| 2026-11-03 | Methodiek v1.10 vastgesteld (rekenregels H11.52-53, bewijs alleen uit variabele met bron, kosten op horizon) |
| 2026-11-03 | Bewijslabel: Wonen wordt gepubliceerd als voorlopige score bij zwak bewijs, met uitleg wat geschat is (methodiek 4.3 en H9.15, geen wijziging) |
| 2026-11-03 | Maatregel waarvan het doel grotendeels buiten het subthema ligt (zoals beschermd wonen) wordt bevroren in de stand van het huidige beleid, zoals bij onbekende kosten (H11.46); de site meldt dat hij buiten de beoordeling valt. Uitwerking in methodiek v1.11 |
| 2026-11-03 | Overgangsschade: een geschrapte regeling waarop mensen langlopende verplichtingen baseerden, wordt afgebouwd (standaard 10 jaar vanaf 2027). Methodiek v1.11 vastgesteld (6.2 regels 5-6, H9.16, H11.54-55) |
| 2026-10-31 | Onderzoeker draait als Harvey (Grok 4.7) in de Specialist Runner; `agent-exec` heeft ACL op deze repo |
| 2026-10-31 | Toetser: Sonnet voor kaders, Opus voor inventarissen, dossiers en publiekstekst |
| 2026-10-31 | Methodiek v1.2 vastgesteld (H11.1-31, waardekeuzes H9.10-12) |
| 2026-10-31 | Nieuwe kaders pas starten na hertoets van de eerste zes |
| 2026-10-31 | Codex-pool ingezet: toetser GPT-6.1 Sol via Codex met netwerk (runner-fix `df8da2b`, drop-in `codex-network.conf`) |
| 2026-10-31 | Toetser wordt GPT-5.6 Sol via Cursor (runner), wegens weinig Claude-tokens; levert een derde modelfamilie |
| 2026-10-31 | Methodiek v1.4 vastgesteld: kostensubdoel meet maatschappelijke kosten (belastingen, premies en toeslagen zijn overdrachten), terugvalregel bij ontbrekende verdelingsdata, H11.32-37 |
| 2026-10-31 | Methodiek v1.3 vastgesteld: hoofdgetal is de beleidsscore (afstand van huidig beleid tot het AI-voorstel); positie in Europa is context |

## Aandachtspunten

- **Runner niet overvragen:** maximaal 6 Grok-plekken, gedeeld met andere teams. Bij overvraag valt de runner terug op Codex of OpenRouter (per token betaald). `scripts/runner.sh doorstuur` voorkomt dat.
- **Max** krijgt na elke runner-taak een seintje en kan via Telegram rapporteren. Hij heeft tot nu toe niets aan de repo veranderd.
- **Mission Control** toont runner-taken niet als "geleverd": de hoofdagent voegt branches zelf samen.
- **Back-ups op Homelab1:** elke deploy maakt een tar van ongeveer 150 MB in `/home/cursor-admin/backups/`. Af en toe opruimen (alleen met akkoord).

## Later

- Actuele beleidsmonitor (`docs/actuele-beleidsmonitor.md`).
- Tweede scorer van een derde modelfamilie (methodiek 8.8).

## Methodiek v1.12: eerlijk schatten (vastgesteld 2026-11-09)

Aanleiding: woningbouw 83 terwijl het woningtekort 6 van 100 scoort. Oorzaken: 11 van 62 maatregelen bevroren (kosten onbekend), 608 van 1.120 geschatte effecten telden als nul (richting "?"), bijna alle overige "klein", en het verschil kwam vrijwel alleen uit bijeffecten. De eigenaar gaf aan dat methodiekkeuzes bij de hoofdagent liggen.

Vastgelegd in `docs/methodiek.md` (4.4, 5.1, 5.3, 6.1, H9.8, H9.17, H11.46-47, H11.56-59), rekenmodel, scripts en instructies; na review door Arlo aangevuld met gedeelde onzekerheid, onzekere richting, kosten in log-ruimte en een afgedwongen overgang.

- Presentatie v1.11.1 staat live: stand van zaken eerst, geen bewijslabel. De Wonen-pagina's melden dat de scores worden herzien en waarschijnlijk te gunstig zijn.
- **Geen mengvorm publiceren.** De nieuwe rekenregels op de oude dossiers geven hogere scores (Wonen ongeveer 90; `vn-v112` in de scratchpad), omdat bijeffecten niet meer domineren terwijl de oude dossiers nog bevroren en "?" bevatten. `reken.ts` markeert dat als `mengvorm` en `publicatie.py` weigert het.
- **Volgende stap (3):** woningbouw volledig opnieuw onder v1.12: inventaris met `methodiekVersie: "1.12"`, alle kosten geschat (ook de 11 bevroren), expertpakketten (IBO Bouwproductie, CPB/PBL Kansrijk woonbeleid, Rli, EIB) als kandidaat, klassen in eenheden via `scripts/klassen.py`, drie blinde runs en de spiegelrun opnieuw, toets, publicatie. Daarna huur, koopmarkt, verduurzaming en dakloosheid.

## Woningbouw onder 1.12 en 1.13 (gepubliceerd 2026-11-09)

- Inventaris toets 6, dossier toets 7 (afgekeurd: groepscitaten, S31, afbouw) en toets 8 (goedgekeurd), publiekstekst toets 5 (goedgekeurd), Sofie en Juno PASS. Live met back-up `~/backups/politiek-correct-20261109-213859.tar.gz` op Homelab1.
- Uitkomst: ruimte voor beter beleid 38 punten (30-46), "duidelijk beter beleid gevonden", vooral door lagere kosten (21), bijeffecten (11) en meetcijfers (5). Woningtekort 3,7 naar 3,4 procent (ongeveer 30.000 woningen), op de meetcijfers alleen niet aantoonbaar. Huurders met huurtoeslag -2 (niet kwetsbaar volgens het kader); laagste inkomens in twee van drie runs -2, mediaan -1.
- Methodiek 1.13: de ruimte voor beter beleid (som) is het hoofdgetal; geen themagetal voor Wonen zolang huur, koopmarkt, verduurzaming en dakloosheid op 1.11 staan.
- **Open:** dezelfde ronde voor huur, koopmarkt, verduurzaming en dakloosheid (inventaris onder 1.12, blinde runs, toetsen); herstelpunt spiegelrun (Wbi-zin en CPB 2017-citaat bij incidentie); ijkpunt voor de nieuwe wijzigingen; test dat de pakketkeuze gelijk blijft tussen som en gemiddelde.

**Overige Wonen-subthema's onder 1.12 (2026-11-10):** inventarissen van huur, koopmarkt, verduurzaming en dakloosheid herzien en goedgekeurd (huur toets 3, koopmarkt toets 4, verduurzaming toets 6, dakloosheid toets 4), met les 32 voor expertpakketten. Rekenmodel v1.13 aangevuld: `zelfdeAlsSchrappen` en `vervangt` mogen een lijst zijn, `conflicteertMet` uit de inventaris is een vast conflict, en elk pakket telt ook als aanvulling op huidig beleid (6.1). Proefberekening woningbouw met de nieuwe pakketregel: zelfde voorstel en zelfde achterstand (37,7), dus het gepubliceerde resultaat blijft geldig. Sjablonen bijgewerkt; blinde scoring (16 runs) loopt in `politiek-correct-blind` (huur), `-blind-2` (dakloosheid), `-blind-3` (koopmarkt) en `-blind-4` (verduurzaming, nieuw).
