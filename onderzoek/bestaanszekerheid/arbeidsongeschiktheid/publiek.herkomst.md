# Herkomst publiekstekst arbeidsongeschiktheid

Bijgewerkt op 2026-11-27 voor de berekening van 2026-11-27 (`resultaat.json` `berekend`, `kaderVersie` 3, `methodiek` 1.14, `dossierMethodiek` 1.17). Dossier versie 3, status goedgekeurd (`dossier.json`, `dossier.toets-3.md`).

Elk getal en elk niveau in woorden in `publiek.json` staat letterlijk in de publicatiedata, het dossier, de inventaris, het resultaat, het kader, de signalering, de overlapstukken of hieronder. Niets zelf uitgerekend als nieuw resultaatgetal. Geen partijnamen. Geen beleidsscore, geen bewijslabel als woord bij een score op de pagina; wel `bewijs.label` zwak in de zekerheidstekst. Geen jargonwoord "duiding"; het veld `duiding` klein staat in de tekst als "ruimte voor beter beleid is klein". Geen jargon "eigen dekking"; `dekking.eigen` staat als eigen opbrengst of besparing, of als premie- of begrotingspost. Bron maatregelbedragen: `lib/data/publicatie/bestaanszekerheid-arbeidsongeschiktheid.json` `wijzigingen` (gelijk aan dossier en inventaris).

Getallen die alleen in toelichtingen of overlap staan, hier herhaald zodat `getallencheck.py` ze vindt: anker armoede 0 tot 14,4; 2024 5,1 procent en 544,3 duizend (`kader.json` toelichting armoede-arbeidsongeschikten); slechtste participatie 46,3; optimum 100; waardeHuidigBeleid armoede 3,062 (tekst 3,1); waardeVoorstel 3,099 (tekst 3,1); waardeHuidigBeleid participatie 50,194 (tekst 50,2); waardeVoorstel 56,982 (tekst 57,0); achterstand p50 12,543 (tekst 12,5); meetcijfers 12,335 (tekst 12,3); bijeffecten 0,228 (tekst 0,2); kosten -0,020 (tekst -0,02); kostenPerHuishouden p50 1,754 (tekst 1,8); overlap schaal P25-P75 0,5; zonder armoede 0,42857 (tekst 0,43); zonder participatie 0,57143 (tekst 0,57); WGA-gedeeltelijk 73.780 einde 2024 (`doelgroepoverlap.md`).

## vraag, situatie, kernzin

- Vraag: parafrase van de twee meetellende subdoelen in `kader.json` `subthemas` id `arbeidsongeschiktheid` `subdoelen` armoede-arbeidsongeschikten en participatie-wga-gedeeltelijk, plus de instrumenten in `resultaat.json` `voorstel`.
- Situatie: 4,8 (2025) `kader.json` / publicatie `subdoelen.armoede-arbeidsongeschikten.huidig`; anker 0 en 14,4 `schaal.p10` / `p90`; 48,3 (2024) `participatie-wga-gedeeltelijk.huidig`; slechtste 46,3 `schaal.p10`. "Dicht bij" 46,3 volgt de afstand tot de slechtste meting. Geen EU-27-schaal: `schaal.basis` anker, `nuEuropa` is geen EU-ranglijst van deze indicatoren.
- Kernzin: toegevoegd en geschrapt uit `resultaat.json` `voorstel.toegevoegd` / `.geschrapt` (1 plus 6). Geen `vervangt` (alle `wijzigingen[].vervangt` null; herstelpunt minimuminkomen-armoede: onderscheid schrappen versus vervangen, veld `vervangt`). Afbouw IVA 10 jaar: `resultaat.json` `voorstel.afgebouwd` id `m-wia-iva` jaren 10. Groepen `breedte.perGroep`: werknemer +1, zelfstandige -1, arbeidsongeschikt 0. Niveau klein: `resultaat.json` / publicatie `duiding`, op `controle.voorzichtig` 7,17. Begrensde variant `varianten.begrensd.duiding` ook klein (H11.63: geen andere woorden, daarom geen contrastzin over omslaan). `verschilAantoonbaar` true.

## watWeMeten en watMensenErvaren

