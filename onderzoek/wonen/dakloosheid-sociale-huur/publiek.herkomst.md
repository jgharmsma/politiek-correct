# Herkomst publiekstekst dakloosheid-sociale-huur

Elk getal en elke feitelijke uitspraak in `publiek.json` staat hieronder met bestand en veld. Afgeronde getallen hebben in de publiekstekst het woord ongeveer. Partijnamen staan niet in de tekst. De sleutels `m-briefadres-volt`, `m-uitzetting-financieel-pvdd` en `m-terugkeer-cda` zijn de maatregel-id's uit de data. Die id's horen bij het formaat. De zichtbare naam en tekst noemen de partij niet.

Peildatum van de berekening: `lib/data/publicatie/wonen-dakloosheid-sociale-huur.json`, veld `peildatum` (2026-11-03). Zelfde tijdstip: `onderzoek/wonen/dakloosheid-sociale-huur/resultaat.json`, veld `berekend`.

## vraag, situatie, kernzin

- Onderwerp dakloosheid, slechte woning, vooruitgang en inleveren: afbakening subthema `onderzoek/wonen/kader.json`, `subthemas[id=dakloosheid-sociale-huur].naam` en de subdoelen daar.
- 33 duizend dakloze mensen, 18 tot 65 jaar, begin 2024: `kader.json`, subdoel `dakloze-mensen.huidig` (waarde 33.0, eenheid x 1.000 personen, jaar 2024). Zelfde aantal: `publicatie` subdoel `dakloze-mensen.huidig` en groep `dak-en-thuisloos.aantalPersonen` 33000.
- Naar schatting: `kader.json`, indicator "registers plus bijschatting", en `signalering.json` P-14.
- 5,4 procent, 2023, onder 60 procent van het mediaaninkomen, te volle woning met een gebrek: `kader.json`, `zware-woondeprivatie-laag.huidig.waarde` 5.4, jaar 2023, en de indicatortekst. Status geschat: vindplaats noemt statusvlag e.
- 2,2 procent, jonger dan 18, 2023: `kader.json`, `zware-woondeprivatie-kinderen.huidig.waarde` 2.2. Status geschat: statusvlag e.
- Dakloze mensen en huurders met huurtoeslag het meest vooruit (netto 2): `publicatie.breedte.perGroep` en `resultaat.json` `breedte.perGroep`, groepen `dak-en-thuisloos` en `huur-met-huurtoeslag`.
- Huurders zonder huurtoeslag en bewoners van instellingen ook vooruit (netto 1): dezelfde `perGroep`, `huur-zonder-huurtoeslag` en `institutioneel`.
- Particuliere verhuurders leveren in op het uitzettingsverbod (netto -1): `publicatie.wijzigingen[id=m-uitzetting-financieel-pvdd].groepen`, groep `particuliere-verhuurders`.
- Eigenaar-bewoners en restgroep geen verandering (netto 0): `breedte.perGroep`, `eigenaar-bewoner` en `overig-particulier`.
- Aandeel hoofdgroepen dat achteruitgaat is 0: `publicatie.breedte.negatief` 0. Particuliere verhuurders zitten niet in die lijst: `publicatie.extraGroepen` bevat hen wel, `breedte.perGroep` niet.

## watWeMeten

