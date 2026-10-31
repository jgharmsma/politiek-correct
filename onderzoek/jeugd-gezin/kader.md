# Kader Jeugd en gezin (versie 2)

Peildatum: 2026-10-31. Bronnen gecontroleerd: 2026-10-31. Status: concept.
Methode: `docs/methodiek.md` v1.4, hoofdstuk 4, 5.4 en 11 (punten 1 tot en met 37). Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (JGD-001 tot en met JGD-062).

Versie 1 is het kader van vóór methodiek v1.4. Deze versie past dat kader aan. Het telt niet als herstelronde. Alle subthema's blijven `concept`.

Twee subthema's zijn volledig uitgewerkt: armoede onder kinderen en kinderopvang. Jeugdzorg en kindregelingen houden hun structuur, met een uitgevoerde zoektocht voor de terugvalregel, en zonder waarden.

SearXNG (`https://search.lan/search`) gaf op 2026-10-31 geen treffers. De engines waren geblokkeerd of gaven een captcha. De cijfers en citaten komen uit rechtstreeks geopende pagina's van Eurostat, de Europese Commissie en het CBS.

## Volledigheid

| Subthema | Volledigheid | Wat er ligt |
|---|---|---|
| `armoede-kinderen` | uitgewerkt | Armoederisico en ernstige deprivatie met EU-27-schaal, richting en basislijn. Overlap 2025 onder de helft van de gepubliceerde SMSD (H11.33). Bovenkant als kennislacune. Kosten zijn maatschappelijke kosten, leeg. |
| `kinderopvang` | uitgewerkt | Verdeling: 25 uur of meer bij kinderen met AROPE, peiljaar 2024. Twee contextindicatoren voor alle kinderen. Onder de 3 jaar met AROPE niet bruikbaar (KL-JGD-020). Kosten leeg. |
| `jeugdzorg` | terugvalregel, nog concept | Geopende CBS-tabellen meten gebruik of trajecten, niet onvervulde hulp naar inkomen. Geen schaal. |
| `kindregelingen` | terugvalregel, nog concept | Geen tabel voor niet-gebruik van het kindgebonden budget. Hoogte blijft context. Geen schaal. |

## 1. Opbouw

| Subthema | Status | Subdoelen (rol) |
|---|---|---|
| `armoede-kinderen` | concept | armoederisico-kinderen (verdeling), materiele-deprivatie-kinderen (doel), maatschappelijke-kosten (kosten), administratieve-lasten-inkomensondersteuning (vrijheid, lacune) |
| `kinderopvang` | concept | opvang-arope-25uur (verdeling), deelname-vanaf-3 (context), deelname-onder-3 (context), maatschappelijke-kosten (kosten), administratieve-lasten-kinderopvang (vrijheid, lacune) |
| `jeugdzorg` | concept | onvervulde-hulpvraag-lage-inkomens (verdeling, lacune), wachttijd-jeugdhulp (doel, lacune), jeugdhulp-gebruik (context, lacune), gedwongen-kader (context, lacune), maatschappelijke-kosten (kosten) |
| `kindregelingen` | concept | niet-gebruik-kindgebonden-budget (verdeling, lacune), hoogte-kindregelingen (context, lacune), administratieve-lasten-toeslagen (vrijheid, lacune), maatschappelijke-kosten (kosten) |

## 2. Schaal, percentielen en basislijn

**Schaal.** P10, P25, P75 en P90 zijn lineair geïnterpoleerd (positie = (n-1) x p). `p10` is het lage getal. Bij `lager-beter` hoort 100 bij `p10`. Dat omkeren doet het rekenmodel. De uitgewerkte schalen zijn EU-27, 27 landen. Landen met status p, b of u blijven in de schaal. De lijsten staan in paragraaf 8 en zijn in deze run opnieuw uit de API gehaald. De percentielen zijn gelijk aan versie 1.

**Deelname minstens 1 uur.** Som van de Eurostat-categorieën 1 tot 29 uur en 30 uur of meer.

