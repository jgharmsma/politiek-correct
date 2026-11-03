# Toets publiekstekst koopmarkt en starters, ronde 2 (hertoets)

Deze toets is gedaan door Claude Sonnet (onafhankelijke pc-toetser, controle 9, hertoets volgens H11.48).

Datum: 2026-11-03. Norm: methodiek v1.11, met name 4.3, 8.6, H10, H11.47-48.

Gelezen: `.claude/agents/pc-toetser.md` (reikwijdte hertoets), `docs/methodiek.md` (H11.47-48), het rapport van ronde 1 (`publiek.toets.md`) en de wijziging in commit 29fe033 (`publiek.json` en `publiek.herkomst.md`).

Getoetst: `onderzoek/wonen/koopmarkt-starters/publiek.json` in de huidige stand, tegen `lib/data/publicatie/wonen-koopmarkt-starters.json`, `dossier.json` (instrument, budgettair, dekking en de vier scoringsruns), `inventaris.json`, `ijkpunt.json`, `resultaat.json`, `onderzoek/wonen/kader.json` en `onderzoek/wonen/signalering.json`. Ook gelezen: `app/thema/wonen/[subthema]/page.tsx` (vaste zinnen, kaartlabels, blok "Waar de punten vandaan komen" en blok "Waar we anders uitkomen"). De uitsplitsing heb ik niet uit `resultaat.json` kunnen lezen (veld ontbreekt, zie herstelpunt 1); ik heb haar met `berekenSubthema` en `uitsplitsing` opnieuw berekend in een tijdelijke map, zonder bestanden in het project te wijzigen.

## Oordeel: **goedgekeurd**

De drie blokkerende punten uit ronde 1 zijn opgelost en de gewijzigde zinnen kloppen met de bestanden. Ik vond geen nieuwe integriteitsfout en geen materiële fout die de lezer misleidt. Wel zijn er herstelpunten, waarvan twee (de verouderde publicatiedata en de ontbrekende uitsplitsing) vóór publicatie moeten zijn verwerkt, omdat de pagina nu uit verouderde data zou lezen.

## Blokkerende punten

Geen.

## Ronde 1, blokkerende punten

**1. Oorzaak van de winst voor huurders met huurtoeslag: opgelost.**
`wieMerktIets[0]` zegt nu dat deze groep "geen geld erbij" krijgt, dat de berekening de stoppende aftrek, het 2-procenttarief en de vrijstelling tot 35 jaar telt als bedragen die niet meer via hogere belastingen of lagere uitgaven gedekt worden, dat deze huurders daar een deel van dragen, en dat dit "een aanname van de rekenmethode, geen meting" is. `kernzin` en `kosten[1]` sluiten daarop aan ("zonder dat zij geld krijgen", "Huurders met huurtoeslag krijgen er geen geld van"). Nagelopen in de scoringsruns van `dossier.json`: `huur-met-huurtoeslag` krijgt "-" bij `m-ovb-2` in alle vier de runs, bij `m-hra-huidig` in alle vier, bij `m-startersvrijstelling` in run 1 en 3, en bij `m-financieringskosten-aftrek` en `m-hillen-rest` in run 1. De toelichting in de runs luidt "Zonder eigen dekking tellen twee standaarddekkingen even zwaar: lasten naar draagkracht en generieke uitgavenverlaging". Bij `m-hra-4-volt` is de score voor deze groep 0. De tekst volgt dus de runs, en het groepsnetto +2 (huurtoeslag) en -2 (eigenaren) komt overeen met `breedte.perGroep`. Opgelost; de overgebleven spanning met `dekking.eigen` staat bij herstelpunt 4.

**2. Uitspraak over de vergelijking met planbureaus (`zekerheid[1]`): opgelost.**
De tekst zegt nu dat de vierjarige afschaffing wel naast de planbureaus is gelegd, uitkomst gemengd. Dat klopt met `ijkpunt.json`: `m-hra-4-volt`, `inVoorstel` toegevoegd, `overeenstemming` gemengd, en met het label "Planbureaus: gemengd" dat de pagina bij die kaart toont. De zin "Planbureaus schrijven dat afbouw de huizenprijsstijging dempt en dat de woonlasten van eigenaren met een hypotheek stijgen" staat in WON-IJK3-003 (samenvatting p. 6; hoofdstuk Volt p. 123), en het voorbehoud "een deel van de bronnen gaat over een groter pakket" is juist (de toelichting zegt zelf dat die zinnen over het pakket gaan). "Alleen bij de huidige renteaftrek is de vergelijking nog niet bijgewerkt": juist, de toelichting bij `m-hra-huidig` zegt nog "voorstel.toegevoegd is leeg". Peildata (2 en 3 november 2026) en status concept kloppen. De foutieve regel in `publiek.herkomst.md` is vervangen (regel 114).