- Reeks 26,6 (2022), 30,6 (2023), 33,0 (2024): `kader.json`, `dakloze-mensen.basislijn.bron` en `aanvullend` (WON-1303, WON-1302, WON-1301).
- Cijfers voorlopig, tabel begint in 2022: `kader.json`, kennislacune `KL-WON-1301` en `dakloze-mensen.basislijn.aanvullend` citaat "Gegevens beschikbaar vanaf: 2022."
- 2025 op 2 november 2026 nog geen rij: `kader.json`, `KL-WON-1301`.
- Wie buiten de telling valt (kinderen, 65-plussers, niet in registers, uitgeprocedeerden, illegaal verblijf, langdurige opvang, uitstroom instelling, dreigende uitzetting): `kader.json`, `KL-WON-1301`.
- Politiek doel nul: `kader.json`, `dakloze-mensen.politiekDoel.waarde` 0, soort kabinet.
- Fors en structureel terugdringen, gekoppeld aan beëindigen in 2030: `kader.json`, `KL-WON-1301` en de toelichting bij het subdoel (actieplan).
- Vergelijking met nul, niet met andere Europese landen: `kader.json`, `dakloze-mensen.schaal.basis` anker, en de markering in de toelichting.
- Midden geen verandering 33 duizend, omdat drie metingen na de breuk minder dan vijf zijn: `kader.json`, `dakloze-mensen.basislijn` (methode standaardtrend, meetjarenNaBreuk 3, waarde 33.0).
- Band 2030 van 33 tot 61,8 duizend en 2035 van 33 tot 85,8 duizend: `kader.json`, `dakloze-mensen.basislijn.2030` en `.2035` (laag 33.0, hoog 61.8 en 85.8).
- Definitie ernstig ontoereikend wonen: `kader.json`, indicator van `zware-woondeprivatie-laag` en `zware-woondeprivatie-kinderen`.
- 60 procent van de mediaan is niet het eerste kwintiel: `kader.json`, `KL-WON-1306`. In de tekst: niet de laagste 20 procent. Dat is de gewone formulering van het eerste kwintiel uit methodiek H11.18, zoals `KL-WON-1306` die grens noemt.
- Geen politiek streefgetal voor woondeprivatie: `kader.json`, `politiekDoel` null bij beide subdoelen.
- Beide tellen mee, EU-vergelijking: `kader.json`, rol verdeling en doel, `schaal.basis` eu27. Percentielgrenzen staan niet in de publiekstekst.
- Midden 5,6 en banden 5,4 tot 8,3 (2030) en 5,4 tot 10,3 (2035): `kader.json`, `zware-woondeprivatie-laag.basislijn`.
- Midden kinderen 2,2 en banden 2,2 tot 4,0 (2030) en 2,2 tot 5,3 (2035): `kader.json`, `zware-woondeprivatie-kinderen.basislijn`.
- Ongeveer 1.300 huishoudens, 2024, na rechterlijke uitspraak, corporaties: `kader.json`, `huisuitzettingen-corporaties.huidig` (waarde 1300, citaat "zo'n 1.300").
- Ongeveer 30 procent van de vonnissen, vonnissen naar 4.400: `kader.json`, `huisuitzettingen-corporaties.basislijn.aanvullend` ("circa 30% van de vonnissen", "vonnissen daalden naar 4.400").
- Enquête, doorgerekend naar de sector, wisselende deelnemers, telt niet mee, geen streefgetal: `kader.json`, toelichting en basislijn van `huisuitzettingen-corporaties` (schaal null, `KL-WON-1310`).
- Zoektijd 28 maanden (2024), kop 29 maanden, waarde 28, meting 2021 is 27 maanden, alleen geslaagde verhuizers, telt niet mee: `kader.json`, `zoektijd-corporatie.huidig` en toelichting, en `basislijn` (WON-1351: 27 maanden). Kop 29: dezelfde toelichting.
- 27 procent corporatievoorraad: `kader.json`, `corporatievoorraad.huidig.waarde` 27.
- Ongeveer 2,4 miljoen huishoudens: `kader.json`, aanvullend citaat "Corporaties huisvesten 2,4 miljoen huishoudens."
- Rond de 180.000 toewijzingen, 186.000 in 2023 en 2024: `kader.json`, `corporatievoorraad.richtingOnderbouwing.aanvullend`.
- Voorraad is een middel, telt niet mee: `kader.json`, rol context, toelichting H11.24.
- Geen percentage gemeenten met een werkende regeling: `kader.json`, `urgentieregeling.huidig.waarde` null en de toelichting.
- Wet grotendeels 1 juli 2026, urgentierecht nog niet, verwacht 1 januari 2028, nog niet vastgesteld: `kader.json`, `urgentieregeling.richtingOnderbouwing.aanvullend` en `huidig.toelichting`.
- Richting omstreden, telt niet mee: `kader.json`, rol context, toelichting bij `urgentieregeling`.
- Geen bedrag of uren papierwerk: `kader.json`, `administratieve-lasten-urgentie.huidig.toelichting` en `KL-WON-1304`.
- Geluid 7, 26 en 66 procent, som 99 door afronding, alle bewoners, telt niet mee: `kader.json`, `geluidsoverlast-woning.huidig` en toelichting. "Ongeveer een derde": `signalering.json` P-26, omschrijving (7 plus 26).
- Wat de berekening wel en niet beweegt: rollen en schalen in `kader.json` (meetellend zijn `dakloze-mensen`, `zware-woondeprivatie-laag` en `zware-woondeprivatie-kinderen`; de andere subdoelen hebben schaal null of rol context). `publicatie.subdoelen` heeft alleen voor die drie een nu-score.
- Een daling kan ook door de afbakening van de telling komen: `kader.json`, `KL-WON-1301` (wie buiten de schatting valt).

