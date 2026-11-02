# Dossiertoets verduurzaming-woningvoorraad, ronde 2 (hertoets)

Datum: 2026-11-02. Toetser: pc-toetser. Toetskader: methodiek v1.10 (4.4, 5.3, H7 stap 5, H11.6, H11.34, H11.47-53), pc-toetser Reikwijdte v1.7 (hertoets: alleen de blokkerende punten van ronde 1 en de wijzigingen daarvoor).

## Oordeel: **afgekeurd**

Twee van de drie blokkerende punten uit ronde 1 zijn opgelost (dubbele telling van de afschaffingsvarianten, groepseffecten van run 2). Het derde is niet opgelost: het dossier en de inventaris boeken het budget van `m-saldering-einde` nu op de horizon (-819 miljoen), maar de drie normale runs en de spiegelrun hebben de houdbaarheidscheck (D8) nog op 0, zodat het schrappen van het einde van de salderingsregeling nog steeds gunstig uitvalt op een boeking die de runs nooit hebben gezien. Dat verandert de pakketkeuze en de beleidsscore zichtbaar.

Getoetst: `dossier.json` (versie 2, 53 maatregelen, 23 huidig), `scoring-1/2/3.json` en `scoring-spiegel.json` zoals in het dossier opgenomen, `inventaris.json`, `sjabloon.json`, `resultaat.json` (git HEAD, kader versie 6, seed 20261030, 1.000 trekkingen) en de bronregisters. Bronscript (meegegeven): alle verwijzingen in runs en inventaris ok.

Herberekening: `berekenSubthema` met seed en iteraties uit `resultaat.json` reproduceert het voorstel (toegevoegd `m-sp-isolatie`, `m-d66-batterijen`, `m-gl-huurkorting`; geschrapt `m-hybride-norm`, `m-isde`, `m-sah`, `m-saldering-einde`, `m-warmtefonds`), beleidsscore p50 83,1 en verwachte verbetering 16,94 exact. Verschil niet aantoonbaar (p50 +1,9, 80%-band -2,0 tot +6,2) en bewijs zwak komen overeen met de berekening.

## Blokkerende punten van ronde 1: stand van zaken

### 1. 'Geen warmtepompplicht'-varianten naast het schrappen van de norm: **opgelost**

`m-pvv-geen-warmtepomp` en `m-fvd-warmtepomp-vrij` staan in `inventaris.json` en `dossier.json.samengevoegd` als `zelfdeAlsSchrappen: m-hybride-norm` en zijn uit de 53 maatregelen van het dossier verdwenen. `m-50plus-geen-plicht` heeft `vervangt: m-hybride-norm`, en `m-gl-label-c`, `m-d66-label-2028`, `m-cu-huur-d` hebben `vervangt: m-label-efg`, `m-pvdd-lening-0` heeft `vervangt: m-warmtefonds` (H11.52d-e). Het voorstel bevat geen van de varianten; het schrappen van de norm telt nu eenmaal. De kosten van de norm zijn op het volume van de effecten gezet (44.700 pompen in 2030, 244 miljoen, gasbesparing afgetrokken), dus de uitstoot en de kosten passen op hetzelfde aantal. Nieuwe fout door het herstel: geen gevonden.

### 2. Run 2 zonder groepseffecten voor `particuliere-verhuurders`: **opgelost**

Alle vier de runs hebben bij alle 53 maatregelen zeven groepseffecten (53 maal 7 in runs 1, 2, 3 en de spiegelrun). De harde regel (H11.34, 6.2 regel 1) wordt nu op drie volledige normale runs gecontroleerd. Voor het voorstel is de mediaan voor deze groep: `m-gl-huurkorting` -2 (runs 2 en 3), het schrappen van de norm +1 (de norm staat in alle runs op -), netto -1, dus geen uitsluiting; het model sluit de twee in `resultaat.json` genoemde sets (het pakket met de norm behouden) terecht uit. Dat de huurkorting het pakket alleen binnenkomt doordat de norm wordt geschrapt, is een eigenschap van de uitkomst en geen fout; zij staat er als onzekerheid bij (zie verbeterpunten). Nieuwe fout door het herstel: geen gevonden.

