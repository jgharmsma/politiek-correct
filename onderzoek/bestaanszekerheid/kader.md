# Kader Bestaanszekerheid en sociale zekerheid (versie 3)

Peildatum: 2026-11-26. Bronnen gecontroleerd: 2026-11-26. Status thema: goedgekeurd (pilot). Gewijzigde subthema's: `concept`.
Methode: `docs/methodiek.md` v1.17, hoofdstuk 4, 9 en H11. Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (BES-001 tot en met BES-059).

## Wat veranderde ten opzichte van versie 2

Herstelronde na `kader.toets-2.md`. `minimuminkomen-armoede` blijft `goedgekeurd`; alleen H4-toelichtingen (CBS-armoede 3,0 procent in 2024; zelfstandigen 3,4 procent; schoolkind of student 2,7 procent).

1. **B1 toeslagenstelsel.** Twee meetellende uitkomsten met ankerschaal en basislijnband: zorgtoeslag 12,4 procent (CPB 2021, personen) en huurtoeslag 12,0 procent (CPB 2021, huishoudens). Bronnen met reikwijdte huur en zorg: CPB Onbenut recht (BES-053) en Panteia/Leiden-monitor 2021 (BES-054). Kindgebonden budget is context (8,5 procent in 2021). De SZW-synthese (BES-046) is niet gebruikt voor huur of zorg: die tabel heeft daar geen percentage.
2. **B2 arbeidsongeschiktheid.** Tweede meetellende uitkomst: aandeel werkenden WGA-gedeeltelijk 48,3 procent in 2024 (UWV, BES-055), anker 46,3 tot 100, zes metingen 2019-2024. De WIA-drempel blijft context (H11.24).
3. **B3 schulden, rondkomen.** Noemer hersteld naar personen in particuliere huishoudens (BES-052, persoonsweging RB050a). Nibud blijft een andere vraag.
4. **H1.** Schulden: registerproblematiek telt mee (8,6 procent in 2025; 8,3 in 2018; 8,6 in 2015). AOW: AIO-niet-gebruik telt mee (CBS 29,8 procent in 2018; Rekenkamer 48 tot 56 procent in 2017).
5. **H2.** H11.50 sluit een ankerschaal bij minder dan drie metingen niet categorisch uit; de voorwaarde is een basislijn met band. Die lezing staat in de ankers van toeslagen, AIO en registerschulden. Bijstand blijft zonder schaal (goedgekeurde kern, alleen KL-BES-015).
6. **H3.** AO-armoede: acht metingen na de CBS-meetwijziging, minstens vijf, dus standaardtrend op de periode na de breuk (H11.16). H11.50 geeft geen vrijstelling.
7. **H4.** Toelichtingen en afronding: bladsom plus institutioneel plus rest is 200 lager dan `totaalPersonen`; kwintielen 200 huishoudens lager dan hun tabeltotaal. Belastingen zijn overdrachten, niet maatschappelijke kosten (KL-BES-014).
8. **H5.** AIO: CBS/SVB 29,8 procent in 2018 en Rekenkamer 48 tot 56 procent in 2017, met jaar en methode.
9. **H6.** P-04 koppelt aan `rondkomen-subjectief` (personen). P-23 aan `financiele-zorgen`. P-24 aan `problematische-schulden-register` (nu meetellend). `signalering.json` is in deze ronde niet gewijzigd.

## 0. Volledigheid

| Subthema | Status | Wat af is | Wat niet |
|---|---|---|---|
| `minimuminkomen-armoede` | goedgekeurd | armoederisico en armoedekloof: EU-27, richting consensus, basislijn. Niet-gebruik bijstand: 35% in 2018, zonder schaal. Kosten. | Voorwaarden bijstand (context). Geen numeriek politiek doel |
| `schulden` | concept | achterstand onder 60% mediaan telt mee. Registerschulden telt mee (anker). Totaal achterstand is context (H11.30). Rondkomen als personen (context) | Toegang tot schuldhulp zonder meting. Dashboardjaren 2019-2024 niet geopend |
| `aow-ouderen` | concept | armoederisico 65-plus telt mee. AIO-niet-gebruik telt mee (anker, twee methoden) | AOW-leeftijd en participatie zonder waarde |
| `toeslagenstelsel` | concept | zorgtoeslag en huurtoeslag meetellend, anker plus band. KGB context. Kosten, vrijheid benoemd | Geen EU-27. Uitvoeringslast en terugvordering zonder waarde |
| `arbeidsongeschiktheid` | concept | CBS-armoede 2018-2025, anker 0 tot 14,4. WGA-gedeeltelijk werkenden 2019-2024, anker 46,3 tot 100 | Acht en zes metingen, niet tien. Geen EU-27 van de SEC. WIA-poort context |

## 1. Schaal en basislijn

P10, P25, P75 en P90 van de zes Eurostat-indicatoren uit versie 1 zijn percentielen van de 27 lidstaten, elk land één waarneming, niet bevolkingsgewogen. Formule: positie = (n-1) x p, lineaire interpolatie. In `kader.json` is p10 het kleinste getal.