- 4,8; 0; 14,4; 5,1; 544,3: kader/publicatie en kadertoelichting (2024 definitief herzien). `politiekDoel` null. CBS/SCP/Nibud, niet Eurostat: kadertoelichting / KL-BES-007. 2025 voorlopig: bron Perioden=2025JJ00 (voorlopig).
- 48,3; 46,3; 100; 35 procent WGA: kader `participatie-wga-gedeeltelijk` en `m-wia-wga` toegang. Geen EU-meetlat: ankerschaal.
- WIA-poort niet gemeten: `wia-toegang` rol context, waarde null, KL-BES-007.
- Eerste twee items watMensenErvaren: de meetellende cijfers (id is het subdoel, zoals bij aow-ouderen). P-06 en P-14: `signalering.json` `omschrijving` en `koppeling.toelichting`, zonder partijnamen. 16.385: `omvang.waarde`. 15 procent drempel: citaat BES-SIG-020 in P-14.

## watHetKabinetDoet

Bron: `inventaris.json` `huidigBeleid.omschrijving` en de maatregelen in `huidigBeleid.maatregelIds`, peildatum 2026-11-26. Partij- en kabinetsnamen weggelaten.
- [0] IVA 75 procent; 203 duizend; 8.466 (7.375,291 plus 1.091,281); WGA 35 procent; 340 duizend; 9.513; 654 duizend; 23,7 miljard; WAO 111 duizend; 2.077; Wajong 5,0 miljard: `m-wia-iva`, `m-wia-wga`, `m-wao`, `m-wajong` en omschrijving huidig beleid. WGA/WAO/Wajong blijven: `voorstel.maatregelIds` zonder toegevoegd/geschrapt.
- [1] Geen nieuwe IVA 2030; 70 in plaats van 75: `m-iva-afschaffen-nieuw` (blijft). BAZ, formulier 1 april 2026, taakherschikking, tegemoetkoming 226,28 tot 2029, 100 miljoen re-integratie, CRTV-LAO vanaf 2028: `m-baz`, `m-herbeoordeling-voorwaarden`, `m-taakherschikking`, `m-tegemoetkoming-ao`, `m-reintegratie-korting`, `m-crtv-lao`. 104 weken: `m-loondoorbetaling-104`. Toezicht en terugvaloptie: `m-arbeidsinspectie-preventie`, `m-terugvaloptie`.
- [2] Geschrapt: `voorstel.geschrapt`. Afbouw 10 jaar: `voorstel.afgebouwd`. Blijft staan: de ids in `voorstel.maatregelIds` minus `m-fleksjob`.

## maatregelen

Alle 1 toegevoegde en 6 geschrapte (`voorstel.toegevoegd`, `.geschrapt`). Namen en `randje` uit publicatie `wijzigingen`. "Dicht bij omslaan" alleen bij `randje` true (H11.64). Interne S-nummers uit `omvang` weggelaten. Geen `vervangt`.
- fleksjob: Deens model in `inventaris.json` `omschrijving`; 48,3 in `instrument.omvang` publicatie; kosten 80 (20-320); budgettair 1500 (375-6000); `dekking.eigen` false; arbeidsongeschikt +2; `laagsteInkomens` +1; `marges.marge` null, `reden` "laagste inkomensgroep gaat er sterk op achteruit"; `randje` false. Geen "ruim" of "stevig".
- baz (schrappen): `inventaris.json` `omschrijving`; kosten 50 (12,5-200); budgettair 100 (25-400); zelfstandige +1 op de maatregel, dus -1 bij schrappen; `dekking.eigen` true; `randje` false; marge 2,07.
- herbeoordeling (schrappen): formulier 1 april 2026; kosten/budgettair 8 (2-32); arbeidsongeschikt +1; `randje` true; marge 1,17.
- reintegratie-korting (schrappen): 100 miljoen vanaf 2028; kosten -100 (-100 tot -50); budgettair -100; arbeidsongeschikt -1 op de korting, schrappen keert het teken; `randje` true; marge 1,23.
- taakherschikking (schrappen): `omschrijving`; kosten/budgettair 40 (10-160); arbeidsongeschikt +1; `dekking.eigen` false; `randje` true; marge 0,26.
- tegemoetkoming (schrappen): 226,28; 311 miljoen 2028; budgettair 0 (0-311); kosten 2 (0,5-8); groepen alle 0; `randje` true; marge 0,018.
- iva (schrappen): 75 procent; 203 duizend; 7.375,291 / 1.091,281 / 8466 (6916-8821); kosten 80 (20-320); arbeidsongeschikt +1, werknemer -1; `afbouw.reden` in inventaris; `afbouw` 10 jaar in resultaat; `randje` false; marge 4,17.

## afwijking

