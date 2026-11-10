# Toets publiekstekst dakloosheid en sociale huur, ronde 3

Toetser: pc-toetser (controle 9). Datum: 2026-11-10. Norm: methodiek v1.14, 8.6, H10, H11.47-48. Getoetst: `publiek.json` met `publiek.herkomst.md`, tegen `resultaat.json` (berekend 2026-11-10), `dossier.json` (v5), `inventaris.json`/`.md`, `ijkpunt.json`, `../kader.json`, `lib/data/publicatie/wonen-dakloosheid-sociale-huur.json` en `dossier.toets-4.md`. Eerder: `publiek.toets.md`, `publiek.toets-2.md`.

## Oordeel: **goedgekeurd met herstelpunten**

Blokkerende punten: geen. Alle getallen in `kernzin`, `wieMerktIets`, `kosten` en `zekerheid` zijn herleid naar een dataveld, behalve de drie genoemde onder herstelpunt 1 (die alleen uit `dossier.toets-4.md` komen). Geen em dash, geen partijnamen, geen tokenwoorden. De herstelpunten uit `dossier.toets-4.md` staan er eerlijk in (zie tabel onderaan). Het publicatiebestand `lib/data/publicatie/...json` bevat al dezelfde `publiek` (identiek gecontroleerd).

## Blokkerende punten

Geen.

## Herstelpunten (naar invloed, verwerkt zonder nieuwe ronde)

1. **Getallen alleen uit een toetsverslag, en onduidelijke richting (`zekerheid[3]`, "Opvanguitkering afbouwen").** "0,6 punt", "13 euro per huishouden" (`resultaat.json` P50 is -18,06; de -4,9 en 14,7 komen uit een herberekening in `dossier.toets-4.md`) en "14,7 punten ... wel stevig" staan in geen dataveld, en de herkomst erkent dat. Bovendien leest "ruimte ... 14,7" naast de "ruim 14 punten" bij `kosten[2]` (14,1) als: laten staan is beter, terwijl de tekst bedoelt dat het schrappen op één post (de 385 miljoen) hangt. Fix: laat het rekenmodel deze herberekening (uitkering op kosten 0) vastleggen in `resultaat.json` en lees de getallen daaruit, of noem de bron in de zin. Vervang de laatste zin door: "Telt de besparing van 385 miljoen niet mee, dan blijft de uitkering staan en blijft het pakket verder gelijk (volgens een herberekening in de dossiertoets, 14,7 in plaats van 14,1 punten op de meetlat); de keuze om te schrappen hangt dus vrijwel alleen aan die besparing." Het is een herstelpunt en geen blokkade omdat de zin met de eerlijke duiding ("klein en onzeker", "bijna alles uit lagere kosten") al klopt met de data en `dossier.toets-4.md` dit zo vroeg.
2. **`wieMerktIets[1]`, laatste zin onbegrijpelijk (77 woorden).** "Zonder eigen dekking levert in wie meer belasting betaalt of van een uitgave elders afhankelijk is." Vervang door: "De nieuwe maatregelen hebben geen eigen dekking: het voorstel zegt niet wie ze betaalt. De besparing bij voorrang en bij gemeentewoningen hangt bovendien aan de opvanguitkering."
3. **`wieMerktIets[0]`, slotzin onduidelijk en een zin van 159 woorden.** "De percentages hierboven tellen hen niet mee: zij zitten al in een andere groep." Er staan in deze alinea geen percentages en de zin hoort niet bij de verhuurders. Schrappen, of vervangen door: "Iedereen valt in één groep, dus niemand telt dubbel." Splits de alinea in drie: dakloze mensen, huurders, bewoners van instellingen en de rest.
4. **`kernzin` noemt alleen dakloze mensen en huurders.** Bewoners van instellingen (kwetsbaar, -1, opvang) ontbreken, terwijl dat de groep is die het schrappen van de opvanguitkering raakt. Voeg toe: "..., huurders met en zonder huurtoeslag leveren in, en bewoners van instellingen (ook opvang) iets." Noem ook dat het schrappen van de uitkering vooral op kosten rust; nu staat alleen "het bewijs is zwak".
5. **`watWeMeten[0]` en `kosten[3]` botsen zonder uitleg met `maatregelen`.** Voorrang "7 tot 13 duizend" minder dakloze mensen, plus hospita 1 tot 2 en gemeentewoningen 1 tot 5, terwijl het hele pakket van 46 naar 38 duizend gaat (ongeveer 7). Voeg toe in `kosten[3]`: "De effecten van afzonderlijke maatregelen zijn niet op te tellen: ze overlappen en het schrappen van de opvanguitkering werkt de andere kant op."
6. **Lengte.** `publiek.json` is ongeveer 2.850 woorden, tegen 2.280 bij de goedgekeurde `woningbouw-aanbod` (+25%). Losse zinnen van 45 tot 55 woorden: `m-voorrang-daklozen-sp`, `m-delen-hospita`, `m-no-ambulant` (de "Geschat"-zin), `zekerheid[0]` (62) en `zekerheid[3]` (55). Splits ze; `kosten[0]` (148 woorden) opsplitsen in kosten per maatregel en overdracht bij het briefadres.
7. **Jargon.** `watWeMeten[0]` "De basislijn is geen verandering met een ruime band omhoog": vervang door "Zonder nieuw beleid nemen we aan dat het aantal gelijk blijft, met veel onzekerheid omdat er maar drie metingen zijn." `zekerheid[1]` "gevoeligheidsvarianten": "rekenvarianten". "Punten" in `kosten[2]` en `zekerheid[3]` zijn niet uitgelegd ("punten op de meetlat van 0 tot 100").
8. **`situatie`: "Het kabinet wil dat aantal terugbrengen tot nul."** Zelfde punt als `publiek.toets-2.md` verbeterpunt 1, nog niet verwerkt: het actieplan zegt "fors en structureel terugdringen" en beëindigen in 2030 (`KL-WON-1301`). Vervang door "Het kabinet wil dakloosheid in 2030 beëindigen; de Kamerbrief noemt het doel nul."
9. **`kosten[1]`/`zekerheid[3]`: 116 miljoen** (-49,2 plus 164,82) is een eigen afgeleide, niet in een veld. Herleidbaar uit `dossier.json`, maar zet in `publiek.herkomst.md` dat het een optelling is (staat er al) en overweeg "ongeveer 115 miljoen".

