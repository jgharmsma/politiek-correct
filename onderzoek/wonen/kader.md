# Kader Wonen (versie 1, herstelronde 3)

Peildatum: 2026-10-30. Bronnen gecontroleerd: 2026-10-31. Status: concept.
Methode: `docs/methodiek.md` v1.1, hoofdstuk 4 en 5.4, met de besluiten in H11 punten 11 tot en met 23 (v1.2-concept). Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (WON-001 t/m WON-024).

Deze tekst is de laatste herstelronde na het afgekeurde toetsrapport `kader.toets.md` (ronde 2). De toetser keurt per subthema goed (H11.17). Tot die goedkeuring staat overal `status: concept`. Subthema's met een voorlopige definitie blijven concept. Een subthema dat na deze ronde nog blokkeert, wordt niet gepubliceerd.

## 1. Opbouw

| Subthema | Status in kader.json | Definities | Subdoelen (rol) |
|---|---|---|---|
| `betaalbaarheid-huur` | concept | uitgewerkt, klaar om te toetsen | overbelasting-lage-inkomens (verdeling), overbelasting-huur-marktprijs (doel), overbelasting-huur-gereduceerd (doel), toegang-huurwoning (doel, schaal null, KL-WON-018), netto-budgettaire-last (kosten), regulering-huurprijs (context, lacune); geen vrijheid-indicator die meetelt (KL-WON-016) |
| `woningbouw-aanbod` | concept | overbewoning uitgewerkt; woningtekort telt niet mee (H11.22); doorlooptijd is context | woningtekort (doel, schaal null), overbewoning-lage-inkomens (verdeling), netto-budgettaire-last (kosten), doorlooptijd-woningbouw (context, H11.14) |
| `koopmarkt-starters` | concept | voorlopig (H11.17) | overbelasting-eigenaren-hypotheek (doel), toegang-starters (context, 4.2), eigenwoningbezit (context), netto-budgettaire-last (kosten), leennormen (context, lacune) |
| `verduurzaming-woningvoorraad` | concept | voorlopig (H11.17) | warm-wonen-lage-inkomens (verdeling), efg-labels (doel, lacune), co2-woningen (doel, lacune), netto-budgettaire-last (kosten), administratieve-lasten-verduurzaming (vrijheid, lacune) |
| `dakloosheid-sociale-huur` | concept | voorlopig; geen subdoel dat meetelt | dakloze-mensen (verdeling, schaal null), zoektijd-sociale-huur (doel, schaal null), urgentieregeling (context, H11.14), netto-budgettaire-last (kosten) |

Keuzes in de indeling:

- "Grond en ruimte" uit de startlijst (methodiek 3) is samengevoegd met woningbouw, omdat de indicatoren (tekort, doorlooptijd) dezelfde zijn. Grondbeleid komt terug als maatregel in de inventaris.
- "Dakloosheid" en "sociale huur" vormen samen één subthema, zoals in de startlijst.
- De verplichte urgentieregeling (WON-012) is een gebod. Daar hoort geen vrijheid-indicator met een breed gedragen richting bij zolang die meting ontbreekt (KL-WON-017). Het subdoel `urgentieregeling` is daarom context (H11.14). D5 telt mee via de vrijheidscheck per maatregel.

## 2. Schaal, percentielen en basislijn: rekenregels

**Schaal.** P10, P25, P75 en P90 zijn berekend met lineaire interpolatie tussen rangposities (positie = (n-1) x p, zoals Excel PERCENTILE.INC). In `kader.json` staan `p10` en `p90` als statistische percentielen van de waarden. Bij `lager-beter` hoort 100 dus bij `p10` en 0 bij `p90`; dat omkeren doet het rekenmodel (methodiek 4.3). De EU-waarden per land staan in paragraaf 7.

**Label.** Europese data: `eu27`. Ontbreekt die, dan geldt H11.22: een Nederlandse schaal vraagt minstens 10 meetjaren met dezelfde definitie. Zijn die er niet, dan is `schaal` null en telt het subdoel niet mee. Een label als `nl-2jaar` wordt niet meer gebruikt.

