# Kader Jeugd en gezin (versie 1)

Peildatum: 2026-10-31. Bronnen gecontroleerd: 2026-10-31. Status: concept.
Methode: `docs/methodiek.md` v1.1, hoofdstuk 4, 5.4 en 11 (punten 1 tot en met 23). Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (JGD-001 tot en met JGD-027).

## Volledigheid

| Subthema | Volledigheid | Wat er ligt |
|---|---|---|
| `armoede-kinderen` | uitgewerkt, klaar om te toetsen | Armoederisico en ernstige deprivatie met EU-27-schaal, richting, basislijn 2030 en 2035. Kosten leeg (H11.1). Vrijheid zonder meting. |
| `kinderopvang` | grotendeels uitgewerkt | Verdeling: 25 uur of meer bij kinderen met AROPE, peiljaar 2024. Twee contextindicatoren (deelname onder 3 jaar en vanaf 3 jaar) met volledige EU-schaal en basislijn. Kosten leeg. Vrijheid zonder meting. |
| `jeugdzorg` | kennislacune | Structuur en rollen. Geen waarden, geen schaal, geen richting met bron. |
| `kindregelingen` | kennislacune | Structuur en rollen. Geen waarden. Hoogte van de regelingen is context. |

De startlijst uit methodiek H3 is aangehouden. Niets samengevoegd: kindregelingen zijn het instrument, armoede is de inkomensuitkomst. Een maatregel die allebei raakt, krijgt in de scoringsfase een overlapfactor.

## 1. Opbouw

| Subthema | Status | Subdoelen (rol) |
|---|---|---|
| `armoede-kinderen` | concept | armoederisico-kinderen (verdeling), materiele-deprivatie-kinderen (doel), netto-budgettaire-last (kosten), administratieve-lasten-inkomensondersteuning (vrijheid, lacune) |
| `kinderopvang` | concept | opvang-arope-25uur (verdeling), deelname-vanaf-3 (context), deelname-onder-3 (context), netto-budgettaire-last (kosten), administratieve-lasten-kinderopvang (vrijheid, lacune) |
| `jeugdzorg` | concept | onvervulde-hulpvraag-lage-inkomens (verdeling, lacune), wachttijd-jeugdhulp (doel, lacune), jeugdhulp-gebruik (context, lacune), gedwongen-kader (context, lacune), netto-budgettaire-last (kosten) |
| `kindregelingen` | concept | niet-gebruik-kindgebonden-budget (verdeling, lacune), hoogte-kindregelingen (context, lacune), administratieve-lasten-toeslagen (vrijheid, lacune), netto-budgettaire-last (kosten) |

Jeugdzorg en kindregelingen blijven concept zolang de definities voorlopig zijn (H11.17). Ze hebben nog geen subdoel dat meetelt.

## 2. Schaal, percentielen en basislijn

**Schaal.** P10, P25, P75 en P90 zijn lineair geïnterpoleerd (positie = (n-1) x p, zoals Excel PERCENTILE.INC). `p10` is het lage getal. Bij `lager-beter` hoort 100 bij `p10`. Dat omkeren doet het rekenmodel. Alle uitgewerkte schalen zijn EU-27, 27 landen. Landen met status p, b of u blijven in de schaal. De lijsten staan in paragraaf 8.

**Deelname minstens 1 uur.** Som van de Eurostat-categorieën 1 tot 29 uur en 30 uur of meer. Waar die som 0,1 punt afwijkt van 100 min nul uur, geldt de som van de twee categorieën.

**Basislijn.** Geen planbureauprognose geopend voor deze indicatoren (KL-JGD-001). Daarom de standaardtrend: kleinste kwadraten over de laatste 10 meetjaren, start op de laatste gebruikte meting (H11.11).

**H11.23, alle trends.** Het midden gaat niet voorbij de laagste of hoogste waarde in het gebruikte venster. De band loopt van geen verandering tot de helling maal 1,5. Midden en band blijven daarna binnen 0 en 100. Gepubliceerde percentages zijn op 1 decimaal afgerond, percentielen op 2 decimalen.

