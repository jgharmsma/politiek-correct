# Toets publiekstekst dakloosheid en sociale huur, ronde 2

Deze toets is gedaan door Claude Sonnet (onafhankelijke pc-toetser, controle 9, hertoets volgens H11.48).

Datum: 2026-11-03. Norm: methodiek v1.11, met name 4.3, 6.4, 8.6, H10, H11.47-48 en H11.54-55.

Gelezen: `.claude/agents/pc-toetser.md` (reikwijdte hertoets), `docs/methodiek.md` (H11.47-48 en 4.3), het rapport van ronde 1 (`publiek.toets.md`), de wijziging in commit 6aa6eb3 (`git log -p --follow` op `publiek.json`), de hele huidige `publiek.json`, `publiek.herkomst.md`, en `app/thema/wonen/[subthema]/page.tsx`. Vergeleken met `lib/data/publicatie/wonen-dakloosheid-sociale-huur.json`, `dossier.json` (maatregelen en de drie normale scoringsruns), `inventaris.json`, `ijkpunt.json`, `resultaat.json`, `onderzoek/wonen/kader.json` en `signalering.json`. Er is geen berekening gedraaid en er zijn geen externe bronnen geopend; `resultaat.json` heeft het veld `uitsplitsing` nog niet.

## Oordeel: **goedgekeurd**

Beide blokkerende punten van ronde 1 zijn opgelost. De afwijking bij de verplichte voorrangsregeling zegt nu waarom het voorstel anders uitkomt (rekenkeuze, aanname, verdringing), en de openingszin legt geen oordeel meer in de mond van de bron. Alle gewijzigde zinnen kloppen met de bestanden. Er is geen nieuwe bevinding die de integriteit raakt of de lezer materieel misleidt. Een paar herstelpunten blijven staan, waarvan twee (verouderd publicatiebestand, vaste zin op de pagina over de herkomst van de voorsprong) vóór publicatie moeten worden nagelopen.

## Blokkerende punten

Geen.

Ronde 1, punt 1 (`afwijking["m-urgentie-wet"]`): **opgelost.** De tekst noemt nu de rekenkeuze (alleen de gezinnencategorie telt, `dossier.json` effecten `dakloze-mensen`: "Alleen gezinnen zonder vaste verblijfplaats komen er als categorie bij"; `inventaris.json`: de 6 miljoen is "alleen een aanname voor de extra toets van die gezinnencategorie"), het kleine effect (klasse klein, ouders wel en kinderen niet in de CBS-telling, aantal gezinnen onbekend), de aanname van 6 miljoen, de verdringing van andere zoekenden (groepseffect in alle drie de runs: huurtoeslag min, dakloze mensen plus; bij schrappen omgekeerd) en de bron die de andere kant op wijst (IBO, "flinke inperking in de beleidsvrijheid van gemeenten", `ijkpunt.json` WON-IJK4-006, in de tekst als "zonder voorstel om te schrappen"). `maatregelen["m-urgentie-wet"].tekst` zegt nu dat alleen de gezinnencategorie telt en dat de kosten van de wet bij woningbouw staan (`inventaris.json`: `m-wet-regie` in woningbouw-aanbod). De pagina toont de afwijking via de regel `ijkpunt = nee` (resultaat: 1 punt).

Ronde 1, punt 2 (`situatie`): **opgelost.** "Volgens de bron gaat het slecht" is weg. De nieuwe zin geeft 33 duizend (begin 2024, 18 tot 65 jaar), de 26,6 duizend in 2022 en het kabinetsdoel nul, allemaal zonder kwalificatie. Zie verbeterpunt 1 voor een nuance bij "nul".

## Herstelpunten

Verwerkt de maker zonder nieuwe toetsronde (H11.48), geordend naar invloed.