Leeg: alle `wijzigingen[].ijkpunt` zijn `null`. Geen `ijkpunt.json` met overeenstemming nee.

## wieMerktIets

Richting: `breedte.perGroep` (begrensd -2 tot +2). Aantallen: `groepen[].aantalPersonen` (7099700, 1474300, 72200, 572500, 544300, 3347100, 3993300, 408100, 289000, 142242). Kwetsbaar institutioneel en overig-buiten-statistiek: publicatie `kwetsbaar` true. Oorzaken per maatregel: `wijzigingen[].groepen` (schrappen keert het teken om in de toelichting, zonder nieuwe som in de publiekstekst). Laagste inkomens: `laagsteInkomens` per wijziging (+1 fleksjob, +1 baz, +1 iva); geen opgetelde som in de tekst.

## kosten

- Maatschappelijke kosten per wijziging: `wijzigingen[].kosten`. Geen zelf opgeteld saldo in de tekst. Per huishouden: `kostenPerHuishouden.p50` 1,754, in de tekst ongeveer 1,8 euro.
- Budgettaire posten: `wijzigingen[].budgettair.waarde` 1500, 100, 8, -100, 40, 0, 8466. Geen som van het pakket in de tekst. `dekking.eigen` true bij baz, herbeoordeling, reintegratie-korting, tegemoetkoming en iva; false bij fleksjob en taakherschikking (`inventaris.json`). Overdracht versus uitvoering: `kader.json` maatschappelijke-kosten en methodiek 4.4.
- Kosten wegen bijna niet: `uitsplitsing.kosten` -0,020 van totaal 12,543.

## zekerheid

- Niveau klein: publicatie/resultaat `duiding`. Voorzichtig 7,17: `controle.voorzichtig`. Begrensd klein: `varianten.begrensd.duiding` (zelfde woord, H11.63). Aantoonbaar: `verschilAantoonbaar` true. Niet hetzelfde pakket: `robuust` false. Overlap 0,5 / 0,43 / 0,57: `gevoeligheid` drie varianten; `beter` telkens true.
- 3,1 en 3,1: publicatie `waardeHuidigBeleid` / `waardeVoorstel` armoede-arbeidsongeschikten (één decimaal). 50,2 en 57,0: zelfde velden bij participatie-wga-gedeeltelijk. Huidig 4,8 en 48,3.
- Bewijs zwak, aandeel 0: publicatie `bewijs`. Soorten aanname/indicatief: `wijzigingen[].effecten`. Geen NL-raming fleksjob: `instrument.omvang`. Geen ijkpunt: alle `ijkpunt` null.
- Randje: publicatie/resultaat `marges` / `randje`. Null-marge fleksjob: `reden` laagste inkomensgroep, niet vervanging. Geen "ruim" of "stevig" (les toeslagenstelsel `publiek.toets.md`). Opsomming alle vier met `randje` true (les aow-ouderen: volledige lijst).
- Uitsplitsing 12,543 / 12,335 / 0,228 / -0,020: publicatie `uitsplitsing`, in de tekst 12,5 / 12,3 / 0,2 / -0,02.

## totstandkoming

27 november 2026: `resultaat.json` `berekend`. Methodiek 1.14 en dossiermethodiek 1.17: resultaatvelden. Kaderversie 3. Beleid 26 november: `inventaris.json` `peildatum`. Drie runs plus spiegel: methodiek H11.40; scoringbestanden in de map. Dossier goedgekeurd: `dossier.json` `status`, `dossier.toets-3.md`. Geen ijkpuntbestand met status goedgekeurd.

## Getallencheck

Na schrijven: `python3 scripts/getallencheck.py bestaanszekerheid arbeidsongeschiktheid` meldde `0 getallen niet in de data`.


## Herstel na publiekstoets (hoofdagent, 2026-11-27)

IVA-zinnen in kernzin, `maatregelen.m-wia-iva` en `kosten` herschreven. Bron: `resultaat.json` `voorstel.geschrapt` en `voorstel.afgebouwd` (m-wia-iva, 10 jaar); `dossier.json` `m-wia-iva.afbouw.reden`; WGA 70 procent en 2030 voor nieuwe gevallen: `inventaris.json` `m-iva-afschaffen-nieuw` (huidig beleid). De door de toetser voorgestelde zin dat bestaande IVA-gerechtigden hun recht houden, is niet overgenomen: dat geldt onder het huidige beleid, maar het voorstel schrapt de regeling met afbouw, dus ook bestaande uitkeringen worden geraakt.