## Herstelpunten uit `dossier.toets-4.md`: eerlijk en begrijpelijk?

| Punt | Plaats | Oordeel |
|---|---|---|
| Niet robuust, met reden | `kernzin`, `zekerheid[1]` | Ja. "Het precieze pakket is niet stevig", zonder het cijfer over dakloze mensen een ander pakket, richting stevig in alle varianten (overlap 0,45 en alle `beter` klopt met `resultaat.json`). |
| Zwak bewijs | `kernzin`, `zekerheid[2]` | Ja. Aandeel 0, alle effecten AI-schattingen, Housing First-cijfers (83, 73, 639) als projecten en niet landelijk. |
| Schrappen opvanguitkering vooral via kosten | `maatregelen.m-dumo-opvang`, `zekerheid[3]` | Grotendeels. Eerlijk, maar zie herstelpunt 1 en 4. |
| Vroegsignalering en Skaeve Huse op kosten | `maatregelen.m-vroegsignalering`, `zekerheid[4]` | Ja. "Niet dat het niet werkt", effect onder 1 duizend, Skaeve Huse bijna gelijk (10,857 tegen 10,872 klopt). |
| 20.100 euro als aanname | `kosten[1]`, `zekerheid[5]` | Ja. Bron (Wonen Eerst, prijspeil maart 2022), alleen volledig bij voorrang en de helft bij hospita en gemeentewoningen, en alleen zolang de uitkering bestaat. |

## Gecontroleerd

Alle getallen in `kernzin`, `situatie`, `watWeMeten[0 tot 2]`, `kosten[0 tot 2]`, `zekerheid[0 tot 6]` en `wieMerktIets` tegen `resultaat.json` (14,09 achterstand; 8,6 + 1,9 + 3,5 = 14,0; `robuust` false; overlap 0,45; bewijs 0/zwak; groepsnetto; kandidaten 10,857 en 10,872), `dossier.json` (kosten, banden, `kostenAfhankelijkVan` 164,82; 6 miljoen; 7 miljoen; 20 miljoen; 385 miljoen; 396 miljoen en 186 tot 804; scoringsruns voor 7 tot 13, 1 tot 2, 1 tot 5), publicatiebestand (groepen 2,44 en 3,72 miljoen, 289 duizend, 11,34 miljoen, 114 duizend, 376 duizend; 45,68 en 38,45; 5,4 en 2,2 procent; 33, 26,6 en 30,6 duizend) en kader (basislijn 61,8 en 85,8, 2 november 2026 geen 2025). Het "2 tot 4 duizend" bij `m-dumo-opvang` volgt uit klein/middel op schaal 85,8 (1,7 en 4,3) en is niet zelf een veld, maar herleidbaar en eerlijk afgerond. Er is geen em dash (U+2014), geen partijnaam, geen woord over tokens of crypto. Het bestand is geldige JSON. Er is geen berekening gedraaid en geen externe bron geopend.