**Basislijn.** Geen planbureauprognose geopend (KL-JGD-001). Daarom de standaardtrend: kleinste kwadraten over de laatste 10 meetjaren, start op de laatste gebruikte meting (H11.11). H11.35 geldt pas als er een officiële prognose is.

**H11.23 en H11.27.** Het midden gaat niet voorbij de laagste of hoogste waarde in het gebruikte venster. De band loopt van geen verandering tot de helling maal 1,5, en daarna binnen 0 en 100. De hellingen van het armoederisico, de deprivatie en de 25-uursreeks zijn in deze run opnieuw berekend en gelijk aan versie 1.

**Kosten (4.4, H11.1, H11.37).** Het kostensubdoel heet `maatschappelijke-kosten`. Het meet extra overheidsuitgaven plus verplichte private kosten, min besparingen. Belastingen, premies en toeslagen zijn overdrachten. Die horen later in het veld `budgettair` van een maatregel, niet in dit subdoel. Waarde en schaal blijven leeg. Score 50 bij huidig beleid, 50 punten per 500 euro per huishouden per jaar. `bereik` is null. Het subdoel heeft geen label D1 of D8 (H11.20).

## 3. Armoede onder kinderen

Uitgewerkt. Status blijft concept tot de toetser goedkeurt.

1. **armoederisico-kinderen** (verdeling, D1). Personen jonger dan 18 jaar onder 60% van de nationale mediaan. NL 2025: 10,9% (JGD-028). EU-27: P10 12,02, P25 14,10, P75 22,20, P90 23,36. Nederland ligt onder P10.
2. **materiele-deprivatie-kinderen** (doel, D1). Ernstige materiële en sociale deprivatie, jonger dan 18 jaar. NL 2025: 2,1% (JGD-030). EU-27: P10 2,02, P25 3,40, P75 7,65, P90 12,72.
3. **Kosten.** Maatschappelijke kosten, leeg.
4. **Vrijheid.** Administratieve lasten bij gelijk doelbereik. Geen meting (KL-JGD-006).

AROPE van kinderen is in 2025 12,7% (JGD-032). AROPE bevat het armoederisico, de ernstige deprivatie en een zeer lage werkintensiteit. Een aparte AROPE-score zou de eerste twee dubbel tellen (KL-JGD-004).

**H11.33.** In 2025 (JGD-048) is het aandeel kinderen met zowel een armoederisico als ernstige deprivatie 0,1 + 0,9 = 1,0 procentpunt. De gepubliceerde SMSD is 2,1. 1,0 / 2,1 = 48%, niet meer dan de helft. Beide subdoelen blijven daarom meetellen. De vier ernstige cellen sommeren tot 1,9, niet tot 2,1. De cellen met een armoederisico sommeren tot 10,8, tegen 10,9 in ilc_li02. Het verschil is afronding.

In 2024 is de overlap 0,5 + 2,1 = 2,6 procentpunt (JGD-050, JGD-049). De SMSD is dan 4,2 en de celsom 3,7. Ook als het gat van 0,5 geheel buiten de overlap valt, is 2,6 / 4,2 = 62%, boven de helft. 2024 is ook de uitschieter in de SMSD-reeks, zonder breukvlag. Omdat het peiljaar 2025 de drempel niet haalt, wordt de deprivatie niet naar context gezet. De hoofdagent zet de overlap in het sjabloon (KL-JGD-018).

**Onder- en bovenkant.** Beide indicatoren meten de onderkant. Een aandeel kinderen in een hoge inkomensgroep is niet gevonden. ilc_di01 heeft kwintielen zonder leeftijd (JGD-056). 86128NED meet alleen kinderen die arm zijn (JGD-055). Zonder richting uit wet of consensus zou zo'n aandeel context zijn (KL-JGD-019).

**Definitie.** De ratio meet laag inkomen ten opzichte van andere inwoners, niet de CBS-armoedegrens en niet het eerste kwintiel (JGD-006, H11.18). Voor kinderen worden deprivatie-items deels toegerekend vanuit volwassenen in het huishouden (JGD-007, KL-JGD-005).

