# Kader Wonen (versie 2, methodiek v1.4)

Peildatum: 2026-10-30. Bronnen gecontroleerd: 2026-10-31. Status top-level en `betaalbaarheid-huur`: concept.
Methode: `docs/methodiek.md` v1.4, hoofdstuk 4 en 5.4, en H11 punten 1 tot en met 39. Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (WON-001 t/m WON-058).

Kaderversie 2 wijzigt alleen `betaalbaarheid-huur` en de groepsindeling. Herstelronde 1 zet `overbelasting-huur-gereduceerd` op context (H11.33) en maakt particuliere verhuurders zichtbaar als extra indeling (H11.29 en H11.34). Het aantal subdoelen volgt H11.38. Het kostensubdoel staat op de tekst van v1.4 die de hoofdagent heeft gezet (H11.39); die tekst is hier niet herschreven. De overige subthema's blijven `niet-gepubliceerd` en zijn inhoudelijk ongewijzigd. De toetser keurt per subthema goed (H11.17).

## 1. Opbouw

| Subthema | Status in kader.json | Definities | Subdoelen (rol) |
|---|---|---|---|
| `betaalbaarheid-huur` | concept | uitgewerkt; twee subdoelen tellen mee (H11.38); toegang telt niet mee (KL-WON-018); verhuurders in extra indeling (H11.34, KL-WON-021) | overbelasting-lage-inkomens (verdeling, telt mee), overbelasting-huur-marktprijs (doel, telt mee), overbelasting-huur-gereduceerd (context, H11.33), toegang-huurwoning (doel, schaal null, KL-WON-018), netto-budgettaire-last (kosten, H11.38), regulering-huurprijs (context, lacune); geen vrijheid-indicator die meetelt (KL-WON-016) |
| `woningbouw-aanbod` | niet-gepubliceerd | overbewoning uitgewerkt; woningtekort telt niet mee (H11.22); doorlooptijd is context | woningtekort (doel, schaal null), overbewoning-lage-inkomens (verdeling), netto-budgettaire-last (kosten), doorlooptijd-woningbouw (context, H11.14) |
| `koopmarkt-starters` | niet-gepubliceerd | voorlopig (H11.17) | overbelasting-eigenaren-hypotheek (doel), toegang-starters (context, 4.2), eigenwoningbezit (context), netto-budgettaire-last (kosten), leennormen (context, lacune) |
| `verduurzaming-woningvoorraad` | niet-gepubliceerd | voorlopig (H11.17) | warm-wonen-lage-inkomens (verdeling), efg-labels (context, H11.24, lacune), co2-woningen (context, H11.25, lacune), netto-budgettaire-last (kosten), administratieve-lasten-verduurzaming (vrijheid, lacune) |
| `dakloosheid-sociale-huur` | niet-gepubliceerd | voorlopig; geen subdoel dat meetelt | dakloze-mensen (verdeling, schaal null), zoektijd-sociale-huur (doel, schaal null), urgentieregeling (context, H11.14), netto-budgettaire-last (kosten) |

Keuzes in de indeling:

- "Grond en ruimte" uit de startlijst (methodiek 3) is samengevoegd met woningbouw, omdat de indicatoren (tekort, doorlooptijd) dezelfde zijn. Grondbeleid komt terug als maatregel in de inventaris.
- "Dakloosheid" en "sociale huur" vormen samen één subthema, zoals in de startlijst.
- De verplichte urgentieregeling (WON-012) is een gebod. Daar hoort geen vrijheid-indicator met een breed gedragen richting bij zolang die meting ontbreekt (KL-WON-017). Het subdoel `urgentieregeling` is daarom context (H11.14). D5 telt mee via de vrijheidscheck per maatregel.

## 2. Schaal, percentielen en basislijn: rekenregels

**Schaal.** P10, P25, P75 en P90 zijn berekend met lineaire interpolatie tussen rangposities (positie = (n-1) x p, zoals Excel PERCENTILE.INC). In `kader.json` staan `p10` en `p90` als statistische percentielen van de waarden. Bij `lager-beter` hoort 100 dus bij `p10` en 0 bij `p90`; dat omkeren doet het rekenmodel (methodiek 4.3). De EU-waarden per land staan in paragraaf 7.

**Label.** Europese data: `eu27`. Ontbreekt die, dan geldt H11.22: een Nederlandse schaal vraagt minstens 10 meetjaren met dezelfde definitie. Zijn die er niet, dan is `schaal` null en telt het subdoel niet mee. Een label als `nl-2jaar` wordt niet meer gebruikt.

**Basislijn zonder breuk (methodiek 4.3 en H11.11).** Geen planbureauprognose: helling = kleinste kwadraten over de laatste 10 meetjaren, start op de laatste meting. Band = van geen verandering tot helling x 1,5. De vlag `b` die Eurostat bij 2016 zet, valt op het begin van het venster 2016-2025. Daarna zijn er 10 meetjaren zonder breuk.

**Reeksbreuk (H11.12 en H11.16, letterlijk).** Een breuk in de laatste 10 jaar (definitie, indeling, of een meetwijziging: nieuwe bron of verbeterde meting) beperkt de reeks tot de periode na de laatste breuk.

- Vijf of meer metingen na de breuk: standaardtrend. Het midden gaat niet voorbij de laagste of hoogste waarde in die periode.
- Minder dan vijf metingen: het midden is geen verandering. Dat valt samen met de begrenzing op het gemeten bereik wanneer de laatste waarde ook het uiterste is.
- In beide gevallen is de band die van H11.27: geen verandering tot de onbegrensde trend maal 1,5, binnen het fysieke bereik.

