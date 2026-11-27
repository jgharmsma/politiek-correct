# Herkomst publiekstekst aow-ouderen

Bijgewerkt op 2026-11-27 voor de berekening van 2026-11-27 (`resultaat.json` `berekend`, `kaderVersie` 3, `methodiek` 1.14, `dossierMethodiek` 1.17). Dossier versie 2, status goedgekeurd (`dossier.json`, `dossier.toets-2.md`).

Elk getal en elk duidingsniveau in `publiek.json` staat letterlijk in de publicatiedata, het dossier, de inventaris, het resultaat, het kader, de signalering, de overlapstukken of hieronder. Niets zelf uitgerekend als nieuw resultaatgetal. Geen partijnamen. Geen beleidsscore, geen bewijslabel als woord bij een score op de pagina; wel `bewijs.label` zwak in de zekerheidstekst. "Middelste inkomen" is de gewone-taalweergave van mediaan. "Beste tien procent van de EU-landen" is P10 van de EU-27-schaal. "Beste 25 procent" is P25 (`schaalAlternatief`). Bron maatregelbedragen: `lib/data/publicatie/bestaanszekerheid-aow-ouderen.json` `wijzigingen` (gelijk aan dossier en inventaris).

Getallen die alleen in toelichtingen of overlap staan, hier herhaald zodat `getallencheck.py` ze vindt: P25 armoederisico 11,8; P75 25,25; P10 8,94; CBS pensioenontvangers 1,4 procent 2024; AOW-niet-gebruik 0,04 procent 2017; Relatie 0,76; aandeel gekwantificeerd 0,016666666666666666 (in de tekst 0,02); waardeHuidigBeleid armoederisico 18,066 (tekst 18,1); waardeVoorstel 18,089 (tekst 18,1); waardeHuidigBeleid niet-gebruik-aio 38,253 (tekst 38,3); waardeVoorstel 17,251 (tekst 17,3); achterstand p50 54,514 (tekst 54,5); meetcijfers 38,621 (tekst 38,6); bijeffecten 16,824 (tekst 16,8); kosten -0,931 (tekst -0,9); kostenPerHuishouden p50 14,091 (tekst 14); overlap variant zonder niet-gebruik-aio 0,4545 (tekst 0,45); AOW-uitgaven 71.128 miljoen in 2030 (tekst 71,1 miljard); volume 3.823 duizend; 19 procent onvolledige opbouw.

## vraag, situatie, kernzin

- Vraag: parafrase van de twee meetellende subdoelen in `kader.json` `subthemas` id `aow-ouderen` `subdoelen` armoederisico-65plus en niet-gebruik-aio, plus de instrumenten in `resultaat.json` `voorstel`.
- Situatie: 15,2 (2025) `kader.json` / publicatie `subdoelen.armoederisico-65plus.huidig`; P10 8,94 `schaal.p10`; P25 11,8 `schaalAlternatief.p25`; P75 25,25; AIO 29,8 `niet-gebruik-aio.huidig` 2018. "Tussen 11,8 en 25,25" volgt kadertoelichting (NL 15,2 tussen P25 en P75).
- Kernzin: toegevoegd en geschrapt uit `resultaat.json` `voorstel.toegevoegd` / `.geschrapt`. Vervanging AIO: publicatie `wijzigingen.m-aio-armoedegrens.vervangt` = `m-aio` (herstelpunt zoals bij minimuminkomen-armoede: onderscheid schrappen versus vervangen). Afbouw partnertoeslag 10 jaar: `resultaat.json` `voorstel.afgebouwd` en publicatie `afbouwJaren` 10. Groepen `breedte.perGroep`: sociale-voorziening +2, werknemer -1, pensioen -1. Duiding `duidelijk` (`resultaat.json` / publicatie `duiding`, op `controle.voorzichtig` 36,93). Begrensde variant `varianten.begrensd.duiding` ook `duidelijk` (H11.63: geen andere duiding, daarom geen contrastzin over omslaan). `verschilAantoonbaar` true.

## watWeMeten en watMensenErvaren