## watMensenErvaren

Alleen breed gedragen problemen van het thema, plus signalen die aan dit subthema gekoppeld zijn. Klasse en koppeling: `onderzoek/wonen/signalering.json`, veld `problemen`.

- P-01: omschrijving en omvang 30 procent. Koppeling subthema `woningbouw-aanbod`, subdoel `ervaren-achterstelling-wonen`. Telt niet mee: toelichting (context, schaal null, beleving).
- P-02: 4,6 procent, 213.000 woningen, 2 procent, 100.000 per jaar, 89.400 per jaar, 2034. Koppeling `woningtekort` bij woningbouw. Telt daar mee op een schaal tegen nul. De 2 procent is een politieke markering: toelichting van de koppeling.
- P-06: 28 maanden, kop 29, private huur negen maanden, ouderen sneller zonder aantal maanden. Partijzin over wachtlijsten is een standpunt: toelichting. Zoektijd telt niet mee: `KL-WON-1302` via de toelichting. Kruising met huurtoeslag onbekend: dezelfde toelichting.
- P-07: omschrijving zonder getal. Koppeling `prijs-inkomen` bij koopmarkt. Toelichting: de zin gaat over huur en koop. Overbelasting huur marktprijs telt mee bij betaalbaarheid-huur.
- P-10: 29,9 procent, 2025, onder 60 procent mediaan, lasten boven 40 procent. Koppeling `overbelasting-lage-inkomens` bij betaalbaarheid-huur, telt mee. Niet het eerste kwintiel: toelichting `KL-WON-020`.
- P-11: 39,5 procent, 2025, huur tegen marktprijs. Koppeling `overbelasting-huur-marktprijs`, telt mee. Segment niet vastgesteld als huur zonder toeslag: toelichting.
- P-12: 21,3 procent, 2025, en 503 duizend huishoudens, 6 procent, gelijk aan 2024. Koppeling `warm-wonen-lage-inkomens` bij verduurzaming. De twee definities niet optellen: toelichting.
- P-13: een kwart bij koop, bijna de helft bij huur. Citaat over koop niet aaneengesloten: omschrijving. Telt niet mee, nog niet in het vastgestelde kader: toelichting.
- P-14: 33 duizend op 1 januari 2024. "Bijna 27 duizend" in de omschrijving is in de tekst als 26,6 duizend gezet, uit `kader.json` `dakloze-mensen.basislijn` (2022). Koppeling `dakloze-mensen`. Telt mee tegen nul, niet tegen andere landen: toelichting. Uitsluitingen: `KL-WON-1301`.
- P-19: overal boven 2 procent, 2,4 procent Maastricht, 6,4 procent Den Haag, 19 van 31 regio's boven 4 procent, krimp tot 2041 in Maastricht. Partijzin over jongeren is een standpunt, zonder partijnaam. Telt niet apart mee. Landelijk tekort wel, bij woningbouw: toelichting.
- P-24: een op de vijf, 15 procent in 2021, 14, 29 en 31 procent, meldingen een op de vier in de tweede helft van 2024. Partijzin over schimmel is een standpunt. Telt niet mee. Woondeprivatie is een andere meting: toelichting. Meldpunten zijn geen bevolkingscijfer: toelichting.
- P-26: 7, 26 en 66 procent. Ongeveer een derde: omschrijving. Context, telt niet mee, alle bewoners: toelichting en `kader.json` `geluidsoverlast-woning`.
- P-15, signaal, gekoppeld aan dit subthema, kennislacune `KL-WON-1314`. Eén geval van de ombudsman, geen telling. Urgentieregeling meet de plicht, niet de afwijzingen: toelichting.
- P-16, signaal. Stijging van 10 procent tot ongeveer 1.300, enquête. Telt niet mee, schaal null, één brontype: toelichting. Jaren niet vergelijkbaar: `kader.json`, basislijn `huisuitzettingen-corporaties` (voetnoot wisselende deelnemers). Niet elke corporatiehuurder heeft huurtoeslag: toelichting P-16.
- P-18, signaal, `KL-WON-1313`. 43 procent in vijftien jaar, opgave 290.000 woningen. Geen aandeel met een ongeschikte woning. Partijzin is een standpunt. Ouderen niet alleen eigenaren: omschrijving. Telt niet mee: toelichting.
- P-21, signaal, `KL-WON-1314`. Twee partijen en een SCP-beschrijving, geen toewijzingscijfer. Eigen telling niet als feit. Geen partijnaam in de tekst. Telt niet mee: toelichting.
- P-28, signaal, `KL-WON-1316`. 31 van 79 en 46 van 87, vragenlijst 5 juni tot en met 1 juli. Geen jaartal bij dat venster in de omschrijving, daarom ook niet in de tekst. Geen representatieve meting. Beschermd wonen is niet alle institutionele huishoudens: omschrijving. Buiten de beoordeling, thema zorg: `publicatie.buitenBeoordeling[id=m-bw-integratie]`.