**Begrenzing en band (H11.23 en H11.27).** Het midden van een trend stopt op de laagste of hoogste gemeten waarde in het gebruikte venster, met of zonder reeksbreuk. De band loopt van geen verandering tot de onbegrensde trend maal 1,5. H11.27 vervangt daarmee de oudere bandformulering in 4.3 en H11.16. Elk subdoel heeft een veld `bereik`. Percentages: 0 tot 100. Jaren: 0 tot 100. Maanden zoektijd: 0 tot 1200 (100 jaar). Dakloze mensen: 0 tot 17.942.942 personen, in de eenheid van de indicator 17942,942. Euro per huishouden en Mton hebben geen gesloten bereik (`bereik` null): een last kan negatief zijn, een plafond voor Mton is niet vastgesteld. Elke getrokken waarde, midden en band, blijft binnen dat bereik.

**Meetjaren (H11.26).** Tien meetjaren betekent tien metingen. Een reeks die minder vaak meet, vraagt minstens zes metingen over minstens vijftien jaar. Anders is de schaal null en telt het subdoel niet mee (H11.22).

**Prognose voorbij het laatste ramingsjaar (H11.28).** Stopt een prognose voor 2035, dan is 2035 de laatste prognosewaarde plus de helling van de standaardtrend, begrensd volgens H11.27, met een band die minstens even breed is als die van de prognose. Methode: `prognose+trend`. In dit kader is die methode niet nodig: Primos publiceert 2031 en 2041, dus 2035 ligt binnen de prognosehorizon.

Bestaat een officiële prognose van een planbureau of ABF, dan is dat het midden (methodiek 4.3). H11.23 begrenst trends, niet die prognose. De breuk bepaalt dan de schaal (of het ontbreken daarvan, H11.22 en H11.26), niet een vervanging van de prognose door een trend.

**Weergave (H11.15).** Getoonde scores liggen tussen 0 en 100. De pakketkeuze en het verschil tussen huidig beleid en AI-voorstel rekenen onbegrensd door. Waar een basislijn buiten P10-P90 valt, staat dat bij het subdoel.

**Neveneffecten (H11.6, v1.2).** Neveneffecten tellen voor elk uitkomstdoel mee. Een label op een subdoel is alleen informatief en sluit niets uit. De scorer scoort per uitkomstdoel alleen het deel dat niet al via een meetellend subdoel van het subthema wordt gemeten, en schrijft op welk deel dat is.

**Labels (H11.20).** Een subdoel krijgt alleen de uitkomstdoelen die de indicator direct meet. Woonlasten van mensen die al een woning hebben zijn geen toegang (D4). Een energielabel is geen klimaatuitkomst (D7).

**Middel en wet (H11.24 en H11.25).** Een indicator die een middel meet, is context. Richting `wet` alleen als de wet de indicator of precies dezelfde grootheid noemt.

**Kosten (methodiek 4.4, H11.1, H11.19, H11.37 en H11.39).** Het kostensubdoel meet maatschappelijke kosten: extra overheidsuitgaven plus verplichte kosten voor huishoudens en bedrijven, min besparingen. Belastingen, premies en toeslagen zijn overdrachten en tellen niet als kosten of opbrengst. De omschrijving en de indicator in `kader.json` zijn door de hoofdagent op die tekst gezet en zijn in deze ronde niet gewijzigd. De score is 50 bij de kosten van het huidige beleid en beweegt 50 punten per 500 euro maatschappelijke kosten per huishouden per jaar (H11.1). Het telt alleen mee in de pakketkeuze, en telt niet mee voor de grens van 2 tot 5 subdoelen (H11.38). `basislijn.methode` is `standaardtrend` omdat er geen indicatorreeks en geen prognose is. D1 en D8 staan op het subdoel zoals de hoofdagent ze liet staan. Ze sluiten neveneffecten niet uit (H11.6 en H11.19).

## 3. Pilot: betaalbaarheid huur

Dit subthema is uitgewerkt. De definities zijn niet voorlopig. Status blijft `concept` tot de toetser goedkeurt.

### Indicatorkeuze

Drie Eurostat-indicatoren van de housing cost overburden rate: het aandeel personen van wie de woonlasten (inclusief energie, na aftrek van huurtoeslag) meer dan 40% van het besteedbaar inkomen zijn (WON-003). Eurostat gebruikt deze indicator in het Social Scoreboard (WON-003).

1. **overbelasting-lage-inkomens** (verdeling): personen onder 60% van het mediane inkomen, alle woonvormen. NL 2025: 29,9% (WON-031). EU-27: P10 16,30, P90 44,76. NL zit ongeveer in het midden (EU-27-gemiddelde 29,0). De indicator omvat ook eigenaren. 68,6% van de personen onder 60% mediaan is huurder (WON-037, tenure=RENT, 2025). Die grens is niet het eerste kwintiel uit H11.18 (KL-WON-020). H11.20: uitkomstdoel alleen D1. D4 staat er niet op, want dit meet lasten van mensen die al wonen. H11.6 (v1.2): dat label sluit toegang niet uit. H11.26: tien metingen, 2016-2025. Standaardtrend: daling van 1,4 punt per jaar (2016: 42,9, WON-032). Onbegrensde trend: 22,8 (2030) en 15,8 (2035). Laagste gemeten waarde: 27,9 (2024). H11.23: het midden is 27,9 in beide jaren. H11.27: band 19,3 tot 29,9 (2030) en 8,7 tot 29,9 (2035).
2. **overbelasting-huur-marktprijs** (doel): huurders tegen marktprijs (RENT_MKT). NL 2025: 39,5%, boven de EU-P90 (37,56). Welk Nederlands segment dat is, is niet bevestigd. Niet als feit opnemen dat het "de vrije sector" is. Uitkomstdoel alleen D1 (H11.20).
3. **overbelasting-huur-gereduceerd** (context, H11.33): huurders met een huur onder de marktprijs of zonder huur (RENT_FR). Het woord gereguleerd staat niet in de omschrijving. NL 2025: 12,9%. EU-P10 2,95, P25 4,40, P75 10,325, P90 13,10 (26 landen, DK ontbreekt). Welk Nederlands segment dat is, is niet bevestigd. Niet als feit opnemen dat het "de sociale huur" is. Uitkomstdoel alleen D1 (H11.20). De richting lager-beter blijft staan voor de weergave. Het subdoel telt niet mee.
4. **toegang-huurwoning** (doel, H11.21): actieve zoektijd van huishoudens die in de afgelopen twee jaar naar een huurwoning verhuisden (WoON 2024, WON-023). Corporatie: 28 maanden. Private huur: 9 maanden. Een kop in dezelfde publicatie noemt 29 maanden voor corporatie; tekst en tabel noemen 28. Geen totaal voor alle huur, een meting, geen EU-27-schaal. H11.22 en H11.26: schaal null, telt niet mee (KL-WON-018). Uitkomstdoel D4. H11.6 (v1.2): neveneffecten tellen altijd. Omdat dit subdoel niet meetelt, is het toegangseffect nog niet via een subdoel gemeten. H11.38: de grens van 2 tot 5 geldt voor subdoelen die meetellen. Het kostensubdoel en context-indicatoren tellen daarvoor niet mee. Meetellend zijn alleen overbelasting-lage-inkomens en overbelasting-huur-marktprijs. Dat zijn er twee. De lijst houdt zes subdoelen, inclusief toegang en regulering. Kaderversie 2 vervangt het toegangssubdoel niet: de aanvullende kandidaten hieronder halen de eisen niet.
5. **netto-budgettaire-last** (kosten, 4.4): maatschappelijke kosten, tekst van de hoofdagent (H11.39), schaal H11.1. Noemer: 8.474.674 particuliere huishoudens (1 januari 2026, WON-009). `bereik` is null. Telt niet mee voor de grens van 2 tot 5 (H11.38).
6. **regulering-huurprijs** (context, H11.14): aandeel huurwoningen met een wettelijke maximale huurprijs. Telt niet mee. Geen waarde (KL-WON-001). Geen uitkomstdoel D5 (H11.20): de indicator meet regulering, niet de vrijheid zelf. H11.6 (v1.2): de vrijheidscheck telt als neveneffect.

