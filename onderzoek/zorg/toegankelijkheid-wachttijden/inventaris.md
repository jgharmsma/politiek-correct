# Inventaris Zorg: toegankelijkheid en wachttijden

Status in `inventaris.json`: concept. Methodiekversie 1.17. Peildatum: 27 november 2026. Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's ZRG-INV-TW-001 tot en met ZRG-INV-TW-031).

Afbakening: toegang tot medisch-specialistische zorg, huisartsenzorg en ggz voor zover dat wachttijd, matching, Treeknorm, bemiddeling of eerstelijns capaciteit is. Eigen risico hoort bij het zuster-subthema. Wlz-ouderenzorg en de IBO-ggz-volksverzekering horen bij ouderenzorg en ggz. De preventielijn van de Toekomstbrief (richtlijn, GEM, expertisecentrum) staat in de inventaris met `doelBuitenSubthema` thema ggz.

Kosten volgens methodiek 4.4: extra zorggebruik door betere toegang telt in `kosten`. Premies zijn overdrachten (`budgettair`). Splitst een bron opbrengst en remgeld, dan gaat opbrengst naar budgettair en gedrag naar kosten (les 34). In deze inventaris zijn geen eigen-betalingsfiches; extra productie door bemiddeling of capaciteit is reele zorg. Hogekostencompensatie is verevening tussen verzekeraars, geen rijksuitgave.

## 1. Huidig beleid op de peildatum

Op 27 november 2026 regeert het minderheidskabinet-Jetten (D66, VVD, CDA), minister van VWS is Sophie Hermans. De Tweede Kamer telt 17 fracties. De zorgplicht eist tijdige toegang; bemiddeling was tot het AZWA vooral op verzoek. Treeknormen zijn veldnormen (ggz 4 weken intake plus 10 weken behandeling). In 2024 telde VWS 62.598 ggz-wachtplekken buiten de Treeknorm.

Het IZA (2022) zette mentale gezondheidsnetwerken, transfertafels en wachtlijstinzicht neer, met 2,8 mld transformatiemiddelen in 2023-2027 (op 2030/2035: 0). Het AZWA (8 september 2025) voegt proactieve bemiddeling (C3), herijking van wachtnormen (C4) en SPUK-middelen toe. Vanaf 2026 staat de verwijsdatum op de declaratie. Het coalitieakkoord noemt huisartsentekort en huisvesting. Kleinere post: 6,4 mln eerstelijnssubsidie en 2 mln AZWA-monitoring in 2027.

Op 2 oktober 2026 verscheen de Toekomstbrief mentale gezondheid en ggz (25424, nr. 820), tegelijk het nieuwsbericht. De brief noemt een breed samenhangend geheel langs voorkomen, verbreden, en prioriteren en sturen. Voor dit subthema als huidig beleid opgenomen, omdat ze op wachttijd of matching werken:

- `m-ggz-groep-hybride`: groeps- en hybride behandeling voorliggend;
- `m-ggz-niet-gecontracteerd`: afschaffen vergoeding niet-gecontracteerde zorg;
- `m-ggz-prikkels-epa`: hogekostencompensatie 1,5% en tarief op zorgzwaarte;
- `m-ggz-hic-iht`: budgetbekostiging HIC/IHT per 2028;
- `m-ggz-praktijktoets-acuut`: toetsen omzetplafonds, beveiligde bedden en lichte zorgvragen.

`m-ggz-voorkomen-samenleving` (richtlijn, expertisecentrum, GEM, leefomgeving) is huidig beleid met `doelBuitenSubthema` thema ggz: hoofddoel collectieve mentale gezondheid, niet de Eurostat-wachtindicator.

Scorebare huidige maatregelen: `m-zorgplicht-bemiddeling`, `m-treeknormen`, `m-iza-mgn`, `m-iza-transformatiemiddelen`, `m-azwa-c3`, `m-azwa-c4`, `m-verwijsdatum`, `m-huisarts-huisvesting`, `m-eerstelijn-subsidie`, `m-spuk-azwa`, plus de vijf ggz-wachtinstrumenten hierboven. De bevroren preventielijn telt in de stand van huidig beleid mee maar niet in de pakketkeuze.

**SPUK AZWA (herstel).** Tabel 114: 443 / 547 / 532 mln in 2027-2029; kolommen 2030 leeg. Horizonboeking daarom 0 (laag 0, hoog 547 als de SPUK wordt voortgezet). Van 547 mln in een lopend jaar: 200 mln geschat als toegang/substitutie (kosten.hoog bij voortzetting); circa 347 mln is D5/D6 sociale basis, sport, inloop en lokale teams, buiten dit subthema. Geen `doelBuitenSubthema`: de tabel noemt gelijkwaardiger toegang als effect en splitst het bedrag niet.

