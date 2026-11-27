# Herkomst publiekstekst toeslagenstelsel

Bijgewerkt op 2026-11-27 voor de berekening van 2026-11-27 (`resultaat.json` `berekend`, `kaderVersie` 3, `methodiek` 1.14, `dossierMethodiek` 1.17). Dossier versie 2, status goedgekeurd (`dossier.json`, `dossier.toets-2.md`).

Elk getal en elk duidingsniveau in `publiek.json` staat letterlijk in de publicatiedata, het dossier, de inventaris, het resultaat, het kader, de signalering, de overlapstukken of hieronder. Niets zelf uitgerekend als nieuw resultaatgetal. Geen partijnamen. Geen beleidsscore, geen bewijslabel als woord bij een score op de pagina; wel `bewijs.label` zwak in de zekerheidstekst, zoals het huurvoorbeeld. Bron maatregelbedragen: `lib/data/publicatie/bestaanszekerheid-toeslagenstelsel.json` `wijzigingen` (gelijk aan dossier en inventaris).

Getallen uit `doelgroepoverlap.md` (niet in de JSON-bronnen van `getallencheck.py`, daarom hier herhaald): overlap niet-gebruik zorg en huur 6,8 procent van de zorgtoeslag-niet-gebruikers (40.442 van 595.826) en 21,4 procent van de huurtoeslag-niet-gebruikers (37.210 van 173.832); onder de helft (H11.33). Panteia 11,8 en 11,0 tegen CPB 12,4 en 12,0.

## vraag, situatie, kernzin

- Vraag: parafrase van de twee meetellende subdoelen in `kader.json` `subthemas[toeslagenstelsel].subdoelen` niet-gebruik-zorgtoeslag en niet-gebruik-huurtoeslag, plus de instrumenten in `resultaat.json` `voorstel`.
- Situatie: 12,4 (2021) `kader.json` / publicatie `subdoelen.niet-gebruik-zorgtoeslag.huidig`; 12,0 `niet-gebruik-huurtoeslag.huidig`; schaal 0 tot 19,4 en 0 tot 22 `schaal.p10` / `p90`, basis anker (geen EU-27).
- Kernzin: toegevoegd en geschrapt uit `resultaat.json` `voorstel.toegevoegd` / `.geschrapt`. Vervanging zorg, huur en kindgebonden budget: `wijzigingen.m-volt-huishoudtoelage.vervangt` en `marges.reden`. Kinderopvangtoeslag vervangen door directe financiering: `marges.m-kinderopvangtoeslag.reden`; telt niet mee: `buitenBeoordeling` en `waarschuwingen`. Groepen `breedte.perGroep`: sociale-voorziening +2, pensioen +2, werknemer +1, zelfstandige +1, schoolkind-student -1. Duiding `beperkt` (`resultaat.json` / publicatie `duiding`, op `controle.voorzichtig` 13,44). Begrensde variant `varianten.begrensd.duiding` ook `beperkt` (H11.63: geen andere duiding, daarom geen contrastzin over omslaan). `verschilAantoonbaar` true. `robuust` true.

## watWeMeten en watMensenErvaren

- 12,4; 11,8; 12,0; 11,0; 19,4; 22: kader/publicatie, zie situatie. `politiekDoel` null bij beide. Panteia 11,8 en 11,0: kader `indicator` en `toelichting`.
- 8,5; bijna 15; 8,0; 7: publicatie/kader `niet-gebruik` (kindgebonden budget) `huidig` 8,5 en citaat 2016; Panteia 8,0 en SZW 7 procent in kadertoelichting. Telt niet mee: `rol` context, `schaal` null.
- Terugvorderingen en uitvoeringslast niet gemeten: `terugvorderingen-toeslagen` en `uitvoeringslast-toeslagen` waarde null. Kinderopvangtoeslag telt niet mee: `buitenBeoordeling`.
- P-07, P-13, P-09: `signalering.json` `omschrijving` en `koppeling.toelichting`. Partijnamen weggelaten. P-09 is gekoppeld aan minimuminkomen-armoede; in de tekst als signaal over toeslagen, met de koppeling dat het hier niet meetelt.