### Toegangskandidaten (kaderversie 2)

De meetellende subdoelen meten lasten van huishoudens die al wonen. Kaderversie 2 zocht een indicator die de toegang van woningzoekenden tot een huurwoning meet, met rol doel of verdeling. Eis: schaal volgens 4.2 en H11.22/26, richting met een bron die de richting zelf draagt (H11.25), en een gefilterde cijferbron (H11.31). Geen kandidaat haalt dat samen. `toegang-huurwoning` blijft zonder schaal. Er is geen zevende subdoel toegevoegd.

1. **Zoektijd WoON.** Blijft de waarneming van `toegang-huurwoning`. Eén meting, alleen geslaagde verhuizers, corporatie en private huur apart. Geen schaal.
2. **Wachttijd, inschrijfduur of slaagkans sociale huur.** Geen CBS- of Eurostat-reeks van minstens 10 landelijke metingen met dezelfde definitie, en geen EU-27-duur of slaagkans. OESO PH4.3 (WON-051, 26 juni 2024) zegt dat in 12 landen de tijd op de wachtlijst een toewijzingscriterium is. Voor Nederland: ongeveer 80% wachtlijst en 20% loting of een mix. Dat is een vragenronde over een criterium, geen reeks in maanden of een slaagkans. De MvT (WON-012) noemt een kortere weg naar een woning als doel. Die zin draagt een richting voor zoektijd, maar zonder schaal telt het subdoel niet mee. Regionale woonruimteverdelers gebruiken niet één definitie voor heel Nederland.
3. **Aanbod of nieuwe verhuringen, vrije sector en middenhuur.** CBS 86287NED (WON-050) telt de voorraad huurwoningen op 1 januari, beschikbaar vanaf 2021. Dat zijn zes peiljaren, minder dan 10 (H11.26), en het is geen aantal nieuwe huurcontracten. H11.24: een voorraad is een middel. Een EU-27-reeks van nieuwe verhuringen in vrije sector en middenhuur is niet gevonden. ABF Primos meet het woningtekort in een ander subthema en heeft daar geen schaal (KL-WON-006). Dat is geen slaagkans naar een huurwoning.
4. **Aandeel 18- tot 34-jarigen in het ouderlijk huishouden (ilc_lvps08).** Dit is de kandidaat met een bruikbare schaal. EU-27, 2025, 27 landen (WON-052). NL: 34,9% (WON-046). P10 29,3, P25 38,5, P75 61,35, P90 68,86 (lineaire interpolatie, positie = (n-1) x p). Nederlandse reeks 2015-2025: 36, 35,9, 35, 35,3, 34,9, 35,5, 35,8, 35,5, 36,4, 35,7, 34,9. Alleen 2016 heeft statusvlag b. Na die breuk resteren negen metingen, te weinig voor een nl-schaal (H11.22). De EU-doorsnede zou wel een schaal zijn. In 2025 hebben Litouwen vlag p en Luxemburg vlag b; die landen blijven in de percentielen, zoals bij de andere EU-schalen in dit kader. Twee blokkades. De definitie telt ook een student die elders woont maar meeprofiteert van het huishoudinkomen (WON-048). Dat is niet noodgedwongen inwonen en niet de toegang tot een huurwoning (H11.20). Lager-beter wordt niet gedragen. Eurostat noemt culturele normen als factor, schrijft dat de verschillen tussen landen stabiel zijn door samenwonen van generaties, en dat eerder uit huis gaan samenvalt met een hogere woonlastenoverbelasting, ook in Nederland (WON-048). H11.25: zonder bron die lager-beter voor deze indicator draagt, geen doel en geen verdeling. Een aparte CBS-reeks van thuiswonende kinderen is daarom niet als schaal uitgewerkt: de Europese reeks dekt dezelfde vraag en de richting ontbreekt daar al.
5. **Leeftijd bij het verlaten van het ouderlijk huis (yth_demo_030).** EU-27, 2025, 27 landen (WON-054). NL: 23,4 jaar (WON-047). P10 22,7, P25 23,95, P75 28,35, P90 30,48. De indicator is de leeftijd waarop 50% niet meer in een huishouden met de ouders woont (EU-LFS, WON-047). Geen huur. De Nederlandse reeks 2005-2025 (WON-053) heeft statusvlag b in 2010, 2013 en 2021. Na 2021 resteren vier metingen (2022-2025), te weinig voor een nl-schaal. De doorsnede 2025 heeft in de API-respons geen statusveld. De EU-schaal zou dus kunnen. Dezelfde richtingsblokkade als bij punt 4 (WON-048).
6. **Verhuismobiliteit van huurders.** CBS 84547NED (WON-049) telt sinds januari 2010 personen die binnen Nederland verhuisden, uitgesplitst naar geslacht, leeftijd en regio. Niet naar huur of koop. Dat meet de kandidaat niet. Een hogere mobiliteit is geen gedragen richting: de reeks omvat ook gedwongen verhuizingen (H11.25).

