# Dossiertoets woningbouw en aanbod, ronde 3

Datum: 2026-11-02. Dossier versie 3, themakader versie 6, methodiek v1.10. Rol: onafhankelijke pc-toetser.

Oordeel: **goedgekeurd**.

Deze hertoets volgt H11.48 en H7 stap 5: uitsluitend het ene blokkerende punt uit `dossier.toets-2.md` en de wijzigingen daarvoor zijn beoordeeld. Nieuwe bevindingen elders blokkeren alleen bij integriteit (H11.47a); er is er geen gevonden. De overige bevindingen zijn herstelpunten.

## Blokkerende punten

Geen.

## Het blokkerende punt uit ronde 2: opgelost

Punt: S24 (`m-grondfaciliteit-huidig`) rekende in effect en kostenafleidingen met middelen uit `m-envelop-7mld` (480 miljoen in plaats van 300 miljoen; 90 miljoen in 2030).

| Run | Effect van S24 | Kostenafleiding van S24 | Uitkomst |
|---|---|---|---|
| 1 | `budgetCumul2035` 300 (laag, waarde en hoog), `budgetCumul2030` 200 en `budgetStroom2030` 100: alleen 2027-2029. Woningtekort 2035: -0,012 (band -0,032 tot 0), gelijk aan de formule. Eerder -0,0192. | `kosten2030` 0 (was 90); effect 0 | Opgelost |
| 2 | `w2030` 400 en `w2035` 1.200 woningen, een verhouding van 4 woningen per miljoen over 300 miljoen. De toelichting zegt expliciet dat de 180 miljoen van 2030-2031 niet in de afleiding zit. De waarden waren al correct; de tekst is aangescherpt. | `mln2030` en `mln2035` 0 | Opgelost |
| 3 | Effecten indicatief zonder getal; de tekst noemt alleen 100 miljoen per jaar in 2027-2029 | `mln30` 0 (was 90); effect 0 | Opgelost |
| Spiegel | Effecten indicatief; de tekst noemt 300 miljoen en sluit de 180 miljoen uit | `mln30` 0 (was 90); houdbaarheid en het neveneffect gaan van -1 naar 0, omdat de geschrapte envelopmiddelen niet meer in S24 zitten | Opgelost |

De tekst "geen 480 miljoen" is in alle vier de runs doorgezocht; de term komt niet meer voor in de afleidingen of toelichtingen van S24. In het sjabloon, de sleutel en het dossier staan `kosten` en `budgettair` van S24 op 0 op de horizon, en `omvang` op 300 miljoen over 2027-2029. De 90 miljoen per jaar in 2030 en 2031 hoort bij S46. De overlap van S24 met de envelop blijft in run 1 bestaan als gewone overlap tussen twee instrumenten op dezelfde regel; die brengt geen middelen terug in S24.

De effecten van S24 in het dossier zijn gelijk aan die in de vier scoringsbestanden (na sleutelomzetting; geen enkel verschil in 2030 of 2035). Het gekozen pakket houdt S24 en schrapt S46, en bevat nu uitsluitend het effect van de oude uitgaven van 2027-2029.

## Wijzigingen bij de acht maatregelen: geen nieuwe fout

Sjabloon en dossier (`kosten`, `budgettair`, band): gecontroleerd tegen de bronciten in het dossier en H11.53 (gemiddelde van 2030 en 2035; band is onzekerheid, geen kaspad; budget gelijk aan kosten, want overdrachten zijn hier niet aan de orde).

| Sjabloon | Maatregel | Horizon | Controle |
|---|---|---|---|
| S01 | `m-sgp-intensivering` | 600 (1.000 in 2030, 200 vanaf 2031) | (1.000 + 200) / 2 = 600; klopt met het citaat WON-1005 |
| S05 | `m-realisatiestimulans` | 227,4 (454,767 in 2030, 0 in 2035) | klopt; voortzetting zit in S46 |
| S10 | `m-cda-planbaten-besteding` | 71,4 (band 0 tot 100) | (0 + 143) / 2 = 71,4; `geschat`, aanname gemarkeerd |
| S13 | `m-flex-transformatie` | 0 | kaspad eindigt in 2029 (0,00 in 2030 en 2031); klopt met de tabel |
| S24 | `m-grondfaciliteit-huidig` | 0 | zie hierboven |
| S38 | `m-cda-grondfaciliteit` | 100 (200 in 2030, 0 in 2035) | klopt met het citaat |
| S53 | `m-woningbouwimpuls` | 0 | reeks eindigt in 2029; voortzetting in S46 |
| S54 | `m-d66-grondfaciliteit` | 150 (300 in 2030, 0 in 2035) | klopt met het citaat |

Budget en kosten zijn bij alle acht gelijk, en gelijk aan de omvang in `instrument.omvang` en aan de dekkingstekst.

Afleidingen in de scoringsruns: 322 formules (acht maatregelen, vier runs, 2030 en 2035) zijn met `rekenFormule` doorgerekend. De waarde van alle 322 komt overeen met de formule (tolerantie 0,2%). Bij de gewijzigde kostenafleidingen sluit de formule op de parameter (miljoen euro maal 1.000.000 gedeeld door 8.474.674 huishoudens): S01 70,8; S05 26,83; S10 8,43; S38 11,8; S54 17,7 per huishouden. Waar een parameter niet uit de bron volgt, is `aanname: true` gezet of de aanname in de lijst toegevoegd (drie aannames bij S01, S05, S10, S38 en S54 in run 2). Het model gebruikt het kostenveld van de maatregel en niet deze afleidingen voor zijn kostensubdoel; de rijen herhalen de omrekening.

## Herberekening

