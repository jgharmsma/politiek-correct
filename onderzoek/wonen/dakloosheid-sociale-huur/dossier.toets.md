# Dossiertoets dakloosheid-sociale-huur, ronde 1

Datum: 2026-11-02. Toetser: pc-toetser. Toetskader: methodiek v1.10 (H5.3, H6, H7 stap 5, H8, H11.6, H11.40-53), bronarchitectuur, onderzoek/README.md, pc-toetser Reikwijdte v1.7.

## Oordeel: **afgekeurd**

Twee integriteitsfouten en een materiele kostenfout. Het voorstel telt het afschaffen van de huisvestingstaakstelling dubbel (schrappen van `m-taakstelling` plus toevoegen van `m-taak-af-pvv`), het bewijslabel "gemiddeld" rust op onbewezen nullen, en de kosten van het afschaffen van de taakstelling laten de opvangkosten van wachtende statushouders weg. De rest van het dossier is in orde.

Getoetst: `dossier.json` (versie 1), de vier scoringsruns, sjabloon, sleutel, spiegelbeschrijving, `resultaat.json` (kader versie 6) en de vier scoring-bronregisters. Vergeleken met de goedgekeurde inventaris (ronde 2). Volledig gecontroleerd: de zeven toegevoegde maatregelen en de twee geschrapte (`m-taakstelling`, `m-urgentie-wet`). Daarnaast een steekproef van de overige maatregelen.

Herberekening: `berekenSubthema` met seed 20261030 en 1.000 trekkingen reproduceert alle modelvelden van `resultaat.json` exact. Alle 1.404 effectrijen: waarde en formule sluiten (tolerantie 2%), variabelen liggen binnen hun band, alle maatregelen staan in alle runs, alle zes hoofdgroepen, drie inkomensgroepen en vier checks zijn ingevuld, overlap- en conflict-ID's bestaan. Geen `direct-gemeten` effecten. Kosten en budget in het dossier zijn gelijk aan de goedgekeurde inventaris voor alle 36 maatregelen.

## Blokkerende punten, naar invloed op de uitkomst

1. **Het afschaffen van de huisvestingstaakstelling wordt twee keer geteld.** Bestanden/velden: `resultaat.json.voorstel` (`geschrapt: m-taakstelling`, `toegevoegd: m-taak-af-pvv`), `dossier.json.scoringen[*]` voor beide maatregelen; rekenmodel `subthema.ts` (groepsVerschil, nevenSom, effectSom). `m-taak-af-pvv` is dezelfde ingreep als het schrappen van `m-taakstelling` (alle vier de runs leggen het conflict vast), maar het model trekt de effecten van de geschrapte taakstelling af en telt daarbovenop de effecten van de afschaffing: D5 +1 twee keer, groep institutioneel -1 twee keer (netto -2 voor een kwetsbare groep), en het dakloze-effect van beide in dezelfde richting. Dat is ook H11.45 ("het voorstel kiest er hoogstens een"). Gemeten: zonder `m-taak-af-pvv` daalt de verwachte verbetering van 13,59 naar 11,50, de beleidsscore stijgt van 86,4 naar 88,2, en de hard-regelgrens voor institutioneel (-2) die `m-fi-huurcontract` als compensatie nodig maakt, wordt niet meer geraakt. **Blokkeert volgens H11.47a: een dubbele telling van dezelfde maatregel verandert score, voorgestelde maatregelen en een groepseffect van een kwetsbare groep.**

2. **Het bewijslabel "gemiddeld (40,2%)" rust op onbewezen nullen.** Bestanden/velden: `resultaat.json.bewijs`; run 2 en 3 in `dossier.json`. Van de 261 effecten bij de negen beslissende maatregelen zijn 96 een exacte nul (formule `nul`/`geen`, variabele 0 [0, 0]) zonder `aanname: true` (run 2 en 3: structurele nullen bij corporatievoorraad, geluid, urgentieregeling, administratieve lasten, uitzettingen en woondeprivatie) en 9 zijn kostenrijen uit het sjabloon. Op de drie meetellende subdoelen is geen enkel effect uit een bron afgeleid: alles is indicatief of aanname. Zonder de nullen is het aandeel 3,4% en is het label zwak (voorlopige score). Dit is dezelfde fout als punt 5 van de woningbouwtoets. **Blokkeert volgens H11.47a: onbekende effecten worden als bronbewijs getoond, waardoor het label naast de beleidsscore van zwak in gemiddeld verandert.** Herstel: aanname markeren of indicatief, en het label alleen over meetellende subdoelen rekenen.

3. **Kosten van `m-taak-af-pvv` (4 miljoen, band 2-8) laten de opvangkosten van wachtende statushouders weg.** Bestand/veld: `dossier.json.maatregelen[m-taak-af-pvv].kosten` en de geschrapte `m-taakstelling` (8 miljoen). De runs erkennen zelf dat statushouders bij schrappen in COA-opvang blijven. Een reguliere COA-plek kost circa 33.400 euro per bewoner per jaar (cijfers over 2025, via Kamerstukken en NOS-berichtgeving; primaire bron door mij niet geopend) en ruim 12.000 statushouders wachten op huisvesting: orde 100 tot 400 miljoen per jaar, een veelvoud van 4 miljoen. Met 300 miljoen [100-600] verandert de uitkomst niet van pakket, maar de kosten stijgen met 38 euro per huishouden. **Blokkeert volgens H11.47b: het bedrag zit er ver meer dan 25% en meer dan 10 miljoen per jaar naast, en betreft een toegevoegde en een geschrapte beslissende maatregel.** Herstel: raming zoeken of schatten met ruime band (4.4 stap 2), besparing van `m-taakstelling` consistent boeken.