**Richting.** Lager is beter, gedragen door het EU-doel van minstens 15,00 miljoen mensen minder met AROPE in 2030 (JGD-008, JGD-009) en door de Child Guarantee over persistent child poverty (JGD-014). Geen Nederlands streefpercentage geopend (KL-JGD-002). `politiekDoel` blijft leeg. De richting is `consensus`, niet `wet`: geen geopende wettekst noemt deze ratio.

**Basislijn armoederisico, 2016-2025.** 14,8 (vlag b), 14,4, 13,1, 13,6, 14,1, 13,8, 12,7, 14,2, 13,7, 10,9. Helling -0,227273 per jaar. De vlag b staat op het eerste jaar van het venster. 2015 valt buiten de laatste 10 meetjaren. Midden 2030 en 2035: 10,9. Band 2030: 9,2 tot 10,9. Band 2035: 7,5 tot 10,9.

**Basislijn deprivatie, 2016-2025.** 2,4, 2,6, 2,4, 2,4, 2,0, 1,7, 2,4, 2,7, 4,2, 2,1. Geen b-vlag. Helling +0,058788. 2024 (4,2) blijft in de reeks. Midden 2030: 2,4 (band 2,1 tot 2,5). Midden 2035: 2,7 (band 2,1 tot 3,0).

**H11.20 en H11.21.** Beide indicatoren gaan over alle minderjarigen in particuliere huishoudens, niet alleen over wie al een regeling ontvangt. D4 staat er niet op. Samen dekken ze D1, dus een extra neveneffect op D1 telt in dit subthema niet nog eens voor het deel dat deze indicatoren al meten (H11.6).

## 4. Kinderopvang

Uitgewerkt. Eén verdelingsindicator telt. Twee deelnamecijfers voor alle kinderen zijn context, omdat de richting omstreden is.

1. **opvang-arope-25uur** (verdeling, D4). Kinderen van 3 jaar tot de leerplichtige leeftijd die AROPE zijn en 25 uur of meer per week in formele opvang of formeel onderwijs zitten. NL 2024: 59,6% (JGD-035). EU-27 2024: P10 34,22, P25 54,50, P75 84,30, P90 89,24.
2. **deelname-vanaf-3** (context). Minstens 1 uur. NL 2025: 60,6 + 35,2 = 95,8% (JGD-038, JGD-039).
3. **deelname-onder-3** (context). Minstens 1 uur. NL 2025: 55,9 + 10,6 = 66,5% (JGD-042, JGD-043). Nederland ligt boven P90.
4. **Kosten.** Maatschappelijke kosten, leeg. De kinderopvangtoeslag is een overdracht en telt niet in dit subdoel.
5. **Vrijheid.** Administratieve lasten. Geen meting (KL-JGD-012).

**2025 met vlag u.** De 25-uurswaarde 2025 is 43,6 met status u (JGD-036). Die code betekent low reliability (JGD-053). De meting telt niet als huidige waarde en niet in de fit (H11.36). Het is geen vlag b, dus de jaren 2015-2024 blijven één reeks.

**Reeks 2015-2024, 25 uur, kinderen met AROPE.** 26,8, 32,4, 41,8, 26,6, 21,6, 35,2, 50,5, 47,8, 61,9, 59,6. Helling +3,739394 per jaar. Midden stopt op 61,9. Band 2030: 59,6 tot 93,3. Band 2035: 59,6 tot 100.

**Onder 3 jaar met AROPE.** De reeks heeft op 2015, 2019, 2023 en 2024 een vlag u, en geen 2025 (JGD-061, 2024 = 21,9). Zes jaren zonder die vlag (2016-2022) zijn te kort voor een schaal (H11.22, H11.26). Geen subdoel (KL-JGD-020). De verdeling dekt daardoor niet de leeftijd onder 3 jaar.

**Richting.** Hoger is beter voor toegang van kinderen in need (JGD-014). Eurostat zette de drempel op 25 uur (JGD-013). Of meer formele opvang voor alle kinderen beter is, is omstreden. Die twee reeksen zijn context en hebben geen uitkomstdoel, zodat ze D4 niet afdekken. De noemer van de verdelingsindicator bevat ook kinderen met 0 uur (H11.21).

