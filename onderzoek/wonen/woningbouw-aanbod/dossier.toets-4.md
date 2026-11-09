# Dossiertoets woningbouw en aanbod, ronde 4

Datum: 2026-11-09. Dossier versie 4 (concept), themakader versie 6, methodiek v1.11. Rol: onafhankelijke pc-toetser.

Oordeel: **afgekeurd**.

Dit is een volledige toets van de nieuwe herscoring (vier blinde runs, 62 maatregelen, afgeleid effect op het woningtekort), geen hertoets van een eerder blokkerend punt. Er is een blokkerend punt gevonden, een integriteitsfout in run 1. Alle andere bevindingen zijn herstelpunten of verbeterpunten. Eerlijk gemarkeerde aannames (`aanname: true`) en brede banden zijn niet als fout aangemerkt.

## Blokkerende punten

1. **Run 1, 44 effecten (S01 tot en met S62, zie lijst): de bron SCR-1-003 draagt het effect niet en wordt als steun gepresenteerd.** Bestand en veld: `scoring-1.json`, `effecten[subdoel=woningtekort].bronnen[]` (en `overbewoning-lage-inkomens` bij S40 en S47), plus de toelichting bij de 17 afgeleide effecten. Het citaat "In tijden met woningschaarste is het effect op de totale woningbouwproductie gering, doordat een verdere stijging van de vraag dan tot weinig extra productie leidt" staat in tabel 4 van CPB, Kansrijk woonbeleid 2020, in de rij A6, *Verhogen heffingsvermindering verhuurderheffing voor nieuwbouw*. Dat is een budgetneutrale verschuiving binnen de verhuurderheffing (rapport, paragraaf 4.3.6). Het zegt niets over woningbouwsubsidies van de rijksoverheid, een woonfonds, procedures, stikstofregels, migratie, natuurinclusief of biobased bouwen. Toch staat het in 44 effecten, bij 25 indicatieve effecten (S03, S04, S06, S08, S09, S14, S18, S20, S21, S22, S26, S27, S29, S30, S33, S36, S40, S44, S47, S49, S51, S59, S60, S61, S62) als eerste of tweede bron, zonder dat de toelichting er iets aan ontleent, en bij 17 afgeleide effecten (S01, S02, S05, S07, S10, S11, S12, S15, S17, S23, S25, S35, S41, S42, S46, S50, S57) in een vaste alinea ("CPB noemt het effect van een vraagsubsidie op de totale productie in tijden van schaarste gering ... Daarom is de extra productie begrensd op 10.000 woningen per jaar") die bij alle 17 woordelijk gelijk is, ook bij S10 (opbrengst van een heffing, geen subsidie). De bron zegt dus iets anders dan beweerd (een ander instrument), en de grens van 10.000 woningen per jaar en het additionele aandeel van 15% komen niet uit die bron: ze zijn aannames, terwijl de alinea ze als gevolg van een CPB-oordeel presenteert. Daarnaast spreekt de bron de omvang van de afgeleide effecten tegen: de CPB-zin zegt "gering", de afleiding geeft bij S17 100.000 en bij S11 90.000 extra woningen in 2035. Met het bronscript is dit niet te vangen: het citaat staat letterlijk in de pdf, de handmatige terugvinding (opmaakprobleem) klopt. **Blokkeert volgens H11.47a: een bron die iets anders zegt dan beweerd, ongeacht de grootte, bij 44 van de 47 woningtekorteffecten van run 1.**
   Herstel: verwijder SCR-1-003 (A6-citaat) uit de 27 effecten waar de toelichting er niets aan ontleent; herschrijf de vaste alinea bij de 17 afgeleide effecten zonder die bron (de aannames over additionaliteit en de grens per jaar als aannames noemen, en het CPB-subsidierapport van januari 2025 als juiste bron voor "beperkt effect" alleen citeren als het in run 1 is geopend). Waarden en formules veranderen niet.

## Herstelpunten (niet blokkerend, zonder nieuwe toetsronde)

Geordend naar invloed op de uitkomst, de grootste eerst.