1. **`lib/data/publicatie/wonen-dakloosheid-sociale-huur.json` is verouderd.** Het veld `publiek` verschilt van `publiek.json` in alle elf gewijzigde velden (vraag, situatie, kernzin, watWeMeten, watHetKabinetDoet, maatregelen, afwijking, wieMerktIets, kosten, zekerheid, totstandkoming). De pagina leest dat bestand, dus zolang `scripts/publicatie.py` niet is gedraaid toont de site nog de afgekeurde tekst, inclusief "Volgens de bron gaat het slecht". Dat hoort bij de lopende herberekening, maar het mag niet gepubliceerd worden zonder die stap, en de hertoets geldt voor `publiek.json`, niet voor wat nu in het publicatiebestand staat.
2. **Vaste zin op de pagina over de herkomst van de voorsprong.** Bij `verschilAantoonbaar` onwaar en `controle.voorzichtig > 0` toont de pagina: "De voorsprong van het voorstel komt vooral uit lagere kosten of uit bijeffecten, zoals minder regels." Voor dit subthema zijn de kosten hoger, niet lager: `kostenPerHuishouden.p50` is +6,8 euro (marge 5,4 tot 8,7), en de pagina zegt zelf "meer dan het huidige beleid". Of de voorsprong uit bijeffecten komt, volgt pas uit het veld `uitsplitsing`, dat nog ontbreekt (verschil p50 0,1, p10 min 0,9, p90 1,5 in `resultaat.json`). Laat de zin afhangen van de uitsplitsing (kosten of bijeffecten positief en meetcijfers niet) en toets ze opnieuw als de herberekening er is. Niet blokkerend, omdat de zin een "of" is en het verschil juist als onzeker wordt gepresenteerd; wel een uitspraak over de oorzaak zonder dat de data die nu onderbouwt.
3. **`ijkpunt.json` voor `m-bw-integratie` is niet bijgewerkt (ronde 1, herstelpunt 7).** Het bestand zegt nog `inVoorstel` "geschrapt" en `overeenstemming` "nee", terwijl `resultaat.json` de maatregel als "stand vast op huidig beleid" houdt (`voorstel.geschrapt` bevat alleen `m-urgentie-wet`) en de publicatie haar onder `buitenBeoordeling` zet. De toelichting beschrijft ook "het voorstel schrapt de integratie-uitkering". De pagina toont dit niet (de maatregel staat niet in `wijzigingen`), dus de lezer merkt het niet, maar het bronbestand spreekt de publicatie tegen. De herkomst erkent dat dit open staat; de maker van `ijkpunt.json` past het aan.
4. **`wieMerktIets[0]`: de reden bij bewoners van instellingen steunt op één run.** "gaan vooruit, want de opvang is dan geen verblijf meer" komt uit run 1 ("De opvangplaats verdwijnt als institutioneel verblijf"); run 2 vindt geen effect en run 3 zegt dat de tijdelijke voorziening bewoners verliest aan zelfstandige huur. Het netto 1 is een mediaan over de runs. Het is bovendien een indeling (wie niet meer in de opvang woont, hoort niet meer bij de groep) en geen verbetering voor de bewoner zelf. Schrijf: "Bewoners van instellingen (ongeveer 290 duizend, ook opvang en detentie) gaan volgens de berekening vooruit, vooral omdat een deel van de opvang een gewone huurwoning wordt." Of laat de reden weg.
5. **`wieMerktIets[0]` is telegrafisch voor een lezer zonder kennis.** "Huurders met huurtoeslag ... ook: alleen wie dreigt te worden uitgezet ... en door minder verdringing" is geen volledige zin. Voorstel: "Huurders met huurtoeslag (ongeveer 2,4 miljoen) gaan ook vooruit: het verbod helpt alleen wie dreigt te worden uitgezet (ongeveer 1300 bij corporaties in 2024), en het schrappen van de voorrang verdringt hen minder."
6. **`publiek.herkomst.md` bijwerken zodra `ijkpunt.json` is aangepast (herstelpunt 3).** De herkomst zegt nu terecht dat dat bestand niet is gewijzigd.

## Verbeterpunten, niet blokkerend

1. **"Het kabinet wil dat aantal terugbrengen tot nul" (`situatie`) is sterker dan `watWeMeten[0]`.** De Kamerbrief vertaalt het doel als nul, maar het actieplan spreekt van "fors en structureel terugdringen" en koppelt dat aan beëindigen in 2030 (`KL-WON-1301`, "kabinetsmarkering, geen anker op zich"). `watWeMeten[0]` zegt dat zorgvuldig. Overweeg in `situatie`: "Het kabinet wil dakloosheid in 2030 beëindigen."
2. **Gemengde uitkomsten krijgen geen uitleg.** De pagina zegt "op N punten komen we geheel of deels anders uit" maar toont alleen `ijkpunt = nee` of waar `afwijking` een sleutel heeft. Het uitzettingsverbod en de terugkeersteun staan op "gemengd" (kaartlabel op de pagina), zonder tekst. Bij het verbod is dat relevant: Trimbos wil herhuisvesting bij een uitzetting, geen verbod (`ijkpunt.json`). Overweeg een korte `afwijking` voor beide, of laat de pagina de formulering aanpassen.
3. **Pagina, uit ronde 1: de tekst "niet met voldoende zekerheid aan te tonen" naast "Geen toevalstreffer" en "Robuust" blijft staan.** De pagina legt nu uit dat de voorsprong uit kosten of bijeffecten komt (zie herstelpunt 2), wat de spanning deels wegneemt, maar de combinatie met "het huidige beleid zit ongeveer 10 punten onder het beste pakket" naast een verschil van 0,1 vraagt nog steeds om een zin die de twee naast elkaar zet.
4. **`dossier.json`: `m-urgentie-wet.instrument` beschrijft de hele verplichting, terwijl de effecten alleen de gezinnencategorie dekken (ronde 1, verbeterpunt 3).** De publiekstekst vangt dit nu af met een expliciete zin; maak instrument en omvang in het dossier gelijk.
5. **Eén vraag op de pagina:** "Op 1 punt komen we geheel of deels anders uit" gebruikt het woord "punt"; "punt" is hier de maatregel. Eventueel: "bij 1 maatregel".

