# Herkomst publiekstekst schulden

Bijgewerkt op 2026-11-27 voor de berekening van 2026-11-27 (`resultaat.json` `berekend`, `kaderVersie` 3, `methodiek` 1.14, `dossierMethodiek` 1.17). Dossier versie 3, status goedgekeurd (`dossier.json`, `dossier.toets-3.md`).

Elk getal en elk duidingsniveau in `publiek.json` staat letterlijk in de publicatiedata, het dossier, de inventaris, het resultaat, het kader, de signalering, de overlapstukken of hieronder. Niets zelf uitgerekend als nieuw resultaatgetal. Geen partijnamen. Geen beleidsscore, geen bewijslabel als woord bij een score op de pagina; wel `bewijs.label` zwak in de zekerheidstekst. "Middelste inkomen" is de gewone-taalweergave van mediaan. "Beste tien procent van de EU-landen" is P10 van de EU-27-schaal. Bron maatregelbedragen: `lib/data/publicatie/bestaanszekerheid-schulden.json` `wijzigingen` (gelijk aan dossier en inventaris).

Getallen uit `doelgroepoverlap.md` (niet allemaal in de JSON-bronnen van `getallencheck.py`, daarom hier herhaald waar de publiekstekst ze niet gebruikt): registervoorraad 724.110 huishoudens; 8,6 procent; SILC-achterstand 11,2 procent. De publiekstekst noemt 724.110 niet.

Duiding `klein` (`resultaat.json` / publicatie `duiding`, op `controle.voorzichtig` 1,625). Begrensde variant `varianten.begrensd.duiding` `klein` (H11.63). `verschilAantoonbaar` false. `robuust` false.

## vraag, situatie, kernzin

- Vraag: parafrase van de twee meetellende subdoelen in `kader.json` `subthemas[schulden].subdoelen` betalingsachterstand-lage-inkomens en problematische-schulden-register, plus de instrumenten in `resultaat.json` `voorstel`.
- Situatie: 11,2 (2025) `kader.json` / publicatie `subdoelen.betalingsachterstand-lage-inkomens.huidig`; P10 10,64 `schaal.p10`; 8,6 `problematische-schulden-register.huidig`; ankerschaal 0 tot 8,6 `schaal.p10` / `p90`. "Dicht bij" volgt kadertoelichting (NL 11,2 vlak boven P10). "Hoogste geopende meting" volgt `schaal` bron BES-059 / kadertoelichting.
- Kernzin: toegevoegd en geschrapt uit `resultaat.json` `voorstel.toegevoegd` / `.geschrapt`. Vervanging `wijzigingen[m-preferentie-afschaffen].vervangt` = `m-preferentie-publiek`. Afbouw `voorstel.afgebouwd` m-wsnp 10 jaar / `afbouwJaren` 10. Groepen `breedte.perGroep`: alle 0 of -1, niemand positief (`breedte.positief` 0). Duiding klein; begrensd klein; verschil niet aantoonbaar.

## watWeMeten en watMensenErvaren

- 11,2; 10,64; 31,98: kader/publicatie betalingsachterstand-lage-inkomens. `politiekDoel` null.
- 8,6; 0 tot 8,6: kader/publicatie problematische-schulden-register, ankerschaal. Andere definitie: kadertoelichting H11.30 / `doelgroepoverlap.md`.
- 3,5; 4,22: kader `betalingsachterstand` rol context. Telt niet mee.
- 19,8; 1,7; 5,6; 12,5: kader `rondkomen-subjectief` / publicatie, en `signalering.json` P-04. Noemer personen: kadertoelichting en BES-052, niet huishoudens.
- 28,1: kader `financiele-zorgen` / P-23.
- Toegang en voorwaarden niet gemeten: `toegang-schuldhulp` en `voorwaarden-schuldhulp` waarde null, KL-BES-010.
- P-04, P-24, P-23, P-05, P-15, P-17, P-28: `signalering.json` `omschrijving` en `koppeling.toelichting`, met actuele rol uit het kader (P-24 telt mee via problematische-schulden-register; de koppeling in de signalering is ouder). Geen partijnamen uit P-19, P-21, P-25. Nibud 38 / 13 / 25 / 2.515: P-04. Nibud 33 / 27: P-23. Wachttijd 13 dagen: P-05.

## watHetKabinetDoet

Bron: `inventaris.json` `huidigBeleid.omschrijving` en de maatregelen in `huidigBeleid.maatregelIds`, peildatum 2026-11-26. Partij- en kabinetsnamen weggelaten.
- [0] Wgs 199 (50-796); 11,29 euro; 38 gemeenten: `m-wgs-schuldhulp.kosten`. Extra 20 miljoen: `m-vroegsignalering`. Wsnp als wettelijke route: `m-wsnp.omschrijving` / `instrument`.
- [1] Beslagvrije voet, Wki 1 april 2024, clustering, basisdienstverlening, pauzeknop 2027, betaalmomenten, educatie zonder aparte horizonpost: dezelfde ids in `huidigBeleid.maatregelIds` en `inventaris.json`.
- [2] Wet schuldregelen; overzicht 30 tot 50 in 2030 en 10 tot 20 structureel: `m-integraal-schuldenoverzicht.kosten.toelichting`. Publieke preferentie: `m-preferentie-publiek`. Wat blijft en wat wegvalt: `resultaat.json` `voorstel.maatregelIds` / `.geschrapt`.