**3. Afwijkingsuitleg `afwijking["m-ovb-2"]`: opgelost.**
De uitleg zegt nu wat het voorstel doet (tarief van 2 procent stopt, bewoners gaan naar het algemene tarief), welke twee keuzes het verschil maken (het model telt lagere prijzen tegenover inkomen als beter; de aanname dat het lage tarief de prijzen ongeveer 2 procent hoger houdt, band 1 tot 3,5, als aanname gemarkeerd) en wat de bron wel en niet onderbouwt (doorrekening uit 2020 voor alle woningen, 2,4 procent in 2025, van vóór het onderscheid tussen starters en andere kopers, `ijkpunt.json` noot 30). Nagelopen: `m-ovb-2` `prijs-inkomen` run 1 `aanname` true, `p30` 0,02 met band 0,01 tot 0,035 en de tekst "ongeveer 2%, band 1 tot 3,5"; W1 "2,4% in 2025" (WON-IJK3-002). Het algemene tarief (8 procent nu, 7 procent per 2027, voor wie niet zelf gaat wonen) staat in `inventaris.json` (`huidigBeleid.omschrijving`) en in `m-ovb-naar-7`; dat bewoners daar na het schrappen onder vallen volgt uit `ijkpunt.json` (`m-ovb-2`: "hen onder het algemene tarief te brengen") en uit de derving "tegenover het algemene tarief" in `instrument.omvang`. Opgelost; zie herstelpunt 3 over twee woorden.

## Herstelpunten

Verwerkt de maker zonder nieuwe toetsronde (H11.48), geordend naar invloed.

