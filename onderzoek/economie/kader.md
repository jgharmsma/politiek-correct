# Kader Economie, werk en belastingen (versie 1)

Peildatum: 2026-10-31. Bronnen gecontroleerd: 2026-10-31. Status: concept.
Methode: `docs/methodiek.md` v1.1, hoofdstuk 4 en 5.4, met H11 punten 11 tot en met 19. Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (ECO-001 tot en met ECO-022).

## Samenvatting per subthema

| Subthema | Volledigheid | Wat er ligt |
|---|---|---|
| `arbeidsmarkt-flexwerk` | uitgewerkt, klaar om te toetsen | werkgelegenheid 20-64 (doel), werkgelegenheid laagopgeleid (verdeling, reeksbreuk 2021), aandeel tijdelijk (context), kosten. Geen vrijheid-indicator die meetelt (KL-ECO-002). |
| `belastingstelsel-lastendruk` | uitgewerkt op de scorebare indicator | armoederisico van werkenden (verdeling), lastendruk als percentage bbp (context, richting omstreden), regeldruk (context, leeg, KL-ECO-003), kosten. |
| `ondernemerschap-regeldruk` | voorlopig, kennislacune | alleen de plek van verdeling, vrijheid en kosten. Geen schaal en geen basislijn (KL-ECO-006). |
| `pensioenen` | voorlopig, kennislacune | aanvullend pensioen, niet de AOW. Vervangingsratio is context zonder waarde (KL-ECO-007). |
| `concurrentiepositie` | voorlopig, kennislacune | productiviteit en loonaandeel zijn niet ingevuld en de richting is niet bevroren (KL-ECO-008). |

De vijf startsubthema's uit methodiek H3 zijn niet samengevoegd. Twee zijn doorgerekend. Drie blijven concept met voorlopige definities (H11.17).

## 1. Keuzes

- Belastingdruk telt niet mee als doel. Methodiek 4.2 noemt de hoogte van de belastingdruk als voorbeeld van een omstreden richting. De indicator staat er wel, als context.
- Het scorebare verdelingsdoel bij belastingen is het armoederisico van werkenden. Dat is een uitkomst van loon, uren, huishoudsamenstelling en het belasting- en toeslagenstelsel. Het is niet alleen een belastingtarief.
- Pensioenen in dit thema is het aanvullend pensioen. De AOW hoort bij bestaanszekerheid.
- De werkloosheidsgraad van laagopgeleiden is niet gebruikt. Die kan dalen als mensen de beroepsbevolking verlaten. De werkgelegenheidsgraad deelt door de bevolking van die onderwijsgroep.
- Geen planbureauprognose tot 2030 of 2035 is in deze run geopend. De basislijn is de standaardtrend (KL-ECO-012).

## 2. Schaal en basislijn

P10, P25, P75 en P90 zijn percentielen van de ruwe landwaarden, met lineaire interpolatie: positie = (n-1) x p, zoals Excel PERCENTILE.INC. Bij 27 landen is de positie voor P10 gelijk aan 2,6. In `kader.json` is p10 het kleinste getal. Bij lager-beter geeft het rekenmodel 100 punten bij p10.

Zonder breuk: helling is kleinste kwadraten over de laatste 10 meetjaren, start op de laatste meting. De band loopt van geen verandering tot helling x 1,5 (methodiek 4.3 en H11.11).

Met een breuk in de laatste 10 jaar telt alleen de periode vanaf de laatste breukvlag. Vijf meetjaren: standaardtrend, midden niet voorbij de laagste of hoogste waarde in die periode, band is de onbegrensde trend tot geen verandering (H11.12 en H11.16). Een vlag op het eerste jaar van een venster van 10 jaar kort de reeks niet in, zoals bij wonen.

Getoonde scores liggen tussen 0 en 100. De pakketkeuze rekent door buiten die grenzen (H11.15).

## 3. Arbeidsmarkt en flexwerk

Dit subthema is uitgewerkt. Status blijft concept tot de toetser goedkeurt.

### Werkgelegenheid 20-64 jaar (doel)

Eurostat, aandeel werkzame personen in de bevolking van 20 tot 64 jaar (ECO-001, ECO-002). NL 2025: 83,4%. EU-27: P10 71,84, P25 74,90, P75 81,10, P90 82,24. NL ligt boven P90, na Malta (83,6).

Richting hoger is beter: het actieplan van de Europese pijler wil dat in 2030 minstens 78% van de 20-64-jarigen in de Unie werkt (ECO-003). Dat 78%-doel geldt voor de Unie, niet als Nederlandse norm. `politiekDoel` is daarom leeg. EMCO meldt dat Nederland in 2024 het eigen nationale doel al voorbij was (ECO-004). In tabel 1 is het verschil met dat doel +1,0 procentpunt. Het doelpercentage zelf staat er niet (KL-ECO-001).