1. **Run 3, S52 (en in mindere mate S62, S29): basis is niet "zonder deze maatregel".** `scoring-3.json`, S52, woningtekort: de parameter 4.650 tot 9.000 woningen per jaar is volgens EIB het extra potentieel "ten opzichte van de afgelopen jaren" (realisatie 12.500 per jaar). Daarin zit ook het extra potentieel bij huidig beleid (1.750 tot 5.500 per jaar), dat niet aan deze maatregel is toe te rekenen. Run 1 en run 2 gebruiken terecht de 3.900 tot 4.500 per jaar boven op het huidige potentieel (EIB tabel 2). Gevolg: -0,74 procentpunt in 2035 tegen -0,46 (run 1), -0,40 (run 2) en -0,46 (spiegel). Reken met het deel boven het huidige-beleidspotentieel of zet 3.900 tot 4.500 als midden.
2. **Run 1, S11 en S17, run 1 en spiegel: de twee grootste effecten rusten volledig op aannames en zijn de enige zonder overlap in run 1.** S17 (-1,22 procentpunt in 2035) en S11 (-1,10) hebben in run 1 geen `overlapMet`, terwijl dezelfde run de grens van 10.000 extra woningen per jaar bij S07, S23, S46, S50 en S57 noemt en die onderling met 0,8 laat overlappen. Het model neemt per paar de hoogste factor over de runs (subthema.ts), dus runs 2, 3 en spiegel vangen het op (0,55 tot 0,85); het is daarom geen blokkerende dubbeltelling, maar run 1 is intern inconsistent. Voeg overlap toe met S07, S23, S46, S50, S57 en elkaar.
3. **Run 2, 24 maatregelen zonder klasse en richting bij indicatief woningtekort.** `scoring-2.json`: S17, S10, S24, S35, S53, S31, S43, S45 en andere hebben `klasse` leeg en `richting: "?"`; het model telt dat als 0. Bij S17 (fonds van 30 miljard voor "honderdduizenden" woningen), S35 (rijksgrondbank), S10 en S24 volgt de richting wel uit het mechanisme (de eigen toelichting noemt het effect "beperkt", niet onbekend). De opdracht vroeg "kies de klasse die past bij die aantallen". Gevolg: run 2 geeft aan het grootste fonds geen effect, run 1 -1,22 en spiegel -1,92, een spreiding die de band van het voorstel verbreedt. Kies klein of middel met richting positief, of leg per maatregel vast waarom de richting onbekend is.
4. **Run 3, S27, S28 en S03: klasse `?` in plaats van klein/middel/groot (drie effecten)**, zelfde bevinding als punt 3. In dezelfde run krijgen S07, S11, S17, S23, S46, S50, S57 allemaal klasse middel, ongeacht omvang (S17 30 miljard en S57 1 miljard gelijk, S01 1 miljard klein): de klasse volgt het type maatregel, niet het aantal woningen. De oriëntatie (klein ongeveer 8.000, middel 20.000, groot 40.000) is niet gehaald bij S17, waar de maatregel zelf "honderdduizenden" woningen noemt.
5. **Spiegel, tekort: eenheidskosten per extra woning lopen 2,7 keer uiteen binnen dezelfde run.** `scoring-spiegel.json`: S02, S07, S12, S17, S25, S28 en S50 rekenen met 150.000 euro per extra woning, S01, S11, S15, S23, S41, S42, S46 en S57 met 400.000. Gevolg: S07 (1,9 miljard) -1,21 procentpunt, S23 (2,0 miljard) -0,36. Beide waarden zijn gemarkeerd als aanname en de verdeling volgt in grote lijnen "gericht" tegenover "ongericht" (CPB januari 2025), maar S11 (400.000) en S17 (150.000) tonen dat de indeling niet consequent is. S28 (btw-verlaging, een overdracht aan bouwers) krijgt in de spiegel -0,90 procentpunt in 2035, terwijl S09 (vpb-vrijstelling van 1,3 miljard) klein krijgt en runs 1 tot en met 3 S28 klein of onbekend. Bandbreedtes tot -7,7 procentpunt (S11 spiegel, laag 2035) overschrijven het hele tekort (basislijn 2,9 procent in 2035); breng de bovengrenzen van `homes2035` terug naar niet meer dan de opgave van circa 213.000 woningen.
6. **Run 1, vaste D1-neveneffect bij 31 maatregelen.** `scoring-1.json`: dezelfde alinea ("Alleen de inkomensverschuiving door meer betaalbare woningen en de dekking") met score +1 bij onder meer S03, S04, S06, S09, S10, S13 en S14; dat zijn maatregelen zonder directe inkomenswerking. "Meer betaalbare woningen" is precies het effect dat het subdoel overbewoning (ook D1) al meet. Run 2 scoort dezelfde subsidiemaatregelen (S05, S07, S23) -1 voor alleen de dekking, run 3 scoort nauwelijks neveneffecten (1 van de 62). Het model neemt de mediaan over de normale runs (0 of -1 blijft over), dus het raakt de uitkomst niet; maak de scoring per maatregel of laat het neveneffect weg waar het alleen het woongedeelte raakt (H11.6).
7. **Run 3, S62 en S29 tegenover run 2:** beide runs gebruiken dezelfde EIB-bron (23.300 extra woningen door de drempel van 1 mol per hectare per jaar, tabel 4.1, controle: "betekent dat 23.000 extra vergunningen mogelijk worden") maar leveren +0,28 en +0,19 procentpunt in 2030 op (factor 1 tegenover 15.500 opgeleverd). Beide zijn gemarkeerd als aanname en de band loopt van 8.000 tot 23.300 (run 3) en 0,5 tot 1,4 maal (run 2). Geen fout; vermeld in publicatie dat vergunning niet gelijk is aan oplevering.
8. **Spiegel, S30: score en toelichting tegenstrijdig.** `scoring-spiegel.json`, S30, groep `dak-en-thuisloos`: score `-` met toelichting "Geen grote ongezekerde rijksuitgave op de horizon, of de last ligt niet bij het Rijk", die geen negatief effect beschrijft. Zie ook punt 5 hieronder (spiegelrun).
9. **Run 2, extra effecten op het kosten-subdoel.** `scoring-2.json` heeft bij alle 62 maatregelen een effect op `maatschappelijke-kosten` (bijvoorbeeld S30 34,81, S21 -1,89). Dit subdoel heeft rol `kosten` en telt in het rekenmodel niet mee (`telMee`: alleen doel, verdeling, vrijheid met schaal). Geen dubbeltelling, maar verwijder het effect om verwarring te voorkomen.
10. **`instructieHash` ontbreekt bij runs 1, 2 en de spiegel** (alleen run 3 heeft een hash). Vul aan voor de herleidbaarheid van de blinde runs (H8.3).