### 3. Schrappen van `m-saldering-einde` rust op D8 = 0 en op een nulbudget: **niet opgelost, blokkeert**

**Wat is hersteld.** `inventaris.json` en `dossier.json.maatregelen[m-saldering-einde]` boeken nu `budgettair` -819 (band -847 tot -684) op de horizon, kosten 0 (overdracht, 4.4: juist). Dat is de goede boeking: zonder het einde loopt de derving van ongeveer 0,8 miljard per jaar door.

**Wat niet is hersteld.** Het rekenmodel leest `budgettair` niet; het budget komt alleen in het model via de houdbaarheidscheck (D8) in de runs. In alle vier de runs staat D8 voor deze maatregel nog op 0, met als reden 'onder 30 miljoen' (run 1), 'budgettaire effect 0, de derving hoort bij 2026' (run 3) en 'geen derving meer na 2026' (spiegelrun). Oorzaak: `sjabloon.json` S13 is niet aangepast sinds de eerste versie en zegt nog 'Saldo op de horizon: 0 ... De derving van 819 miljoen euro hoort bij 2026'. De scorers hebben het herstelde budget dus nooit gezien. Hetzelfde geldt voor de andere herstelde kostenbedragen: S36 (norm) staat nog op 1.297 miljoen en S47 (`m-sp-isolatie`) op 2.050 miljoen; de kostenrijen van de runs (bijvoorbeeld 241,9 euro per huishouden bij `m-sp-isolatie`, dat is 2.050 miljoen gedeeld door 8,47 miljoen huishoudens) zijn daardoor verouderd. Het model gebruikt die rijen niet (de kosten komen uit het dossier), maar de D8-, D1- en D5-oordelen van de scorers rusten op de oude bedragen.

**Gevolg, gemeten (zelfde seed, zelfde iteraties).** Voorstel zoals het nu is (saldering geschrapt): verwacht 16,94, voorzichtig 13,03. Hetzelfde voorstel met saldering behouden: verwacht 13,10, voorzichtig 9,25. Het schrappen levert dus 3,8 punt op, zonder effect op de twee meetellende subdoelen (alle nullen) en zonder kosten, uitsluitend doordat D7 (-1) en D1 (-1) van het einde vervallen en D8 niet meetelt. Zet ik D8 van deze maatregel in alle runs op +1: schrappen levert nog 1,9 punt. Op +2 (ISDE met 354 miljoen staat in de runs op -1, de derving van 819 miljoen is meer dan het dubbele): schrappen en behouden zijn gelijk (13,09 tegenover 13,10) en een volledige zoekronde kiest dan een voorstel zonder `m-saldering-einde` en zonder `m-warmtefonds` te schrappen (toegevoegd `m-sp-isolatie`, `m-gl-huurkorting`, `m-d66-batterijen`; geschrapt `m-hybride-norm`, `m-isde`, `m-sah`), met beleidsscore 86,9 in plaats van 83,1. Het schrappen van `m-warmtefonds` loopt mee: in de huidige uitkomst wint toevoegen of weglaten daarvan met 0,1 punt, dat is geen robuuste keuze.

**Dekking.** Het voorstel schrapt 819 miljoen aan structurele inkomsten die de overheid zonder deze maatregel mist, en dat staat nergens in een dekking: de schrappingen van ISDE, SAH, warmtefonds en norm besparen samen ongeveer 235 miljoen en de toevoegingen kosten ongeveer 208 miljoen. Het begrotingsoverzicht en de standaarddekking (6.2 regel 3) kunnen dat niet tonen omdat het budget niet in het model zit.

**Waarom het blokkeert (H11.47b):** het budget- en houdbaarheidseffect van een geschrapte beslissende maatregel zit er met meer dan 25% en meer dan 10 miljoen per jaar naast (0 voor D8 en geen budget in de runs tegenover 819 miljoen), en dat verandert de pakketkeuze (twee geschrapte maatregelen vallen weg) en de beleidsscore (circa 4 punt).