**Reeksbreuk.** Bij het armoederisico staat status b op 2016. Dat is het eerste jaar van het venster 2016-2025. 2015 valt buiten de laatste 10 meetjaren. In 2017-2025 is geen nieuwe b-vlag gezien. De 10 jaren tellen dus mee, op dezelfde manier als een vlag aan het begin van het venster.

**Kosten.** Leeg. Score 50 bij huidig beleid, 50 punten per 500 euro per huishouden per jaar (H11.1). D1 en D8 op het kosten-subdoel sluiten neveneffecten niet uit (H11.19).

## 3. Armoede onder kinderen

Uitgewerkt. Status blijft concept tot de toetser goedkeurt.

Twee indicatoren, geen derde. AROPE van kinderen is in 2025 12,7% (JGD-005). AROPE bevat het armoederisico en de ernstige deprivatie. Een aparte AROPE-score zou die twee dubbel tellen (KL-JGD-004).

1. **armoederisico-kinderen** (verdeling, D1). Personen jonger dan 18 jaar onder 60% van de nationale mediaan. NL 2025: 10,9%. EU-27: P10 12,02, P25 14,10, P75 22,20, P90 23,36. Nederland ligt onder P10. De getoonde score loopt tegen 100 aan. De pakketkeuze niet (H11.15).
2. **materiele-deprivatie-kinderen** (doel, D1). Ernstige materiële en sociale deprivatie, jonger dan 18 jaar. NL 2025: 2,1%. EU-27: P10 2,02, P25 3,40, P75 7,65, P90 12,72. Net boven P10.
3. **Kosten.** Leeg.
4. **Vrijheid.** Administratieve lasten bij gelijk doelbereik. Geen meting (KL-JGD-006). Zonder schaal telt het niet mee, dus de vrijheidscheck op D5 blijft gelden.

**Veld MED_EI.** De API noemt dit veld Median equivalised income. De datasetitel is de armoederatio. Voor de totale bevolking is MED_EI in 2025 13,4%, gelijk aan ilc_li41 (JGD-003). Voor kinderen is het personenantal 357 duizend (JGD-002). 357 / 0,109 is ongeveer 3,28 miljoen. MEAN_EI (13,8 in 2025) is niet gebruikt (KL-JGD-003).

**Definitie.** De ratio meet laag inkomen ten opzichte van andere inwoners, niet vermogen of armoede, en niet de CBS-armoedegrens (JGD-006). De grens van 60% mediaan is niet het eerste kwintiel (H11.18).

**Kinderen en SMSD.** Items die alleen bij volwassenen worden uitgevraagd, worden voor kinderen deels toegerekend. Eurostat spreekt van kinderen in een deprivatiecontext van het huishouden (JGD-007, KL-JGD-005).

**Richting.** Lager is beter. Het actieplan van de Europese pijler wil in 2030 minstens 15,00 miljoen mensen minder met AROPE (JGD-008). Eurostat herhaalt dat doel en volgt het via de AROPE-ratio (JGD-009). SMSD is onderdeel van die ratio (JGD-007). De Child Guarantee noemt persistent child poverty (JGD-014). Geen Nederlands streefpercentage geopend (KL-JGD-002). `politiekDoel` blijft leeg.

**Basislijn armoederisico, 2016-2025.** 14,8 (vlag b), 14,4, 13,1, 13,6, 14,1, 13,8, 12,7, 14,2, 13,7, 10,9. Helling -0,227273 per jaar. Bereik 10,9 tot 14,8. Ruwe trend 2030: 9,76. Midden stopt op 10,9 (H11.23). Band 2030: 9,2 tot 10,9. 2035: midden 10,9, band 7,5 tot 10,9.

**Basislijn deprivatie, 2016-2025.** 2,4, 2,6, 2,4, 2,4, 2,0, 1,7, 2,4, 2,7, 4,2, 2,1. Geen b-vlag. Helling +0,058788. 2024 (4,2) is een uitschieter zonder gemarkeerde breuk. Midden 2030: 2,4 (band 2,1 tot 2,5). Midden 2035: 2,7 (band 2,1 tot 3,0).