Landenwaarden 2025, laag naar hoog, voor narekenen. ilc_lvps08, 18-34 jaar, percentage (WON-052): FI 16.6, DK 18.4, SE 25.1, DE 32.1, NL 34.9, LT 35, EE 36.7, AT 40.3, FR 41.1, CZ 46, LU 46.1, BE 51.4, MT 52.1, LV 53.1, RO 53.2, HU 55.2, BG 57.8, CY 58, SI 60.4, PT 61, IE 61.7, PL 66.5, EL 68, ES 68.7, IT 69.1, SK 69.4, HR 75.3. yth_demo_030, jaren (WON-054): FI 21.3, DK 21.8, EE 22.7, LT 22.7, SE 23.1, NL 23.4, FR 23.8, DE 24.1, AT 25.2, LV 25.7, CZ 25.8, BE 26.2, LU 26.6, PL 26.8, IE 26.9, CY 27, HU 27.3, RO 27.4, MT 27.5, BG 27.9, PT 28.8, SI 28.8, ES 30.2, IT 30.2, EL 30.9, SK 30.9, HR 31.5.

### Herindeling huurstatus in 2021

Eurostat markeert de sprong niet als breuk. De cel 2021 voor huur tegen marktprijs is 4,0 (WON-039). De overige jaren zijn op 2026-10-31 in dezelfde dataset nagekeken:

| Jaar | Tenant, rent at market price | Tenant, reduced price or free |
|---|---|---|
| 2020 | 30,1% van de bevolking | 0,8% |
| 2021 | 4,0% | 25,9% |
| 2025 | 5,5% (WON-058) | 25,7% (WON-056) |

Tot en met 2020 telde vrijwel elke Nederlandse huurder als marktprijs. Vanaf 2021 telt de meerderheid als gereduceerd. De koppeling aan vrije sector of sociale huur is niet officieel bevestigd (KL-WON-003). Daarom springt de overbelasting bij RENT_MKT van 22,8% (2020) naar 40,7% (2021).

Na 2021 zijn er vijf metingen (H11.26). H11.12 en H11.16: standaardtrend, midden begrensd op het gemeten bereik. H11.27: band = geen verandering tot de onbegrensde trend maal 1,5, binnen het fysieke bereik.

- RENT_MKT, reeks 40,7 / 41,4 / 47,9 / 43,9 / 39,5 (ankercel 2021: WON-026, 2025: WON-025). Helling +0,010 per jaar. Bereik 39,5 tot 47,9. Midden 2030: 39,55. Midden 2035: 39,60. Band 2030: 39,5 tot 39,58. Band 2035: 39,5 tot 39,65. Beide middens liggen boven P90 (37,56): de getoonde score is 0, de pakketkeuze telt een verbetering wel (H11.15).
- RENT_FR, reeks 21,2 / 26,1 / 21,9 / 14,3 / 12,9 (ankercel 2021: WON-028, 2025: WON-027). Helling -2,84 per jaar. Gemeten bereik 12,9 tot 26,1. Onbegrensde trend: -1,3 in 2030 en -15,5 in 2035. Trend maal 1,5: -8,4 en -29,7. Het midden stopt op de laagste gemeten waarde, 12,9. Het fysieke bereik zet de onderkant van de band op 0. De trekking loopt van 0 tot 12,9, met de top op 12,9.

**Waarschuwing samenstelling.** Schuiven woningen van de ene Eurostat-categorie naar de andere, dan veranderen beide percentages zonder dat de woonlasten van dezelfde huishoudens veranderen. De daling van RENT_FR van 21,9 (2023) naar 14,3 (2024) kan daar deels door komen. Dat is niet vastgesteld.

**Overlap binnen het subthema (H11.33).** Van de personen onder 60% mediaan valt 61,0% in RENT_FR (WON-038, 2025). Die personen zijn 13,4% van de bevolking (WON-055, ilc_li02, statinfo=MED_EI, drempel onder 60% van het mediane equivalente inkomen, NL 2025). RENT_FR is 25,7% van de bevolking (WON-056). De lage-inkomensgroep is de kleinste. 61,0% is meer dan de helft van die groep. H11.33 maakt dan een van de twee context. Gekozen is `overbelasting-huur-gereduceerd`, zodat de verdelingsindicator blijft meetellen (methodiek 4.1). De schaal en de basislijn van RENT_FR blijven staan voor de weergave. De richting is niet omstreden; de contextrol komt alleen door de overlap.

Van de personen onder 60% mediaan valt 7,6% in RENT_MKT (WON-057). RENT_MKT is 5,5% van de bevolking (WON-058) en daarmee kleiner dan de 13,4%. Het snijvlak is 7,6% van 13,4%, dus 1,0184 procentpunt van de bevolking, en 1,0184 / 5,5 = 18,5% van de kleinste populatie. Dat is minder dan de helft. H11.33 laat `overbelasting-lage-inkomens` en `overbelasting-huur-marktprijs` allebei meetellen. De 18,5% is een controle uit drie afgeronde cellen, geen door Eurostat gepubliceerd snijvlak. De uitkomst ligt ruim onder 50%. RENT_MKT en RENT_FR sluiten elkaar uit.

