# Publiekstoets verduurzaming-woningvoorraad, ronde 3

Datum: 2026-11-10. Toetser: pc-toetser. Getoetst: `publiek.json` en `publiek.herkomst.md` (herzien na de berekening van 10 november 2026, methodiek 1.14) tegen `resultaat.json`, `dossier.json` (drie normale runs), `ijkpunt.json`, `kader.json`, `lib/data/publicatie/wonen-verduurzaming-woningvoorraad.json`, `dossier.toets-5.md` en de paginacode `app/thema/wonen/[subthema]/page.tsx`.

## Oordeel: **goedgekeurd met herstelpunten**

Geen blokkerende punten. Alle getallen in kernzin, wieMerktIets, kosten en zekerheid zijn herleidbaar, op twee uitzonderingen na (herstelpunt 2 en 3), die onder de materialiteitsgrens blijven. De vier herstelpunten uit `dossier.toets-5.md` staan er, begrijpelijk en eerlijk, met de aanvullingen hieronder. Geen em dash gevonden (grep op U+2014: 0 in beide bestanden).

## Blokkerende punten

Geen.

## Herstelpunten (H11.48, zonder nieuwe toetsronde), grootste invloed eerst

1. **Oordeel in `maatregelen.m-hybride-norm.tekst` is niet uit een veld te halen en komt sturend over.**
   Zin: "Het effect is dus klein tegen de kosten en de bijeffecten."
   Data: effect 1 tot 3 punten (0,10 en 0,28 megaton x 10,5); kosten 267 miljoen is ongeveer 3 punten (dossier.toets-5: "ongeveer 3 punten"; 267 miljoen / 8,47 miljoen huishoudens = 31 euro, 100 euro is 10 punten); de drie bijeffecten zijn elk +1. Effect en kosten liggen dus in dezelfde orde, "klein tegen de kosten" is te sterk.
   Vervanging: "Het effect (1 tot 3 punten) en de kosten (ongeveer 3 punten) liggen dicht bij elkaar. De drie kleine bijeffecten maken dat het schrappen per saldo voordeel geeft."
   Voeg dezelfde afweging niet toe bij `m-label-efg`; daar staat al een feitelijke zin.

2. **Eigen optelling "ongeveer 205 miljoen" klopt niet met de data** (`kosten[0]`).
   Zin: "en dat van de overige geschrapte maatregelen samen nog ongeveer 205 miljoen."
   Som van `kosten.waarde` van de elf overige geschrapte maatregelen inclusief label -2: 208,5 - 2 = 206,5 (zonder label 208,5). Herkomst noemt 206, tekst 205. Vervanging: "ongeveer 207 miljoen" en pas de herkomstregel aan (206,5, niet 206). Zet erbij dat dit een optelling van losse schattingen is, niet het totaal van de pagina (die toont -16 euro per huishouden, ongeveer 136 miljoen), zodat een lezer 265 - 267 - 207 niet als totaal leest.

3. **Het verlies aan uitstoot door schrappen is onderschat gepresenteerd** (`zekerheid[1]`, titel "Uitstoot op 100").
   Zin: "Het schrappen van klimaatmaatregelen kost samen ongeveer 0,3 megaton in 2030 en 0,5 in 2035, circa 3 tot 5 punten." en "Alle bedragen zijn de som van losse schattingen, zonder rekening te houden met overlap."
   Controle mediaan van de drie normale runs: hybride 0,1019 / 0 / 0,116 (2030) en 0,28 / 0,2441 / 0,509 (2035); label 0,1957 / 0,1957 / 0,149; som per run 0,30 / 0,20 / 0,27 en 0,48 / 0,44 / 0,66; 0,3 en 0,5 kloppen. Maar elf andere geschrapte maatregelen staan op 0 omdat ze elk onder ongeveer 0,1 megaton blijven; samen kunnen ze er meer dan 0 uit maken. De som is dus een ondergrens. Het getal komt verder alleen uit een eigen optelling (niet in `resultaat.json`). "Alle bedragen" slaat ook op de 1,3 megaton van het isolatieprogramma, en dat is geen som.
   Vervanging: "Het schrappen van de hybride norm en de labelnorm kost samen ongeveer 0,3 megaton in 2030 en 0,5 in 2035, circa 3 tot 5 punten. Elf andere geschrapte maatregelen staan op nul omdat elk afzonderlijk onder 0,1 megaton blijft; samen kan dat iets meer zijn. Deze bedragen zijn losse schattingen die we eenvoudig hebben opgeteld, zonder overlap. Het isolatieprogramma levert in de beoordelingen ongeveer 1,3 megaton op, circa 14 punten, ook als aanname."