**Basislijn zonder breuk (methodiek 4.3 en H11.11).** Geen planbureauprognose: helling = kleinste kwadraten over de laatste 10 meetjaren, start op de laatste meting. Band = van geen verandering tot helling x 1,5. De vlag `b` die Eurostat bij 2016 zet, valt op het begin van het venster 2016-2025. Daarna zijn er 10 meetjaren zonder breuk.

**Reeksbreuk (H11.12 en H11.16, letterlijk).** Een breuk in de laatste 10 jaar (definitie, indeling, of een meetwijziging: nieuwe bron of verbeterde meting) beperkt de reeks tot de periode na de laatste breuk.

- Vijf of meer meetjaren na de breuk: standaardtrend. Het midden gaat niet voorbij de laagste of hoogste waarde in die periode. De band is de onbegrensde trend tot geen verandering.
- Minder dan vijf meetjaren: het midden van een trendbasislijn is geen verandering. De band loopt van de laatste waarde tot de trend sinds de breuk.

**Begrenzing van elke trend (H11.23).** De begrenzing van het midden uit H11.16 geldt ook zonder reeksbreuk. Elk subdoel heeft een veld `bereik`. Percentages: 0 tot 100. Jaren: 0 tot 100. Maanden zoektijd: 0 tot 1200 (100 jaar). Dakloze mensen: 0 tot 17.942,942 personen, in de eenheid van de indicator 17942,942. Euro per huishouden en Mton hebben geen gesloten bereik (`bereik` null): een last kan negatief zijn, een plafond voor Mton is niet vastgesteld. Elke getrokken waarde, midden en band, blijft binnen dat bereik. De band zelf blijft de band uit 4.3 of H11.16. Alleen de uiteinden die buiten het fysieke bereik vallen, schuiven naar de rand.

Bestaat een officiële prognose van een planbureau of ABF, dan is dat het midden (methodiek 4.3). H11.23 kapt die prognose niet af op het historisch gemeten bereik. De breuk bepaalt dan de schaal (of het ontbreken daarvan, H11.22) en de band, niet een vervanging van de prognose door een trend.

**Weergave (H11.15).** Getoonde scores liggen tussen 0 en 100. De pakketkeuze en het verschil tussen huidig beleid en AI-voorstel rekenen onbegrensd door. Waar een basislijn buiten P10-P90 valt, staat dat bij het subdoel.

**Kosten (H11.1 en H11.19).** Het kosten-subdoel scoort 50 bij de kosten van het huidige beleid en beweegt 50 punten per 500 euro netto last per huishouden per jaar. Het telt alleen mee in de pakketkeuze. `basislijn.methode` is `standaardtrend` omdat het formaat alleen `prognose` en `standaardtrend` kent; er is geen indicatorreeks. D1 en D8 op het kosten-subdoel sluiten neveneffecten op die doelen niet uit.

## 3. Pilot: betaalbaarheid huur

Dit subthema is uitgewerkt. De definities zijn niet voorlopig. Status blijft `concept` tot de toetser goedkeurt.

### Indicatorkeuze

Drie Eurostat-indicatoren van de housing cost overburden rate: het aandeel personen van wie de woonlasten (inclusief energie, na aftrek van huurtoeslag) meer dan 40% van het besteedbaar inkomen zijn (WON-003). Eurostat gebruikt deze indicator in het Social Scoreboard (WON-003).

