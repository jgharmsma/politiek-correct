# Kader Economie, werk en belastingen (versie 1)

Peildatum: 2026-10-31. Bronnen gecontroleerd: 2026-10-31. Status thema: concept. Subthema `belastingstelsel-lastendruk`: goedgekeurd.
Methode: `docs/methodiek.md` v1.4, hoofdstuk 4, 5.4 en H11. Deze herstelronde past H11.30 (geen dubbele populatie) en H11.32 (restgroep) toe. Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (ECO-001 tot en met ECO-049).

## Samenvatting per subthema

| Subthema | Volledigheid | Wat er ligt |
|---|---|---|
| `arbeidsmarkt-flexwerk` | uitgewerkt, concept | werkgelegenheid 20-64 (context, H11.30, midden begrensd op 83,5), werkgelegenheid laagopgeleid (verdeling, reeksbreuk 2021, band x 1,5), aandeel tijdelijk (context, midden 22,3), kosten. Geen vrijheid-indicator die meetelt (KL-ECO-002). |
| `belastingstelsel-lastendruk` | uitgewerkt, goedgekeurd | armoederisico van werkenden (verdeling, D1, midden 2035 begrensd op 4,7), armoederisico van niet-werkenden (doel, H11.21), lastendruk (context), regeldruk (context, leeg, KL-ECO-003), kosten. |
| `ondernemerschap-regeldruk` | voorlopig, concept | alleen de plek van verdeling, vrijheid en kosten. Geen schaal en geen basislijn (KL-ECO-006). |
| `pensioenen` | voorlopig, concept | aanvullend pensioen, niet de AOW. Vervangingsratio is context zonder waarde (KL-ECO-007). |
| `concurrentiepositie` | voorlopig, concept | productiviteit en loonaandeel zijn niet ingevuld en de richting is niet bevroren (KL-ECO-008). |

De vijf startsubthema's uit methodiek H3 zijn niet samengevoegd. Twee zijn doorgerekend. Drie blijven concept met voorlopige definities (H11.17). Het thema en arbeidsmarkt staan op concept. Belastingstelsel blijft goedgekeurd. In de toelichting van het armoederisico van niet-werkenden staat nu dat de werkgelegenheidsgraad 20-64 bij arbeidsmarkt context is. Indicatoren, schalen en rollen van dat subthema zijn gelijk gebleven.

## 1. Keuzes

- Belastingdruk telt niet mee als doel. Methodiek 4.2 noemt de hoogte van de belastingdruk als voorbeeld van een omstreden richting. De quote is ook een middel (H11.24). De indicator staat er wel, als context.
- Het scorebare verdelingsdoel bij belastingen is het armoederisico van werkenden. Dat is een uitkomst van loon, uren, huishoudsamenstelling en het belasting- en toeslagenstelsel. Het meet geen toegang (H11.20). Mensen buiten het werk staan in een apart subdoel (H11.21).
- Pensioenen in dit thema is het aanvullend pensioen. De AOW hoort bij bestaanszekerheid.
- De werkloosheidsgraad van laagopgeleiden is niet gebruikt. Die kan dalen als mensen de beroepsbevolking verlaten. De werkgelegenheidsgraad deelt door de bevolking van die onderwijsgroep.
- De CPB-actualisatie tot en met 2030 (juli 2025, ECO-039) raamt werkgelegenheid in uren, niet deze graad. De basislijn blijft de standaardtrend (KL-ECO-012). H11.28 geldt pas als een prognose van de indicator zelf voor 2030 stopt voor 2035.

## 2. Schaal en basislijn

P10, P25, P75 en P90 zijn percentielen van de ruwe landwaarden van de EU-27, met lineaire interpolatie: positie = (n-1) x p, zoals Excel PERCENTILE.INC. Bij 27 landen is de positie voor P10 gelijk aan 2,6. In `kader.json` is p10 het kleinste getal. Bij lager-beter geeft het rekenmodel 100 punten bij p10. De landwaarden staan in paragraaf 7, met een URL die op het jaar en de eenheid filtert.

