# Kader Bestaanszekerheid en sociale zekerheid (versie 1, herstelronde 1)

Peildatum: 2026-10-31. Bronnen gecontroleerd: 2026-10-31. Status: concept.
Methode: `docs/methodiek.md` v1.2, hoofdstuk 4, 5.4 en H11 punten 1 tot en met 31. Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (BES-001 tot en met BES-043).

Herstelronde 1 na afkeuring. De cijfers van ronde 1 zijn blijven staan, behalve de onderkant van de band van `betalingsachterstand-lage-inkomens` in 2030 (9,25 in plaats van 9,26). De Nederlandse reeksen 2016-2025 zijn in deze run opnieuw gelezen. De EU-doorsneden zijn op de gefilterde URL gecontroleerd aan de hand van Nederland en een aantal andere landen. De percentielen zijn niet herberekend: de toetser van ronde 1 had ze al nagemeten.

De startlijst uit methodiek H3 is aangehouden. Drie subthema's zijn uitgewerkt tot schaal en basislijn. Twee blijven voorlopig (H11.17). Alle statussen staan op concept.

## 0. Volledigheid

| Subthema | Status | Wat af is | Wat niet |
|---|---|---|---|
| `minimuminkomen-armoede` | concept | armoederisico en armoedekloof: EU-27-schaal, richting consensus, basislijn, kosten. Niet-gebruik van de bijstand benoemd, zonder schaal | voorwaarden bijstand (context). Geen numeriek politiek doel |
| `schulden` | concept | achterstand onder 60% mediaan telt mee. Totaal is context (H11.30), met schaal en basislijn wel ingevuld. Toegang tot schuldhulp benoemd, zonder schaal | voorwaarden schuldhulp (context) |
| `aow-ouderen` | concept | armoederisico 65-plus telt mee. Inkomensverhouding en arbeidsparticipatie zijn context. Kosten-subdoel | AOW-leeftijd en participatie zonder waarde |
| `toeslagenstelsel` | concept, voorlopig | kosten-subdoel zonder eurobedrag | niet-gebruik en uitvoeringslast: geen waarde, geen schaal |
| `arbeidsongeschiktheid` | concept, voorlopig | CBS-snapshot 2024 (5,4%) en kosten-subdoel | geen EU-schaal, geen basislijn. WIA-poort is context |

## 1. Schaal en basislijn

P10, P25, P75 en P90 zijn percentielen van de 27 lidstaten, elk land één waarneming, niet bevolkingsgewogen. Formule: positie = (n-1) x p, lineaire interpolatie, gelijk aan Excel PERCENTILE.INC. In `kader.json` is p10 het kleinste getal. Bij lager-beter hoort 100 bij p10. Dat omkeren doet het rekenmodel.

De API geeft bij een jaar zonder geo-filter ook landen buiten de EU-27. Die tellen niet mee in de percentielen. Vlag p (voorlopig) en vlag b (breuk) in de doorsnede 2025 halen een land niet uit de schaal (KL-BES-012). De landenwaarden en een gefilterde URL per indicator en jaar staan in paragraaf 7 (H11.31).

De Nederlandse tijdreeksen hebben een breukvlag op 2016, het eerste van tien meetjaren (H11.26). Daarna is er geen breukvlag. Zoals bij wonen telt 2016 mee als start van de reeks. Geen planbureauprognose gevonden (KL-BES-001). H11.28 (prognose+trend) is daarom niet gebruikt. De basislijn is de standaardtrend: kleinste kwadraten over 2016-2025, start op de laatste meting. Het midden gaat niet voorbij de laagste of hoogste waarde in die periode (H11.23). De band loopt van geen verandering tot de onbegrensde trend maal 1,5, en blijft binnen het fysieke bereik (H11.27). Bij een percentage is dat 0 tot 100.