### Nederlandse controlereeks

De CBS-woonquote (85949NED, WON-011) is geen subdoel. Gemiddelde woonquote in 2024 (voorlopig): corporatiehuurders 25,4%, huurders van een niet-corporatie 34,2%, huurders in het eerste inkomenskwintiel 33,0%, eigenaren 18,7%. De CBS-woonquote is een gemiddelde lastenquote, geen aandeel boven 40%.

### Richting

De richting "lager is beter" steunt op brede consensus:

- de Europese Commissie wil betaalbaar wonen bevorderen en kwetsbare groepen ondersteunen (WON-004);
- de indicator staat in het Social Scoreboard (WON-003);
- in de Nationale Prestatieafspraken hebben Rijk, corporaties, gemeenten en huurders afgesproken de huren gematigd te laten stijgen (WON-005).

Er is geen wettelijke of kabinetsnorm voor een maximaal aandeel overbelaste huishoudens gevonden, dus `politiekDoel` blijft leeg.

### Vrijheid

H11.14: "aandeel gereguleerde huurwoningen" meet regulering en is context. D5 telt mee via de vrijheidscheck. Een meting van administratieve lasten van huurregels bij gelijk doelbereik is niet gevonden (KL-WON-016).

## 4. Overige subthema's

**woningbouw-aanbod.**

- *Woningtekort*: 4,6% in 2026 (WON-013). Uitkomstdoel alleen D4 (H11.20): het percentage meet de toegang tot een woning, niet het inkomen of de lasten. Tabel 3.2 heeft een voetnoot bij de leegstand: in 2023 sterk verbeterd door een betere koppeling tussen woningen en energieverbruiksmetingen, en sinds 2025 is de CBS Leegstandsmonitor een extra bron. De sprong van 3,9% (2022) naar 4,8% (2023) valt samen met een daling van de beschikbare leegstand van 90.000 naar 47.000. Dat zijn meetwijzigingen (H11.16). Na 2025 resteren twee meetjaren. H11.22: minder dan 10 meetjaren met dezelfde definitie, dus schaal null. Het subdoel telt niet mee (KL-WON-006). De smalle schaal van twee waarden uit ronde 2 is verwijderd.
- Kabinetsdoel: 2% in elke woondealregio (WON-014, pdf-pagina 3), niet als landelijk gemiddelde. ABF noemt het acceptabele tekortpercentage een politieke afweging (WON-013). Onder 2% noemt de kamerbrief risico's op leegstand.
- Basislijn: Primos-prognose, niet een trend over de gebroken reeks (methodiek 4.3). 3,6% in 2031 en 1,9% in 2041. Lineair geïnterpoleerd: 3,8% in 2030 en 2,9% in 2035. Band eenzijdig tot 4,6 (geen verandering). Primos schrijft dat de veronderstelling over productie mogelijk te optimistisch is (samenvatting en par. 3.3). Er is geen gepubliceerd scenario onder de prognose, dus `laag` is gelijk aan het midden. H11.28: de prognose stopt niet voor 2035, want 2041 is gepubliceerd. Methode blijft `prognose`, niet `prognose+trend`. H11.23 kapt deze officiële prognose niet af op het gemeten bereik 4,6-4,8. De waarden liggen binnen het fysieke bereik 0-100.
- *Overbewoning lage inkomens* (Eurostat, WON-033): 13,4%, dicht bij de EU-P10 (12,60). Tien metingen 2016-2025 (H11.26). Helling ongeveer 0. H11.27: trend maal 1,5 rondt af op 13,4. Uitkomstdoel alleen D1 (H11.20): dit meet de krapte van een woning die er al is, niet gezondheid en niet toegang. H11.30: ander kenmerk dan het woningtekort.
- *Doorlooptijd*: context, niet vrijheid. H11.24: de doorlooptijd is een procesmiddel. De uitkomst is het woningtekort. De MvT noemt gemiddeld tien jaar van initiatief tot realisatie, waarvan de bouw zelf twee à drie jaar duurt, en vertraging in alle fasen (WON-012, par. 1.1). Paragraaf 3.1.9 gaat over versnelling van beroepsprocedures, dus ook over rechtsbescherming. "Korter is beter" is daarom niet breed gedragen (H11.14). Het jaartal 2024 was de datum van de MvT, geen meetjaar, en is leeg gelaten. Geen reeks (KL-WON-007). Geen uitkomstdoel D5 (H11.20).

**koopmarkt-starters.** Voorlopige definities, blijft concept (H11.17).

- *Overbelasting van eigenaren met hypotheek*: 1,1% (WON-029), vrijwel gelijk aan de EU-P10 (1,02). Tien metingen 2016-2025 (H11.26, ankercel 2016: WON-030). De onbegrensde trend daalt naar 0,2 en onder 0. Trend maal 1,5 ligt ook onder 0. H11.23 zet het midden op de laagste gemeten waarde 1,0 (2024). H11.27 zet de onderkant van de band op 0. Eurostat telt hypotheekrente na belastingvoordeel, niet de aflossing (WON-003). Minder hypotheekrenteaftrek verhoogt de indicator direct. Een aflossingseis telt niet mee. De indicator onderscheidt daardoor weinig tussen maatregelen. Een verdelingsindicator die meetelt is niet gevonden (KL-WON-008). Het subthema blijft concept.
- *Eigenwoningbezit*: 68,8% (WON-040). Context, omdat de richting omstreden is. Geen uitkomstdoel D1 (H11.20): het aandeel meet niet direct bestaanszekerheid. H11.30: dit telt niet mee. De meetellende overbelasting van eigenaren is een ander kenmerk. Tien metingen 2016-2025. H11.27: midden 68,9, band 2035 tot 69,0.
- *Toegang voor starters*: context (4.2). Een hoger aandeel eigenaar-bewoners van 25-34 jaar is dezelfde omstreden richting als eigenwoningbezit. De definitie blijft voorlopig (KL-WON-008). De indicator telt niet mee.
- *Leennormen*: context (H11.14), waarde nog niet uitgewerkt (KL-WON-011).

