# Toets publiekstekst woningbouw en aanbod, ronde 2 (hertoets)

Deze toets is gedaan door Claude Sonnet (onafhankelijke pc-toetser, controle 9, hertoets volgens H11.48).

Datum: 2026-11-03. Getoetst: `publiek.json` na commit d59ba5b, tegen `resultaat.json` (ook `uitsplitsing`), `dossier.json`, `inventaris.json`, `ijkpunt.json`, `kader.json` en `signalering.json`, plus de vaste zinnen en de uitsplitsing op `app/thema/wonen/[subthema]/page.tsx`. Het veld `publiek` in `lib/data/publicatie` is genegeerd. Er is geen berekening gedraaid en geen externe bron geopend.

## Oordeel: **goedgekeurd**

Beide blokkerende punten van de vorige ronde zijn opgelost. Er is geen nieuwe blokkerende bevinding.

## Vorige blokkerende punten

1. **Oorzaak groepseffecten en misleidende kosten-alinea: opgelost.** `wieMerktIets[0]` en `kosten[0]` zeggen nu dat het miljard als last telt via hogere belastingen of lagere uitgaven, ook al komt het uit een reserve, dat dit een keuze van de methode is en dat eigenaar-bewoners en verhuurders daar veel van dragen. Verhuurders verdienen aan schaarste en dakloze mensen leveren in omdat extra woningen eerst bij hen terechtkomen; "aannames, geen metingen" staat erbij. Dit klopt met de groepsscores van `m-envelop-7mld` in de runs: eigenaar-bewoners `0`, `--`, `-`; particuliere verhuurders `-` in alle drie; dakloze mensen `+`, `+`, `0`. De kernzin zegt nu "Valt de extra reeks weg, dan ...", en "Het geld gaat nergens anders heen" klopt met het dossier.
2. **Waarom schrappen terwijl het tekort hoog is (4.3): opgelost.** `kosten[1]` en `afwijking["m-envelop-7mld"]` leggen uit: effect op het tekort in 2035 0,024, 0,17 en 0,28 procentpunt (klopt met de drie normale runs), ongeveer 2.000 tot 23.000 woningen op 8,3 miljoen (voorraad 8.345 duizend uit `kader.json`), tegen 384.000 tekort; een aanname; Rekenkamer en CPB tegenover Keuzes in Kaart en het IBO (klopt met `ijkpunt.json`); 127 euro per huishouden per jaar (`kostenPerHuishouden` -126,7); meetcijfers vrijwel gelijk (`uitsplitsing.meetcijfers` is 0, kosten 3,2 en bijeffecten 3,9 van 7,1); het voordeel zit in kosten en bijeffecten; "buiten de schaal telt mee bij de keuze, de getoonde score stopt bij 0 en 100" is juist (H11.15). `m-envelop-7mld.tekst` zegt nu duidelijk "Tot en met 2029 lopen de bijdragen door, daarna stoppen ze". De bandbreedte "tot ongeveer 1,5 procentpunt" klopt met run 3 (-1,4953).

## Gewijzigde zinnen: gecontroleerd

- `situatie`: 3,6 procent in 2031 en 2 procent in de loop van 2039 komen uit `kader.json` (basislijn). Schaal 0 tot 4,9 en 12,6 en 8,6 (EU-P10) kloppen met de `schaal` in `kader.json`.
- `m-wet-regie`: "In twee van de drie beoordelingen is het effect op het aantal woningen niet in cijfers te vangen" klopt (alleen run 2 geeft een getal); `vrijheidRegeldruk` is -1 in alle runs, kosten 8,73 euro per huishouden. De uitleg is trouw aan het ijkpunt.
- 11,3 miljoen eigenaar-bewoners (11.341.200), 2,3 miljard en 650 miljoen, 5 miljoen in 2030 en daarna 380 miljoen per jaar, 60 beoordeelde maatregelen in run S: kloppen met de bestanden.
- Geen em dash, geen partijnaam.

## Herstelpunten (zonder nieuwe ronde, H11.48)

1. `zekerheid[1]`: "Een stijging boven 4,6 procent telt niet mee" is onduidelijk, omdat de schaal tot 4,9 loopt en de score tussen 4,6 en 4,9 wel zou bewegen. Bedoeld is dat het model geen hoger tekort dan de prognose doorrekent. Schrijf dat zo.
2. `maatregelen["m-envelop-7mld"].tekst`: "al is het kasritme (5 miljoen in 2030, daarna 380 miljoen per jaar) niet die 2,3 miljard" leest als een tegenspraak. 5 + 6 x 380 is ongeveer 2,3 miljard. Schrijf: "Verdeeld over de jaren: 5 miljoen in 2030, daarna 380 miljoen per jaar."
3. `kosten[1]`: "Het zwaarst: druk op latere begrotingen en koopkracht" noemt een volgorde die ik alleen kan bevestigen voor houdbaarheid (-1 in alle runs); koopkracht is in run 1 +1 en in de andere drie -1. Voeg "in de meeste beoordelingen" toe.
4. `kosten[1]` is lang en telegramachtig voor een lezer; splits in twee alinea's (waarom het effect klein is, en wat de keuze beslist).
5. `afwijking["m-envelop-7mld"]` wordt op de pagina alleen getoond als het ijkpunt `nee` is of `afwijking` een regel heeft; dat is nu het geval, maar controleer na `scripts/publicatie.py` of het blok verschijnt.
