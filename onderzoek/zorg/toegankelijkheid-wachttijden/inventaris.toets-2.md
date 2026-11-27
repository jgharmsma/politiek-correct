# Hertoets inventaris: toegankelijkheid en wachttijden

Datum: 27 november 2026

## Reikwijdte

Beperkte hertoets volgens methodiek 5.1 tot en met 5.4 en H11.47-48. Gecontroleerd zijn alleen de twee blokkerende punten uit `inventaris.toets.md`, de toegevoegde maatregelen en de twee SPUK-herstelpunten. Nieuwe bevindingen buiten die scope zijn alleen blokkerend als ze de integriteit raken.

## Oordeel

**Goedgekeurd.** Beide blokkerende punten zijn opgelost. De SPUK-herstelpunten zijn verwerkt. De status in `inventaris.json` is `goedgekeurd`.

## Blokkerende punten

Geen.

## Controle van de eerdere blokkerende punten

1. **Aangekondigde ggz-maatregelen.** De vijf maatregelen voor groeps- en hybride behandeling, niet-gecontracteerde zorg, financiële prikkels voor ernstige problematiek, HIC/IHT en praktijktoetsen staan in `huidigBeleid.maatregelIds` en in het pakket `p-huidig-ggz-okt2026`. De preventielijn staat afzonderlijk als `m-ggz-voorkomen-samenleving` en is expliciet naar ggz/preventie verwezen en bevroren. De Rijksoverheid-aankondiging en de Toekomstbrief bevestigen deze instrumenten. De bron noemt de preventie-instrumenten apart van de inzet op toegang en capaciteit; de inventaris houdt dat onderscheid aan.

2. **WRR-rapport 104.** `m-wrr-burgerforum` en `m-wrr-begroting` zijn toegevoegd als eigen maatregelen. `m-wrr-prioritering` zegt nu expliciet dat het niet het hele WRR-voorstel is. `p-expert-wrr` bevat voor dit subthema de drie opgenomen instrumenten: prioritering (aanbeveling 6), burgerforum (aanbeveling 3) en begrotingssystematiek (aanbeveling 5). Het rapport onderbouwt het burgerforum als middel voor maatschappelijke legitimiteit en de begrotingsregel en prioritering als onderdelen van politieke sturing. De inventaris schrijft het rapport geen samenhang toe aan andere maatregelen.

## Nieuwe maatregelen en les 34

De toegevoegde maatregelen bevatten de velden voor instrument, herkomst, onderdeel huidig beleid, kwadrant, maatschappelijke kosten, budgettair effect, dekking en relaties (`vervangt`, `conflicteertMet`, `verplichtDoor`, `kostenAfhankelijkVan`). Kosten zijn als schattingen gemarkeerd waar de bronnen geen eurobedrag geven.

De boekingen volgen les 34: overdrachten en risicoverevening staan in `budgettair`; reële zorgproductie en uitvoering staan in `kosten`. Onder meer bij niet-gecontracteerde zorg is de verschuiving tussen aanbieders niet als maatschappelijke kosten geboekt; de uitvoeringslast staat daar wel. Bij de financiële prikkels is de verevening zelf buiten `kosten` gehouden en extra ggz-productie als reële kosten opgenomen. Voor de twee WRR-maatregelen staan uitvoering van het burgerforum en de begrotingsregel in beide relevante velden, terwijl het zorgvolume-effect alleen bij prioritering staat.

## SPUK-herstelpunten

1. De toelichting maakt de toerekening van de circa 347 miljoen euro voor sociale basis, sport, welzijn en lokale teams aan D5/D6 expliciet, naast de geschatte toegangsschijf van circa 200 miljoen euro. Ook is de grens voor maatschappelijke kosten toegelicht: alleen reële zorgproductie van dit subthema telt daarin mee; sociale-basisuitgaven buiten deze indicator niet. De begrotingsbron specificeert de verdeling naar toegang en welzijn niet, en de inventaris presenteert de 200 miljoen daarom als schatting.
2. De toelichting behandelt de bedragen 2027-2029 uit tabel 114 afzonderlijk van de horizon 2030/2035: lege kolommen geven zonder nieuw besluit geen voortzetting aan; de bovengrens toont de onzekerheid als de middelen wel doorlopen. De onzekerheid na de laatste genoemde jaren is daarmee expliciet verwerkt.

## Bronnen en mechanische controles

- De Rijksoverheid-aankondiging van 2 oktober 2026 is geopend. De passage over groeps- en hybride behandeling, niet-gecontracteerde zorg en financiële prikkels bevestigt de inventaris; de preventielijn staat in een eigen passage.
- De Toekomstbrief mentale gezondheid en ggz is rechtstreeks geopend. De passages over HIC/IHT, de hogekostencompensatie, niet-gecontracteerde zorg en de praktijktoetsen bevestigen de beschreven instrumenten.
- WRR-rapport 104 is geopend op de passages over het burgerforum (aanbeveling 3), begrotingssystematiek (aanbeveling 5) en prioritering (aanbeveling 6). Deze passages dragen de claims en de begrenzing van `p-expert-wrr`.
- Begroting VWS 2027, tabel 114, bevestigt de SPUK-bedragen 443, 547 en 532 miljoen euro voor 2027-2029 en de D5/D6-doelen.
- `python3 scripts/voorcheck.py onderzoek/zorg/toegankelijkheid-wachttijden`: 0 fouten, 0 signalen.
- `python3 scripts/injectie.py onderzoek/zorg/toegankelijkheid-wachttijden/inventaris.json`: 0 treffers.
- `npm run -s bronnencheck -- zorg onderzoek/zorg/toegankelijkheid-wachttijden/inventaris.json onderzoek/zorg/toegankelijkheid-wachttijden/bronnen-inventaris.json`: 178 verwijzingen gecontroleerd, 178 in orde.

## Beperking

Geen brede hercontrole van de inventaris en geen volledige toets van kosten en effecten voor alle maatregelen; dat valt buiten deze hertoets en de inventarisfase.
