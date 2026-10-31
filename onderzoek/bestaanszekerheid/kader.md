# Kader Bestaanszekerheid en sociale zekerheid (versie 1)

Peildatum: 2026-10-31. Bronnen gecontroleerd: 2026-10-31. Status: concept.
Methode: `docs/methodiek.md` v1.1, hoofdstuk 4 en 5.4, met H11 punten 11 tot en met 19 (v1.2-concept). Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (BES-001 tot en met BES-027).

De startlijst uit methodiek H3 is aangehouden. Geen subthema's samengevoegd: minimuminkomen, toeslagen, schulden, arbeidsongeschiktheid en AOW hebben verschillende instrumenten. Drie subthema's zijn uitgewerkt tot schaal, richting en basislijn. Twee blijven voorlopig (H11.17).

## 0. Volledigheid

| Subthema | Status | Wat af is | Wat niet |
|---|---|---|---|
| `minimuminkomen-armoede` | concept, definities uitgewerkt | armoederisico en armoedekloof: EU-27 P10/P90 en P25/P75, richting, basislijn 2030 en 2035, kosten-subdoel | voorwaarden bijstand (context, geen meting); geen numeriek politiek doel |
| `schulden` | concept, definities uitgewerkt | betalingsachterstand totaal en onder 60% mediaan, zelfde set | voorwaarden schuldhulp (context, geen meting) |
| `aow-ouderen` | concept, één doel telt mee | armoederisico 65-plus volledig; inkomensverhouding 65-plus ingevuld als context; kosten-subdoel | AOW-leeftijd (context, geen waarde); verhouding telt niet mee |
| `toeslagenstelsel` | concept, voorlopig | alleen het verplichte kosten-subdoel, zonder eurobedrag | niet-gebruik en uitvoeringslast: geen waarde, geen schaal |
| `arbeidsongeschiktheid` | concept, voorlopig | CBS-snapshot 2024 (5,4%) en kosten-subdoel | geen EU-schaal, geen basislijn; WIA-poort is context |

## 1. Schaal en basislijn

P10, P25, P75 en P90 zijn percentielen van de 27 lidstaten, elk land één waarneming, niet bevolkingsgewogen. Formule: positie = (n-1) x p, lineaire interpolatie, gelijk aan Excel PERCENTILE.INC. In `kader.json` is p10 het kleinste getal. Bij lager-beter hoort 100 bij p10. Dat omkeren doet het rekenmodel.

Vlag p (voorlopig) en vlag b (breuk) in de doorsnede 2025 halen een land niet uit de schaal (KL-BES-012).

De Nederlandse tijdreeksen hebben een breukvlag op 2016, het eerste jaar van het venster 2016-2025. Daarna zijn er tien meetjaren. Zoals bij wonen telt 2016 mee als start van de nieuwe reeks. Geen planbureauprognose van deze indicatoren gevonden (KL-BES-001). Daarom standaardtrend: kleinste kwadraten over 2016-2025, start op 2025. Het midden gaat niet voorbij de laagste of hoogste waarde in die periode (H11.16). De band loopt van geen verandering tot helling x 1,5.

## 2. Minimuminkomen en armoede

Uitgewerkt. Status blijft concept tot de toetser goedkeurt.

**armoederisico** (doel). Aandeel personen onder 60% van de nationale mediaan, na sociale overdrachten (BES-003). NL 2025: 13,4% (BES-001). EU-27: P10 12,04, P25 13,40, P75 19,05, P90 20,24. Nederland zit op P25. De bevolkingsgewogen waarde EU27_2020 in dezelfde dataset is 16,3 en telt niet mee in de percentielen.

Richting lager-beter: Grondwet artikel 20 lid 1 (BES-005) en het EU-doel om het aantal mensen met een armoederisico of sociale uitsluiting met minstens 15 miljoen te verminderen tot 2030 (BES-004). Dat doel wordt gevolgd via AROPE, niet via dit percentage. Daarom geen politiekDoel (KL-BES-002). Eurostat zegt dat de indicator geen welvaart of armoede meet, maar laag inkomen ten opzichte van andere inwoners (BES-003).

