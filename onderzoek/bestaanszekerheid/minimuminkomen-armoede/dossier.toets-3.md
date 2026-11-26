# Hertoets dossier minimuminkomen en armoede

Datum: 2026-11-26  
Getoetst: `dossier.json` versie 3, de gedeelde doelgroepoverlap en de wijzigingen na dossier.toets-2. Beperkte reikwijdte volgens H11.48.

## Oordeel

**Goedgekeurd.** Het eerdere blokkerende punt over de onvoldoende onderbouwde samenloop is voor deze herstelronde opgelost. De resterende onzekerheid door ontbrekende kruistabellen is expliciet als aanname met band vastgelegd en de uitkomst onder de oude en gedeelde overlap staat naast elkaar in `overlap-gevoeligheid.md`; volgens H11.47 blokkeert eerlijk benoemde onzekerheid niet.

## Blokkerende punten

Geen.

## Controle samenloop en doelgroepfactoren

`doelgroepoverlap.json` gebruikt de definitieve CBS-noemer voor 2024. De tabel onderscheidt bronwaarden en aannames, vermeldt ontbrekende kruistabellen en bevat voor de paren een factor met bereik. De vier scoringsruns verwijzen naar dezelfde gedeelde invoer. De uitkomstvergelijking laat zien dat de achterstand verandert van P10/P50/P90 4,1/13,0/29,7 naar 8,1/15,6/24,7 en de duiding van klein naar beperkt. De keuze is dus gevoelig voor de overlapinschatting, maar die gevoeligheid is zichtbaar gemaakt. Er is geen bron voor een exacte gezamenlijke verdeling van alle regelingen; die beperking is expliciet benoemd.

Steekproef van acht enkelvoudige paren. De vier runwaarden volgen de factor uit de tabel; verschillen zijn afronding op twee of drie decimalen.

| Paar uit de tabel | Tabel | Runs 1, 2, 3, spiegel |
|---|---:|---|
| Bijstand x kindgebonden budget | 0,250 | 0,250; 0,250; 0,250; 0,250 |
| Bijstand x huurtoeslag | 0,577 | 0,580; 0,577; 0,577; 0,580 |
| Bijstand x kinderbijslag | 0,337 | 0,340; 0,337; 0,337; 0,340 |
| Kindgebonden budget x huurtoeslag | 0,625 | 0,620; 0,625; 0,625; 0,630 |
| Kindgebonden budget x kinderbijslag | 1,000 | 1,000; 1,000; 1,000; 1,000 |
| Kindgebonden budget x kostendelers | 0,580 | 0,590; 0,580; 0,591; 0,580 |
| Werknemer rond minimumloon x huurtoeslag | 0,714 | 0,720; 0,714; 0,717; 0,710 |
| Bijstand x kostendelers | 1,000 | 1,000; 1,000; 1,000; 1,000 |

De `doelgroepen` bij de acht getoetste paren verwijzen naar de corresponderende regelingen in de tabel. De bronnencheck voor de tabel geeft 95 verwijzingen goed en geen citaat-, ID-, URL- of leesfouten.

## Uitkomst en waarschuwing

Vergelijking van de scoringsbestanden met versie 2 in commit `847578c`: bij alle vier runs veranderden per maatregel uitsluitend `doelgroepen` en `overlapMet` (45 maatregelen per run). Effecten en overige scoringsvelden bleven gelijk. De wijziging in `resultaat.json` volgt daarmee uit de gewijzigde overlapinvoer en de herberekening.

De codewijziging in `lib/rekenmodel/subthema.ts` verandert alleen de waarschuwing: een voorstel wordt vergeleken met het hoogste van 100 en de huidige score, met een marge van 10 punten. Voor de armoedekloof is de huidige score 106 en ligt de gemelde onbegrensde uitkomst rond 115 tot 116. Dat is hoogstens 10 punten boven de huidige stand en wijst op zichzelf niet op opgestapelde verbetering; de waarschuwing verdwijnt daarom terecht. De onderliggende samenloop is afzonderlijk met de doelgroepdata getoetst.

## Mechanische controle

- `npm run -s bronnencheck -- bestaanszekerheid onderzoek/bestaanszekerheid/minimuminkomen-armoede/doelgroepoverlap.json`: 95 verwijzingen, 95 ok, overige foutcategorieën 0.
- Acht paren gecontroleerd tegen de tabel en in alle vier scoringsruns.
- Oude en nieuwe runs vergeleken: alleen `doelgroepen` en `overlapMet` verschillen per maatregel.
- Wijziging van de waarschuwing vergeleken met de vorige rekenregel en de huidige score van de armoedekloof.

## Niet opnieuw gecontroleerd

Geen brede bron-, kosten- of dossiercontrole; die valt buiten de beperkte hertoets volgens H11.48.
