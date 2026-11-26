# Kader Bestaanszekerheid en sociale zekerheid (versie 2)

Peildatum: 2026-11-26. Bronnen gecontroleerd: 2026-11-26. Status: concept (thema en elk subthema).
Methode: `docs/methodiek.md` v1.17, hoofdstuk 4, 9 en H11. Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (BES-001 tot en met BES-051).

## Wat veranderde ten opzichte van versie 1

Versie 1 (31-10-2026, methodiek 1.2) blijft de bron van de EU-27-percentielen, de Nederlandse reeksen 2016-2025 en de basislijnen van armoederisico, armoedekloof, betalingsachterstand en armoederisico-65plus. Die cijfers zijn in deze run niet herberekend.

1. Het kostensubdoel heet overal `maatschappelijke-kosten`. De id `netto-budgettaire-last` is verwijderd. De omschrijving volgt 4.4 (H11.1, H11.39, les 10 en 20). Labels D1 en D8 zijn van dit subdoel gehaald (H11.20, zelfde tekst als jeugd-gezin).
2. `arbeidsongeschiktheid` is uitgewerkt tot ankerschaal (H11.50) en basislijn op acht CBS-metingen 2018-2025. Geen EU-27 van deze SEC. Daarom blijft het subthema `concept` tot de toetser oordeelt. 2025 is voorlopig; 2024 is definitief herzien (5,1 procent, niet 5,4).
3. `toeslagenstelsel` is niet tot een meetellende schaal gebracht: het kindgebonden budget heeft één snapshot (7 procent in 2020), huur- en zorgtoeslag hebben in de synthesestudie geen percentage, en drie metingen van dezelfde indicator ontbreken (H11.50). Terugvorderingen zijn als context toegevoegd (richting omstreden, aanname a-tsl-01). Het subthema blijft `concept` (H11.17).
4. Signalering (goedgekeurd): drie contextindicatoren in `schulden` voor P-04, P-23 en P-24. P-17 (stigma) en P-19 (studeschuld) als kennislacune KL-BES-019, koppeling `geen`.
5. Verkenning: niet-gebruik bijstand (35 procent, 2018) en AIO (30 procent, 2018) als toegangsindicatoren zonder schaal (a-mia-02, a-aow-02).
6. Groepsindeling 2024 bijgewerkt na CBS-actualisering 25-11-2026. Restgroep 142.242 (onder 5 procent, H11.32).
7. Regeerakkoord Aan de slag: inzet zonder getal voor deze indicatoren (BES-050). Geen `politiekDoel`.
8. Richting betalingsachterstand: glossary Material deprivation noemt payment arrears als deprivatie (BES-051), naast principes 19 en 20.

## 0. Volledigheid

| Subthema | Status | Wat af is | Wat niet |
|---|---|---|---|
| `minimuminkomen-armoede` | concept | armoederisico en armoedekloof: EU-27, richting consensus, basislijn. Niet-gebruik bijstand: 35% in 2018, zonder schaal. Kosten. | Voorwaarden bijstand (context). Geen numeriek politiek doel. Geen participatie-indicator (KL-BES-014) |
| `schulden` | concept | achterstand onder 60% mediaan telt mee. Totaal is context (H11.30). Drie contextindicatoren na signalering | Toegang tot schuldhulp zonder meting. Registerschulden zonder jaarreeks (KL-BES-018) |
| `aow-ouderen` | concept | armoederisico 65-plus telt mee. Niet-gebruik AIO: 30% in 2018, zonder schaal | AOW-leeftijd en participatie zonder waarde |
| `toeslagenstelsel` | concept | snapshot kindgebonden budget 7% (2020), kosten, vrijheid benoemd | Geen meetellende schaal. Huur- en zorgtoeslag zonder percentage. Terugvordering zonder waarde |
| `arbeidsongeschiktheid` | concept | CBS-reeks 2018-2025, ankerschaal 0 tot 14,4, basislijn, kosten | Acht metingen, niet tien. Geen EU-27. WIA-poort context |

## 1. Schaal en basislijn

P10, P25, P75 en P90 van de zes Eurostat-indicatoren uit versie 1 zijn percentielen van de 27 lidstaten, elk land één waarneming, niet bevolkingsgewogen. Formule: positie = (n-1) x p, lineaire interpolatie. In `kader.json` is p10 het kleinste getal.