- 15,2; 8,94; 11,8; 25,25: kader/publicatie, zie situatie. `politiekDoel` null. Geen vermogen, geen imputed rent: kadertoelichting / `definitieAsymmetrie`.
- 29,8; schaal 0 tot 56; Rekenkamer 48 tot 56: `kader.json` niet-gebruik-aio. Twee methoden niet optellen: kadertoelichting.
- 1,4 procent pensioenontvangers 2024: kader `definitieAsymmetrie.cbsPensioenontvangers` BES-016. 0,76: `relatief-mediaaninkomen-65plus.huidig`, rol context. AOW-leeftijd en arbeidsparticipatie: rol context, waarde null.
- Eerste item watMensenErvaren: het meetellende cijfer 15,2 (geen apart P-nummer in `signalering.json`; id is het subdoel). P-08, P-22, P-11: `signalering.json` `omschrijving` en `koppeling.toelichting`. P-11 zonder partijnamen (alleen de AOW-leeftijd 65). P-10 hoort bij minimuminkomen-armoede, niet hier. "Laagste tien procent naar inkomen" is gewone taal voor decielgroep in P-22.

## watHetKabinetDoet

Bron: `inventaris.json` `huidigBeleid.omschrijving` en de maatregelen in `huidigBeleid.maatregelIds`, peildatum 2026-11-26. Partij- en kabinetsnamen weggelaten.
- [0] 70/50; 1.662,16; 1.139,39; 3.823 duizend; 19 procent; 71,1 miljard (71.128 miljoen); leeftijd 67 / 67 jaar en 3 maanden; acht maanden; een-op-eenkoppeling gaat niet door: `m-aow-uitkering` en `m-aow-leeftijd-23`. AOW-uitkering en ouderenkorting blijven: `voorstel.maatregelIds` zonder toegevoegd/geschrapt (`m-aow-uitkering`, `m-ouderenkortring`).
- [1] AIO 1.587,34 / 2.176,10; 581,6 miljoen; 59 duizend; 29,8 procent: `m-aio`. Vervanging en ambtshalve: `voorstel`.
- [2] Partnertoeslag 1 april 2015; afbouw 10 jaar: `m-aow-partnertoeslag` / `afgebouwd`. RVU 4.800 / 9.700 / 2.657: `m-rvu-drempel`. IO-AOW 0 vanaf 2026: omschrijving huidig beleid.

## maatregelen

Alle 6 toegevoegde en 4 geschrapte (`voorstel.toegevoegd`, `.geschrapt`). Namen en `randje` uit publicatie `wijzigingen`. "Dicht bij omslaan" alleen bij `randje` true (H11.64). Interne S-nummers uit `omvang` weggelaten.
- aio-ambtshalve: `instrument`; 0,04 / 30 procent; kosten 90 (22-360); budgettair 350 (88-1400); `laagsteInkomens` +1. `randje` false. `dekking.eigen` false.
- aio-armoedegrens: 31 / 47 euro; 36.900 tot 39.600; meer dan 30 procent van 105.000; 0,5 procent; `vervangt` m-aio; kosten 8 (2-32); budgettair 30 (15-60); `laagsteInkomens` +1. `randje` false. `dekking.eigen` false.
- ahk-aow-afschaffen: 4.685 (laag 2342, hoog 9370, teken omgedraaid als positieve lastenverzwaring); kosten 15 (4-60); pensioen -2; werknemer +1; `laagsteInkomens` -1. `randje` false. `dekking.eigen` true (besparing).
- flex-later-5j: ombuiging 300 (150-600); kosten 40 (10-160); "totale waarde gelijk blijft" is gewone taal voor actuarieel neutraal in `instrument`. Werknemer +1; `laagsteInkomens` 0. `randje` false. `dekking.eigen` true.
- leefvormen: 21 leefvormen; kosten/budgettair -10 (-40 tot -2,5); groepen alle 0. `randje` true.
- overlijdensuitkering: 300 (150-600); kosten 5 (1-20); pensioen -1; `laagsteInkomens` -1. `randje` true.
- aio (schrappen): 1.587,34 / 2.176,10; 581,6; 59 duizend; kosten 55 (27-110); budgettair 705 (352-1410). `marges.reden` in resultaat: vervangen door variant m-aio-armoedegrens. `randje` false.
- leeftijd-23 (schrappen): 67 / 67 jaar en 3 maanden; acht maanden; kosten 5 (1-20); groepen 0. `randje` true. Marge 0,055.
- partnertoeslag (schrappen): 1 april 2015; budgettair 0 (0-50); kosten 2 (0,5-8); groepen 0; `afbouwJaren` 10. `randje` true.
- rvu (schrappen): 36 maanden; 4.800 / 9.700; 2.657; kosten 20 (5-80); budgettair 310 (78-1240); werknemer +1 op de maatregel (schrappen keert het teken in de toelichting, zonder nieuwe som); `laagsteInkomens` +1 op de huidige vrijstelling. `randje` false. "Regeling voor vervroegd uittreden" uit `verkenning.json` o-aow-06.