Reeks NL 2016-2025, zonder breukvlag: 77,9 / 78,9 / 80,0 / 81,0 / 80,8 / 81,7 / 82,9 / 83,5 / 83,5 / 83,4. Helling +0,641212 procentpunt per jaar. Basislijn 2030: 86,61 (83,4 tot 88,21). Basislijn 2035: 89,81 (83,4 tot 93,02). Beide middens liggen boven P90. De getoonde score is 100. De pakketkeuze niet (H11.15).

CBS schrijft dat de EBB in 2021 is gewijzigd en dat de kerncijfers over 2013-2020 zijn herberekend om aan te sluiten (ECO-014). Eurostat zet op deze reeks geen vlag b. De reeks is daarom niet ingekort. De CBS-nettoarbeidsparticipatie van 15 tot 75 jaar is 73,2% in 2025. Dat is een andere leeftijd en geen subdoel.

ES en FR hebben in 2025 vlag d (definition differs). Ze blijven in de percentielen.

### Werkgelegenheid laagopgeleid (verdeling)

Zelfde soort graad, alleen voor ISCED 0-2, 20-64 jaar (ECO-005). NL 2025: 68,5%. P10 44,80, P25 49,30, P75 61,30, P90 69,66. NL ligt net onder P90.

Eurostat zet vlag b op 2019 en op 2021. De laatste breuk is 2021. De reeks daarna is 66,7 / 68,1 / 69,7 / 69,0 / 68,5. Dat zijn vijf jaren, dus de standaardtrend met een begrensd midden (H11.16). Helling +0,45 per jaar. Onbegrensd: 70,75 in 2030 en 73,0 in 2035. Het midden stopt op de hoogste meting, 69,7. De band loopt van 68,5 (geen verandering) tot die onbegrensde trend. CBS zegt dat bij een uitsplitsing naar persoonskenmerken verschillen tussen 2020 en 2021 kunnen blijven, ook al zijn de kerncijfers gelijkgetrokken (ECO-014). Dat past bij deze breuk.

69,7 ligt net boven P90 (69,66). De getoonde score loopt dan tegen 100 aan (H11.15).

Samenstelling: als mensen een hoger diploma halen, verandert wie er in ISCED 0-2 overblijft. De graad kan dan bewegen zonder dat dezelfde personen een andere kans op werk hebben (KL-ECO-010). De groep is een deel van de 20-64-jarigen. Een effect op de totale graad overlapt dus vaak met een effect op deze graad.

### Aandeel tijdelijk (context)

Werknemers met een tijdelijk contract, percentage van de werknemers van 20 tot 64 jaar (ECO-006). NL 2025: 22,3%. Dat is de hoogste waarde van de EU-27. P10 2,50, P90 14,84. Er is geen geopende bron die zegt dat een hoger of lager aandeel beter is. Het subdoel telt niet mee. D5 blijft via de vrijheidscheck. Een meting van administratieve lasten bij gelijk doelbereik is niet gevonden (KL-ECO-002).

Ter informatie, geen score: reeks 2016-2025 zonder breukvlag, helling -0,443636 per jaar. Basislijn 2030: 20,08 (18,97 tot 22,3). Basislijn 2035: 17,86 (15,65 tot 22,3).

CBS telt in 2025 2.688 duizend werknemers met een flexibele arbeidsrelatie op 8.290 duizend werknemers van 15 tot 75 jaar, dus 32,4% (ECO-012). Dat is een andere definitie. Niet als dezelfde indicator gebruiken (KL-ECO-011).

### Kosten

Netto budgettaire last per huishouden. Geen euroreeks. Schaal volgens H11.1. Noemer: 8.474.674 huishoudens op 1 januari 2026 (ECO-018).

## 4. Belastingstelsel en lastendruk

De lastendruk als percentage van het bbp is context. Het armoederisico van werkenden is de scorebare verdeling.

### Armoederisico van werkenden (verdeling)

Eurostat, werkenden van 18 jaar of ouder (ECO-007). De armoedegrens is 60% van de nationale mediaan van het gestandaardiseerd besteedbaar inkomen na sociale overdrachten (ECO-008). NL 2025: 5,3%. P10 4,82, P25 6,20, P75 9,35, P90 10,44.

Richting lager is beter: het actieplan wil in 2030 minstens 15 miljoen mensen minder in armoede of sociale uitsluiting (ECO-003). Dat doel gaat over de hele bevolking, niet over een percentage werkenden. `politiekDoel` blijft leeg.

Reeks 2016-2025: 5,6 (vlag b) / 6,1 / 6,1 / 5,5 / 5,6 / 5,2 / 5,0 / 5,2 / 4,7 / 5,3. De vlag staat op het eerste jaar van het venster. Daarna is er geen breuk. Helling -0,114545 procentpunt per jaar. Basislijn 2030: 4,73 (4,44 tot 5,3). Basislijn 2035: 4,15 (3,58 tot 5,3). Beide middens liggen onder P10. De getoonde score loopt tegen 100 aan (H11.15).