## watHetKabinetDoet

Bron, tenzij anders genoemd: `onderzoek/wonen/dakloosheid-sociale-huur/inventaris.json`, veld `huidigBeleid.omschrijving`, en de instrumenten in `dossier.json` `maatregelen`.

- Ongeveer 385 miljoen opvang: omschrijving "385 miljoen", en `dossier` `m-dumo-opvang.instrument.omvang` (385,057 miljoen, afgerond 385). Kostenstatus bron.
- 55 miljoen actieplan: `m-nad-55.instrument.omvang`.
- Lijn van opvang naar woning met begeleiding, en preventie: `huidigBeleid.omschrijving` ("houdt de lijn Wonen Eerst en preventie") en `m-nad-55.instrument`.
- 13 miljoen in 2026-2028, daarna geen bedrag, op de horizon 0: omschrijving en `m-eu-opvang-13` (kosten waarde 0).
- Wet grotendeels 1 juli 2026, urgentieregeling verwacht 1 januari 2028: omschrijving en `kader.json` `urgentieregeling`.
- Voorstel haalt de plicht weg: `resultaat.json` `voorstel.geschrapt` bevat alleen `m-urgentie-wet`. Ook `publicatie.wijzigingen` actie schrappen.
- Prognose 12.250 in de eerste helft van 2027, taak 16.300 in de tweede helft van 2026: `dossier` `m-taakstelling.instrument.omvang`.
- Min 396 miljoen, 8 min 404, band min 804 tot min 186: `inventaris.json` `huidigBeleid.omschrijving`. Zelfde centrale waarde en band: `dossier` `m-taakstelling.kosten`.
- Voorstel laat de taak staan: `m-taakstelling` staat in `resultaat.json` `voorstel.maatregelIds` en niet in `geschrapt`.
- Voorrang statushouders tot er een alternatief is, geen aantal en geen prijs, kosten onbekend, voorstel wijzigt niet: `dossier` `m-voorrang-tot-flex` (kostenStatus onbekend) en `resultaat.json` `waarschuwingen` (kosten onbekend, stand vast op huidig beleid, inclusief dit id).
- Vroegsignalering, 20 miljoen structureel, 19,7 miljoen in 2027-2029, dezelfde overboeking, bereik verdubbelen, uitval halveren: omschrijving en `m-vroegsignalering.instrument`.
- Tien regio's, geen bedrag, geen plaatsen, kosten onbekend, geen tweede boeking van beschermd wonen, voorstel wijzigt niet: omschrijving en `m-wlz-pilots`, plus de waarschuwing over onbekende kosten.
- Geen algeheel uitzettingsverbod als kabinetsbeleid. Huurprijzen, toeslag en bouwenvelop horen bij andere onderdelen: `huidigBeleid.omschrijving`.

## maatregelen

