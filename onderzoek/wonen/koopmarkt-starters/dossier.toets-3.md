# Dossiertoets koopmarkt-starters, ronde 3 (hertoets, laatste toets)

Datum: 2026-11-02. Toetser: pc-toetser. Toetskader: methodiek v1.10 (4.3, 5.3, H7 stap 5, H11.47-53), pc-toetser Reikwijdte v1.7 (hertoets: alleen het blokkerende punt van ronde 2 en de wijzigingen daarvoor).

## Oordeel: **goedgekeurd**

Het enige blokkerende punt van ronde 2 (bewijslabel "gemiddeld" op afgeleide effecten met formule "0" zonder variabelen en zonder bron) is opgelost, en het herstel veroorzaakt geen nieuwe fout.

Getoetst: `lib/rekenmodel/subthema.ts` (`telAlsBewijs`), de test in `lib/rekenmodel/rekenmodel.test.ts`, `docs/methodiek.md` (4.3, 5.3), `dossier.json` (versie 2, ongewijzigd) en `resultaat.json`.

## Blokkerend punt uit ronde 2: opgelost

- **Regel klopt met 5.3 en 4.3.** `telAlsBewijs` telt een effect niet als bewijs bij `aanname` of soort `indicatief`, wel bij `direct-gemeten`, en bij `afgeleid` alleen als minstens een variabele een bron heeft. Dat is de tekst van 5.3 (v1.10): een afgeleid effect zonder variabele met bron, bijvoorbeeld formule "0", is een benoemde waarde en telt voor het label als indicatief. `berekenSubthema` gebruikt de functie op de plek van de oude test (`soort !== indicatief && !aanname`). De berekening van de effecten zelf blijft ongewijzigd (alleen de teller van het label).
- **Zelf nagerekend.** `berekenSubthema` met seed 20261030 en 1.000 trekkingen reproduceert `voorstel`, `beleidsscore` (67,3), `aiVoorstel`, `huidigBeleid`, `verschil`, `robuust` (false), `breedte` en `bewijs` exact uit `resultaat.json`. In het git-verschil van de herberekening veranderen alleen `aandeelGekwantificeerd` (0,3367 naar 0), `label` (gemiddeld naar zwak) en het tijdstip. Er verandert dus geen score.
- **Handtelling bewijs.** Bij de negen geschrapte maatregelen (`bekeken` = wat het voorstel verandert) staan in de vier runs 396 effecten. Onder de oude regel telden er 100 als gekwantificeerd; onder `telAlsBewijs` 0. De 100 zijn 91 afgeleide effecten met formule "0", geen variabelen en geen bron, en 9 kostenrijen met variabelen zonder bron. Geen van de 100 is bronafgeleid. Aandeel 0%, label "zwak": klopt.
- **Geen bronafgeleid effect valt ten onrechte weg.** Over het hele dossier (alle runs, alle maatregelen) heeft geen enkel effect een variabele met bron en `aanname: false`. De 147 effecten met een bronvariabele hebben allemaal `aanname: true` en telden onder de oude regel ook al niet. Er is geen `direct-gemeten` effect dat nu wegvalt. Het herstel verandert dus voor echte bronafgeleide effecten niets.
- **Randgevallen in de code.** Een lege `bron` (leeg object of lege array), `null` of een ontbrekend veld telt niet; een bron als tekst of als object met inhoud telt wel. De test dekt nul-formule (false), formule met bron (true) en formule met bron plus `aanname` (false). `npm test`: 28 van 28 geslaagd.

## Nieuwe fout door het herstel?

Geen. Geen integriteitsfout gevonden in de wijzigingen (H11.47a), geen scoreverschil, geen effect dat ten onrechte wegvalt.

## Herstelpunten voor de publicatie (H11.48, uit ronde 2, geen nieuwe toetsronde)

1. **`m-ovb-af-ja21` kan maar een huidige maatregel vervangen.** `inventaris.json` zegt dat deze variant ook `m-startersvrijstelling`, `m-ovb-naar-7` en `m-ovb-terugkoop` laat vervallen, maar `vervangt` noemt alleen `m-ovb-2`. Leg het vast als conflict met de drie andere OVB-posten. Dit verandert het voorstel nu niet (verwachte verbetering 19,3 tegenover 32,7). Hetzelfde geldt voor `m-ovb-vrijstelling-weg-volt` en `m-startersvrijstelling`.
2. **Niet robuust (`robuust: false`).** De variant zonder `prijs-inkomen` heeft overlap 0,31 met het voorstel. De site moet zeggen dat alleen de richting (schrappen van HRA-gerelateerde posten) gedeeld is en de samenstelling niet.
3. **Label en aannames zichtbaar maken.** Het label is nu "zwak" en de score heet voorlopig: toon dat op de site, met de vermelding dat alle prijseffecten aannames zijn (CPB K3, PBL 2016). Toon naast de beleidsscore de indexwaarden van prijs-inkomen (basislijn boven P90).
4. **Overige herstelpunten uit ronde 1 en 2** (neveneffecten die een groot deel dragen, standaarddekking van huidige posten, twaalf maatregelen met onbekende kosten, ruis van kleine posten als `m-ovb-terugkoop` en `m-restschuld-renteaftrek`) zijn in deze hertoets niet opnieuw beoordeeld en blijven staan voor de publicatie.

## Zelf gecontroleerde claims

| # | Claim | Resultaat |
|---|---|---|
| 1 | `telAlsBewijs` tegen 5.3 en 4.3 (v1.10) | Klopt |
| 2 | Reproductie van `resultaat.json` met seed en iteraties | Exact gelijk, inclusief bewijs 0 en label zwak |
| 3 | Verschil `resultaat.json` voor en na herstel (git) | Alleen bewijs, label, tijdstip |
| 4 | Effecten bij geschrapte maatregelen: oud 100, nieuw 0 | Bevestigd; alle 100 zijn nul-formule of kostenrij zonder bron |
| 5 | Dossierbreed: effect met bronvariabele en `aanname: false` | Geen; er valt niets ten onrechte weg |
| 6 | `npm test` | 28 van 28 geslaagd |

## Verslag aan de hoofdagent

Goedgekeurd. Het blokkerende punt (label op nullen zonder bron) is opgelost: `telAlsBewijs` volgt 5.3 en 4.3, het label is "zwak" (0%), de scores zijn ongewijzigd (voorstel gelijk, beleidsscore 67) en er valt geen bronafgeleid effect ten onrechte weg. Herstelpunten voor de publicatie: `m-ovb-af-ja21` conflict met drie regelingen, niet robuust (alleen de richting is gedeeld), label zwak en aannames tonen.
