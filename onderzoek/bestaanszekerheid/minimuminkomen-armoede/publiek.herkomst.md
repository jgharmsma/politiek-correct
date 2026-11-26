# Herkomst publiekstekst minimuminkomen-armoede

Bijgewerkt op 2026-11-26 voor de berekening van 2026-11-26 (`resultaat.json` `berekend`, `kaderVersie` 2, `methodiek` 1.14, `dossierMethodiek` 1.17). Dossier versie 3, status goedgekeurd (`dossier.json`, `dossier.toets-3.md`).

Elk getal en elk duidingsniveau in `publiek.json` staat letterlijk in de publicatiedata, het dossier, de inventaris, het resultaat, het kader, de signalering, de overlapstukken of hieronder. Niets zelf uitgerekend als nieuw resultaatgetal. Geen partijnamen. Geen beleidsscore, geen bewijslabel als woord bij een score op de pagina; wel `bewijs.label` zwak in de zekerheidstekst, zoals het huurvoorbeeld. "Middelste inkomen" is de gewone-taalweergave van mediaan. "Beste tien procent van de EU-landen" is P10 van de EU-27-schaal. Bron maatregelbedragen: `lib/data/publicatie/bestaanszekerheid-minimuminkomen-armoede.json` `wijzigingen` (gelijk aan dossier en inventaris).

Getallen uit `overlap-gevoeligheid.md` (niet in de JSON-bronnen van `getallencheck.py`, daarom hier herhaald): overlap per run 0,3 tot 0,4; achterstand 4,1 / 13,0 / 29,7; duiding klein; aantoonbaar nee. Overlap uit doelgroeptabel 1,0; achterstand 8,1 / 15,6 / 24,7; duiding beperkt; aantoonbaar ja. Waarschuwing onbegrensd 115 en 116; huidige stand kloof 106; huidig 16,0 tegen P10 16,62.

## vraag, situatie, kernzin

- Vraag: parafrase van de twee meetellende subdoelen in `kader.json` `subthemas[minimuminkomen-armoede].subdoelen` armoederisico en armoedekloof, plus de instrumenten in `resultaat.json` `voorstel`.
- Situatie: 13,4 (2025) `kader.json` / publicatie `subdoelen.armoederisico.huidig`; P10 12,04 `schaal.p10`; 16,0 `armoedekloof.huidig`; P10 16,62. "Dicht bij" en "voorbij" volgen de opdracht en kadertoelichting (NL 13,4 tussen P10 en P25; NL 16,0 onder P10).
- Kernzin: toegevoegd en geschrapt uit `resultaat.json` `voorstel.toegevoegd` / `.geschrapt`. Groepen `breedte.perGroep`: werknemer +2, sociale-voorziening +2, pensioen +2, overig-zonder-inkomen +2, schoolkind-student -1. Duiding `beperkt` (`resultaat.json` / publicatie `duiding`, op `controle.voorzichtig` 10,24). Begrensde variant `varianten.begrensd.duiding` `klein` (H11.63). Overlapzin: opdracht plus `overlap-gevoeligheid.md`.

## watWeMeten en watMensenErvaren

- 13,4; 12,04; 16,0; 16,62: kader/publicatie, zie situatie. `politiekDoel` null bij beide.
- 35 procent, 170 duizend, 2018: `kader.json` / publicatie `niet-gebruik-bijstand.huidig` en citaat BES-047. Telt niet mee: `schaal` null, KL-BES-015.
- CBS/SCP/Nibud andere meting: kadertoelichting armoederisico (3,1 procent 2024 voorlopig) en `doelgroepoverlap.md` (3,0 procent, 523,8 duizend definitief). In de tekst bij P-02 de signaleringscijfers 3,1 en 551 duizend, niet de latere StatLine-noemer, omdat P-02 die longread volgt.
- Voorwaarden niet gemeten: `voorwaarden-bijstand` rol context, waarde null.
- P-03, P-02, P-01, P-20, P-18, P-16, P-27, P-12: `signalering.json` `omschrijving` en `koppeling.toelichting`. Geen partijnamen uit P-09, P-10, P-11, P-13. P-12 zonder partijnamen; kostendelersnorm staat in de inventaris (`m-bijstand-participatiewet`).