Een kaal getal in `kader.json` komt uit een URL met land, jaar en, waar de dataset die heeft, eenheid (H11.31). De doorsnede zonder landfilter laat 13,4 twee keer zien (Nederland en Finland) en 3,5 vaker dan één keer. Die getallen hangen daarom aan een op Nederland gefilterde bron.

## 2. Minimuminkomen en armoede

Uitgewerkt. Status blijft concept tot de toetser goedkeurt.

**armoederisico** (doel, telt mee). Aandeel personen onder 60% van de nationale mediaan, na sociale overdrachten (BES-003). NL 2025: 13,4% (BES-028). EU-27: P10 12,04, P25 13,40, P75 19,05, P90 20,24. Nederland zit op P25. De bevolkingsgewogen waarde EU27_2020 in dezelfde dataset is 16,3 en telt niet mee in de percentielen.

Richting lager-beter, soort consensus (H11.25). Artikel 20 van de Grondwet noemt dit percentage niet en is alleen context (BES-005). Principe 14 van de Europese pijler van sociale rechten draagt de richting: wie onvoldoende middelen heeft, heeft recht op een toereikend minimuminkomen (BES-040). Het principe noemt de grens van 60% niet. Het EU2030-doel van minstens 15 miljoen mensen minder met een armoederisico of sociale uitsluiting wordt gevolgd via AROPE, niet via dit percentage (BES-004). Daarom geen politiekDoel (KL-BES-002). Het kabinet noemt een brede aanpak van armoede en schulden en geen getal voor deze indicator (BES-042).

H11.20: het subdoel meet inkomenspositie (D1), niet toegang tot onderwijs, zorg, wonen of werk (D4). D4 staat er niet op. Werkprikkels en de koopkracht van middeninkomens zijn geen onderdeel van deze meting. Die effecten blijven neveneffect (H11.6, KL-BES-014).

Definitie. De indicator meet geen vermogen (BES-003). Imputed rent, de besparing doordat iemand in een eigen woning woont of goedkoper huurt dan de markt, zit niet in het inkomen achter dit percentage (BES-041). In de CBS-tabel zitten zelfstandigen op 3,9% en schoolkinderen en studenten op 3,0% onder de CBS-grens. Dat is een andere grens. Of het verschil door vermogen komt, is niet vastgesteld (KL-BES-013).

Reeks NL 2016-2025: 12,7 (vlag b), 13,2, 13,3, 13,2, 13,4, 14,4, 14,5, 13,0, 12,1, 13,4. Helling +0,012121 procentpunt per jaar. Basislijn 2030: 13,46 (13,40 tot 13,49). Basislijn 2035: 13,52 (13,40 tot 13,58). Het midden blijft binnen 12,1 en 14,5. De band is veel smaller dan de schommeling in de reeks. Dat is de regel van H11.27, geen extra zekerheid.

Controle, geen subdoel: CBS-armoede 2024 is 3,1% (BES-016, T009002, voorlopig). Andere definitie (CBS/SCP/Nibud) en een ander jaar (KL-BES-003).

**armoedekloof** (verdeling, telt mee). Afstand van het mediane inkomen van mensen onder de drempel tot die drempel, in procenten van de drempel (BES-008). NL 2025: 16,0% (BES-030). P10 16,62, P25 18,35, P75 24,50, P90 26,36. Nederland ligt onder P10. De getoonde score loopt tegen 100 aan. De pakketkeuze rekent onbegrensd door (H11.15).

Richting lager-beter, soort consensus. De glossary definieert de kloof en draagt de richting niet. Principe 14 draagt toereikendheid: mensen zitten minder ver onder een toereikend niveau (BES-040). H11.30: de kloof is een ander kenmerk dan het aandeel, dus beide kunnen meetellen.

Scoringsinstructie. De kloof gaat alleen over mensen die al onder de drempel zitten. Een maatregel die het armoederisico verlaagt, kan de kloof laten stijgen, doordat mensen die net onder de grens zaten uit de groep verdwijnen. Dat is dan geen verslechtering van dezelfde mensen.