## Overige onderdelen

**Drie uitzettingsvarianten (`-financieel-pvdd`, `-alternatief-sp`, `-cu`).** Overlap, geen onderling conflict, met een nuance: pvdd (verbod om financiele redenen) en cu (voorkomen bij betalingsachterstand) zijn bijna dubbel (overlap 0,75-0,9 in elke run; een conflict staat alleen in run 3, dus onder H11.52b geen conflict). sp (verbod zonder alternatief) is een andere dimensie (0,5-0,65). Gemeten: pvdd levert 2,0 punten van de voorzichtige verbetering, sp 0,14 en cu 0,08; behandelen als conflict of de uitvoeringskosten een keer tellen (sjabloon zegt dat zelf; nu 30 in plaats van 10 miljoen) verandert pakket en beleidsscore niet (86,4 resp. 86,5). Herstelpunt, niet blokkerend.

**Schrappen taakstelling en urgentiewet naast de toevoegingen.** Alle winst van het schrappen (4,8 van 13,6) komt uit neveneffecten (D5 en D4); de drie meetellende subdoelen worden er per saldo slechter van (dakloze mensen 46,5 naar 45,0; kinderen 88,3 naar 87,2). Het groepseffect voor dak-en-thuisloos blijft +2 doordat de som boven de grens van +2 ligt (+6); de -1 van het schrappen van de urgentiewet is dan onzichtbaar. Samenhang met `m-fi-huurcontract`, `m-uitzetting-alternatief-sp` en briefadres (die toegang tot woningen veronderstellen) is door geen run beoordeeld; elke maatregel is blind gescoord op de huidige situatie met urgentieregeling. Herstelpunt: noem dit op de site als onzekerheid.

**Kosten (H11.53).** `m-briefadres-volt`, `-terugkeer-cda`, `-fi-huurcontract`, `-uitzetting-*`: 8, 8, 30 en 10 miljoen, `geschat`, ruime band, gelijk aan de inventaris en in de buurt van de aangehaalde 55 miljoen. Boven de materialiteitsgrens zit hier geen aantoonbare afwijking behalve punt 3. `m-urgentie-wet` (6 miljoen, alleen extra categorie) is consistent met de uitvoering van 74 miljoen elders.

**Spiegelrun (8.4).** Spiegel (S02 recht-gecodeerd, S01 links-gecodeerd) geeft voor `m-uitzetting-financieel-pvdd` een zwakker effect (-0,11 tegen -0,3 tot -0,6) en voor taakstelling/afschaffing een tegengesteld teken (+1,2 / -1,2 tegen -0,8 / +0,8 in run 2). Dat telt volgens H11.40 mee als onzekerheid en is geen fout. Herkomst: geen partijnamen, kabinet, coalitie of "huidig beleid" in scoring, sjabloon of spiegel; sleutel is niet in de runs. Niet blokkerend.

**Bronscript.** SCR-1-005 (PubMed 30777888) en SCR-2-003 (PMC6581117) handmatig geopend via NCBI E-utilities en Europe PMC: beide citaten (risk ratio 2,46, 95% CI 1,58 tot 3,84; "Implementation of HF would likely reduce homelessness...") staan letterlijk in het abstract, ook de en-dash en dunne spatie van SCR-2-003. De bron zegt wat beweerd is; het is een meta-analyse op deelnemers, geen landelijk voorraadeffect, en zo wordt het gebruikt.

## Herstelpunten, naar invloed

1. Uitzettingsvarianten: pvdd en cu als conflict vastleggen of de uitvoering een keer boeken (zie boven).
2. Interactie van schrappen urgentiewet en taakstelling met toegangsafhankelijke maatregelen benoemen; groepsbijdrage van dak-en-thuisloos niet verbergen achter de begrenzing.
3. `scoring-1.json` heeft een lege `instructieHash` (H8.5).
4. `WON-1005` (herkomst `m-rha-volt` en `m-tijdelijk-volt`) staat niet in een register van dit subthema maar in dat van woningbouw-aanbod.
5. `m-briefadres-volt.budgettair` ontbreekt (inventaris noemt het onbekend); expliciet als onbekend markeren.
6. Run 1 geeft sterk uiteenlopende indicatieve grootte-klassen (klein = tot 3,4 duizend op de ankerschaal) bij uitzettings- en terugkeermaatregelen; houd de toelichting consistent met de afgeleide runs.

## Verbeterpunten

Het bewijslabel zou alleen effecten op meetellende subdoelen moeten tellen (rekenmodel). De sterk neveneffect-gedreven beleidsscore verdient een zin op de site: zonder neveneffecten daalt het verschil op subdoelen naar niets en kiest het model een ander pakket.

## Gecontroleerde claims

Aedes (1.300 uitzettingen, 4 van de 10, 4.100 vonnissen), CBS dakloze mensen (33 duizend, 9% EU-geboren, opvang telt mee), CBS statushouders (8%, 13 duizend woningen), Trimbos Housing First (83%, 73%), Baxter (twee citaten, hierboven), Huisvestingswet art. 29 en 12.250 personen, CPB Kansrijk woonbeleid (alleen als "geen elasticiteit gevonden"), Eurostat definitie woondeprivatie, CBS 71486NED (8.474.674). Citaten dragen de claims; de afgeleide effecten zijn terecht als aanname gemarkeerd, behalve de nullen uit punt 2.