1. **overbelasting-lage-inkomens** (verdeling): personen onder 60% van het mediane inkomen, alle woonvormen. NL 2025: 29,9%. EU-27: P10 16,30, P90 44,76. NL zit ongeveer in het midden (EU-27-gemiddelde 29,0). De indicator omvat ook eigenaren. 68,6% van de personen onder 60% mediaan is huurder (WON-017, tenure=RENT, 2025). Die grens is niet het eerste kwintiel uit H11.18 (KL-WON-020). H11.20: uitkomstdoel alleen D1. D4 staat er niet op, want dit meet lasten van mensen die al wonen. Standaardtrend: daling van 1,4 punt per jaar (2016: 42,9). Onbegrensde trend: 22,8 (2030) en 15,8 (2035). Laagste gemeten waarde in 2016-2025: 27,9 (2024). H11.23: het midden is 27,9 in beide jaren. Band: 19,3 tot 29,9 (2030) en 8,7 tot 29,9 (2035).
2. **overbelasting-huur-marktprijs** (doel): huurders tegen marktprijs (RENT_MKT). NL 2025: 39,5%, boven de EU-P90 (37,56). Welk Nederlands segment dat is, is niet bevestigd. Niet als feit opnemen dat het "de vrije sector" is. Uitkomstdoel alleen D1 (H11.20).
3. **overbelasting-huur-gereduceerd** (doel): huurders met een huur onder de marktprijs of zonder huur (RENT_FR). Het woord gereguleerd staat niet in de omschrijving. NL 2025: 12,9%. EU-P10 2,95, P25 4,40, P75 10,325, P90 13,10 (26 landen, DK ontbreekt). Welk Nederlands segment dat is, is niet bevestigd. Niet als feit opnemen dat het "de sociale huur" is. Uitkomstdoel alleen D1 (H11.20).
4. **toegang-huurwoning** (doel, H11.21): actieve zoektijd van huishoudens die in de afgelopen twee jaar naar een huurwoning verhuisden (WoON 2024, WON-023). Corporatie: 28 maanden. Private huur: 9 maanden. Een kop in dezelfde publicatie noemt 29 maanden voor corporatie; tekst en tabel noemen 28. Geen totaal voor alle huur, een meetjaar, geen EU-27-schaal. H11.22: schaal null, telt niet mee (KL-WON-018). Uitkomstdoel D4. Omdat het subdoel niet meetelt, blijven neveneffecten op D4 meetellen. Dit is het zesde subdoel. Methodiek 4.1 noemt 2 tot 5. H11.21 en deze opdracht verplichten het toegangssubdoel erbovenop. De context-indicator regulering-huurprijs blijft staan, omdat een gebod of prijsregel een context- of lacune-item vraagt.
5. **netto-budgettaire-last** (kosten): rekenmodel, schaal H11.1. Noemer: 8.474.674 particuliere huishoudens (1 januari 2026, WON-009). `bereik` is null.
6. **regulering-huurprijs** (context, H11.14): aandeel huurwoningen met een wettelijke maximale huurprijs. Telt niet mee. Geen waarde (KL-WON-001). Geen uitkomstdoel D5, zodat de vrijheidscheck blijft tellen.

### Herindeling huurstatus in 2021

Eurostat markeert de sprong niet als breuk (WON-019, hele bevolking):

| Jaar | Tenant, rent at market price | Tenant, reduced price or free |
|---|---|---|
| 2020 | 30,1% van de bevolking | 0,8% |
| 2021 | 4,0% | 25,9% |
| 2025 | 5,5% | 25,7% |

Tot en met 2020 telde vrijwel elke Nederlandse huurder als marktprijs. Vanaf 2021 telt de meerderheid als gereduceerd. De koppeling aan vrije sector of sociale huur is niet officieel bevestigd (KL-WON-003). Daarom springt de overbelasting bij RENT_MKT van 22,8% (2020) naar 40,7% (2021).

Na 2021 zijn er vijf meetjaren. H11.12 en H11.16: standaardtrend, midden begrensd op het gemeten bereik, band = onbegrensde trend tot geen verandering.

- RENT_MKT, reeks 40,7 / 41,4 / 47,9 / 43,9 / 39,5. Helling +0,010 per jaar. Bereik 39,5 tot 47,9. Midden 2030: 39,55. Midden 2035: 39,60. Band vanaf 39,5. Beide middens liggen boven P90 (37,56): de getoonde score is 0, de pakketkeuze telt een verbetering wel (H11.15).
- RENT_FR, reeks 21,2 / 26,1 / 21,9 / 14,3 / 12,9. Helling -2,84 per jaar. Gemeten bereik 12,9 tot 26,1. Onbegrensde trend: -1,3 in 2030 en -15,5 in 2035. Het midden stopt op de laagste gemeten waarde, 12,9. Dat is de begrenzing van H11.16. Het is niet de eerder afgekeurde keuze om bij vijf jaren toch "geen verandering" als regel te nemen. H11.23 zet de onderkant van de band op 0. De trekking loopt van 0 tot 12,9, met de top op 12,9.