Reeks: 17,3 (vlag b), 17,8, 18,3, 17,1, 17,6, 19,0, 19,2, 17,4, 17,3, 16,0. Helling -0,072727. Het onbegrensde midden zakt onder 16,0, de laagste meting. H11.23 zet het midden op 16,0 voor 2030 en 2035. Band 2030: 15,45 tot 16. Band 2035: 14,91 tot 16. De onderkant ligt onder het gemeten minimum en boven 0.

H11.20: D1, niet D4.

**niet-gebruik-bijstand** (verdeling, telt niet mee). H11.21: de twee indicatoren hierboven meten de inkomenspositie, niet of rechthebbenden de bijstand bereiken. Geen reeks, dus geen schaal (H11.22, KL-BES-015). Richting lager-beter steunt op principe 14, dat het recht noemt en niet-gebruik niet.

**Kosten.** Verplicht subdoel, zonder eurobedrag (H11.1). Noemer: 8.474.674 particuliere huishoudens op 1 januari 2026 (BES-023, BES-024). Bereik leeg: de eurolast heeft geen percentagebereik. H11.1 begrenst de score, niet het eurobedrag.

**Vrijheid.** Voorwaarden in de bijstand zijn context. Geen meting van administratieve lasten bij gelijk doelbereik (KL-BES-004).

## 3. Schulden

Uitgewerkt.

**betalingsachterstand** (context, telt niet mee). Aandeel personen in een huishouden met een achterstand op hypotheek of huur, energie of afbetaling. NL 2025: 3,5% (BES-032). P10 4,22, P25 5,95, P75 10,55, P90 15,20. Nederland ligt onder P10.

H11.30: dit totaal en de indicator onder 60% van de mediaan meten hetzelfde kenmerk, en de totale bevolking bevat die deelgroep. Eén van de twee wordt context. Het totaal is context. De deelgroep telt mee, omdat het subthema een verdelingsindicator moet houden. De richting van het totaal is niet omstreden. De waarden blijven staan (KL-BES-017).

Richting lager-beter, soort consensus. Artikel 20 lid 3 noemt achterstanden niet (BES-005, alleen context). Principe 20 noemt energie en andere essentiële diensten. Principe 19 noemt huisvestingssteun (BES-040). Huurkoop staat in de indicator en niet in die principes. Het datasetlabel draagt de richting niet.

Reeks totaal: 5,0 (vlag b), 4,6, 3,8, 4,0, 3,2, 2,6, 2,9, 2,6, 3,9, 3,5. Helling -0,171515. Basislijn 2030: 2,64 (2,21 tot 3,5). Het onbegrensde midden 2035 (1,78) ligt onder het minimum 2,6, dus het midden 2035 is 2,6 (0,93 tot 3,5).

De indicator omvat huur en hypotheek en overlapt met wonen (KL-BES-009).

**betalingsachterstand-lage-inkomens** (verdeling, telt mee). Dezelfde achterstand onder 60% van de mediaan. NL 2025: 11,2% (BES-034). P10 10,64, P25 13,35, P75 23,00, P90 31,98. H11.20: D1, niet D4. Toegang tot schuldhulp is een apart subdoel zonder schaal.

Reeks: 12,8 (vlag b), 14,1, 10,4, 13,1, 9,8, 9,1, 7,9, 7,7, 14,3, 11,2. Helling -0,259394. Basislijn 2030: 9,90 (9,25 tot 11,2). Basislijn 2035: 8,61 (7,31 tot 11,2). De onderkant 2030 is 9,25: 11,2 min 0,259394 maal 5 maal 1,5. In ronde 1 stond 9,26. De sprong van 7,7 (2023) naar 14,3 (2024) heeft geen breukvlag. Een meetwijziging is niet vastgesteld, dus de tien jaren blijven in de trend.

De grens van 60% mediaan is niet het eerste kwintiel (H11.18).

