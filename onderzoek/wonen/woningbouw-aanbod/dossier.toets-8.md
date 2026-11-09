# Dossiertoets 8: woningbouw-aanbod, hertoets met beperkte reikwijdte (H11.48)

Getoetst: de drie blokkerende punten van `dossier.toets-7.md` en de wijzigingen daarvoor (`git diff c945f95`): `scoring-1/2/3/spiegel.json` met hun `bronnen-scoring-*.json`, `inventaris.json` en `inventaris.md` (afbouw), `dossier.json` en `resultaat.json`. Niet opnieuw getoetst: de herstelpunten 1 tot en met 9 van toets 7 en de verbeterpunten (H11.48). Een nieuwe bevinding elders blokkeert alleen bij integriteit (H11.47a).

Werkwijze: de citaten uit alle vier de runs zijn mechanisch geteld en gelezen; de oude vulzinnen zijn op tekst gezocht. De bron van S31 (Allers en Schep, COELO en ESBL, 31 mei 2024) is zelf gedownload en de citaten zijn in hun context gelezen. Het begrotingsstuk voor de afbouw (WON-1002, MvT XXII 2027) is zelf geopend. De harde regel en de groepseffecten zijn uit de runs nagerekend.

## Oordeel: goedgekeurd

Alle drie de blokkerende punten van toets 7 zijn hersteld. Er is geen nieuwe integriteitsfout gevonden. Er zijn wel twee herstelpunten en een aantal opmerkingen die de maker bij de publicatie moet verwerken (H11.48, geen nieuwe toetsronde).

## Blokkerende punten van toets 7

### 1. Citaten bij groepseffecten en incidentie (run 2 en run 3): hersteld

Wat er is gebeurd: de maker heeft de citaten bij groepseffecten en incidentie vrijwel allemaal verwijderd en geen vervangers gezocht. De herstelopdracht staat dat uitdrukkelijk toe (een groepsscore zonder bron is toegestaan, met in de toelichting waarop de score rust).

Telling over alle 65 maatregelen (groepseffecten plus incidentie, dus niet alleen mijn steekproef):

| Run | Items | Zonder bron | Citaten over | Vóór herstel |
|---|---|---|---|---|
| Run 1 | 490 | 486 | 4 (alle S31) | 4 |
| Run 2 | 516 | 514 | 2 (alleen S31) | 449 |
| Run 3 | 517 | 509 | 8 (alleen S31) | 976 |

- De oude vulzinnen komen nergens meer voor in `groepseffecten`, `incidentie` of `inkomenseffecten`, in geen enkele run (gezocht op "Bij een inelastisch woningaanbod leiden subsidies", "structureel is de reactie van het woningaanbod", "kunnen we niet vaststellen", "alsnog zijn doorgegaan", "tot weinig extra nieuwbouw", "Het duurt vijf tot tien jaar"). Alle 455 groepseffecten per run hebben een toelichting.
- Steekproef in detail gelezen, run 2 en run 3: S62, S63, S64, S31, S03, S61, S20, S26, S46, S44, S05, S18 (24 maatregel-runs) en de overige 53 maatregelen mechanisch. Geen van de twaalf heeft nog een citaat bij een groep of incidentie, behalve S31. 
- De overgebleven citaten zijn alleen die van S31 en dragen de claim: "De eigenaar op het moment van invoering draagt dan dus de volledige economische last." staat in Allers par. 2.5 (algemene grondbelasting) en draagt dat huurders (score 0) en verhuurders niet de last dragen; "De belasting treft dus vooral de partijen die op dat moment grond in bezit hebben (waaronder huizenbezitters)" staat in de samenvatting en draagt de score voor eigenaar-bewoner. Beide in de bron teruggevonden.
- Groepsscores: alleen gewijzigd waar de opdracht dat toestond. Run 2 S62: eigenaar-bewoner en huur-zonder-huurtoeslag van + naar 0, met de toelichting "Het EIB telt 23.000 extra woningen zonder uitsplitsing naar woongroep" (eerlijk: geen groepsverdeling in de bron). Run 1 S31: eigenaar-bewoner van - naar 0. Spiegel S31: overig-particulier van + naar 0. Verder zijn de groepsscores van runs 1 tot en met 3 niet veranderd.
- Run 2, S62 (herstelpunt van toets 7): nu `SCR-2-007` (EIB, ondergrens 1 mol), dus de bron is opgepakt.

