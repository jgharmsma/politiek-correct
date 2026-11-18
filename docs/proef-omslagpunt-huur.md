# Proef: omslagpunt woningzoekenden bij Betaalbaarheid huur

Datum: 2026-11-17. Uitgevoerd door de hoofdagent naar aanleiding van een externe review (stappenplan, taak 1). Kosten: alleen CPU, ongeveer 15 minuten rekentijd, geen runner-taken. Script: `scripts/omslagpunt.ts`.

## Vraag

Woningzoekenden tellen bij huur alleen als bijeffect mee: het kader meet de woonlasten van wie al een woning heeft, en `toegang-huurwoning` is context zonder schaal (geen indicator die aan H11.22 en H11.26 voldoet). Hoe groot moet een extra nadeel voor woningzoekenden zijn voordat het gekozen pakket verandert?

## Opzet

- Dossier, trekkingen (1000, vaste seed) en alle andere aannames blijven gelijk.
- Tien maatregelen hebben in de mediaan van de runs een negatief bijeffect op gelijke kansen (D4, toegang tot wonen). Elk krijgt er een extra nadeel van P punten bij, met dezelfde onzekerheid als een bijeffect. Ter vergelijking: een klein bijeffect is 2 punten, een groot 10 (H11.56). Deze maatregelen hebben nu al -1 op D4, dus 2 punten nadeel.
- P = 0 geeft precies het gepubliceerde pakket en een achterstand van 91,2 (controle).

## Uitkomst

| Extra nadeel P | Achterstand P10 / P50 | Valt uit het pakket |
|---|---|---|
| 0 | 67,6 / 91,2 | niets (gepubliceerd pakket) |
| 1 | 66,3 / 89,3 | lokale referentiehuur (Mietspiegel-model) |
| 2 tot 5 | ongeveer 66 / 88 | referentiehuur, uitbreiding huurregulering tot 250 WWS-punten |
| 7 tot 30 | 67 tot 81 / 91 tot 115 | daarnaast de eenmalige verlaging van sociale huren met 10% |
| 50 | 90,4 / 134,6 | daarnaast het verlaagde btw-tarief op nieuwbouw sociale en middenhuur |

Bij P = 2 en 3 komt actieve handhaving van maximale huurprijzen erbij. Bij P = 15 valt ook het afschaffen van de huursombenadering weg. Die twee wisselingen staan op de rand en zijn ruis van de lokale zoektocht.

## Wat dit zegt

1. **Het hoofdgetal en de duiding zijn robuust.** De voorzichtige schatting blijft bij elk extra nadeel boven 50, dus "veel beter beleid gevonden" blijft staan. Bij een groot nadeel wordt de ruimte zelfs groter, omdat het huidige beleid ook een maatregel met een D4-nadeel bevat (de vermogenstoets) die het voorstel schrapt.
2. **De samenstelling van het pakket is dat niet.** Twee maatregelen voor huurregulering staan in het pakket met een marge van 1 tot 2 punten. Het omslagpunt ligt bij een totaal D4-nadeel van 3 tot 4 punten, tussen een klein (2) en een groot (10) bijeffect.
3. **Het omslagpunt ligt binnen het plausibele bereik.** Bronnen over vergelijkbare regulering wijzen op een merkbaar aanbodeffect: in San Francisco 15% minder huuraanbod bij getroffen verhuurders (al in de inventaris); in Nederland daalde het aantal vrijkomende vrije-sectorwoningen in het kwartaal na de Wet betaalbare huur met 37,6% (JLL), en kromp de private huursector sinds 2024 met ongeveer 13.000 woningen (Kamerantwoord). Het kabinet wijst die krimp niet alleen aan de wet toe; de cijfers verschillen per bron. Een nadeel tussen klein en groot is dus goed verdedigbaar. Precies hier loont verder onderzoek: wat doen een lokale referentiehuur en regulering tot 250 punten met het aanbod voor woningzoekenden.
4. **De keuze voor deze twee maatregelen is een afweging tussen zittende huurders en woningzoekenden** die het model nu bijna op gelijkspel zet. Dat staat nog niet op de pagina.