**verduurzaming-woningvoorraad.** Voorlopig, blijft concept.

- *Woning niet warm kunnen houden, lage inkomens*: 21,3% in 2025 (WON-035), tegen 7,9% in 2016 (WON-036). Tien metingen (H11.26). De stijging begint in 2022 (KL-WON-015). Hoogste gemeten waarde: 21,6 (2023). H11.23: het midden is 21,6 in 2030 en 2035, niet de onbegrensde trend 30,0 en 38,8. H11.27: de band loopt tot 34,4 en 47,5. P90 is 32,2. H11.20: alleen D1. Eurostat koppelt de indicator aan betaalbaarheid (WON-004). Ze meet niet de CO2-uitstoot, niet de gezondheid en niet de toegang. H11.6 (v1.2): het ontbreken van D7 sluit een klimaatneveneffect niet uit.
- *EFG-labels*: context (H11.24). Het aandeel E-, F- en G-labels is een middel. De uitkomst is warm kunnen wonen, en de CO2-uitstoot zodra een bron de richting voor woningen draagt. Geen uitkomstdoelen D7 of D2 (H11.20). Het streven 0 komt uit de Nationale Prestatieafspraken en geldt voor corporatiewoningen, uiterlijk 2028. De indicator zou de hele voorraad meten. Die populaties vallen niet samen. `politiekDoel.soort` is leeg. De huidige waarde ontbreekt (KL-WON-009).
- *CO2-uitstoot woningen*: context (H11.25). Artikel 2 van de Klimaatwet (WON-024, geopend 2026-10-31) noemt de nationale emissies, niet de uitstoot van woningen. De wet noemt woningen en gebouwen niet. Er is geen bron die lager-beter voor precies deze indicator draagt. Daarom geen richting. Label D7 blijft staan voor wat de indicator zou meten. Het subdoel telt niet mee, dus D7 is in dit subthema nog niet via een meetellend subdoel gemeten. Waarde en PBL-prognose ontbreken (KL-WON-010). Het subthema blijft concept.
- *Vrijheid*: administratieve lasten bij gelijk doelbereik (H11.14), nog niet gemeten (KL-WON-011).

**dakloosheid-sociale-huur.** Voorlopig zolang de zoektijd niet is gedefinieerd. Blijft concept.

- *Dakloze mensen van 18 tot 65 jaar*: 33.000 op 1 januari 2024 (WON-010, voorlopig), tegen 26.600 in 2022. Politiek doel: einde van dakloosheid in 2030 (WON-012). Geen schaal: geen vergelijkbare EU-data, en na de breuk van 2022 zijn er drie metingen (H11.22 en H11.26, KL-WON-013). Midden: geen verandering, 33.000 (H11.12). Dat is ook het gemeten maximum. H11.27: band tot de trend maal 1,5, dus 61.800 in 2030 en 85.800 in 2035 (in de eenheid van de indicator 61,8 en 85,8). Uitkomstdoelen D1 en D4. Niet D2: het aantal meet niet de gezondheid (H11.20).
- *Zoektijd sociale huur*: WoON 2024 meet 28 maanden voor wie naar een corporatiewoning verhuisde (WON-023). Dat is een meting en alleen geslaagde verhuizers. Geen schaal (KL-WON-012, H11.26). Uitkomstdoel alleen D4 (H11.20). H11.30: ander kenmerk dan het aantal dakloze mensen. Samen met dakloze-mensen telt in dit subthema geen subdoel mee. Het blijft concept en is niet klaar voor publicatie.
- *Urgentieregeling*: context. De MvT legt gemeenten de verplichting op een urgentieregeling in de huisvestingsverordening op te nemen (WON-012, par. 3.2.4). De richting van die regulering is omstreden (H11.14). KL-WON-017.

## 5. Groepsindeling (methodiek 5.4) en inkomen (H11.18)

Dimensie woonsituatie. Peildatum 1 januari 2024. Totaal 17.942.942 inwoners (WON-008). De aantallen tellen exact op tot dit totaal. De percentages zijn afgerond op een decimaal. Dat iedereen in precies één groep valt, is niet aangetoond (KL-WON-014).

| Groep | Personen | Bron | Onder CBS-armoedegrens | Kwetsbaar |
|---|---|---|---|---|
| eigenaar-bewoner | 11.341.200 (63,2%) | 86127NED | 0,6% | nee |
| huur-met-huurtoeslag | 2.443.800 (13,6%) | 86127NED | 9,4% (tot 125%: 43,8%; tot 150%: 64,6%) | nee |
| huur-zonder-huurtoeslag | 3.722.300 (20,7%) | 86127NED | 6,9% | nee |
| institutioneel | 289.000 (1,6%) | 85496NED | onbekend | ja, voorzorg: geen cijfer |
| dak-en-thuisloos | 33.000 (0,2%) | 85616NED | n.v.t. | ja, per definitie |
| overig-particulier (rest) | 113.642 (0,6%) | berekend | onbekend | ja, voorzorg: geen cijfer |

