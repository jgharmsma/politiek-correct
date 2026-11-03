# Toets publiekstekst verduurzaming woningvoorraad, ronde 2 (hertoets)

Deze toets is gedaan door Claude Sonnet (onafhankelijke pc-toetser, controle 9, hertoets volgens H11.48).

Datum: 2026-11-03. Getoetst: `publiek.json` na commit b126cfe, tegen `resultaat.json` (ook `uitsplitsing`), `dossier.json`, `inventaris.json`, `ijkpunt.json`, `kader.json` en `signalering.json`, plus de vaste zinnen en de uitsplitsing op `app/thema/wonen/[subthema]/page.tsx`. Het veld `publiek` in `lib/data/publicatie` is genegeerd. Er is geen berekening gedraaid en geen externe bron geopend.

## Oordeel: **goedgekeurd**

Alle drie de blokkerende punten van de vorige ronde zijn opgelost. Er is geen nieuwe blokkerende bevinding.

## Vorige blokkerende punten

1. **"Huursubsidie" en wie inlevert: opgelost.** `wieMerktIets[0]` zegt nu dat huurders met toeslag achteruit gaan "doordat subsidies voor gasvrije huurwoningen niet worden uitbetaald. Die gaan naar verhuurders, niet naar huurders, dus minder verbetering aan de woning." Dat klopt met `dossier.json` (`m-sah`: doelgroep verhuurders, alleen de vaststelling van toegekende subsidies; groepsscore `+` voor huurders bij bestaan, dus min bij schrappen). `kosten[0]` noemt de huursubsidie niet meer. `m-sah.tekst` zegt "de vaststelling" en noemt dat de evaluatie aanraadt wel vast te stellen (klopt met het ijkpunt).
2. **`afwijking["m-isde"]`: opgelost.** De tekst noemt nu dat het voorstel toch schrapt, dat het effect geschat is op ongeveer 0,33 megaton hoger (runs: 0,33, 0,33, 0,34 tot 0,43 in 2030 en 2035, een eigen schatting dicht bij de 334 duizend ton van de evaluatie) en dat 177 miljoen euro per jaar lagere kosten meetelt. De schaaluitleg staat in `watWeMeten[1]`: 11,8 megaton ligt onder 12,6 (P10 van 25 jaar), de getoonde score stopt op 100 (`resultaat.json`: 100 in alle drie), en bij de pakketkeuze tellen effecten buiten de schaal wel mee. Dat is juist volgens H11.15.
3. **`afwijking["m-d66-batterijen"]`: opgelost.** De tekst noemt nu wat de berekening wel en niet telt: uitstoot van huishoudens nul (alle runs 0), geen megaton voor het stroomnet, het meetellende voordeel voor eigenaar-bewoners met zonnepanelen (groepsscore `+` in alle runs, koopkracht +1 in drie van de vier), en dat de kosten ook meetellen.

## Gewijzigde zinnen: gecontroleerd

- Hybride warmtepomp: 244 miljoen (5 tot 1.225), netto na gasbesparing, 5 miljoen overheidsuitgave, en "het grootste uitstoteffect" volgen het ijkpunt. De oude zin dat eigenaar-bewoners en verhuurders erop vooruitgaan is vervallen; de groepsscores (`-` bij bestaan) en de groepsparagraaf kloppen.
- Leningen 96 miljoen in 2030, gemiddeld 48 miljoen overheidsuitgave en 24 miljoen kosten, salderen 819 (2026) tegenover 847 en 684 (2025), Groningen 143, wijken 135, 19 andere voorstellen met onbekende kosten (21 min 2 huidig beleid): kloppen met dossier en inventaris. 465 miljoen is 257 + 8 + 200.
- `uitsplitsing`: 13,06 totaal, meetcijfers 1,75, kosten 0,67 en bijeffecten 10,64. De pagina toont dit; de tekst hoeft het niet te noemen.
- Geen em dash, geen partijnaam in de tekst.

## Herstelpunten (zonder nieuwe ronde, H11.48)

1. `afwijking["m-isde"]` en `afwijking["m-d66-batterijen"]`: de uitsplitsing laat zien dat bijeffecten (10,6 van 13,1 punten) het pakket dragen en kosten maar 0,7. Zeg bij beide dat het voordeel vooral uit bijeffecten komt (bij ISDE onder meer houdbaarheid en regeldruk, bij de batterij klimaat en koopkracht) en niet alleen uit "lagere kosten", zodat de uitleg bij de beslissende reden past.
2. `afwijking["m-d66-batterijen"]`: "Twee beoordelingen tellen een productie-effect zonder getal" benoemt het klimaatcontrolepunt (+1 in run 1 en 3) onjuist als "productie-effect"; schrijf "Twee beoordelingen geven een klein klimaatvoordeel zonder getal".
3. `maatregelen["m-sah"].tekst`: "De toegezegde subsidie wordt niet uitbetaald" is een gevolgtrekking uit "vaststelling vervalt"; schrijf "de vaststelling vervalt, waardoor de uitbetaling vervalt" of laat het weg als het instrument dat niet bevestigt.
4. `situatie`: "hoogste 32,2" is P90, niet het hoogste land; schrijf "de hoogste tien procent 32,2".
5. De tekst is op veel plaatsen telegramstijl met losse zinnen; splits waar het de leesbaarheid helpt.