**Herstel:** werk S13 (en S36, S47 en de andere herstelde bedragen) in `sjabloon.json` bij, laat D8 en de kostenrijen voor de betrokken maatregelen opnieuw scoren in alle runs, of leg het budgetbedrag vast in het model (bijvoorbeeld een D8-stap uit `budgettair` in plaats van uit het oordeel van de scorer) en laat het dossier opnieuw samenstellen.

## Wijzigingen voor het voorstel: kostenbasis

**`m-sp-isolatie` tegenover de geschrapte subsidies (4.4).** De kosten van `m-sp-isolatie` (257 miljoen) zijn investering over 20 gebruiksjaren (1,5 miljoen woningen x 11.000 euro = 16,5 miljard, gedeeld door 20 = 825) min gasbesparing (1,5 miljoen x 500 m3 x 0,757 = 568). Dat is de 4.4-formule en dezelfde basis als `m-label-efg`. Gecontroleerd: F naar D 11.000 euro (WON-1508), 500 m3 'vermoedelijk aan de hoge kant' (WON-1508), 0,757 euro per m3 (WON-1528): citaten en rekenwerk kloppen. De drie geschrapte subsidies (`m-isde` 177, `m-sah` 5,1, `m-warmtefonds` 24 volgens de rentekorting) staan op de overheidsuitgave, niet op investering min besparing. Dat is een andere basis, maar de afwijking werkt tegen het schrappen: het besparen van een subsidie (overdracht) telt als 177 miljoen kosten minder, terwijl de investeringen en besparingen die de subsidie uitlokt (maatschappelijk de echte kosten) niet worden afgetrokken, en de effecten van ISDE (circa -0,33 Mt) wel vervallen. Gemeten: ISDE, SAH en warmtefonds op 2% van hun bedrag (zuivere overdracht): voorstel gelijk, behalve dat `m-warmtefonds` behouden blijft (verwacht 15,93); ISDE op 600 miljoen: voorstel gelijk (verwacht 18,84). Daarmee beslist de kostenbasis van de subsidies niet over het voorstel. Er is geen dubbele telling van de subsidie in de investering van `m-sp-isolatie`, omdat `m-isde` met `m-sp-isolatie` wordt geschrapt; houdt een pakket beide, dan zit de subsidie twee keer in de kosten (overlap is alleen op effecten gemodelleerd): herstelpunt, geen onderdeel van het voorstel.

**Gevoeligheid van `m-sp-isolatie` voor de gasbesparing.** De besparing (568 miljoen) gaat uit van de volle 500 m3 voor alle 1,5 miljoen woningen, terwijl de uitstoot in de runs (-0,45 tot -1,08 Mt, mediaan circa -0,74 Mt, tegenover circa 1,33 Mt bij volle besparing) op ongeveer 55% van het volle volume rust. Op 512 miljoen kosten (besparing 313) blijft het voorstel gelijk (verwacht 16,05); zonder enige besparing (825) valt `m-sp-isolatie` uit het voorstel en komen `m-gl-wijkaanpak` en `m-cu-nip` erin (verwacht 16,00). De toevoeging is dus robuust binnen de band, niet bij de bovenkant. Eerlijk benoemd in de band (hoog 825): geen blokkerend punt.

**`m-hybride-norm`.** Kosten 244 miljoen op het volume van de effecten, de gasbesparing eraf, ISDE-toerekening 46 miljoen blijft in `m-isde`: rekenkundig juist en geen dubbele telling.

## Herstelpunten (H11.48), naar invloed