De sleutels zijn de vier toevoegingen en de schrapping uit `publicatie.wijzigingen`, plus `m-bw-integratie` uit `publicatie.buitenBeoordeling`. Instrument, doelgroep, omvang, looptijd, kosten, budget en dekking: `dossier.json` `maatregelen`. Groepsscores: `publicatie.wijzigingen[].groepen` en `laagsteInkomens`. Schaal: 2 is de sterkste plus, 1 een plus, 0 geen verandering, -1 achteruit.

### m-fi-huurcontract

- Instrument, doelgroep, geen Nederlands aantal, meer dan 3.000 appartementen in het buitenland, geen einddatum: `instrument`.
- Fins voorbeeld: `ijkpunt.json` `m-fi-huurcontract.toelichting` ("naar het Finse voorbeeld").
- Kosten en budget 30, band 15 tot 60, status geschat: `kosten`, `budgettair`, `kostenStatus`.
- Geen eigen dekking, standaardroutes: `dekking`.
- Dakloze mensen 2, institutioneel 1, laagste inkomens 1, overige groepen 0: `publicatie` groepen en `laagsteInkomens`.
- Geen Nederlandse doorrekening: `ijkpunt.json` toelichting.

### m-briefadres-volt

- Instrument, doelgroep, geen aantallen, geen einddatum: `instrument`.
- Kosten 8, band 4 tot 16, geschat. Budget null: `budgettair` null. Dekking: extra beroep op toeslagen niet geraamd, geen eigen dekking.
- Alleen dakloze mensen 1, laagste inkomens 0: `publicatie`.
- Altijd kunnen inschrijven, anders een briefadres. Geen raming van het effect op de telling: `ijkpunt.json` toelichting. Overeenstemming ja.

### m-uitzetting-financieel-pvdd

- Instrument, doelgroep, alle financiële gronden, geen einddatum: `instrument`.
- Kosten en budget 10, band 5 tot 20, geschat. Geen eigen dekking: `dekking`.
- Huur met toeslag 1, huur zonder toeslag 1, dakloos 1, particuliere verhuurders -1, laagste inkomens 1: `publicatie`.
- Route naar dakloosheid, en de andere bron over passende huisvesting elders in plaats van een verbod om de woning te verlaten. Geen evaluatie van een wettelijk verbod: `ijkpunt.json` toelichting. Overeenstemming gemengd. Daarom geen veld in `afwijking` (dat veld is alleen bij nee).

### m-terugkeer-cda

- Instrument, doelgroep, geen budget en geen aantal, geen einddatum: `instrument`.
- Kosten en budget 8, band 4 tot 16, geschat. Geen eigen dekking.
- Alleen dakloze mensen 1: `publicatie`.
- Ongeveer 4.500 sinds 2012, bestaand aantal: `ijkpunt.json` toelichting ("zo'n 4.500", "Sinds 2012").
- Advies om arbeidscontract en huurcontract los te koppelen: dezelfde toelichting.
- Geen raming van het effect op de CBS-telling: dezelfde toelichting. Overeenstemming gemengd.

### m-urgentie-wet

- Instrument, doelgroep, alle gemeenten, verwacht 1 januari 2028: `instrument`.
- Actie schrappen: `publicatie.wijzigingen` en `resultaat.json` `voorstel.geschrapt`.
- Geen afbouw: `resultaat.json` `voorstel.afgebouwd` is leeg. `publicatie` `afbouwJaren` null.
- Kosten en budget 6, band 3 tot 12, geschat. Geen eigen dekking.
- Groepsscore van de regeling zelf, niet van het schrappen: dakloos 1, huur met toeslag -1, laagste inkomens 1, institutioneel 0. Bron: `publicatie.wijzigingen[id=m-urgentie-wet]`.
- Dat schrappen die plus en die min wegneemt, volgt uit de actie schrappen tegenover die scores.
- Per saldo blijven beide groepen op netto 2: `publicatie.breedte.perGroep`.

### m-bw-integratie

