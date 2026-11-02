# Dossiertoets verduurzaming-woningvoorraad, ronde 3 (hertoets, laatste toets)

Datum: 2026-11-02. Toetser: pc-toetser. Toetskader: methodiek v1.10 (4.4, H7 stap 5, H11.47-53), pc-toetser Reikwijdte v1.7 (hertoets: alleen het blokkerende punt van ronde 2 en de wijzigingen daarvoor; een nieuwe bevinding elders blokkeert alleen bij integriteit).

## Oordeel: **goedgekeurd**

Het enige blokkerende punt uit ronde 2 (schrappen van `m-saldering-einde` was gunstig door D8 = 0 en een nulbudget in de runs) is opgelost. Sjabloon S13, dossier en alle vier de runs boeken nu dezelfde -819 miljoen euro per jaar op de horizon, en het schrappen van de salderingsregeling levert geen voordeel meer op: de keuze valt nu uit op behouden, en schrappen en behouden liggen binnen 0,02 punt van elkaar. Het herstel veroorzaakt geen nieuwe fout bij S13, S36, S47 of de maatregelen die het voorstel nu verandert. Geen nieuwe integriteitsfout gevonden.

Getoetst: `dossier.json` (versie 3, 53 maatregelen), `resultaat.json` (git HEAD, kader versie 6, seed 20261030, 1.000 trekkingen), `sjabloon.json`, `sjabloon-sleutel.json`, `scoring-1/2/3.json`, `scoring-spiegel.json` (blinde kopieen in `politiek-correct-blind` zijn byte-gelijk aan die in het dossier-map), `dossier.toets.md` en `dossier.toets-2.md`. Bronscript (meegegeven): alle 3.838 verwijzingen ok.

## Herberekening

`berekenSubthema` met seed en iteraties uit `resultaat.json`, op `dossier.json` zoals het nu is:

- Voorstel gelijk aan `resultaat.json`: toegevoegd `m-sp-isolatie`, `m-gl-huurkorting`, `m-d66-batterijen`; geschrapt `m-hybride-norm`, `m-isde`, `m-sah`. `m-saldering-einde` en `m-warmtefonds` blijven.
- Beleidsscore p50 86,94 (87), verschil p50 +2,76 met 80%-band -1,16 tot +7,10: niet aantoonbaar. Verwacht 13,06, voorzichtig 9,34. Alle getallen exact gelijk aan `resultaat.json`.
- Terugval: zet ik D8 van `m-saldering-einde` in alle runs terug op 0 (de stand van ronde 2), dan komt exact de uitkomst van ronde 2 terug (schrappen van saldering en warmtefonds, score 83,06, verwacht 16,94). Het herstel is dus de oorzaak van de wijziging in de uitkomst en er is verder niets veranderd.
- Keuze rond saldering: het voorstel zonder `m-saldering-einde` heeft verwacht 13,08 en voorzichtig 9,32, tegenover 13,06 en 9,34 met de maatregel. Dat is een gelijkspel, geen voordeel van schrappen meer (in ronde 2 was het 3,8 punt). Daarmee rust de pakketkeuze niet meer op een verkeerde boeking.
- Controle met nieuwe trekkingen in `resultaat.json`: voorzichtig 9,02, verwacht 12,42, zelfde pakket. `robuust: false` klopt met de gevoeligheid (variant zonder warm-wonen-lage-inkomens heeft overlap 0,45 en laat onder meer `m-saldering-einde`, `m-warmtefonds`, `m-gl-huurkorting`, `m-nip-rest` en `m-svoh` vallen).

## Blokkerend punt van ronde 2: stand van zaken

### 3. `m-saldering-einde` rust op D8 = 0 en een nulbudget: **opgelost**

