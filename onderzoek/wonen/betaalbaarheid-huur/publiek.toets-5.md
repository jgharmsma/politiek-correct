# Toets publiekstekst betaalbaarheid huur, ronde 5 (hertoets)

Deze toets is gedaan door Claude Sonnet (onafhankelijke pc-toetser, controle 9, hertoets volgens H11.48).

Datum: 2026-11-03. Getoetst: `publiek.json` na de commits cb2fc02 en d6abd3d, tegen `resultaat.json` (ook `uitsplitsing`), `dossier.json`, `inventaris.json`, `ijkpunt.json`, `kader.json` en `signalering.json`, plus de vaste zinnen en de uitsplitsing op `app/thema/wonen/[subthema]/page.tsx`. Het veld `publiek` in `lib/data/publicatie` is genegeerd. Er is geen berekening gedraaid en geen externe bron geopend.

## Oordeel: **goedgekeurd**

Beide blokkerende punten van ronde 4 zijn opgelost en er is geen nieuwe blokkerende bevinding.

## Vorige blokkerende punten

1. **Uitleg bij `m-ovb-investeerders-7` en `m-woz-cap-loslaten`: opgelost.**
   - `m-ovb-investeerders-7`: de tekst noemt nu 140 miljoen euro per jaar als afgeleide schatting, zegt dat belasting geen kostenpost voor de samenleving is, en geeft de echte oorzaak: overheidsfinanciën wegen als controlepunt even zwaar en minder belasting zonder dekking telt negatief. Dat klopt met `dossier.json`: `checks.houdbaarheid` is -1 in alle vier de runs, en `budgettair` is 140 (120 tot 190), `dekking.eigen` is false. De tegenstrijdigheid met de kosten-alinea is weg. "Weegt dat punt anders, dan kan de uitkomst anders zijn" is eerlijk.
   - `m-woz-cap-loslaten`: de tekst noemt nu "minder regels weegt even zwaar als de andere controlepunten, en zwaarder dan het nadeel". Dat klopt: `checks.vrijheidRegeldruk` is +1 in alle vier de runs, tegenover groepseffect `-` voor huurders zonder toeslag in alle runs. "Centraal Planbureau" vervangt "de beoordelaars" voor de bron.
2. **`zekerheid[1]`, vergelijking met planbureaus: opgelost.** De tekst noemt nu beide maatregelen als "gemengd", wat klopt met `ijkpunt.json` (`m-wbh-afschaffen` en `m-sociale-huur-inflatievolgend`, beide `gemengd`). De afruil (meer aanbod, slechtere betaalbaarheid voor een deel), "vrijgeven is niet apart doorgerekend", "het voorstel volgt het aanbod" en "sociale huur: minder inkomsten en minder bouw, het voorstel volgt de huurder" staan in de toelichting van het ijkpunt. Isolatie en vermogenstoets: "gezocht, zonder conclusie" klopt.

## Gewijzigde zinnen: gecontroleerd

- Groepsoorzaken in `wieMerktIets` kloppen met de groepsscores in de runs: huurders gaan vooruit door lagere huurstijging (`m-huurverhoging-loon-inflatie`, `+` in alle runs), isolatie (`m-huurverlaging-slecht-label`, `+`), kamers (`m-huurtoeslag-onzelfstandig`) en het schrappen van de puntenaanpassing en van de extra huurverhoging en vermogenstoets (groepsscore `-` bij bestaan, dus plus bij schrappen); zij leveren in bij de hogere huurgrens en de volledige woningwaarde. Eigenaar-bewoners op nul: `-` bij kamers in alle runs, `-` bij de lagere aankoopbelasting (dus plus bij schrappen). Aanname is als aanname benoemd.
- Kosten: 120 (40 tot 300), 5, 12 en 2 miljoen met hun banden, 1,3 miljard kamers, min 140 (afgeleid), en de bovengrenzen 100 en 20 miljoen kloppen met `dossier.json`.
- `uitsplitsing`: totaal 21,75, meetcijfers 4,43, kosten -0,68, bijeffecten 18,0. "Voorsprong grotendeels uit bijeffecten" klopt. Saldo regeldruk is +7 (mediaan van runs 1 tot 3 over de 13 toegevoegde en 4 geschrapte maatregelen), klimaat +1.
- Marktprijs: `aiVoorstel.p50` is 0 en `nu` is 0: "blijft buiten de Europese schaal: mee bij de pakketkeuze, niet in de begrensde score" is juist (H11.15).
- Geen em dash, geen partijnaam.

## Herstelpunten (zonder nieuwe ronde, H11.48)

1. `kosten[0]` en `zekerheid[0]`: "min 100 miljoen" en "min 20 miljoen" zeggen niet wat ze zijn (de beperkte huurstijging door loon en inflatie, en de sociale huur op inflatie). Daardoor leest "los van de geschatte besparing van ongeveer 100 en 20 miljoen" als een besparing van de bovengrenzen bij starthuur en woningwaarde. Benoem de twee maatregelen.
2. `zekerheid[2]`: "Overheidsfinanciën vallen ongeveer weg" klopt niet met mijn herberekening: het saldo van de mediaanscores is -2, niet 0 (`publiek.herkomst.md` telt 0). Schrijf "wegen mee als klein nadeel" of leg de telling vast.
3. `m-wbh-optimalisatie` in `afwijking`: "uit extra regels" geldt voor run 1 en 3 en S (`vrijheidRegeldruk` -1), niet voor run 2 (0). Voeg "in de meeste beoordelingen" toe.
4. `wieMerktIets[0]`: "geen verhoging tot isolatie" is moeilijk leesbaar; schrijf "geen huurverhoging zolang de woning niet geïsoleerd is".
5. De tekst is op sommige plaatsen telegramstijl met losse zinnen (bijvoorbeeld `kosten[0]`); een lezer kan de optelling van 1 miljard niet zonder herkomstbestand volgen. Splits in meer zinnen of een korte opsomming.
6. `lib/data/publicatie/wonen-betaalbaarheid-huur.json` heeft `uitsplitsing` nu wel gevuld; het veld `publiek` daarin is verouderd en niet getoetst. Draai `scripts/publicatie.py` opnieuw voor publicatie.