## watHetKabinetDoet

Bron: `inventaris.json` `huidigBeleid.omschrijving` en de maatregelen in `huidigBeleid.maatregelIds`, peildatum 2026-11-26. Partij- en kabinetsnamen weggelaten.
- [0] WML 15,29; 2,00 procent; 14,99; 2.385: `m-wml-indexatie.instrument`.
- [1] Bijstandsnormen 2.027,79 en 1.419,46; 354 duizend; 7,39 miljard: omschrijving huidig beleid en `m-bijstand-participatiewet`. Begeleiding blijft: staat in `voorstel.maatregelIds` zonder toegevoegd/geschrapt. Noodfonds 105 / 193 / 500.000: `m-noodfonds-energie`. Telt niet mee: `resultaat.json` `waarschuwingen` en `buitenBeoordeling`.
- [2] Kindregelingen 5.128 / 5.049 / 4.985 / 4.575: omschrijving huidig beleid (circa). Proactief 8,2 tot 30,1; 57.950; knikpunt 150 miljoen, 9,95 en 12,8: `m-proactief-bijstand`, `m-wkb-afbouw-steiler`, `m-wkb-knikpunt-verzachting`. Geschrapt: `voorstel.geschrapt`. Steilere afbouw blijft. Arbeidskorting 173; armoede 2,6 procent: omschrijving huidig beleid.

## maatregelen

Alle 6 toegevoegde en 7 geschrapte (`voorstel.toegevoegd`, `.geschrapt`). Namen en `randje` uit publicatie `wijzigingen`. "Dicht bij omslaan" alleen bij `randje` true (H11.64).
- ambtshalve: `instrument`; kosten 90 (22,5-360); budgettair 1.500 (375-6000); `inventaris.json` `budgettair.toelichting` (helft van 35 procent, ruwweg 1,3 mld, midden 1,5 mld). `randje` false.
- huurtoeslag-plus: 149 euro; budgettair 2915 (1500-6000); kosten 15 (3,75-60); pakket 6,0 miljard: `instrument.omvang` en inventaris-toelichting. `randje` true.
- niet-willen-werken: `instrument`; kosten 20 (5-80); budgettair -150 (-600 tot -37,5). Groep sociale-voorziening -1. `randje` true.
- partnertoets: `instrument`; ruimer dan kostendelersnorm 0,4 miljard; budgettair 820 (200-3200); kosten 20 (5-80). `randje` true.
- wkb-103-114: 103 tot 114; `vervangt` m-wkb; budgettair 3110 (775-6000); kosten 10 (2,5-40); restant 6,0 min 2,90 in inventaris-toelichting. `randje` true.
- wml-5: 5 procent; 17,88 euro in 2030; 18 jaar; 3,5 miljard / 0,4 miljard; budgettair 3515 (400-7000); kosten 15 (3,75-60); `vervangt` m-wml-indexatie. `randje` true.
- akw (schrappen): 5.127,685 / 5.049,130; kosten 40 (10-160); schoolkind-student +2 op de maatregel, dus -2 bij schrappen. `randje` true.
- wkb (schrappen): 4.985,120 / 4.575,031; `marges.reden` vervangen door variant m-commissie-wkb-103-114. `randje` false.
- wml-indexatie (schrappen): 15,29; `marges.reden` vervangen door m-wml-5-gekoppeld. `randje` false.
- kindregeling-samenvoeging (schrappen): `instrument`; kosten 40 (10-160); `marges.reden` conflict met m-commissie-wkb-103-114. `randje` false.
- proactief (schrappen): 8,2 / 30,1; kosten 30 (15-60); gedekt uit S42 / m-wkb-afbouw-steiler. `randje` true.
- basisniveau (schrappen): geen raming; kosten/budgettair 50 (12,5-200). `randje` true.
- knikpunt (schrappen): 9,95 / 12,8; 150 miljoen in 2027; kosten 0 (0-5); groepen alle 0. `randje` true.