## watHetKabinetDoet

Bron: `inventaris.json` `huidigBeleid.omschrijving` en de maatregelen in `huidigBeleid.maatregelIds`, peildatum 2026-11-26. Partij- en kabinetsnamen weggelaten.
- [0] 8.561; 1.680; 3.223; 7.331; 1,6 miljoen; 4.575; 8.743: omschrijving huidig beleid en `m-zorgtoeslag` / `m-huurtoeslag` / `m-wkb` / `m-kinderopvangtoeslag`. Telt niet mee KOT: `buitenBeoordeling`.
- [1] 427; 215,9; 211,4; 2.128; 210,0: `m-dienst-toeslagen.instrument.omvang`. Automatisch uitkeren blijft: staat in `voorstel.maatregelIds` zonder toegevoegd/geschrapt. 50 (12,5 tot 200): `inventaris.json` `m-automatisch-uitkeren`.
- [2] Aangekondigd en wat het voorstel schrapt: `voorstel.geschrapt` versus ids die blijven (`m-automatisch-uitkeren`, `m-kot-directe-financiering`). 0,58; 30.686: `m-huur-eigen-bijdrage-plus`, `m-vermogensgrens-zorg-wkb`. 2,3 miljoen / 1,0 miljard: omschrijving huidig beleid (IBO 2016). Telt niet mee: subdoel terugvorderingen waarde null.

## maatregelen

Alle 1 toegevoegde en 9 geschrapte (`voorstel.toegevoegd`, `.geschrapt`). Namen zonder partijnamen. "Dicht bij omslaan" alleen bij `randje` true (H11.64). `vervangt` zichtbaar in de tekst, naar het herstelpunt bij minimuminkomen-armoede.
- volt-huishoudtoelage: `instrument` 3.240 / 1.262 / 3.137 / 3.974; studenten uitgezonderd; `vervangt` zorg, huur, wkb; kosten 200 (50-800); budgettair 60100 (30050-120200); 59,9 miljard: `instrument.omvang`. `dekking.eigen` false. `marge` null zonder reden. `randje` false.
- dienst-toeslagen: 215,9 / 210,0 / 211,4 / 427 (210-658). `marge` 4,66. `randje` false.
- harmoniseren: geen eurobedrag; kosten/budgettair 20 (5-80). `marge` 0,043. `randje` true.
- huur-eigen-bijdrage-plus: 0,58; 1,6 miljoen; budgettair -11 (-22 tot -5,5), in de tekst 11 miljoen ombuiging (5,5 tot 22); kosten 2 (0,5-8); `vervangt` m-huurtoeslag. `marge` null zonder reden. `randje` false.
- huurtoeslag: 7,58; 6.746,0 / 7.330,7; kosten 5 (1,25-20); `marges.reden` vervangen door m-volt-huishoudtoelage. `randje` false.
- kinderopvangtoeslag: 6.606,8 / 8.743,2; `marges.reden` vervangen door m-kot-directe-financiering; telt niet mee: `buitenBeoordeling`. `randje` false.
- kindregeling-samenvoeging: `instrument`; 3,3 miljoen in 2027; kosten 40 (10-160); `vervangt` m-wkb. `marge` null zonder reden. `randje` false.
- vermogensgrens: 30.686; budgettair -200 (-800 tot -50), in de tekst 200 miljoen ombuiging (50 tot 800); kosten 5 (1,25-20); groepen zelfstandige -1 en pensioen -1. `marge` 0,072. `randje` true.
- wkb: 4.985,1 / 4.575,0; `marges.reden` vervangen door m-volt-huishoudtoelage. `randje` false.
- zorgtoeslag: 1.680 / 3.223; 8.119,6 / 8.560,8; `marges.reden` vervangen door m-volt-huishoudtoelage. `randje` false.

## afwijking