**toegang-schuldhulp** (context, telt niet mee). H11.21: de achterstandsindicatoren meten mensen die al een achterstand hebben, niet of zij schuldhulp bereiken. Geen wachttijdreeks geopend en geen bron die een richting voor die wachttijd draagt (KL-BES-010).

**Kosten** en **voorwaarden schuldhulp** (context) zoals in het JSON-bestand.

## 4. AOW en ouderen

Het scorende subdoel is uitgewerkt. De inkomensverhouding en de arbeidsparticipatie zijn ingevuld als context of alleen benoemd.

**armoederisico-65plus** (verdeling, telt mee). Personen van 65 jaar of ouder onder 60% van de mediaan. NL 2025: 15,2% (BES-036). P10 8,94, P25 11,80, P75 25,25, P90 35,90. Nederland zit tussen P25 en P75, terwijl het totale armoederisico op P25 ligt. 65-plussers zitten in beide subthema's. H11.30 geldt binnen een subthema, niet tussen subthema's (KL-BES-011). De klasse Y_GE65 is niet de Nederlandse AOW-leeftijd (KL-BES-008).

Richting lager-beter, soort consensus. Principe 15 draagt een toereikend pensioen en een waardig bestaan op oudere leeftijd (BES-040). Artikel 20 noemt dit percentage en deze leeftijd niet.

H11.20: D1, niet D4. Toegang tot werk van ouderen is het context-subdoel arbeidsparticipatie, zonder cijfer, omdat de richting omstreden is (KL-BES-016).

Definitie-asymmetrie (les 7, KL-BES-013). De indicator meet geen vermogen (BES-003). Imputed rent zit niet in het inkomen (BES-041): de besparing van een eigen woning of een huur onder de marktprijs telt niet mee. De metadata noemt als aftrek belastingen en sociale premies. Woonlasten staan in die zin niet. CBS, andere grens: 1,4% van de pensioenontvangers viel in 2024 onder de CBS-armoedegrens (BES-016, SEC 2017554, 3.343.000 personen). Eurostat komt voor 65-plussers op 15,2%. Het verschil is ongeveer een factor tien. Welk deel door eigen woning, vermogen of woonlasten komt, is niet vastgesteld. De twee cijfers mogen niet als dezelfde meting worden gelezen.

Reeks: 9,0 (vlag b), 10,0, 10,8, 11,8, 11,6, 16,4, 17,1, 12,6, 12,4, 15,2. Helling +0,62 procentpunt per jaar. Gemeten bereik 9,0 tot 17,1. Onbegrensd midden 2030 is 18,3 en 2035 is 21,4. H11.23 zet het midden op 17,1. Band 2030: 15,2 tot 19,85. Band 2035: 15,2 tot 24,5. De sprong van 11,6 in 2020 naar 16,4 in 2021 heeft geen breukvlag. Een meetwijziging is niet vastgesteld. De helling leunt daardoor op die niveauverschuiving (KL-BES-012). De band is breed. Geen planbureauprognose gevonden.

**relatief-mediaaninkomen-65plus** (context). Verhouding van het mediane gestandaardiseerde inkomen van mensen van 65 jaar of ouder tot dat van mensen jonger dan 65 (BES-013). De glossary zegt aged above 65. De dataset gebruikt Y_GE65, label 65 years or over (KL-BES-008). NL 2025: 0,76 (BES-038). P10 0,66, P25 0,76, P75 0,91, P90 0,99. De richting is omstreden: hoe dicht het oudereninkomen bij het inkomen onder 65 moet liggen, is de pensioendiscussie. Daarom context, met de cijfers wel ingevuld. Reeks 2016-2025 daalt van 0,82 naar 0,76. Midden 2030 en 2035 begrensd op 0,73. Fysiek bereik 0 tot 5, omdat de verhouding boven 1 kan liggen (Luxemburg 1,12 in 2025) en 5 de Nederlandse band niet afsnijdt.

