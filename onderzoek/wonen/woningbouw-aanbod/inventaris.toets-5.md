# Inventaris woningbouw-aanbod, ronde 5 (hertoets met beperkte reikwijdte, H11.48)

Datum: 2026-11-09. Toetser: pc-toetser. Getoetst: herstelcommit 518399f (`inventaris.json`, `inventaris.md`, `bronnen-inventaris.json`) tegen `inventaris.toets-4.md`. Toetskader: methodiek v1.11 (4.4, H11.46, H11.47, H11.48) en lessen 20, 24, 28 en 31. Alleen de blokkerende punten en herstelpunten van toets-4 en de daarvoor gewijzigde velden zijn gecontroleerd. Bronscript (zelf gedraaid): 288 verwijzingen, 288 ok, 0 fouten; enige waarschuwing is bron-ID WON-1005 in meer dan een bronnenbestand (geen inhoudelijke fout). Zelf geopend en met `pdftotext` gelezen: CE Delft (WON-HEF-A04, tabel 20) en Rebel (WON-HEF-A03, tabellen 1.1, 1.2, 4.1 en tekst bij 34.100 euro).

## Oordeel: **goedgekeurd**

Beide blokkerende punten zijn verwerkt en het herstel heeft in de gewijzigde velden geen nieuwe materiele of integriteitsfout veroorzaakt. Twee herstelpunten zijn niet of deels verwerkt; die blokkeren niet (H11.48). `inventaris.json.status` is niet gewijzigd en blijft `concept`; de maker of hoofdagent zet hem. Verder is alleen dit rapport toegevoegd.

## Blokkerende punten uit toets-4

1. **`m-netcongestie` (eenheidsprijs 45.000 euro, 540 miljoen): verwerkt, blokkerend.** Nu 22,8 miljoen (band 11,4 tot 71,04) uit 24.000 woningen maal 950 euro (netbewust) en 2.960 euro (zeer netbewust). Bron gecontroleerd: CE Delft tabel 20 geeft "Meerkosten/opbrengsten netbewuste installaties per woning, prijspeil 2025, excl. btw" 950 en 2.960; de rij staat onder de kolommen Netbewust en Zeer netbewust. De 33-jaarssom incl. onderhoud is uitdrukkelijk niet gebruikt. Volume 24.000 (30 procent van 80.000) is als aanname gemarkeerd (`aanname: true`). Band omvat bronwaarde en zeer netbewuste variant. `budgettair` is 0 met uitleg (private kosten), conform 4.4.
2. **Dubbeltelling `m-beter-benutten` en `m-hef-capaciteit`: verwerkt, blokkerend.** `m-beter-benutten` boekt de gemeentelijke fte niet meer, alleen een rijksteam (15 fte maal 80.000 = 1,2 miljoen, aanname gemarkeerd); de 2.000 fte staan alleen bij `m-hef-capaciteit`. Pakketten gecontroleerd: `p-ibo-klein`, `p-subsidie-d66` en `p-woonfonds-sp` bevatten capaciteit, en `m-wet-regie` hoort erbij met 56,2 miljoen afgetrokken (midden 103,8); geen pakket telt dezelfde fte tweemaal. Status is `geschat`, aanname gemarkeerd, de ondergrens "minstens" in de toelichting; band 51,9 tot 320 omvat 160.

## Herstelpunten uit toets-4

