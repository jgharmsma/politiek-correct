# Herkomst publiekstekst betaalbaarheid-huur

Bijgewerkt op 2026-11-10 voor de berekening van 2026-11-10 (methodiek 1.14, `resultaat.json` `berekend`, `kaderVersie` 6). De vorige tekst (3 november, methodiek 1.11) beschreef een andere uitkomst. Zinnen die nog klopten zijn behouden (`vraag`, `situatie`, `watWeMeten`, `watMensenErvaren`, `watHetKabinetDoet[0..1]`).

Elk getal en elke feitelijke uitspraak komt uit de genoemde velden. Partijnamen staan niet in de tekst (de inventaris noemt ze in toelichtingen; die zijn niet overgenomen). Geen afbouw: `voorstel.afgebouwd` is leeg en `afbouwJaren` is overal `null`. Geen beleidsscore, marge, bewijslabel, aantal maatregelen of kosten per huishouden in de tekst; die toont de pagina. "Middelste inkomen" is de gewone-taalweergave van mediaan. "Een derde" is 33%. "Punten" zijn het woningwaarderingsstelsel (WWS), bij het kabinet uitgelegd. "Huur bij de start van het contract" is de aanvangshuur. Bron voor maatregelbedragen: `lib/data/publicatie/wonen-betaalbaarheid-huur.json` `wijzigingen` (gelijk aan `dossier.json` en `inventaris.json`). Maatregelteksten volgen `instrument.instrument` en `.omvang`, bedragen `kosten` en `budgettair`, toelichting in `inventaris.json`.

## vraag, situatie, kernzin

- Vraag en situatie: ongewijzigd. 39,5% en 2025: `kader.json` `overbelasting-huur-marktprijs.huidig`. Segmentvoorbehoud: `KL-WON-003`, `P-11`.
- Kernzin: huurders met en zonder toeslag `breedte.perGroep` netto +2 en +2; eigenaar-bewoners -2. Oorzaken: groepsscores per maatregel (zie wieMerktIets). Verhuurders licht achteruit: som `wijzigingen[].groepen` voor `particuliere-verhuurders`, schrappen met omgekeerd teken: -1 (niet in `breedte`, wel `extraGroepen`). "Rust op aannames": `bewijs.label` zwak, `aandeelGekwantificeerd` 0, `effecten[].soorten` aanname/afgeleid. "Gaat verder dan de schaal toont": `resultaat.json` `waarschuwingen` (onbegrensd 128).

## watWeMeten en watMensenErvaren

Ongewijzigd. Bron: `kader.json` subdoelen, `signalering.json` P-10, P-11, P-06. `politiekDoel` is `null` bij beide meetellende subdoelen. Nederland rond het midden: `overbelasting-lage-inkomens.nu` 52,2.

## watHetKabinetDoet

Bron: `inventaris.json` `huidigBeleid.omschrijving`, peildatum 2026-10-30.
- [0] en [1]: ongewijzigd (wet, 186 punten, 4,1/6,1/4,4%, 4,4% in juli 2026, 1,6 miljoen huishoudens, 6,7 miljard in 2027, geen maximale huurgrens, 21 jaar, servicekosten).
- [2] vervangen. Acht plannen in `huidigBeleid.maatregelIds`: wbh-optimalisatie (per 2027), tijdelijk-contract-studenten, nieuwbouwopslag-verlengen (10% opslag, bouwstart tot 1 januari 2032: `dossier.json` `instrument.omvang`), ovb-investeerders-7 (7% per 2027), objectsubsidie-middenhuur (2029-2033, 100 miljoen per jaar), borging-middenhuur-corporaties (vanaf 2028), iah-verplicht en vermogenstoets (beoogd 2028). Geschrapt: `voorstel.geschrapt` = iah-verplicht, tijdelijk-contract-studenten, vermogenstoets-sociale-huur, wbh-optimalisatie. De overige vier staan in `voorstel.maatregelIds` zonder `toegevoegd` of `geschrapt` en blijven staan. De aankoopbelasting wordt dus niet meer geschrapt (vorige tekst wel).