Gevolg dat de maker moet weten: de groepsscores in run 2 en 3 staan nu praktisch zonder bron. In de toelichting staat per groep een mechanismezin ("Snellere uitleglocaties helpen zoekenden en kosten open ruimte", "Dorpse bouw bedient vooral de lokale vraag, vaak koop"). Dat is toegestaan, maar het betekent dat `breedte` en de harde regel 6.2-1 op beoordelingen van de scorer rusten, niet op bronnen. Zie opmerking 1 en verbeterpunt 1.

### 2. S31 (belasting op grondwaarde): hersteld in alle vier de runs

Alle planbatenheffing- en leegstandsheffingcitaten zijn weg (gecontroleerd op alle citaten in het hele S31-object, niet alleen bij het tekort). De effecten rusten nu op `SCR-x-009`, `SCR-2-008`, `SCR-3-007` en `SCR-S-006`: Allers en Schep, "Mogelijkheden voor invoering van een planbatenheffing en een grondbelasting ter bevordering van de woningbouw". Ik heb het rapport geopend: par. 2.5 "Een grondbelasting is een jaarlijkse heffing over de waarde van grond" beschrijft precies S31 (jaarlijkse heffing over grondwaarde, zonder terugsluis). Het rapport zegt zelf dat die belasting "minder geschikt" is om woningbouw te versnellen en dat de "stimulerende werking voor de woningbouw vermoedelijk beperkt zou zijn".

| Run | Woningtekort | Richting | Citaten dragen de claim? |
|---|---|---|---|
| 1 | expliciete 0 (afgeleid, aanname) | positief | Ja. Allers conclusies, plus CPB p. 18 over een belasting op onbebouwde grond, in de toelichting uitdrukkelijk als gerichtere variant benoemd. |
| 2 | indicatief klein | positief, `richtingOnzeker: true` | Ja. De vindplaats zegt zelf dat de zin over de gerichte variant gaat, en de toelichting zegt dat S31 meer op de algemene variant lijkt. |
| 3 | indicatief klein | positief, `richtingOnzeker: false` | Ja. "Vermoedelijk beperkt" staat in Allers hoofdstuk 1 en gaat over de grondbelasting. |
| Spiegel | expliciete 0 | positief | Ja. Onderscheidt algemene variant van belasting op onbebouwde grond. |

Klasse en richting rusten daarmee op een bron die dit instrument beschrijft en zijn behoudend: nul tot klein. Er is geen bron met een woningaantal, dus geen schijnprecisie. Spreiding tussen de runs (0, klein~, klein, 0) is gering en eerlijk benoemd. Kleine kanttekening: het CPB-citaat over een belasting op onbebouwde grond (runs 1 en 2) beschrijft een ander, gerichter instrument. De toelichting zegt dat zelf, en het citaat wordt gebruikt voor het mechanisme, niet voor de grootte. Dat is geen integriteitsprobleem. De overlap met de planbatenheffing wordt in run 3 terecht afgewezen ("Beide heffingen kunnen goed naast elkaar bestaan", par. 2.7).

### 3. Afbouw (harde regel 6.2-6, H11.55): rekenmodel hersteld, reden voor S05 deels niet houdbaar (herstelpunt)