- **Sjabloon.** S13 `budgettair` noemt nu -819 miljoen euro per jaar op de horizon (band -847 tot -684), met de uitleg dat zonder de maatregel de derving doorloopt (WON-1503 tabel 33: 847 miljoen in 2025, 819 miljoen in 2026) en dat schrappen de begroting dat bedrag kost. S13 `kosten` blijft 0 (overdracht, 4.4: juist). S36 noemt nu 244 miljoen kosten (band 5 tot 1.225) en S47 257 miljoen (band 40 tot 825), gelijk aan het dossier.
- **Runs.** D8 voor deze maatregel is +2 in run 1, run 3 en de spiegelrun en +1 in run 2, met als reden het begrotingseffect van -819 miljoen per jaar (band -847 tot -684). Run 3 geeft de schaal erbij (500 miljoen beslag is -2, dus 819 miljoen verbetering is +2). De kostenrij (maatschappelijke kosten) blijft terecht 0, het bedrag staat in de houdbaarheidscheck, dus geen dubbele telling. Run 2 scoort 1 in plaats van 2; dat is een eerlijke spreiding van een scorer, binnen een grootte die de keuze niet bepaalt (zie het gelijkspel hierboven).
- **Dossier.** `maatregelen[m-saldering-einde]`: kosten 0 [0, 0], budgettair -819 [-847, -684]. Consistent met sjabloon en runs.
- **Boeking in de richting van het voorstel.** D8 telt de maatregel op +2/+1: wie hem behoudt wint dat, wie hem schrapt verliest het. Dat past bij de derving die terugkeert. Er is dus geen gunstige schrapping door een verkeerde boeking meer.

## Wijzigingen voor het voorstel: kostenbasis en nieuwe fouten

- **`m-hybride-norm` (S36), geschrapt.** Kosten 244 miljoen (band 5 tot 1.225), budget 5 (2 tot 10); sjabloon, dossier en alle vier de runs hebben 28,79 euro per huishouden (244 miljoen gedeeld door 8.474.674). D8 0 in alle runs (5 miljoen onder de grens), conform. Geen nieuwe fout.
- **`m-sp-isolatie` (S47), toegevoegd.** Kosten 257 miljoen (band 40 tot 825) = 20-jarig jaarbedrag van 1,5 miljoen woningen x 11.000 euro min gasbesparing; runs 30,33 euro per huishouden, gelijk aan dossier. D8 0, 0, -1, 0 (geen overheidsbedrag): eerlijk benoemd. Geen nieuwe fout.
- **`m-isde` (S28) en `m-sah` (S22), geschrapt.** Sjabloon, dossier en runs: 177 en 5,1 miljoen. D8 van `m-isde` -1, 0, -1, -1: schrappen verbetert de houdbaarheid terecht, op een bedrag dat in alle bronnen gelijk is.
- **`m-gl-huurkorting` (S51) en `m-d66-batterijen` (S41), toegevoegd.** Kosten 8 (4 tot 16) en 200 miljoen, gelijk in sjabloon, dossier en runs; D8 0 voor de huurkorting en -1, 0, -1, -1 voor de batterijen (200 miljoen). Geen verandering door het herstel.
- **Kostenrijen in alle 4 runs.** Voor alle maatregelen met een bekend kostenbedrag en een kostenrij op 2030 vergeleken met het dossier (53 maatregelen): afwijkend alleen `m-label-efg` en `m-warmtefonds` (zie herstelpunt 2). Het rekenmodel leest de kosten uit het dossier, niet uit de runs.
- **Nieuwe integriteitsfout?** Geen: geen bron die iets anders zegt dan beweerd, geen aanname als bronwaarde, geen verzonnen bron, geen sturende taal, geen herkomst in de blinde runs (de runs verwijzen naar de kaart, niet naar de herkomst), geen dubbele telling.

## Herstelpunten voor de publicatie (H11.48, zonder nieuwe toetsronde)

Naar invloed op de uitkomst, de grootste eerst.