## maatregelen

Alle 12 toegevoegde en 4 geschrapte maatregelen (`voorstel.toegevoegd`, `.geschrapt`).
- onzelfstandig: `instrument`; CPB 1,3 miljard is de CPB-raming; de band 1,0 tot 1,6 is een eigen inschatting (`inventaris.json` `budgettair.toelichting`): `ijkpunt.toelichting` (overeenstemming ja), `budgettair`. Overdracht: `inventaris.json` `kosten.toelichting`.
- uitbreiden-ewf: `instrument.omvang` (afbouw -10% in 2029, bruto 1,09 miljard, budgetneutraal), `dekking` (0,4% naar 0,7%). "Een bijtelling bij het inkomen van wie in een eigen huis woont" is gewone-taaluitleg van eigenwoningforfait, geen veld.
- verwarmingscomponent: `instrument`; 1.380 (690 tot 2.760): `budgettair`; 60 m2, 1,6 miljoen ontvangers, Duitse bron, geen Nederlandse raming: `inventaris.json` `budgettair.toelichting`.
- loon-inflatie: `instrument`; opslag 0,5 en 1 procentpunt: `omvang`; CPB 0,1 miljard bij een ander pakket samen met WWS-uitbreiding: `ijkpunt.toelichting` en `inventaris.json` `budgettair.toelichting` (de partijnaam is weggelaten).
- tijdelijk-buiten-wws: `instrument.omvang` (70%, 1.200 euro), `looptijd` (tot en met 2030, vanaf 2031 nul), `vervangt` m-tijdelijk-contract-studenten, `budgettair` 600 (0 tot 1.200) uit 1,2 miljard in 2030 en 0 in 2035 (`inventaris.json` toelichting, H11.53).
- sociale-huur-min10: `instrument.omvang` (1,8 / 1 / 0,8 miljard); saldo 550 (300 tot 900), besparing huurtoeslag circa 0,4 tot 0,5 miljard, afgeleid: `inventaris.json` `budgettair.toelichting`. "Ongeveer 0,4 tot 0,5 miljard" volgt de bron.
- wws-uitbreiden-250: `instrument`; kosten 2 (0,5 tot 8): `kosten`; geen apart toeslagbedrag: `budgettair.toelichting`. Verschuiving vrije huur naar koop: `inventaris.json` bron WON-510 (citaat in `budgettair.bronnen`). "Het Centraal Planbureau" is de uitgever van WON-510.
- woz-cap-loslaten: `instrument.omvang` (33%); `budgettair.hoog` 20. Het CPB noemt in de tabel 0; 0 tot 20 is de eigen schatting (`ijkpunt.toelichting`, `budgettair`).
- huursom-afschaffen: `instrument`. De "1,3 procent" uit de omvang is weggelaten omdat onduidelijk is waarvan.
- niet-gebruik: `instrument.omvang`, `kosten` 1,6 (0,4 tot 6,4), `budgettair` 38 (9,5 tot 152), 77 euro per maand als aanname: `inventaris.json` toelichting.
- btw: `instrument`, CPB 1,4 miljard (1,2 tot 1,6): `budgettair`. Effect nul tot klein: `dossier.json` runs 1 tot 3 (2035 -0,65 in run 1, anders 0).
- referentiehuur: `instrument.omvang` (20% in drie jaar, aanvangshuur begrensd, niet gespecificeerd), kosten 5 (1,25 tot 20), Duitse cijfers: `inventaris.json` toelichting.
- iah (schrappen): `instrument.omvang` (50 of 100 euro, 177.000, 8%), `looptijd` 2028.
- tijdelijk-contract-studenten (schrappen): `instrument`, `vervangt` bij tijdelijk-buiten-wws.
- vermogenstoets (schrappen): `instrument.omvang` (118.714, 237.428, 5.000, 3,4%, minder dan 2.000), kosten 12 (3 tot 48). Zinnen "onder de inkomensgrens" en "dezelfde grenzen voor iedereen" uit de oude tekst zijn weggelaten: staan niet meer in het instrument. 932,93 staat niet in de tekst.
- wbh-optimalisatie (schrappen): `instrument.omvang` (95 euro bij 200 in plaats van 186 punten, voor een woning, uit de run-toelichting "één woning").

