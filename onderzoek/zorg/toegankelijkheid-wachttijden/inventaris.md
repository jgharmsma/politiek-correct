# Inventaris Zorg: toegankelijkheid en wachttijden

Status in `inventaris.json`: concept. Methodiekversie 1.17. Peildatum: 27 november 2026. Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's ZRG-INV-TW-001 tot en met ZRG-INV-TW-028).

Afbakening: toegang tot medisch-specialistische zorg, huisartsenzorg en ggz voor zover dat wachttijd, matching, Treeknorm, bemiddeling of eerstelijns capaciteit is. Eigen risico hoort bij het zuster-subthema. Wlz-ouderenzorg en de IBO-ggz-volksverzekering horen bij ouderenzorg en ggz.

Kosten volgens methodiek 4.4: extra zorggebruik door betere toegang telt in `kosten`. Premies zijn overdrachten (`budgettair`). Splitst een bron opbrengst en remgeld, dan gaat opbrengst naar budgettair en gedrag naar kosten (les 34). In deze inventaris zijn geen eigen-betalingsfiches; extra productie door bemiddeling of capaciteit is reele zorg.

## 1. Huidig beleid op de peildatum

Op 27 november 2026 regeert het minderheidskabinet-Jetten (D66, VVD, CDA), minister van VWS is Sophie Hermans. De Tweede Kamer telt 17 fracties. De zorgplicht eist tijdige toegang; bemiddeling was tot het AZWA vooral op verzoek. Treeknormen zijn veldnormen (ggz 4 weken intake plus 10 weken behandeling). In 2024 telde VWS 62.598 ggz-wachtplekken buiten de Treeknorm.

Het IZA (2022) zette mentale gezondheidsnetwerken, transfertafels en wachtlijstinzicht neer, met 2,8 mld transformatiemiddelen in 2023-2027 (op 2030/2035: 0). Het AZWA (8 september 2025) voegt proactieve bemiddeling (C3), herijking van wachtnormen (C4) en SPUK-middelen toe. Vanaf 2026 staat de verwijsdatum op de declaratie. Het coalitieakkoord noemt huisartsentekort en huisvesting. Kleinere post: 6,4 mln eerstelijnssubsidie en 2 mln AZWA-monitoring in 2027.

Scorebare huidige maatregelen: `m-zorgplicht-bemiddeling`, `m-treeknormen`, `m-iza-mgn`, `m-iza-transformatiemiddelen`, `m-azwa-c3`, `m-azwa-c4`, `m-verwijsdatum`, `m-huisarts-huisvesting`, `m-eerstelijn-subsidie`, `m-spuk-azwa`.

**VerplichtDoor.** Overal `null`. EU-patientenrichtlijn raakt niet-gecontracteerde zorg, niet deze wachtnormen.

**Wat ik niet zeker weet.**
- Splitsing van SPUK AZWA (443/547/532 mln) tussen welzijn en zorgtoegang.
- Of de SPUK na het laatste tabeljaar doorloopt.
- Volume extra Zvw-productie door proactieve bemiddeling.
- PVV 2025 heeft geen eigen curatief wachtlijstinstrument.
- Groep-Markuszower en Groep-Keijzer hebben geen programma.
- Verwacht verdelingsmechanisme bij inkomensvoorrang: geen geevalueerd buitenlands ontwerp gevonden.

## 2. Kandidaatmaatregelen

39 maatregelen.

Huidig 10. Partij 20. Advies/ZiK/WRR/BMH 5. Buitenland 1. AI 2.

Kwadranten: overheid/behoudend en overheid/vernieuwend zijn het vollst. Markt/behoudend: zorgplicht. Markt/vernieuwend: AZWA C3, VVD-wachtinfo, BMH-concurrentie, landelijke matching, Volt-prikkels, JA21-wijkposten.

## 3. Verkenning en ideeënregister

Alle acht oplossingen uit `verkenning.json` voor dit subthema:
- o-tw-01: `m-wettelijke-wachtgarantie`
- o-tw-02: `m-wrr-prioritering`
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
- `p-expert-wrr`: WRR-strategie prioritering / minder meer.

ZiK is een set losse fiches, geen door de bron benoemd wachtlijstpakket. Fiches 11 (jeugd-maximumwacht) en 110 (huisartsconsulttijd) staan als losse maatregelen. Gezamenlijke raming hoort niet in de inventaris.

## 5. Boeking les 34

Geen fiche in deze run splitst opbrengst eigen betalingen en remgeld. Extra zorggebruik door betere toegang (bemiddelde slots, extra huisarts- of ggz-productie) staat in `kosten`. Premie-effecten alleen in `budgettair`. Uitvoering van bemiddeling, ICT en SPUK-programma's ook in `kosten`.

## 6. Twijfel en niet gevonden

Niet gevonden: een geevalueerd inkomensvoorrangsmechanisme op zorgwachtlijsten; een integraal eurobedrag voor AZWA C3; party-doorrekening van PRO als KiK-fiche (PRO is opvolger GroenLinks-PvdA, KiK gebruikt D66/CDA/GL-PvdA-fiches); Zvw-artikel 11-pagina (wetten.nl gaf een browsercheck, zorgplicht via de NZa-beleidsregel).