- Instrument, doelgroep ruimer dan de daklozentelling, structureel: `dossier` `instrument`.
- Ongeveer 1.915 miljoen in 2026 en ongeveer 2.010 miljoen per jaar vanaf 2027: `instrument.omvang` (1.915,147 en 2.010,058, afgerond).
- Dekking gemeentefonds, overgeheveld vanuit VWS, met accres: `dekking.omschrijving`. De tekst zegt dat het eurobedrag van accres hier niet apart staat. Dat uitsplitsen staat niet in `dekking`.
- Buiten de beoordeling, thema zorg, reden zorg en begeleiding: `publicatie.buitenBeoordeling` en `dossier.doelBuitenSubthema`.
- Blijft staan, niet geschrapt: `resultaat.json` `voorstel.geschrapt` bevat haar niet. `waarschuwingen`: "Hoofddoel buiten het subthema, stand vast op huidig beleid: m-bw-integratie."
- Zonder deze regel zou alleen de kostenkant zichtbaar zijn: de reden in `doelBuitenSubthema` en methodiek H11.54, zoals de publieke reden die herhaalt.

## afwijking

Alleen maatregelen met `ijkpunt.json` `overeenstemming` nee: `m-urgentie-wet` en `m-bw-integratie`.

- Urgentie, geen bron beveelt intrekken aan. IBO: directe hulp, wachtlijsten, 16 procent, harmonisatie als extra maatregel en niet als schrapadvies. RIGO: soms schrappen overwogen, aanvragen wegens dreigende dakloosheid stijgen, voorrang niet voor niets. Significant: afspraken over prioriteit, gemeenten kunnen groepen toevoegen. Afdeling advisering 3 december 2025: verplichte voorrang voor dakloze gezinnen, novelle wijzigt dat niet, geen meting van het effect. Alles: `ijkpunt.json` `m-urgentie-wet.toelichting`.
- Beschermd wonen: `ijkpunt.json` zet `inVoorstel` op geschrapt en `overeenstemming` op nee. Onderzoek vergelijkt verdeling, niet stopzetten. Geen bron raamt het effect van schrappen. De tekst zet daar de berekening van 3 november 2026 tegenover: niet geschrapt, buiten de beoordeling, thema zorg (`resultaat.json` en `publicatie.buitenBeoordeling`).

## wieMerktIets

- Aantallen en kwetsbaar: `publicatie.groepen` (ook in `kader.json` `groepsindeling`).
  - dak-en-thuisloos: 33000, kwetsbaar true, netto 2.
  - huur-met-huurtoeslag: 2443800, kwetsbaar false, netto 2.
  - huur-zonder-huurtoeslag: 3722300, kwetsbaar false, netto 1.
  - institutioneel: 289000, kwetsbaar true, netto 1.
  - eigenaar-bewoner: 11341200, kwetsbaar false, netto 0.
  - overig-particulier: 113642, kwetsbaar true, netto 0.
  - particuliere-verhuurders: 375890, kwetsbaar true. Niet in `breedte.perGroep`. Op `m-uitzetting-financieel-pvdd` netto -1, op de andere toevoegingen 0.
- Plus voor institutioneel gelijk aan de plus van `m-fi-huurcontract` (netto 1) en 0 op de andere wijzigingen: `publicatie.wijzigingen[].groepen`.
- Schrappen van de plus en de min van de urgentieregeling: actie schrappen tegenover de groepsscores van `m-urgentie-wet`. Pakket blijft netto 2 voor beide groepen: `breedte.perGroep`.
- Geen totaalscore laagste inkomens van het pakket: dat veld staat niet in `publicatie` of `resultaat.json`. Per wijziging: `laagsteInkomens` 1 bij huurcontract en uitzettingsverbod, 0 bij briefadres en terugkeer, 1 bij de urgentieregeling zelf.
- Geen eigen dekking, twee standaardroutes, geen keuze: `dossier` `dekking.omschrijving` van de vier toevoegingen ("generieke lastenverzwaring naar draagkracht, en generieke uitgavenverlaging"). Belastingen tellen niet als kosten, wel bij wie betaalt: `kader.json` indicator `maatschappelijke-kosten`.
- Welke woongroep de dekking draagt, staat niet in `breedte.perGroep` (die scores gaan over de maatregelen, niet over een aparte belastinggroep).

## kosten

