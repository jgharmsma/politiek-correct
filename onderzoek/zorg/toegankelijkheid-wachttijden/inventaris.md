# Inventaris Zorg: toegankelijkheid en wachttijden

Status in `inventaris.json`: concept. Methodiekversie 1.17. Peildatum: 27 november 2026. Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's ZRG-INV-TW-001 tot en met ZRG-INV-TW-031).

Afbakening: toegang tot medisch-specialistische zorg, huisartsenzorg en ggz voor zover dat wachttijd, matching, Treeknorm, bemiddeling of eerstelijns capaciteit is. Eigen risico hoort bij het zuster-subthema. Wlz-ouderenzorg hoort bij ouderenzorg. Maatregelen waarvan het hoofddoel ggz-wachtlijsten, acute ggz, collectieve mentale gezondheid, sociale basis/preventie of jeugdzorg is, hebben `doelBuitenSubthema` (H11.54): het rekenmodel houdt ze op de stand van het huidige beleid. Algemene wachttijden, bemiddeling en de eerstelijn blijven bij dit subthema en krijgen de markering niet.

Kosten volgens methodiek 4.4: extra zorggebruik door betere toegang telt in `kosten`. Premies zijn overdrachten (`budgettair`). Splitst een bron opbrengst en remgeld, dan gaat opbrengst naar budgettair en gedrag naar kosten (les 34). In deze inventaris zijn geen eigen-betalingsfiches; extra productie door bemiddeling of capaciteit is reele zorg. Hogekostencompensatie is verevening tussen verzekeraars, geen rijksuitgave.

## 1. Huidig beleid op de peildatum

Op 27 november 2026 regeert het minderheidskabinet-Jetten (D66, VVD, CDA), minister van VWS is Sophie Hermans. De Tweede Kamer telt 17 fracties. De zorgplicht eist tijdige toegang; bemiddeling was tot het AZWA vooral op verzoek. Treeknormen zijn veldnormen (ggz 4 weken intake plus 10 weken behandeling). In 2024 telde VWS 62.598 ggz-wachtplekken buiten de Treeknorm.

Het IZA (2022) zette mentale gezondheidsnetwerken, transfertafels en wachtlijstinzicht neer, met 2,8 mld transformatiemiddelen in 2023-2027 (op 2030/2035: 0). Het AZWA (8 september 2025) voegt proactieve bemiddeling (C3), herijking van wachtnormen (C4) en SPUK-middelen toe. Vanaf 2026 staat de verwijsdatum op de declaratie. Het coalitieakkoord noemt huisartsentekort en huisvesting. Kleinere post: 6,4 mln eerstelijnssubsidie en 2 mln AZWA-monitoring in 2027.

Op 2 oktober 2026 verscheen de Toekomstbrief mentale gezondheid en ggz (25424, nr. 820), tegelijk het nieuwsbericht. De brief noemt een breed samenhangend geheel langs voorkomen, verbreden, en prioriteren en sturen. De vijf ggz-wachtinstrumenten en de preventielijn staan in de inventaris als huidig beleid, maar met `doelBuitenSubthema` thema `zorg/ggz`, omdat hun werking wachtenden-ggz of collectieve mentale gezondheid is, niet de Eurostat-indicator van dit subthema:

- `m-ggz-groep-hybride`: groeps- en hybride behandeling voorliggend;
- `m-ggz-niet-gecontracteerd`: afschaffen vergoeding niet-gecontracteerde zorg;
- `m-ggz-prikkels-epa`: hogekostencompensatie 1,5% en tarief op zorgzwaarte;
- `m-ggz-hic-iht`: budgetbekostiging HIC/IHT per 2028;
- `m-ggz-praktijktoets-acuut`: toetsen omzetplafonds, beveiligde bedden en lichte zorgvragen;
- `m-ggz-voorkomen-samenleving`: richtlijn, expertisecentrum, GEM, leefomgeving.

Ook `m-iza-mgn` (IZA-wachtlijstaanpak specialistische ggz) heeft `doelBuitenSubthema` thema `zorg/ggz`.

