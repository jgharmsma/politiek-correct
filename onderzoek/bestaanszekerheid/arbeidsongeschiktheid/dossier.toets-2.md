# Hertoets dossier arbeidsongeschiktheid 2

Datum: 2026-11-27  
Getoetst: `dossier.json` versie 2 en `resultaat.json` concept. Beperkte hertoets van de blokkerende bevinding en steekproef van de herstelpunten uit `dossier.toets.md`, volgens H11.47-H11.48.

## Oordeel

**Afgekeurd.** De vereiste relatie bij `m-ao-einduitkering` is hersteld, maar de gewijzigde berekening is niet alleen aan die reparatie toe te schrijven: in versie 2 zijn ook vier andere kostenafhankelijkheden verwijderd, met gevolgen voor de uitkomst.

## Blokkerende punten

1. **`dossier.json`, `maatregelen[m-iva-afschaffen-nieuw].kostenAfhankelijkVan`, `maatregelen[m-taakherschikking].kostenAfhankelijkVan`, `maatregelen[m-terugvaloptie].kostenAfhankelijkVan` en `maatregelen[m-voorschot-geen-terugvordering].kostenAfhankelijkVan`; `resultaat.json`, `voorstel`, `uitsplitsing`, `varianten` en `marges`. Route: onderzoeker.** Deze vier relaties stonden in versie 1 en zijn in versie 2 verwijderd zonder dat dit bij het eerdere blokkerende punt hoorde; H11.60 laat afhankelijke kosten meewegen naar rato van aanwezigheid van het andere instrument, zodat deze wijzigingen de berekende kosten en mogelijk de pakketkeuze kunnen veranderen en de nieuwe uitkomst niet uitsluitend uit het herstel van de einduitkering volgt.

## Controle van de eerdere blokkade

De eerdere fout bij `m-ao-einduitkering` is hersteld: `dekking.vereist` noemt nu `m-reintegratie-eerst`, en `kostenAfhankelijkVan` is verwijderd. De einduitkering staat niet in het nieuwe `voorstel`; de vereiste re-integratiemaatregel staat er evenmin in, dus de einduitkering wordt niet los geselecteerd.

De uitkomstvelden laten een grote verandering zien: de kostenbijdrage in `uitsplitsing` gaat van 33,58 naar -0,02 en de mediane kosten per huishouden van -€337,03 naar €1,75. De mediane achterstand gaat van 41,67 naar 12,54. De einduitkering verdwijnt uit `voorstel`, maar ook `m-taakherschikking` en `m-wia-iva` verdwijnen; `m-taakherschikking` en `m-tegemoetkoming-ao` krijgen marges in het nieuwe resultaat. De varianten laten eveneens een daling zien (begrensde mediaan 41,67 naar 12,54; zonder bijeffecten 47,31 naar 12,31). `waarschuwingen` is in beide resultaten leeg en `robuust` blijft `false`. Deze velden ondersteunen dat de correctie van de einduitkering groot effect heeft, maar de vier aanvullende verwijderde kostenrelaties verhinderen de gevraagde toeschrijving uitsluitend aan die reparatie.

## Steekproef van herstelpunten

- De eerder gemelde lokale `file://`-verwijzingen zijn in de vier scoringsbestanden niet meer aangetroffen. De overlapverwijzingen die ik steekproefsgewijs zag noemen nu concrete bron-ID's of gebruiken het lokale bestand alleen als vindplaats/context.
- De drie eerder gemelde citaten zijn aangepast: `SCR-1-004` verwijst nu naar de tabelcel en vindplaats van CBS; `SCR-2-001` bevat de passage over 826 duizend ontvangers en €219,90; `SCR-2-003` bevat afzonderlijke passages uit fiche 22. Dit is een steekproef, geen nieuwe bronnenronde.

## Mechanische controle

- `python3 scripts/voorcheck.py onderzoek/bestaanszekerheid/arbeidsongeschiktheid`: 0 fouten, 179 signalen.

Geen nieuwe brede rondgang uitgevoerd. De vier gewijzigde afhankelijkheden en hun gevolgen vragen eerst om een onderbouwde herstelkeuze en een opnieuw berekend resultaat; daarna kan een beperkte hertoets volgen.