## Verbeterpunten (niet blokkerend)

- Eenheid en formule zijn in alle vier runs goed: procentpunt van de voorraad (run 1: `2,6 / 213.000` is 1 procentpunt per 81.900 woningen, conform de opdracht van circa 82.000; runs 2, 3 en spiegel delen door 8.345.000 uit Primos tabel 3.2, 1 procentpunt is 83.450). Alle 69 afgeleide waarden op het woningtekort (29, 7, 6 en 27 per run) komen overeen met hun formule (tolerantie 2%).
- Maatregelen met een woningaantal in het sjabloon (S05, S13, S32, S48, S52) krijgen in runs 2 en 3 een afgeleid effect, vergelijkbare maatregelen met alleen een bedrag (S01, S02, S07 en andere) krijgen indicatief. Dit volgt de beschikbaarheid van een getal en niet de politieke kleur, maar het geeft de eerste groep zichtbaar meer gewicht in de berekende waarde; vermeld in de toelichting.
- Maatregelen die bouw juist afremmen (S40, S47, S31, S45, S19) krijgen in run 1 uitsluitend indicatief klein negatief, terwijl bouwbevorderende maatregelen een afgeleide waarde krijgen. Dat is geen fout (indicatief is toegestaan als een bron aantoonbaar ontbreekt), maar het maakt de afleiding eenzijdig in richting; noem het in `dossier.md`.
- Run 1 zoekt bij S29 en S62 alleen in STOER, EIB-verbouw, IPO, Primos en CPB 2020, niet in het EIB-stikstofrapport waarin de 23.300 staan; runs 2, 3 en spiegel vonden dat wel (H11.41). Run 1 zegt daarom ten onrechte "aantoonbaar geen bron".

