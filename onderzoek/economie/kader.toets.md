# Toetsrapport kader Economie, werk en belastingen, Ronde 1

Ronde 1. Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/economie/kader.json`, `kader.md`, `bronnen.json`.
Toetskader: `docs/methodiek.md` v1.1 met hoofdstuk 11 (v1.2-concept, punten 1-23), `docs/bronarchitectuur.md`, `onderzoek/README.md`, de lessen in `.claude/agents/pc-onderzoeker.md`.
Uitkomst bronscript (aangeleverd): 45 verwijzingen, alle citaten letterlijk gevonden, geen URL-fouten.

## Oordeel: **afgekeurd**

| Subthema | Status | Reden |
|---|---|---|
| `arbeidsmarkt-flexwerk` | **afgekeurd** | Blokkerend punt 1 (basislijn volgt H11.23 niet) |
| `belastingstelsel-lastendruk` | **afgekeurd** | Blokkerende punten 2, 3 en 4 (D4-label, geen toegangssubdoel, basislijn H11.23) |
| `ondernemerschap-regeldruk` | concept | Voorlopige definities, geen schaal en basislijn (H11.17, H11.22) |
| `pensioenen` | concept | Voorlopige definities, geen waarde (H11.17) |
| `concurrentiepositie` | concept | Voorlopige definities, geen schaal en richting (H11.17) |
| Top-level | **afgekeurd** | Twee uitgewerkte subthema's zijn niet goedgekeurd |

De cijfers zelf kloppen. Ik heb de vijf Eurostat-reeksen en alle EU-27-waarden van 2025 opnieuw opgehaald en de percentielen, hellingen en statusvlaggen nagerekend: alles komt overeen. De blokkerende punten gaan over de toepassing van de regels in H11.20, H11.21 en H11.23, niet over de data. Het kader citeert in zijn kop alleen "H11 punten 11 tot en met 19", dus de maker kende punten 20-23 niet. Het herstel is klein.

## Blokkerende punten

**Subthema `arbeidsmarkt-flexwerk`**

1. **`kader.json`, `arbeidsmarkt-flexwerk` > `werkgelegenheid-20-64`, veld `basislijn` (2030 waarde 86,61, 2035 waarde 89,81): het midden is niet begrensd (H11.23, H11.16).**
   - H11.23: de begrenzing van het middenscenario geldt voor alle trends, met of zonder breuk. Het midden loopt niet voorbij de hoogste of laagste waarde in de gebruikte periode. De reeks 2016-2025 heeft als hoogste waarde 83,5. Het midden moet 83,5 zijn voor 2030 en 2035. Nu staat het op 86,61 en 89,81, ruim boven alles wat is gemeten. `kader.md` §2 past de begrenzing alleen toe na een breuk, en §8 noemt de stijging tot 89,8 zelf een rekenregel zonder planbureau.
   - Hetzelfde geldt voor `aandeel-tijdelijk` (context, telt niet mee in de score): laagste gemeten waarde 22,3, midden 20,08 (2030) en 17,86 (2035). Herstel ook daar, zodat het bestand overal dezelfde regel volgt.
   - Er is precedent: in Wonen ronde 1 was een afwijking van de basislijnregel blokkerend.
   - Herstel: midden op 83,5 (werkgelegenheid) en op 22,3 (tijdelijk). De band blijft de onbegrensde trend tot geen verandering (H11.16 en H11.23); leg vast of de bovengrens 1,0 of 1,5 x helling is, want H11.23 zegt dat niet (zie aandachtspunt A). Pas `kader.md` §2 en de toelichting bij werkgelegenheid aan (nu "86,61 (83,4 tot 88,21)").

**Subthema `belastingstelsel-lastendruk`**

2. **`kader.json`, `belastingstelsel-lastendruk` > `werkenden-armoederisico`, veld `uitkomstdoelen` (D4): het subdoel meet geen toegang (H11.20).**
   - D4 is "toegang tot onderwijs, zorg, wonen en werk, ongeacht achtergrond". Het armoederisico van werkenden meet het inkomen van mensen die al werken. Het meet niet of iemand toegang tot werk heeft.
   - Gevolg via H11.6: in dit subthema telt geen enkel neveneffect op D4. Een belastingmaatregel die de drempel naar werk verlaagt of verhoogt (tweede verdiener, lage lonen, zelfstandigen) valt daarmee buiten de pakketkeuze. Het is dezelfde constructie als blokkerend punt 1 in Wonen ronde 2.
   - Herstel: haal D4 van dit subdoel (D1 blijft). Zie ook punt 3.

3. **`kader.json`, `belastingstelsel-lastendruk`, subdoelen als geheel: geen toegangssubdoel en geen kennislacune (H11.21).**
   - Het enige subdoel dat meetelt, meet alleen mensen die werken. Mensen die buiten het werk staan komen in dit subthema niet voor, terwijl H11.21 dan een toegangssubdoel voor "wie er nog buiten staat" vraagt, of een kennislacune met extra strikte toepassing van H11.20.
   - Praktisch effect: een lastenverlichting op arbeid heeft op de enige scorende indicator nauwelijks een uitwerking, maar kost wel punten op het kosten-subdoel, en het neveneffect op werk is door punt 2 uitgesloten. Een verhoging van toeslagen of heffingskortingen komt wel terug in de indicator. Dat is een eenzijdigheid op indicatorniveau (controle 3). De lastendruk zelf staat terecht als context, maar daardoor is er nergens een tegenwicht.
   - Herstel (een van de twee): (a) voeg een toegangsindicator toe met een EU-reeks (bijvoorbeeld een participatiegraad of een armoederisico van de hele bevolking), of (b) leg een kennislacune vast en laat D4 weg zoals in punt 2.

4. **`kader.json`, `belastingstelsel-lastendruk` > `werkenden-armoederisico`, veld `basislijn` (2035 waarde 4,15): het midden ligt onder de laagste gemeten waarde (H11.23).**
   - De laagste waarde in 2016-2025 is 4,7 (2024). Het midden voor 2035 moet 4,7 zijn. Het midden voor 2030 (4,73) is wel goed.
   - Herstel: zie punt 1, zelfde regel. Pas de toelichting en `kader.md` §4 aan.

## Aandachtspunten voor de hoofdagent en de eigenaar (niet blokkerend voor deze ronde)

A. **H11.23 zegt niet welke bovengrens de band heeft zonder breuk.** H11.16 noemt "de onbegrensde trend en geen verandering" als band. Paragraaf 4.3 noemt "trend x 1,5". Het kader gebruikt 1,5 x bij trends zonder breuk en 1,0 x bij een breuk. Dat is verdedigbaar. Leg het één keer vast in de methodiek, zodat alle thema's hetzelfde doen.

B. **Standaardeenheid `%` in het rekenmodel.** `lib/rekenmodel/subthema.ts` (`binnenBereik`) past het standaardbereik 0-100 alleen toe als `eenheid` gelijk is aan `"%"`. In dit kader, en ook in Wonen, staat de eenheid als "% van de bevolking 20-64 jaar" en dergelijke. Het fysieke bereik wordt daardoor niet afgedwongen, tenzij `bereik` wordt ingevuld. In dit kader is er geen overschrijding (de hoogste bandwaarde is 93,02), dus het is hier niet blokkerend. Los het in code op (bijvoorbeeld `startsWith("%")`) of vul `bereik` in.

C. **Verzadiging van de uitgewerkte indicatoren.** NL staat bij werkgelegenheid 20-64 boven P90 (83,4 tegenover 82,24) en bij het armoederisico van werkenden tussen P10 en P25. "Nu" is 100 respectievelijk ongeveer 91. Met een begrensd midden (punt 1) blijft ook de basislijn op 100. De getoonde score kan dan niet stijgen. Dat is volgens H11.15 toegestaan, want de pakketkeuze rekent onbegrensd door. Maar laag 1 meldt dan "bij de Europese top" zonder onderscheidend vermogen. Het is nuttig dat de eigenaar dit weet voordat dit thema wordt gepubliceerd.

## Verbeterpunten (niet blokkerend)

1. **`werkgelegenheid-20-64.uitkomstdoelen`** bevat D4. De totale werkgelegenheidsgraad meet geen "gelijke kansen" (H11.20). Het heeft nu geen gevolg, want `werkgelegenheid-laagopgeleid` meet D4 wel, maar haal D4 toch weg.
2. **Definitie-asymmetrie werkgelegenheid** (les 7). De graad telt personen, niet uren. Nederland heeft veel deeltijdwerk: in 85264NED (2025) werken 4.782 van 9.833 duizend werkzamen in deeltijd, kolommen `Deeltijd_12` en `WerkzameBeroepsbevolking_3`. Een indicator in uren zou Nederland lager plaatsen. Dat is precies het politieke debat (meer uren werken). Benoem het in `toelichting`.
3. **Twee subdoelen meten dezelfde grootheid** (`werkgelegenheid-20-64` en `werkgelegenheid-laagopgeleid`). Het subthema heeft dan twee scorende subdoelen die allebei de werkgelegenheid meten, en geen subdoel voor de kwaliteit of zekerheid van werk (het tijdelijke aandeel is context, terecht). De overlap staat in `toelichting`. Benoem ook dat het subthemagewicht daardoor naar werkgelegenheid neigt.
4. **`politiekDoel` is leeg, maar het Nederlandse doel is af te leiden uit dezelfde bron.** EMCO-tabel 1 (ECO-004), rij NL: +1,0 ten opzichte van het nationale doel en +4,5 tussen nationaal doel en EU-doel. Beide kolommen geven 82,5% (78 + 4,5 en 83,5 min 1,0). Ik heb de tabel geopend en de kolomkoppen nagelezen. Voeg 82,5 toe als markering, met die afleiding, of laat de lacune KL-ECO-001 staan met deze aanwijzing.
5. **Peiljaar armoederisico.** In EU-SILC verwijst het inkomen in de enquête van 2025 naar het kalenderjaar ervoor. Ik heb dit niet uit een geopende bron bevestigd. Voeg bij `werkenden-armoederisico` toe wat het inkomensjaar is, zodat "NL 2025" niet als de situatie van 2025 wordt gelezen.
6. **Lastendruk (context): pensioenpremies.** Premies voor verplichte pensioenfondsen zitten niet in de sector overheid (S13). Daardoor ligt Nederland lager dan landen met een omslagstelsel. De toelichting noemt alleen "premies". Benoem dit expliciet (les 7), ook al telt de indicator niet mee.
7. **Kwetsbaarheid is toetsbaar.** `kwetsbaar: false` wordt nu "een keuze bij ontbrekende data" genoemd. 86127NED (dezelfde tabel als ECO-022) bevat het armoedeaandeel per socio-economische categorie en per leeftijd. Voor 2024 (voorlopig) is dat 1,7% bij werknemers, 3,9% bij zelfstandigen, 9,5% bij ontvangers van een werkloosheidsuitkering, 21,6% bij ontvangers van een sociale voorziening, 5,4% bij arbeidsongeschikten, 2,9% bij 0-14 jaar en 1,4% bij 75-84 jaar. Geen groep komt boven de helft, dus `false` blijkt juist. Vervang de woorden "keuze bij ontbrekende data" door deze bevinding, met bron.
8. **Groepsindeling arbeidspositie.** De groep `niet-beroepsbevolking` (3.197.000) mengt studenten, arbeidsongeschikten, uitkeringsontvangers en gepensioneerden van 65-74 jaar. Het kader zegt dat zelf. Een groepseffect "-" of "+" is daardoor niet te lezen. Voor het subthema Pensioenen en voor belastingmaatregelen die ouderen raken ontbreekt een eigen groep van gepensioneerden. Dezelfde 86127NED geeft de indeling naar inkomensbron (werknemer, zelfstandige, uitkering, pensioen, student). Overweeg die voor de inventaris van Pensioenen en Belastingstelsel.
9. **`rest-15-74` (205.443) is een rekenverschil**, geen groep. Het kader benoemt dat (KL-ECO-005). Het mengt peildata (gemiddelde 2025 en 1 januari 2026). Acceptabel zolang de rest in het rekenmodel geen groepseffect krijgt.
10. **Inkomensindeling** dekt 8.318.600 huishoudens (83932NED), niet de 8.474.674 uit ECO-018. Zo'n 156.000 huishoudens (1,8%) vallen buiten laag, midden en hoog. Het kader noemt het verschil, maar niet de oorzaak of dat het buiten de indeling valt. Zet dat in een kennislacune.
11. **Richting werkenden-armoederisico.** ECO-003 gaat over armoede of sociale uitsluiting in de hele bevolking. De richting "lager is beter" is voor dit subdoel daarmee gedragen, maar de bron is indirect. Het kader zegt dat zelf. Acceptabel.
12. **Drie voorlopige subthema's** hebben `richtingOnderbouwing.soort: "consensus"` zonder bron (`administratieve-lasten-ondernemers`, en de drie kosten-subdoelen met verwijzing naar de methodiek). Voor de kosten-subdoelen is dat goed. Voor `administratieve-lasten-ondernemers` moet er een bron zijn voordat het subthema ter goedkeuring komt (zelfde punt als Wonen verbeterpunt 5).
13. **Thema als geheel.** Drie van de vijf subthema's hebben geen schaal en geen basislijn. Het thema kan pas worden gepubliceerd als het themagemiddelde (H4.3) op voldoende subthema's rust. Dat hoeft nu niet te worden besloten, maar wel voordat de themascore wordt getoond. In de richting: Eurostat heeft EU-27-reeksen voor arbeidsproductiviteit, vervangingsratio en inkomen van zelfstandigen. De zin "geen EU-27-reeks geopend" is dus een kwestie van werk, niet van beschikbaarheid. Ik heb dat niet zelf nagegaan.

## Gecontroleerde claims

Opnieuw opgehaald via de Eurostat-API (lfsi_emp_a, lfsa_ergaed, lfsi_pt_a, sdg_01_41, gov_10a_taxag) en de CBS-API (85264NED, 71486ned, 83932NED, 86127NED) op 2026-10-31. Bronteksten geopend: ECO-003, ECO-004 (EMCO-rapport), ECO-008 en ECO-011.

| # | Claim | Resultaat |
|---|---|---|
| 1 | Schaal werkgelegenheid 20-64, EU-27, 2025: 71,84 / 74,90 / 81,10 / 82,24 (27 landen, ES en FR vlag d) | Klopt (lineaire interpolatie, positie (n-1) x p) |
| 2 | Schaal ISCED 0-2: 44,80 / 49,30 / 61,30 / 69,66 | Klopt |
| 3 | Schaal tijdelijk: 2,50 / 5,15 / 13,05 / 14,84; NL 22,3 is de hoogste waarde | Klopt (PL 15,2 is de op een na hoogste) |
| 4 | Schaal armoederisico werkenden: 4,82 / 6,20 / 9,35 / 10,44; vlaggen SK en LU b, LT p | Klopt, vlaggen gelijk |
| 5 | Schaal lastendruk S13: 30,28 / 35,20 / 41,70 / 43,86; vlaggen BE en DE p | Klopt |
| 6 | NL-reeks werkgelegenheid 2016-2025 en helling +0,641212; onbegrensd 86,61 en 89,81; 1,5 x 88,21 en 93,02 | Rekenkundig klopt. Midden niet begrensd: blokkerend punt 1 |
| 7 | Geen breukvlag op de totale NL-reeks, wel CBS-herberekening 2013-2020 (ECO-014) | Klopt (geen vlag in Eurostat). Niet inkorten is verdedigbaar omdat CBS de reeks heeft gelijkgetrokken |
| 8 | ISCED 0-2: vlag b op 2019 en 2021; reeks 2021-2025 = 66,7 / 68,1 / 69,7 / 69,0 / 68,5; helling +0,45; midden 69,7; band 68,5 tot 70,75 en 73,0 | Klopt. H11.12 en H11.16 juist toegepast; de sprong 62,9 naar 66,7 in 2021 bevestigt de breuk |
| 9 | Armoederisico NL: b op 2016, reeks 5,6...5,3, helling -0,114545; 2030 4,73 en 2035 4,15 | Rekenkundig klopt. 2035 ligt onder het gemeten minimum 4,7: blokkerend punt 4 |
| 10 | Tijdelijk NL helling -0,443636; 20,08 en 17,86 | Rekenkundig klopt; onder het minimum 22,3, zie punt 1 |
| 11 | Lastendruk NL helling +0,033939; 39,47 en 39,64 | Klopt; binnen het gemeten bereik 38,2 tot 39,7 |
| 12 | ECO-003: "At least 78.00 %" en "At least 15.00 million fewer people" | Staat op de pagina. Draagt de richting (consensus) voor werkgelegenheid; voor armoederisico werkenden indirect (verbeterpunt 11) |
| 13 | ECO-004: zeven lidstaten voorbij het nationale doel, spelling "Chechia"; tabel 1 NL 7,7 / 5,5 / 1,0 / 4,5 | Klopt; kolomkoppen zoals het kader ze noemt. Afleiding van 82,5%: verbeterpunt 4 |
| 14 | ECO-008: definitie 60% van de mediaan | Klopt |
| 15 | ECO-011: 40,7% EU in 2025 is S13 plus EU-instellingen, S13 alleen 40,5 (ECO-010) | Klopt voor 40,7 (artikeltekst gelezen). 40,5 niet apart nagelopen |
| 16 | Groepen 85264NED 2025: 8.290 / 1.543 / 396 / 3.197 duizend, som 13.426 | Klopt (ook zzp 1.200, met personeel 318, meewerkend 25) |
| 17 | Huishoudens 71486ned: 8.474.674 | Klopt |
| 18 | Inkomen 83932NED: 10%-groep 831,9 duizend, totaal 8.318,6 duizend | Klopt; zie verbeterpunt 10 |
| 19 | Kinderen 0-14 en 75-plus, restgroep 205.443 | Rekenkundig consistent met de bevolking van 1 januari 2026; niet apart uit 7461bev nagelopen |
| 20 | `kwetsbaar: false` voor alle groepen | Blijkt juist uit 86127NED (verbeterpunt 7), maar de onderbouwing in het kader is "keuze" en niet "bevinding" |
| 21 | Dubbeltelling en overlap werkgelegenheid totaal en laagopgeleid | Benoemd in `toelichting`, geen overlapfactor nodig in de kaderfase |
| 22 | Formaat: bronnen-ID's bestaan, 22 bronnen met alle verplichte velden, 45 citaatverwijzingen | Klopt; ECO-013 en ECO-016 staan alleen in `kader.md` |

Niet van toepassing in de kaderfase: kwadranten, steelman, spiegelrun, blind scoren en publiekstekst. Eenzijdigheid is getoetst op het niveau van indicatoren, uitkomstdoel-labels en de verdeling van context tegenover scorende subdoelen. Over de twee politieke kanten: het tijdelijke aandeel (zekerheid) en de lastendruk (belasting) zijn beide terecht context, en de werkgelegenheid en het armoederisico zijn beide scorend. Die verdeling is evenwichtig. Het probleem zit in het tweede subthema (punt 3), waar alleen de verdelingskant scoort.

## Verslag aan de hoofdagent

Kader afgekeurd in ronde 1. Cijfers, percentielen, breuken en citaten kloppen. De fouten zitten in de toepassing van de nieuwste H11-punten.

- `arbeidsmarkt-flexwerk`: afgekeurd op één punt. De basislijn begrenst het midden niet (H11.23): werkgelegenheid 83,5 in plaats van 86,61 en 89,81; tijdelijk 22,3.
- `belastingstelsel-lastendruk`: afgekeurd op drie punten. D4 op het armoederisico van werkenden (H11.20), geen toegangssubdoel of lacune (H11.21), midden 2035 onder het gemeten minimum (H11.23).
- Drie voorlopige subthema's blijven concept.
- Voor de eigenaar: leg de bovengrens van de band zonder breuk vast (aandachtspunt A) en maak de bereikregel in het rekenmodel sluitend (aandachtspunt B).
