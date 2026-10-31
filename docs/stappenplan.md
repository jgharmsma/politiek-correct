# Stappenplan PolitiekCorrect

Stand: 2026-10-31. Werkverdeling: Harvey (Grok 4.7, Specialist Runner) doet onderzoek, de toetser (Claude) controleert, de hoofdagent (Claude) regisseert, rekent en bouwt de site. De eigenaar stelt waardekeuzes vast en kiest geen uitkomsten.

## Fase 1: kaders voor alle thema's (loopt)

Per thema: subthema's, meetbare subdoelen, Europese schaal, basislijn 2030/2035, groepsindeling. Daarna bronscript en toetser. Na goedkeuring is de score "Nu" bekend en volgt de volgorde van de dossiers uit methodiek H3.

| Thema | Kader | Runner-taak | Toets |
|---|---|---|---|
| Wonen | herstelronde 1 klaar | task_20ecf0af0c | ronde 2 loopt |
| Bestaanszekerheid | loopt | task_b75428a488 | |
| Economie | loopt | task_38c5c4350e | |
| Zorg | loopt | task_ff4fc3c387 | |
| Onderwijs | loopt | task_71136ad463 | |
| Jeugd en gezin | wachtrij (start zodra Grok vrij is) | nieuw ID volgt | |
| Klimaat en energie | loopt | task_2ff7da52c5 | |
| Landbouw en natuur | loopt | task_9b1c4e546c | |
| Mobiliteit | wachtrij (start zodra Grok vrij is) | nieuw ID volgt | |
| Veiligheid | wachtrij (start zodra Grok vrij is) | nieuw ID volgt | |
| Migratie | wachtrij (start zodra Grok vrij is) | nieuw ID volgt | |
| Europa en defensie | wachtrij (start zodra Grok vrij is) | nieuw ID volgt | |
| Digitalisering | wachtrij (start zodra Grok vrij is) | nieuw ID volgt | |
| Democratie | wachtrij (start zodra Grok vrij is) | nieuw ID volgt | |

## Fase 2: pilot Wonen, betaalbaarheid huur

1. Kader-subthema goedgekeurd door toetser.
2. Inventaris (klaar, 42 maatregelen) en neutraal sjabloon (klaar).
3. Blind scoren: drie runs plus spiegelrun door Harvey, **zonder toegang tot de repo** (sjabloon en subdoelen in de opdracht, neutrale ID's).
4. Dossier samenvoegen, bronscript, toetser.
5. Rekenmodel draaien, uitkomst en gevoeligheid bespreken met de eigenaar.
6. Pilotcriterium (architectuurreview): is de spreiding tussen runs kleiner dan de verschillen die we willen publiceren? Zo nee: methode aanscherpen voordat we opschalen.

## Fase 3: publicatielaag

1. Site leest data uit `onderzoek/` (alleen `goedgekeurd`), in plaats van handmatige data.
2. Themapagina volgens methodiek H10: laag 1 (score en verschil), laag 2 (gewone taal: wie wint, wie levert in, kosten), laag 3 (dossier, bronnen, toetsrapporten, berekening).
3. Methodiekpagina herschrijven in gewone taal voor v1.1; v0.1-proefpagina verwijderen zodra Wonen gepubliceerd is.
4. Publiekstekst door de toetser.

## Fase 4: opschalen

Per thema, in de volgorde uit methodiek H3: inventaris en blind scoren per subthema via Harvey (parallel), toetsen, rekenen, publiceren. Begrotingsoverzicht over thema's heen zodra er meer dan één thema is doorgerekend.

## Besluiten van de eigenaar (open)

- Vaststellen v1.2-concept: H9.10 (prijs van geld) en H9.11 (laagste inkomensgroep altijd kwetsbaar), plus de uitwerking in H11.
- Model van de toetser bij kaders: Opus (huidig) of Sonnet om kosten te sparen. Dossiers en publiekstekst blijven Opus.

## Later

- Actuele beleidsmonitor (`docs/actuele-beleidsmonitor.md`).
- Tweede scorer van een derde modelfamilie (methodiek 8.8).