**Waarschuwing samenstelling.** Schuiven woningen van de ene Eurostat-categorie naar de andere, dan veranderen beide percentages zonder dat de woonlasten van dezelfde huishoudens veranderen. De daling van RENT_FR van 21,9 (2023) naar 14,3 (2024) kan daar deels door komen. Dat is niet vastgesteld.

**Overlap binnen het subthema.** Van de personen onder 60% mediaan valt 61,0% in RENT_FR (WON-017, 2025). Een effect op overbelasting-lage-inkomens valt dus vaak samen met een effect op overbelasting-huur-gereduceerd. Dat weegt huurders met een laag inkomen in de categorie RENT_FR zwaarder binnen dit subthema. De indicatoren zijn niet vervangen: ze blijven de Europese overbelasting naar huurstatus. De overlap staat hier zodat scoringsruns haar kunnen noemen.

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

- *Woningtekort*: 4,6% in 2026 (WON-013). Tabel 3.2 heeft een voetnoot bij de leegstand: in 2023 sterk verbeterd door een betere koppeling tussen woningen en energieverbruiksmetingen, en sinds 2025 is de CBS Leegstandsmonitor een extra bron. De sprong van 3,9% (2022) naar 4,8% (2023) valt samen met een daling van de beschikbare leegstand van 90.000 naar 47.000. Dat zijn meetwijzigingen (H11.16). Na 2025 resteren twee meetjaren. H11.22: minder dan 10 meetjaren met dezelfde definitie, dus schaal null. Het subdoel telt niet mee (KL-WON-006). De smalle schaal van twee waarden uit ronde 2 is verwijderd.
- Kabinetsdoel: 2% in elke woondealregio (WON-014, pdf-pagina 3), niet als landelijk gemiddelde. ABF noemt het acceptabele tekortpercentage een politieke afweging (WON-013). Onder 2% noemt de kamerbrief risico's op leegstand.
- Basislijn: Primos-prognose, niet een trend over de gebroken reeks (methodiek 4.3). 3,6% in 2031 en 1,9% in 2041. Lineair geïnterpoleerd: 3,8% in 2030 en 2,9% in 2035. Band eenzijdig tot 4,6 (geen verandering). Primos schrijft dat de veronderstelling over productie mogelijk te optimistisch is (samenvatting en par. 3.3). Er is geen gepubliceerd scenario onder de prognose, dus `laag` is gelijk aan het midden. Na de breuk van 2025 zijn er minder dan vijf meetjaren; 4,6 is daarom de bovenkant, niet een tweede midden.
- *Overbewoning lage inkomens* (Eurostat): 13,4%, dicht bij de EU-P10 (12,60), en vlak sinds 2016.
- *Doorlooptijd*: context, niet vrijheid. De MvT noemt gemiddeld tien jaar van initiatief tot realisatie, waarvan de bouw zelf twee à drie jaar duurt, en vertraging in alle fasen (WON-012, par. 1.1). Paragraaf 3.1.9 gaat over versnelling van beroepsprocedures, dus ook over rechtsbescherming. "Korter is beter" is daarom niet breed gedragen (H11.14). Het jaartal 2024 was de datum van de MvT, geen meetjaar, en is leeg gelaten. Geen reeks (KL-WON-007).

**koopmarkt-starters.** Voorlopige definities, blijft concept (H11.17).

- *Overbelasting van eigenaren met hypotheek*: 1,1%, vrijwel gelijk aan de EU-P10 (1,02). De onbegrensde trend daalt naar 0,2 en onder 0. H11.23 zet het midden op de laagste gemeten waarde 1,0 (2024) en de onderkant van de band op 0. Eurostat telt hypotheekrente na belastingvoordeel, niet de aflossing (WON-003). Minder hypotheekrenteaftrek verhoogt de indicator direct. Een aflossingseis telt niet mee. De indicator onderscheidt daardoor weinig tussen maatregelen. Een verdelingsindicator die meetelt is niet gevonden (KL-WON-008). Het subthema blijft concept.
- *Eigenwoningbezit*: 68,8% (WON-019). Context, omdat de richting omstreden is.
- *Toegang voor starters*: context (4.2). Een hoger aandeel eigenaar-bewoners van 25-34 jaar is dezelfde omstreden richting als eigenwoningbezit. De definitie blijft voorlopig (KL-WON-008). De indicator telt niet mee.
- *Leennormen*: context (H11.14), waarde nog niet uitgewerkt (KL-WON-011).