**arbeidsparticipatie-ouderen** en **aow-leeftijd** zijn context zonder waarde. De AOW-leeftijd is een middel (H11.24).

## 5. Toeslagen en arbeidsongeschiktheid

Voorlopig (H11.17). Geen subdoel dat meetelt, behalve dat het kosten-subdoel later de pakketkeuze voedt.

Toeslagen: niet-gebruik en uitvoeringslast zijn benoemd, niet gemeten (KL-BES-005). Richting van niet-gebruik is consensus via principe 14, niet via de Grondwet. D4 staat er niet op (H11.20). Terugvorderingen zijn niet als doel opgenomen. Minder terugvorderingen kunnen minder fouten of minder correcties zijn. Die richting is omstreden.

Arbeidsongeschiktheid: 5,4% van de personen met SEC arbeidsongeschikte woonde in 2024 in een arm huishouden volgens de CBS-grens (BES-016, 544,0 duizend personen, voorlopig). Richting consensus via principe 17 (recht op inkomenssteun), niet via artikel 20. D4 staat er niet op. Geen EU-schaal (KL-BES-007). De WIA-poort is context: de poort is een middel, en de richting is omstreden. Wie de uitkering niet bereikt, zit niet in het armoedepercentage (H11.21). Een aparte toegangsreeks ontbreekt.

## 6. Groepen en inkomen

Dimensie: sociaaleconomische categorie van de persoon, 1 januari 2024 (BES-018). De tabel heet Bevolking; kerncijfers voor het bevolkingstotaal (BES-022). De acht bladcodes tellen op tot 17.507.300, het totaal van 86127NED. Daar komen 289.000 personen in institutionele huishoudens bij (BES-020, BES-021, x 1 000) en een rest van 146.642. Som: 17.942.942, de bevolking in 2024 (BES-020, eenheid aantal). Op 1 januari 2026 telt de bevolking 18.130.208 en institutioneel 335 duizend. Die latere cijfers zitten niet in de indeling, omdat de armoedetabel stopt in 2024.

| Groep | Personen | CBS-armoede 2024 | Kwetsbaar |
|---|---|---|---|
| werknemer | 7.097.000 | 1,7% | nee |
| zelfstandige | 1.465.700 | 3,9% | nee |
| werkloosheidsuitkering | 73.300 | 9,5% | nee |
| sociale voorziening | 573.600 | 21,6% | nee |
| arbeidsongeschikt | 544.000 | 5,4% | nee |
| pensioen | 3.343.000 | 1,4% | nee |
| schoolkind of student | 3.993.800 | 3,0% | nee |
| overig zonder inkomen | 416.900 | 12,5% | nee |
| institutioneel | 289.000 | onbekend | ja, data ontbreekt (H11.29) |
| rest | 146.642 | onbekend | ja, data ontbreekt (H11.29) |

21,6% is het hoogste bekende aandeel, onder de helft (H11.13). Geen groep is per definitie zonder buffer vastgesteld. Zonder armoedecijfer geldt de groep toch als kwetsbaar (H11.29, H9.12, KL-BES-006). Of dakloze mensen in de rest of in institutioneel vallen, is niet getoetst. De grootste groep, werknemers, is 7.097.000 van 17.942.942, dat is 39,6%. Geen groep haalt 80% (H11.29). Werkenden en niet-werkenden zijn allebei zichtbaar.

Studentenhuishoudens staan apart en horen niet bij de armen of de niet-armen (BES-017). Ze zitten wel in het persoonsaantal. De codes "Bron:" in dezelfde tabel (bijstand 503,5 duizend personen) zijn de voornaamste inkomensbron van het huishouden. Die indeling is niet gebruikt: ze deelt personen anders in dan de SEC van de persoon.