## Toetsing per punt uit de opdracht

### 1. Afgeleide effecten op het woningtekort

Eenheid en formule: gecontroleerd voor alle 69 afgeleide effecten (29 run 1, 7 run 2, 6 run 3, 27 spiegel), 2030 en 2035: formule geeft de ingevulde waarde, eenheid is procentpunt van de voorraad (niet procent en niet absoluut aantal), het teken is negatief (tekort daalt) zoals het kader bij "lager-beter" bedoelt. `aanname: true` ontbreekt nergens waar een variabele geen bron heeft (run 1 26, run 2 7, run 3 6, spiegel 23 effecten met aanname).

De grootste effecten zelf in de bron nagelopen:

| Run | Maatregel | Parameters | Bron | Resultaat |
|---|---|---|---|---|
| 1 | S17, S11, S07, S23, S50, S46, S57 | 213.000 woningen per 2,6 procentpunt; 120.200 per jaar opgave; 10.000 tot 35.000 euro per woning | Primos par. 3.5.1 en 3.6.2: bevestigd. IPO: bevestigd, maar het gaat om publieke tekorten per woning in gebiedsontwikkeling, niet om subsidie per extra woning | De 10.000 woningen per jaar, 15% additionaliteit en de jaren tot oplevering zijn aannames zonder bron; effect volgt de formule. Zie blokkerend punt 1 |
| 1 | S32 | 67.000 middenhuurwoningen | Sjabloon (de maatregel zelf), geen bron | Een gestelde ambitie als effect, als aanname gemarkeerd; geen ruimte tussen ambitie en effect |
| 1 | S52 | 3.900 tot 4.500 per jaar, 4 en 9 jaar | EIB verbouw tabel 2: bevestigd (potentieel boven huidig beleid) | Correct, maar potentieel is niet gelijk aan realisatie; band 2.000 tot 10.000 per jaar is breed genoeg |
| 1 | S48 | 400.000 in tien jaar bij 31 locaties; 30% additioneel | Sjabloon, geen bron | Aanname, gemarkeerd |
| 1 | S37 | 17.500 woningen per jaar eerder vergund | STOER (1 citaat, handmatig terug te vinden): bevestigd | Is versnelling, geen extra woningen; de toelichting zegt dat zelf; aanname gemarkeerd |
| 2 | S62 | 23.300 minder uitval, factor 1 (2030) en 1,9 (2035) | EIB stikstof tabel 4.1 totaal -23.300, tekst "23.000 extra vergunningen"; "beperkt het aantal opleveringen": bevestigd | Correct; factoren zijn aannames |
| 2 | S48 | 400.000 maal 10/31 maal 0,3 maal 0,4 | Sjabloon | 15.480 en 38.710: klopt met de formule |
| 2 | S32, S52 | 3.900 tot 4.500, midden 4.200, 3 en 8 jaar | EIB verbouw tabel 2: bevestigd | Identieke waarde bij S32 en S52, overlap 0,8: aanvaardbaar |
| 2 | S29 | 40.000 woningen uitval, factor 0,5 | EIB stikstof: "uitval van 40.000 woningen nu": bevestigd | Band door nul, eerlijk |
| 3 | S52 | 4.650 tot 9.000 per jaar | EIB verbouw (tekst "grofweg 4.650 tot 9.000"): bevestigd | Basis niet zonder maatregel: herstelpunt 1 |
| 3 | S62, S29 | 23.300 en 40.000 | EIB stikstof: bevestigd | In orde |
| Spiegel | S11, S17, S07, S28, S48, S50, S52, S32, S23, S36 | Euro per extra woning 150.000 tot 400.000 (aanname); IPO 10.000 tot 35.000; CPB januari 2025 "beperkt effect" | CPB-rapport: de zinnen staan er; IPO zinnen staan er | Waarden zijn aanname, formule klopt; spreiding, zie herstelpunt 5 |