## maatregelen

Alle 2 toegevoegde en 4 geschrapte (`voorstel.toegevoegd`, `.geschrapt`). Namen en `randje` uit publicatie `wijzigingen`. "Dicht bij omslaan" alleen bij `randje` true (H11.64). Geen vrije marge: `marge` null met `reden`.
- verjaring-beperken: `instrument`; kosten 5 (1-20); budgettair 0; `marge` null, reden laagste inkomensgroep sterk achteruit. `randje` false.
- preferentie-afschaffen: `instrument`; `vervangt` m-preferentie-publiek; kosten 8 (2-32); budgettair 40 (10-160); `dekking.eigen` false in inventaris. `randje` true.
- integraal-schuldenoverzicht (schrappen): 30-50 / 10-20; horizon 27,5 (20-35). `randje` true.
- preferentie-publiek (schrappen): kosten 5 (1-20); budgettair 0; `marges.reden` vervangen door variant m-preferentie-afschaffen. `randje` false.
- wki (schrappen): 1 april 2024; kosten/budgettair 8 (2-32). `randje` true.
- wsnp (schrappen): `instrument`; kosten 80 (20-320); budgettair 0; `afbouwJaren` 10. `randje` true.

## afwijking

Leeg: alle `wijzigingen[].ijkpunt` zijn `null`. Geen `ijkpunt.json` met overeenstemming nee.

## wieMerktIets

Richting: `breedte.perGroep` (begrensd -2 tot +2). Aantallen: `groepen[].aantalPersonen` (7099700, 1474300, 3347100, 3993300, 72200, 572500, 544300, 408100, 289000, 142242). Kwetsbaar institutioneel en overig-buiten-statistiek: `kader.json` groepsindeling / publicatie `kwetsbaar` true. Oorzaken per maatregel: `wijzigingen[].groepen` (schrappen keert het teken om in de toelichting, zonder nieuwe som in de publiekstekst). Laagste inkomens: `laagsteInkomens` per wijziging (+1 op beide toevoegingen, +1 op overzicht/wki/wsnp dus achteruit bij schrappen, -1 op preferentie-publiek). Geen opgetelde som in de tekst. `breedte.positief` 0.

## kosten

- Maatschappelijke kosten per wijziging: `wijzigingen[].kosten`. Geen zelf opgeteld saldo in de tekst. Per huishouden: `kostenPerHuishouden.p50` -8,616, in de tekst ongeveer 8,6 euro minder.
- Budgettaire posten: `wijzigingen[].budgettair.waarde` 40, 27,5, 8, 0, 0. Geen som van het pakket in de tekst. Geen eigen opbrengst of besparing bij preferentie-afschaffen: inventaris `dekking.eigen` false. Overdracht versus uitvoering: `kader.json` maatschappelijke-kosten en methodiek 4.4.
- Kosten wegen bijna niet: `uitsplitsing.kosten` 0,761 van totaal 2,637.

## zekerheid

- Ruimte klein: publicatie/resultaat `duiding`. Voorzichtig 1,625: `controle.voorzichtig`. Begrensd klein: `varianten.begrensd.duiding` en `voorzichtig` 1,190 (H11.63). Aantoonbaar: `verschilAantoonbaar` false. Niet robuust: `robuust` false; `gevoeligheid` drie varianten met `beter` true (schaal P25-P75; zonder betalingsachterstand-lage-inkomens; zonder problematische-schulden-register).
- 10,64 en 8,6: publicatie `waardeHuidigBeleid` / `waardeVoorstel` (registervoorstel 8,576, in de tekst 8,6 op één decimaal). Huidig 11,2 en 8,6. Reeks 7,7 / 14,3 / 11,2: kadertoelichting betalingsachterstand-lage-inkomens. Getoonde registerstand `nu` 0.
- Bewijs zwak, aandeel 0: publicatie `bewijs`. Soorten aanname/indicatief: `wijzigingen[].effecten.soorten`. Geen ijkpunt: alle `ijkpunt` null.
- Randje: publicatie/resultaat `marges` / `randje`. Redenen null-marge: harde regel laagste inkomens (verjaring); vervanging preferentie-publiek.
- Uitsplitsing 2,637 / 1,323 / 0,761 / 0,553: publicatie `uitsplitsing`, in de tekst 2,6 / 1,3 / 0,8 / 0,6.

## totstandkoming

27 november 2026: `resultaat.json` `berekend`. Methodiek 1.14 en dossiermethodiek 1.17: resultaatvelden. Kaderversie 3. Beleid 26 november: `inventaris.json` `peildatum`. Drie runs plus spiegel: methodiek H11.40; scoringbestanden in de map. Dossier goedgekeurd: `dossier.json` `status`, `dossier.toets-3.md`. Geen ijkpuntbestand met status goedgekeurd.