Inkomen naast de SEC (H11.18), besteedbaar huishoudinkomen 2024 (BES-025, BES-026, BES-027): laag 1.652.400, midden 4.957.200, hoog 1.652.400 huishoudens. Totaal in die tabel: 8.262.200. Dat is niet 8.474.674 huishoudens op 1 januari 2026. De harde regel geldt voor laag. Midden is 60% van de huishoudens in die tabel, onder 80%.

## 7. EU-27, 2025

Gesorteerd van laag naar hoog. Elke regel heeft een URL gefilterd op jaar en, waar de dataset die heeft, op eenheid. Zonder geo, zodat alle landen in één antwoord staan. Percentielen gebruiken alleen de 27 lidstaten.

- **Armoederisico** (BES-001): `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_li02?format=JSON&lang=EN&unit=PC&sex=T&age=TOTAL&statinfo=MED_EI&rskpovth=B_60&time=2025`
  CZ 9,6, BE 10,9, DK 11,8, SK 12,2 (b), IE 13, PL 13,2, NL 13,4, FI 13,4, HU 14, SI 14,3, LU 14,8 (b), CY 14,9, PT 15,4, SE 15,6, AT 15,9, DE 16,1, FR 16,3, MT 16,9, RO 18,4, IT 18,6, EE 19,5, ES 19,5, HR 19,5, EL 19,6, BG 21,2, LV 22, LT 22,6 (p).
- **Armoedekloof** (BES-006): `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_li11?format=JSON&lang=EN&statinfo=MED_EI&rskpovth=B_60&sex=T&age=TOTAL&unit=PC&time=2025`
  BE 14,6, NL 16,0, IE 16,5, CZ 16,7, FI 16,8, SI 17,4, CY 18,1, LU 18,6 (b), PL 19,7, DK 20,3, EE 20,4, SK 20,5 (b), FR 20,6, DE 21,7, EL 21,7, MT 22,5, AT 22,5, PT 22,6, SE 23,1, HU 24,4, IT 24,6, BG 25,1, RO 25,5, LT 26 (p), ES 26,9, HR 28, LV 29,9.
- **Achterstand totaal** (BES-014): `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_mdes05?format=JSON&lang=EN&unit=PC&hhcomp=TOTAL&rskpovth=TOTAL&time=2025`
  CZ 3,3, NL 3,5, PL 3,8, LT 4,5 (p), BE 5,1, PT 5,2, MT 5,6, DK 6,3, SI 6,3, LV 6,6, IT 6,8, DE 6,9, AT 7,2, SK 7,3, EE 7,6, LU 7,8 (b), HR 8, SE 8,5, HU 8,6, FR 10,4, FI 10,7, IE 11,6, CY 12, ES 13,2, BG 18,2, RO 18,5, EL 41,8.
- **Achterstand onder 60% mediaan** (BES-043): `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_mdes05?format=JSON&lang=EN&unit=PC&hhcomp=TOTAL&rskpovth=B_60&time=2025`
  LT 8,2 (p), PL 8,7, LV 10,1, DE 11, NL 11,2, PT 11,8, SI 13,2, MT 13,5, DK 13,7, IT 14, BE 14,1, HR 15,1, EE 15,7, LU 16,8 (b), CZ 18,3, AT 19,7, SK 20,7, SE 20,9, CY 22,1, FI 22,6, HU 23,4, ES 25,3, FR 26,1, IE 29,1, BG 36,3, RO 40,1, EL 75,6.
- **Armoederisico 65-plus** (BES-009): `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_li02?format=JSON&lang=EN&unit=PC&sex=T&age=Y_GE65&statinfo=MED_EI&rskpovth=B_60&time=2025`
  SK 5,2 (b), LU 6,9 (b), CZ 8,4, BE 9,3, FI 9,9, SE 11,2, FR 11,6, DK 12, HU 13,8, PL 14,7, NL 15,2, RO 15,5, AT 16, ES 16,4, IT 17,2, PT 17,8, IE 18,8, DE 19,5, EL 20,9, BG 24,6, SI 25,9, MT 28,9, CY 33,2, EE 33,7, LT 39,2 (p), HR 39,4, LV 41,7.