Reeks NL 2016-2025: 12,7 (vlag b), 13,2, 13,3, 13,2, 13,4, 14,4, 14,5, 13,0, 12,1, 13,4. Helling +0,012121 procentpunt per jaar. Basislijn 2030: 13,46 (13,40 tot 13,49). Basislijn 2035: 13,52 (13,40 tot 13,58). Het midden blijft binnen 12,1 en 14,5.

Controle, geen subdoel: CBS-armoede 2024 is 3,1% (BES-016, T009002, voorlopig). Andere definitie (CBS/SCP/Nibud) en een ander jaar (KL-BES-003). Het inkomensjaar achter SILC 2025 is hier niet apart bevestigd.

**armoedekloof** (verdeling). Afstand van het mediane inkomen van mensen onder de drempel tot die drempel, in procenten van de drempel (BES-008). NL 2025: 16,0%. P10 16,62, P25 18,35, P75 24,50, P90 26,36. Nederland ligt onder P10. De getoonde score loopt tegen 100 aan. De pakketkeuze rekent onbegrensd door (H11.15).

Reeks: 17,3 (vlag b), 17,8, 18,3, 17,1, 17,6, 19,0, 19,2, 17,4, 17,3, 16,0. Helling -0,072727. Het onbegrensde midden zakt onder 16,0, de laagste meting. H11.16 zet het midden op 16,0 voor 2030 en 2035. Band 2030: 15,45 tot 16. Band 2035: 14,91 tot 16.

Waarschuwing samenstelling. De kloof gaat alleen over mensen die al onder de drempel zitten. Schuift de groep, dan kan de kloof veranderen zonder dat dezelfde mensen erop vooruitgaan.

**Kosten.** Verplicht subdoel, zonder eurobedrag (H11.1). Noemer: 8.474.674 particuliere huishoudens op 1 januari 2026 (BES-023, BES-024).

**Vrijheid.** Voorwaarden in de bijstand zijn context. Geen meting van administratieve lasten bij gelijk doelbereik (KL-BES-004).

## 3. Schulden

Uitgewerkt.

**betalingsachterstand** (doel). Aandeel personen in een huishouden met een achterstand op hypotheek of huur, energie of afbetaling (BES-014). NL 2025: 3,5%. P10 4,22, P25 5,95, P75 10,55, P90 15,20. Nederland ligt onder P10 (H11.15).

Reeks totaal: 5,0 (vlag b), 4,6, 3,8, 4,0, 3,2, 2,6, 2,9, 2,6, 3,9, 3,5. Helling -0,171515. Basislijn 2030: 2,64 (2,21 tot 3,5). Het onbegrensde midden 2035 (1,78) ligt onder het minimum 2,6, dus het midden 2035 is 2,6 (0,93 tot 3,5).

**betalingsachterstand-lage-inkomens** (verdeling). Dezelfde achterstand onder 60% van de mediaan. NL 2025: 11,2%. P10 10,64, P25 13,35, P75 23,00, P90 31,98.

Reeks: 12,8 (vlag b), 14,1, 10,4, 13,1, 9,8, 9,1, 7,9, 7,7, 14,3, 11,2. Helling -0,259394. Basislijn 2030: 9,90 (9,26 tot 11,2). Basislijn 2035: 8,61 (7,31 tot 11,2). De sprong van 7,7 (2023) naar 14,3 (2024) heeft geen breukvlag.

De grens van 60% mediaan is niet het eerste kwintiel (H11.18). De indicator omvat huur en hypotheek en overlapt met wonen (KL-BES-009). Richting lager-beter steunt op Grondwet artikel 20 lid 3. Een glossary die deze reeks als deprivatie benoemt, is niet geopend.