Helling is kleinste kwadraten over de laatste 10 meetjaren, of over de jaren na de laatste breuk als dat er minstens vijf zijn (H11.11, H11.12, H11.26). De trend start op de laatste meting.

H11.23 en H11.27, voor elke trend, met of zonder breuk: het midden stopt op de laagste of hoogste waarde in de gebruikte periode. De band loopt van geen verandering tot de onbegrensde trend maal 1,5, en blijft binnen het veld `bereik`. Voor percentages is dat 0 tot 100. Een euro per huishouden heeft geen gesloten bereik (`bereik` null): een last kan negatief zijn. Een vlag op het eerste jaar van een venster van 10 jaar kort de reeks niet in.

Getoonde scores liggen tussen 0 en 100. De pakketkeuze rekent door buiten die grenzen (H11.15). Uitkomstdoel-labels meten alleen wat de indicator direct meet (H11.20) en sluiten neveneffecten niet uit (H11.6).

## 3. Arbeidsmarkt en flexwerk

Dit subthema is uitgewerkt. Status: concept.

De werkgelegenheidsgraad deelt door de bevolking, dus wie geen werk heeft zit in de noemer. Bij de scorende graad van laagopgeleiden is dat de toegangskant voor die onderwijsgroep (H11.21). De totale graad 20-64 doet hetzelfde voor de hele leeftijdsgroep en telt niet mee (H11.30). Het aandeel tijdelijke contracten meet alleen werknemers en is context. De zekerheidskant van flexwerk scoort niet (KL-ECO-002).

### Werkgelegenheid 20-64 jaar (context, H11.30)

Eurostat, aandeel werkzame personen in de bevolking van 20 tot 64 jaar (ECO-030, ECO-002). NL 2025: 83,4%. EU-27: P10 71,84, P25 74,90, P75 81,10, P90 82,24. NL ligt boven P90, na Malta (83,6).

Richting hoger is beter: het actieplan van de Europese pijler wil dat in 2030 minstens 78% van de 20-64-jarigen in de Unie werkt (ECO-003). Dat is consensus, geen wet: de Nederlandse wet noemt deze graad niet (H11.25). De graad is context omdat hij de deelgroep ISCED 0-2 bevat (H11.30). Uitkomstdoelen zijn leeg (H11.6). De totale graad meet niet gelijke kansen. D1 en D4 blijven op de laagopgeleide graad (H11.20).

Markering: het nationale doel is 82,5%. EMCO-tabel 1 geeft voor NL 7,7 / 5,5 / 1,0 / 4,5 (ECO-004). Dan is 78 + 5,5 = 83,5 en 83,5 min 1,0 = 82,5. Ook 78 + 4,5 = 82,5. Het getal 82,5 staat niet letterlijk in het rapport (KL-ECO-001). Het rapport noemt het een doel van de lidstaat.

Reeks NL 2016-2025, zonder breukvlag: 77,9 / 78,9 / 80,0 / 81,0 / 80,8 / 81,7 / 82,9 / 83,5 / 83,5 / 83,4. Helling +0,641212 procentpunt per jaar. De onbegrensde trend is 86,61 in 2030 en 89,81 in 2035. De hoogste gemeten waarde is 83,5. H11.23: het midden is 83,5 in 2030 en in 2035. De band loopt van 83,4 (geen verandering) tot 88,21 en 93,02 (helling x 1,5). De positie op de schaal is 100. Het subdoel telt niet mee in de score.

Definitie-asymmetrie: de graad telt personen, niet uren. In 2025 werken 4.782 van 9.833 duizend werkzamen in deeltijd (ECO-012, kolommen `Deeltijd_12` en `WerkzameBeroepsbevolking_3`), dus 48,6%. Een maat in uren zou Nederland lager plaatsen.

CBS schrijft dat de EBB in 2021 is gewijzigd en dat de kerncijfers over 2013-2020 zijn herberekend (ECO-014). Eurostat zet op deze reeks geen vlag b. De reeks is daarom niet ingekort. De CBS-nettoarbeidsparticipatie van 15 tot 75 jaar is 73,2% in 2025. Dat is een andere leeftijd en geen subdoel.

