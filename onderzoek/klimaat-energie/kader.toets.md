# Toetsrapport kader Klimaat en energie, Ronde 1

Ronde 1 (eerste toetsing; maximaal twee herstelrondes volgen). Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/klimaat-energie/kader.json`, `kader.md`, `bronnen.json`.
Toetskader: `docs/methodiek.md` v1.1 met hoofdstuk 11 (v1.2-concept, punten 1-23), `docs/bronarchitectuur.md`, `onderzoek/README.md`, de lessen in `.claude/agents/pc-onderzoeker.md`. Voorbeeld van aanpak: `onderzoek/wonen/kader.toets.md`.
Uitkomst bronscript (aangeleverd): 41 verwijzingen, alle citaten letterlijk gevonden, geen URL-fouten.

## Oordeel: **afgekeurd**

| Subthema | Status | Reden |
|---|---|---|
| `co2-reductie` | **afgekeurd** | Blokkerend punt 1 (D8 op de broeikasgasindex) en 2 (geen verdelingsindicator die meetelt) |
| `energietransitie` | **afgekeurd** | Blokkerend punt 3 (D7 op het hernieuwbare aandeel maakt het pakket eenzijdig) en 2 (geen verdelingsindicator die meetelt) |
| `energierekening` | **afgekeurd** | Blokkerend punt 4 (D1 op de achterstandsindicatoren) en 5 (basislijn zonder begrenzing, H11.23) |
| `netcongestie` | concept | Voorlopige definitie, geen enkel subdoel dat meetelt (H11.17) |
| `klimaatadaptatie` | concept | Voorlopige definitie, geen enkel subdoel dat meetelt (H11.17) |
| Top-level (`groepsindeling`) | **afgekeurd** | Blokkerend punt 6 (groepsindeling zonder onderscheidend vermogen en met een niet getoetst kwetsbaarheidscriterium), en geen subthema goedgekeurd |

De cijfers kloppen. Ik heb de Eurostat-landwaarden voor alle vier de schalen opnieuw opgehaald en de percentielen nagerekend (alle P10/P25/P75/P90 komen overeen, op afronding na). De KEV-getallen, de interpolaties, de Klimaatwet en de CBS-aantallen kloppen ook. De problemen zitten in de labels op uitkomstdoelen, de begrenzing van de basislijn, de groepsindeling en een ontbrekende dimensie. Het kader is eerlijk over zijn lacunes: de kennislacunes noemen vrijwel alles wat ik hieronder onderschrijf, behalve de punten 1, 3, 4 en 5.

## Blokkerende punten

1. **`kader.json`, `co2-reductie` > `broeikasgas-index`, veld `uitkomstdoelen` (D7, D8): het label D8 sluit de houdbaarheidscheck uit voor het hele subthema.**
   - Het rekenmodel sluit neveneffecten uit op elk doel dat een subdoel met `schaal` en `basislijn` draagt (`gedekteDoelen` in `lib/rekenmodel/subthema.ts`). Met D8 op de index verdwijnt het effect van een maatregel op staatsschuld en lasten voor latere generaties (check Houdbaarheid, H11.6 en H11.19) uit de pakketkeuze van `co2-reductie`.
   - De index meet uitstoot (D7), geen overheidsfinanciën (H11.20: alleen wat het subdoel direct meet). Schuldfinanciering van een subsidie of een lastenverlichting die wordt gedekt door uitgavenverlaging telt zo niet mee, terwijl het klimaatvoordeel volledig meetelt. Dat is een eenzijdigheid op indicatorniveau (controle 3), en inconsistent met `energietransitie`, waar `aandeel-hernieuwbaar` alleen D7 draagt.
   - Herstel (een van de twee): (a) haal D8 van de index; het klimaatlasteneffect voor latere generaties zit dan al in D7. (b) De eigenaar legt vast dat D8 hier bewust is gelabeld, met het gevolg in hoofdstuk 9.

2. **`kader.json`, `co2-reductie` > `uitstoot-lage-inkomens` en `energietransitie` > `hernieuwbaar-lage-inkomens`: geen verdelingsindicator die meetelt (methodiek 4.1).**
   - Beide hebben `eenheid: "niet vastgesteld"` (co2) of geen reeks (energietransitie), geen `huidig`, geen `schaal`, geen basislijn. Volgens `telMee` tellen ze niet mee. De symmetrische set uit 4.1 vraagt minstens een verdelingsindicator die meetelt. Het kader.md zegt dit zelf ("klaar om te toetsen behalve de verdeling").
   - Daarnaast draagt `richtingOnderbouwing.soort: "wet"` voor beide niets: de Klimaatwet (art. 2) en de Commissiepagina over het EU-doel (KLE-005) gaan over de totale uitstoot en het totale EU-aandeel, niet over de inkomensverdeling. Voor `uitstoot-lage-inkomens` is `lager-beter` bovendien niet vanzelfsprekend: lagere uitstoot van het laagste kwintiel kan ook een lagere warmtevoorziening betekenen.
   - Herstel: een verdelingsindicator met data (bijvoorbeeld uit 86127NED of een CBS-tabel naar inkomen; de lacune KL-KLE-004 en KL-KLE-005 noemt wat er ontbreekt), of de eigenaar besluit over een terugvalregel voor thema's zonder inkomensreeks. Tot dan kan dit subthema niet worden goedgekeurd (zelfde lijn als `koopmarkt-starters` in Wonen).

3. **`kader.json`, `energietransitie` > `aandeel-hernieuwbaar`, veld `uitkomstdoelen` (D7): een maatregel die uitstoot verlaagt zonder het hernieuwbare aandeel te verhogen, krijgt geen krediet.**
   - Dit is het enige meetellende subdoel van het subthema (de verdeling en de kosten tellen niet mee voor `gedekteDoelen`). D7 staat erop, dus de klimaatcheck (D7) wordt uitgesloten (H11.6). Het hernieuwbare aandeel meet echter alleen wind, zon, biomassa en dergelijke. Kernenergie, CO2-afvang, besparing en efficiency verlagen uitstoot of afhankelijkheid zonder het aandeel te verhogen (kernenergie kan het aandeel bij gelijke vraag zelfs verlagen). Zij tellen nergens mee voor het klimaat in dit subthema, terwijl hun kosten wel meetellen via het kosten-subdoel.
   - De politieke kleur is ongelijk. De Klimaatwet noemt zelf "volledig CO2-neutrale elektriciteitsproductie" (art. 2 lid 2) en definieert die zo dat kernenergie meetelt (art. 1). De wet kiest dus geen hernieuwbaar aandeel als doel; de kaderkeuze voor het aandeel (via RED, `soort: wet`) benadeelt structureel de opties die conservatief-liberale, christendemocratische en nationaal-conservatieve stromingen noemen, en bevoordeelt wind- en zonbeleid.
   - Het kader meet nergens leveringszekerheid of afhankelijkheid, terwijl de KEV (Kerntabel 2, `Energieafhankelijkheid`: 76 (2019), 77 (2025), 67 (raming 2030, band 65-70), 2040 band 49-63) en Eurostat (`nrg_ind_id`, EU-27 2024, NL 70,6, EU 57,3; door mij opgehaald) hier bruikbare data voor hebben.
   - Herstel (een van de drie): (a) haal D7 van `aandeel-hernieuwbaar` (het aandeel is een middel; de klimaatcheck telt dan de uitstoot van elke technologie gelijk); (b) voeg een meetellend subdoel toe dat technologie-neutraal is (afhankelijkheid, `nrg_ind_id`, of het aandeel fossiel in het bruto binnenlands verbruik) met de KEV-raming als basislijn; (c) de eigenaar legt de keuze vast in hoofdstuk 9. Opmerking bij (a): dan geldt de overlap met `co2-reductie` als aandachtspunt voor de scoring.

4. **`kader.json`, `energierekening` > `achterstand-lage-inkomens` en `achterstand-totaal`, veld `uitkomstdoelen` (D1): koopkracht en lastendruk van de rekening zelf vallen buiten de pakketkeuze.**
   - Beide indicatoren meten een betalingsachterstand. D1 omvat inkomen, koopkracht, vaste lasten en belastingdruk (H2). Doordat beide D1 dragen, is elk neveneffect van een energiemaatregel op D1 uitgesloten (H11.6). Het subthema heet "energierekening", maar meet de rekening niet: de prijs of lastendruk van een gemiddeld of hoog-inkomenshuishouden komt in geen enkel subdoel of neveneffect terug. Alleen de kosten-indicator (budgettaire last voor de overheid) en het groepseffect blijven over, en groepseffecten tellen niet in de pakketwaarde.
   - Gevolg: een algemene energiebelastingverhoging verbetert het kosten-subdoel (extra opbrengst) en raakt de achterstandsindicator hoogstens indicatief, terwijl de koopkrachtlast voor de brede middengroep niet meetelt. Een algemene prijsverlaging werkt omgekeerd. Dat bevoordeelt maatregelen die vooral belasten of gericht uitkeren boven algemene lastenverlichting. Het is dezelfde eenzijdigheid als bij het label D4 in Wonen (blokkerend punt 1 van Wonen, ronde 2).
   - Herstel (een van de drie): (a) haal D1 van beide indicatoren (ze meten dan een deel van D1; het neveneffect D1 telt volledig, met overlap als aandachtspunt); (b) voeg een meetellend subdoel toe voor de energielast (bijvoorbeeld het aandeel energie in de consumptieve bestedingen, of de prijs per kWh en m3 uit Eurostat), met de achterstand daarnaast; (c) de eigenaar legt de keuze vast in hoofdstuk 9.

5. **`kader.json`, `energierekening` > `achterstand-lage-inkomens`, veld `basislijn` (2030: 7,9; 2035: 8,2): het midden komt boven de hoogste gemeten waarde (7,6).**
   - H11.16 en H11.23: een trend wordt in het middenscenario niet verder doorgetrokken dan de laagste of hoogste waarde die in de gebruikte periode is gemeten, met of zonder reeksbreuk. In de gebruikte periode 2016-2025 is de hoogste waarde 7,6 (2025, de laatste meting). Het midden is dan 7,6 voor 2030 en 2035. Ik heb de helling nagerekend: +0,0570 per jaar, dus 7,885 en 8,170 onbegrensd. De band blijft: laag 7,6, hoog 8,0 (2030) en 8,5 (2035). Dat hoeft niet te veranderen.
   - `kader.md` §1 zegt expliciet "geen plafond van H11.16 op het midden". Dat volgt de oude lezing van het Wonen-kader en is door H11.23 achterhaald. Voor `achterstand-totaal` is de hoogste waarde ook de laatste (2,2) en het midden (2,2 en 2,1) ligt eronder, dus daar is niets mis.
   - Herstel: midden 2030 en 2035 van `achterstand-lage-inkomens` op 7,6; pas de tekst in `kader.md` §1 en §4 aan.

6. **`kader.json`, `groepsindeling`: twee groepen waarvan een 98% van de bevolking omvat, plus een kwetsbaarheidscriterium dat niet is getoetst.**
   - Methodiek 5.4 vraagt een indeling waarmee de groepseffecten van een pakket zichtbaar worden ("wie wint, wie levert in", laag 1 en 6.4). Met `particulier` (17.795.208) en `institutioneel` (335.000) valt elke maatregel, op de dakloze en institutionele randgroep na, in een groep. De groepseffecten dragen geen informatie; alleen de inkomensindeling (H11.18) onderscheidt nog. Het kader erkent dat (KL-KLE-009).
   - Voor energie is woonsituatie de natuurlijke dimensie (eigenaar-bewoner, huurder met en zonder huurtoeslag, split-incentive bij verhuurders), en de data bestaan: het Wonen-kader gebruikt 86127NED (armoede van personen) met het woningbezit-kenmerk en bepaalt daarmee het aandeel onder de CBS-armoedegrens per groep. De tabeltoelichting van 86127NED is in dit kader geopend (KLE-015), de cijfers per groep niet.
   - `kwetsbaar: false` voor beide groepen is "een keuze bij ontbrekende data" (de eigen tekst). Methodiek 5.4 en de lessen zeggen: geen eigen oordeel van de onderzoeker; het criterium bepaalt. Dakloze mensen (33.000, per definitie zonder buffer) staan in het Wonen-kader als kwetsbare groep, maar zijn hier uit de som gelaten (jaar wijkt af, overlap niet geverifieerd). Zonder kwetsbare groep kan harde regel 6.2.1 alleen via de laagste inkomensgroep werken.
   - Herstel: gebruik de woonsituatie-indeling van het Wonen-kader (of bouw een eigen indeling uit dezelfde CBS-tabel) en toets het criterium per groep. Zo blijven de groepen consistent tussen thema's en is de overlap met Wonen expliciet.

## Aandachtspunten voor de hoofdagent en de eigenaar (niet blokkerend voor het kader)

A. **De basislijn 2035 voor de broeikasgasindex en het hernieuwbare aandeel is een eigen interpolatie en geen prognose of standaardtrend.** Het kader interpoleert lineair tussen de KEV-rekenwaarde 2030 en het midden van de 2040-band. PBL schrijft in paragraaf 1.4 dat een rekenwaarde voor 2040 niet verantwoord is. Het veld `methode: "prognose"` is voor 2035 dus onjuist, en methodiek 4.3 zegt: verzin geen eigen trendmethode. Ik heb de rekenkunde nagerekend: index 43,9 (39,1-48,2) en 41,3% (36,5-46) volgen uit de gekozen methode. De standaardtrend over 2015-2024 geeft op de index in 2035 circa 30, onder de hele KEV-2040-band; met H11.23 zou het midden begrensd worden op de laagste gemeten waarde (63,7). Beide uitkomsten zijn onbevredigend. Dit is een gat in de methodiek (planbureaus ramen vaak 2030 en 2040, de horizon is 2030 en 2035) en vraagt een regel van de eigenaar. Basislijnen worden bij goedkeuring niet bevroren, dus het blokkeert het kader niet; het moet wel zijn beslist voordat scores worden gepubliceerd.

B. **De band van `achterstand-lage-inkomens` en de werking van de begrenzing in de getoonde score:** zie aandachtspunt A bij het Wonen-toetsrapport. Dat geldt hier ook, met de kanttekening dat de band hier eenzijdig is (7,6 tot 8,0) en dus weinig uitwerking heeft.

## Verbeterpunten (niet blokkerend)

1. **`kader.md` kopregel noemt H11 punten 11 tot en met 19.** Het kader moet 1-23 volgen (H11.20 tot 23 zijn hier relevant, zie blokkerende punten 1, 3, 4 en 5).
2. **`energierekening.richtingOnderbouwing.soort: "wet"` met bron KLE-008 (Commissiepagina).** De pagina zegt: "If a significant number of households in energy poverty are identified, the EU country must submit a national objective." Het citaat in het kader laat het voorwaardelijke weg ("must submit a national objective to reduce energy poverty"), en kader.md maakt er "een lidstaat moet een nationaal doel indienen" van. De pagina noemt als indicator van energiearmoede "unable to keep homes adequately warm" (8,8% in 2025), niet betalingsachterstand. Voor een betalingsachterstand is `consensus` de eerlijke soort. Pas citaat, kader.md en soort aan.
3. **`aandeel-hernieuwbaar.richtingOnderbouwing.soort: "wet"` en `politiekDoel.soort: "wet"`.** De bron voor de richting is een Commissiepagina over een EU-doel (42,5% voor de EU als geheel); de richtlijntekst is niet geopend (KL-KLE-003). Het Nederlandse doel van 39% staat in de KEV (bindend, RED artikel 3 volgens PBL) en klopt. De Klimaatwet bevat geen aandeelsdoel. Laat dat in `toelichting` staan en overweeg `consensus` of `kabinet` voor `politiekDoel.soort` totdat de rechtshandeling is geopend.
4. **Definitie-asymmetrie (les 7) bij de broeikasgasindex.** KL-KLE-013 noemt LULUCF. De index 1990=100 beloont ook landen waarvan de uitstoot na 1990 instortte om redenen die niets met klimaatbeleid te maken hebben (de Oost-Europese landen LT, RO, EE, BG, SK staan allemaal onder de NL-waarde, en P10 ligt op 31,18). Voeg dit toe aan KL-KLE-013, zodat het zichtbaar is bij een score "Nu".
5. **`broeikasgas-index` heeft geen `bereik`.** De indexeenheid valt niet onder de standaard 0-100 (H11.23, `binnenBereik`). Een netto-uitstoot onder nul is fysiek mogelijk (Zweden staat op -57,7). Zet een expliciet `bereik` (bijvoorbeeld min -100) of een kennislacune, anders is een getrokken waarde boven 100 of onder een onlogische grens onbegrensd.
6. **Dubbele telling binnen `energierekening`.** `achterstand-totaal` bevat alle personen van `achterstand-lage-inkomens`. Het subthema telt twee keer dezelfde gebeurtenis, bij gelijke gewichten (H4.3). Het kader benoemt dat. Geef de scoringsruns een duidelijke instructie hoe ze een effect op beide indicatoren verdelen, of kies een van de twee als `doel` en maak de ander `context` totdat een regel er is.
7. **Beide achterstandsindicatoren staan onder P10 (NL 7,6 en 2,2), dus de getoonde score is 100.** Dat is correct toegepast (H11.15) en kloppend benoemd, maar laag 1 toont dan "bij de Europese top" voor een subthema waar een stijgende reeks zichtbaar is (4,5% in 2023 naar 7,6% in 2025). Een laag 2-tekst moet die stijging noemen.
8. **KL-KLE-015 (vraag aan de toetser): waar hoort `ilc_mdes01` (niet warm kunnen houden)?** Mijn advies: in Wonen laten (verduurzaming), niet herhalen in Klimaat en energie, en de overlap als expliciete regel tussen thema's vastleggen (zie structureel punt 5). De Commissiepagina KLE-008 noemt deze indicator als maat voor energiearmoede, dus een verwijzing in `kader.md` volstaat.
9. **`hernieuwbaar-lage-inkomens.richtingOnderbouwing.soort: "wet"`** (KLE-005): het EU-doel zegt niets over verdeling naar inkomen. Zet `soort` op `null` zolang de indicator niet bestaat.
10. **Definitievoorbehoud REDII/REDIII (KL-KLE-002).** De "Nu" (Eurostat 2024, REDII, 20,18) en de basislijn (KEV, REDIII, inclusief scheepvaartbunkers) zijn niet op dezelfde definitie. Beide scenario's gebruiken dezelfde basislijn, dus het verschil tussen huidig beleid en AI-voorstel wordt niet vervormd, maar het getoonde "Nu naar 2030" wel. Dat blijft een voorlopige definitie (H11.17) tot een gelijke reeks bestaat.
11. **Vijf subthema's, waarvan er twee geen enkel meetellend subdoel hebben** (`netcongestie`, `klimaatadaptatie`). Het rekenmodel gooit bij zo'n subthema een fout ("geen subdoelen die meetellen"). Les 4 van de onderzoeker: werk liever twee subthema's volledig uit dan vijf half. Beslis (hoofdagent) of deze twee in een volgende ronde data krijgen of uit het kader gaan.

## Structurele punten (waarschijnlijk ook in andere thema's)

1. **Labels op uitkomstdoelen.** Het derde thema op rij waarin een indicator meer uitkomstdoelen draagt dan hij direct meet (Wonen D4, hier D8, D7 en D1). Het rekenmodel sluit op elk label een neveneffect uit; dat werkt politiek ongelijk. Voorstel: in de onderzoekerslessen een controle per meetellend subdoel ("welk neveneffect sluit dit label uit en wie heeft daar voordeel bij?") en een regel dat alleen D's op een subdoel staan die het in zijn eigen eenheid meet.
2. **Planbureauprognoses stoppen bij 2030 of 2040, de horizon is 2030 en 2035.** Elk thema met een KEV-, CPB- of PBL-raming zonder 2035 loopt hier tegenaan. Interpolatie is een eigen methode; de standaardtrend met H11.23 geeft vaak een middenscenario zonder beweging. Een eigenaarsregel is nodig (bijvoorbeeld "interpoleer tussen 2030 en 2040 en label het als `prognose-geinterpoleerd`").
3. **Groepsindeling ontbreekt een natuurlijke dimensie.** Onderzoekers vallen terug op een triviale indeling (particulier tegenover institutioneel). Voorstel: een standaardindeling (woonsituatie uit 86127NED, plus dak- en thuislozen) die elk thema hergebruikt, en een verplichte toetsing van het kwetsbaarheidscriterium. `kwetsbaar=false` bij ontbrekende data hoort geen toegestane uitkomst.
4. **Doel- en middelindicatoren.** Technologie-aandelen (hernieuwbaar, aandeel elektrische auto's, aandeel biologisch) zijn middelen. Meten ze het eindresultaat niet, dan krijgen maatregelen die het doel via een andere route halen geen krediet. Hetzelfde risico bij Mobiliteit en Landbouw. Voorstel: bij `rol: "doel"` de voorkeur voor uitkomstindicatoren (uitstoot, afhankelijkheid, stikstofdepositie) en een middelindicator alleen als `context`.
5. **Overlap tussen thema's.** `co2-reductie` en `energietransitie` hier overlappen met `verduurzaming-woningvoorraad` in Wonen (gebouwde omgeving, `co2-woningen`, warm-wonen). Maatregelen als isolatiesubsidie of warmtepompregeling komen twee keer in het begrotingsoverzicht (H4.4) en in twee themascores. Voorstel: de hoofdagent legt per overlappend gebied vast in welk thema de maatregel wordt gescoord en in het andere alleen als context wordt vermeld.
6. **Richting `wet` op secundaire bronnen.** Een webpagina van de Commissie, een KEV-voetnoot of een EU-doel op EU-niveau geldt hier als `wet`. Voorstel: `soort: "wet"` alleen als de wettekst is geopend en dezelfde populatie en schaal dekt; anders `consensus` met de bron.
7. **Verdeling naar inkomen ontbreekt in veel thema's** (geen kwintielreeks beschikbaar). H4.1 vraagt het verplicht. Een eigenaarsregel over een terugvalindicator (aandeel onder 60% van de mediaan, per groep) voorkomt dat vrijwel elk subthema concept blijft.
8. **Meer subthema's dan data.** Les 4 wordt herhaald: het aantal subthema's dat niet te scoren is groeit met de breedte van de startlijst. Voorstel: de hoofdagent vraagt in de kaderopdracht om maximaal drie subthema's per thema met een meetellend subdoel.

## Gecontroleerde claims

Opnieuw opgehaald op 2026-10-31: Eurostat (`sdg_13_10`, `nrg_ind_ren`, `ilc_mdes07`, `nrg_ind_id`), de KEV 2026 (PDF), de Klimaatwet (wetten.overheid.nl), de twee Commissiepagina's en CBS (`85496NED`, `71486ned`, `85616NED`). Het rekenmodel is gelezen (`lib/rekenmodel/subthema.ts`).

| # | Claim | Resultaat |
|---|---|---|
| 1 | `sdg_13_10`, TOTXMEMO, I90, 2024: NL 63,7; EU-27 P10/P25/P75/P90 31,18 / 48,15 / 83,2 / 97,02 | Klopt (27 landen, geen vlaggen) |
| 2 | `nrg_ind_ren`, REN, PC, 2024: NL 20,18; 16,75 / 18,74 / 35,86 / 45,91 | Klopt (afgerond: 16,752 / 18,737 / 35,864 / 45,905) |
| 3 | `ilc_mdes07` B_60 2025: NL 7,6; 7,78 / 9,30 / 18,70 / 27,20 | Klopt. LT heeft vlag p, LU vlag b; NL heeft geen vlag |
| 4 | `ilc_mdes07` TOTAL 2025: NL 2,2; 2,72 / 4,25 / 7,80 / 12,40 | Klopt |
| 5 | NL B_60 2016-2025: helling +0,057, max 7,6, midden 7,9 / 8,2 | Rekenkundig juist; begrenzing ontbreekt (blokkerend punt 5) |
| 6 | NL TOTAL 2016-2025: helling -0,008, midden 2,2 / 2,1 | Klopt, begrenzing hier niet nodig |
| 7 | Reeksbreuk b op 2016 voor beide reeksen | Klopt; 2016-2025 is tien meetjaren na de breuk, dus standaardtrend |
| 8 | KEV Kerntabel 1: 1990 = 227, 2024 = 144, 2030 = 115 (106-122), 2040 71,4-96,9 | Klopt; index 50,7 / 46,7 / 53,7 klopt |
| 9 | Interpolatie 2035: 99,6 megaton, index 43,9 (39,1-48,2) | Klopt rekenkundig; methode: aandachtspunt A |
| 10 | KEV Kerntabel 2: 34% (31-37), 2040 42-55; voetnoot REDIII | Klopt; interpolatie 41,3 (36,5-46) klopt |
| 11 | Nederlands doel 39% | Klopt (KEV tekst 3.2.1 en Kerntabel 3, bindend, `RED (artikel 3)` in bijlage); de vindplaats "Bijlage 2, tabel 2" is juist |
| 12 | Klimaatwet art. 2 lid 1, 2 en 3 (netto nul 2050; streven 55% in 2030; emissies inclusief verwijdering per put) | Klopt; draagt `wet` voor de uitstoot, en noemt ook CO2-neutrale elektriciteitsproductie (blokkerend punt 3) |
| 13 | KLE-005 (Commissiepagina RED): bindend 42,5% EU, streven 45% | Klopt voor de EU als geheel. Draagt de richting, niet het nationale doel |
| 14 | KLE-008 (Commissiepagina energiearmoede) | Draagt de richting zwak; het citaat laat een voorwaarde weg (verbeterpunt 2) |
| 15 | ETS1-aandeel 41% (2024) naar 43% (2025), KEV §2.2 | Klopt |
| 16 | KEV tekstkader 1.1: onderscheid fysieke netcongestie en transportschaarste | Klopt; draagt een omschrijving, geen richting (de onderzoeker erkent dat) |
| 17 | CBS 85496NED: 18.130.208 inwoners; 335 (x 1 000) institutioneel | Klopt |
| 18 | CBS 71486ned: 8.474.674 particuliere huishoudens op 1 januari 2026 | Klopt |
| 19 | CBS 85616NED: 33,0 (x 1 000) dakloze mensen, 2024; geen rij voor 2025 | Klopt (reeks 26,6 / 30,6 / 33,0) |
| 20 | Inkomensgroepen 83932NED: laag 1.652.400, midden 4.957.200, hoog 1.652.400 (totaal 8.262.200) | Klopt rekenkundig (H11.18); afwijking van de huishoudentelling is benoemd |
| 21 | Eurostat `nrg_ind_id` 2024: NL 70,6; EU-27 57,3 | Door mij opgehaald; basis voor blokkerend punt 3 |

Niet van toepassing in de kaderfase: kwadranten, steelman, spiegelrun, blind scoren en publiekstekst. Eenzijdigheid is getoetst op het niveau van indicatoren en uitkomstdoel-labels (blokkerende punten 1, 3 en 4), waarbij ik de maatregelen kernenergie (conservatief-liberaal, christendemocratisch, nationaal-conservatief), een algemene energiebelastingverlaging (markt) en wind- of isolatiesubsidie (groen, sociaaldemocratisch) als testgevallen heb genomen.

## Verslag aan de hoofdagent

Kader afgekeurd in ronde 1; twee herstelrondes blijven over. De cijfers, bronnen en rekenkunde zijn goed, de blokkades zitten in labels en structuur.

- `co2-reductie`: afgekeurd. D8 op de index sluit de houdbaarheidscheck uit, en er is geen verdelingsindicator die meetelt.
- `energietransitie`: afgekeurd. D7 op het hernieuwbare aandeel sluit de klimaatcheck uit, waardoor kernenergie, CO2-afvang en besparing geen krediet krijgen; leveringszekerheid ontbreekt terwijl de KEV en Eurostat er data voor hebben. Ook hier geen verdeling die meetelt.
- `energierekening`: afgekeurd. D1 op de achterstandsindicatoren sluit koopkracht van de rekening uit, en het midden van de basislijn 2030 en 2035 (7,9 en 8,2) hoort volgens H11.23 7,6 te zijn.
- `netcongestie` en `klimaatadaptatie`: concept (H11.17), zonder meetellend subdoel.
- Top-level `groepsindeling` afgekeurd: twee groepen (98% in een), kwetsbaarheid niet getoetst terwijl de data in 86127NED bestaan.
- Besluit voor de eigenaar: een regel voor de basislijn 2035 wanneer een planbureau alleen 2030 en 2040 raamt (aandachtspunt A).