`berekenSubthema(kader, dossier)` met 1.000 trekkingen en seed 20261030 (uit `resultaat.json`) reproduceert **alle 23 modelvelden** van `resultaat.json` exact; alleen `berekend`, `kaderVersie` en `concept` zijn geen modeluitvoer.

- Voorstel: geen toevoegingen, S46 (`m-envelop-7mld`) en S18 (`m-wet-regie`) geschrapt. Ongewijzigd ten opzichte van ronde 2.
- Beleidsscore 92,88674 (band 89,66762 tot 95,29711); kosten per huishouden -126,73054 euro (1.074 miljoen aan besparing).
- Verschil op de drie inhoudelijke subdoelen: mediaan 0,01511, band -0,59135 tot 0,46803 (was 0,46883 in ronde 2). `verschilAantoonbaar: false`; bewijs zwak (29,17%); `robuust: true`.
- Het herstel verandert de uitkomst nauwelijks: het voorstel is gelijk gebleven en de bovengrens van het verschil daalt met 0,0008. Dit bevestigt de diagnostiek van ronde 2.

## Herstelpunten (niet blokkerend, zonder nieuwe toetsronde)

1. Run 3: S10 gebruikt voor 2035 een uitgave van 142,8 miljoen (en 0 in 2030) in effecten en kostenafleiding, met band tot 200. Dat wijkt af van de horizonwaarde 71,4 miljoen (band 0 tot 100) in sjabloon en in de runs 2 en spiegel. De bovengrenzen in de band (bijvoorbeeld woningproductie 4.500) zijn niet meegeschaald met `cum35`. Dit raakt het voorstel niet: S10 zit er niet in, het model gebruikt het kostenveld, en de waarde van elk effect volgt de formule. Zet in run 3 het midden op 71,4 in beide jaren.
2. Runs 1 en 3 laten de kostenafleidingen van S01, S05, S38 en S54 (en run 1 van S10) op het kaspad staan (bijvoorbeeld S01: 118,0 per huishouden in 2030 en 23,6 in 2035) in plaats van 70,8 op de horizon. Het model gebruikt deze rijen niet, maar breng ze in lijn met H11.53.
3. De naam van `m-grondfaciliteit-huidig` luidt nog "100 miljoen euro per jaar in 2027-2029, cumulatief 480 miljoen"; dat spreekt `instrument.omvang` (300 miljoen) tegen. Pas de naam aan.
4. In run 2 staan bij S24 de woningen `w2030` en `w2035` (400 en 1.200) zonder uitgeschreven afleiding uit het bedrag; de omrekening 4 woningen per miljoen staat niet in de aannames. Voeg die toe.
5. Uit ronde 2 blijven staan: de band van S10 (0 tot 100) valt buiten de half-dubbelregel van H4.4 (de toelichting erkent dit); twee omgekeerde horizonbanden van S24 en woningtekort in run 2; de incidentie van S18 in run 1 en 3 verwijst nog naar de huishoudensnoemer.
6. Toon bij publicatie het zwakke bewijs, de ankerschaal, de onbekende kosten die maatregelen vastzetten en de achteruitgang voor dak- en thuisloze mensen. Presenteer de berekende pakketwinst niet als bewezen vermindering van de woningnood.

## Gecontroleerde claims en bronnen

| Claim | Resultaat |
|---|---|
| S24: 100 miljoen per jaar voor 2027-2029; 90 miljoen in 2030 en 2031 uit de extra reeks | Citaten WON-1002 in het dossier en de tekst van ronde 2 (begroting artikel 1, mutatie 56): bevestigd |
| S01: 1,0 miljard in 2030, 0,2 miljard structureel vanaf 2031 | Citaat WON-1005: bevestigd; gemiddelde 600 |
| S05: voortzetting in 2030-2035 binnen de envelop | Citaat WON-1002: bevestigd; horizonboeking 227,4 |
| S13: uitkering 28,59 / 37,19 / 89,00 / 66,90 / 0 / 0 | Citaat WON-1002: bevestigd; horizonboeking 0 |
| S38 en S54: 0,2 en 0,3 miljard in 2030, nul vanaf 2035 | Citaat WON-1005: bevestigd; horizonboeking 100 en 150 |
| S53: tot en met 2029 circa 100 miljoen per jaar; voortzetting 2030-2035 (650 miljoen) | Citaat WON-1002: bevestigd; horizonboeking 0 |
| S10: structureel 0,2 miljard in 2037; beperkt in 2030 | Citaat WON-1005: bevestigd; interpolatie naar 2035 is als schatting gemarkeerd |
| Huishoudensnoemer 8.474.674 | Eerder gecontroleerd (CBS, ronde 2) |

Er zijn in deze ronde geen nieuwe bronnen geopend: de wijzigingen zijn omzettingen van bedragen uit bronnen die in ronde 2 zijn gecontroleerd. De sterkte van het bewijs is niet veranderd.

## Verificatie en vastlegging

- Aangeleverde bronscriptuitslag: alle 6.603 verwijzingen in de vier scoringsbestanden ok.
- Zelf uitgevoerd: herberekening met `berekenSubthema` en vergelijking met `resultaat.json` (23 van 23 velden gelijk); doorrekening van 322 afleidingsformules; vergelijking dossier tegen de vier scoringsbestanden voor alle effecten; doorzoeking van S24 naar resterende 480-, 180- en enveloptekst.
- Alleen dit rapport en `dossier.json.status` zijn gewijzigd.

Aan de hoofdagent: het dossier is goedgekeurd en kan worden gepubliceerd. Verwerk de herstelpunten zonder nieuwe toetsronde (H11.48).

Oordeel: goedgekeurd, woningbouw-aanbod, dossiertoets ronde 3.
Blokkerende punten: geen.
