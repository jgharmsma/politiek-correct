# Toetsrapport kader Bestaanszekerheid en sociale zekerheid, Ronde 1

Ronde 1 van maximaal 2 herstelrondes. Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/bestaanszekerheid/kader.json`, `kader.md`, `bronnen.json`.
Toetskader: `docs/methodiek.md` v1.1 met hoofdstuk 11 (v1.2-concept, punten 1-23), `docs/bronarchitectuur.md`, `onderzoek/README.md` en de lessen in `.claude/agents/pc-onderzoeker.md`.
Uitkomst bronscript (aangeleverd): 57 verwijzingen, alle citaten letterlijk gevonden, geen URL-fouten.

## Oordeel: **afgekeurd**

| Subthema | Status | Reden |
|---|---|---|
| `minimuminkomen-armoede` | **afgekeurd** | Blokkerend punt 1 (D4-label) en 2 (richting `wet` zonder dragende wet) |
| `schulden` | **afgekeurd** | Blokkerend punt 1 en 2 |
| `aow-ouderen` | **afgekeurd** | Blokkerend punt 1, 2 en 3 (definitie-asymmetrie 65-plus) |
| `toeslagenstelsel` | concept | Voorlopige definities, geen subdoel dat meetelt (H11.17) |
| `arbeidsongeschiktheid` | concept | Voorlopige definities, geen schaal en basislijn (H11.17) |
| Top-level | **afgekeurd** | Geen enkel uitgewerkt subthema is goedgekeurd |

De cijfers kloppen. Ik heb alle zes EU-27-doorsneden van 2025 en alle zes Nederlandse reeksen opnieuw opgehaald bij de Eurostat-API (ilc_li02 totaal en Y_GE65, ilc_li11, ilc_mdes05 TOTAL en B_60, ilc_pnp2) en de percentielen (P10, P25, P75, P90), de OLS-hellingen en alle twaalf basislijnwaarden met band nagerekend: geen afwijking groter dan een afrondingsverschil van 0,01 (`betalingsachterstand-lage-inkomens` laag 2030: 9,2545 is 9,25, het kader zegt 9,26). De CBS-aantallen van 86127NED, 85496NED en 71486ned heb ik ook opnieuw opgehaald. De problemen zitten in de indicatorlabels, de richtingsonderbouwing en één niet benoemde definitiekwestie, niet in de rekenkunde. De herstellen zijn klein.

## Blokkerende punten

1. **`kader.json`, subdoelen `armoederisico`, `armoedekloof` (minimuminkomen-armoede), `betalingsachterstand-lage-inkomens` (schulden) en `armoederisico-65plus` (aow-ouderen), veld `uitkomstdoelen` (D4): toegang valt zo buiten de pakketkeuze (H11.20).**
   - D4 is "toegang tot onderwijs, zorg, wonen en werk, ongeacht achtergrond" (methodiek 2). Deze vier indicatoren meten het aandeel mensen onder 60% van de mediaan, de afstand tot die grens, achterstanden of leeftijdsgroep. Dat is inkomenspositie, geen toegang. H11.20 zegt dat een subdoel alleen de uitkomstdoelen krijgt die het direct meet.
   - Het rekenmodel sluit neveneffecten uit op elk uitkomstdoel dat een meetellend subdoel draagt (`lib/rekenmodel/subthema.ts`, `gedekteDoelen`, regel 134). Daardoor telt in alle drie de uitgewerkte subthema's geen enkel neveneffect op D4: niet de toegang tot werk of activering bij strengere of lossere bijstandsvoorwaarden, niet de toegang tot krediet of schuldhulp, niet de toegang tot de arbeidsmarkt voor ouderen.
   - Dit is dezelfde fout als blokkerend punt 1 in de Wonen-ronde 2, en de herstelstappen daar waren bekend. Bij goedkeuring liggen subdoelen vast (4.2).
   - Herstel: haal D4 van deze vier subdoelen (D1 blijft). Of leg per subthema een toegangssubdoel of kennislacune vast (H11.21), bijvoorbeeld niet-gebruik van de bijstand, toegang tot schuldhulp, arbeidsparticipatie van ouderen.

2. **`kader.json`, `richtingOnderbouwing.soort` = `wet` bij `armoederisico`, `armoedekloof`, `betalingsachterstand`, `betalingsachterstand-lage-inkomens` en `armoederisico-65plus` (en bij `armoede-arbeidsongeschikten`, `niet-gebruik`): de aangehaalde wet draagt de richting niet.**
   - De bron is Grondwet artikel 20 lid 1 ("De bestaanszekerheid der bevolking en spreiding van welvaart zijn voorwerp van zorg der overheid") of lid 3 (recht op bijstand). Geen van beide noemt een armoederisicopercentage op 60% van de mediaan, een armoedekloof, een betalingsachterstand of een leeftijdsgroep. De maker zegt dat zelf in de `toelichting`: "Artikel 20 noemt dit percentage niet", "noemt de kloof niet", "noemt betalingsachterstanden niet". Soort `wet` zegt dan meer dan de bron draagt.
   - Bij `armoedekloof` en `betalingsachterstand` draagt geen enkel opgenomen citaat de richting: BES-008 is een definitie, BES-014 een datasetlabel. De toelichting bij betalingsachterstand zegt zelfs dat een zin die de indicator als deprivatie benoemt "in deze run niet geopend" is. Bij de kloof is lager-beter bovendien niet eenduidig: wie net onder de grens uit de armoede stijgt, vergroot de kloof (de maker benoemt dit zelf bij de samenstelling).
   - Richting en onderbouwing worden bevroren bij goedkeuring (4.2) en gaan op laag 3 naar buiten als "volgt uit de wet".
   - Herstel: zet `soort` op `consensus` en neem een bron op die de richting draagt (Eurostat Social Scoreboard of Europese pijler van sociale rechten, SCP of CBS-rapportage), met de Grondwet als context. Of toon dat een wet of kabinetsdoel de indicator zelf noemt. Voor de kloof: kies `context` als geen bron de richting draagt.

3. **`kader.json` en `kader.md`, `aow-ouderen` > `armoederisico-65plus`: definitie-asymmetrie en tegenstrijdig CBS-cijfer zijn niet benoemd (les 7).**
   - Het kader zet het Eurostat-armoederisico van 65-plussers (15,2%, tussen P25 en P75) als enig meetellend subdoel van het subthema. Het eigen groepenoverzicht (`kader.md` par. 6, BES-016) toont dat pensioenontvangers volgens de CBS-grens het laagste armoedeaandeel van alle groepen hebben: 1,4% (werknemers 1,7%). Dat verschil (factor 10) staat nergens bij dit subdoel. KL-BES-003 noemt het verschil alleen voor het totaalpercentage.
   - Het relatieve Eurostat-percentage telt geen eigen woning, vermogen of woonlasten. Dat werkt voor 65-plussers politiek ongelijk uit: de uitkomst "65-plussers zitten midden in Europa" leest links en rechts anders (AOW-adequaatheid tegenover vermogen en eigen woning). De les vraagt zulke indicatoren te benoemen.
   - Zonder deze vermelding krijgt laag 2 een probleem te zien dat de CBS-cijfers uit hetzelfde kader tegenspreken.
   - Herstel: voeg in `toelichting` en `kader.md` par. 4 een zin toe over wat de indicator niet meet (vermogen, eigen woning, woonlasten) en over de 1,4% van het CBS, plus een kennislacune. Overweeg hetzelfde bij het totale armoederisico (studenten en zelfstandigen met vermogen).

## Verbeterpunten (niet blokkerend)

1. **`politiekDoel` is overal `null`.** Er is geen doel gevonden dat dezelfde indicator noemt (KL-BES-002), en dat is verdedigbaar. Zoek wel nog naar een kabinetsdoel of Kamermotie over armoede en schulden, zodat de markering op de schaal niet leeg blijft.
2. **D1 en werk.** D1 omvat inkomen, werk, koopkracht, vermogen en belastingdruk. De drie uitgewerkte subthema's meten alleen de onderkant van het inkomen. Omdat D1 op die subdoelen staat, telt een neveneffect op werkaanbod, koopkracht van middeninkomens of belastingdruk nergens. Tegenover verhoging van uitkeringen staat dat het belangrijkste tegenargument (werkprikkel en arbeidsparticipatie) alleen via de kosten (D8) zichtbaar wordt. Ik blokkeer hier niet op: de Wonen-ronde 2 liet D1 op de overbelastingsindicatoren staan, en dit vraagt een besluit van de eigenaar. Overweeg een participatie- of uitstroomindicator met breed gedragen richting, of leg vast dat D1 hier alleen inkomenspositie dekt.
3. **Overlap tussen indicatoren.** Mensen onder 60% van de mediaan zitten in `armoederisico`, `armoedekloof`, `betalingsachterstand-lage-inkomens` en (voor 65-plus) `armoederisico-65plus`. Met gelijke gewichten telt deze groep meerdere keren mee in de themascore. KL-BES-009 en KL-BES-011 benoemen het, maar het besluit hoe daarmee om te gaan ligt bij de eigenaar. Scoringsruns moeten `overlapMet` invullen.
4. **Band van `armoederisico`** (13,40 tot 13,49 in 2030) is veel smaller dan de jaarlijkse schommeling in de reeks (12,1 tot 14,5 in tien jaar). De methodiek schrijft de band voor, dus dit is geen fout van de maker, wel schijnprecisie die op laag 2 niet als zekerheid mag worden gelezen. Idem voor `armoederisico-65plus`: de lineaire trend van 0,62 per jaar komt grotendeels uit de sprong van 2020 naar 2021 (11,6 naar 16,4) zonder breukvlag. Dat is een mogelijke meetwijziging (H11.16, les 2), niet vastgesteld. Het kader bakent dit af via de bounded midden, maar de helling blijft een extrapolatie van een niveauverschuiving.
5. **Bandbreedte-regel.** Het kader gebruikt overal "trend x 1,5" voor de band, ook na begrenzing van het midden. H11.16 zegt "de onbegrensde trend en geen verandering vormen de band". Dat is dezelfde regel als 4.3 als je de 1,5 meeleest, maar de Wonen-run lijkt voor RENT_FR de trend zonder 1,5 te gebruiken (12,9 min 2,84 x 5 is minus 1,3). Laat de eigenaar de bedoeling vastleggen.
6. **Groep `overig-buiten-statistiek`** (146.642) is een rest die door aftrekking van twee tabellen met verschillende peildatum en dekking is berekend, met `kwetsbaar: false` bij ontbrekende data. Het is eerlijk benoemd (KL-BES-006). Of dakloze mensen erin vallen (methodiek 5.4: per definitie zonder buffer) is niet vastgesteld. Zolang dat open is, is "geen kwetsbare groep" een aanname.
7. **`betalingsachterstand`: geen toegangsmeting** voor schuldhulp of krediet (H11.21). KL-BES-010 noemt wachttijden, maar niet als toegangssubdoel. Neem dat expliciet op, ook bij blokkerend punt 1.
8. **`niet-gebruik` en `armoede-arbeidsongeschikten`** hebben ook `D4` en soort `wet`. Bij goedkeuring van deze voorlopige subthema's gelden dezelfde herstelpunten 1 en 2.
9. **`bronnen.json`:** BES-022 wordt nergens gebruikt. `kader.md` noemt BES-001 tot en met BES-027 en verwijst naar H11 punten 11 tot en met 19. Punten 20 tot en met 23 bestaan inmiddels; zie blokkerend punt 1 (H11.20) en het ontbreken van een toegangssubdoel (H11.21).
10. **Schaalbronnen** (`schaal.bron.citaat`) zijn datasettitels, geen waarde. De percentielen zijn afgeleid uit 27 landwaarden die alleen in `kader.md` par. 7 staan. Het bronscript kan ze niet controleren. Ik heb ze opnieuw opgehaald en ze kloppen. Overweeg de landwaarden als bestand of als tabel bij de bron vast te leggen.
11. **`armoedekloof`** heeft een samenstellingseffect (zie blokkerend punt 2). Zet in de scoringsinstructie dat een maatregel die het armoederisico verlaagt de kloof kan laten stijgen en dat dit geen negatief effect op de situatie van dezelfde mensen is.

## Gecontroleerde claims

Opnieuw opgehaald op 2026-10-31 via de Eurostat-API en de CBS OData-API. Het bronscript controleerde alle citaten letterlijk; ik controleerde of ze de claim dragen en of de cijfers kloppen.

| # | Claim | Resultaat |
|---|---|---|
| 1 | EU-27 2025 armoederisico: P10 12,04, P25 13,40, P75 19,05, P90 20,24; NL 13,4; vlaggen LT p, LU b, SK b | Klopt (27 landen, geen ontbrekende) |
| 2 | EU-27 2025 armoedekloof: 16,62 / 18,35 / 24,50 / 26,36; NL 16,0 | Klopt |
| 3 | EU-27 2025 betalingsachterstand totaal: 4,22 / 5,95 / 10,55 / 15,20; NL 3,5 | Klopt |
| 4 | EU-27 2025 achterstand onder 60%: 10,64 / 13,35 / 23,00 / 31,98; NL 11,2 | Klopt |
| 5 | EU-27 2025 armoederisico 65-plus: 8,94 / 11,80 / 25,25 / 35,90; NL 15,2 | Klopt |
| 6 | EU-27 2025 inkomensverhouding 65-plus: 0,66 / 0,76 / 0,91 / 0,99; NL 0,76 | Klopt (0,656 en 0,988 afgerond) |
| 7 | Nederlandse reeksen 2016-2025 en breukvlag b op 2016 (zes reeksen) | Klopt; geen andere breukvlag in 2016-2025. Dezelfde conventie als Wonen (alle tien jaar na de breuk) |
| 8 | OLS-hellingen: +0,012121, -0,072727, -0,171515, -0,259394, +0,62, -0,007091 | Klopt |
| 9 | Basislijn 2030 en 2035 met begrenzing H11.16 en H11.23 en band trend x 1,5 (12 waarden) | Klopt, max. afrondingsverschil 0,01; middens binnen gemeten bereik, banden binnen 0 tot 100 |
| 10 | Sprong 65-plus 2020 naar 2021 (11,6 naar 16,4) en achterstand 2023 naar 2024 (7,7 naar 14,3) zonder breukvlag | Klopt; niet verklaard in de bron; zie verbeterpunt 4 |
| 11 | BES-005 Grondwet art. 20 lid 1 en lid 3 | Tekst klopt, maar draagt de richting van deze indicatoren niet (blokkerend punt 2) |
| 12 | BES-004 EU-doel 15 miljoen, gevolgd via AROPE | Klopt; draagt terecht dat `politiekDoel` voor dit percentage leeg is |
| 13 | BES-003 "does not measure wealth or poverty" | Klopt; draagt de waarschuwing, maar ook de definitiekwestie van blokkerend punt 3 |
| 14 | BES-013 "aged above 65" tegenover dataset Y_GE65 "65 years or over" | Klopt, verschil terecht als KL-BES-008 benoemd |
| 15 | CBS 86127NED 2024: SEC-groepen en aandelen (1,7; 3,9; 9,5; 21,6; 5,4; 1,4; 3,0; 12,5) | Klopt; som 17.507,3 duizend; partitie sluit (uitkering 4.533,9 = 73,3 + 573,6 + 544,0 + 3.343,0) |
| 16 | CBS 3,1% armoede 2024 (T009002) | Klopt |
| 17 | 85496NED: bevolking 2024 17.942.942, institutioneel 289 duizend; 2026 18.130.208 en 335 duizend | Klopt; rest 146.642 rekenkundig juist |
| 18 | 71486ned: 8.474.674 particuliere huishoudens op 1 januari 2026 | Klopt |
| 19 | 83932NED: 10 x 826,2 duizend, kwintielen 1.652.400 / 4.957.200 / 1.652.400 | Klopt (H11.18) |
| 20 | Kwetsbaarheid H11.13: geen groep boven 50% | Klopt; hoogste 21,6%. Rest en institutioneel zijn niet toetsbaar, zie verbeterpunt 6 |
| 21 | Schaalbreedte per procentpunt: armoederisico 12,2, kloof 10,3, achterstand 9,1, achterstand laag 4,7, 65-plus 3,7 punten | Geen domineerde indicator zoals bij Wonen `woningtekort` |

Niet van toepassing in de kaderfase: kwadranten, steelman, spiegelrun, blind scoren en publiekstekst. Eenzijdigheid is getoetst op het niveau van indicatoren en uitkomstdoel-labels (blokkerend punt 1, verbeterpunten 2 en 3).

## Verslag aan de hoofdagent

Kader afgekeurd in ronde 1, met twee herstelrondes over. Bronnen en cijfers kloppen volledig, alle Eurostat- en CBS-waarden zijn opnieuw opgehaald en nagerekend. De drie uitgewerkte subthema's zijn afgekeurd op dezelfde twee punten en `aow-ouderen` daarbovenop op een derde. `toeslagenstelsel` en `arbeidsongeschiktheid` blijven concept.

- Blokkerend 1: D4 op de verdelingsindicatoren sluit toegangseffecten uit (H11.20).
- Blokkerend 2: richting `wet` op indicatoren die de Grondwet niet noemt.
- Blokkerend 3: definitie-asymmetrie en CBS-tegenstrijd (1,4%) bij 65-plus niet benoemd.