**verduurzaming-woningvoorraad.** Voorlopig, blijft concept.

- *Woning niet warm kunnen houden, lage inkomens*: 21,3% in 2025, tegen 7,9% in 2016. De stijging begint in 2022 (KL-WON-015). Hoogste gemeten waarde: 21,6 (2023). H11.23: het midden is 21,6 in 2030 en 2035, niet de onbegrensde trend 30,0 en 38,8. De band loopt nog tot 34,4 en 47,5. P90 is 32,2. D7 blijft aan dit subdoel gekoppeld, omdat de indicator die uitkomst al meet.
- *EFG-labels*: het streven 0 komt uit de Nationale Prestatieafspraken en geldt voor corporatiewoningen, uiterlijk 2028. De indicator meet de hele voorraad. Die populaties vallen niet samen. De richting steunt op een afspraak van Rijk, Aedes, VNG en Woonbond (`soort: consensus`), niet op een parlementair besluit. `politiekDoel.soort` is daarom leeg, niet `kabinet`. De huidige waarde ontbreekt (KL-WON-009).
- *CO2-uitstoot woningen*: de richting lager-beter steunt op artikel 2 van de Klimaatwet (WON-024). Die wet gaat over nationale emissies, niet over woningen apart. Waarde en PBL-prognose ontbreken nog (KL-WON-010). D7 op dit subdoel en op warm-wonen betekent dat een extra neveneffect op D7 in dit subthema niet nog eens meetelt (H11.6). Dat is bedoeld zodra de indicatoren zijn ingevuld. Het subthema blijft concept.
- *Vrijheid*: administratieve lasten bij gelijk doelbereik (H11.14), nog niet gemeten (KL-WON-011).

**dakloosheid-sociale-huur.** Voorlopig zolang de zoektijd niet is gedefinieerd. Blijft concept.

- *Dakloze mensen van 18 tot 65 jaar*: 33.000 op 1 januari 2024 (WON-010, voorlopig), tegen 26.600 in 2022. Politiek doel: einde van dakloosheid in 2030 (WON-012). Geen schaal: geen vergelijkbare EU-data, en na de breuk van 2022 zijn er drie meetjaren (H11.22, KL-WON-013). Basislijn 33.000 voor 2030 en 2035, band tot 52.200 en 68.200 (H11.12).
- *Zoektijd sociale huur*: WoON 2024 meet 28 maanden voor wie naar een corporatiewoning verhuisde (WON-023). Dat is een jaar en alleen geslaagde verhuizers. Geen schaal (KL-WON-012). Samen met dakloze-mensen telt in dit subthema geen subdoel mee. Het blijft concept en is niet klaar voor publicatie.
- *Urgentieregeling*: context. De MvT legt gemeenten de verplichting op een urgentieregeling in de huisvestingsverordening op te nemen (WON-012, par. 3.2.4). De richting van die regulering is omstreden (H11.14). KL-WON-017.

## 5. Groepsindeling (methodiek 5.4) en inkomen (H11.18)

Dimensie woonsituatie. Peildatum 1 januari 2024. Totaal 17.942.942 inwoners (WON-008). De groepen tellen rekenkundig op tot dit totaal. Dat iedereen in precies één groep valt, is niet aangetoond (KL-WON-014).

| Groep | Personen | Bron | Onder CBS-armoedegrens | Kwetsbaar |
|---|---|---|---|---|
| eigenaar-bewoner | 11.341.200 | 86127NED | 0,6% | nee |
| huur-met-huurtoeslag | 2.443.800 | 86127NED | 9,4% (tot 125%: 43,8%; tot 150%: 64,6%) | nee |
| huur-zonder-huurtoeslag | 3.722.300 | 86127NED | 6,9% | nee |
| institutioneel | 289.000 | 85496NED | onbekend | nee, keuze: criterium niet toetsbaar |
| dak-en-thuisloos | 33.000 | 85616NED | n.v.t. | ja, per definitie |
| overig-particulier (rest) | 113.642 | berekend | onbekend | nee, keuze: criterium niet toetsbaar |