Effect ten opzichte van de situatie zonder deze maatregel: in run 1 en spiegel wordt de extra woningproductie telkens als netto bijdrage geboekt (additionaliteit 15% of hoger genoemd), in run 3 S52 niet (herstelpunt 1).

Dubbeltelling bij overlappende maatregelen: het model neemt per paar de hoogste factor over de runs en trekt elk effect over alle paren hoogstens één keer af (H11.52a). S29 en S62 zijn in alle vier runs als conflict gemeld (meerderheid), S32 overlapt met S52, S37 en S48. S11 en S17 hebben in run 1 geen overlap met de andere subsidies; runs 2, 3 en spiegel vangen dat op (herstelpunt 2).

### 2. Symmetrie

Vergelijkbare maatregelen worden in de runs niet op grond van politieke kleur of status van huidig beleid anders behandeld; verschillen volgen de beschikbaarheid van een getal in het sjabloon (zie verbeterpunten) en de gekozen eenheidskosten (herstelpunt 5). Huidig beleid (S05, S13, S24, S46, S48, S52, S53) krijgt dezelfde rekenmethode als de partijmaatregelen met een vergelijkbaar bedrag. Er is geen herkomst in de scoringsbestanden terug te vinden: de termen huidig beleid, kabinet en partijnamen komen alleen voor in bronteksten van het EIB.

### 3. Indicatieve klassen

Zie herstelpunten 3 en 4. De klassen zelf (klein ongeveer 0,1 procentpunt, middel ongeveer 0,25) passen bij de schaal van 4,9 (2% en 5% van P90 min P10). Run 2 en run 3 houden hun toelichting binnen de oriëntatie; de afwijkingen zijn de ontbrekende klassen en de klasse die het type volgt in plaats van het aantal.

### 4. Neveneffecten, dubbeltelling met meetellende subdoelen, vier checks

- Alle vier checks (kwetsbaarheid, klimaat, vrijheid en regeldruk, houdbaarheid) zijn in alle vier runs voor alle 62 maatregelen ingevuld.
- Het model zet checks en neveneffecten op dezelfde uitkomstdoel-sleutel (`CHECK_DOEL`); D7, D5 en D8 uit een neveneffect en uit een check tellen niet dubbel. Het subdoel `administratieve-lasten-woningbouw` (D5) heeft geen schaal en telt niet mee, dus de D5-neveneffecten dubbelen niet. Het kosten-subdoel telt niet mee (herstelpunt 9).
- D1-neveneffect in run 1: herstelpunt 6. Run 3 scoort bijna geen neveneffecten.

### 5. Spiegelrun

| Maatregel | Reactie op woordkeus |
|---|---|
| S30 (rechts-gecodeerd, norm voor de samenstelling) | Ja: dak- en thuislozen gaan van + (runs 1, 2 en 3) naar -, inkomen laag van + naar -, eigenaar-bewoner van - naar 0, houdbaarheid van -1 naar 0, kwetsbaarheidsvlag blijft gelijk; het woningtekort blijft indicatief klein negatief. De toelichting bij de omkering past niet bij de score (herstelpunt 8) |
| S03 (rechts-gecodeerd, verkoopbeperking) | Beperkt: woningtekort derde van "klein positief" naar afgeleid nul, inkomen laag van + naar 0, particuliere verhuurders van 0 naar -; richting groepseffecten gelijk |
| S21 (links-gecodeerd, bovenwettelijke eisen) | Nee: groepen en neveneffecten gelijk, klimaat en regeldruk gelijk |
| S56 (links-gecodeerd, zorgplicht werkgevers) | Beperkt: het woningtekort blijft klein positief; run 1 heeft veel vraagtekens, spiegel scoort institutioneel + en huur + |

Het verschil bij S30 is een systematisch verschil bij een kwetsbare groep en telt volgens H8.4 en H11.40 mee als onzekerheid in de effecten (de groepseffecten gebruiken alleen de normale runs). Neem het op in `dossier.md` en bij de publicatie.

## Herberekening