Leeg: alle `wijzigingen[].ijkpunt` zijn `null`. Geen `ijkpunt.json` met overeenstemming nee.

## wieMerktIets

Richting: `breedte.perGroep` (begrensd -2 tot +2). Aantallen: `groepen[].aantalPersonen` (7099700, 572500 weergegeven als 572 duizend, 3347100, 1474300, 72200, 544300, 408100, 3993300, 289000, 142242). Kwetsbaar institutioneel en overig-buiten-statistiek: `kader.json` groepsindeling / publicatie `kwetsbaar` true. Oorzaken per maatregel: `wijzigingen[].groepen` (schrappen keert het teken om in de toelichting, zonder nieuwe som in de publiekstekst). Laagste inkomens: `laagsteInkomens` +2 op m-volt-huishoudtoelage; geen opgetelde som in de tekst.

## kosten

- Maatschappelijke kosten per wijziging: `wijzigingen[].kosten`. Geen zelf opgeteld saldo in de tekst. Per huishouden: `kostenPerHuishouden.p50` -34,002, in de tekst ongeveer 34 euro minder.
- Budgettaire posten: `wijzigingen[].budgettair.waarde` 60100, 8561, 7331, 4575, 8743, 427, -11, -200, 40, 20. Geen som van het pakket in de tekst. Dekking: alleen Dienst Toeslagen had `dekking.eigen` true (begroting); die uitvoering wordt geschrapt. Overdracht versus uitvoering: `kader.json` maatschappelijke-kosten en methodiek 4.4.
- Kosten wegen bijna niet: `uitsplitsing.kosten` 1,87 van totaal 56,13.

## zekerheid

- Duiding beperkt: publicatie/resultaat `duiding`. Voorzichtig 13,44: `controle.voorzichtig` 13,445. `verschilAantoonbaar` true. `robuust` true. Geen waarschuwing over mislukte controle in `resultaat.json` `waarschuwingen`. Begrensd beperkt: `varianten.begrensd.duiding` (zelfde woord, H11.63). 14,1 en 8,2: publicatie `waardeHuidigBeleid` 14,074 en `waardeVoorstel` 8,239 (één decimaal). Huur 14,2 en 9,5: 14,228 en 9,467. Ander pakket zonder huurindicator: `gevoeligheid` variant `zonder subdoel niet-gebruik-huurtoeslag`, overlap 0,69.
- 12,4 / 19,4 en 12,0 / 22: kader huidig en schaal. Overlap 6,8 en 21,4: `doelgroepoverlap.md` (hierboven herhaald).
- Bewijs zwak, aandeel 3,3 procent: publicatie `bewijs.aandeelGekwantificeerd` 0,0333. Soorten aanname/indicatief: scoringsruns / dossiertoets. Geen ijkpunt: alle `ijkpunt` null.
- Randje true: `m-harmoniseren-begrippen` (marge 0,043) en `m-vermogensgrens-zorg-wkb` (marge 0,072). Berekende marge, niet randje: `m-dienst-toeslagen` (4,66). Null-marge met reden vervanging: zorg, huur, wkb (volt) en kinderopvangtoeslag (kot-directe). Null-marge zonder reden: volt-huishoudtoelage, huur-eigen-bijdrage-plus, kindregeling-samenvoeging. Geen zin "stevig" bij ontbrekende marge (publiek.toets.md).
- Uitsplitsing 56,13 / 55,15 / 1,87 / -0,90: publicatie `uitsplitsing`, in de tekst 56,1 / 55,1 / 1,9 / -0,9. KOT bevroren: `waarschuwingen`.

## totstandkoming

27 november 2026: `resultaat.json` `berekend`. Methodiek 1.14 en dossiermethodiek 1.17: resultaatvelden. Kaderversie 3. Beleid 26 november: `inventaris.json` `peildatum`. Drie runs plus spiegel: methodiek H11.40; scoringbestanden in de map. Dossier goedgekeurd: `dossier.json` `status`, `dossier.toets-2.md`. Geen ijkpuntbestand met status goedgekeurd.
