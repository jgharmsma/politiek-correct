# Dossiertoets 3: schulden

Datum: 2026-11-27  
Getoetst: `dossier.json` versie 3 en `resultaat.json` concept. Beperkte hertoets van het blokkerende punt uit ronde 2 volgens H11.48 en H11.57.

## Oordeel

**Goedgekeurd.** Het blokkerende punt uit ronde 2 is opgelost. De blinde herscoring omvat alle vier runs en de nieuwe resultaatverschillen volgen uit de gewijzigde scores van S02, S03 en S26.

## Controle herstelpunt

De vier bestanden `scoring-1.json`, `scoring-2.json`, `scoring-3.json` en `scoring-spiegel.json` zijn bijgewerkt. Vergelijking met dossier versie 2 laat zien dat in elk bestand alleen de scoringsinvoer van S02, S03 en S26 wijzigde. Daarmee is de door H11.57 vereiste blinde herbeoordeling in alle runs uitgevoerd. De uitkomsten mogen per onafhankelijke run verschillen; gelijkheid is niet vereist.

## Resultaatvergelijking

Vergeleken met `resultaat.json` bij dossier versie 2 is het hoofdvoorstel gelijk gebleven, inclusief de maatregelkeuze. De score voor het AI-voorstel veranderde van 50,1148 naar 50,1088 en de mediane achterstand van 2,6209 naar 2,6365. De robuustheidsuitkomst veranderde van `true` naar `false`; ook het pakket in de P25-P75-schaalvariant wijzigde. De invoervergelijking toont geen wijzigingen buiten S02, S03 en S26 die deze herberekening kunnen verklaren. Deze uitkomstverschillen zijn dus uitsluitend het gevolg van de herstelde scoringsinvoer.

## Mechanische controle

`python3 scripts/voorcheck.py onderzoek/bestaanszekerheid/schulden`: 0 fouten, 680 signalen. De bestaande signalen vallen buiten de beperkte hertoets en zijn niet opnieuw beoordeeld.

Geen nieuwe brede dossiercontrole uitgevoerd. Geen nieuwe variant doorgerekend; de vergelijking gebruikt de gepubliceerde velden in `resultaat.json`.