1. **Sjabloon en runs gelijktrekken met de herstelde inventaris** (zie blokkerend punt 3): S13, S36, S47 en de kostenrijen in alle runs zijn verouderd; `maatschappelijke-kosten`-effectrijen weerspreken de dossierkosten.
2. **`m-d66-batterijen` wordt uitsluitend op neveneffecten gekozen** (nul op beide subdoelen in alle runs; D7 +1 en D1 +1 in twee runs, D8 -1 in drie runs). Dat is eerlijk als zodanig gerekend, maar zet het bij de beleidsscore.
3. **`instructieHash` ontbreekt in run 2** (H8.5, ook ronde 1).
4. **`m-saldering-einde` budgettair -819** is de laatste begrotingswaarde (2026) als structureel jaar voor 2030 en 2035; dat is een aanname en hoort `geschat` te heten in plaats van `bron` met de band -847 tot -684.
5. **Overige herstelpunten uit ronde 1** (21 maatregelen op kosten `onbekend`, nullen zonder `aanname: true` bij run 3, doelzinnen in het sjabloon S35, S38, S50 en S53) zijn niet opnieuw getoetst; zie ronde 1.

## Verbeterpunten (niet blokkerend)

- Zet bij de uitkomst dat de huurkorting (`m-gl-huurkorting`, particuliere verhuurders -2) het pakket alleen binnenkomt doordat het schrappen van de norm die groep met +1 compenseert.
- Het verschil is niet aantoonbaar en het bewijs zwak (15% gekwantificeerd): de beleidsscore van 83 komt vrijwel geheel uit neveneffecten, checks en kosten, niet uit de twee meetellende subdoelen. Vermeld dat bij de score.

## Gecontroleerde claims en berekeningen

| # | Claim of berekening | Resultaat |
|---|---|---|
| 1 | Voorstel, beleidsscore, verwacht en voorzichtig uit `resultaat.json` | Herberekend, exact gelijk (83,1; 16,94; 13,03). |
| 2 | `m-saldering-einde` budgettair -819: WON-1503 'EB-salderingsregeling 847.000 819.000', tabel 33 | Citaat bevestigd voor 2025 en 2026; extrapolatie naar 2030 en 2035 is aanname (herstelpunt 4). |
| 3 | `m-saldering-einde` D8 in vier runs | 0 in alle vier, reden verwijst naar nulbudget uit S13: niet in lijn met dossier (blokkerend 3). |
| 4 | S13 in `sjabloon.json` | Nog 0 budget op de horizon; niet bijgewerkt. |
| 5 | `m-sp-isolatie` 825 min 568 = 257 | Rekenkundig juist, band 40 tot 825, basis conform `m-label-efg`. |
| 6 | WON-1508 F 11.000 euro; 500 m3 'vermoedelijk aan de hoge kant'; WON-1528 0,757 euro per m3 | Citaten dragen de claim (F naar D, prijspeil 2024; totaalprijs 2025 klasse 569 tot 5.687 m3). |
| 7 | `m-isde` 177 = (354 + 0) / 2; WON-1503 'ISDE-regeling ... 346.991' | Rekenkundig juist; 2035 nul is aanname (benoemd). |
| 8 | `m-warmtefonds` kosten 24 (rentekorting is de helft van 96) | Aanname benoemd, band 12 tot 48; niet blokkerend. |
| 9 | `m-hybride-norm` 244 uit 44.700 pompen x 6.200 minus besparing plus uitvoering | Rekenkundig juist, volume past op effecten. |
| 10 | `zelfdeAlsSchrappen` en `vervangt` in inventaris en dossier | Aanwezig; geen variant meer in de 53 maatregelen of in het voorstel. |
| 11 | Zeven groepseffecten in alle runs | 53 x 7 in alle vier; mediaan voor particuliere-verhuurders -1 bij het voorstel. |
| 12 | `m-gl-huurkorting` D7 en groepseffecten PV | -- in runs 2 en 3, - in run 1; inhoudelijk consistent (korting van verhuurder naar huurder). |
| 13 | Gevoeligheid: D8 saldering +1 en +2; ISDE, SAH, warmtefonds op 2%; ISDE 600; sp-isolatie 512 en 825 | Zie boven; alleen D8 verandert de pakketkeuze rond saldering en warmtefonds, de andere varianten niet de kern. |