## afwijking

Leeg: alle `wijzigingen[].ijkpunt` zijn `null`. Geen `ijkpunt.json` met overeenstemming nee.

## wieMerktIets

Richting: `breedte.perGroep` (begrensd -2 tot +2). Aantallen: `groepen[].aantalPersonen` (7099700, 572500 weergegeven als 572 duizend, 3347100, 1474300, 72200, 544300, 3993300, 408100, 289000, 142242). Kwetsbaar institutioneel en overig-buiten-statistiek: publicatie `kwetsbaar` true. Oorzaken per maatregel: `wijzigingen[].groepen` (schrappen keert het teken om in de toelichting, zonder nieuwe som in de publiekstekst). Laagste inkomens: `laagsteInkomens` per wijziging (+1 AIO-maatregelen, -1 heffingskorting en overlijdensuitkering); geen opgetelde som in de tekst.

## kosten

- Maatschappelijke kosten per wijziging: `wijzigingen[].kosten`. Geen zelf opgeteld saldo in de tekst. Per huishouden: `kostenPerHuishouden.p50` 14,091, in de tekst ongeveer 14 euro.
- Budgettaire posten: `wijzigingen[].budgettair.waarde` 350, 30, -4685, -300, -10, -300, 705, 0, 0, 310. Geen som van het pakket in de tekst. Eigen dekking: `inventaris.json` `dekking.eigen` true bij ahk, flex-later, leefvormen, overlijdensuitkering; false bij de twee AIO-toevoegingen. Overdracht versus uitvoering: `kader.json` maatschappelijke-kosten en methodiek 4.4.
- Kosten wegen bijna niet: `uitsplitsing.kosten` -0,931 van totaal 54,514.

## zekerheid

- Duiding duidelijk: publicatie/resultaat `duiding`. Voorzichtig 36,93: `controle.voorzichtig`. Begrensd duidelijk: `varianten.begrensd.duiding` (zelfde woord, H11.63). Aantoonbaar: `verschilAantoonbaar` true. Niet robuust: `robuust` false. Overlap 0,45: `gevoeligheid` variant "zonder subdoel niet-gebruik-aio" `overlap` 0,4545.
- 18,1 en 18,1: publicatie `waardeHuidigBeleid` / `waardeVoorstel` armoederisico-65plus (één decimaal). 38,3 en 17,3: zelfde velden bij niet-gebruik-aio. Huidig 15,2 en 29,8.
- Bewijs zwak, aandeel 0,02: publicatie `bewijs.aandeelGekwantificeerd` 0,0167, afgerond op twee decimalen. Soorten aanname/indicatief: `wijzigingen[].effecten`. Geen ijkpunt: alle `ijkpunt` null.
- Randje: publicatie/resultaat `marges` / `randje`. Reden null-marge bij m-aio: vervanging.
- Uitsplitsing 54,514 / 38,621 / 16,824 / -0,931: publicatie `uitsplitsing`, in de tekst 54,5 / 38,6 / 16,8 / -0,9.

## totstandkoming

27 november 2026: `resultaat.json` `berekend` 2026-11-27. Methodiek 1.14 en dossiermethodiek 1.17: resultaatvelden. Kaderversie 3. Beleid 26 november: `inventaris.json` `peildatum`. Drie runs plus spiegel: methodiek H11.40; scoringbestanden in de map. Dossier goedgekeurd: `dossier.json` `status`, `dossier.toets-2.md`. Geen ijkpuntbestand met status goedgekeurd.