**Kosten** en **voorwaarden schuldhulp** (context, KL-BES-010) zoals in het JSON-bestand.

## 4. AOW en ouderen

Het scorende subdoel is uitgewerkt. De inkomensverhouding is ingevuld maar telt niet mee.

**armoederisico-65plus** (verdeling). Personen van 65 jaar of ouder onder 60% van de mediaan. NL 2025: 15,2%. P10 8,94, P25 11,80, P75 25,25, P90 35,90. Nederland zit tussen P25 en P75, terwijl het totale armoederisico op P25 ligt. 65-plussers zitten in beide subthema's (KL-BES-011). De klasse Y_GE65 is niet de Nederlandse AOW-leeftijd (KL-BES-008).

Reeks: 9,0 (vlag b), 10,0, 10,8, 11,8, 11,6, 16,4, 17,1, 12,6, 12,4, 15,2. Helling +0,62 procentpunt per jaar. Bereik 9,0 tot 17,1. Onbegrensd midden 2030 is 18,3 en 2035 is 21,4. H11.16 zet het midden op 17,1. Band 2030: 15,2 tot 19,85. Band 2035: 15,2 tot 24,5. De sprong in 2021-2022 heeft geen breukvlag. De band is breed. Geen planbureauprognose gevonden.

**relatief-mediaaninkomen-65plus** (context). Verhouding van het mediane gestandaardiseerde inkomen van mensen boven 65 tot dat van mensen onder 65 (BES-013). De dataset heet 65+ en gebruikt Y_GE65, label 65 years or over. Of dat precies "above 65" is, is niet vastgesteld (KL-BES-008). NL 2025: 0,76. P10 0,66, P25 0,76, P75 0,91, P90 0,99. De richting is omstreden: hoe dicht het oudereninkomen bij het inkomen onder 65 moet liggen, is de pensioendiscussie. Daarom context, met de cijfers wel ingevuld. Reeks 2016-2025 daalt van 0,82 naar 0,76. Midden 2030 en 2035 begrensd op 0,73.

**aow-leeftijd** is context zonder waarde.

## 5. Toeslagen en arbeidsongeschiktheid

Voorlopig (H11.17). Geen subdoel dat meetelt, behalve dat het kosten-subdoel later de pakketkeuze voedt.

Toeslagen: niet-gebruik en uitvoeringslast zijn benoemd, niet gemeten (KL-BES-005). Terugvorderingen zijn niet als doel opgenomen. Minder terugvorderingen kunnen minder fouten of minder correcties zijn. Die richting is omstreden.

Arbeidsongeschiktheid: 5,4% van de personen met SEC arbeidsongeschikte woonde in 2024 in een arm huishouden volgens de CBS-grens (BES-016, 544,0 duizend personen, voorlopig). Geen EU-schaal (KL-BES-007). De WIA-poort is context.

## 6. Groepen en inkomen

Dimensie: sociaaleconomische categorie van de persoon, 1 januari 2024 (BES-018). De acht bladcodes tellen op tot 17.507.300, het totaal van 86127NED. Daar komen 289.000 personen in institutionele huishoudens bij (BES-020, BES-021, x 1 000) en een rest van 146.642. Som: 17.942.942, de bevolking in 2024 (BES-020, eenheid aantal). Op 1 januari 2026 telt de bevolking 18.130.208 en institutioneel 335 duizend. Die latere cijfers zitten niet in de indeling, omdat de armoedetabel stopt in 2024.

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
| institutioneel | 289.000 | onbekend | nee, criterium niet toetsbaar |
| rest | 146.642 | onbekend | nee, criterium niet toetsbaar |

21,6% is het hoogste aandeel, onder de helft (H11.13). Geen groep is per definitie zonder buffer. Studentenhuishoudens staan apart en horen niet bij de armen of de niet-armen (BES-017). Ze zitten wel in het persoonsaantal. De codes "Bron:" in dezelfde tabel (bijstand 503,5 duizend personen) zijn de voornaamste inkomensbron van het huishouden. Die indeling is niet gebruikt: ze deelt personen anders in dan de SEC van de persoon.