**Samenstelling.** Tot de leerplicht telt formeel onderwijs mee. In Nederland starten veel kinderen op hun vierde op de basisschool (KL-JGD-010). Prijs en kwaliteit zijn niet gemeten (KL-JGD-011).

**Deelname vanaf 3 jaar, 2016-2025.** 95,5, 96,8, 89,9, 96,8, 95,4, 97,8, 97,2, 96,3, 95,9, 95,8. Helling +0,193939. Midden 2030: 96,8 (band 95,8 tot 97,3). Midden 2035: 97,7 (band 95,8 tot 98,7).

**Deelname onder 3 jaar, 2016-2025.** 53,0, 61,6, 56,8, 64,8, 67,6, 74,2, 72,3, 71,5, 78,9, 66,5. Helling +2,092121. Midden 2030: 77,0 (band 66,5 tot 82,2). Midden 2035: 78,9 (band 66,5 tot 97,9). De daling van 78,9 naar 66,5 heeft geen b-vlag.

## 5. Jeugdzorg en kindregelingen

**Jeugdzorg, terugvalregel.** Een hoger gebruik van jeugdhulp is geen richting. De bedoelde verdelingsindicator is onvervulde hulpvraag bij lage inkomens. Geopend: 84134NED telt jongeren met jeugdzorg, stopt in 2020 en noemt een trendbreuk (JGD-057). 85096NED telt vanaf 2021 trajecten naar verwijzer. De enige inhoudelijke dimensie naast de periode is de verwijzer (JGD-059). Geen inkomen, geen onvervulde vraag. Daarmee is de verdeling naar inkomen niet gemeten (KL-JGD-013). Het subthema blijft concept. Bij publicatie hoort de melding dat de verdeling naar inkomen niet is gemeten. Een gedwongen kader blijft context (KL-JGD-014).

**Kindregelingen, terugvalregel.** De hoogte is context. Niet-gebruik van het kindgebonden budget is de bedoelde verdelingsindicator. In de CBS-catalogus gaf een filter op toeslag alleen tabellen over wanbetalers met zorgtoeslag (JGD-060). Filters op kindgebonden, niet-gebruik en kinderbijslag gaven een lege lijst. Die lege respons zet het filter niet in de tekst, dus daar is geen citaat van. De verdeling naar inkomen is niet gemeten (KL-JGD-015). Het subthema blijft concept.

## 6. Groepsindeling en inkomen

Dimensie leeftijd, 1 januari 2026. Totaal 18.130.208 (JGD-015). De oude groep 18 jaar of ouder was 14.844.481 personen, 81,9%. Dat is meer dan 80% (H11.29). De groep is gesplitst. Iedereen valt in precies één groep. Er is geen restgroep (H11.32): de som is gelijk aan het totaal.

| Groep | Personen | Aandeel | Kwetsbaar |
|---|---|---|---|
| 0 tot en met 17 jaar | 3.285.727 | 18,1% | nee |
| 18 tot en met 66 jaar | 11.466.108 | 63,2% | nee |
| 67 jaar of ouder | 3.378.373 | 18,6% | nee |

De som van 67 tot en met 104 jaar plus 105 jaar of ouder (100 personen, JGD-062) sluit op 3.378.373. Minderjarigen zijn de groep waar het thema over gaat. Ouders zijn geen aparte groep (KL-JGD-017). Er is geen tweede indeling (H11.34).

**Kwetsbaarheid.** CBS-armoede van kinderen, 2024, voorlopig: 2,8% (JGD-054). De noemer is 3.260,0 duizend kinderen in particuliere huishoudens met waargenomen inkomen, niet de 3.285.727 inwoners (KL-JGD-008). Voor 18-66 is er geen eigen cel. De armen in de banden 15-25 tot en met 65-75 zijn 452,4 duizend, 3,9% van 11.466.108, en die teller bevat ook leeftijden buiten de groep. Voor 67+ zijn de armen van 65 jaar of ouder 54,7 duizend, 1,6% van 3.378.373, inclusief 65 en 66 jaar. Alle drie de bovengrenzen liggen onder 50%. De groepen zijn niet per definitie zonder buffer. `kwetsbaar` is false. De laagste inkomensgroep blijft kwetsbaar voor harde regel 6.2.1.