Ankerschaal waar geen EU-27 en geen tien Nederlandse metingen zijn (H11.50). Bij lager-beter is 100 het optimum 0 (probleem bestaat niet) en 0 de slechtste meting of de bovenkant van de basislijn. Bij hoger-beter (WGA-participatie) is 100 volledige participatie van de groep met verdiencapaciteit.

Geen planbureauprognose gevonden voor de Eurostat-indicatoren (KL-BES-001). De basislijn daar is de standaardtrend over 2016-2025, ongewijzigd ten opzichte van versie 1. Bij AO-armoede: acht metingen na de meetwijziging, helling -1,458333 procentpunt per jaar, midden begrensd op 4,1, band 0 tot 4,8 (H3, H11.16).

## 2. Minimuminkomen en armoede

Ongewijzigd meetellend: armoederisico 13,4% (2025) en armoedekloof 16,0% (2025), EU-27-schaal en basislijn uit versie 1. H11.20: D1, niet D4. H4: CBS-armoede 3,0 procent in 2024 (definitief), niet 3,1; SEC zelfstandigen 3,4 procent en schoolkind of student 2,7 procent.

**niet-gebruik-bijstand** (verdeling, telt niet mee). Inspectie SZW, smalle definitie, 1 januari 2018: 35 procent van de rechthebbende huishoudens (BES-047). Geen latere landelijke meting met dezelfde definitie geopend. H11.50 laat een anker bij één meting alleen toe met een onderbouwde band; die is hier niet gemaakt. Schaal null (KL-BES-015).

**Kosten:** `maatschappelijke-kosten`, zonder eurobedrag (H11.1). Noemer: 8.474.674 particuliere huishoudens op 1 januari 2026 (BES-023). Belastingen zijn overdrachten (4.4), niet dit subdoel (KL-BES-014).

**Vrijheid:** voorwaarden bijstand blijven context (KL-BES-004).

## 3. Schulden

Meetellend: `betalingsachterstand-lage-inkomens` 11,2% (2025) en `problematische-schulden-register` 8,6% (1 januari 2025). Het SILC-totaal 3,5% is context (H11.30). Richting lager-beter: principes 19 en 20, plus glossary Material deprivation (BES-051).

Register: 8,6 procent in 2015, 8,3 procent in 2018 (BES-059), 8,6 procent in 2025 (BES-048). Anker 0 tot 8,6. 2017 (7,8 procent) heeft een registratievoorbehoud. Dashboard 2019-2024 niet als open jaartabel geopend.

Context na de signaleringscheck (8.9, H11.51):

- `rondkomen-subjectief`: ilc_mdes09, NL 2025, som GRT 1,7 + DIF 5,6 + SOME 12,5 = 19,8 procent van de personen in particuliere huishoudens (BES-049, BES-052). Nibud 38 procent is een andere vraag; niet optellen (P-04, KL-BES-021).
- `financiele-zorgen`: 28,1 procent van 18+ in 2025 (BES-048, P-23).

Toegang tot schuldhulp blijft zonder meting (KL-BES-010, aanname a-sch-01).

## 4. AOW en ouderen

Meetellend: armoederisico 65-plus 15,2% (2025) en niet-gebruik AIO. Definitie-asymmetrie blijft (KL-BES-013). CBS-pensioenontvangers 2024: 1,4 procent onder de CBS-grens (definitief, 3.347.100 personen).

**niet-gebruik-aio** (doel, telt mee). CBS/SVB: 29,8 procent van de potentieel rechthebbende huishoudens op 1 januari 2018 (BES-057). Rekenkamer: 48 tot 56 procent in 2017, andere inkomensbestanden (BES-056). De synthesestudie zet beide naast elkaar (BES-046, H5). Anker 0 tot 56, band van 29,8 tot 56 (H11.50, korte reeks).

Relatief mediaaninkomen, arbeidsparticipatie en AOW-leeftijd blijven context.

## 5. Toeslagenstelsel

Twee meetellende uitkomsten (B1). CPB Onbenut recht, peil 2021: zorgtoeslag 12,4 procent van de rechthebbende personen; huurtoeslag 12,0 procent van de rechthebbende huishoudens (BES-053, BES-054). Reeks 2018-2021: zorg van ongeveer 11 naar 12,4; huur van 10 naar 12 (2018-2019 rond 10, daarna rond 12). Anker met band omdat er geen EU-27 is en geen tien metingen (H11.50). Panteia 2021 (andere telling): 11,8 / 11,0 / 8,0. Niet optellen.

Kindgebonden budget is context: 8,5 procent in 2021 (CPB), 7 procent in 2020 in de SZW-synthese (Athmer et al.). Huur en zorg staan in die synthesestudie niet als percentage; hun ontbreken daar bewijst geen datalacune (H5).

Terugvorderingen: context, richting omstreden. Uitvoeringslast: vrijheid, niet gemeten. Kosten: `maatschappelijke-kosten`.

## 6. Arbeidsongeschiktheid

Twee meetellende uitkomsten.

