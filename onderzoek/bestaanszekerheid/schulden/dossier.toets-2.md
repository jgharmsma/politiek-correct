# Dossiertoets 2: schulden

Datum: 2026-11-27  
Getoetst: `dossier.json` versie 2 en `resultaat.json` concept, met beperkte reikwijdte volgens H11.47-48. Mechanische voorcheck: 0 fouten.

## Oordeel

**Afgekeurd.** Het blokkerende bronintegriteitspunt uit de vorige ronde is hersteld. De herberekende uitkomst is wel veranderd door nieuwe effectklassen in alleen de spiegelrun; die correctie voldoet niet aan H11.57.

## Blokkerende punten

1. **`scoring-spiegel.json`, maatregelen `S02`, `S03` en `S26`, effecten op `betalingsachterstand-lage-inkomens`; `dossier.json` en `resultaat.json`. Route: onderzoeker.** In deze versie kregen drie effecten in de spiegelrun de klasse `klein` en een aanname, terwijl dezelfde effecten in de vorige versie als 0 stonden; de overeenkomstige scoringsbestanden zijn niet mee gewijzigd. De herberekening verschuift de mediane achterstand van 2,7145 naar 2,6209, verandert `robuust` van `false` naar `true` en wijzigt het pakket in de schaalvariant P25-P75. H11.57 vereist dat een correctie van klasse blind voor de betreffende maatregel in alle runs wordt gescoord; zonder die controle verandert de uitkomst op een niet-methodische basis.

## Herstelpunten uit vorige toets

- **Opgelost:** `SCR-1-014` verwijst nu naar het specifieke Divosa-artikel over het CBS-dashboard. De passage “van 61% naar 66%” staat daar in de alinea “Zorgwekkende trend: schulden worden chronisch” en de vindplaats in de scoringsrun noemt die alinea.

## Uitkomstverschil

Het AI-voorstel in de hoofdvariant is gelijk gebleven. De uitsplitsing wijzigde van 1,3130 meetcijfers, 0,8862 kosten en 0,5153 bijeffecten (totaal 2,7145) naar 1,2647, 0,8984 en 0,4579 (totaal 2,6209). De marges wijzigden voor onder meer `m-preferentie-afschaffen` van 0,1141 naar 0,1920. De pakketwijziging in de schaalvariant en de omslag naar `robuust: true` tonen dat het niet alleen om afronding gaat.

De broncorrectie zelf kan deze rekenkundige verschuiving niet verklaren. In de commit is `scoring-spiegel.json` aangepast; de drie nieuwe klassen daar zijn de relevante gewijzigde invoer. De andere resultaatvelden zijn meegenomen in de vergelijking, zonder eigen varianten door te rekenen.

## Steekproef

- De herstelde Divosa-claim en vindplaats zijn nagegaan op de specifieke bronpagina; beide komen overeen.
- De spiegelrunwijzigingen voor `S02`, `S03` en `S26` zijn vergeleken met de drie normale runs. De ontbrekende/gewijzigde indicatieve klasse-invoer is niet in alle scoringsbestanden gelijkmatig hersteld.
- `voorstel`, `uitsplitsing`, `varianten`, `marges` en `waarschuwingen` zijn vergeleken. Geen nieuwe brede dossiercontrole uitgevoerd.

## Mechanische controle

`python3 scripts/voorcheck.py onderzoek/bestaanszekerheid/schulden`: 0 fouten, 680 signalen.

## Niet gecontroleerd

Geen nieuwe blinde scoring, herberekening of handmatige controle van overige claims. De toets blijft beperkt tot de vorige blokkade, de rekenkundige wijziging en de steekproef hierboven.