4. **Kosten van `m-label-efg`: tekst klopt met de data, maar is moeilijk te lezen en de pagina toont het tegenovergestelde ("Besparing door schrappen ... minder").**
   Data: `kosten.waarde` -2 (-36 tot 81,3) is de kost van de norm: de norm bespaart netto 2 miljoen. Schrappen kost dus ongeveer 2 miljoen meer. De pagina (`page.tsx` regel 74 en 77) toont bij `actie: schrappen` met waarde -2 de kop "Besparing door schrappen" en "ongeveer 2 miljoen euro per jaar minder": dat leest als een besparing van 2 miljoen, of als een kleinere besparing. Dat is strijdig met de tekst en onduidelijk. Dit is een paginafout (teken bij schrappen met negatieve kosten), geen tekstfout.
   Herstel pagina: bij `schrappen` en `kosten < 0` tonen "Extra kosten door schrappen: ongeveer 2 miljoen euro per jaar". Ook voor de tekst:
   Zin: "kosten van -2 miljoen euro per jaar (marge -36 tot 81)" en "Schrappen levert dus geen kostenvoordeel op."
   Vervanging: "De norm kost per saldo vrijwel niets: de gasbesparing maakt de investering ongeveer goed (ongeveer 2 miljoen euro per jaar besparing, in de marge van 36 miljoen besparing tot 81 miljoen kosten). Schrappen levert dus geen aantoonbaar kostenvoordeel op." (De marge loopt tot 81 miljoen kosten, dus "geen kostenvoordeel" zonder "aantoonbaar" is te stellig.)

5. **Particuliere verhuurders (-1) en laagste 20 procent (0) zijn eigen optellingen** (`wieMerktIets`). `resultaat.json` `breedte.perGroep` bevat alleen de eerste zes groepen; verhuurders en laagste inkomens komen uit een som van `wijzigingen[].groepen` en `laagsteInkomens` in de publicatiedata. De som per groep klopt (eigenaar 0, huur met toeslag +1, zonder toeslag 0, verhuurders -1, laagste 0), maar zet erbij dat dit een optelling van de uitkomst per maatregel is. Verduidelijk ook: "Huurders zonder huurtoeslag komen op 0" en "laagste 20 procent komt eveneens op 0" zonder dat staat dat winst en verlies elkaar opheffen. Vervanging: "Huurders zonder huurtoeslag (ongeveer 3,7 miljoen) komen ook op 0: ze winnen bij het isolatieprogramma en de huurkorting en verliezen bij de labelnorm en het geld voor wijken. Voor de laagste 20 procent (ongeveer 1,7 miljoen) heffen winst en verlies elkaar ook op."

6. **Studiecijfer isolatie mist de maat** (`m-sp-isolatie`). Zin: "ongeveer 15 procent van de eigenaren en particuliere huurders meer dan 1 procent achteruit." Bron (WON-IJK5-006): "meer dan 1% op achteruit" is het inkomen. Vervanging: "... ongeveer 15 procent van de eigenaren en particuliere huurders er meer dan 1 procent van hun inkomen op achteruitgaat."

7. **Het hoofdgetal op de pagina (31 punten) en de duiding in de tekst (24,9) worden niet verbonden** (`zekerheid[0]`). De pagina toont "ongeveer 31 punten" (`achterstand.p50` 31,4); de tekst noemt 24,9 zonder dat te zeggen. Zin: "De voorzichtige schatting van het verschil is 24,9 punten." Vervanging: "De pagina toont de middenschatting (ongeveer 31 punten). De duiding rekent met een voorzichtigere schatting van 24,9 punten. Bij 25 begint de duiding duidelijk, daaronder staat beperkt."
   Ook `kosten[1]`: "Een deel van de winst komt niet uit de meetcijfers maar uit bijeffecten ... ongeveer 38 procent van de punten". De 38 procent (12,0 van 31,4) is het aandeel in de ruimte voor beter beleid, niet in de winst van het voorstel. Vervanging: "Ongeveer 38 procent van de punten in de ruimte voor beter beleid komt niet uit de meetcijfers maar uit bijeffecten ..."

8. **Jargon en onbegrijpelijke verwijzingen voor een brede lezer** (8.6, laag 2):
   - `zekerheid[4]`: "(en het Energiehuis blijft niet staan)": Energiehuis wordt nergens uitgelegd. Vervanging: "(en de subsidie voor lokale energiehulp aan huishoudens met laag inkomen blijft niet staan)".
   - `zekerheid[3]`: "gevoeligheidsvarianten" en de eerste zin "Het schrappen hangt aan een paar cijfers" gevolgd door "in alle drie ... geschrapt" spreken elkaar op het oog tegen. Vervanging tweede zin: "In alle drie de herberekeningen met andere keuzes wordt de hybride norm en de labelnorm toch geschrapt, ook als uitstoot niet meetelt."
   - `wieMerktIets[0]`: "zonder de dekking" en "harde regel" in `wieMerktIets[1]`: leg uit of laat weg ("de regel dat geen kwetsbare groep sterk achteruit mag gaan").
   - `totstandkoming`: "Een omgekeerde vierde ronde telt niet mee" en "1.000 trekkingen": vervang door "Een vierde beoordeling met omgekeerde volgorde telt niet mee" en "1.000 keer opnieuw doorgerekend".
   - `kernzin`: "Het schrapt dertien andere maatregelen": "andere" verwijst nergens naar. Vervanging: "Het schrapt dertien maatregelen".
   - "tranche" (watHetKabinetDoet, maatregelen): vervang door "stap" of "fase".