Inkomen naast de SEC (H11.18), besteedbaar huishoudinkomen 2024 (BES-025, BES-026, BES-027): laag 1.652.400, midden 4.957.200, hoog 1.652.400 huishoudens. Totaal in die tabel: 8.262.200. Dat is niet 8.474.674 huishoudens op 1 januari 2026. De harde regel geldt voor laag.

## 7. EU-27, 2025

Bronnen BES-001, BES-006, BES-009, BES-011 en BES-014. Gesorteerd van laag naar hoog.

- **Armoederisico:** CZ 9,6, BE 10,9, DK 11,8, SK 12,2 (b), IE 13, PL 13,2, NL 13,4, FI 13,4, HU 14, SI 14,3, LU 14,8 (b), CY 14,9, PT 15,4, SE 15,6, AT 15,9, DE 16,1, FR 16,3, MT 16,9, RO 18,4, IT 18,6, EE 19,5, ES 19,5, HR 19,5, EL 19,6, BG 21,2, LV 22, LT 22,6 (p).
- **Armoedekloof:** BE 14,6, NL 16,0, IE 16,5, CZ 16,7, FI 16,8, SI 17,4, CY 18,1, LU 18,6 (b), PL 19,7, DK 20,3, EE 20,4, SK 20,5 (b), FR 20,6, DE 21,7, EL 21,7, MT 22,5, AT 22,5, PT 22,6, SE 23,1, HU 24,4, IT 24,6, BG 25,1, RO 25,5, LT 26 (p), ES 26,9, HR 28, LV 29,9.
- **Achterstand totaal:** CZ 3,3, NL 3,5, PL 3,8, LT 4,5 (p), BE 5,1, PT 5,2, MT 5,6, DK 6,3, SI 6,3, LV 6,6, IT 6,8, DE 6,9, AT 7,2, SK 7,3, EE 7,6, LU 7,8 (b), HR 8, SE 8,5, HU 8,6, FR 10,4, FI 10,7, IE 11,6, CY 12, ES 13,2, BG 18,2, RO 18,5, EL 41,8.
- **Achterstand onder 60% mediaan:** LT 8,2 (p), PL 8,7, LV 10,1, DE 11, NL 11,2, PT 11,8, SI 13,2, MT 13,5, DK 13,7, IT 14, BE 14,1, HR 15,1, EE 15,7, LU 16,8 (b), CZ 18,3, AT 19,7, SK 20,7, SE 20,9, CY 22,1, FI 22,6, HU 23,4, ES 25,3, FR 26,1, IE 29,1, BG 36,3, RO 40,1, EL 75,6.
- **Armoederisico 65-plus:** SK 5,2 (b), LU 6,9 (b), CZ 8,4, BE 9,3, FI 9,9, SE 11,2, FR 11,6, DK 12, HU 13,8, PL 14,7, NL 15,2, RO 15,5, AT 16, ES 16,4, IT 17,2, PT 17,8, IE 18,8, DE 19,5, EL 20,9, BG 24,6, SI 25,9, MT 28,9, CY 33,2, EE 33,7, LT 39,2 (p), HR 39,4, LV 41,7.
- **Inkomensverhouding 65-plus (context):** LV 0,61, LT 0,62 (p), EE 0,65, HR 0,66, MT 0,72, CY 0,75, SI 0,75, NL 0,76, BG 0,77, DK 0,77, BE 0,80, CZ 0,82, DE 0,83, SE 0,84, FI 0,85, HU 0,86, IE 0,87, EL 0,88, PL 0,89, PT 0,91, RO 0,91, AT 0,93, FR 0,97, SK 0,98, IT 1,00, ES 1,06, LU 1,12 (b).