- **Huurstatus.** CBS splitst personen en armoede niet uit naar corporatie- en particuliere huur, wel naar huurtoeslag ja/nee (KL-WON-005). `huur-zonder-huurtoeslag` mengt corporatiehuur, gereguleerde particuliere huur, middenhuur en vrije sector. Aantallen huishoudens per type verhuurder (2024, 85949NED): corporatie 2.098.100, niet-corporatie 844.900, eigenaar 4.476.900. Inwonende woningzoekenden vallen in de groep van het huishouden waar ze wonen. Een eigen groep zou ze dubbel tellen. Hun toegangseffect is daardoor niet apart zichtbaar (KL-WON-019). Methodiek 5.4 noemt ze als voorbeeld. Het toegangssubdoel dekt die kant op indicatorniveau, maar telt niet mee.
- **Particuliere verhuurders (herstelronde 1, H11.29 en H11.34).** Zichtbaar als extra indeling, groep `particuliere-verhuurders`. CBS 86288NED telt eigenaren van huurwoningen, niet inwoners naar woonsituatie (WON-045). Op 1 januari 2024 zijn dat 375.890 natuurlijke personen (WON-044). Natuurlijke personen zijn hier particuliere eigenaren. De tabel noemt huurwoningen die niet door de eigenaar worden bewoond of niet als tweede woning in gebruik zijn, en waarvan het aannemelijk is dat ze voor de huurmarkt bestemd zijn. De eigenareninformatie komt uit de Basisregistratie Kadaster, de Landelijke voorziening WOZ en de WOZ-bezitstabel van de dVi, gekoppeld aan de BAG (WON-045). De tabel zegt niet of de eigenaar in Nederland woont en niet in welke hoofdgroep hij valt. Daarom staan zij niet in de hoofdgroepen en worden zij niet van `eigenaar-bewoner` afgetrokken. De extra indeling dekt niet de hele bevolking, telt niet op bij 17.942.942 en telt niet mee voor de breedte. Zij telt wel mee voor de harde regel over kwetsbare groepen. Scoringsruns geven deze groep een groepseffect. 375.890 van 17.942.942 is 2,1%, onder 80%. De cijfers zijn afgerond op vijftallen. BV's, NV's en corporaties zijn organisaties en dus geen groep (methodiek 5.4). Een armoedecijfer ontbreekt. De groep is daarom kwetsbaar (H11.29, H9.12, KL-WON-021). Dat is voorzorg, geen vastgesteld aandeel. De zes hoofdgroepen en hun som (17.942.942) zijn ongewijzigd. Iedere persoon in de hoofdindeling blijft in precies één hoofdgroep. Dat de restgroep zonder overlap klopt, blijft een aparte lacune (KL-WON-014).
- **Kwetsbaarheid (H11.13 en H11.29).** CBS-armoedegrens (WON-007). Een groep is kwetsbaar als meer dan de helft eronder valt, of als de groep per definitie zonder buffer is. Ontbreekt het cijfer, dan is de groep kwetsbaar (H9.12) en staat er een kennislacune. Dak-en-thuisloos is kwetsbaar per definitie. Institutionele huishoudens, de restgroep en de extra groep particuliere verhuurders zijn kwetsbaar gezet omdat het armoedecijfer ontbreekt (KL-WON-004, KL-WON-014, KL-WON-021). Dat is voorzorg, geen vastgesteld aandeel. Huurders met huurtoeslag zitten voor 9,4% onder de grens zelf, niet voor meer dan de helft. De 64,6% geldt tot 150% van de grens en telt niet mee voor het criterium. H11.29: geen groep omvat meer dan 80% van de bevolking. Het grootst is eigenaar-bewoner met 63,2%. Sociale huurders zijn niet als aparte groep zichtbaar (KL-WON-005). Een splitsing zonder CBS-personenreeks is niet gemaakt.
- **Restgroep en overlap.** De restgroep is het verschil tussen de bevolking, 86127NED, institutionele huishoudens en de daklozenschatting, onder de aanname dat die laatste niet overlapt met de andere twee. Die aanname is niet geverifieerd. Bij overlap wordt de restgroep kleiner of negatief.
- **Inkomensgroepen (H11.18), naast woonsituatie.** Laag = eerste kwintiel van het besteedbaar huishoudinkomen, midden = tweede tot en met vierde kwintiel, hoog = vijfde kwintiel. De harde regel 6.2.1 geldt voor laag. CBS-tabel 83932NED (2024, definitief) geeft 10%-groepen van elk 826,2 duizend particuliere huishoudens (WON-020, WON-021, WON-022). Een kwintiel is de som van twee opeenvolgende 10%-groepen: laag 1.652.400, midden 4.957.200, hoog 1.652.400. Totaal in de tabel: 8.262.200 huishoudens. Dat is niet de bevolking van 17.942.942 en niet de 8.474.674 huishoudens op 1 januari 2026. De Eurostat-grens van 60% van de mediaan is een andere groep dan het eerste kwintiel.

## 6. Kennislacunes

De volledige lijst staat in `kader.json` (KL-WON-001 t/m KL-WON-021). Voor de pilot:

- **KL-WON-001**: aandeel gereguleerde huurwoningen (context-indicator);
- **KL-WON-002**: schaal van het kosten-subdoel is geregeld door H11.1; de euro-waarde volgt uit de inventaris;
- **KL-WON-003**: reeksbreuk 2021 is verwerkt met H11.12, H11.16 en H11.27; de segmentkoppeling en samenstellingseffecten zijn niet bevestigd;
- **KL-WON-004**: geen armoedecijfer voor institutionele huishoudens en de restgroep; beide groepen zijn daarom kwetsbaar gezet (H11.29);
- **KL-WON-005**: geen uitsplitsing naar corporatie- en particuliere huur, dus sociale huur is niet als aparte groep zichtbaar (H11.29);
- **KL-WON-009**: efg-labels is context (H11.24) en de waarde ontbreekt;
- **KL-WON-010**: co2-woningen is context (H11.25); de Klimaatwet noemt de woninguitstoot niet;
- **KL-WON-016**: geen vrijheid-indicator met breed gedragen richting voor betaalbaarheid-huur;
- **KL-WON-017**: hetzelfde voor de verplichte urgentieregeling;
- **KL-WON-018**: toegang tot een huurwoning telt niet mee. Kaderversie 2 vond geen kandidaat met schaal en een dragende richting. WoON blijft één meting. ilc_lvps08 en yth_demo_030 hebben een EU-27-schaal, maar meten geen huurtoegang en hebben geen bron voor lager-beter;
- **KL-WON-019**: inwonende woningzoekenden zijn geen eigen groep;
- **KL-WON-020**: 60% van de mediaan is niet het eerste kwintiel;
- **KL-WON-021**: particuliere verhuurders zijn zichtbaar als extra groep (375.890 natuurlijke personen, 1 januari 2024). Woonland, overlap met de hoofdgroepen en een armoedecijfer ontbreken. Daarom kwetsbaar als voorzorg, en niet afgetrokken van een hoofdgroep.

