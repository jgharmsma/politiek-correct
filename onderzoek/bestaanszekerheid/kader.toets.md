# Toetsrapport kader Bestaanszekerheid en sociale zekerheid, Ronde 2

Ronde 2 (herstelronde 1 van maximaal 2). Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/bestaanszekerheid/kader.json`, `kader.md`, `bronnen.json`.
Toetskader: `docs/methodiek.md` v1.2 met hoofdstuk 11 (punten 1-31), `docs/bronarchitectuur.md`, `onderzoek/README.md` en de lessen in `.claude/agents/pc-onderzoeker.md`.
Uitkomst bronscript (aangeleverd): 76 verwijzingen, alle citaten letterlijk gevonden, geen dubbelzinnige getallen, geen URL-fouten.

## Oordeel: **goedgekeurd** (drie subthema's), twee subthema's blijven concept

| Subthema | Status | Reden |
|---|---|---|
| `minimuminkomen-armoede` | **goedgekeurd** | Blokkerende punten 1 en 2 uit ronde 1 opgelost. Geen nieuwe blokkerende punten. |
| `schulden` | **goedgekeurd** | Idem. H11.30 correct toegepast (totaal context, deelgroep telt). |
| `aow-ouderen` | **goedgekeurd** | Idem, en punt 3 (definitie-asymmetrie, CBS 1,4%) is benoemd. |
| `toeslagenstelsel` | concept | Voorlopige definities, geen subdoel dat meetelt (H11.17). Niet beoordeeld op goedkeuring. |
| `arbeidsongeschiktheid` | concept | Voorlopige definities, geen schaal en basislijn (H11.17). Niet beoordeeld op goedkeuring. |
| Top-level | **goedgekeurd** | Er zijn goedgekeurde subthema's. Alleen die liggen vast en gaan door (H11.17). |

## Ronde 1: blokkerende punten

| # | Punt ronde 1 | Status | Toelichting |
|---|---|---|---|
| 1 | D4 op `armoederisico`, `armoedekloof`, `betalingsachterstand-lage-inkomens`, `armoederisico-65plus` (H11.20) | **Opgelost** | Alle meetellende subdoelen dragen nu alleen D1. De kosten-subdoelen dragen D8 en D1, wat H11.19 toestaat. Geen enkel subdoel heeft D4 nog. Het rekenmodel sluit sinds H11.6 (v1.2) geen neveneffect meer uit op grond van een label (`lib/rekenmodel/subthema.ts`, de lus over `perDoel` zonder uitsluiting), dus toegangseffecten tellen mee. Toegangsdelen staan als `niet-gebruik-bijstand`, `toegang-schuldhulp` en `arbeidsparticipatie-ouderen` met kennislacune (H11.21). |
| 2 | Richting `wet` zonder dragende wet (H11.25) | **Opgelost** | `"soort": "wet"` komt nergens meer voor. Richting is `consensus` met de Europese pijler van sociale rechten (principes 14, 15, 17, 19, 20), de Grondwet staat als context. Zie verbeterpunten 1 en 2 voor de sterkte van de bron bij kloof en achterstand. |
| 3 | Definitie-asymmetrie 65-plus en CBS-cijfer 1,4% niet benoemd (les 7) | **Opgelost** | `armoederisico-65plus` heeft `definitieAsymmetrie` met BES-003 (geen vermogen), BES-041 (geen imputed rent) en BES-016 (1,4% van pensioenontvangers, factor tien). Ook `kader.md` par. 4, KL-BES-003 en KL-BES-013. Bij het totale armoederisico staat dezelfde waarschuwing met zelfstandigen (3,9%) en studenten (3,0%). |

## Blokkerende punten

Geen.

Ik heb gezocht naar: een subdoel met een uitkomstdoel dat het niet direct meet (H11.20), richting `wet` of een richtingsbron die alleen een definitie of datasettitel is (H11.25), reeksen met minder dan 10 metingen of een schaal op een Nederlandse reeks (H11.22, H11.26), onbegrensde middens of banden buiten het bereik (H11.23, H11.27), dubbele populatie binnen een subthema (H11.30), getallen zonder gefilterde URL (H11.31), groepen boven 80% of zonder data die niet als kwetsbaar zijn gemarkeerd (H11.29), een middel dat als doel meetelt (H11.24), ontbrekende symmetrische set (4.1) en een kant van de afweging die zonder benoeming wegvalt (H11.21, les 18). Niets daarvan schendt de methodiek of maakt de uitkomst eenzijdig. De open punten staan hieronder.

## Verbeterpunten (niet blokkerend)

1. **`schulden` > `betalingsachterstand` en `betalingsachterstand-lage-inkomens`, `richtingOnderbouwing`.** Principe 20 (recht op toegang tot essentiële diensten) en principe 19 (huisvestingssteun) dragen de richting indirect: een achterstand is een betalingsprobleem op die diensten, maar de tekst noemt achterstanden niet, en huurkoop zit in de indicator en niet in de principes (de maker zegt dat zelf). Dat het wenselijk is dat achterstanden dalen is niet omstreden, dus geen eenzijdigheid. Zoek bij de volgende kaderversie een bron die de indicator als deprivatie benoemt (Eurostat, Social Scoreboard, SCP of CBS) en leg die als hoofdbron vast.
2. **`armoedekloof`, richting.** Principe 14 draagt "toereikend minimuminkomen", niet de diepte van de armoede. De maker benoemt het samenstellingseffect (wie net boven de grens komt, vergroot de kloof van de rest) en zet dat in de scoringsinstructie. Dat volstaat voor goedkeuring. Controleer in de scoringsruns en bij de toetsing van de dossiers dat een stijging van de kloof niet als negatief effect voor dezelfde mensen wordt gescoord, en overweeg een scoringsregel in `kader.json` buiten de `toelichting`.
3. **`politiekDoel` is overal `null`, en de kabinetsbron is gedateerd.** BES-042 is een nieuwsbericht van 13 september 2024 (kabinet-Schoof, minister Van Hijum). `kader.md` en KL-BES-002 zeggen "het kabinet noemt" in de tegenwoordige tijd, op peildatum 2026-10-31. Noem het kabinet bij naam en datum, en zoek het huidige coalitieakkoord of regeerprogramma af op een armoede- of schuldendoel. Het is een markering, geen schaalpunt, dus niet blokkerend.
4. **Eenzijdigheid van de meetellende set (ronde 1, verbeterpunt 2, ongewijzigd).** Alle meetellende subdoelen meten de onderkant van het inkomen. Werkprikkel, uitstroom, participatie en belastingdruk tellen alleen als neveneffect (H11.6) en de participatie-indicator ontbreekt (KL-BES-014, KL-BES-016, KL-BES-015). Dat is benoemd, dus voldoende voor H11.21 en les 18. De afweging "inkomenszekerheid tegenover werkprikkel" is zo wel de moeilijkste kant om te scoren. Overweeg een breed gedragen participatie-indicator, bijvoorbeeld het aandeel personen in quasi-werkloze huishoudens (Eurostat Social Scoreboard), als aanvulling bij `minimuminkomen-armoede`.
5. **Overlap tussen subthema's.** Mensen onder 60% van de mediaan zitten in `armoederisico`, `armoedekloof`, `betalingsachterstand-lage-inkomens`, en 65-plussers daarnaast in `armoederisico-65plus`. H11.30 geldt binnen een subthema, dus geen schending. Op themaniveau tellen ze meerdere keren mee (KL-BES-011). Scoringsruns moeten `overlapMet` invullen. Het besluit over een correctie ligt bij de eigenaar.
6. **`aow-ouderen` heeft maar één meetellende indicator.** De subthemascore hangt volledig af van één Eurostat-indicator zonder vermogen en imputed rent. De asymmetrie is nu benoemd. Overweeg bij een volgende versie een indicator die vermogen of woonlasten meeneemt, of een vergelijking met de CBS-grens als context.
7. **Schijnprecisie.** De band van `armoederisico` (13,40 tot 13,49 in 2030) is veel smaller dan de jaarlijkse schommeling (12,1 tot 14,5), en de helling van `armoederisico-65plus` (+0,62 per jaar) leunt op de sprong van 2020 naar 2021 (11,6 naar 16,4) en die van `betalingsachterstand-lage-inkomens` op 7,7 naar 14,3 in 2024, beide zonder breukvlag. De methodiek schrijft de band voor (H11.27) en het midden is begrensd (H11.23), dus geen fout. Op laag 2 mag de band niet als zekerheid worden gelezen. KL-BES-012 noemt de sprongen.
8. **Schaalbronnen.** `schaal.bron.citaat` is een datasettitel en de landenwaarden staan alleen in `kader.md` par. 7. Het bronscript kan ze niet controleren. Ik heb alle 27 landenwaarden van de zes indicatoren vergeleken met de API: geen afwijking. Overweeg ze als tabel bij de bron op te slaan.
9. **Groep `rest`** (146.642) is een aftrekking van twee tabellen met verschillende dekking. Kwetsbaar met kennislacune (KL-BES-006) is de voorzichtige keuze volgens H11.29. Of dakloze mensen erin vallen is niet getoetst.
10. **Bron BES-042** is een nieuwsbericht (`politieke-positie`, betrouwbaarheid midden) en wordt alleen gebruikt voor wat het kabinet wil, niet voor een feit. Dat is toegestaan.
11. **Verwijzing KL-BES-012** in `kader.md` wordt gebruikt voor twee dingen (vlaggen p en b in de EU-doorsnede, en de sprongen in de reeksen). De lacune zelf noemt beide, dus geen fout.

## Gecontroleerde claims

Opnieuw opgehaald op 2026-10-31 bij de Eurostat-API en de CBS OData-API en nagerekend. Het bronscript controleerde alle citaten letterlijk; ik controleerde of ze de claim dragen.

| # | Claim | Resultaat |
|---|---|---|
| 1 | Percentielen EU-27 2025 (P10/P25/P75/P90) van de zes indicatoren, opnieuw berekend uit de API met PERCENTILE.INC | Klopt exact: 12,04/13,40/19,05/20,24; 16,62/18,35/24,50/26,36; 4,22/5,95/10,55/15,20; 10,64/13,35/23,00/31,98; 8,94/11,80/25,25/35,90; 0,656/0,755/0,91/0,988 (afgerond 0,66/0,76/0,91/0,99) |
| 2 | Landenwaarden in `kader.md` par. 7 (6 x 27) tegen de API | Klopt, geen afwijking |
| 3 | Nederlandse reeksen 2016-2025 en breukvlag b op 2016 (zes reeksen), geen andere vlag | Klopt; 2016 is het eerste jaar op de nieuwe basis, dezelfde conventie als Wonen. 2015 en eerder zijn niet gebruikt |
| 4 | OLS-hellingen +0,012121, -0,072727, -0,171515, -0,259394, +0,62, -0,007091 | Klopt |
| 5 | Basislijn 2030 en 2035 met begrenzing (H11.23) en band (H11.27) voor alle zes indicatoren, met de formule trend x 1,5 | Klopt, o.a. 65-plus 15,2 tot 19,85 en 24,5; kloof 15,45 en 14,91; achterstand laag 9,25 (de ronde-1 afwijking van 9,26 is hersteld) |
| 6 | Midden blijft binnen gemeten bereik en band binnen `bereik` (inkomensverhouding 0 tot 5, de rest 0 tot 100) | Klopt |
| 7 | BES-040 principes 14, 15, 17, 19, 20 op de Commissiepagina | Klopt. Dragen de richting van armoederisico, 65-plus en arbeidsongeschikten. Bij achterstand en kloof indirect (verbeterpunt 1 en 2) |
| 8 | BES-042 "een brede aanpak van armoede en schulden" | Klopt, maar het is kabinet-Schoof, september 2024 (verbeterpunt 3) |
| 9 | CBS 86127NED 2024: acht SEC-groepen en aandelen (werknemer 7.097,0 duizend 1,7%; zelfstandige 1.465,7 3,9%; werkloos 73,3 9,5%; sociale voorziening 573,6 21,6%; arbeidsongeschikt 544,0 5,4%; pensioen 3.343,0 1,4%; school/student 3.993,8 3,0%; overig 416,9 12,5%) | Klopt |
| 10 | Kwetsbaarheid H11.13 en H11.29: hoogste bekende aandeel 21,6%; institutioneel en rest kwetsbaar bij ontbrekende data; grootste groep 39,6% | Klopt |
| 11 | Definitie-asymmetrie: BES-003 (geen vermogen), BES-041 (geen imputed rent in HY020), 1,4% tegenover 15,2% voor 65-plus | Klopt en is nu benoemd; vergelijking als verschillende groepen en grenzen weergegeven |
| 12 | H11.30 in `schulden`: totaal context, deelgroep telt; in `minimuminkomen-armoede`: aandeel en kloof zijn verschillende kenmerken | Klopt |
| 13 | Symmetrische set (4.1): verdeling en kosten in elk subthema, vrijheid als context met KL-BES-004 | Klopt |
| 14 | H11.17: elk subthema eigen status, voorlopige subthema's concept | Klopt |
| 15 | Format (`onderzoek/README.md`): 43 bron-ID's in `bronnen.json`, alle gebruikt en alle aanwezig; 2 tot 5 subdoelen per subthema; geen em dash | Klopt |
| 16 | Sturende taal | Geen gevonden |

Niet van toepassing in de kaderfase: kwadranten, steelman, spiegelrun, blind scoren en publiekstekst. Eenzijdigheid is getoetst op indicatorniveau, labels, richting en benoemde kennislacunes.

## Verslag aan de hoofdagent

Kader goedgekeurd voor `minimuminkomen-armoede`, `schulden` en `aow-ouderen`. `toeslagenstelsel` en `arbeidsongeschiktheid` blijven concept (H11.17). Alle drie de blokkerende punten uit ronde 1 zijn opgelost en ik vond geen nieuwe. Cijfers, percentielen en landenwaarden zijn opnieuw nagerekend en kloppen. Geen structurele punten meer; de verbeterpunten (richtingsbron bij achterstand en kloof, gedateerde kabinetsbron, participatie-indicator, overlap op themaniveau) kunnen in een volgende kaderversie.