## afwijking

Leeg: alle `wijzigingen[].ijkpunt` zijn `null`. Geen `ijkpunt.json` met overeenstemming nee.

## wieMerktIets

Richting: `breedte.perGroep` (begrensd -2 tot +2). Aantallen: `groepen[].aantalPersonen` (7099700, 572500 weergegeven als 572 duizend, 3347100, 408100, 1474300, 544300, 72200, 3993300, 289000, 142242). Kwetsbaar institutioneel en overig-buiten-statistiek: `kader.json` groepsindeling / publicatie `kwetsbaar` true. Oorzaken per maatregel: `wijzigingen[].groepen` (schrappen keert het teken om in de toelichting, zonder nieuwe som in de publiekstekst). Laagste inkomens: `laagsteInkomens` per wijziging (+2 op de inkomensmaatregelen, -1 op niet-willen-werken); geen opgetelde som in de tekst.

## kosten

- Maatschappelijke kosten per wijziging: `wijzigingen[].kosten`. Geen zelf opgeteld saldo in de tekst. Per huishouden: `kostenPerHuishouden.p50` 0,328, in de tekst ongeveer 0,3 euro.
- Budgettaire posten: `wijzigingen[].budgettair.waarde` 3515, 3110, 2915, 1500, 820, -150, 5089 (akw), 4598 (wkb). Geen som van het pakket in de tekst. Dekking: alleen proactief had `dekking.eigen` via steilere WKB; die steilere afbouw blijft in `voorstel.maatregelIds`. Overdracht versus uitvoering: `kader.json` maatschappelijke-kosten en methodiek 4.4.
- Kosten wegen bijna niet: `uitsplitsing.kosten` -0,189 van totaal 15,55.

## zekerheid

- Duiding beperkt: publicatie/resultaat `duiding`. Voorzichtig 10,24: `controle.voorzichtig`. Begrensd klein: `varianten.begrensd.duiding` en `voorzichtig` 4,65 (H11.63). Overlapgetallen: `overlap-gevoeligheid.md` (hierboven herhaald) en `resultaat-overlap-laag.json` achterstand 4,11 / 13,01 / 29,73; `resultaat.json` 8,07 / 15,55 / 24,68. Aantoonbaar: laag `verschilAantoonbaar` false, hoofd `true`. Bovengrens-uitleg: `overlap-gevoeligheid.md` alinea 2.
- 13,5 en 13,2: publicatie `waardeHuidigBeleid` 13,476 en `waardeVoorstel` 13,203 (één decimaal). Kloof 16,62: `waardeHuidigBeleid` / `waardeVoorstel` armoedekloof (schaal stopt; `nu` 100). Huidig 16,0.
- Bewijs zwak, aandeel 0: publicatie `bewijs`. Soorten aanname/indicatief: `wijzigingen[].effecten`. Pakket 6,0 miljard: inventaris. Geen ijkpunt: alle `ijkpunt` null.
- Randje: publicatie/resultaat `marges` / `randje`. Redenen null-marge: conflict kindregeling; vervanging wkb en wml-indexatie.
- Uitsplitsing 15,55 / 10,68 / 5,06 / -0,19: publicatie `uitsplitsing`, in de tekst 15,6 / 10,7 / 5,1 / -0,2. Noodfonds: `waarschuwingen`.

## totstandkoming

26 november 2026: `resultaat.json` `berekend`. Methodiek 1.14 en dossiermethodiek 1.17: resultaatvelden. Kaderversie 2. Beleid 26 november: `inventaris.json` `peildatum`. Drie runs plus spiegel: methodiek H11.40; scoringbestanden in de map. Dossier goedgekeurd: `dossier.json` `status`, `dossier.toets-3.md`. Geen ijkpuntbestand met status goedgekeurd.
