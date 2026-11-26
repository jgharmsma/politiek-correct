# Inventaristoets schulden

Datum: 26 november 2026

## Reikwijdte

Getoetst: `inventaris.json`, `inventaris.md` en `bronnen-inventaris.json`, met `kader.json`, `verkenning.json`, `verkenning.toets-2.md` en `onderzoek/ideeen/register.json` als invoer. Toets volgens methodiek 5.1 tot en met 5.4, 6.2, 8.2 en H11.47 tot en met H11.49 en H11.66. De opgegeven mechanische controles melden 0 fouten en 0 signalen; alle bronverwijzingen zijn volgens het bronscript in orde.

## Oordeel

**Afgekeurd.** Twee blokkerende begrotingsproblemen raken bronintegriteit en kunnen de kostenvergelijking en pakketkeuze veranderen.

## Blokkerende punten

1. **`inventaris.json`, maatregelen `m-wgs-schuldhulp` en `m-financiele-educatie`, velden `budgettair` en `kosten`. Route: onderzoeker.** De waarde van €12,3 miljoen is bij beide maatregelen geboekt. Bij Wgs verwijst de bron naar artikel 3 van de Wgs, dat alleen de gemeentelijke taak beschrijft en dit bedrag niet onderbouwt. Bij financiële educatie verwijst de begrotingsbron naar de brede subsidie-envelop Geldzorgen, Armoede en Schulden, niet naar een afzonderlijk bedrag voor deze twee maatregelen. Bovendien is €12,3 miljoen de raming voor 2027; dezelfde begroting toont voor die envelop €1,524 miljoen in 2030 en nul daarna. Dit is een niet-onderbouwde herhaling van een brede begrotingspost, buiten de gevraagde horizon 2030/2035, en schendt de bronintegriteit en H11.53; de toerekening van meer dan €10 miljoen per jaar kan de pakketkeuze beïnvloeden.
2. **`inventaris.json`, maatregel `m-integraal-schuldenoverzicht`, velden `kosten` en `budgettair`. Route: onderzoeker.** IBO-bijlage 12 raamt €30-50 miljoen in 2030, maar €10-20 miljoen structureel. De inventaris neemt €40 miljoen als centraal horizonbedrag en gebruikt in de toelichting alleen de raming voor 2030. Voor de gemiddelde jaarlijkse kosten over 2030 en 2035 ligt het midden op circa €27,5 miljoen; het huidige bedrag wijkt meer dan 25% en meer dan €10 miljoen af. Dit is materieel onder H11.47b en H11.53.

## Herstelpunten

- Herleid de huidige begrotingsbedragen per maatregel tot een bron die de toerekening en de horizon 2030/2035 draagt. Voorkom dat één brede begrotingspost meermaals als volledig bedrag wordt geboekt.
- Neem de structurele raming van IBO-bijlage 12 mee bij de bedragen voor het schuldenoverzicht. De centrale waarde en band moeten aansluiten op het gemiddelde van 2030 en 2035.

## Niet-blokkerende punten

- De toelichting bij de inventaris noemt een geschatte kostenraming van €200 miljoen voor de gemeentelijke Wgs-uitvoering en €80 miljoen voor Wsnp-uitvoering. Deze zijn als schatting en met ruime band gepresenteerd. De volledige onderbouwing van kosten en effecten hoort bij de dossiertoets volgens H11.49.

## Claims gecontroleerd

Steekproef van 11 claims. De bron draagt de genoemde claim, tenzij hieronder anders vermeld.

1. IBO, bijlage 12, On2: verlaging van de BKR-registratiegrens naar €50: bevestigd.
2. IBO, bijlage 12, On4: leeftijdsverificatie bij BNPL: bevestigd.
3. IBO, bijlage 12, On5: financiële educatie voor kinderen en jongeren, €23 miljoen per jaar: bevestigd.
4. IBO, bijlage 12, S3: begeleiding tijdens een Wsnp-traject, €7 miljoen per jaar: bevestigd.
5. IBO, bijlage 12, I2: verlagen aanmaningskosten verkeersboetes, €50-75 miljoen per jaar: bevestigd.
6. IBO, bijlage 12, I3: discretionaire ruimte en kosteloze betalingsherinnering, €13-31 miljoen per jaar: bevestigd.
7. IBO, bijlage 12, I7: verbod op verdienen aan kosten bij doorverkoop van executiedossiers, kosten als PM: bevestigd.
8. IBO, bijlage 12, I8: herijking van invorderingskosten, kosten als PM: bevestigd.
9. IBO, bijlage 12, I10: aanpassen of afschaffen van preferentie, kosten als PM: bevestigd.
10. IBO, bijlage 12, integraal schuldenoverzicht: €30-50 miljoen in 2030 en €10-20 miljoen structureel: bevestigd; de inventaris verwerkt alleen de eerste raming als horizonbedrag.
11. SZW-begroting 2027 en Rijksoverheid, bericht van 24 september 2026: €12,3 miljoen is een brede subsidie-envelop voor Geldzorgen, Armoede en Schulden; de begrotingsreeks loopt terug naar nul in 2030. Rijksoverheid bevestigt afzonderlijk €20 miljoen structureel extra voor vroegsignalering en ongeveer één miljoen jaarlijkse signalen: bevestigd.

## Overige controles

- De zeven instrumenten uit het blokkerende punt 1 van `verkenning.toets-2.md` zijn aanwezig: On1, On2, On3, On4, On5, I7 en S3. Alle 14 oplossingen uit de verkenning zijn in `inventaris.md` gekoppeld aan een maatregel of met een reden afgewezen; o-sch-04 valt onder minimuminkomen volgens H11.54.
- De zes essentiële en twintig basismaatregelen staan in de twee expertpakketten; alle pakket-ID's verwijzen naar bestaande maatregelen.
- Alle negen combinaties van markt/midden/overheid en behoudend/midden/vernieuwend komen voor. De zes stromingen uit H8.2 hebben elk een steelman of een expliciete `geenStandpunt`-vermelding.
- Er staan geen ideeën met subthema `schulden` in het ideeënregister. Het idee voor toeslagen is aan toeslagenstelsel gekoppeld, dus er is geen schuldenidee weggelaten.
- De steekproef controleert geen volledige kosten- en effectonderbouwing per maatregel. Dat is de taak van de dossiertoets voor de beslissende maatregelen (H11.49). De formele juridische toets en blinde scores zijn evenmin onderdeel van deze inventaristoets.