- **Huurstatus.** CBS splitst personen en armoede niet uit naar corporatie- en particuliere huur, wel naar huurtoeslag ja/nee (KL-WON-005). `huur-zonder-huurtoeslag` mengt corporatiehuur, gereguleerde particuliere huur, middenhuur en vrije sector. Aantallen huishoudens per type verhuurder (2024, 85949NED): corporatie 2.098.100, niet-corporatie 844.900, eigenaar 4.476.900. Particuliere verhuurders zijn geen aparte groep. Inwonende woningzoekenden vallen in de groep van het huishouden waar ze wonen. Een eigen groep zou ze dubbel tellen. Hun toegangseffect is daardoor niet apart zichtbaar (KL-WON-019). Methodiek 5.4 noemt ze als voorbeeld. Het toegangssubdoel dekt die kant op indicatorniveau, maar telt niet mee.
- **Kwetsbaarheid (H11.13).** CBS-armoedegrens (WON-007). Een groep is kwetsbaar als meer dan de helft eronder valt, of als de groep per definitie zonder buffer is. Alleen dak-en-thuisloos is kwetsbaar op grond van dat criterium. Voor institutionele huishoudens en de restgroep is het criterium niet toetsbaar. `kwetsbaar: false` is daar een keuze bij ontbrekende data, geen bevinding dat de groep niet kwetsbaar is (KL-WON-004, KL-WON-014).
- **Restgroep en overlap.** De restgroep is het verschil tussen de bevolking, 86127NED, institutionele huishoudens en de daklozenschatting, onder de aanname dat die laatste niet overlapt met de andere twee. Die aanname is niet geverifieerd. Bij overlap wordt de restgroep kleiner of negatief.
- **Inkomensgroepen (H11.18), naast woonsituatie.** Laag = eerste kwintiel van het besteedbaar huishoudinkomen, midden = tweede tot en met vierde kwintiel, hoog = vijfde kwintiel. De harde regel 6.2.1 geldt voor laag. CBS-tabel 83932NED (2024, definitief) geeft 10%-groepen van elk 826,2 duizend particuliere huishoudens (WON-020, WON-021, WON-022). Een kwintiel is de som van twee opeenvolgende 10%-groepen: laag 1.652.400, midden 4.957.200, hoog 1.652.400. Totaal in de tabel: 8.262.200 huishoudens. Dat is niet de bevolking van 17.942.942 en niet de 8.474.674 huishoudens op 1 januari 2026. De Eurostat-grens van 60% van de mediaan is een andere groep dan het eerste kwintiel.

## 6. Kennislacunes

De volledige lijst staat in `kader.json` (KL-WON-001 t/m KL-WON-020). Voor de pilot:

- **KL-WON-001**: aandeel gereguleerde huurwoningen (context-indicator);
- **KL-WON-002**: schaal van het kosten-subdoel is geregeld door H11.1; de euro-waarde volgt uit de inventaris;
- **KL-WON-003**: reeksbreuk 2021 is verwerkt met H11.12 en H11.16; de segmentkoppeling en samenstellingseffecten zijn niet bevestigd;
- **KL-WON-004**: geen armoedecijfer voor institutionele huishoudens en de restgroep;
- **KL-WON-005**: geen uitsplitsing naar corporatie- en particuliere huur;
- **KL-WON-016**: geen vrijheid-indicator met breed gedragen richting voor betaalbaarheid-huur;
- **KL-WON-017**: hetzelfde voor de verplichte urgentieregeling;
- **KL-WON-018**: toegang tot een huurwoning heeft een WoON-meting (28 en 9 maanden) maar geen schaal;
- **KL-WON-019**: inwonende woningzoekenden zijn geen eigen groep;
- **KL-WON-020**: 60% van de mediaan is niet het eerste kwintiel.

## 7. EU-27-waarden 2025 (voor narekenen schaal)

Bron: Eurostat API, geraadpleegd 2026-10-31.