**H11.20 en H11.21.** Beide indicatoren meten de positie van alle minderjarigen in particuliere huishoudens, niet alleen wie al een regeling ontvangt. D4 staat er niet op: de ratio's meten geen toegang tot onderwijs of zorg. D1 is wel gedekt, dus een extra neveneffect op D1 telt in dit subthema niet nog eens (H11.6). D2, D4, D5 en D8 blijven neveneffecten. D5 blijft dat zolang de vrijheid-indicator geen schaal heeft.

## 4. Kinderopvang

Grotendeels uitgewerkt. Eén verdelingsindicator telt. Twee deelnamecijfers voor alle kinderen zijn context, omdat de richting omstreden is.

1. **opvang-arope-25uur** (verdeling, D4). Kinderen van 3 jaar tot de leerplichtige leeftijd die AROPE zijn en 25 uur of meer per week in formele opvang of formeel onderwijs zitten. NL 2024: 59,6%. EU-27 2024: P10 34,22, P25 54,50, P75 84,30, P90 89,24. Nederland zit tussen P25 en P75, dichter bij P25.
2. **deelname-vanaf-3** (context). Minstens 1 uur, alle kinderen in die leeftijd. NL 2025: 60,6 + 35,2 = 95,8%. P10 84,74, P90 98,20.
3. **deelname-onder-3** (context). Minstens 1 uur. NL 2025: 55,9 + 10,6 = 66,5%. P10 17,04, P90 59,94. Nederland ligt boven P90. Het grootste deel zit in 1 tot 29 uur, niet in 30 uur of meer.
4. **Kosten.** Leeg.
5. **Vrijheid.** Administratieve lasten. Geen meting (KL-JGD-012).

**Waarom 2024 bij de verdeling.** 2025 is 43,6 met statuscode u (JGD-012). De legenda bij die code is niet geopend. De laatste waarde zonder vlag is 59,6 in 2024 (KL-JGD-007).

**Reeks 2015-2024, 25 uur, kinderen met AROPE.** 26,8, 32,4, 41,8, 26,6, 21,6, 35,2, 50,5, 47,8, 61,9, 59,6. Helling +3,739394 per jaar. De reeks is grillig. Ruwe trend 2030: 82,0. Midden stopt op 61,9. Band 2030: 59,6 tot 93,3. Ruwe trend 2035: 100,7. Midden 61,9. Band 59,6 tot 100 (fysieke bovengrens). Dit is de rekenregel, geen precieze verwachting.

**Deelname vanaf 3 jaar, 2016-2025.** 95,5, 96,8, 89,9, 96,8, 95,4, 97,8, 97,2, 96,3, 95,9, 95,8. Helling +0,193939. Midden 2030: 96,8 (band 95,8 tot 97,3). Midden 2035: 97,7 (band 95,8 tot 98,7). 2018 (89,9) wijkt af, zonder b-vlag.

**Deelname onder 3 jaar, 2016-2025.** 53,0, 61,6, 56,8, 64,8, 67,6, 74,2, 72,3, 71,5, 78,9, 66,5. Helling +2,092121. Midden 2030: 77,0 (band 66,5 tot 82,2). Ruwe trend 2035: 87,4. Midden stopt op 78,9. Band 66,5 tot 97,9. De daling van 78,9 naar 66,5 heeft geen b-vlag en blijft in de reeks.

**Richting.** Hoger is beter alleen voor toegang van kinderen in need. De Child Guarantee wil effectieve toegang tot gratis vroegeschoolse opvang en onderwijs voor die kinderen (JGD-014). Eurostat zette de drempel op 25 uur naar aanleiding van de Barcelona-doelen (JGD-013). De aanbevelingstekst met de percentages 45 en 96 is in deze run niet geopend: EUR-Lex gaf geen leesbare tekst. Die percentages staan daarom niet als politiek doel. Of meer formele opvang voor alle kinderen beter is, zeker onder 3 jaar, is in Nederland omstreden. Die twee reeksen zijn context. Ze hebben geen uitkomstdoel, zodat ze D4 niet afdekken.

**Samenstelling.** Tot de leerplicht telt formeel onderwijs mee. In Nederland starten veel kinderen op hun vierde op de basisschool, terwijl de leerplicht bij vijf jaar begint (KL-JGD-010). Een verschuiving tussen opvang en school binnen de formele categorie verandert de indicator niet. Prijs en kwaliteit zijn niet gemeten. De garantie noemt free en effective. De indicator meet uren (KL-JGD-011).