1. **Industrieel bouwen: verwerkt.** Midden -105 (helft van EIB-maximum 210), band -210 tot -52,5; hoge kant ligt niet meer boven het bronmaximum, ingroeipad (2.000 woningen in 2021) benoemd. Uitvoering typegoedkeuring is expliciet buiten het bedrag gelaten met reden (geen raming).
2. **`m-denk-betaalnorm` en `m-pvv-crisisplan`: verwerkt.** DENK nu 295 (0,35 maal toerekenbare 843, band 147 tot 590, oude 560 benoemd als binnen de band); voetnoot 5 van Rebel (geen objecttekort) en het PORT-voorbehoud staan in beide toelichtingen. Rekencontrole 0,35 maal 843 = 295 klopt.
3. **`m-ngw-locaties` en sluitpost `m-betaalmix`: verwerkt.** Nu 99 (band 49 tot 274): 12.900 maal 22 procent maal 34.100. Bron gecontroleerd: Rebel tabel 1.1 geeft 80.400 "niet-toerekenbaar resterend met PORT" van 358.800 NOVEX-woningen, en 80.400 maal 34.100 is 2.742 miljoen, gelijk aan tabel 1.2 (2.743 miljoen). Bovengrens 274 is de hele restopgave per jaar. Sluitpost mix 1.600 min 1.000 min 99 = 501, band 250 tot 1.600, gemarkeerd als aanname en alleen geldig samen met envelop en locaties. Punt 14 in `inventaris.md` is uitgebreid (quotum is geen financieringsinstrument, sluitpost benoemd).
4. **`m-hef-capaciteit`: verwerkt.** Status `geschat`, ondergrens benoemd, overlap met `m-wet-regie` onderbouwd (VNG-toets 60 miljoen als mogelijk deel van het tekort) en afgetrokken.
5. **`m-pvdd-natuurinclusief`: verwerkt.** Band nu 7,5 tot 800 (daktuin 10.000 euro maal 80.000, RVO), midden 15 als licht pakket met `aanname: true`.
6. **`m-eisen-standaardiseren` en conflict met `m-cu-biobased`: verwerkt.** Midden verkleind naar -16 (2 procent van de woningen, 10.000 euro, `aanname: true`), band -80 tot -8; STOER-opmerking (35 procent komt nauwelijks voor) en het conflict met `m-cu-biobased` zijn vastgelegd; geen pakket bevat beide (`p-subsidie-cu` heeft alleen `m-cu-biobased`).
7. **Les 31, onbekend bij bekend volume: deels verwerkt.** Opnieuw gezocht met nieuwe bronnen WON-HEF-A06 tot -A09 en per maatregel een reden voor onbekend geschreven, ook in `inventaris.md` punt 14. De redenen zijn voor verkoop-een-op-een, verkoop-corporaties en recreatie-permanent verdedigbaar. Bij werkgever-huisvesting (3.409 eenheden in 2021 tot 2023) en onderwijs-huisvesting (21.500 tekort) bestaat wel een volume-orde; "onbekend" is daar nog niet streng aangetoond. Geen eigen instrument met materieel bedrag zichtbaar, de maatregelen blijven bevroren in huidig beleid (H11.46); dus herstelpunt, niet blokkerend.
8. **Stikstof: verwerkt.** Uitsluiting `m-hef-stikstof-1mol` en `m-fvd-regels` staat in beide toelichtingen en geen pakket bevat beide (gecontroleerd op `maatregelIds`). Advies Raad van State is toegevoegd met citaat; 2035 als aanname benoemd.
9. **`m-procedures-versnellen`: niet verwerkt.** De toelichting noemt de Raad van State als enige instantie maar boekt geen uitvoering bij Raad van State en rechtbanken en motiveert `budgettair` 0 niet (les 28). Herstelpunt, niet blokkerend: onder 10 miljoen per jaar naar redelijke schatting en de maatregel zit in meerdere pakketten met -200 als besparing.
10. **`m-grondbeleid-kabinet`, `m-inbrengwaarde`, `m-leegstandsheffing`: verwerkt.** `aanname: true` gezet, toelichting begint met "Aanname, geen bronwaarde".

## Controle van het herstel op nieuwe fouten (alleen gewijzigde velden)

- Bandregel (laag hoogstens helft, hoog minstens dubbel) gecontroleerd op alle 23 `geschat`-maatregelen: voldaan, behalve het ongewijzigde `m-cda-planbaten-besteding` (71,4; 0 tot 100), buiten de reikwijdte; noteer als verbeterpunt.
- Kostenstatus-telling in `inventaris.md` (62 maatregelen: 28 bron, 23 geschat, 11 onbekend) klopt met `inventaris.json`.
- Geen overdracht als kost geboekt; geen aanname als bronwaarde gepresenteerd in de gewijzigde velden.
- Geen bedrag in de gewijzigde velden wijkt meer dan 25 procent en 10 miljoen af van wat de geopende bron draagt.

## Verbeterpunten (niet blokkerend)

- `m-procedures-versnellen`: voeg uitvoeringskosten Raad van State en rechtbanken toe of motiveer `budgettair` 0 (les 28).
- Werkgever- en onderwijshuisvesting: overweeg `geschat` met ruime band op basis van 3.409 eenheden respectievelijk 21.500 woonruimten (les 31).
- `m-cda-planbaten-besteding`: hoog 100 is minder dan het dubbele van 71,4.
- Bron-ID WON-1005 komt in meer dan een bronnenbestand voor.

## Verslag aan de hoofdagent

Oordeel: goedgekeurd. Beide blokkerende punten uit toets-4 zijn verwerkt: `m-netcongestie` rekent nu met 950 euro per woning uit CE Delft tabel 20 (22,8 miljoen) en de fte-dubbeltelling is opgeheven zonder dubbel gebruik in pakketten. Niet of deels verwerkt (herstelpunten): `m-procedures-versnellen` (uitvoering, les 28) en les 31 bij werkgever- en onderwijshuisvesting. `status` in `inventaris.json` is niet gewijzigd.