## Herstelpunten en verbeterpunten uit ronde 1: verwerkt of niet

| Ronde 1 | Verwerkt? |
|---|---|
| Blokkerend 1, afwijking urgentie | Ja (zie boven). |
| Blokkerend 2, "slecht" | Ja. |
| Herstelpunt 1, wie wint en waarom | Ja. `kernzin` noemt dakloze gezinnen met kinderen die hun voorrang verliezen; `wieMerktIets` geeft per groep de reden en zegt dat het verbod alleen wie dreigt te worden uitgezet helpt. Rest: zie herstelpunt 4 en 5. |
| Herstelpunt 2, kosten zijn aannames | Ja. `kosten` en `zekerheid[2]` zeggen "geschat, geen bronbedrag" en "De AI nam ... aan"; band uitgelegd als "ruimte tussen laag en hoog"; reden bij briefadres genoemd; beschermd wonen "telt niet mee want het valt buiten de beoordeling". |
| Herstelpunt 3, particuliere verhuurders | Ja. Verlies uitgelegd (rechter, vordering) en "De percentages hierboven tellen hen niet mee". |
| Herstelpunt 4, wat meetelt | Ja. `watWeMeten[2]` noemt wat wel en niet meetelt, en dat vertrek het aantal kan laten dalen en een briefadres het kan laten stijgen. |
| Herstelpunt 5, onduidelijke zinnen | Ja. Doel nul/2030 herschreven, "geen bad of douche en geen toilet in de woning", de kwintielzin vereenvoudigd. |
| Herstelpunt 6, kabinetsalinea | Ja. Einde voorrang statushouders volgens coalitieakkoord, 13 miljoen EU-burgers, tien woonzorgregio's, 55 miljoen naar gemeenten, 396 miljoen uitgelegd als aanname (12.105 maal 33.400 min 8 = 396, klopt), één woord "statushouders" met uitleg. |
| Herstelpunt 7, beschermd wonen | Gedeeltelijk. De dode `afwijking` is weg en de maatregeltekst beschrijft nu wat de bijdrage doet. `ijkpunt.json` niet aangepast (nu herstelpunt 3). |
| Herstelpunt 8, jargon | Ja. Briefadres en loketten uitgelegd, "overige inwoners" is "mensen zonder waargenomen inkomen", "ook opvang en detentie". |
| Herstelpunt 9, `m-fi-huurcontract` | Ja. De uitvoerder is de doelgroep ("het raakt ...") en het ontbreken van een herkomst van woningen staat erbij. |
| Herstelpunt 10, herkomst | Ja, behalve `ijkpunt.json` zelf. |
| Verbeterpunt 1, tegenstrijdige zinnen pagina | Deels (pagina legt uit waar de voorsprong vandaan komt), zie herstelpunt 2 en verbeterpunt 3. |
| Verbeterpunt 2, `watMensenErvaren` en P-21 | Niet verwerkt; de herkomst legt de keuze van vijf uit. Blijft verbeterpunt. |
| Verbeterpunt 3, dossier-instrument | Niet verwerkt (nu verbeterpunt 4). |
| Verbeterpunt 4, `vraag` | Ja. Noemt nu wachten op een sociale huurwoning en vraagt neutraal "Wat verandert er ...". |
| Verbeterpunt 5, `zekerheid[1]` | Ja ("komen uit Nederlandse projecten en zeggen niets over het hele land"). |

## Gecontroleerde claims