ES en FR hebben in 2025 vlag d. Ze blijven in de percentielen.

### Werkgelegenheid laagopgeleid (verdeling)

Zelfde soort graad, alleen voor ISCED 0-2, 20-64 jaar (ECO-031). NL 2025: 68,5%. P10 44,80, P25 49,30, P75 61,30, P90 69,66. NL ligt net onder P90. Uitkomstdoelen D1 en D4: de graad meet of deze onderwijsgroep werk heeft.

Eurostat zet vlag b op 2019 en op 2021. De laatste breuk is 2021. De reeks daarna is 66,7 / 68,1 / 69,7 / 69,0 / 68,5. Vijf jaren, dus de standaardtrend (H11.12). Helling +0,45 per jaar. Onbegrensd: 70,75 in 2030 en 73,0 in 2035. Het midden stopt op 69,7. H11.27: de band loopt van 68,5 tot 71,88 en van 68,5 tot 75,25 (helling x 1,5, niet x 1). CBS zegt dat bij een uitsplitsing naar persoonskenmerken verschillen tussen 2020 en 2021 kunnen blijven (ECO-014).

69,7 ligt net boven P90 (69,66). De getoonde score loopt dan tegen 100 aan (H11.15).

Samenstelling: als mensen een hoger diploma halen, verandert wie er in ISCED 0-2 overblijft (KL-ECO-010). H11.30: deze groep zit in de 20-64-jarigen en beide graden meten werk. De totaalgraad is daarom context. Deze graad blijft de scorende verdeling (methodiek 4.1). De noemer is alleen ISCED 0-2. Werk buiten die groep kan als neveneffect meetellen, omdat de totaalgraad geen uitkomstdoel heeft (H11.6, KL-ECO-016). Het subthema scoort op deze verdeling en op kosten.

### Aandeel tijdelijk (context)

Werknemers met een tijdelijk contract, percentage van de werknemers van 20 tot 64 jaar (ECO-032). NL 2025: 22,3%. Dat is de hoogste waarde van de EU-27. P10 2,50, P90 14,84. Geen geopende bron zegt dat een hoger of lager aandeel beter is. Een contractvorm is bovendien een middel (H11.24). Het subdoel telt niet mee. D5 blijft via de vrijheidscheck. Een meting van administratieve lasten bij gelijk doelbereik is niet gevonden (KL-ECO-002).

Ter informatie: reeks 2016-2025 zonder breukvlag, helling -0,443636 per jaar. Laagste meting 22,3. Midden 2030 en 2035: 22,3. Band: 18,97 tot 22,3 en 15,65 tot 22,3.

CBS telt in 2025 2.688 duizend werknemers met een flexibele arbeidsrelatie op 8.290 duizend werknemers van 15 tot 75 jaar, dus 32,4% (ECO-012). Andere definitie (KL-ECO-011).

### Kosten

Netto budgettaire last per huishouden. Geen euroreeks. Schaal volgens H11.1. Noemer: 8.474.674 huishoudens op 1 januari 2026 (ECO-018). `bereik` is null.

## 4. Belastingstelsel en lastendruk

De lastendruk als percentage van het bbp is context. Twee armoede-indicatoren scoren: werkenden en niet-werkenden. Ze meten verschillende groepen (H11.30).

### Armoederisico van werkenden (verdeling)

Eurostat, werkenden van 18 jaar of ouder (ECO-033). De armoedegrens is 60% van de nationale mediaan van het gestandaardiseerd besteedbaar inkomen na sociale overdrachten (ECO-008). NL 2025: 5,3%. P10 4,82, P25 6,20, P75 9,35, P90 10,44. Uitkomstdoel alleen D1 (H11.20).

EU-SILC: het inkomen hoort bij het kalenderjaar vóór de enquête (ECO-036). De waarde met tijd=2025 gaat over het inkomen van 2024.

