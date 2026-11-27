# Publiekstoets toeslagenstelsel

Datum: 2026-11-27  
Oordeel: **afgekeurd**

## Blokkerende punten

1. **Bestand:** `publiek.json`; **veld:** `zekerheid[3]` (titel en tekst). De zin "Bij geen van de wijzigingen ligt de keuze dicht bij omslaan" stelt meer zekerheid voor dan de gegevens geven: voor zes wijzigingen is `marge` null zonder opgegeven reden, en voor de vervangingen schrijft het model juist geen marge voor. Een lege marge betekent niet dat de wijziging een ruime marge heeft. Dit blokkeert omdat de tekst de onzekerheid van de uitkomst misleidend weergeeft (H11.47a). **Route: redactie.** Voorstel: "Voor zorgtoeslag, huurtoeslag, kindgebonden budget en kinderopvangtoeslag is geen vrije marge berekend, omdat het voorstel deze regelingen vervangt. Voor de andere wijzigingen is de marge niet vastgesteld."

## Herstelpunten

1. **Bestand:** `publiek.json`; **veld:** `zekerheid[0].tekst`. "De duiding is geen" is jargon en leest onnatuurlijk. **Route: redactie.** Voorstel: "Het rekenmodel vindt geen aantoonbaar beter alternatief. Een controle met nieuwe trekkingen vindt het voorstel niet met voldoende zekerheid beter."

## Claims gecontroleerd

- **Kernzin en `vervangt`:** het vaste bedrag vervangt zorgtoeslag, huurtoeslag en kindgebonden budget; studenten vallen erbuiten. Kinderopvangtoeslag wordt vervangen door directe betaling aan de opvang. De genoemde geschrapte plannen en de voorstellen die blijven staan komen overeen met `voorstel.toegevoegd`, `voorstel.geschrapt` en de maatregelvelden in de publicatiedata.
- **Situatie en meetlat:** 12,4% zorgtoeslag-niet-gebruik, 12,0% huurtoeslag-niet-gebruik, de alternatieve tellingen 11,8% en 11,0%, en de ankers 19,4% en 22% komen overeen met kader en publicatiedata. De tekst maakt duidelijk dat er geen Europese vergelijking is. Kindgebonden budget staat terecht als context en wordt niet meegeteld.
- **Groepen:** sociale voorzieningen en pensioenontvangers staan op +2; werknemers en zelfstandigen op +1; schoolkinderen en studenten op -1. De tekst maakt de verliezers zichtbaar naast de winnaars en vermeldt de onzekerheid rond kwetsbare groepen zonder die als vastgesteld nadeel te presenteren.
- **Kosten en begroting:** de genoemde uitvoeringskosten, bedragen, bandbreedtes en het saldo van circa 34 euro lagere maatschappelijke kosten per huishouden sluiten aan op de publicatiedata. De tekst onderscheidt overdrachten van maatschappelijke kosten en telt de directe kinderopvangbetaling niet mee in dit subthema.
- **Uitkomst en onzekerheid:** `duiding` is `geen`, `verschilAantoonbaar` is `false`, `robuust` is `true`; de begrensde variant heeft eveneens duiding `geen`. De huurindicator verandert de gekozen pakketvariant en de tekst benoemt die gevoeligheid. De verdeling van de achterstand over meetcijfers, kosten en bijeffecten is correct afgerond.
- **Bewijs en bronverwijzingen:** het zwakke bewijslabel en het aandeel van 3,3% gekwantificeerde effecten komen overeen met de data. `publiek.herkomst.md` koppelt de overige getallen en beschrijvingen aan de genoemde data en bronnen. Ik vond in de gecontroleerde tekst geen partijnamen of sturende taal.

## Verbeterpunten

- Vervang waar mogelijk "marge" door een korte uitleg zoals "hoeveel extra nadeel nodig is voordat de berekening een ander pakket kiest". Dit is geen blokkerend jargonpunt zolang de tekst de ontbrekende marges niet als ruime zekerheid presenteert.

## Mechanische controle

`python3 scripts/getallencheck.py bestaanszekerheid toeslagenstelsel`: 0 getallen buiten de data.