## afwijking

Alleen `ijkpunt.overeenstemming` = `nee`: woz-cap-loslaten en wbh-optimalisatie. Vorige afwijkingen ovb (blijft nu staan) en eerdere inhoud vervallen.
- woz-cap: `ijkpunt.toelichting` (CPB, klein aantal woningen, geen bron ziet verbetering). Woonlasten klein negatief: `dossier.json` runs 1, 2 klasse klein richting negatief, run 3 afgeleid negatief. Minder regels: `checks.vrijheidRegeldruk.score` +1 in runs 1, 2 en 3. Even zwaar: methodiek H9.9. De tekst zegt alleen dat het model de maatregel toch opneemt, zonder oordeel over zwaarte.
- wbh-optimalisatie: `ijkpunt.toelichting` (Raad van State 12 augustus 2026 geen opmerkingen, 2023 advies over de wet). Klein nadeel woonlasten: runs 1 en 2 klasse klein negatief, run 3 negatief; huurders zonder toeslag -1 in alle runs. Let op: `vrijheidRegeldruk` is 0, +1, 0 (mediaan 0), dus "extra regels" als reden uit de vorige tekst is vervallen.
- `gemengd` (loon-inflatie, iah) en `onbekend` (vermogenstoets): geen afwijkingstekst, wel onder zekerheid.

## wieMerktIets

Richting: `wijzigingen[].groepen[].netto`, schrappen met omgekeerd teken. Nagerekend: eigenaar-bewoner -6, huur met toeslag +5, zonder toeslag +6, institutioneel, dak- en thuisloos, overig 0, particuliere verhuurders -1. `breedte.perGroep` begrenst op -2 en +2. Aantallen: `groepen[].aantalPersonen`.
- Huurders vooruit: loon-inflatie (+1/+1), min10 (+2/+1), verwarmingscomponent (+2/0), ewf (+1/0), niet-gebruik (+1/+1), onzelfstandig (0/+1), wws-250 en referentiehuur (0/+1). Zonder toeslag ook iah en wbh-optimalisatie (-1 op de maatregel, dus +1 bij schrappen). Inleveren: woz-cap en huursom-afschaffen (-1/-1). "De toeslag vangt een deel op": run-toelichtingen.
- Laagste inkomens vooruit: som `wijzigingen[].laagsteInkomens` (schrappen omgekeerd) is +10.
- Eigenaar-bewoners: onzelfstandig, ewf, verwarming, min10, btw en tijdelijk-buiten-wws elk -1. Standaarddekking als aanname: `dossier.json` runtoelichting en `dekking` (ewf heeft eigen dekking: eigenwoningforfait). H11.7.
- Verhuurders: loon-inflatie, wws-250 en referentiehuur -1; woz-cap, tijdelijk-buiten-wws, onzelfstandig +1; de som van die posten en de schrapping van wbh-optimalisatie (de maatregel scoort +1, schrappen -1) is -1. Kwetsbaar uit voorzorg: `kader.json` `extraIndeling` `kwetsbaarOnderbouwing`.

## kosten