Wat klopt:
- `resultaat.json` `voorstel.afgebouwd` bevat nu `m-realisatiestimulans` en `m-wet-regie`, beide met 10 jaar. `voorstel.geschrapt` bevat ze nog (ze worden afgebouwd, niet behouden). `inventaris.json` en `dossier.json` hebben `afbouw` bij beide, met een reden. `lib/rekenmodel/subthema.ts` rekent de rest per horizon (1 min (jaar min 2026) gedeeld door jaren: 60% in 2030 en 10% in 2035) en de test in `rekenmodel.test.ts` dekt dat.
- Het kostensaldo per huishouden is nu -209 euro per jaar (p50), tegen -197 in versie 7. Door de afbouw telt maximaal 60% van de 454,8 miljoen van 2030 nog mee; dat is minder besparing en dus voorzichtiger, niet gunstiger.

**m-wet-regie: reden houdbaar.** Structurele bijdrage (56,2 en 17,8 miljoen) voor de uitvoering van een wet die sinds 1 juli 2026 geldt; gemeenten en provincies bouwen daar vaste capaciteit op. Dat valt onder "organisaties" in H11.55. Er is geen bron voor de termijn, dus de standaard van 10 jaar geldt. Aanvaardbaar.

**m-realisatiestimulans: reden niet aangetoond (herstelpunt, niet blokkerend).** De reden zegt dat de betaling in 2030 "hoort bij projecten die op die toezegging zijn gestart (toegekende subsidie voor een lopend project)". Dat staat in geen enkele bron en de inventaris spreekt het deels tegen:
- De begroting (MvT XXII 2027, par. Realisatiestimulans) zegt: 7.000 euro per woning met bouwstart 2025 tot en met 2029, "circa 1,5 mld. beschikbaar", en "wordt de Realisatiestimulans voortgezet in 2030-2035". De juridische grondslag is een "Tijdelijke regeling Realisatiestimulans (in consultatie)", dus nog geen vastgestelde verplichting.
- De tabelregel in `inventaris.json` (254,2 + 378,5 + 425,3 + 434,1 voor 2026 tot en met 2029) telt al 1,49 miljard op, dus de "circa 1,5 mld." voor de startjaren 2025-2029. Wat in 2030 (454,8 miljoen "bestaande steun buiten de envelop") staat, is dus waarschijnlijk niet de afrekening van die toezeggingen maar de voortzetting. Er kan een uitbetalingsvertraging van een jaar zijn (de begroting reserveert in 2027 voor "gestarte woningen in 2026"), maar dat staat niet in de reden en niet in de inventaris.
- H11.55 sluit uit dat een regeling "die per transactie werkt" afbouw krijgt als niemand een lopende verplichting heeft. De realisatiestimulans is een bijdrage per bouwstart; voor de voortzetting vanaf 2030 geldt die uitzondering dus waarschijnlijk.
- Waarom dit niet blokkeert: het is geen bron die iets anders zegt dan beweerd maar een afweging van de maker onder een regel die geen bron voor de reden vraagt (alleen voor een afwijkende termijn); het effect gaat de voorzichtige kant op; het is geen overtreden harde regel meer. Het blijft wel een onderbouwing die niet klopt met de eigen cijfers. Herstel: leg vast welk deel van de 2030-betaling aan toegekende startjaren 2025-2029 hangt (met de uitbetalingssystematiek uit de begroting) en laat `afbouw` alleen daarop rusten, of schrap de afbouw bij dit onderdeel en zeg waarom niet.

## Herstelpunten (niet blokkerend)

