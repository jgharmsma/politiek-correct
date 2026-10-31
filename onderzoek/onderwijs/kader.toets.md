# Toetsrapport kader Onderwijs, cultuur en media, Ronde 1

Ronde 1. Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/onderwijs/kader.json`, `kader.md`, `bronnen.json`.
Toetskader: `docs/methodiek.md` v1.1 met hoofdstuk 11 (v1.2-concept, punten 1-23), `docs/bronarchitectuur.md`, `onderzoek/README.md`, de lessen in `.claude/agents/pc-onderzoeker.md`.
Uitkomst bronscript (aangeleverd): 44 bronverwijzingen, alle citaten letterlijk gevonden, geen URL-fouten.

## Oordeel: **afgekeurd**

| Subthema | Status | Reden |
|---|---|---|
| `kansengelijkheid` | **afgekeurd** | Blokkerend 1 (schaal van vijf jaar, H11.22) en 4 (D1-label, H11.20) |
| `basisvaardigheden` | **afgekeurd** | Blokkerend 2 (midden niet begrensd, H11.23), 3 (trendvenster) en 4 (D1-label). Blijft na herstel `concept` zolang `laag-presteren-lage-ses` voorlopig is (H11.17) |
| `lerarentekort` | concept | Alleen voorlopige definities, geen cijfers (H11.17) |
| `onderwijsvrijheid-stelsel` | concept | Alleen voorlopige definities (H11.17) |
| `mbo-hoger-onderwijs` | concept | Alleen voorlopige definities (H11.17) |
| `cultuur-publieke-omroep` | concept | Alleen voorlopige definities (H11.17) |
| Top-level | **afgekeurd** | Geen subthema goedgekeurd; blokkerend punt 5 geldt voor de hele groepsindeling |

De cijfers zelf kloppen. Ik heb de Eurostat-reeksen, de EU-27-waarden van 2025, de percentielen, de hellingen en de CBS-groepssommen opnieuw opgehaald en nagerekend (zie onderaan). De fouten zitten in de toepassing van de regels uit hoofdstuk 11.

## Blokkerende punten

1. **`kader.json`, `kansengelijkheid` > `schooluitval-buiten-eu`, veld `schaal` (`nl-5jaar`, p10 6,38, p90 12,7): H11.22 vraagt minstens 10 meetjaren met dezelfde definitie.**
   - De reeks heeft vijf jaar na de breuk van 2021 (6,5 / 6,3 / 9,0 / 12,9 / 12,4). Eurostat zet ook op 2014 en 2019 een breukvlag `b`, dus een langere reeks met dezelfde definitie bestaat niet. EU-27 kan niet: 12 lidstaten missen in 2025 (BG, EE, HR, HU, IE, LT, LU, LV, MT, PL, RO, SK, door mij bevestigd).
   - Gevolg: de huidige waarde 12,4 en het gemeten maximum 12,9 liggen op of boven P90 (12,7). "Nu" toont 0 en de pakketkeuze rekent onbegrensd door (H11.15) met een schaalbreedte van 6,3 procentpunt. Dat is dezelfde situatie als `woningtekort` in Wonen.
   - `basis: "nl-5jaar"` bestaat ook niet in het formaat (`eu27 | nl-25jaar`, README).
   - Herstel: `schaal` en `schaalAlternatief` op `null` met een kennislacune (KL-OND-016 aanpassen). Het subdoel telt dan niet mee. Het subthema heeft dan geen verdelingsindicator die meetelt (4.1): kies een verdelingsindicator met een geldige schaal, of laat het subthema `concept` met die lacune.

2. **`kader.json`, `basisvaardigheden` > `laag-presteren-rekenen`, veld `basislijn` (2030 midden 39,9; 2035 midden 50,1): het middenscenario overschrijdt het gemeten maximum.**
   - H11.23 laat de begrenzing uit H11.16 gelden voor alle trends, met of zonder reeksbreuk. Het hoogste gemeten punt in de gebruikte periode is 29,7 (2025, tevens de laatste meting). Het midden moet dus 29,7 zijn in 2030 en 2035. `kader.md` paragraaf 3 noemt de begrenzing alleen voor de twee breukreeksen.
   - Gevolg: het middenscenario van "huidig beleid" stijgt 20,4 procentpunt (29,7 naar 50,1) op een schaalbreedte van 23,56. Dat is circa 87 schaalpunten achteruitgang en bepaalt de pakketkeuze.
   - Herstel: midden 29,7 (laag 29,7), band hoog zoals bij punt 3.

3. **`kader.json`, `basisvaardigheden` > `laag-presteren-rekenen`, veld `basislijn.bron` en `kader.md` paragraaf 1: de helling gebruikt drie punten, niet "de laatste 10 meetjaren".**
   - Methodiek 4.3 en H11.11 zeggen: lineair over de laatste 10 meetjaren. Het kader leest dat als kalenderjaren 2016-2025 en houdt zo drie PISA-punten over (15,8 / 27,4 / 29,7; helling +2,035).
   - De wiskundereeks heeft zonder breukvlag acht punten: 2003 10,9; 2006 11,6; 2009 13,4; 2012 14,8; 2015 16,7; 2018 15,8; 2022 27,4; 2025 29,7 (opnieuw opgehaald). Eurostat noemt de wiskundereeks "more than 4 data points" zonder breuk, en ik heb de metadata gelezen. KL-OND-014 benoemt de keuze, maar benoemen maakt hem niet conform de regel.
   - Over acht punten is de helling +0,846 per jaar (niet 2,035). Band hoog x 1,5: 36,0 (2030) en 42,4 (2035), niet 45,0 en 60,2. Het verschil bepaalt of de bovenkant boven P90 (50,52) uitkomt.
   - Herstel: pas de regel letterlijk toe (alle meetjaren, maximaal 10, zonder breuk), of leg bij de eigenaar vast dat "meetjaren" kalenderjaren zijn. Zie ook structureel punt S2.

4. **`kader.json`, `kansengelijkheid` > `voortijdig-schoolverlaten` en `basisvaardigheden` > `laag-presteren-rekenen`, `laag-presteren-lezen`, veld `uitkomstdoelen` (D1): H11.20 geeft een subdoel alleen de uitkomstdoelen die het direct meet.**
   - D1 omvat inkomen, koopkracht, werk, vermogen, vaste lasten en belastingdruk. Een PISA-aandeel onder niveau 2 en het aandeel early leavers meten onderwijsuitkomsten, niet D1. Het kader zegt het zelf: "D1 wordt ook gemeten door voortijdig-schoolverlaten" (`netto-budgettaire-last.toelichting`).
   - Gevolg via H11.6: in deze twee subthema's telt geen enkel neveneffect op D1 mee. Maatregelen die vooral inkomen of lasten van huishoudens raken (ouderbijdrage, studiekosten, dekking via lastenverzwaring) verliezen dan hun D1-effect in de pakketkeuze. Dat is de eenzijdigheid die in Wonen bij D4 is afgekeurd. Ook de dekkingskant van maatregelen verdwijnt zo gedeeltelijk uit beeld.
   - Herstel: D1 weg bij die drie subdoelen. D4 houdt het kader bij `schooluitval-buiten-eu` terecht (meet de positie van een groep). Bij de totalen is D4 verdedigbaar maar ook ruim; zie verbeterpunt 2.

5. **`kader.json`, `groepsindeling.groepen[].kwetsbaarOnderbouwing`: de armoedepercentages hebben geen bronverwijzing met citaat.**
   - Alle negen kwetsbaarheidsbeslissingen (H11.13) rusten op `PersonenArmRelatief_22` uit OND-012. OND-012 staat in `bronnen.json` maar komt in `kader.json` niet als bronobject voor; de percentages staan alleen in lopende tekst. Het bronscript controleert ze dus niet (bronarchitectuur 1: elke feitelijke claim heeft een bronverwijzing met citaat).
   - De cijfers zelf kloppen (2,9 / 4,6 / 4,4 / 3,5 / 3,1 / 3,1 / 1,7 / 1,4 / 1,5, opnieuw opgehaald bij CBS 86127NED).
   - Herstel: per groep een bronobject `{id: "OND-012", citaat: "\"PersonenArmRelatief_22\":2.9", vindplaats: "..., Leeftijd ..."}`, of een veld `armoede` met bron.

## Verbeterpunten (niet blokkerend)

1. **Schaalbronnen zonder waarde in het citaat.** Bij `voortijdig-schoolverlaten`, `laag-presteren-rekenen` en `-lezen` is het `citaat` een datasettitel ("Low achieving 15-year-olds in reading, mathematics or science"). Dat draagt de percentielen niet. Bij afgeleide waarden is dat gangbaar, maar de vindplaats moet dan alle 27 landwaarden of het kader.md-onderdeel noemen. Dat doet `kader.md` paragraaf 6, maar de JSON verwijst er niet naar.
2. **Richtingonderbouwing draagt de richting niet overal.** `laag-presteren-lezen` citeert wat de indicator meet (OND-002, 4.1), niet dat lager beter is. De Raadsresolutie-zin die al bij rekenen staat dekt ook lezen. `laag-presteren-lage-ses` citeert alleen de titel van een prioriteit. Bij `voortijdig-schoolverlaten` is `soort: wet` een rekkelijke lezing: artikel 4b regelt de duur van de inschrijvingsplicht, niet het Eurostat-percentage (de toelichting zegt dat zelf). `consensus` ligt dichterbij.
3. **Groepsbronnen.** Het citaat bij elke leeftijdsgroep is de eerste leeftijd (bijvoorbeeld leeftijd 0), niet het groepstotaal. De sommen kloppen (opnieuw berekend uit 03759ned: 2.683.698 / 2.203.633 / 2.418.436 / 2.281.240 / 2.204.152 / 2.505.541 / 2.018.441 / 1.375.320 / 439.747, totaal 18.130.208). Het totaalcitaat dekt de optelling al.
4. **Politiek doel.** Of er een Nederlands kabinetsdoel voor voortijdig schoolverlaten bestaat (bijvoorbeeld in het regeerprogramma of in afspraken met scholen), is niet onderzocht. KL-OND-005 gaat alleen over de EU-doelen. Controleer dit voor de volgende ronde (les 6: reikwijdte van het politieke doel).
5. **Groepsindeling.** Leeftijd is sluitend en eerlijk benoemd (KL-OND-010), maar de belangrijkste verdelingsindicator van dit thema gaat over geboorteland (buiten de EU). Er is geen groep op die dimensie en geen kennislacune dat het groepseffect voor migratieachtergrond hiermee niet apart zichtbaar wordt. Voeg die lacune toe.
6. **Overlap rekenen en lezen.** Dezelfde leerlingen, sterk gecorreleerde uitkomsten. De overlap staat in de toelichting, maar de scoringsruns krijgen de factor pas in `overlapMet`. Zorg dat de inventaris dit meeneemt.
7. **Placeholders met richting.** `administratieve-lasten-scholen` (rol `vrijheid`) heeft `richting: lager-beter` zonder definitie, eenheid of bron, en D5 in `uitkomstdoelen`. Bij `toegang-school-van-richting` staat ook D5. Voor concept-subthema's is dat toelaatbaar, maar bij uitwerking moet H11.20 opnieuw worden gewogen: de vrijheidscheck telt als neveneffect op D5 en D5 op een subdoel sluit dat uit.
8. **Vier subthema's als lege schil.** Volgens les 4 liever twee volledig dan vijf half. Hier zijn er twee uitgewerkt en vier afgebakend zonder cijfers, eerlijk als zodanig gemarkeerd. Dat is toegestaan, maar voor de score "Nu" van het thema dragen vooralsnog maximaal twee subthema's bij (en na punt 1 en 4 nog minder). Zet in `kader.md` expliciet hoeveel subdoelen daadwerkelijk meetellen.
9. **`kader.md`**: paragraaf 5 noemt de OND-bron voor de armoedepercentages "OND-013" (toelichting). De data staan in OND-012. Corrigeer samen met punt 5.
10. **Bron-URL OND-001** is de ongefilterde dataset (alle velden en landen). Dat is exact genoeg voor de citaten, maar een filter per veld (`field=EF461`) past bij les 8.

## Gecontroleerde claims

Opnieuw opgehaald op 2026-10-31: Eurostat `sdg_04_40`, `edat_lfse_14` (wstatus POP, 18-24), `edat_lfse_02` (alle geboortelanden, vanaf 2014), CBS `86127NED` (armoede), CBS `03759ned` (leeftijd 2026). De wettekst (OND-006) is via WebFetch gelezen; Statistics Explained (OND-005) en de metadata (OND-002) rechtstreeks.

| # | Claim | Resultaat |
|---|---|---|
| 1 | Schaal wiskunde EU-27 2025: 26,96 / 28,85 / 35,9 / 50,52, 27 landen zonder vlag | Klopt |
| 2 | Schaal lezen EU-27 2025: 24,2 / 27,85 / 38,45 / 47,78 | Klopt |
| 3 | Schaal early leavers (POP) EU-27 2025: 3,84 / 6,0 / 9,85 / 11,24; vlaggen HR u, LU u, FR d, ES d, DK b | Klopt |
| 4 | NL early leavers 2021-2025: 5,1 (b) / 5,6 / 6,2 / 7,0 / 7,4; helling +0,60; midden 7,4 begrensd; band 10,4 en 13,4 | Klopt, H11.16 juist toegepast |
| 5 | NL buiten EU 2021-2025: 6,5 (b) / 6,3 / 9,0 / 12,9 / 12,4; helling +1,84; 21,6 en 30,8; midden 12,9 | Rekenkundig klaar; de schaal is blokkerend punt 1 |
| 6 | NL geboren in Nederland 2025 6,7; totaal 7,4 gelijk aan edat_lfse_14 | Klopt |
| 7 | Twaalf lidstaten zonder cijfer buiten de EU geboren (2025) | Klopt |
| 8 | NL wiskunde 15,8 / 27,4 / 29,7; helling drie punten +2,035; basislijn 39,9 en 50,1 | Rekenkundig juist, regelmatig onjuist (punten 2 en 3). Acht punten 2003-2025: helling +0,846 |
| 9 | NL lezen: breuk 2018 (b), 24,1 / 34,6 / 38,5; midden 38,5; band 48,9 en 59,4 | Klopt (helling +2,088), H11.12 juist toegepast |
| 10 | OND-002: EU-doel minder dan 15% in 2030; wiskunde meer dan vier punten zonder breuk; lezen twee punten | Klopt, citaat draagt het doel (richting voor lezen: verbeterpunt 2) |
| 11 | OND-005: 9,1% EU-gemiddelde 2025; EU-doel minder dan 9% in 2030 | Klopt; terecht niet als `politiekDoel` |
| 12 | OND-006 artikel 4b: inschrijvingsplicht eindigt op 18 jaar of startkwalificatie; artikel 1 onder f: startkwalificatie | Klopt, draagt de claim voor de kwalificatieplicht (context) en voor de definitie |
| 13 | Armoede per leeftijdsgroep (86127NED, 2024) | Klopt; bron ontbreekt als object (punt 5) |
| 14 | Leeftijdsgroepen en totaal (03759ned, 2026) | Klopt, iedere inwoner in precies één groep, code 22000 terecht niet meegeteld |
| 15 | Inkomensgroepen (83932NED): 10 x 831,9 duizend, 1.663.800 / 4.991.400 / 1.663.800, totaal 8.318.600 | Rekenkundig en volgens H11.18 correct; de 831,9 per 10%-groep volgt uit het ontwerp van de tabel |
| 16 | Kosten-subdoel per subthema aanwezig, zonder waarde of schaal (H11.1) | Klopt in alle zes |
| 17 | Context-subdoelen voor omstreden richting (kwalificatieplicht, voorschriften, bevoegdheidseisen, bijzonder onderwijs, tertiair, omroep, cultuuruitgaven) | Terecht `context`, zonder D5 (H11.14) |

Niet van toepassing in de kaderfase: kwadranten, steelman, spiegelrun, blind scoren en publiekstekst. Eenzijdigheid is getoetst op indicatoren en uitkomstdoel-labels (blokkerend punt 4, verbeterpunt 7).

## Structurele punten (waarschijnlijk ook in andere thema's)

- **S1. Uitkomstdoel-labels te ruim (punt 4).** Wonen had hetzelfde bij D4. Het patroon: een resultaatindicator krijgt D1 of D4 "omdat het erbij past". Elk thema met onderwijs-, zorg- of gezondheidsuitkomsten loopt dit risico.
- **S2. Trendvenster bij onregelmatige reeksen (punt 3).** "10 meetjaren" is voor jaarlijkse reeksen gelijk aan 10 kalenderjaren, maar niet voor driejaarlijkse (PISA, enquêtes met tussenpozen). De methodiek zegt het niet expliciet. De eigenaar moet kiezen; anders interpreteert elke onderzoeker het anders.
- **S3. Begrenzing H11.23 niet toegepast zonder breuk (punt 2).** Wonen had dit al als aandachtspunt B. Hier is de impact groot omdat de trend uit drie punten komt. Het rekenmodel moet de begrenzing afdwingen in plaats van de onderzoeker.
- **S4. Nederlandse schaal met te korte reeks (punt 1)** komt terug bij elke indicator waarvan de EU-27 onvolledig is of de reeks breuken heeft. De onderzoeker zou vooraf moeten tellen: zonder 10 meetjaren is de schaal `null`.
- **S5. Bronobjecten voor kwetsbaarheidspercentages (punt 5).** Het criterium H11.13 is een rekenstap op getallen die in elk thema als tekst kunnen blijven staan. Eis het bronobject voor de percentages.
- **S6. Schaalcitaat is een titel (verbeterpunt 1)** en **richtingcitaat dekt de richting niet (verbeterpunt 2)**: bij meer thema's te verwachten.

## Verslag aan de hoofdagent

Kader afgekeurd in ronde 1. Alle cijfers kloppen; vijf blokkerende punten gaan over het toepassen van H11.