- Maatschappelijke kosten: `kosten.waarde` en band per maatregel. Toegevoegd 0,4 + 2 + 1,6 + 5 = 9,0; geschrapt 5 (iah) + 12 (vermogenstoets) + 2 (wbh) = 19; saldo -10 miljoen. Per huishouden: dossiertoets 5 rekent (9 min 19) / 8,47 miljoen = -1,2 euro (`kostenPerHuishouden.p50` -1,18). Overdrachten tellen niet mee: `kosten.toelichting` en `kader.json` `netto-budgettaire-last`.
- Budgettair saldo (herstelpunt 2 dossiertoets 5): som `budgettair.waarde` toegevoegd 5.170 min geschrapt 12 = 5.158. Dit is een optelling door de schrijver (geen veld in `resultaat.json`), ook zo in `dossier.toets-5.md`. Het gemiddelde 600 bij tijdelijk is (1.200 + 0) / 2. Posten: btw 1.400, verwarming 1.380, onzelfstandig 1.300, tijdelijk 600, min10 550. Niet additief: toeslagbesparing circa 450 binnen min10 (`inventaris.json`), loon-inflatie -100 (CPB-post gedeeld met WWS-uitbreiding) en toeslaguitbreidingen, zoals `dossier.toets-5.md` herstelpunt 2 en 3. Eigen dekking alleen ewf: `dekking.eigen`.
- Kosten tellen bijna niet mee: `uitsplitsing.kosten` 0,2 van 91,2. Houdbaarheid: `checks.houdbaarheid` medianen onzelfstandig -1, verwarming -1, tijdelijk -1, min10 -1, btw -1, loon-inflatie +1, saldo -4.

## zekerheid

- Boven de schaal: `resultaat.json` `waarschuwingen` (onbegrensd op 128); schaal `kader.json` p10 16,3 en p90 44,76; 24 = `waardeHuidigBeleid` (publicatie). "Ongeveer 8%" is een omrekening van de score 128 naar de eenheid van de indicator: 44,76 min 1,28 x 28,46 = 8,3 (dossiertoets 5, opmerking a). Het is geen veld; de tekst noemt het een omrekening, omdat de pagina `waardeVoorstel` 16,3 toont. De duiding op de pagina is `duiding` "veel" op `controle.voorzichtig` en telt het deel boven de schaal mee (achterstand onbegrensd, H11.15). "Zonder dat deel zou de uitkomst duidelijk kleiner zijn" is een kwalitatieve zin zonder niveau, op beslissing van de hoofdagent. Er staat bewust geen duidingsniveau of getal uit een herberekening van de toetser of van mij in de tekst. "Vermoedelijk kleiner dan gerekend" bij de verwarmingscomponent: dossiertoets 5 a (60 m2 en 65% in de doelgroep zijn aannames: `inventaris.json` `budgettair.toelichting`, scoringsruns; mediaan -3,4 tot -7,5 procentpunt). De component en de toeslag voor kamers zijn de grootste bijdragen (mediaan -5,9 en -4,0). Samenloop 1,6 miljoen ontvangers en overlapfactoren: dossiertoets 5 a, `overlapMet` in de scoringsruns.
- Aannames: `bewijs`, `effecten[].soorten`; 1,3 miljard, btw, tijdelijke contracten en 0,1 miljard zijn CPB-ramingen (`inventaris.json` bronnen). Marktprijs: `subdoelen[].aiVoorstel.p50` 20,4 en `waardeVoorstel` 32,76; `huidigBeleid` 0 en `nu` 0. De vorige zin "middenwaarde buiten de schaal" voor het voorstel is vervallen.
- Planbureaus: `ijkpunt.overeenstemming`: onzelfstandig ja; loon-inflatie en iah gemengd; woz-cap en wbh-optimalisatie nee; vermogenstoets onbekend; tien overige maatregelen geen ijkpunt. IBO-waarschuwing en 30 miljoen in 2023: `ijkpunt.toelichting`. `ijkpunt.json` is `concept`.
- Bijeffecten: `uitsplitsing` (meetcijfers 84,2, kosten 0,2, bijeffecten 6,8 van 91,2). Saldo medianen (runs 1 tot 3, schrappen omgekeerd): `vrijheidRegeldruk` +2, `houdbaarheid` -4, `klimaat` 0, neveneffect D1 (inkomen) +5. Richting per maatregel: zie runs.

## totstandkoming

10 november 2026: `resultaat.json` `berekend`. Methodiek 1.14 en beleid 30 oktober: `methodiek`, `inventaris.json` `peildatum`. Drie rondes zonder herkomst, vierde (spiegel) telt niet: `scoringen[].run.soort`, H11.40. Dossier goedgekeurd: `dossier.json` `status`, `dossier.toets-5.md`. Vergelijking niet getoetst: `ijkpunt.json` `status` concept.