1. **Publicatiedata en pagina lezen nog de oude tekst; het blok "Waar de punten vandaan komen" ontbreekt.**
`lib/data/publicatie/wonen-koopmarkt-starters.json` (veld `publiek`, laatste wijziging 161b0d9) is niet gelijk aan `publiek.json`: de oude kernzin, de oude `watHetKabinetDoet` (met "begrotingsbedrag", "derving", "schatkist" en "Het kabinet wil die beperking versmallen") en vooral de oude zekerheidszin "die variant is zelf niet naast de planbureaus gelegd" staan er nog in. Wie de pagina nu bouwt, toont dus precies de uitspraak die ronde 1 blokkerend vond. Daarnaast bevat `resultaat.json` geen veld `uitsplitsing` (de pagina vraagt er sinds commit bd607be om), zodat het blok "Waar de punten vandaan komen" niet verschijnt. Draai vóór publicatie `scripts/reken.ts` en `scripts/publicatie.py` voor dit subthema. Mijn eigen herberekening geeft, afgerond: totaal 26,5 punten, waarvan 11,9 uit de meetcijfers, 0,1 (negatief) uit kosten en 14,7 uit bijeffecten.
2. **Meer dan de helft van de voorsprong komt uit bijeffecten, en dat staat nergens in de tekst.**
Met die uitsplitsing zegt de pagina: ongeveer 12 uit meetcijfers, 0 uit kosten en 15 uit bijeffecten, "zoals regeldruk, uitstoot of inkomen". Hier zijn de bijeffecten toegang tot koop, vermogen van jongeren en administratieve lasten (scoringsruns: `toegang-koopstarter`, `vermogensverhouding-leeftijd`, `administratieve-lasten-hypotheek`, merendeels `indicatief` of `afgeleid` met aanname), niet uitstoot. `watWeMeten[2]` zegt dat toegang "minder volledig" meeweegt. Dat klopt voor het subdoel, maar de lezer leest daardoor niet dat de voorsprong voor ruim de helft op schattingen rust. Voeg een zin toe bij `zekerheid`, of pas de vaste voorbeeldlijst op de pagina aan, zodat zij bij dit subthema niet uitstoot noemt. Dit is geen leugen in de tekst en blokkeert daarom niet, maar het zwakke bewijs (0 procent bronafgeleid, label "zwak", "voorlopig") staat wel al op de pagina.
3. **`afwijking["m-ovb-2"]`: "willen" en "bouwsteen".**
De zin begint met "Planbureaus, een adviesraad en een bouwsteen willen de aankoopbelasting afschaffen of verlagen". De planbureaubronnen (WON-IJK3-001 en -002, Kansrijk woonbeleid) rekenen het afschaffen als beleidsoptie door en bevelen het niet aan (`ijkpunt.json` zegt zelf "rekenen het afschaffen of verlagen"); alleen de adviesraad (VROM-raad) en de bouwsteen (WON-IJK3-006, -008) willen het. Schrijf "Planbureaus rekenen het afschaffen of verlagen door, een adviesraad en een bouwsteen willen het". Die formulering kwam uit mijn eigen voorstel in ronde 1; zij hoort hier nauwkeuriger. Leg "bouwsteen" kort uit (met de juiste omschrijving uit `bronnen.json`). "ongeveer 2 procent (band 1 tot 3,5)" is de aanname van run 1; runs 2, 3 en S gebruiken 2,4 tot 3 procent (band tot 5). Schrijf "ongeveer 2 tot 3 procent". De zin "Zij betalen dan het algemene tarief: nu 8 procent, per 2027 7 procent voor wie niet zelf woont" leest als of bewoners dat tarief krijgen "voor wie niet zelf woont"; zeg: "het algemene tarief, het tarief dat nu ook beleggers betalen: 8 procent, per 2027 7 procent".
4. **De posten staan "al in de begroting", maar de berekening dekt ze toch.**
`kosten[1]` zegt "De stoppende posten staan al in de begroting van 2027". `dossier.json` heeft bij die posten `dekking.eigen` true ("Geen nieuwe dekking naast die post"), terwijl de scoringsruns schrijven "Zonder eigen dekking tellen twee standaarddekkingen" en daarmee het groepseffect voor huurders met huurtoeslag bepalen (ronde 1, verbeterpunt 4, nog open). `wieMerktIets[0]` beschrijft eerlijk wat de runs deden. Maak de zin in `kosten[1]` neutraal ("De stoppende posten staan al in de begroting van 2027, maar de berekening telt ze mee als bedragen die gedekt moeten worden") of laat de dossiermaker de `dekking` rechtzetten.
5. **`watWeMeten[0]`: "Nederland zit boven 59,68 procent" is zonder uitleg onbegrijpelijk.**
Het getal is het 90e percentiel van de EU-landen (`schaal.p90`, `schaal.basis` eu27). Schrijf: "De tien procent EU-landen met het hoogste aandeel zitten boven 59,68 procent, en Nederland zit daarboven." `situatie` zegt "hoort bij de EU-landen met het hoogste aandeel", wat juist is maar vager.
6. **Vaste zin op de pagina:** "Regelingen waarop mensen langlopende verplichtingen hebben gebaseerd, zoals een hypotheek, worden ... geleidelijk afgebouwd" staat naast een kaart die zegt dat de hypotheekrenteaftrek in vier jaar vervalt en bij zes posten dat er geen overgangstermijn is. Maak de zin neutraal ("Sommige regelingen worden in tien jaar afgebouwd; andere stoppen in vier jaar of meteen") of laat de zin vallen. Ook de vaste labels bij de kaarten (ronde 1, verbeterpunt 3) tonen nog dubbele groepseffecten bij `m-hra-huidig` en `m-hra-4-volt`.
7. **`ijkpunt.json`:** de toelichting bij `m-hra-huidig` zegt nog "Er komt geen afbouwpad bij: voorstel.toegevoegd is leeg" en is verouderd (ronde 1, verbeterpunt 2, nog open). Het bestand is nog `concept`.
8. **Resterend vakjargon (8.6):** "partijprogramma", "doorrekening", "raming", "gedragsreacties" (zeggen: "voordat mensen hun gedrag aanpassen"), "begroting 2027". Alleen een klein verbeterpunt.

## Ronde 1, herstelpunten: wat is verwerkt

