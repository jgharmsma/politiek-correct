# Hertoets inventaris kosten eigen risico

Datum: 27 november 2026

## Reikwijdte

Beperkte hertoets van `inventaris.json`, `inventaris.md` en `bronnen-inventaris.json` volgens H11.48. Gecontroleerd zijn alleen het eerdere blokkerende punt en de wijzigingen daaraan, de consistentie van de budgettaire basis voor `m-er-plus60`, `m-er-verplicht` en de ZiK-varianten, en de drie eerdere herstelpunten. Een nieuwe bevinding binnen de geselecteerde ZiK-varianten is alleen blokkerend beoordeeld volgens H11.47.

## Oordeel

**Afgekeurd.** Het eerdere blokkerende punt is opgelost, maar bij de beperkte broncontrole van `m-er-huisarts-onder` is een materiële verwarring tussen een overdracht en reele zorgkosten gevonden.

## Blokkerend punt

1. `inventaris.json`, maatregel `m-er-huisarts-onder`, veld `kosten`: de centrale waarde is -730 mln en de toelichting leidt dit af van de ZiK-nettobudgetpost -810 mln minus 80 mln uitvoering. ZiK maatregel 63 splitst de -810 mln echter op in -530 mln lagere ontvangsten uit eigen betalingen en slechts -280 mln lagere collectieve zorguitgaven (remgeldeffect). De -530 mln is een overdracht, geen maatschappelijke kostenbesparing; met de genoemde 80 mln uitvoeringskosten volgt uit deze bronbasis -200 mln maatschappelijke kosten, niet -730 mln. Het verschil van 530 mln overschrijdt de materialiteitsgrens en kan het kostensubdoel en de pakketkeuze wijzigen. **Route: onderzoeker**, herstel `kosten` op basis van het remgeldeffect en de uitvoering, en laat de budgettaire post -810 mln staan als netto collectief effect.

## Verwerkt eerder blokkerend punt

- `m-er-plus60`, veld `budgettair`: **opgelost**. Tabel 68 raamt in 2030 -622,5 mln aan bruto Zvw-uitgaven; Tabel 69 raamt afzonderlijk +412,5 mln ontvangsten uit het eigen risico. Samen is dat -1.035 mln budgettair effect.
- `m-er-verplicht`, veld `budgettair`: de residuale ontvangst is consistent berekend uit de stand Ontwerpbegroting 2027: 4.269,3 - 412,5 + 118,0 = 3.974,8 mln, afgerond 3.975 mln. Zo worden CA 35 en CA 36 niet ook hier geboekt.
- `m-er-0`, `m-er-220`, `m-er-285`, `m-er-485` en `m-er-huisarts-onder`: de ZiK-budgetbedragen zijn in de bron al effecten op netto-collectieve zorguitgaven, waarin ontvangsten uit eigen betalingen en het remgeldeffect zijn samengenomen. De bestaande budgettaire bedragen blijven daarom ongewijzigd; nogmaals optellen zou dubbeltellen. De bronbasis is wel van verschillende vintages: ZiK gebruikt zijn 2020-raming, terwijl huidig beleid uit de Ontwerpbegroting 2027 komt. De bedragen zijn vergelijkbare netto-budgettaire grootheden, maar geen herberekende raming op identieke economische aannames.

## Herstelpunten vorige toets

- De vijf genoemde ZiK-varianten hebben nu `kostenStatus: "geschat"`, passend bij de geschatte uitvoeringspost naast ZiK-remgeld. Verwerkt.
- `m-er-plus60`, `kosten`: de afleiding is nu sluitend: 60/100 maal circa 700 mln is circa 420 mln besparing op reele zorg; de indexatie zit in `m-er-verplicht`, niet in de extra 60 euro. Verwerkt.
- `inventaris.md`, huidig beleid: wetsvoorstel 36943 staat nu als in behandeling. De officiële Kamerstatus vermeldt debat en stemming als onvoltooid. Verwerkt.

## Claims gecontroleerd

1. `m-er-plus60`, budgettair: Tabel 68 en Tabel 69 geven voor CA 35 in 2030 respectievelijk -622,5 mln uitgaven en +412,5 mln ontvangsten. De bron houdt deze posten gescheiden. **Klopt; samen -1.035 mln.**
2. `m-er-verplicht`, budgettair: Tabel 69 geeft 4.269,3 mln als stand en toont CA 35 (+412,5) en CA 36 (-118) als afzonderlijke mutaties. **Klopt; na verwijdering van die mutaties resteert 3.974,8 mln.**
3. ZiK maatregel 54, varianten 1a tot en met 1d: de bron noemt de totale bedragen expliciet als budgettair effect op netto-collectieve zorguitgaven. Voor variant 1d specificeert zij 3.200 mln ontvangstenverlies plus 2.100 mln extra collectieve uitgaven. **De budgettaire velden volgen de brondefinitie.**
4. ZiK maatregel 63, huisartsenzorg onder het eigen risico: netto budgettair effect -810 mln bestaat uit -530 mln opbrengst eigen betalingen en -280 mln collectieve zorguitgaven door remgeld. **Het budgettaire bedrag klopt; de kostenafleiding -730 mln niet.**
5. Wetsvoorstel 36943: op de peildatum toont de Tweede Kamer-pagina de voorbereiding als voltooid en debat en stemming als onvoltooid. **De omschrijving in `inventaris.md` klopt.**

## Wat niet is gecontroleerd

Geen nieuwe brede inventarisronde, geen volledige controle van alle broncitaten, partijprogramma's of groepseffecten, en geen dossier, scores of pakketberekening. De toets van kosten en budget bij beslissende maatregelen blijft onderdeel van de dossiertoets (H11.49).