Ankerschaal bij `armoede-arbeidsongeschikten`: 0 is het optimum (geen armoede in de groep, H11.50), 14,4 is de hoogste CBS-meting (2018). Gevoeligheid: beide ankers een kwart naar binnen (3,6 en 10,8). Geen Europese vergelijking.

Geen planbureauprognose gevonden voor de Eurostat-indicatoren (KL-BES-001). De basislijn daar is de standaardtrend over 2016-2025, ongewijzigd ten opzichte van versie 1. Bij arbeidsongeschikten: acht metingen, helling -1,458333 procentpunt per jaar, midden begrensd op 4,1, band 0 tot 4,8.

## 2. Minimuminkomen en armoede

Ongewijzigd meetellend: armoederisico 13,4% (2025) en armoedekloof 16,0% (2025), EU-27-schaal en basislijn uit versie 1. H11.20: D1, niet D4.

**niet-gebruik-bijstand** (verdeling, telt niet mee). Inspectie SZW, smalle definitie, 1 januari 2018: 35 procent van de rechthebbende huishoudens (BES-047). De synthesestudie herhaalt 35 procent en dateert de cel als 2021, het publicatiejaar van de Inspectie; de peildatum van de microdata is 2018. Geen latere landelijke meting met dezelfde definitie geopend. Geen schaal (KL-BES-015).

**Kosten:** `maatschappelijke-kosten`, zonder eurobedrag (H11.1). Noemer: 8.474.674 particuliere huishoudens op 1 januari 2026 (BES-023).

**Vrijheid:** voorwaarden bijstand blijven context (KL-BES-004).

## 3. Schulden

Meetellend ongewijzigd: `betalingsachterstand-lage-inkomens` 11,2% (2025). Het totaal 3,5% is context (H11.30). Richting lager-beter: principes 19 en 20, plus glossary Material deprivation (BES-051).

Drie contextindicatoren na de signaleringscheck (8.9, H11.51):

- `rondkomen-subjectief`: ilc_mdes09, NL 2025, som GRT 1,7 + DIF 5,6 + SOME 12,5 = 19,8 procent van de huishoudens (BES-049). Nibud 38 procent is een andere vraag (18-75, zelfstandig huishouden); niet optellen (P-04, KL-BES-021).
- `financiele-zorgen`: 28,1 procent van 18+ in 2025 (BES-048, P-23).
- `problematische-schulden-register`: 8,6 procent van de huishoudens op 1 januari 2025 (BES-048, P-24). Dashboard 2015-2025 niet als open jaartabel geopend (KL-BES-018).

Toegang tot schuldhulp blijft zonder meting (KL-BES-010, aanname a-sch-01).

## 4. AOW en ouderen

Meetellend ongewijzigd: armoederisico 65-plus 15,2% (2025). Definitie-asymmetrie blijft (KL-BES-013). CBS-pensioenontvangers 2024: 1,4 procent onder de CBS-grens (definitief, 3.347.100 personen).

**niet-gebruik-aio** (verdeling, telt niet mee): circa 30 procent in 2018 (BES-046). Eén meting, geen schaal (KL-BES-020, a-aow-02).

Relatief mediaaninkomen, arbeidsparticipatie en AOW-leeftijd blijven context.

## 5. Toeslagenstelsel

Niet tot meetellende schaal gebracht (H11.17). Kindgebonden budget: niet-gebruik 7 procent in 2020 (BES-046, Athmer et al.). CPB 2016 noemt 17 procent voor dezelfde regeling; dat is geen doorlopende reeks van één bron. Huurtoeslag, zorgtoeslag en Toeslagenwet: in de tabel "na". Ankerschaal vraagt drie metingen van dezelfde indicator.

Terugvorderingen: context, richting omstreden (minder fouten of minder correcties). Uitvoeringslast: vrijheid, niet gemeten. Kosten: `maatschappelijke-kosten`.

## 6. Arbeidsongeschiktheid

Uitgewerkt tot ankerschaal, status blijft concept.

CBS 86127NED, SEC arbeidsongeschikte, leeftijd totaal. Reeks 2018-2025: 14,4; 12,4; 9,1; 9,9; 6,1; 4,1; 5,1; 4,8. 2018-2024 definitief, 2025 voorlopig (BES-017). Huidig: 4,8 procent in 2025 (BES-044). Anker: 0 tot 14,4 (BES-045). Basislijn 2030 en 2035: midden 4,1, band 0 tot 4,8. Acht metingen, niet tien (KL-BES-007).