**VerplichtDoor.** Overal `null`. De patientenrichtlijn kan de afschaffing van niet-gecontracteerde zorg begrenzen; dat is niet in deze run als verplichting vastgelegd.

**Wat ik niet zeker weet.**

- Splitsing 200 tegen 347 mln binnen de SPUK (bron splitst niet).
- Of de SPUK na 2029 een nieuw besluit krijgt; de tabel is leeg in 2030.
- Volume extra Zvw-productie door proactieve bemiddeling, groepsbehandeling en EPA-prikkels.
- Juridische houdbaarheid van afschaffen niet-gecontracteerde zorg tegenover EU-patientenmobiliteit.
- PVV 2025 heeft geen eigen curatief wachtlijstinstrument.
- Groep-Markuszower en Groep-Keijzer hebben geen programma.
- Verwacht verdelingsmechanisme bij inkomensvoorrang: geen geevalueerd buitenlands ontwerp gevonden.

## 2. Kandidaatmaatregelen

47 maatregelen.

Huidig 16 (waarvan 1 bevroren). Partij 20. Advies/ZiK/WRR/BMH 7. Buitenland 1. AI 2.

Kwadranten: overheid/behoudend en overheid/vernieuwend zijn het vollst. Markt/behoudend: zorgplicht. Markt/vernieuwend: AZWA C3, VVD-wachtinfo, BMH-concurrentie, landelijke matching, Volt-prikkels, JA21-wijkposten. Midden/vernieuwend: groeps-hybride en EPA-prikkels.

## 3. Verkenning en ideeënregister

Alle acht oplossingen uit `verkenning.json` voor dit subthema:

- o-tw-01: `m-wettelijke-wachtgarantie`
- o-tw-02: `m-wrr-prioritering`, `m-wrr-burgerforum`, `m-wrr-begroting`
- o-tw-03: `m-bmh-concurrentie`
- o-tw-04: `m-bmh-samenwerking`
- o-tw-05: `m-verwijsdatum` (huidig beleid)
- o-tw-06: `m-engeland-18weken`
- o-tw-ai-01: `m-landelijke-wachtrij`
- o-tw-ai-02: `m-voorrang-laag-inkomen` (Eurostat 0,6% eerste kwintiel, reden wachtlijst; verdelingsmechanisme: wettelijke voorrang in de bemiddelingsrij; geen evaluatie van precies dit ontwerp gevonden)

Ideeënregister: geen record met subthema `toegankelijkheid-wachttijden`. IDEE-0007 (ggz-volksverzekering) blijft `nieuw` voor de ggz-inventaris.

## 4. Expertpakketten

- `p-expert-bmh-1`: BMH-variant 1, precies de concurrentievariant van de bron.
- `p-expert-bmh-2`: BMH-variant 2, precies de samenwerkingsvariant.
- `p-expert-wrr`: WRR 104, voor dit subthema de drie instrumenten die het rapport als samenhangend en parallel noemt: prioritering (aanbeveling 6), burgerforum (aanbeveling 3), begrotingssystematiek (aanbeveling 5). Aanbeveling 7 (verplichte preventie) hoort bij preventie.

Daarnaast `p-huidig-ggz-okt2026`: de vijf wachtinstrumenten uit de Toekomstbrief langs prioriteren en sturen, omdat de bron ze als samenhangende inzet noemt.

ZiK is een set losse fiches, geen door de bron benoemd wachtlijstpakket. Fiches 11 (jeugd-maximumwacht) en 110 (huisartsconsulttijd) staan als losse maatregelen. Gezamenlijke raming hoort niet in de inventaris.

## 5. Boeking les 34

Geen fiche in deze run splitst opbrengst eigen betalingen en remgeld. Extra zorggebruik door betere toegang (bemiddelde slots, extra huisarts- of ggz-productie, extra EPA-behandeling) staat in `kosten`. Premie-effecten en verevening alleen in `budgettair`. Uitvoering van bemiddeling, ICT, forums en SPUK-programma's ook in `kosten`.

## 6. Twijfel en niet gevonden

Niet gevonden: een geevalueerd inkomensvoorrangsmechanisme op zorgwachtlijsten; een integraal eurobedrag voor AZWA C3 of voor de ggz-maatregelen van 2 oktober 2026; een splitsing van de SPUK-tabel naar toegang versus welzijn; party-doorrekening van PRO als KiK-fiche (PRO is opvolger GroenLinks-PvdA, KiK gebruikt D66/CDA/GL-PvdA-fiches); Zvw-artikel 11-pagina (wetten.nl gaf een browsercheck, zorgplicht via de NZa-beleidsregel).