**H11.6.** Alleen opvang-arope-25uur telt en meet D4. Neveneffecten op D4 vervallen in dit subthema. Arbeid van ouders en het armoederisico (D1) blijven neveneffecten. Scoringsruns moeten de overlap met armoede-kinderen benoemen als één maatregel op beide slaat.

In de EU was in 2024 het aandeel zonder formele opvang of onderwijs, van 3 jaar tot de leerplicht, hoger bij kinderen met AROPE (17,6%) dan zonder (8,7%) (JGD-013). Dat is een ander cijfer dan de 25-uursindicator.

## 5. Jeugdzorg en kindregelingen

**Jeugdzorg.** Alleen de structuur. Een hoger gebruik van jeugdhulp is geen richting: het kan toegang zijn of een groter probleem. De verdelingsindicator is daarom de onvervulde hulpvraag bij lage inkomens, niet het gebruik. Wachttijd heeft nog geen geopende wettekst voor de richting en geen reeks (KL-JGD-013). Een gedwongen kader is een gebod en blijft context (KL-JGD-014). Zonder schaal telt geen inhoudelijk subdoel mee. Het subthema kan niet worden goedgekeurd tot dat wel zo is (H11.17, H11.22).

**Kindregelingen.** De hoogte is context, dezelfde omstreden richting als de omvang van overdrachten. Het inkomenseffect hoort bij armoede-kinderen, niet als tweede score hier. Niet-gebruik van het kindgebonden budget is de bedoelde verdelingsindicator (H11.21) en heeft nog geen cijfer en geen kamertekst voor de richting (KL-JGD-015). Administratieve lasten zijn drie keer als vrijheid-lacune opgenomen (armoede, opvang, kindregelingen). Dat is overlap, geen drie metingen (KL-JGD-016).

## 6. Groepsindeling en inkomen

Dimensie leeftijd, 1 januari 2026. Totaal 18.130.208 (JGD-015, JGD-019). Iedereen valt in precies één groep: 0 tot en met 17 jaar, of 18 jaar of ouder. Geslacht is totaal mannen en vrouwen (JGD-017). Nationaliteit is totaal (JGD-018).

Som 0 tot en met 17 jaar: 166395, 166985, 165747, 170596, 184323, 174600, 176785, 177234, 179625, 183114, 182904, 187715, 184419, 189726, 193530, 198585, 200468, 202976. Uitkomst 3.285.727. Meerderjarigen: 18.130.208 min 3.285.727 = 14.844.481. De som van 18 jaar tot en met 104 jaar plus 105 jaar of ouder (100 personen, JGD-016) sluit op hetzelfde totaal.

| Groep | Personen | Onder CBS-armoedegrens | Kwetsbaar |
|---|---|---|---|
| minderjarig (0-17) | 3.285.727 | geen exacte cel. 0 tot 15 jaar: 2,9%. 15 tot 25 jaar: 4,6% | nee |
| meerderjarig (18+) | 14.844.481 | geen exacte cel. Totaal personen: 3,1% | nee |

De cijfers 2024 zijn voorlopig (JGD-026). Studentenhuishoudens tellen niet als arm of niet-arm. 0 tot 15 jaar: 76,8 duizend van 2.684,3 duizend. 15 tot 25 jaar: 97,5 van 2.123,4. Totaal: 551,3 van 17.507,3 (JGD-025, JGD-027).

Bovengrens voor minderjarigen: als alle 97,5 duizend armen van 15 tot 25 jaar 15, 16 of 17 jaar zijn, dan 76,8 + 97,5 = 174,3 duizend. Op ongeveer 3,29 miljoen is dat rond 5%, onder 50% (H11.13). De groepen zijn niet per definitie zonder buffer. `kwetsbaar` is false. Het exacte percentage voor 0 tot 18 jaar ontbreekt (KL-JGD-008).

Meerderjarigen zijn niet gesplitst in ouders en volwassenen zonder minderjarig kind (KL-JGD-017). Een 17-jarige ouder telt als minderjarig.

