# Publiekstoets AOW en ouderen

Datum: 2026-11-27

## Oordeel: afgekeurd

## Blokkerende punten

1. **Bestand:** `onderzoek/bestaanszekerheid/aow-ouderen/publiek.json`  
   **Veld:** `kosten[1]`  
   De zin “Alleen het afschaffen van de heffingskorting, later laten ingaan van de AOW, vereenvoudigen van leefvormen en het afschaffen van de overlijdensuitkering hebben een eigen dekking als besparing” laat het schrappen van de RVU-vrijstelling weg. In `inventaris.json` heeft `m-rvu-drempel` `dekking.eigen: true`; de raming van het wegvallen van de belastingderving is 310 miljoen euro per jaar. De exclusieve bewering geeft dus een onjuist beeld van de eigen dekking van het voorstel en raakt de integriteit (methodiek H11.47a). **Route: redactie.**  
   **Voorstel:** “Eigen dekking komt uit het afschaffen van de heffingskorting, later laten ingaan van de AOW, vereenvoudigen van leefvormen, afschaffen van de overlijdensuitkering en schrappen van de RVU-vrijstelling. De twee AIO-toevoegingen hebben geen eigen dekking.”

## Herstelpunten

Geen.

## Verbeterpunten

- `kosten[1]`: “eigen dekking” is jargon. Overweeg: “Deze maatregelen betalen zichzelf met een eigen opbrengst of besparing.” Licht waar nodig toe dat de AIO-toevoegingen geen eigen opbrengst of besparing hebben.

## Gecontroleerde claims

- Vraag, actuele situatie, meetwaarden en meetjaren: komen overeen met `kader.json`, `resultaat.json` en de publicatiedata.
- Toegevoegde en geschrapte maatregelen, waaronder de vervanging van de huidige AIO door de hogere AIO, en de afbouw van de partnertoeslag: komen overeen met `resultaat.json` en `inventaris.json`.
- Groepseffecten, kosten per huishouden en begrotingsbedragen: komen overeen met `resultaat.json` en de publicatiedata. De fout over RVU-dekking staat hierboven.
- Duiding “duidelijk”, aantoonbaar verschil, niet-robuuste uitkomst, begrensde variant en gevoeligheidsvariant zonder niet-gebruik-AIO: komen overeen met `resultaat.json` en de publicatiedata. De begrensde variant heeft dezelfde duiding, zoals H11.63 vraagt.
- De genoemde keuzes “dicht bij omslaan” komen overeen met de `randje`-velden en marges; de vervanging van de huidige AIO heeft geen vrije marge.
- Geen partijnamen aangetroffen. Getallencheck: 0 getallen buiten de data.