| Claim | Resultaat |
|---|---|
| 33 duizend dakloze mensen 18 tot 65 jaar begin 2024; 26,6 duizend in 2022; 30,6 duizend in 2023 | **Juist** (`kader.json` `dakloze-mensen`, WON-1301/1302/1303; groep `dak-en-thuisloos` 33000). |
| Kabinetsdoel: terugbrengen tot nul; fors en structureel, beëindigen in 2030, kamerbrief noemt nul | **Juist** (`KL-WON-1301`). "Tot nul" in `situatie` is sterker (verbeterpunt 1). |
| Ernstig ontoereikend wonen: 5,4 en 2,2 procent (2023), beide tellen mee | **Juist** (`zware-woondeprivatie-laag` en `-kinderen`); "geen bad of douche en geen toilet in de woning" volgt de indicatorzin. |
| Vertrek kan het aantal laten dalen, briefadres het laten stijgen | **Juist** (`dossier.json` effecten `m-terugkeer-cda` en `m-briefadres-volt` op `dakloze-mensen`). |
| 385 miljoen opvang, 55 miljoen naar gemeenten, 13 miljoen EU-burgers 2026 t/m 2028, tien regio's | **Juist** (`m-dumo-opvang`, `m-nad-55` doelgroep "Gemeenten", `m-eu-opvang-13`, `m-wlz-pilots`). |
| Taakstelling blijft; 396 miljoen lagere kosten (12.105 maal 33.400 min 8) als aanname; 186 tot 804 | **Juist** (`m-taakstelling.kosten` -396, laag -804, hoog -186; `inventaris.json` toelichting: 404,3 min 8). "Aanname" correct. |
| Voorrangsregeling vanaf 1 januari 2028, ook dakloze gezinnen; voorstel schrapt | **Juist** (`resultaat.json` `voorstel.geschrapt`). |
| Voorrang statushouders tot er een alternatief is, daarna wettelijk niet meer mogelijk, kosten onbekend, regel blijft | **Juist** (`m-voorrang-tot-flex`, `kostenStatus` onbekend, waarschuwing in `resultaat.json`). |
| 20 miljoen vroegsignalering; geen verbod op alle uitzettingen als huidig beleid | **Juist** (`m-vroegsignalering`; `inventaris.json` `huidigBeleid`). |
| Maatregelbedragen 30 (15-60), 8 (4-16), 10 (5-20), 8 (4-16), 6 (3-12) | **Juist** (`dossier.json` `kosten`, alle `geschat`). |
| `m-fi-huurcontract`: raakt dakloze mensen in opvang, gemeenten en begeleiders; geen herkomst van woningen; 3000 appartementen | **Juist** (instrument, doelgroep en omvang). |
| `m-briefadres-volt`: begrotingseffect leeg omdat toeslagen en uitkeringen niet geraamd zijn | **Juist** (`budgettair` null; dekking). |
| `m-uitzetting-financieel-pvdd`: verhuurder kan niet meer uitzetten via de rechter en houdt de onbetaalde huur als vordering | **Juist** (groepseffect particuliere verhuurders in de runs: "rechterlijke ontbinding af ... blijft een vordering"). |
| `afwijking` urgentie: 16 procent, één systeem, IBO-inperking, alleen gezinnencategorie, ouders wel en kinderen niet, 6 miljoen aanname, verdringing huurtoeslag | **Juist** (`ijkpunt.json` WON-IJK4-006/007; `dossier.json` effecten en groepseffecten in alle drie de runs; `inventaris.json`). |
| Richting per groep: dak en huurtoeslag het meest, zonder toeslag en instellingen vooruit, eigenaren en overig niet, verhuurders achteruit | **Juist** (`breedte.perGroep` netto 2, 2, 1, 1, 0, 0; verhuurders netto -1 op het verbod, `extraGroepen`). De reden bij instellingen: zie herstelpunt 4. |
| Groepsaantallen 33 duizend, 2,4 miljoen, 3,7 miljoen, 290 duizend, 11,3 miljoen, 114 duizend, 380 duizend | **Juist afgerond** (33000; 2.443.800; 3.722.300; 289.000; 11.341.200; 113.642; 375.890). |
| Ongeveer 1300 uitzettingen bij corporaties in 2024 | **Juist** (`huisuitzettingen-corporaties`, P-16). |
| Zekerheid: 2025 ontbreekt op 2 november 2026, ijkpunt concept, 83 en 73 procent, 639 deelnemers, tien proeven | **Juist** (`KL-WON-1301`, `ijkpunt.json` status, `m-wlz-pilots`). |
| Totstandkoming: kader, inventaris, dossier goedgekeurd; drie normale beoordelingen en een vierde in andere woorden | **Juist** (status "goedgekeurd" in de drie bestanden; runs normaal en spiegel). |
| Em dash en partijnamen in de zichtbare tekst | **Geen** (`publiek.json` en `publiek.herkomst.md` bevatten geen em dash; de sleutel-ID's met partijcodes staan niet in de zichtbare tekst). |
| Pagina: vaste zinnen, uitsplitsing | Uitsplitsing ontbreekt in de data en wordt dan niet getoond (voorwaarde `uitsplitsing && totaal >= 0.5`); de vaste zin over lagere kosten of bijeffecten: zie herstelpunt 2. De kaart "Buiten de beoordeling" toont beschermd wonen met de vaste zin en de maatregeltekst; geen tegenstrijdigheid. |