**Inkomen (H11.18), naast leeftijd.** Laag is het eerste kwintiel van het besteedbaar huishoudinkomen, midden het tweede tot en met vierde, hoog het vijfde. Harde regel 6.2.1 geldt voor laag. 83932NED, 2024: tien groepen van 826,2 duizend (JGD-021, JGD-022, JGD-023, JGD-024). Laag en hoog 1.652.400, midden 4.957.200. Totaalregel 8.262.200. Tien keer 826,2 duizend is 8.262,0 duizend. Het verschil van 0,2 duizend is afronding (KL-JGD-009). Dit zijn niet de 8.474.674 huishoudens op 1 januari 2026 (JGD-020) en niet de 18.130.208 inwoners.

## 7. Kennislacunes

De lijst staat in `kader.json` (KL-JGD-001 tot en met KL-JGD-017). De zwaarste voor een volgende ronde: jeugdzorg zonder reeks (KL-JGD-013), niet-gebruik van het kindgebonden budget (KL-JGD-015), de statuscode u bij de 25-uursreeks (KL-JGD-007), en het ontbreken van een planbureauprognose (KL-JGD-001).

Zoeken via de lokale SearXNG leverde geen treffers: de engines waren geblokkeerd of gaven een captcha. De cijfers en citaten komen uit rechtstreeks geopende pagina's van Eurostat, de Europese Commissie en het CBS.

## 8. Landwaarden EU-27

Percentielen op deze lijsten, gesorteerd van laag naar hoog. Vlaggen achter de waarde.

**Armoederisico, jonger dan 18, 2025 (JGD-001).** DK 9,2, NL 10,9, SI 11,6, FI 12,3, CY 12,7, CZ 13,7, PL 13,7, BE 14,5, LV 14,7, HR 15, DE 16, EE 16,2, IE 16,9, LT 16,9 p, PT 17,6, HU 18,3, SE 19,9, SK 20,4 b, MT 20,8, LU 22,2 b, AT 22,2, EL 22,8, FR 22,8, IT 23,2, RO 23,6, BG 27, ES 28,4.

**Ernstige deprivatie, jonger dan 18, 2025 (JGD-004).** HR 1,2, PL 1,7, SI 1,9, NL 2,1, AT 2,9, CY 3,1, FI 3,3, LV 3,5, PT 3,7, LT 3,8 p, CZ 4,6, EE 4,8, SE 5, DK 5,3, MT 5,6, LU 5,8 b, BE 6,8, DE 7, SK 7, IT 7,2, IE 8,1, FR 10, ES 10,4, HU 10,6, EL 15,9, BG 16,3, RO 21,1.

**25 uur of meer, AROPE, 3 jaar tot leerplicht, 2024 (JGD-012).** RO 11,1, IE 25,6, DE 31,7, AT 35,9, SK 38,9, HR 47, CZ 51,6, FR 57,4, LU 58,2 u, NL 59,6, PL 61,4, CY 67,1 u, SE 70,3, FI 72,6, BG 74,8, IT 76,3, EL 77,7, LT 81,3 p, EE 83,2, PT 84,2, MT 84,4 u, SI 85,4, LV 86,9, ES 88,8, HU 89,9 u, BE 92, DK 94,7 u.

**Minstens 1 uur, jonger dan 3 jaar, 2025 (JGD-010).** SK 1,8, CZ 7,9, RO 11,1, PL 21, HU 21,1, BG 22,1, EL 23,7, DE 26,2, IE 27, AT 30,9, HR 32,5, EE 34,8, IT 35,5, CY 42,4, FI 43,2, LT 43,8 p, LV 45,1, BE 48, MT 55,9, LU 56,4 b, ES 56,8, PT 57,9, SE 59,6, FR 59,7, SI 60,3, NL 66,5, DK 67,2.

**Minstens 1 uur, 3 jaar tot leerplicht, 2025 (JGD-011).** RO 78,2, PL 81,4, SK 84,2, CZ 85,1, DE 85,5, HR 86,1, EL 86,7, LU 88,1 b, BG 90, LT 91,1 p, FR 92,8, MT 93,4, AT 93,7, CY 94, IT 94,1, PT 95,2, EE 95,4, IE 95,6, NL 95,8, FI 96,1, DK 96,7, SI 97,2, ES 97,3, LV 97,6, SE 99,1, BE 99,5, HU 100.