De 60%-grens is niet het eerste kwintiel (H11.18). Lonen, uren en huishoudsamenstelling bewegen de indicator ook. SK en LU hebben in 2025 vlag b, LT vlag p. Ze blijven in de percentielen.

### Lastendruk (context)

Ontvangsten van belastingen en sociale premies van de overheid (S13), inclusief toegerekende premies, na aftrek van niet-inbare bedragen, als percentage van het bbp (ECO-009). NL 2025: 39,3%. P10 30,28, P25 35,20, P75 41,70, P90 43,86. NL zit tussen P25 en P75. De richting is omstreden. Het subdoel telt niet mee.

Statistics Explained noemt voor de EU in 2025 40,7% (ECO-011). In de dataset is 40,7 de sector overheid plus EU-instellingen (S13_S212). Alleen de overheid is 40,5 (ECO-010). Deze indicator gebruikt S13, de nationale overheid. Premies zitten erin. Een land met hoge premies staat hoger dan een land dat meer via belastingen op producten heft.

Reeks NL 2016-2025 zonder breuk: helling +0,033939 per jaar. Basislijn 2030: 39,47 (39,3 tot 39,55). Basislijn 2035: 39,64 (39,3 tot 39,81). Alleen ter informatie.

DE en BE hebben in 2025 vlag p. Ze blijven in de percentielen.

### Regeldruk (context, leeg)

Administratieve lasten van aangifte en afdracht bij gelijk doelbereik zijn niet gemeten (KL-ECO-003). H11.14 laat zo'n indicator meetellen als de meting er is. Tot die tijd is dit context, zonder D5, zodat de vrijheidscheck blijft gelden.

### Kosten

Zelfde regel als bij arbeidsmarkt. Een belastingmaatregel kan de netto last verlagen. D1 en D8 op het kosten-subdoel sluiten neveneffecten niet uit (H11.19).

## 5. Drie voorlopige subthema's

**Ondernemerschap en regeldruk.** Verdeling (inkomen van zelfstandigen) en vrijheid (administratieve lasten bij gelijk doelbereik) hebben geen reeks. Een telling van vergunningen of verboden zou context zijn, geen vrijheid-score. Kosten-subdoel staat er wel. KL-ECO-006.

**Pensioenen.** Bedoeld is het aanvullend pensioen. De AOW blijft bij bestaanszekerheid. De vervangingsratio is context, omdat een hogere uitkering geen breed gedragen richting is naast de premie en de last voor later. Geen cijfers geopend. KL-ECO-007.

**Concurrentiepositie.** Arbeidsproductiviteit en een verdelingsindicator (voorlopig het loonaandeel) hebben geen schaal en geen bevroren richting. KL-ECO-008.

## 6. Groepen en inkomen

Dimensie arbeidspositie. De som is de bevolking op 1 januari 2026: 18.130.208 (ECO-015). De arbeidsgroepen zijn het jaargemiddelde 2025 van mensen van 15 tot 75 jaar buiten instellingen, afgerond op duizendtallen (ECO-012, ECO-013, ECO-014).

| Groep | Personen | Bron |
|---|---|---|
| werknemers | 8.290.000 | 85264NED, 2025 |
| zelfstandigen, inclusief zzp en meewerkenden | 1.543.000 | 85264NED. zzp 1.200.000, met personeel 318.000, meewerkend 25.000 |
| werklozen | 396.000 | 85264NED |
| niet-beroepsbevolking 15 tot 75 jaar | 3.197.000 | 85264NED |
| kinderen 0 tot en met 14 jaar | 2.683.698 | 7461bev, 1 januari 2026 |
| 75 jaar of ouder | 1.815.067 | 7461bev |
| rest 15-74 jaar | 205.443 | verschil |

Controle leeftijd: 2.683.698 + 13.631.443 + 1.815.067 = 18.130.208. De 13.631.443 is de bevolking van 15 tot en met 74 jaar. Daarvan zit 13.426.000 in de EBB-groepen. Het verschil is de rest van 205.443. Die rest is geen sociale groep. Er zitten onder meer mensen in instellingen van 15 tot 74 jaar in, plus het verschil tussen 1 januari 2026 en het gemiddelde van 2025, plus de afronding op duizendtallen. Personen in institutionele huishoudens zijn 335 duizend op 1 januari 2026 (ECO-015, ECO-016, eenheid x 1 000). Dat is niet gelijk aan de rest, omdat kinderen en 75-plussers in instellingen al in hun leeftijdsgroep zitten.