**Inkomen (H11.18), naast leeftijd.** Laag is het eerste kwintiel van het besteedbaar huishoudinkomen, midden het tweede tot en met vierde, hoog het vijfde. 83932NED, 2024: tien groepen van 826,2 duizend. Laag en hoog 1.652.400, midden 4.957.200. Het verschil van 0,2 duizend met de totaalregel is afronding (KL-JGD-009). De Eurostat-grens van 60% van de mediaan is een andere afbakening dan dit kwintiel.

## 7. Kennislacunes

De lijst staat in `kader.json` (KL-JGD-001 tot en met KL-JGD-020). Zwaarst voor een volgende ronde: de overlap net onder of net boven de helft (KL-JGD-018), de ontbrekende bovenkant (KL-JGD-019), jeugdzorg zonder verdelingsreeks (KL-JGD-013), niet-gebruik van het kindgebonden budget (KL-JGD-015), en het ontbreken van een planbureauprognose (KL-JGD-001).

## 8. Landwaarden EU-27

Percentielen op deze lijsten, gesorteerd van laag naar hoog. In deze run opnieuw opgehaald. Vlaggen achter de waarde.

**Armoederisico, jonger dan 18, 2025 (JGD-001).** DK 9,2, NL 10,9, SI 11,6, FI 12,3, CY 12,7, CZ 13,7, PL 13,7, BE 14,5, LV 14,7, HR 15, DE 16, EE 16,2, IE 16,9, LT 16,9 p, PT 17,6, HU 18,3, SE 19,9, SK 20,4 b, MT 20,8, LU 22,2 b, AT 22,2, EL 22,8, FR 22,8, IT 23,2, RO 23,6, BG 27, ES 28,4.

**Ernstige deprivatie, jonger dan 18, 2025 (JGD-004).** HR 1,2, PL 1,7, SI 1,9, NL 2,1, AT 2,9, CY 3,1, FI 3,3, LV 3,5, PT 3,7, LT 3,8 p, CZ 4,6, EE 4,8, SE 5, DK 5,3, MT 5,6, LU 5,8 b, BE 6,8, DE 7, SK 7, IT 7,2, IE 8,1, FR 10, ES 10,4, HU 10,6, EL 15,9, BG 16,3, RO 21,1.

**25 uur of meer, AROPE, 3 jaar tot leerplicht, 2024 (JGD-012).** RO 11,1, IE 25,6, DE 31,7, AT 35,9, SK 38,9, HR 47, CZ 51,6, FR 57,4, LU 58,2 u, NL 59,6, PL 61,4, CY 67,1 u, SE 70,3, FI 72,6, BG 74,8, IT 76,3, EL 77,7, LT 81,3 p, EE 83,2, PT 84,2, MT 84,4 u, SI 85,4, LV 86,9, ES 88,8, HU 89,9 u, BE 92, DK 94,7 u.

**Minstens 1 uur, jonger dan 3 jaar, 2025 (JGD-010).** SK 1,8, CZ 7,9, RO 11,1, PL 21, HU 21,1, BG 22,1, EL 23,7, DE 26,2, IE 27, AT 30,9, HR 32,5, EE 34,8, IT 35,5, CY 42,4, FI 43,2, LT 43,8 p, LV 45,1, BE 48, MT 55,9, LU 56,4 b, ES 56,8, PT 57,9, SE 59,6, FR 59,7, SI 60,3, NL 66,5, DK 67,2.

**Minstens 1 uur, 3 jaar tot leerplicht, 2025 (JGD-011).** RO 78,2, PL 81,4, SK 84,2, CZ 85,1, DE 85,5, HR 86,1, EL 86,7, LU 88,1 b, BG 90, LT 91,1 p, FR 92,8, MT 93,4, AT 93,7, CY 94, IT 94,1, PT 95,2, EE 95,4, IE 95,6, NL 95,8, FI 96,1, DK 96,7, SI 97,2, ES 97,3, LV 97,6, SE 99,1, BE 99,5, HU 100.