Richting lager-beter via principe 17, niet via artikel 20. D1, niet D4. WIA-poort is context (middel, omstreden, a-ao-01). Eurostat hlth_dpe010 (AROPE bij activiteitsbeperking) is een andere populatie en niet als schaal gebruikt.

## 7. Groepen en inkomen

Dimensie: sociaaleconomische categorie van de persoon, 1 januari 2024, na actualisering 25-11-2026 (BES-016, BES-017). Acht bladcodes: 7.099,7 + 1.474,3 + 72,2 + 572,5 + 544,3 + 3.347,1 + 3.993,3 + 408,1 = 17.511,5 duizend. Tabeltotaal T009002: 17.511,7 duizend. Institutioneel: 289 duizend (BES-020). Rest: 142.242. Som: 17.942.942 (BES-020).

| Groep | Personen | CBS-armoede 2024 | Kwetsbaar |
|---|---|---|---|
| werknemer | 7.099.700 | 1,6% | nee |
| zelfstandige | 1.474.300 | 3,4% | nee |
| werkloosheidsuitkering | 72.200 | 8,5% | nee |
| sociale voorziening | 572.500 | 21,6% | nee |
| arbeidsongeschikt | 544.300 | 5,1% | nee |
| pensioen | 3.347.100 | 1,4% | nee |
| schoolkind of student | 3.993.300 | 2,7% | nee |
| overig zonder inkomen | 408.100 | 12,1% | nee |
| institutioneel | 289.000 | onbekend | ja, data ontbreekt (H11.29) |
| rest | 142.242 | onbekend | ja, data ontbreekt (H11.29) |

Hoogste bekende aandeel 21,6%, onder de helft (H11.13). Grootste groep 39,6%. Rest 0,8% van de bevolking (H11.32). Inkomensindeling 2024 ongewijzigd (BES-025): laag 1.652.400, midden 4.957.200, hoog 1.652.400 huishoudens.

## 8. EU-27, 2025

Ongewijzigd ten opzichte van versie 1 (nagekeken door de toetser op 31-10-2026). Gesorteerd van laag naar hoog. Percentielen gebruiken alleen de 27 lidstaten.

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

ilc_mdes09 Nederland 2025 (context, geen percentielen): GRT 1,7, SOME 12,5, DIF 5,6, FEASY 23,8, EASY 36,1, VEASY 20,3 (BES-049).

CBS-reeks arbeidsongeschikten, gelezen op 2026-11-26: `86127NED`, filter Geslacht T001038, Leeftijd 10000, kenmerk 2017350, Perioden 2018JJ00 tot 2025JJ00.

## 9. Lessen 11 tot en met 23 (deze versie)

- Les 11 / H11.20: meetellende inkomens- en achterstandsindicatoren alleen D1. Kosten zonder D1/D8.
- Les 12 / H11.23, 27: AO-midden begrensd op 4,1; band binnen 0 tot 100.
- Les 13 / H11.22, 26: Eurostat-schalen 10 metingen. AO acht metingen, daarom anker, geen `nl-25jaar`.
- Les 14 / H11.24: AOW-leeftijd en WIA-poort blijven middel/context.
- Les 15 / H11.25: nergens soort wet. Regeerakkoord draagt geen getal.
- Les 16 / H11.29: groepen onder 80%, kwetsbaar bij ontbrekende data.
- Les 17 / H11.31: nieuwe kale getallen aan gefilterde URL's (BES-044, BES-045, BES-049).
- Les 18 / H11.21: niet-gebruik bijstand, AIO, toegang schuldhulp, WIA-poort benoemd. Participatie blijft lacune (KL-BES-014).
- Les 19: geen prognose, geen prognose+trend.
- Les 20 / 4.4: maatschappelijke kosten, geen netto budgettaire last.
- Les 21: verdeling is gemeten (armoedekloof, achterstand laag, AO, 65-plus).
- Les 22: onderkant van inkomen meetelt; bovenkant/participatie is kennislacune of context, niet weggelaten zonder noemen.
- Les 23: rest onder 5%. Geen twee meetellende subdoelen met overlap boven de helft toegevoegd.

## 10. Wat versie 1 al aan v1.2 had gezet

H11.6, H11.20 tot en met H11.31 uit de herstelronde van 31-10-2026 blijven gelden voor de Eurostat-subdoelen. Zie het toetsrapport van ronde 2.