1. **De beleidsscore van 87 komt vrijwel geheel uit neveneffecten en checks.** Het verschil op de twee meetellende subdoelen is niet aantoonbaar (p50 +2,76, band -1,16 tot +7,10), het bewijslabel is zwak (`aandeelGekwantificeerd` 0) en het voorstel is niet robuust (`robuust: false`, variant zonder warm-wonen-lage-inkomens overlap 0,45). Vermeld dit bij de score in de publiekstekst.
2. **Kostenbasis `m-label-efg` (S49) en `m-warmtefonds` (S52).** Sjabloon en runs hebben nog 81,3 en 48,03 miljoen; het dossier (en dus het rekenmodel) -2 (band -36 tot 81,3) en 24,02 miljoen. Dit is hetzelfde type afwijking als het S13-punt, maar beide maatregelen worden door dit herstel niet veranderd. Gemeten: met de oude bedragen blijft `m-saldering-einde` behouden (verwacht 13,03, score 86,97); `m-warmtefonds` wordt dan geschrapt en `m-gl-wijkaanpak` toegevoegd (verwacht gelijk). De keuze rond warmtefonds is dus een gelijkspel en hangt van de kostenbasis af. Werk de S49- en S52-kaart bij en laat D8 en de kostenrij opnieuw scoren, of zet de kostenbasis in het dossier gelijk aan het sjabloon.
3. **Interne tegenspraak in de S13-tekst en de dossierdekking.** `kosten`, `instrument` en `looptijd` van S13 en `dossier.json.maatregelen[m-saldering-einde].dekking` en `naam` zeggen nog 'de derving loopt tot en met 2026' en 'hoort bij 2026 en niet bij de horizon', terwijl `budgettair` -819 op de horizon zegt. De scorers hebben het goed gelezen (D8 in alle runs consistent), maar herschrijf de tekst, ook voor de publiekslezer.
4. **Subsidiebasis.** `m-isde`, `m-sah` en `m-warmtefonds` staan op de overheidsuitgave, `m-sp-isolatie` op investering min gasbesparing (4.4). Dit werkt tegen het schrappen en beslist het voorstel niet (gemeten in ronde 2); leg de basis per maatregel vast in de uitkomsttekst.
5. **Volume gasbesparing `m-sp-isolatie`.** De besparing (568 miljoen) gaat uit van de volle 500 m3 voor 1,5 miljoen woningen, terwijl de uitstoot in de runs op circa 55% van dat volume rust. Op de bovenkant van de band (825 miljoen) valt `m-sp-isolatie` uit het voorstel (ronde 2). Benoem dit als gevoeligheid.
6. **`m-saldering-einde` budgettair -819 is de laatste begrotingswaarde (2026) als structureel jaar voor 2030 en 2035.** Dat is een aanname; noem de extrapolatie in de uitkomsttekst en geef de kostenstatus van het budget `geschat` (kosten 0 mag `bron` blijven).
7. **Rest uit ronde 1 en 2:** `instructieHash` ontbreekt in run 2 (H8.5), 21 maatregelen op kosten `onbekend`, nullen zonder `aanname: true` bij run 3, `m-d66-batterijen` wordt uitsluitend op neveneffecten gekozen, en de huurkorting komt het pakket alleen binnen doordat het schrappen van de norm particuliere verhuurders met +1 compenseert. Niet opnieuw getoetst.

## Gecontroleerde claims en berekeningen

| # | Claim of berekening | Resultaat |
|---|---|---|
| 1 | Voorstel, score 87, verschil, verwacht en voorzichtig uit `resultaat.json` | Herberekend, exact gelijk (86,94; +2,76; 13,06; 9,34). |
| 2 | S13 `budgettair` -819 (-847 tot -684) in `sjabloon.json`; WON-1503 'EB-salderingsregeling 847.000 819.000' | Sjabloon, dossier en runs gelijk; citaat bevestigd voor 2025 en 2026, extrapolatie is aanname (herstelpunt 6). |
| 3 | D8 `m-saldering-einde` in alle runs | +2, +1, +2, +2; reden verwijst naar -819 en de band. |
| 4 | Terugzetten D8 op 0 | Geeft de uitkomst van ronde 2 terug (83,06; 16,94): het herstel verklaart de wijziging volledig. |
| 5 | Schrappen of behouden `m-saldering-einde` | Verwacht 13,08 tegenover 13,06: gelijkspel, geen gunstige schrapping meer. |
| 6 | S36 244 miljoen, S47 257 miljoen in sjabloon, dossier, runs | Gelijk; 28,79 en 30,33 euro per huishouden. |
| 7 | D8 en kostenrij van `m-isde`, `m-sah`, `m-hybride-norm`, `m-gl-huurkorting`, `m-d66-batterijen`, `m-sp-isolatie` | Consistent met dossier; geen nieuwe fout. |
| 8 | Kostenrijen runs tegenover dossier, alle maatregelen | Alleen `m-label-efg` en `m-warmtefonds` wijken af (herstelpunt 2). |
| 9 | Dossier-runs tegenover blinde bestanden | Gelijk na vertaling van S-nummers naar maatregel-ID. |
| 10 | Gevoeligheid en `robuust: false` | Overeenkomstig `resultaat.json`; overlap 0,86, 0,45 en 0,71. |
| 11 | Oude bedragen voor `m-label-efg` en `m-warmtefonds` ingezet | Saldering blijft behouden; warmtefonds en wijkaanpak wisselen (herstelpunt 2). |