Scorebare huidige maatregelen in de pakketkeuze: `m-zorgplicht-bemiddeling`, `m-treeknormen`, `m-iza-transformatiemiddelen`, `m-azwa-c3`, `m-azwa-c4`, `m-verwijsdatum`, `m-huisarts-huisvesting`, `m-eerstelijn-subsidie`. De bevroren posten tellen in de stand van huidig beleid mee maar het voorstel schrapt of wijzigt ze niet (6.2 regel 5, H11.54).

**SPUK AZWA (H11.54).** Tabel 114: 443 / 547 / 532 mln in 2027-2029; kolommen 2030 leeg. Horizonboeking 0 (laag 0, hoog 547 als de SPUK wordt voortgezet). De korte duiding is samenwerking medisch-sociaal domein en versterking van de gezonde sociale basisinfrastructuur, waaronder sport en bewegen. Dat is zorg/preventie. Wel `doelBuitenSubthema`: de bron splitst het bedrag niet, dus beslist de beschreven werking. Toegang tot zorg staat als maatschappelijk effect naast arbeidsmarkt en beweging naar de voorkant, niet als hoofddoel.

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

Huidig 16 (waarvan 8 bevroren met `doelBuitenSubthema`). Partij 20. Advies/ZiK/WRR/BMH 7. Buitenland 1. AI 2. Negen kandidaatmaatregelen hebben eveneens `doelBuitenSubthema` (acht ggz-wachtlijstvoorstellen plus ZiK jeugd-maximumwacht).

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

## 6. Doel buiten het subthema (H11.54)

Getoetst is elke maatregel. Hoofddoel buiten dit subthema: meer dan de helft van het geld, of als dat niet te bepalen is de werking zoals de bron die beschrijft, dient een doel dat dit kader niet meet (meetellend: onvervuld-laag-inkomen, onvervuld-wachttijd, maatschappelijke-kosten, verzekeringsplicht). Een ander zorgsubthema of een ander thema telt als buiten.

Gemarkeerd (17):

- `m-iza-mgn`: IZA-wachtlijstaanpak specialistische ggz (`zorg/ggz`).
- `m-spuk-azwa`: sociale basis, sport en medisch-sociaal snijvlak (`zorg/preventie`).
- `m-ggz-groep-hybride`, `m-ggz-niet-gecontracteerd`, `m-ggz-prikkels-epa`, `m-ggz-hic-iht`, `m-ggz-praktijktoets-acuut`, `m-ggz-voorkomen-samenleving`: Toekomstbrief ggz (`zorg/ggz`).
- `m-pro-ggz-wacht`, `m-vvd-ggz-prioriteit`, `m-d66-ggz-wacht`, `m-cda-ggz-bemiddeling`, `m-sp-ggz-capaciteit`, `m-pvdd-ggz-wacht`, `m-denk-ggz-wacht`, `m-sgp-ggz-wacht`: partijvoorstellen ggz-wachtlijsten (`zorg/ggz`).
- `m-zik-maxwacht-jeugd`: wettelijke wachtnorm complexe jeugdzorg (`jeugd-en-gezin/jeugdzorg`).

Niet gemarkeerd, hoewel deels ggz of welzijn: Treeknormen en AZWA C3/C4 (algemene wachtnorm en bemiddeling msz plus ggz), zorgplicht, verwijsdatum, huisarts- en eerstelijnsposten, POH-ggz bij de huisarts (eerstelijn), IZA-transformatiemiddelen (hele IZA, horizon 0), WRR/BMH/Engeland/landelijke wachtrij/inkomensvoorrang (algemene toegang of stelsel).

## 7. Twijfel en niet gevonden

Niet gevonden: een geevalueerd inkomensvoorrangsmechanisme op zorgwachtlijsten; een integraal eurobedrag voor AZWA C3 of voor de ggz-maatregelen van 2 oktober 2026; een splitsing van de SPUK-tabel naar toegang versus welzijn; party-doorrekening van PRO als KiK-fiche (PRO is opvolger GroenLinks-PvdA, KiK gebruikt D66/CDA/GL-PvdA-fiches); Zvw-artikel 11-pagina (wetten.nl gaf een browsercheck, zorgplicht via de NZa-beleidsregel).