- **ilc_lvho07a, onder 60% mediaan (overbelasting-lage-inkomens):** CY 7.6, HR 14.9, SK 15.4, RO 16.9, IE 17.1, SI 18.7, LT 20.2, FI 20.7, HU 21.2, IT 21.7, PL 21.9, LV 22.3, MT 23.0, PT 24.4, FR 25.4, BG 27.0, ES 28.3, NL 29.9, LU 30.4, BE 31.3, AT 32.1, EE 33.3, DE 35.0, CZ 43.4, SE 46.8, DK 59.8, EL 82.6.
- **ilc_lvho07c RENT_MKT:** FI 12.3, DE 13.2, CY 13.4, PL 14.4, AT 14.5, SK 16.8, LV 18.1, SE 18.4, FR 18.7, SI 19.7, HR 19.8, MT 21.5, IT 22.3, DK 23.0, LU 23.2, IE 24.0, BE 25.4, CZ 26.0, EL 26.0, ES 26.8, PT 27.2, LT 27.4, BG 31.7, EE 37.0, HU 38.4, NL 39.5, RO 56.0.
- **ilc_lvho07c RENT_FR** (26 landen, DK ontbreekt): SE 0.0, CY 1.7, PT 2.8, HR 3.1, MT 4.0, AT 4.2, PL 4.4, SI 4.4, IT 6.0, LV 6.3, SK 6.6, BE 7.4, CZ 7.7, BG 8.4, ES 8.4, FI 8.8, IE 9.1, DE 9.2, LT 9.5, LU 10.6, FR 10.7, RO 11.7, NL 12.9, HU 13.3, EE 14.1, EL 36.2.
- **ilc_lvho07c OWN_L:** CY 0.4, IE 0.8, BE 0.9, FR 1.1, NL 1.1, IT 1.3, HU 1.7, FI 1.8, MT 2.1, LU 2.2, SI 2.3, AT 2.4, HR 2.5, PT 3.0, ES 3.4, LT 3.8, CZ 4.3, RO 4.3, SE 4.6, LV 4.9, EE 5.6, PL 8.0, DK 8.9, SK 9.4, DE 13.0, BG 18.6, EL 22.2.
- **ilc_lvho05a, onder 60% mediaan:** CY 7.6, MT 7.7, IE 11.4, NL 13.4, SI 16.3, ES 17.9, PT 21.3, LU 22.6, BE 22.8, DK 25.7, LT 25.8, HR 26.9, EE 27.3, DE 27.4, FR 27.5, HU 28.7, FI 30.5, IT 35.2, EL 35.3, AT 37.5, PL 38.2, CZ 39.9, BG 40.3, SE 41.2, LV 42.2, SK 52.1, RO 52.6.
- **ilc_mdes01, onder 60% mediaan:** EE 5.7, FI 6.1, PL 7.3, LU 8.7, AT 9.0, SI 10.0, SE 10.1, IE 10.7, MT 10.9, DK 11.7, DE 12.6, CZ 12.8, LV 12.8, BE 13.2, HR 13.7, HU 16.8, IT 20.9, NL 21.3, RO 21.4, FR 23.5, SK 27.0, ES 28.3, PT 30.6, LT 31.6, BG 33.1, CY 34.6, EL 36.1.
- **ilc_lvho02 OWN (context, WON-019):** DE 47.2, AT 54.2, DK 58.4, FR 61.4, LU 64.1, SE 64.6, FI 66.9, NL 68.8, CY 69.2, EL 69.4, BE 70.9, IE 70.9, MT 70.9, PT 71.2, ES 73.6, SI 74.2, CZ 75.1, IT 77.1, EE 79.7, LV 82.2, BG 86.1, LT 86.5, PL 87.2, HU 89.8, HR 91.4, RO 93.2, SK 93.8.

## 8. Hergebruik startlijst v0.1

Uit `docs/woningbeleid-bronnen-template.md` is alleen de Nationale Prestatieafspraken 2025-2035 (daar WON-012) hergebruikt. Die is in de vorige run geopend en heeft hier nummer WON-005. De overige bronnen uit de startlijst zijn portaal- of overzichtspagina's zonder citeerbare cijfers voor deze subdoelen, of koopkrachtmethodiek die pas in de inventaris of scoring nodig is. Ze zijn niet opgenomen.