CBS 86127NED, SEC arbeidsongeschikte, leeftijd totaal. Reeks 2018-2025: 14,4; 12,4; 9,1; 9,9; 6,1; 4,1; 5,1; 4,8. 2018-2024 definitief, 2025 voorlopig (BES-017). Huidig: 4,8 procent in 2025 (BES-044). Anker: 0 tot 14,4 (BES-045). Basislijn 2030 en 2035: midden 4,1, band 0 tot 4,8. H3: de nieuwe CBS/SCP/Nibud-maat is een meetwijziging (H11.16). Na de breuk zijn er acht metingen, minstens vijf, daarom standaardtrend op die periode. H11.50 verruimt de schaal, niet de trendregel.

UWV, WGA-gedeeltelijk (35-80 procent): 47,2; 46,3; 47,9; 49,2; 48,8; 48,3 procent werkenden einde jaar 2019-2024. Huidig 48,3 in 2024. Anker 46,3 (slechtste jaar) tot 100 (iedereen in deze groep met verdiencapaciteit werkt). Helling +0,40857 procentpunt per jaar. Midden begrensd op 49,2. Dit is participatie, niet de WIA-poort (H11.24). D4.

Richting armoede lager-beter en participatie hoger-beter via principe 17, niet via artikel 20. WIA-poort blijft context (middel, omstreden, a-ao-01). Eurostat hlth_dpe010 is een andere populatie en niet als schaal gebruikt.

## 7. Groepen en inkomen

Dimensie: sociaaleconomische categorie van de persoon, 1 januari 2024, na actualisering 25-11-2026 (BES-016, BES-017). Acht bladcodes: 7.099,7 + 1.474,3 + 72,2 + 572,5 + 544,3 + 3.347,1 + 3.993,3 + 408,1 = 17.511,5 duizend. Tabeltotaal T009002: 17.511,7 duizend. Institutioneel: 289 duizend (BES-020). Rest: 142.242. De afgeronde bladsom plus institutioneel plus rest is 200 lager dan 17.942.942 (BES-020). Dat is afronding, geen ontbrekende bevolkingsgroep (H4, KL-BES-006).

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

Hoogste bekende aandeel 21,6%, onder de helft (H11.13). Grootste groep 39,6%. Rest 0,8% van de bevolking (H11.32). Inkomensindeling 2024 (BES-025): laag 1.652.400, midden 4.957.200, hoog 1.652.400 huishoudens. Die drie sommen zijn 200 huishoudens lager dan het tabeltotaal 8.262.200.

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

ilc_mdes09 Nederland 2025 (context, geen percentielen): GRT 1,7, SOME 12,5, DIF 5,6, FEASY 23,8, EASY 36,1, VEASY 20,3 (BES-049). Som GRT+DIF+SOME = 19,8 procent van de personen in particuliere huishoudens (BES-052), niet van de huishoudens.

CBS-reeks arbeidsongeschikten, gelezen op 2026-11-26: `86127NED`, filter Geslacht T001038, Leeftijd 10000, kenmerk 2017350, Perioden 2018JJ00 tot 2025JJ00.

## 9. Lessen 11 tot en met 23 (deze versie)

- Les 11 / H11.20: meetellende inkomens- en achterstandsindicatoren D1. WGA-participatie D4. Kosten zonder D1/D8.
- Les 12 / H11.23, 27: AO-armoede midden begrensd op 4,1; WGA-participatie midden op 49,2; band binnen 0 tot 100.
- Les 13 / H11.22, 26: Eurostat-schalen 10 metingen. Korte reeksen: anker (H11.50), geen `nl-25jaar`.
- Les 14 / H11.24: AOW-leeftijd en WIA-poort blijven middel/context. WGA-werkenden is uitkomst, geen drempel.
- Les 15 / H11.25: nergens soort wet. Regeerakkoord draagt geen getal.
- Les 16 / H11.29: groepen onder 80%, kwetsbaar bij ontbrekende data.
- Les 17 / H11.31: kale getallen alleen als het citaat een unieke gefilterde waarde is, of een langere unieke zin.
- Les 18 / H11.21: AIO en zorg-/huurtoeslag meten toegang tot de regeling. Toegang schuldhulp en WIA-poort blijven zonder meting.
- Les 19: geen prognose, geen prognose+trend.
- Les 20 / 4.4: maatschappelijke kosten, overdrachten niet in kosten (KL-BES-014).
- Les 21: verdeling is gemeten (armoedekloof, achterstand laag, AO-armoede, 65-plus, huurtoeslag).
- Les 22: onderkant van inkomen meetelt; WGA-participatie meetelt; ouderenparticipatie is context.
- Les 23: rest onder 5%. Panteia: overlap niet-gebruik huur en zorg onder de helft van de kleinste groep.

## 10. Wat versie 1 al aan v1.2 had gezet

H11.6, H11.20 tot en met H11.31 uit de herstelronde van 31-10-2026 blijven gelden voor de Eurostat-subdoelen. Zie het toetsrapport van ronde 2.