1. **Reden afbouw m-realisatiestimulans:** zie punt 3 hierboven.
2. **Spiegelrun: groepseffecten en incidentie zijn niet opnieuw nagelopen (herstelopdracht spiegel vroeg dat niet).** In `scoring-spiegel.json` staan 33 citaten bij incidentie, waarvan 17 keer SCR-S-001 ("De Wbi heeft wel een duidelijk positief effect op het percentage betaalbare woningen bij de gefinancierde projecten", bij onder andere S01, S02, S05, S11, S12, S15, S17, S23, S25, S28, S41, S42, S46, S50, S57, S65) en 7 keer SCR-S-002 ("is zij ongeveer gelijk aan nul", bij S03, S04, S06, S09, S22, S33, S51). Het gaat om het woningbouwimpulsonderzoek en een elasticiteitszin, geplakt onder een incidentiezin als "De rijksbijdrage landt bij gemeenten en ontwikkelaars en vervolgens bij de huishoudens die de extra of betaalbare woning krijgen". De Wbi-zin is aan een ander instrument ontleend (S05 is de realisatiestimulans, S46 de envelop); de elasticiteitszin is een deelcitaat zoals herstelpunt B van de spiegelopdracht al noemde. Dit is hetzelfde soort fout als blokkerend punt 1, maar de spiegel telt niet mee in groepseffecten, harde regels of `breedte` (H11.40; `subthema.ts` regel 204 en 212), de citaten zijn letterlijk, en het gaat om een algemene incidentiezin. Daarom herstelpunt en geen blokkade. Verwijder de citaten of vervang ze, zoals bij run 2 en 3.

## Opmerkingen (gevraagd)

### Opmerking 1. Groepseffect -2 voor huurders met huurtoeslag in `breedte`

- **De groep is volgens het kader niet kwetsbaar.** `kader.json`, `groepsindeling.groepen`: huur-met-huurtoeslag heeft `kwetsbaar: false`, met 9,4% onder de CBS-armoedegrens (`PersonenArmRelatief_22`), onder de drempel van 50% (H11.13). Ter informatie in hetzelfde veld: 43,8% tot 125% van de grens en 64,6% tot 150%. De groep bestaat dus grotendeels uit mensen met een laag inkomen maar valt formeel niet onder het criterium. Dat is geen oordeel van de onderzoeker (H11.13), dus ik pas het niet aan.
- **Harde regel 6.2-1 houdt formeel.** De regel geldt alleen voor kwetsbare groepen en altijd voor de laagste inkomensgroep (`inkomenseffecten.laag`). Het model telt voor de kwetsbare groepen: dak-en-thuisloos -1, institutioneel 0, overig-particulier 0, particuliere-verhuurders 0 (geen enkele op -2). Voor de laagste inkomensgroep: mediaan van de scores per maatregel opgeteld = -1 (de drempel is -2). Ik heb de netto-uitkomst nagerekend en die komt overeen met `resultaat.json`: huur-met-huurtoeslag is eigenlijk -3 (toegevoegd +1, geschrapt +4) en wordt begrensd op -2.
- **Wat de maker moet noemen:** (a) de groep staat op de begrenzing en de werkelijke som is -3; (b) de oorzaak is het schrappen van de betaalmix (+ in alle drie de runs), de envelop, de realisatiestimulans en de Wet regie; (c) de laagste inkomensgroep zit op de rand: opgeteld per run is dat +1, -2 en -2. Het model neemt de mediaan per maatregel (volgens H11, "mediaan over de runs"), maar tel je per run op, dan haalt het voorstel in twee van de drie runs -2 en zou het voorstel onder 6.2-1 worden uitgesloten. Dat is methodiek-conform en geen fout, maar de site moet zeggen dat dit voorstel de laagste inkomens en huurders met toeslag raakt en dat de uitkomst hierop gevoelig is (H8.4). Ook dak-en-thuisloos staat per run op -1, 0, -1.
- **Verschuiving sinds versie 7:** huur-met-huurtoeslag ging van -1 naar -2, huur-zonder-huurtoeslag van +1 naar -1 en dak-en-thuisloos van 0 naar -1. Dat komt niet van de gewijzigde groepsscores (die zijn op S31 en S62 na gelijk), maar van de andere pakketsamenstelling: S03, S61 en S20 zitten niet meer in het voorstel, `m-doorbouwfonds` wel. Ik heb de reden daarvan niet onderzocht; zij valt buiten de reikwijdte van deze hertoets en hoort bij de berekening onder v1.13.

### Opmerking 2. `verschilAantoonbaar` is nu false