Richting lager is beter, indirect, uit het doel van 15 miljoen mensen minder in armoede of sociale uitsluiting (ECO-003). Dat doel noemt dit percentage niet. `politiekDoel` blijft leeg.

Reeks 2016-2025: 5,6 (vlag b) / 6,1 / 6,1 / 5,5 / 5,6 / 5,2 / 5,0 / 5,2 / 4,7 / 5,3. De vlag staat op het eerste jaar van het venster. Helling -0,114545. Onbegrensd 4,73 en 4,15. Laagste meting 4,7 (2024). Midden 2030: 4,73. Midden 2035: 4,7. Band: 4,44 tot 5,3 en 3,58 tot 5,3. Beide middens liggen onder P10. De getoonde score loopt tegen 100 aan (H11.15).

De 60%-grens is niet het eerste kwintiel (H11.18). SK en LU hebben in 2025 vlag b, LT vlag p. Ze blijven in de percentielen.

### Armoederisico van niet-werkenden (doel, H11.21)

Eurostat ilc_li04, meest frequente activiteit geen werk (NEMP), 18 jaar of ouder, onder 60% van de mediaan (ECO-035). NL 2025: 26,3%. P10 17,12, P25 21,40, P75 28,95, P90 36,62. NL zit tussen P25 en P75. Uitkomstdoel alleen D1: dit meet inkomen, niet de toegang tot een baan. D4 blijft als neveneffect meetellen (H11.6).

De richting lager is beter is dezelfde indirecte lezing van het 15-miljoendoel als bij werkenden. Geen wet (H11.25).

Reeks 2016-2025: 20,5 (vlag b) / 21,8 / 22,6 / 23,4 / 23,3 / 26,9 / 28,4 / 23,3 / 21,7 / 26,3. Vlag alleen op 2016. Helling +0,446061. Gemeten bereik 20,5 tot 28,4. Onbegrensd 28,53 en 30,76. Midden 28,4 in beide jaren. Band: 26,3 tot 29,65 en 26,3 tot 32,99.

De groep mengt gepensioneerden, werklozen en andere inactieven. Het percentage kan bewegen doordat de mix verandert (KL-ECO-014). Ook hier gaat tijd=2025 over inkomen 2024.

De participatiegraad is niet als extra score toegevoegd. Het 78%-doel noemt de werkgelegenheidsgraad 20-64. Die graad staat bij arbeidsmarkt als context (H11.30). Een tweede score van dezelfde graad zou het thema alsnog op dat ene kenmerk laten leunen. De scorende verdeling daar is de graad van laagopgeleiden.

SK en LU hebben vlag b, LT vlag p. Noorwegen, Albanië, Turkije en Servië staan in de API en zitten niet in de EU-27-percentielen.

### Lastendruk (context)

Ontvangsten van belastingen en sociale premies van de overheid (S13), inclusief toegerekende premies, na aftrek van niet-inbare bedragen, als percentage van het bbp (ECO-034). NL 2025: 39,3%. P10 30,28, P25 35,20, P75 41,70, P90 43,86. NL zit tussen P25 en P75. De richting is omstreden en de quote is een middel. Het subdoel telt niet mee.

Definitie-asymmetrie: CBS beschrijft de ontvangsten van de sector overheid als belastingen en wettelijke premies. Wettelijke premies zijn premies voor wettelijke sociale verzekeringen (ECO-038). Pensioenpremies zijn particuliere sociale premies, afgedragen aan verzekeraars (ECO-037). Een land met een omslagpensioen via de overheid staat daardoor hoger dan Nederland.

Statistics Explained noemt voor de EU in 2025 40,7% (ECO-011). In de dataset is 40,7 de sector overheid plus EU-instellingen. Alleen de overheid is 40,5 (ECO-010). Deze indicator gebruikt S13.

Reeks NL 2016-2025 zonder breuk: helling +0,033939. Gemeten bereik 38,2 tot 39,7. Midden 39,47 en 39,64, binnen dat bereik. Band 39,3 tot 39,55 en 39,3 tot 39,81. Alleen ter informatie.

