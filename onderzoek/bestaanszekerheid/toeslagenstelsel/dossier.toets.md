# Dossiertoets toeslagenstelsel

Datum: 2026-11-27  
Getoetst: `dossier.json` versie 1 en concept `resultaat.json`, inclusief drie scoringsruns, spiegelrun en gedeelde `doelgroepoverlap.json`.

## Oordeel

**Afgekeurd.** Er is één blokkerend punt volgens H11.47. Het verschil is niet aantoonbaar beter (`verschilAantoonbaar: false`); dit dossier levert dus geen grond voor een conclusie dat het voorgestelde beleid beter is.

## Blokkerende punten

1. **De beslissende effectschatting van de Volt-huishoudtoelage is in run 1 onvolledig.** Bestand `scoring-1.json`, maatregel `m-volt-huishoudtoelage`, effecten `niet-gebruik-zorgtoeslag` en `niet-gebruik-huurtoeslag`. Beide effecten staan als `indicatief` en `positief`, maar missen een klasse en omvang. De toelichting bij zorgtoeslag zegt tegelijk dat de verwachte daling groter is dan 3,88 procentpunt; in runs 2, 3 en de spiegelrun staan voor beide indicatoren afgeleide dalingen van circa 10 tot 12,4 procentpunt. De voorcheck meldt dat een indicatief effect zonder klasse als nul telt. Dat verschil raakt de integriteit van de blinde schatting en kan de pakketwaarde en score zichtbaar veranderen; het blokkeert volgens H11.47. **Route: onderzoeker**, blind herscoren van deze maatregel in alle drie normale runs en de spiegelrun, volgens H11.57.

## Kosten, budget en effecten van beslissende maatregelen

De gekozen wijzigingen zijn `m-volt-huishoudtoelage`; de gevoeligheidsvariant zonder het subdoel niet-gebruik-huurtoeslag kiest daarnaast `m-cu-huursubsidie-t2`, `m-cu-verzilverbare-basiskorting` en `m-d66-huur-onzelfstandig`. De bestaande `m-automatisch-uitkeren` en `m-kot-directe-financiering` blijven in het voorstel, waarbij de kinderopvangmaatregel buiten dit subthema vaststaat.

De inventaris scheidt maatschappelijke kosten van budgettaire overdrachten. De Volt-toelage heeft maatschappelijke uitvoeringskosten van €200 mln per jaar (geschat, band €50-800 mln) en een budgettair effect van €60,1 mld; de oude zorgtoeslag, huurtoeslag en het kindgebonden budget worden als vervangende maatregelen geschrapt. De losse Volt-maatregel heeft geen eigen dekking, zodat de twee standaarddekkingen uit 4.4 gelden. `m-automatisch-uitkeren` is geschat op €50 mln maatschappelijke en budgettaire kosten. Voor de variantmaatregelen zijn de ramingen als schatting herkenbaar; de CU-bedragen zijn in de eerdere inventaristoets en hertoets bronmatig gecontroleerd. Geen gecontroleerde kosten- of budgetpost overschrijdt op basis van de beschikbare broncontrole de H11.47-materialiteitsgrens.

Kosten dragen de uitkomst niet: `uitsplitsing` geeft 1,87 punten voor kosten tegenover 55,15 voor meetcijfers en -0,90 voor bijeffecten. De gevoeligheidsresultaten zijn al berekend en zijn hier niet nagerekend. Zonder niet-gebruik-zorgtoeslag blijft het voorstel gelijk; zonder niet-gebruik-huurtoeslag wisselt het naar het CU/D66-pakket. De overlap met het hoofdvoorstel is 0,69 en de modelstatus is `robuust: true`, maar dit laat zien dat de gekozen pakketvorm gevoelig is voor de huurtoeslagindicator. De onafhankelijke controle geeft `verschilAantoonbaar: false` en de duiding `geen`.

## Indicator, samenloop en dubbeltelling

De Volt-toelage vervangt drie regelingen en verlaagt daardoor het gemeten niet-gebruik van zorg- en huurtoeslag. Dat kan een reëel effect zijn als de nieuwe toelage automatisch wordt uitgekeerd; de precieze route voor uitbetaling en de resterende kans op niet-ontvangst zijn niet met een bron vastgesteld. De runs markeren de schatting als aanname. Dit is daarom als herstelpunt mee te nemen bij de herziening van de beslissende schatting; de onzekerheid staat herkenbaar in de runs.

De overlap tussen de Volt-toelage en automatisch uitkeren is bij beide niet-gebruikindicatoren in de runs met factor 1 vastgelegd, zodat dezelfde daling niet tweemaal telt. De gedeelde doelgroepoverlap is afzonderlijk als invoer gebruikt. De bijeffecten op D1 en D5 zijn als aanvullend effect beschreven; bij run 3 is D1 voor de Volt-toelage expliciet onderscheiden van het percentage niet-gebruik. Ik vond in de beslissende maatregelen geen aanwijzing voor dubbeltelling tussen subdoelen en bijeffecten.

## Runs, spiegelrun en citaten

De spiegelrun sluit voor de Volt-toelage aan bij de grote daling in runs 2 en 3. Run 1 wijkt af doordat de effectklasse ontbreekt en ook de groepsscores daar grotendeels nul zijn; de uitkomst is niet uitsluitend een afwijking van de spiegelrun. De geselecteerde maatregelen zijn niet aan partijherkomst gekoppeld in de scoringsbestanden.

De bronscriptsteekproef van de twee niet-gevonden citaten betreft dezelfde bronverwijzing `SCR-3-010` in run 3, bij twee effecten van `m-automatisch-uitkeren`. Beide geciteerde passages staan letterlijk in de officiële Kamerbrief van 28 maart 2025, paragraaf “Begrijpelijkheid en vindbaarheid ondersteuning” (https://zoek.officielebekendmakingen.nl/kst-25883-524.html). De scriptmeldingen zijn hier dus fout-negatieven; de brief ondersteunt dat dit wetsvoorstel toen bij de Raad van State lag, maar niet de omvang van het effect. De scorer benoemt de effectgrootte als aanname.

## Herstelpunten en verbeterpunten

- Leg voor de Volt-toelage de wijze van uitbetaling en de doelgroep die eventueel niet bereikt wordt vast, of markeer die resterende niet-ontvangst als onzekerheid in de nieuwe blinde schatting.
- Houd bij verdere duiding zichtbaar dat het pakket tussen de varianten voor niet-gebruik-huurtoeslag wisselt en dat het berekende verschil niet aantoonbaar is.

## Mechanische controle

`python3 scripts/voorcheck.py onderzoek/bestaanszekerheid/toeslagenstelsel`: **0 fouten, 187 signalen**. De signalen zijn beoordeeld voor de beslissende maatregelen; de factor-1 samenloop tussen Volt en automatisch uitkeren is expliciet vastgelegd.  
`npm run -s bronnencheck -- bestaanszekerheid onderzoek/bestaanszekerheid/toeslagenstelsel/scoring-1.json onderzoek/bestaanszekerheid/toeslagenstelsel/scoring-2.json onderzoek/bestaanszekerheid/toeslagenstelsel/scoring-3.json onderzoek/bestaanszekerheid/toeslagenstelsel/scoring-spiegel.json`: **2.957 verwijzingen, 2.955 goed, 2 citaten niet gevonden, overige foutcategorieën 0**. De twee meldingen zijn handmatig gecontroleerd zoals hierboven beschreven.