## Herstelpunten dossiertoets 5: status

1. **100 als weergavegrens: goed.** `watWeMeten[2]` legt uit dat 11,8 onder de laagste tien procent ligt, dat 100 de grens van de weergave is, dat een megaton ongeveer 10,5 punten is (100 / (22,1 - 12,56) = 10,48), en noemt 115 (basislijn 11,1: (22,1 - 11,1) / 9,54 = 115,3) en 129 (`waarschuwingen`). Begrijpelijk. De 115 en 10,5 zijn afgeleid, niet uit `resultaat.json`, maar herkomst legt de formule vast.
2. **Verloren megaton per geschrapte klimaatmaatregel: goed op de getallen, zie herstelpunt 3 voor de eerlijkheid van de som.** Hybride 0,10 (2030) en 0,28 (2035), bandbreedte 0 tot 0,12 en 0,24 tot 0,51: klopt. Label 0,20 en 0,20, bandbreedte 0,15 tot 0,20: klopt. Isolatie 1,33, warm wonen 3,35 procentpunt (afgerond 3,4): klopt. NPLV warm wonen 2035 mediaan 0,489 (0,5): klopt. Elf maatregelen op 0 met uitleg: klopt (1 procent van de schaal is 0,0954).
3. **Duiding beperkt op de grens en zwak bewijs: goed.** 24,90 tegen grens 25, bewijs zwak, aandeel gekwantificeerd 0, 38 procent bijeffecten (0,383). Verduidelijking nodig, zie herstelpunt 7.
4. **EPBD vast door hoger recht: goed.** Duidelijk dat het voorstel de post niet kan schrappen, termijn 29 mei 2026, niet meegeteld als verschil.
5. **D5 hybride gevoeligheid (herstelpunt 4 uit de dossiertoets): goed.** Afwijking en `zekerheid[3]` noemen -1, -1 en -2 en dat schrappen dan meer oplevert. De mediaan van de drie normale runs is -1 (de vierde, omgekeerde run telt niet mee en wordt als zodanig genoemd).

## Gecontroleerd en in orde

- Kernzin: twee toegevoegd (m-sp-isolatie, m-gl-huurkorting), dertien geschrapt, Warmtefonds 10 jaar afbouw (`voorstel`); huur met toeslag +1 als enige winnaar, particuliere verhuurders -1; duiding en zwak bewijs. Geen partijnamen.
- Alle groepssommen herberekend uit `wijzigingen[].groepen` (teken omgekeerd bij schrappen): eigenaar 1+1-1-1 = 0, huur met toeslag 1+2-1-1 = +1, zonder toeslag 1+1-1-1 = 0, verhuurders -1-2+1+1 = -1, laagste inkomens 0. Aantallen: 11,34 miljoen, 2,44 miljoen, 3,72 miljoen, 375.890, 289.000, 33.000, 113.642 (afgerond 114 duizend), 20 procent van 8,47 miljoen huishoudens = 1,7 miljoen. Klopt.
- Kosten: 257 + 8 = 265; 267 (5 tot 1.225); isolatie 257 (40 tot 825) en overheid 412 (103 tot 1.650); huurkorting 8 (4 tot 16); label -2 (-36 tot 81,3); overige kosten per maatregel gelijk aan `kosten.waarde`.
- Gevoeligheid: drie varianten alle beter; isolatie in alle drie; hybride en label in alle drie geschrapt; zonder warm wonen valt de huurkorting af en komt `m-sp-huur-automatisch` erbij; 4 van 15 in de planbureauvergelijking (concept, 2 november).
- Neutraliteit: wie wint en wie inlevert staat even zichtbaar (verhuurders, eigenaren bij Warmtefonds, huurders bij label en wijkgeld). Geen oordeelwoorden behalve herstelpunt 1.
- Em dash: geen.

## Verbeterpunt (niet blokkerend)

- `watWeMeten[1]`: "De planbureaus schatten de kans dat dit lukt op ongeveer 25 procent" is de kans dat het basispad (bestaand beleid) het sectordoel haalt. Zeg dat: "dat het huidige beleid dit haalt".