DE en BE hebben in 2025 vlag p. Ze blijven in de percentielen.

### Regeldruk (context, leeg)

Administratieve lasten van aangifte en afdracht bij gelijk doelbereik zijn niet gemeten (KL-ECO-003). Tot die tijd is dit context, zonder D5, zodat de vrijheidscheck blijft gelden.

### Kosten

Zelfde regel als bij arbeidsmarkt. Een belastingmaatregel kan de netto last verlagen. D1 en D8 op het kosten-subdoel zijn wat de last zelf raakt. Ze sluiten neveneffecten niet uit (H11.6 en H11.19).

## 5. Drie voorlopige subthema's

**Ondernemerschap en regeldruk.** Verdeling (inkomen van zelfstandigen, alleen D1) en vrijheid (administratieve lasten bij gelijk doelbereik) hebben geen reeks. Voor de vrijheid ontbreekt ook nog een bron met een citaat dat de richting draagt. Een telling van vergunningen of verboden zou context zijn (H11.24). Kosten-subdoel staat er wel. KL-ECO-006.

**Pensioenen.** Bedoeld is het aanvullend pensioen. De AOW blijft bij bestaanszekerheid. De vervangingsratio is context, omdat een hogere uitkering geen breed gedragen richting is naast de premie en de last voor later. Geen cijfers geopend. Gepensioneerden hebben in de groepsindeling geen eigen groep (KL-ECO-015). KL-ECO-007.

**Concurrentiepositie.** Arbeidsproductiviteit (alleen D1; D8 is verwijderd omdat een uurproductiviteit geen houdbaarheid van de overheidsfinanciën is) en een verdelingsindicator (loonaandeel, alleen D1) hebben geen schaal en geen bevroren richting. KL-ECO-008.

## 6. Groepen en inkomen

Dimensie arbeidspositie. De som is de bevolking op 1 januari 2026: 18.130.208 (ECO-015). De arbeidsgroepen zijn het jaargemiddelde 2025 van mensen van 15 tot 75 jaar buiten instellingen, afgerond op duizendtallen (ECO-012, ECO-013, ECO-014). Geen groep is groter dan 80% van de bevolking (H11.29). De grootste groep, werknemers, is 8.290.000 / 18.130.208 = 45,7%. Werkenden (werknemers en zelfstandigen) en niet-werkenden (werklozen, niet-beroepsbevolking, kinderen, 75-plus) zijn zichtbaar.

| Groep | Personen | Aandeel | Bron |
|---|---|---|---|
| werknemers | 8.290.000 | 45,7% | 85264NED, 2025 |
| zelfstandigen, inclusief zzp en meewerkenden | 1.543.000 | 8,5% | 85264NED. zzp 1.200.000, met personeel 318.000, meewerkend 25.000 |
| werklozen | 396.000 | 2,2% | 85264NED |
| niet-beroepsbevolking 15 tot 75 jaar | 3.197.000 | 17,6% | 85264NED |
| kinderen 0 tot en met 14 jaar | 2.683.698 | 14,8% | 7461bev, 1 januari 2026 |
| 75 jaar of ouder | 1.815.067 | 10,0% | 7461bev |
| rest 15-74 jaar | 205.443 | 1,1% | verschil |

Controle leeftijd, 7461bev, 1 januari 2026, enkelvoudige leeftijden (ECO-017): 0 tot en met 14 jaar = 2.683.698. 75 jaar tot en met 104 jaar plus 105 jaar of ouder (100 personen) = 1.815.067. Som met de bevolking 18.130.208 (ECO-015, `TotaleBevolking_1`): 2.683.698 + 13.631.443 + 1.815.067 = 18.130.208. De 13.631.443 is de bevolking van 15 tot en met 74 jaar. Daarvan zit 13.426.000 in de EBB-groepen (ECO-012, `BeroepsEnNietBeroepsbevolking_1`, eenheid x 1 000). Het verschil is de rest van 205.443, ofwel 1,1 procent van de bevolking. Vijf procent van 18.130.208 is 906.510. De rest blijft daarom in de indeling (H11.32). Er is geen armoedecijfer voor deze rest. Hij geldt als kwetsbaar (H11.29, H11.32, H9.12, KL-ECO-005). De rest mengt mensen in instellingen van 15 tot 74 jaar, het verschil tussen 1 januari 2026 en het gemiddelde van 2025, en de afronding op duizendtallen. Het groepseffect is onbekend. Personen in institutionele huishoudens, alle leeftijden, zijn 335 duizend op 1 januari 2026 (ECO-015, `PersonenInInstitutioneleHuishoudens_64`, eenheid x 1 000 volgens ECO-016). Dat is een andere groep dan de rest van 205.443.