Niet aangetoond dat ieder mens op één peildatum in precies één groep valt (KL-ECO-005). "15 tot 75 jaar" is hier gelijk gesteld aan leeftijd 15 tot en met 74. Werknemers van 75 jaar of ouder vallen in de groep 75-plus, niet bij de werknemers.

Geen groep is kwetsbaar gezet. Het aandeel onder de CBS-armoedegrens (ECO-022, methode CBS/SCP/Nibud) is voor deze groepen niet geopend. `kwetsbaar: false` is een keuze bij ontbrekende data (KL-ECO-004). Werklozen zijn niet per definitie zonder buffer. De harde regel voor de laagste inkomensgroep regelt het rekenmodel apart (H11.13 en H11.18).

Inkomen, 2025 voorlopig, besteedbaar huishoudinkomen (ECO-019, ECO-020, ECO-021). Elke 10%-groep telt 831,9 duizend huishoudens. Laag 1.663.800, midden 4.991.400, hoog 1.663.800. Het totaal in de tabel is 8.318.600. Tien keer 831,9 duizend is 8.319.000. Het verschil van 400 komt door afronding. Dit is niet de 8.474.674 huishoudens van 1 januari 2026 en niet de bevolking van 18.130.208.

## 7. EU-27 in 2025

Bron: Eurostat API, geraadpleegd 2026-10-31. Vlag d: definition differs. Vlag b: breuk. Vlag p: voorlopig.

- **Werkgelegenheid 20-64 (ECO-001):** IT 67.6, RO 69.0, EL 71.0, ES 72.4 d, BE 72.8, LU 73.6, HR 74.4, FR 75.4 d, FI 76.3, BG 77.0, AT 77.6, SK 78.1, LV 78.2, SI 78.3, PL 78.8, PT 79.6, DK 79.8, LT 80.0, IE 80.2, DE 81.1, HU 81.1, CY 81.3, EE 81.7, SE 81.8, CZ 82.9, NL 83.4, MT 83.6.
- **Werkgelegenheid ISCED 0-2 (ECO-005):** SK 33.0, HR 42.0, RO 43.0, BG 46.0, BE 46.7, PL 46.8, FI 47.9, LT 50.7, FR 53.1 d, LU 53.9, IE 54.9, SI 54.9, IT 55.6, AT 57.9, LV 58.8, CZ 59.3, EL 59.3, SE 59.7, HU 59.9, DK 60.1, DE 62.5, ES 62.7 d, EE 63.0, NL 68.5, PT 71.4, CY 71.9, MT 72.8.
- **Tijdelijk contract, context (ECO-006):** LT 1.7, RO 1.8, BG 2.5, LV 2.5, EE 2.9, SK 3.6, HU 4.3, AT 6.0, IE 6.4, CZ 7.1, HR 8.1, LU 8.8, SI 8.8, MT 9.0, BE 9.2, EL 9.3, DE 9.8, SE 10.5, DK 11.1, FI 12.8, IT 13.3, FR 13.6 d, CY 14.5, PT 14.8, ES 14.9 d, PL 15.2, NL 22.3.
- **Armoederisico werkenden (ECO-007):** FI 3.1, CZ 4.0, BE 4.1, NL 5.3, SI 5.6, IE 5.7, DK 5.9, SK 6.5 b, CY 6.8, DE 6.8, SE 7.1, HR 7.9, HU 8.1, LT 8.4 p, PL 8.4, PT 8.6, FR 8.7, LV 8.7, AT 8.9, MT 9.2, LU 9.5 b, EL 9.9, EE 10.1, IT 10.2, RO 10.8, ES 11.2, BG 11.5.
- **Lastendruk S13, context (ECO-009):** IE 22.6, RO 29.2, MT 30.1, BG 30.4, LT 33.6, LV 34.1, CZ 35.1, HU 35.3, SK 36.0, CY 36.1, EE 36.5, PT 37.0, PL 37.5, ES 38.0, HR 38.8, SI 38.9, NL 39.3, SE 41.1, EL 41.2, DE 41.3 p, LU 42.1, FI 42.4, IT 42.9, AT 43.7, BE 44.1 p, DK 45.0, FR 45.9.

## 8. Twijfels

- Het Nederlandse werkgelegenheidsdoel is niet als percentage geciteerd. Afleiden uit 83,5 min 1,0 is niet als politiek doel opgenomen.
- De basislijn loopt bij werkgelegenheid door tot 89,8 in 2035. Dat is een rekenregel, geen verwachting van het CPB. Boven P90 blijft de getoonde score op 100 steken.
- De groepsindeling mixt 2025 en 1 januari 2026. De restgroep vangt dat op, maar is geen groep mensen.
- Kwetsbaarheid is niet getoetst. Alle vlaggen staan op false als keuze, niet als uitkomst.
- Ondernemerschap, pensioenen en concurrentiepositie zijn bewust niet half ingevuld.