- Het verschil tussen AI-voorstel en huidig beleid is p10 -0,33, p50 +1,66, p90 +3,35 (versie 7: +0,61, +3,51, +6,41). De 80%-band bevat de nul, dus "verschil niet aantoonbaar" op de meetcijfers (methodiek 4.3 en `subthema.ts` regel 580).
- Dit is niet in strijd met `duiding: "duidelijk"` en `robuust: true`: die gaan over de ruimte voor beter beleid (som over de onderdelen, 37,7 punten, voorzichtig 33,5), die vooral uit kosten (21,4) en bijeffecten (11,5) bestaat en niet uit meetcijfers (4,8). De duiding "duidelijk beter beleid gevonden" rust dus op de besparing en de bijeffecten, niet op een aantoonbare verbetering van tekort of overbewoning.
- Verplicht voor de publicatie (methodiek, "met ... of het verschil op de meetcijfers alleen aantoonbaar is"): de site moet zeggen dat de verbetering op de meetcijfers niet aantoonbaar is en dat het voorstel vooral op kosten wint. Op de opmerking zelf blokkeert niets.
- Het voorstel verandert wel: de winst op het woningtekort in 2035 is p50 31,0 tegen 23,6 bij huidig beleid, maar overbewoning (lage inkomens) daalt van het huidige pad naar 95,6. Dat is eerlijk te benoemen.

## Verbeterpunten (niet blokkerend)

1. Groepsscores in run 2 en 3 zijn nu mechanismeoordelen zonder bron (514 van 516 en 509 van 517 items zonder citaat). Zeg dat in `dossier.md` en voeg bij de groepsverdeling een kennislacune toe ("geen bron met een verdeling per woongroep voor deze maatregelen"), zodat de site het niet als bronnen-gedragen presenteert.
2. Run 3 heeft voor veel maatregelen een identieke incidentiezin ("Uitvoering, grond of een bijdrage aan projecten", "Kosten of vergunningen van nieuwbouw"); dat is sjabloon, geen analyse. Maak ze specifiek of laat ze weg.
3. S31 run 3: `richtingOnzeker: false` bij een indicatieve klasse klein, terwijl run 2 `true` zet. Zet bij beide hetzelfde, in lijn met herstelpunt 4 van toets 7.

## Gecontroleerd

- Blokkerend punt 1: alle 4 x 65 maatregelen op citaten bij groepseffecten en incidentie geteld; 24 maatregel-runs (S62, S63, S64, S31, S03, S61, S20, S26, S46, S44, S05, S18, in run 2 en 3) inhoudelijk gelezen; 12 spiegelmaatregelen bekeken; de oude vulzinnen met tekstzoektocht uitgesloten; alle `SCR-*` bron-ID's bestaan in `bronnen-scoring-*.json` en elke bron in die bestanden wordt gebruikt.
- Blokkerend punt 2: S31 in alle vier de runs, alle citaten (niet alleen het tekort) gelezen en vier S31-citaten tegen de gedownloade bron van Allers en Schep gelegd (par. 2.5, samenvatting, hoofdstuk 1, par. 2.7): allemaal letterlijk en bij het juiste instrument.
- Blokkerend punt 3: `inventaris.json` (afbouw), `dossier.json` (afbouw aanwezig), `resultaat.json` (`afgebouwd`), het model (`subthema.ts`, test), en het begrotingsstuk WON-1002 voor de realisatiestimulans.
- Groepseffecten en harde regel: nagerekend uit de drie normale runs.
- Em dash: niet aangetroffen in `scoring-*.json`, `dossier.json`, `inventaris.json`, `inventaris.md` en `resultaat.json`.
- Niet gedaan: het bronscript opnieuw draaien (volgens de opdracht vond het alle 872 verwijzingen letterlijk terug), de kosten en overige maatregelen opnieuw toetsen (buiten de reikwijdte van een hertoets), en de wijziging van de beleidsscore onder v1.13 beoordelen.