## 7. EU-27-waarden 2025 (voor narekenen schaal)

Bron: Eurostat API, geraadpleegd 2026-10-31. H11.31: per reeks een URL gefilterd op jaar 2025, eenheid PC en de overige dimensies. De Nederlandse celwaarden in `kader.json` staan apart, gefilterd op geo=NL en time (WON-025 t/m WON-041). Percentielen zijn lineaire interpolatie (positie = (n-1) x p).

- **ilc_lvho07a, onder 60% mediaan (overbelasting-lage-inkomens).** URL: `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_lvho07a?format=JSON&lang=EN&age=TOTAL&sex=T&rskpovth=B_60&time=2025&unit=PC` (WON-002). CY 7.6, HR 14.9, SK 15.4, RO 16.9, IE 17.1, SI 18.7, LT 20.2, FI 20.7, HU 21.2, IT 21.7, PL 21.9, LV 22.3, MT 23.0, PT 24.4, FR 25.4, BG 27.0, ES 28.3, NL 29.9, LU 30.4, BE 31.3, AT 32.1, EE 33.3, DE 35.0, CZ 43.4, SE 46.8, DK 59.8, EL 82.6.
- **ilc_lvho07c RENT_MKT.** URL: `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_lvho07c?format=JSON&lang=EN&time=2025&unit=PC&tenure=RENT_MKT` (WON-001). FI 12.3, DE 13.2, CY 13.4, PL 14.4, AT 14.5, SK 16.8, LV 18.1, SE 18.4, FR 18.7, SI 19.7, HR 19.8, MT 21.5, IT 22.3, DK 23.0, LU 23.2, IE 24.0, BE 25.4, CZ 26.0, EL 26.0, ES 26.8, PT 27.2, LT 27.4, BG 31.7, EE 37.0, HU 38.4, NL 39.5, RO 56.0.
- **ilc_lvho07c RENT_FR** (26 landen, DK ontbreekt). URL: `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_lvho07c?format=JSON&lang=EN&time=2025&unit=PC&tenure=RENT_FR` (WON-042). SE 0.0, CY 1.7, PT 2.8, HR 3.1, MT 4.0, AT 4.2, PL 4.4, SI 4.4, IT 6.0, LV 6.3, SK 6.6, BE 7.4, CZ 7.7, BG 8.4, ES 8.4, FI 8.8, IE 9.1, DE 9.2, LT 9.5, LU 10.6, FR 10.7, RO 11.7, NL 12.9, HU 13.3, EE 14.1, EL 36.2.
- **ilc_lvho07c OWN_L.** URL: `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_lvho07c?format=JSON&lang=EN&time=2025&unit=PC&tenure=OWN_L` (WON-043). CY 0.4, IE 0.8, BE 0.9, FR 1.1, NL 1.1, IT 1.3, HU 1.7, FI 1.8, MT 2.1, LU 2.2, SI 2.3, AT 2.4, HR 2.5, PT 3.0, ES 3.4, LT 3.8, CZ 4.3, RO 4.3, SE 4.6, LV 4.9, EE 5.6, PL 8.0, DK 8.9, SK 9.4, DE 13.0, BG 18.6, EL 22.2.
- **ilc_lvho05a, onder 60% mediaan.** URL: `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_lvho05a?format=JSON&lang=EN&age=TOTAL&sex=T&rskpovth=B_60&time=2025&unit=PC` (WON-015). CY 7.6, MT 7.7, IE 11.4, NL 13.4, SI 16.3, ES 17.9, PT 21.3, LU 22.6, BE 22.8, DK 25.7, LT 25.8, HR 26.9, EE 27.3, DE 27.4, FR 27.5, HU 28.7, FI 30.5, IT 35.2, EL 35.3, AT 37.5, PL 38.2, CZ 39.9, BG 40.3, SE 41.2, LV 42.2, SK 52.1, RO 52.6.
- **ilc_mdes01, onder 60% mediaan.** URL: `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_mdes01?format=JSON&lang=EN&hhcomp=TOTAL&rskpovth=B_60&time=2025&unit=PC` (WON-016). EE 5.7, FI 6.1, PL 7.3, LU 8.7, AT 9.0, SI 10.0, SE 10.1, IE 10.7, MT 10.9, DK 11.7, DE 12.6, CZ 12.8, LV 12.8, BE 13.2, HR 13.7, HU 16.8, IT 20.9, NL 21.3, RO 21.4, FR 23.5, SK 27.0, ES 28.3, PT 30.6, LT 31.6, BG 33.1, CY 34.6, EL 36.1.
- **ilc_lvho02 OWN (context).** URL: `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_lvho02?format=JSON&lang=EN&hhcomp=TOTAL&rskpovth=TOTAL&time=2025&unit=PC&tenure=OWN` (WON-019). DE 47.2, AT 54.2, DK 58.4, FR 61.4, LU 64.1, SE 64.6, FI 66.9, NL 68.8, CY 69.2, EL 69.4, BE 70.9, IE 70.9, MT 70.9, PT 71.2, ES 73.6, SI 74.2, CZ 75.1, IT 77.1, EE 79.7, LV 82.2, BG 86.1, LT 86.5, PL 87.2, HU 89.8, HR 91.4, RO 93.2, SK 93.8.

## 8. Hergebruik startlijst v0.1

Uit `docs/woningbeleid-bronnen-template.md` is alleen de Nationale Prestatieafspraken 2025-2035 (daar WON-012) hergebruikt. Die is in de vorige run geopend en heeft hier nummer WON-005. De overige bronnen uit de startlijst zijn portaal- of overzichtspagina's zonder citeerbare cijfers voor deze subdoelen, of koopkrachtmethodiek die pas in de inventaris of scoring nodig is. Ze zijn niet opgenomen.