Niet aangetoond dat ieder mens op één peildatum in precies één groep valt (KL-ECO-005). Werknemers van 75 jaar of ouder vallen in de groep 75-plus, niet bij de werknemers. Gepensioneerden hebben geen eigen groep (KL-ECO-015).

Kwetsbaarheid is getoetst aan 86127NED, 2024. De EBB-groepen vallen niet samen met de SEC-categorieën. Alle geopende aandelen liggen onder 50 procent, dus die groepen blijven `kwetsbaar` false (H11.13). `rest-15-74` staat niet in deze tabel en is `kwetsbaar` true:

| Meting 86127NED | Aandeel onder de CBS-grens |
|---|---|
| SEC werknemer | 1,7% |
| SEC zelfstandige | 3,9% |
| ontvanger werkloosheidsuitkering (73,3 duizend, niet de 396 duizend EBB-werklozen) | 9,5% |
| ontvanger sociale voorziening | 21,6% |
| arbeidsongeschikte | 5,4% |
| pensioenontvanger | 1,4% |
| schoolkind of student | 3,0% |
| 0 tot 15 jaar (niet precies 0-14) | 2,9% |
| 75 tot 85 jaar | 1,4% |
| 85 jaar of ouder | 1,5% |

Het hoogste geopende aandeel is 21,6%. De afbakeningsverschillen staan in KL-ECO-004. De restgroep heeft geen rij in deze tabel. Voor die groep geldt de voorzichtigheidsregel (H9.12, H11.32). De harde regel voor de laagste inkomensgroep regelt het rekenmodel apart (H11.13 en H11.18).

Inkomen, 2025 voorlopig, besteedbaar huishoudinkomen (ECO-019, ECO-020, ECO-021). Elke 10%-groep telt 831,9 duizend huishoudens. Laag 1.663.800, midden 4.991.400, hoog 1.663.800. Midden is 60,0% van de 8.318.600 huishoudens in die tabel, onder de grens van 80% (H11.29). Het totaal in de tabel is 8.318.600. Tien keer 831,9 duizend is 8.319.000. Het verschil van 400 komt door afronding. Dit is niet de 8.474.674 huishoudens van 1 januari 2026. Het gat is 156.074 huishoudens (1,8%). Die vallen buiten laag, midden en hoog. De oorzaak is niet vastgesteld (KL-ECO-013).

## 7. EU-27 in 2025

Bron: Eurostat API, geraadpleegd 2026-10-31. Elke regel hoort bij een URL met `time=2025` en de eenheid van de indicator (ECO-023, ECO-024, ECO-025, ECO-026, ECO-027, ECO-029). Vlag d: definition differs. Vlag b: breuk. Vlag p: voorlopig.