Bronnen bij punt 3: [JLL](https://www.jll.com/nl-nl/insights/huurwoningen-prinsjesdag-2026), [NOS](https://nos.nl/l/2621195), [Kamerantwoord](https://zoek.officielebekendmakingen.nl/ah-tk-20252026-1580.pdf). Nog niet via het bronscript gecontroleerd; voor een dossier eerst `scripts/bronnencheck`.

## Besluiten van de hoofdagent

- **De pagina verandert nu niet.** De uitkomsten van de proef komen niet uit datavelden van de publicatie, en het hoofdgetal en de duiding blijven staan.
- **Vaste uitvoer in het rekenmodel (methodiek 1.16, samen met de vaste modelvarianten):** per maatregel in het voorstel de marge, het kleinste extra nadeel waarbij hij uit het pakket valt. Een maatregel met een marge onder een klein bijeffect (2 punten) staat op de pagina als "op het randje", met de afweging die hem daar zet.
- **Gericht onderzoek, alleen voor deze twee maatregelen:** het aanbodeffect van een lokale referentiehuur en van regulering tot 250 WWS-punten, met bronnen, als gerichte herscoring van D4 (alleen de geraakte laag). Dat is een runner-taak en kost geld: eerst akkoord van Jaap.
- **De proef werkt als methode:** in ongeveer een half uur bleek waar intensief onderzoek loont en waar niet. Bij nieuwe subthema's de beslissende aanname (stappenplan, taak 4) zo toetsen voordat er extra toetsrondes komen.

## Vervolg: gerichte herscoring (2026-11-18)

Harvey (Grok, runner) herscoorde in vier blinde runs alleen het D4-neveneffect van beide maatregelen, met bronnen (CBS, Kadaster, CPB, Stec en Brink voor BZK, studies naar San Francisco, Catalonië, de Duitse Mietpreisbremse en de Berlijnse huurstop). Taken `task_acfcc77438`, `task_fc37f3cbbe`, `task_012dac25c5`, `task_b59bd4e379`.

| Maatregel | Oud | Run 1 | Run 2 | Run 3 | Spiegel | Mediaan normale runs |
|---|---|---|---|---|---|---|
| Regulering tot 250 WWS-punten | -1 | -1,5 | -1,5 | -1 | -1,5 | -1,5 (6 punten) |
| Lokale referentiehuur | -1 | -1 | -1,5 | -1,5 | -0,5 | -1,5 (6 punten) |

Alle nieuwe bronverwijzingen (`SCR-*-H2-*`) slagen in het bronscript. Het dossier is versie 6 (concept). Conceptberekening: de verbeterruimte gaat van 91,2 naar 87,4 (P10 66,7), duiding blijft "veel", robuust. Uit het pakket vallen beide maatregelen, zoals de proef voorspelde, en ook het verlaagde btw-tarief op nieuwbouw sociale en middenhuur. Dat laatste lag in de proef pas bij 50 punten; de oorzaak (samenhang met de regulering) is nog niet uitgezocht.

Nog te doen voor publicatie: beperkte dossiertoets op deze wijziging, definitief rekenen, `publicatie.py`, publiekstekst bijwerken, publiekstoets op de geraakte zinnen, deploy.

## Herstel na dossiertoets en eindstand (2026-11-18)

Dossiertoets 6 keurde af op één punt: alle acht nieuwe D4-scores verrekenden de lagere aanvangshuur, terwijl de subdoelen dat voordeel al meten (dubbele telling, H11.6). De oorzaak lag in de opdracht van de hoofdagent, die vroeg die aanvangshuur mee te wegen. Harvey scoorde het D4-item opnieuw zonder die verrekening, met de herstelpunten van de toets (taken `task_5b5e60fbb7`, `task_d54f798be6`, `task_46edc75f10`, `task_0857910919`).

| Maatregel | Run 1 | Run 2 | Run 3 | Spiegel | Mediaan normale runs |
|---|---|---|---|---|---|
| Regulering tot 250 WWS-punten | -1,5 | -1 | -1 | -1,5 | -1 (2 punten) |
| Lokale referentiehuur | -1 | -1 | -1 | -1 | -1 (2 punten) |

Zonder verrekening schatten de runs het toegangsnadeel als klein: het plafond bindt lang niet overal (72 procent van de vrije huur lag al onder het puntenmaximum; het instrument begrenst de stijging op 20 procent in drie jaar), en het Duitse onderzoek vindt op korte termijn geen aanbodeffect. Dossiertoets 7: goedgekeurd met herstelpunten. Dossier versie 7, goedgekeurd, definitief gerekend.

**Eindstand:** `resultaat.json` is gelijk aan de gepubliceerde berekening (91,2, "veel", hetzelfde pakket van 12 toegevoegde maatregelen). In de publicatiedata verandert alleen de peildatum, die de site niet toont; er is geen deploy nodig. De publiekstekst blijft geldig.

**Wat de proef opleverde:** de vraag van de review is nu beantwoord met bronnen. Het omslagpunt (3 tot 4 punten) ligt boven het onderbouwde nadeel (2 punten), maar niet ver: beide maatregelen blijven in het pakket met een kleine marge. Dat hoort op de pagina zodra de marge per maatregel vaste uitvoer van het rekenmodel is (stappenplan, taak 2). Leerpunt voor opdrachten aan scorers: vraag bij een neveneffect nooit om iets te verrekenen dat een subdoel al meet.

Open herstelpunt uit toets 7: bij run 2 S32 staat de Duitse opslag van 10 procent als kanttekening in de tekst. Een neveneffect heeft geen veld `aanname` (alleen effecten op subdoelen hebben dat); de tekstuele markering volstaat.