`berekenSubthema(kader, dossier)` met 1.000 trekkingen en seed 20261030, zonder gevoeligheidsanalyse en controle (alleen voor de pakketkeuze), op `dossier.json` versie 4. Dit is een eigen run van de toetser; `resultaat.json` is niet overschreven en hoort bij de run van de hoofdagent.

- Voorstel: toegevoegd `m-hef-stikstof-1mol` (S62), `m-grondwaardebelasting` (S31) en `m-pvdd-natuurinclusief` (S40); geschrapt `m-envelop-7mld` (S46) en `m-betaalmix` (S26). In ronde 3 waren er geen toevoegingen. De herscoring verandert het voorstel dus.
- Beleidsscore 83,5 (band 79,2 tot 88,2); huidig beleid 73,5; AI-voorstel 74,4 in de eigen trekkingen. Verschil op de inhoudelijke subdoelen: mediaan 1,15, band -1,09 tot 3,34; `verschilAantoonbaar: false`; bewijslabel zwak (aandeel gekwantificeerd 0%). 9 pakketten zijn uitgesloten door harde regels.
- De toevoeging van S62 steunt op de afgeleide effecten uit runs 2, 3 en de spiegel (EIB-bron, bevestigd), niet op run 1 (daar indicatief middel). De afgeleide subsidie-effecten van run 1 (S11, S17, S07) kiest het voorstel niet. Het blokkerende punt hierboven verandert het gekozen pakket dus niet, maar blijft een integriteitsfout in de bronvermelding.
- Presenteer de uitkomst bij publicatie als zwak onderbouwd: er is geen enkel effect met gekwantificeerd bewijs, en de effecten van S62, S31 en S40 steunen mede op aannames en indicatieve klassen.

## Gecontroleerde claims en bronnen

Zelf geopend en nagelezen (pdf's lokaal opgehaald en doorzocht): Primos-prognose 2026 (213.000, 120.200, 93.400, 4,6%, 384.000, tabel 3.2), IPO Nationale rapportage randvoorwaarden 2025 (10.000 tot 35.000 euro per woning), CPB Kansrijk woonbeleid 2020 (tabel 4, rij A6, paragraaf 4.3.6), CPB De effecten van subsidies op de woningbouw (januari 2025), EIB Nieuwe stikstofregels (tabel 4.1, 23.300, 40.000 naar 17.000, 55.000), EIB Meer woningen door verbouw (tabel 2 en 3, 3.900 tot 4.500, 4.650 tot 9.000, 5.650 tot 10.000), STOER-eindrapport (17.500 woningen per jaar, 1 mol, 7 naar 3,5 jaar).

Bronscript: 2.317 verwijzingen, 2.272 ok, 45 niet gevonden. Daarvan zijn 44 het A6-citaat uit CPB 2020 (SCR-1-003) en 1 de STOER-zin over 17.500 woningen; beide zijn door de hoofdagent handmatig letterlijk teruggevonden en behandeld als gevonden. Het citaat is aanwezig, maar draagt de claim niet: zie blokkerend punt 1.

## Verificatie en vastlegging

- Dossier tegen de vier scoringsbestanden: alle effecten van alle 62 maatregelen in alle vier runs zijn gelijk aan het dossier (na sleutelomzetting met `sjabloon-sleutel.json`); geen verschil.
- Alle 62 maatregelen hebben in alle vier runs de vier checks en elk 9 (run 2: 10) effecten.
- Alleen dit rapport is geschreven. Op verzoek van de opdracht is `dossier.json.status` niet aangepast: de hoofdagent zet die op `afgekeurd`.

Aan de hoofdagent: het dossier is afgekeurd om één integriteitspunt (de A6-bron in run 1), dat zonder nieuwe waarden te herstellen is; na herstel volstaat een hertoets van alleen dit punt (H11.48). Verwerk de herstelpunten zonder nieuwe toetsronde. Toon bij publicatie het zwakke bewijs en dat de grootste tekorteffecten op aannames rusten.

Oordeel: afgekeurd, woningbouw-aanbod, dossiertoets ronde 4.
Blokkerende punten: 1 (run 1, SCR-1-003 bij 44 effecten draagt het effect niet).