- **Inkomensverhouding 65-plus, context** (BES-011): `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_pnp2?format=JSON&lang=EN&sex=T&statinfo=R_MED_I&age=Y_GE65&time=2025`
  LV 0,61, LT 0,62 (p), EE 0,65, HR 0,66, MT 0,72, CY 0,75, SI 0,75, NL 0,76, BG 0,77, DK 0,77, BE 0,80, CZ 0,82, DE 0,83, SE 0,84, FI 0,85, HU 0,86, IE 0,87, EL 0,88, PL 0,89, PT 0,91, RO 0,91, AT 0,93, FR 0,97, SK 0,98, IT 1,00, ES 1,06, LU 1,12 (b).

Nederlandse reeksen, gelezen op 2026-10-31, gefilterd op geo=NL en de eenheid of de statistiek van de indicator, jaren 2016 tot en met 2025:

- Armoederisico: `ilc_li02?unit=PC&sex=T&age=TOTAL&statinfo=MED_EI&rskpovth=B_60&geo=NL&sinceTimePeriod=2016&untilTimePeriod=2025`
- Armoedekloof: `ilc_li11?statinfo=MED_EI&rskpovth=B_60&sex=T&age=TOTAL&unit=PC&geo=NL&sinceTimePeriod=2016&untilTimePeriod=2025`
- Achterstand totaal: `ilc_mdes05?unit=PC&hhcomp=TOTAL&rskpovth=TOTAL&geo=NL&sinceTimePeriod=2016&untilTimePeriod=2025`
- Achterstand onder 60%: `ilc_mdes05?unit=PC&hhcomp=TOTAL&rskpovth=B_60&geo=NL&sinceTimePeriod=2016&untilTimePeriod=2025`
- Armoederisico 65-plus: `ilc_li02?unit=PC&sex=T&age=Y_GE65&statinfo=MED_EI&rskpovth=B_60&geo=NL&sinceTimePeriod=2016&untilTimePeriod=2025`
- Inkomensverhouding: `ilc_pnp2?sex=T&statinfo=R_MED_I&age=Y_GE65&geo=NL&sinceTimePeriod=2016&untilTimePeriod=2025`

Het aangehaalde jaar in `kader.json` (2016 voor de reeks, 2025 voor de actuele waarde) heeft een eigen URL met `time=` zodat het getal één keer in de bron staat.

## 8. Wat deze ronde aan v1.2 heeft gezet

- H11.6 en H11.20: labels alleen voor wat de indicator direct meet. D4 is van de inkomens- en achterstandsindicatoren gehaald. Neveneffecten blijven meetellen voor het deel dat een subdoel niet meet.
- H11.21: niet-gebruik van de bijstand, toegang tot schuldhulp en arbeidsparticipatie van ouderen zijn benoemd. Zonder schaal tellen ze niet mee.
- H11.23 en H11.27: midden begrensd op het gemeten bereik. Band van geen verandering tot trend maal 1,5, binnen het bereik. Elk subdoel heeft een veld `bereik` (null bij euro per huishouden en bij een nog niet vastgelegde eenheid).
- H11.24: AOW-leeftijd en WIA-poort blijven context, want het zijn middelen.
- H11.25: nergens nog soort wet. De dragende bron is de Europese pijler. De Grondwet blijft context.
- H11.26: tien metingen, 2016 tot en met 2025. De breukvlag staat op het eerste jaar.
- H11.28: geen prognose, dus geen prognose+trend.
- H11.29: institutioneel en de rest zijn kwetsbaar omdat het armoedecijfer ontbreekt. Geen groep boven 80%.
- H11.30: binnen schulden telt alleen de achterstand onder 60% van de mediaan. Het totaal is context.
- H11.31: kale getallen hangen aan een URL met land, jaar en eenheid. De landenlijst staat hierboven.