- Eenheid miljoen euro per jaar: `dossier.json` kostenvelden, zoals de omschrijvingen in miljoen, en de bedragen hierboven.
- 30 (15-60), 8 (4-16) zonder budget, 10 (5-20), 8 (4-16): `dossier` kosten en budget van de vier toevoegingen.
- Twee standaardroutes en de zin dat belastingen en toeslagen geen maatschappelijke kosten zijn: `dekking` en `kader.json` indicator `maatschappelijke-kosten`.
- Urgentie 6 (3-12), post valt weg, geen afbouw: `m-urgentie-wet.kosten` en `resultaat.json` `voorstel.afgebouwd` leeg.
- Beschermd wonen ongeveer 2.010 vanaf 2027 en ongeveer 1.915 in 2026, telt niet mee in de keuze: `m-bw-integratie` en `buitenBeoordeling`.
- Opvang ongeveer 385, actieplan 55, vroegsignalering 20 blijven: zij staan in `voorstel.maatregelIds` en niet in `geschrapt`. Bedragen: dossier-instrumenten, ook de horizonzin in `inventaris.json` `huidigBeleid.omschrijving`.
- Taakstelling min 396, band min 804 tot min 186: zie kabinetsdeel.
- EU-opvang 13 miljoen in 2026-2028 en 0 in 2030 en 2035: `m-eu-opvang-13`.
- Bedrag per huishouden niet herhaald: `publicatie.kostenPerHuishouden` toont de pagina zelf (`onderzoek/README.md`, kop publiek.json).

## zekerheid

- Verschil niet aantoonbaar: `publicatie.verschilAantoonbaar` false en `resultaat.json` hetzelfde veld.
- Band deels onder nul en deels boven nul: `resultaat.json` `verschil.p10` negatief en `verschil.p90` positief. Nul is hier geen verschil, geen aantal mensen. De scorepunten zelf staan niet in de publiekstekst.
- Elke extra controle beter, overlap 1 behalve zonder het aantal dakloze mensen: `publicatie.gevoeligheid`. Daar is `beter` true. Overlap 1 bij de andere drie varianten. Overlap ongeveer 57 procent: variant "zonder subdoel dakloze-mensen", veld `overlap` 0.5714285714285714. De namen P25 en P75 staan niet in de tekst.
- Geen enkel effect op een meetellende uitkomst telt als gemeten of bron-afgeleid zonder aanname: `publicatie.bewijs.aandeelGekwantificeerd` 0. Het label zelf staat niet in de tekst, omdat de pagina dat toont.
- 83 procent, 73 procent van 639, deelnemers en niet landelijk, geen Nederlandse doorrekening: `ijkpunt.json` `m-fi-huurcontract.toelichting`.
- Ontbrekende metingen: `kader.json` `KL-WON-1301`, `KL-WON-1302`, `KL-WON-1304`, `KL-WON-1310`, `KL-WON-1315`, `KL-WON-1316`.
- Kosten onbekend, daarom stand vast: `resultaat.json` `waarschuwingen`, onder meer `m-voorrang-tot-flex` en `m-wlz-pilots`.
- Andere combinaties vallen af door conflict, door een kwetsbare groep of door de laagste inkomens: `resultaat.json` `uitgesloten[].reden`. Geen maatregel-id in de tekst.
- Ijkpunt status concept: `ijkpunt.json` veld `status`.
- Ijkpunt beschermd wonen nog op geschrapt, berekening niet: zie afwijking.
- Cijfers voorlopig en 2025 ontbreekt op 2 november 2026: `kader.json` `KL-WON-1301`.

## totstandkoming

- Kader, inventaris en dossier status goedgekeurd: `kader.json` subthema `status`, `inventaris.json` `status`, `dossier.json` `status`.
- Drie beoordelingen en een vierde in andere woorden: `dossier.json` `scoringen[].run.soort` (drie keer normaal, een keer spiegel).
- Rekenmodel koos het pakket: `resultaat.json` `voorstel`.
- Berekening 3 november 2026: `publicatie.peildatum`.
- Rekenregels versie 1.11: `publicatie.methodiek`.
- Maatregel buiten het onderdeel blijft staan, beschermd wonen hoort bij zorg: `publicatie.buitenBeoordeling` en `resultaat.json` `buitenBeoordeling`.
- Geen partijnamen in de tekst: opdracht en methodiek 6.4. De id-sleutels zijn hierboven genoemd.
