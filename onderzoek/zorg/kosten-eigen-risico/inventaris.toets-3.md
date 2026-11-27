# Hertoets inventaris kosten eigen risico

Datum: 27 november 2026

## Reikwijdte

Beperkte hertoets van `inventaris.json` en `inventaris.md` volgens H11.48. Gecontroleerd zijn het eerdere blokkerende punt bij `m-er-huisarts-onder` en, binnen dezelfde ZiK-bron, of een overdracht uit eigen betalingen als maatschappelijke kosten wordt geboekt bij maatregelen met een uitsplitsing tussen eigen betalingen en remgeldeffect. De fiches 61, 63, 64 en 65 zijn hiervoor geopend in bron ZRG-INV-ER-010. Geen nieuwe brede inventarisronde.

## Oordeel

**Afgekeurd.** Het eerdere blokkerende punt bij `m-er-huisarts-onder` is opgelost. Dezelfde boekingsfout komt voor bij drie andere eigen bijdragen in ZiK-fiches 61, 64 en 65; de bron scheidt de overdracht van het remgeldeffect, maar de maatschappelijke kosten in de inventaris nemen alleen uitvoering mee.

## Blokkerende punten

1. `inventaris.json`, maatregel `m-er-hap-bijdrage`, veld `kosten`, en de overeenkomstige kosten-cel in `inventaris.md`: de inventaris boekt 15 mln uitvoeringskosten en beschrijft het ZiK-effect van -95 mln als overdracht plus minder gebruik. Fiche 64 splitst dit in -40 mln opbrengst eigen betalingen en -55 mln remgeldeffect en substitutie; de eigen betaling is een overdracht, terwijl het effect op zorguitgaven maatschappelijke kosten betreft. De kosten moeten daarom ook de -55 mln aan reele zorgbesparing verwerken, naast uitvoering. De inventaris laat dit brongegeven weg en zit materieel meer dan 10 mln per jaar en meer dan 25% naast de maatschappelijke kosten, waardoor het kostensubdoel en mogelijk de pakketkeuze veranderen. **Route: onderzoeker**, herstel de kosten op basis van de uitgesplitste fiche en laat het netto budgettaire bedrag staan.
2. `inventaris.json`, maatregel `m-er-recept-bijdrage`, veld `kosten`, en de overeenkomstige kosten-cel in `inventaris.md`: de inventaris boekt 25 mln uitvoering en gebruikt het collectieve netto-effect van -340 mln alleen voor `budgettair`. Fiche 65, variant 1, splitst dit uit in -480 mln opbrengst eigen betalingen, -65 mln remgeldeffect en +200 mln verval van opbrengst eigen risico. De eigen betalingen zijn overdrachten; het remgeldeffect is een maatschappelijke kostenbesparing. De inventaris laat de -65 mln aan reele zorgbesparing weg. Deze bronmismatch is materieel en kan het kostensubdoel en mogelijk de pakketkeuze veranderen. **Route: onderzoeker**, verwerk het remgeldeffect apart van de overdrachten en de uitvoeringskosten.
3. `inventaris.json`, maatregel `m-er-dbc-150`, veld `kosten`, en de overeenkomstige kosten-cel in `inventaris.md`: de inventaris boekt 40 mln uitvoering en laat het ZiK-remgeldeffect buiten de maatschappelijke kosten. Fiche 61, variant 1a, splitst het netto budgettaire effect van -50 mln uit in +140 mln opbrengst eigen betalingen en -200 mln remgeldeffect. De eigen bijdrage is een overdracht, maar het remgeldeffect betreft minder zorguitgaven. De inventaris laat daarmee een bronpost van 200 mln aan reele zorgbesparing weg; dit is materieel en kan het kostensubdoel en mogelijk de pakketkeuze veranderen. **Route: onderzoeker**, verwerk het remgeldeffect apart van de overdracht en de uitvoeringskosten.

De nieuwe punten liggen buiten het eerdere blokkerende punt, maar raken de integriteit omdat de fiches de posten expliciet uitsplitsen en de inventaris die broninformatie niet in de maatschappelijke kosten verwerkt (H11.47a en H11.48). De ontbrekende remgeldeffecten zijn daarnaast materieel volgens H11.47b.

## Opgelost eerder blokkerend punt

- `m-er-huisarts-onder`, veld `kosten`: **opgelost**. De inventaris boekt nu het remgeldeffect van -280 mln plus 80 mln geschatte uitvoering als -200 mln maatschappelijke kosten. Het budgettaire effect blijft -810 mln.

## Claims gecontroleerd

1. `m-er-huisarts-onder`, ZiK fiche 63: -810 mln netto collectief bestaat uit -530 mln opbrengst eigen betalingen en -280 mln remgeldeffect. **De aangepaste kosten -200 mln en het ongewijzigde budgettaire effect -810 mln volgen de bron en methodiek 4.4.**
2. `m-er-hap-bijdrage`, ZiK fiche 64 variant A: -95 mln netto collectief bestaat uit -40 mln opbrengst eigen betalingen en -55 mln remgeldeffect en substitutie. **De inventariskosten nemen het remgeldeffect niet mee.**
3. `m-er-recept-bijdrage`, ZiK fiche 65 variant 1: -340 mln netto collectief bestaat uit -480 mln eigen betalingen, -65 mln remgeldeffect en +200 mln verval van opbrengst eigen risico. **De inventariskosten nemen het remgeldeffect niet mee.**
4. `m-er-dbc-150`, ZiK fiche 61 variant 1a: -50 mln netto collectief bestaat uit +140 mln eigen betalingen en -200 mln remgeldeffect. **De inventariskosten nemen het remgeldeffect niet mee.**

## Mechanische controles

- `python3 scripts/voorcheck.py onderzoek/zorg/kosten-eigen-risico`: **0 fouten, 0 signalen**.
- `npm run -s bronnencheck -- zorg onderzoek/zorg/kosten-eigen-risico/inventaris.json`: **136 verwijzingen ok, 0 citaat niet gevonden, 0 niet eenduidig, 0 zonder citaat, 0 onbekende ID's, 0 URL-fouten, 0 niet leesbaar**.

## Wat niet is gecontroleerd

Geen brede inventarisronde, geen andere ZiK-fiches buiten deze gerichte controle, geen volledige controle van alle broncitaten, partijprogramma's of groepseffecten, en geen dossier, scores of pakketberekening. De volledige kostencontrole van beslissende maatregelen blijft onderdeel van de dossiertoets (H11.49).