- **Werkgelegenheid 20-64 (ECO-023):** IT 67.6, RO 69.0, EL 71.0, ES 72.4 d, BE 72.8, LU 73.6, HR 74.4, FR 75.4 d, FI 76.3, BG 77.0, AT 77.6, SK 78.1, LV 78.2, SI 78.3, PL 78.8, PT 79.6, DK 79.8, LT 80.0, IE 80.2, DE 81.1, HU 81.1, CY 81.3, EE 81.7, SE 81.8, CZ 82.9, NL 83.4, MT 83.6.
- **Werkgelegenheid ISCED 0-2 (ECO-024):** SK 33.0, HR 42.0, RO 43.0, BG 46.0, BE 46.7, PL 46.8, FI 47.9, LT 50.7, FR 53.1 d, LU 53.9, IE 54.9, SI 54.9, IT 55.6, AT 57.9, LV 58.8, CZ 59.3, EL 59.3, SE 59.7, HU 59.9, DK 60.1, DE 62.5, ES 62.7 d, EE 63.0, NL 68.5, PT 71.4, CY 71.9, MT 72.8.
- **Tijdelijk contract, context (ECO-025):** LT 1.7, RO 1.8, BG 2.5, LV 2.5, EE 2.9, SK 3.6, HU 4.3, AT 6.0, IE 6.4, CZ 7.1, HR 8.1, LU 8.8, SI 8.8, MT 9.0, BE 9.2, EL 9.3, DE 9.8, SE 10.5, DK 11.1, FI 12.8, IT 13.3, FR 13.6 d, CY 14.5, PT 14.8, ES 14.9 d, PL 15.2, NL 22.3.
- **Armoederisico werkenden (ECO-026):** FI 3.1, CZ 4.0, BE 4.1, NL 5.3, SI 5.6, IE 5.7, DK 5.9, SK 6.5 b, CY 6.8, DE 6.8, SE 7.1, HR 7.9, HU 8.1, LT 8.4 p, PL 8.4, PT 8.6, FR 8.7, LV 8.7, AT 8.9, MT 9.2, LU 9.5 b, EL 9.9, EE 10.1, IT 10.2, RO 10.8, ES 11.2, BG 11.5.
- **Lastendruk S13, context (ECO-027):** IE 22.6, RO 29.2, MT 30.1, BG 30.4, LT 33.6, LV 34.1, CZ 35.1, HU 35.3, SK 36.0, CY 36.1, EE 36.5, PT 37.0, PL 37.5, ES 38.0, HR 38.8, SI 38.9, NL 39.3, SE 41.1, EL 41.2, DE 41.3 p, LU 42.1, FI 42.4, IT 42.9, AT 43.7, BE 44.1 p, DK 45.0, FR 45.9.
- **Armoederisico niet-werkenden (ECO-029):** CZ 15.0, SK 15.3 b, BE 16.1, LU 17.8 b, HU 19.7, FR 21.0, PL 21.3, DK 21.5, AT 21.6, IE 21.8, RO 23.2, PT 23.3, SE 23.4, FI 24.2, IT 25.0, ES 25.2, NL 26.3, SI 26.5, EL 27.2, DE 28.4, CY 29.5, MT 29.5, BG 31.2, HR 34.7, EE 39.5, LT 45.5 p, LV 46.7.

## 8. Twijfels

- 82,5% is een afleiding uit tabel 1, geen letterlijk citaat. De markering staat wel. Een Nederlandse kamerbrief met dat percentage is niet geopend.
- De totale werkgelegenheidsgraad is context (H11.30). Het begrensde midden blijft 83,5 en de getoonde positie blijft 100. Die telt niet mee in de subthemascore. De scorende verdeling is de graad van laagopgeleiden. Die loopt ook tegen 100 aan zodra het midden op 69,7 staat (H11.15). De pakketkeuze rekent onbegrensd.
- De groepsindeling mixt 2025 en 1 januari 2026. De restgroep van 205.443 personen (1,1 procent) vangt dat op en blijft in de indeling (H11.32). Hij is kwetsbaar, omdat een armoedecijfer ontbreekt (H9.12).
- De armoedepercentages en de EBB-groepen meten niet dezelfde mensen. Voor de groepen met een geopend aandeel steunt `kwetsbaar: false` op percentages onder 22 procent (KL-ECO-004).
- Ondernemerschap, pensioenen en concurrentiepositie zijn bewust niet half ingevuld. Eurostat heeft reeksen voor productiviteit, vervangingsratio en inkomen van zelfstandigen. Die zijn in deze herstelronde niet uitgewerkt.