| Ronde 1 | Stand |
|---|---|
| 1. Wat kopers gaan betalen (`m-ovb-2`, `m-startersvrijstelling`, `wieMerktIets[1]`) | **Verwerkt.** Beide maatregelen en `wieMerktIets[1]` noemen het algemene tarief (8 procent, per 2027 7 procent). Zie herstelpunt 3 voor de formulering. |
| 2. Prijswerking en wie daar last van heeft | **Verwerkt.** `wieMerktIets[2]` zegt dat lagere prijzen tegenover het inkomen als beter tellen, dat dit een aanname is, noemt hogere woonlasten voor eigenaren met een hypotheek en het pakketrisico (hypotheken onder water, stilvallende bouw). Klopt met WON-IJK3-003. |
| 3. Afbouw en vervanging (contrast, erfpacht, 297 miljoen) | **Verwerkt in `publiek.json`**: "sneller dan tien jaar bij de andere aftrekposten", erfpacht "stap voor stap naar nul", "zonder overgangstermijn" bij alle zes de posten en bij `m-hra-huidig`, 297 miljoen "de omvang, niet de besparing". Pagina-zin: zie herstelpunt 6. |
| 4. `situatie` en `watWeMeten[0]` (koop of alle woonvormen, jongeren met laag inkomen, "ongunstige kant") | **Verwerkt.** "met een inkomen onder 60 procent", "in alle woonvormen en niet alleen bij koop" en de EU-vergelijking staan er. Zie herstelpunt 5. |
| 5. 12,1 versus 16,0 miljard | **Verwerkt.** `m-hra-4-volt` zegt: raming uit een partijprogramma, vóór gedragsreacties, de aftrek groeit eerst van 9,4 (2025) en 10,7 (2026) naar 12,1 miljard (2027). Klopt met 9.408, 10.698 en 12.123 miljoen. |
| 6. Jargon | **Grotendeels verwerkt.** "derving", "schatkist", "structureel", "begrotingsbedrag", "schijf", "index", "opstal", "beklemming" zijn weg; NHG is uitgelegd als "de garantie van de overheid bij een hypotheek"; erfpacht is omschreven. Rest: herstelpunt 8. |
| 7. `m-opkoop-leefbaarheid` (tijd, WOZ-grens) | **Verwerkt.** "Aangekondigd is een beperking tot wijken waar de leefbaarheid onder druk staat, plus een verkende grens op de gemiddelde woningwaarde"; `watHetKabinetDoet[3]` zegt "heeft aangekondigd" (WON-1454). |
| 8. Drie bestaande maatregelen in `watHetKabinetDoet` | **Verwerkt.** Het tarief van 8 naar 7 procent, de leennormen en de NHG-grens (470.000 in 2026, 500.000 in 2027) staan er, plus "De andere maatregelen van het huidige beleid blijven". |
| 9. `publiek.herkomst.md` onjuiste regel | **Verwerkt** (regel 114). |
| Verbeterpunt 1 (te veel getallen per alinea) | **Verwerkt voor `watHetKabinetDoet`** (vijf korte alinea's); `kosten[0]` is nog dicht, maar korter. |
| Verbeterpunt 2 (`ijkpunt.json` verouderd) | Open, herstelpunt 7. |
| Verbeterpunt 3 (dubbele groepseffecten op de pagina) | Open, herstelpunt 6. |
| Verbeterpunt 4 (`dekking.eigen`) | Open, herstelpunt 4. |

## Gecontroleerde claims (gewijzigde zinnen)

| Claim | Resultaat |
|---|---|
| 61,0 procent, 2025, jongeren 20 tot 29 jaar, inkomen onder 60 procent van doorsnee, boven 40 procent, alle woonvormen | **Juist.** `kader.json`, `overbelasting-jong-laag`; de toelichting zegt "Alle woonvormen, niet alleen koop". |
| Nederland bij de EU-landen met het hoogste aandeel; 59,68 | **Juist.** 61,0 ligt boven `schaal.p90` 59,68 (eu27, 2025). Uitleg ontbreekt, herstelpunt 5. |
| 135,28, 2024, 2015 op 100; inkomen 2024 voorlopig | **Juist** (`prijs-inkomen`, WON-1119). |
| 12,1 miljard (2027), 37,6 en 38,2 procent; 3,4 miljard; 297 miljoen tot 2048 | **Juist** (`m-hra-huidig`, `m-ewf-huidig`, `m-hillen-rest`). |
| 9,4 miljard (2025), 10,7 miljard (2026) | **Juist** (`instrument.omvang` van `m-hra-huidig`: 9.408 en 10.698). |
| 16,0 miljard (2030) en 14,0 miljard blijvend; "vier jaar naar nul"; "uit een partijprogramma, vóór gedragsreacties" | **Juist** (`m-hra-4-volt` `instrument`; ijkpunt: "ex-ante boeking van dit fiche"). |
| 5,3 miljard "kost de overheid tegenover dat tarief"; 804 miljoen; 555.000 euro; 18 tot 35 jaar | **Juist** (5.279 en 804 miljoen, derving tegenover het algemene tarief). |
| 8 procent nu, 7 procent per 2027 voor wie niet zelf gaat wonen; bewoners vallen daar na het schrappen onder | **Gedeeltelijk afgeleid, ondersteund.** De 8 en 7 staan in `inventaris.json` en `m-ovb-naar-7`; de koppeling aan bewoners is een lezing op basis van `ijkpunt.json` en `instrument.omvang`. Zie herstelpunt 3. |
| 100 miljoen 2028 tot en met 2034; ongeveer 70 gemeenten; WOZ-grens "verkend"; "aangekondigd" | **Juist** (`m-nfbk`, `m-opkoop-leefbaarheid` en `-lokaal`, WON-1454). |
| NHG 470.000 euro (2026) en 500.000 euro (2027); leennormen 2026 "iets meer lenen" | **Juist** (`m-nhg`, `m-leennormen`). |
| Afbouw in tien jaar bij erfpacht, weinig schuld en restlening; geen afbouw bij de overige | **Juist** (`afbouwJaren` 10 bij drie, null bij de rest; `resultaat.json` `afgebouwd`). |
| Uitvoeringskosten 1, 10, 2, 1 miljoen, nul bij de rest | **Juist** (`kosten.waarde`; 1, 10, 2, 1, 0). |
| Groepen: 2,4 miljoen; 11,3 miljoen; 3,7 miljoen; 290 duizend; 33 duizend; 110 duizend; 380 duizend | **Juist afgerond** (2.443.800; 11.341.200; 3.722.300; 289.000; 33.000; 113.642; 375.890). Richting volgt `breedte.perGroep` (+2, -2, 0). |
| Verhuurders achteruit bij schrappen van de versmalling | **Juist** (`m-opkoop-leefbaarheid`, `particuliere-verhuurder` "+"; schrappen draait het om). |
| Hypotheken onder water en stilvallende bouw "bij een groter pakket" | **Juist** (WON-IJK3-003, p. 135-136, over het pakket van een partij). |
| Planbureaus: afbouw dempt prijsstijging, woonlasten stijgen | **Juist met voorbehoud** (WON-IJK3-003; "een deel gaat over een groter pakket" staat in de tekst). |
| 1,1 procent eigenaren met hypotheek; administratieve lasten niet gemeten | **Juist** (`overbelasting-eigenaren-hypotheek`, `administratieve-lasten-hypotheek` waarde null). |
| Zekerheid[2], ouderenproduct en garantie: kosten onbekend, blijven staan | **Juist** (`kostenStatus` onbekend, H11.46). |
| Em dash, partijnamen, oordelende woorden | **Geen gevonden** in `publiek.json` of `publiek.herkomst.md`. |

## Uitgevoerde controles en afbakening

- Alleen de blokkerende punten van ronde 1 en de gewijzigde zinnen onderzocht (H11.48). De ongewijzigde zinnen van ronde 1 zijn niet opnieuw doorgelopen, behalve waar een gewijzigde zin ze raakt.
- Vergeleken met `lib/data/publicatie/wonen-koopmarkt-starters.json` (veld `publiek`): de tekst verschilt, zie herstelpunt 1.
- De uitsplitsing is herberekend in een tijdelijke map buiten het project; er zijn geen scores, code, JSON of `status` gewijzigd. Alleen dit rapport is toegevoegd.
- Geen externe bronnen geopend; de bronaanhalingen staan in `ijkpunt.json` en `dossier.json`.

Oordeel: goedgekeurd.
Blokkerende punten: geen.
