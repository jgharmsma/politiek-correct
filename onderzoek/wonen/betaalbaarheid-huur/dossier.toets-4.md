# Dossiertoets betaalbaarheid-huur, ronde 4 (volledige controle onder methodiek v1.13)

Datum: 2026-11-10. Rol: onafhankelijke pc-toetser. Norm: methodiek v1.13 (4.3, 4.4, 5.1, 6.1 inclusief pakketten als aanvulling, H9.10, H11.49, H11.52d/e/f, H11.53, H11.56, H11.57), `docs/bronarchitectuur.md` en `onderzoek/README.md`.

Getoetst: `inventaris.json` en `inventaris.md` (status goedgekeurd, methodiekVersie 1.12), `dossier.json` (versie 4, status concept), `resultaat.json` (kaderVersie 6, seed 20261030, 1.000 iteraties), `sjabloon.json`, `sjabloon-sleutel.json`, de runs `scoring-1.json`, `scoring-2.json`, `scoring-3.json`, `scoring-spiegel.json`, de bronnenbestanden en `inventaris.toets-3.md`. Uitkomst bronscript (door de hoofdagent aangeleverd): alle verwijzingen ok, geen fouten. Zelf nagerekend: de berekening is reproduceerbaar (de herberekening van het voorstel geeft achterstand P50 110,7 en kostenPerHuishouden P50 12,5, gelijk aan `resultaat.json`). Gevoeligheidsberekeningen heb ik alleen in het geheugen gedaan op kopieen van de modelcode en het dossier; er is geen projectbestand gewijzigd behalve dit rapport.

## Oordeel: **afgekeurd**

De kosten en het kostenbedrag per huishouden kloppen (geen fout in eenheden of teken). De dossieroverdracht uit de inventaris is zuiver (49 van 49 maatregelen, geen afwijking). Het voorstel zelf is niet verdedigbaar: het combineert maatregelen die de inventaris zelf als elkaar uitsluitende vormen van hetzelfde instrument beschrijft, omdat `conflicteertMet`, `vervangt` en `zelfdeAlsSchrappen` voor die maatregelen in de inventaris ontbreken. Daardoor loopt het subdoel overbelasting-lage-inkomens op tot een waarde die op of dicht bij het fysieke minimum van de indicator ligt, en is de hoofdduiding "veel beter beleid gevonden" niet te dragen. Daarnaast is het budgettaire bedrag van een toegevoegde maatregel (en van een huidige maatregel) niet omgezet naar het gemiddelde van 2030 en 2035.

## Blokkerende punten (naar invloed op de uitkomst, de grootste eerst)

### 1. Elkaar uitsluitende maatregelen zitten samen in het voorstel, in alle kandidaten en in alle gevoeligheidsvarianten

Bestanden en velden: `inventaris.json` (`maatregelen[].conflicteertMet`, `vervangt`, `zelfdeAlsSchrappen`), `dossier.json` (idem), `resultaat.json` (`voorstel`, `kandidaten`, `gevoeligheid`).

Wat er mis is: in de inventaris heeft alleen `m-huur-max-25-inkomen` een `conflicteertMet` (zeven doelen, geen daarvan in het voorstel). Geen enkele maatregel heeft `vervangt` of `zelfdeAlsSchrappen`. De dossierbouwer heeft dat juist overgenomen; het ontbreekt dus in de inventaris. De eigen pakkettoelichtingen in de inventaris zeggen daarentegen steeds dat dit alternatieven zijn:

- `p-woontoeslag`: woontoeslag "als enige steunvorm", "Geen H12-normhuur, geen WOZ-woontoeslag en geen huursubsidie t-2".
- `p-toeslag-uitbreiden`: "Geen vervanging door huursubsidie t-2, woontoeslag of normhuur".
- `p-gericht-inkomen-corporatie`: "Het vangnet is één instrument: huursubsidie op inkomen t-2, niet tegelijk een aanpassing van de bestaande huurtoeslag".
- `p-marktconform-normhuur`: "Geen woontoeslag".
- `p-huurders-bevriezing`: "Geen tweede formule voor de jaarlijkse huurverhoging". `p-huurders-indexatie`: "Geen bevriezing en geen inflatievolgende of gelijkgestelde formule".
- `p-markt-deregulering`: "De WOZ-cap hoort bij een blijvend WWS en zit hier niet in".

Het voorstel (23 maatregelen, 17 toegevoegd, 2 geschrapt) bevat toch tegelijk:

a. **Zeven vormen van huurtoeslag.** Drie die de toeslag volledig vervangen (`m-huurtoeslag-normhuur`, H12 van Kansrijk woonbeleid; `m-woontoeslag`, IBO-fiche O9 variant B; `m-huursubsidie-t2`, ChristenUnie) en vier die de bestaande toeslag aanpassen (`m-huurtoeslag-onzelfstandig`, `m-huurtoeslag-uitbreiden-ewf`, `m-huurtoeslag-eigen-bijdrage-omlaag`, `m-verwarmingscomponent-toeslag`). Daarbij komen `m-aftoppingsgrenzen-inflatie` en `m-niet-gebruik-huurtoeslag`. Een vervanger maakt de aanpassingen van het oude stelsel overbodig, en twee vervangers kunnen niet allebei gelden.
b. **Dubbele inhoud en dubbele dekking.** `m-woontoeslag` (variant B) bevat al de ruimere afbouw (27 naar 17 procent) en dezelfde dekking (eigenwoningforfait van 0,4 naar 0,7 procent met tariefverlaging) als `m-huurtoeslag-uitbreiden-ewf` (variant A van dezelfde fiche O9). Beide staan erin; de dekking is dan voor dezelfde forfaitverhoging tweemaal geboekt (beide hebben budgettair 0 en `dekking.eigen: true`).
c. **Vijf formules voor de huurprijs.** `m-huurbevriezing`, `m-huurverhoging-loon-inflatie`, `m-sociale-huur-min10`, `m-huurverlaging-slecht-label` en `m-huursom-afschaffen` (die de begrenzing van de huursomstijging laat vervallen terwijl dezelfde pakketten de huurstijging per woning tot 0 procent begrenzen).
d. **De Wet betaalbare huur tegelijk afgeschaft, aangepast en verruimd.** `m-wbh-afschaffen` naast `m-wbh-optimalisatie` (huidig beleid, dat dezelfde wet aanpast; had `vervangt`, conflict of schrappen moeten zijn), `m-woz-cap-loslaten` (variant van de WOZ-opslag uit `m-wbh-optimalisatie`, volgens de inventaris alleen zinvol in een blijvend WWS) en `m-tijdelijk-buiten-wws-heffingskorting` (een bredere variant van `m-tijdelijk-contract-studenten`, huidig beleid).

De blinde scorers hebben een deel hiervan zelf gesignaleerd: normhuur conflicteert in een normale run en de spiegelrun met woontoeslag, huursubsidie-t2, eigen-bijdrage-omlaag, uitbreiden-ewf en verwarmingscomponent; woontoeslag met huursubsidie-t2 in de spiegelrun; huurbevriezing met loon-inflatie in de spiegelrun. Het model telt een conflict alleen bij een meerderheid van de normale runs (H11.52b, 2 van 3), dus deze signalen vallen weg. Alleen een vast `conflicteertMet` uit de inventaris (H11.52f) vangt dat op. Overlapfactoren zijn er wel, maar voor 9 van de 45 paren in de toeslagfamilie en 4 van de 21 paren in de huurprijsfamilie (hoogste factor over de normale runs op overbelasting-lage-inkomens); de rest telt volledig op.

Bij het voorstel zijn alle 12 paren uit de lijst a tot en met d aanwezig (onder andere normhuur met woontoeslag, huursubsidie-t2, uitbreiden-ewf, eigen-bijdrage-omlaag en verwarmingscomponent; woontoeslag met huursubsidie-t2 en uitbreiden-ewf; wbh-afschaffen met wbh-optimalisatie en woz-cap-loslaten; huurbevriezing met loon-inflatie en met min10; huursom-afschaffen met loon-inflatie). Alle 15 kandidaten in `resultaat.json` en alle drie gevoeligheidsvarianten bevatten dezelfde combinaties (8 tot 12 van die paren per pakket). "Robuust: true" zegt daarom niets: elke variant herhaalt dezelfde fout.

Zo groot is het effect (zelf berekend met de modelcode, zelfde seed, alleen het pakket aangepast; achterstand in punten op de meetlat van een doel):

| Pakket | Achterstand P50 | Voorzichtig (P20) | Subdoel lage inkomens, onbegrensd P50 |
|---|---:|---:|---:|
| Voorstel zoals berekend (23 maatregelen) | 110,7 | 97,1 | 152,2 |
| Zonder normhuur en woontoeslag (huursubsidie-t2 blijft) | 93,7 | 80,6 | 142,1 |
| Zonder alle drie de vervangers | 87,8 | 74,5 | 136,8 |
| Zonder alle drie de vervangers en zonder de vier aanpassingen van de oude toeslag (alleen huursubsidie-t2) | 52,5 | 42,3 | 105,6 |
| Volledige zoekronde met tien conflicten vastgelegd (500 iteraties, zie punt 2) | 90,1 | 78,5 (controle) | 142,2 |

Waarom dit blokkeert: het is een dubbele telling en een overtreden harde regel (6.2 regel 4, H11.47a) en de uitkomst verandert zichtbaar (H11.47b). Met één toeslagvorm zakt de voorzichtige achterstand van 97 naar 42, en daarmee de duiding van "veel beter beleid gevonden" (50 of meer) naar "duidelijk beter" (25 tot 50). Herstel: leg in de inventaris per maatregel `vervangt` en `conflicteertMet` vast voor de gevallen onder a tot en met d (en `zelfdeAlsSchrappen` waar een kandidaat gelijk is aan het schrappen van een huidige maatregel), neem ze over in het dossier en reken opnieuw. De conflicten zijn een inhoudelijke keuze van de maker volgens zijn eigen pakkettoelichtingen; ik leg ze niet zelf vast.

### 2. De opgetelde effecten op overbelasting-lage-inkomens zijn niet realistisch; de overlapcorrectie volstaat niet

Bestanden en velden: `resultaat.json` (`subdoelen[0].aiVoorstel`), `dossier.json` (effecten, `overlapMet`).

Wat er mis is: in het voorstel gaat het subdoel naar 100 (weergave) en onbegrensd naar 152,2 (P10 135,5, P90 157,3). Bij een schaal van 44,76 (0) tot 16,3 (100) is 157,3 precies een indicator van 0 procent. Dat betekent: in ten minste 10 procent van de trekkingen valt de woonlastenoverbelasting bij personen onder 60 procent van de mediaan helemaal weg, en in het midden daalt zij van ongeveer 24,3 procent (huidig beleid, P50) naar ongeveer 1,5 procent. De Europese top (P10) ligt op 16,3 procent. Dat is een daling van ongeveer 23 procentpunt door één pakket. De som van de mediane effecten van de 17 toegevoegde maatregelen op 2030, vóór overlap, is ongeveer -27 procentpunt (uit de blinde runs, medianen per maatregel); het model houdt na overlap ongeveer -23 over, dus de overlapcorrectie haalt slechts ongeveer 16 procent weg. Van de 110,7 punten achterstand komt 97,9 uit de meetcijfers, waarvan ruim 50 punten uit het deel boven de weergegeven 100 (H11.15: dat telt bewust mee, maar dan moet het effect wel realistisch zijn).

Grote bijdragen die allemaal op dezelfde kleine groep en hetzelfde mechanisme (meer toeslag of lagere huur voor de laagste inkomens) werken, medianen over de normale runs: huurtoeslag voor kamers -6,0 procentpunt, verwarmingscomponent -5,1, huursubsidie-t2 -3,3, huurverlaging 10 procent -2,9, huurbevriezing -2,2, tijdelijk buiten WWS met heffingskorting -1,9, woontoeslag -1,6, uitbreiden-ewf -1,8, loon-inflatie -0,9, eigen-bijdrage -0,9, slecht-label -1,4. Elke maatregel is afzonderlijk met een aanname geschat (alle 314 afgeleide effecten hebben `aanname: true`), ten opzichte van "zonder deze maatregel". Daar is niets mis mee, maar het model heeft dan overlapfactoren per paar nodig om te voorkomen dat dezelfde huurder dezelfde lasten meerdere keren ziet dalen, en die zijn er maar voor een klein deel van de paren (punt 1). Herstel van punt 1 alleen is niet genoeg: bij de volledige zoekronde met tien conflicten vastgelegd blijft het subdoel op 142 (indicator ongeveer 4 procent) en de voorzichtige achterstand op 78,5, omdat de overgebleven toeslagaanpassingen (onzelfstandig, uitbreiden-ewf, verwarmingscomponent, niet-gebruik, aftoppingsgrenzen) onder huursubsidie-t2 nog steeds volledig bijtellen. Bij het alleen-t2-scenario is het 105,6.

Waarom dit blokkeert: de hoogte van de score op het subdoel (ongeveer 100 versus ver daarboven) en de duiding hangen aan een optelling die fysiek niet haalbaar is; dat is een materiele fout die score en pakketkeuze zichtbaar verandert (H11.47b). Herstel (door de maker, niet door mij): neem de overlap per toeslagfamilie en per huurprijsfamilie op volgens H11.45 en H11.52a, door ofwel conflicten vast te leggen zodat per instrument maar één vorm meetelt, ofwel een nieuwe blinde scoring waarin de scorer de gedeelde mechanismen en een realistische bovengrens (het fysieke minimum van de indicator) ziet. Een correctie van klasse of richting hoort niet door de hoofdagent te gebeuren (H11.57).

### 3. Budgettair bedrag niet omgezet naar het gemiddelde van 2030 en 2035 (H11.53)

Bestanden en velden: `inventaris.json` en `dossier.json`, `m-tijdelijk-buiten-wws-heffingskorting.budgettair` en `m-objectsubsidie-middenhuur.kosten` en `.budgettair`.

Wat er mis is:

- `m-tijdelijk-buiten-wws-heffingskorting` (toegevoegd in het voorstel) heeft `budgettair` 1.200 mln per jaar, band 0 tot 1.200. De bron (CPB Keuzes in Kaart 2027-2030, JA21_136_a en _b, door mij in het CPB-document nagelezen) zegt: 1,0 mld lastenverlichting in 2030 plus 0,2 mld intensivering, en "Vanaf 2031 is er geen sprake van" een bedrag omdat JA21 de maatregel na de kabinetsperiode afschaft. H11.53 vraagt het gemiddelde van 2030 en 2035: (1.200 + 0) gedeeld door 2 is 600. De scorers hebben dit wel goed gelezen en hebben 2035 zonder korting gescoord (tegengesteld effect in 2035), dus budget en effect zijn tegenstrijdig. Fout: 600 mln per jaar (100 procent).
- `m-objectsubsidie-middenhuur` (huidig beleid, blijft in het voorstel) heeft `kosten` en `budgettair` 100 mln per jaar, band 100 tot 100, uit "100 mln per jaar voor de jaren 2029-2033". Op de horizon is dat 100 in 2030 en 0 in 2035, dus 50. Fout: 50 mln per jaar (100 procent). De maatregel verandert in het voorstel niet; kosten en effecten vallen daardoor weg tegen huidig beleid en `kostenPerHuishouden` verandert er niet door. Het bedrag blijft wel fout in het dossier en het begrotingsoverzicht.

Waarom dit blokkeert: beide bedragen wijken meer dan 25 procent en meer dan 10 miljoen euro per jaar af van wat H11.53 voorschrijft (H11.47b). Voor de heffingskorting beinvloedt het de dekking en het begrotingsoverzicht van het voorstel; voor de objectsubsidie is het neutraal voor de score. Herstel: boek 600 (band 0 tot 1.200) en 50 (band 0 tot 100), en pas de sjabloontekst (`budgettair`, `looptijd`) aan; de scorers hebben de beperkte looptijd al gelezen, dus nieuwe scoring is niet nodig.

## Herstelpunten (verwerken zonder nieuwe toetsronde, H11.48)

1. **Budgettair effect van het voorstel als geheel.** Het saldo van de toegevoegde minus geschrapte maatregelen is +5.186 mln per jaar (ongeveer 612 euro per huishouden), na herstel van punt 3 ongeveer +4.586. Dat is niet additief: de huurtoeslagbesparing van `m-huurbevriezing` (-412) en `m-huurverhoging-loon-inflatie` (-100) zit ook al in `m-sociale-huur-min10` (circa -450 binnen de +550); de forfaitdekking staat tweemaal (punt 1b); `m-verwarmingscomponent-toeslag` (+1.380, berekend op alle 1,6 miljoen ontvangers van het huidige stelsel) en `m-huursubsidie-t2` (+900, vervangt dat stelsel) raken dezelfde ontvangers. Het bedrag staat nergens naast de 12 euro per huishouden. Dat is volgens 4.4 consequent (toeslagen en belastingen zijn overdrachten), maar de publicatie moet het budgettaire effect en de dekking zichtbaar naast de maatschappelijke kosten tonen en de niet-additiviteit noemen. Eis ook bij herberekening een begrotingsoverzicht dat de overlap tussen maatregelen meeneemt.
2. **`m-passend-toewijzen-grens-verhogen` staat in het sjabloon (S05) en het dossier**, terwijl de inventaris zegt "niet opnemen in het sjabloon en niet in een pakket" (geen omvang, niet scorebaar). Het zit niet in een pakket en niet in het voorstel, maar de lokale zoekronde kan het kiezen. Haal het uit het dossier of leg vast waarom het meetelt; vul ook `budgettair` of laat het buiten het sjabloon.
3. **`budgettair` zonder bedrag** bij `m-huurverlaging-slecht-label` (in het voorstel) en `m-vermogenstoets-sociale-huur` (geschrapt in het voorstel). Zonder bedrag is het begrotingseffect van het voorstel niet te bepalen. Schat een bedrag met band (les 28, ook genoemd in `inventaris.toets-3.md`).
4. **Versielabel.** `inventaris.json` en `dossier.json` dragen `methodiekVersie` 1.12 terwijl de v1.13-regels (H11.52e en f, aanvulling in 6.1, achterstand als som) worden toegepast. De mengvormcontrole in `scripts/reken.ts` kijkt alleen naar 1.12. Zet de versie goed bij de volgende regeneratie zodat een latere wijziging van v1.14 niet ongemerkt als geldig dossier doorgaat.
5. **`m-huurverlaging-slecht-label` kosten 120 mln (band 40 tot 300).** Rekenkundig juist (3.987 mln gedeeld door 20 is 199; 220.000 maal 500 maal 0,757 is 83; 199 min 83 is 116, afgerond 120), eerlijk als `geschat` en als aanname benoemd. De basis is wel de investering van een ander besluit (verplichte label-D-uitfasering), terwijl deze maatregel alleen de huurverhoging koppelt aan isolatie. Eén post bepaalt hierdoor 106 procent van de netto maatschappelijke kosten van het voorstel (130 mln toegevoegd min 17 mln geschrapt). Voeg een zin toe over de aanname dat alle 220.000 woningen gaan isoleren en geef de kostenbijdrage in de publicatie apart aan.

## Beantwoording van de drie gevraagde controles

**1. Overlap en effecten bij elkaar opgeteld (overbelasting-lage-inkomens naar 100).** Niet realistisch; zie blokkerend punt 2. Er is substantiele overlap tussen maatregelen op hetzelfde mechanisme die niet als `vervangt`, `conflicteertMet` of `zelfdeAlsSchrappen` is vastgelegd: zeven vormen van huurtoeslag (waarvan drie volledige vervangers), vijf huurprijsformules en vier maatregelen op de Wet betaalbare huur en het WWS (punt 1a tot en met d). Bij de huurtoeslagvarianten is de overlap in 9 van 45 paren als factor opgenomen, de rest telt volledig op.

**2. Maatschappelijke kosten en budgettaire effecten.** `kostenPerHuishouden` klopt met de inventaris. Toegevoegd: `m-huursubsidie-t2` 8, `m-verwarmingscomponent-toeslag` 0,4, `m-niet-gebruik-huurtoeslag` 1,6, `m-huurverlaging-slecht-label` 120 mln per jaar, samen 130; geschrapt: `m-iah-verplicht` 5 en `m-vermogenstoets-sociale-huur` 12, samen 17. Netto 113 mln gedeeld door 8.474.674 huishoudens is 13,3 euro. Het model geeft P50 12,5 (P10 8,8, P90 17,1); dat is lager dan 13,3 omdat geschatte kosten in log-ruimte worden getrokken met de mediaan als midden (H11.58). In punten: 12,5 euro is 1,25 punt, `uitsplitsing.kosten` is -1,30. Teken en eenheid kloppen (positief is een kost; mln per jaar gedeeld door aantal huishoudens maal 1e6). Het enige budgettaire eenhedenprobleem is de horizon, zie blokkerend punt 3. De bedragen in `dossier.json` zijn gelijk aan de inventaris voor alle 49 maatregelen (kosten, laag, hoog, `kostenStatus`, budgettair, `onderdeelHuidigBeleid`, `conflicteertMet`, `afbouw`); geen `onbekend` aanwezig.

**3. `vervangt`, `conflicteertMet` en `zelfdeAlsSchrappen` in het dossier en in de kandidaten.** Wat de inventaris bevat komt correct in het dossier: het ene `conflicteertMet` (van `m-huur-max-25-inkomen`) is overgenomen (zeven doelen, allemaal aanwezig) en het model leest het als vast conflict. Het probleem zit vóór de overdracht: de inventaris bevat `vervangt` en `zelfdeAlsSchrappen` niet en `conflicteertMet` alleen voor die ene maatregel, terwijl de maker zelf in de pakkettoelichtingen laat zien dat de maatregelen onder blokkerend punt 1 elkaar uitsluiten. De kandidaten en gevoeligheidsvarianten in `resultaat.json` bevatten daarom elk 8 tot 12 van de paren uit de lijst onder blokkerend punt 1 (de toeslagvervangers onderling, de WBH-paren en de huurprijsformules); het model kan dat niet weten.

## Overige controles

- **Blind scoren (8.3, 8.4).** Geen partijnamen of kabinetsnaam in `scoring-1/2/3/spiegel.json`; het sjabloon is zonder herkomst. Alle runs gebruiken hetzelfde model en dezelfde instructiehash (spiegelrun heeft een lege hash, zoals eerder). Geen herkomstlek gevonden.
- **Eenzijdigheid en schijnprecisie (H11.57).** Verdeling per run en kant (zelf berekend uit het dossier, omdat `scripts/dossier.py` het dossier zou herschrijven). Indicatieve effecten bij alternatieven: 12 tot 30 per run, vooral klein (positief~ en negatief~), een aantal middel, één of twee groot. Bij huidig beleid: 0 tot 2 per run, allemaal negatief~/klein. Afgeleide effecten: 314 van 314 met `aanname: true`; het bewijslabel is daarom zwak (0 procent), wat het model eerlijk toont en niet blokkeert (H11.47). Bij huidig beleid zijn 30 van 44 afgeleide effecten een formule 0 (68 procent) tegen 51 van 191 bij alternatieven (27 procent); de toelichtingen onderbouwen de nullen (minder dan de helft van klein, bijvoorbeeld objectsubsidie op lage inkomens en overdrachtsbelasting op markthuur). Dat is een asymmetrie die de uitslag niet verandert; zie verbeterpunt 1.
- **Kwadranten en stromingen (5.1, 8.2).** Alle kwadranten gedekt (overheid/vernieuwend 13, markt/behoudend 11, markt/vernieuwend 9, overheid/behoudend 7, plus middenvormen), zes stromingen met steelman. In het voorstel zijn alle kwadranten vertegenwoordigd.
- **Harde regels (6.2).** Geen strijdig met hoger recht, geen kwetsbare groep op -2. Netto in het voorstel (mediaan over normale runs, begrensd): eigenaar-bewoner -2 (zes maatregelen met -1, vooral dekking), huur met huurtoeslag +2, huur zonder huurtoeslag +2, particuliere verhuurders +1, institutioneel, dak- en thuisloos, overig particulier 0; inkomenseffect laag +13 (begrensd +2). Eigenaar-bewoner is niet kwetsbaar, dus geen regelovertreding, maar de dekkingslast op 63 procent van de bevolking (negatief 63,2 procent in `breedte`) volgt deels uit de dubbele forfaitdekking (punt 1b) en moet na herstel opnieuw worden bezien. Harde regel 3 (dekking binnen het pakket) wordt in het model niet als bedrag getoetst (alleen via `dekking.vereist` en de checks), zie herstelpunt 1.
- **Herstelpunten uit `inventaris.toets-3.md`.** Steekproef: `m-huurtoeslag-afbouw-30`, `m-woontoeslag-woz` en `m-huur-max-25-inkomen` staan met de aangepaste middens en vindplaatsen in de inventaris; het conflictenveld van `m-huur-max-25-inkomen` is ingevuld (herstelpunt 5 uit toets 3). Het verbeterpunt over `budgettair` zonder bedrag (acht maatregelen) is niet verwerkt: zie herstelpunt 3 hierboven.

## Verbeterpunten (niet blokkerend)

1. Laat bij de volgende scoring een of twee huidige maatregelen met formule 0 (objectsubsidie middenhuur, nieuwbouwopslag) opnieuw blind scoren met de opdracht expliciet het verwachte effect te kiezen, zodat de asymmetrie tussen nullen bij huidig beleid en gekwantificeerde effecten bij alternatieven aantoonbaar niet uit de schaal volgt.
2. Voeg aan de inventaris een korte sectie "Familie van instrumenten" toe (toeslagvormen, huurprijsformules, WBH/WWS) zodat de maker per familie de uitsluitende relaties in een keer vastlegt en de toetser ze kan afvinken.
3. `m-verwarmingscomponent-toeslag`: het midden van 1.380 mln en het effect van -5,1 procentpunt rusten op een Duitse bron en op de aanname van 60 m2; de bandbreedte van 690 tot 2.760 is passend, maar overweeg een Nederlandse oppervlaktebron (WoON).
4. Publiceer het verschil tussen de duiding met en zonder het gedeelte van het voorstel dat boven 100 uitkomt (H11.15), zodat een lezer ziet hoeveel van het getal uit het effect buiten de meetlat komt.

## Welke claims ik heb gecontroleerd en met welk resultaat

Geopend in het CPB-document (Keuzes in Kaart 2027-2030, ruwe tekst):

1. `m-huurtoeslag-onzelfstandig`: D66_263 "intensivering van 1,3 mld euro", bewoners van onzelfstandige woonruimte krijgen recht op huurtoeslag. Draagt de claim. Het bedrag is bruto budget; het aandeel dat bij personen onder 60 procent van de mediaan landt is een aanname van de scorer (benoemd).
2. `m-huursubsidie-t2`: CU_106 "gezamenlijk een intensivering van 0,9 mld euro" voor vervangen, hogere bedragen en vangnet samen. Klopt met de omschrijving van de maatregel (één maatregel, alle drie de onderdelen).
3. `m-huurtoeslag-eigen-bijdrage-omlaag`: CDA, 13 euro per maand, 0,3 mld. Juist.
4. `m-tijdelijk-buiten-wws-heffingskorting`: 1,0 mld lastenverlichting in 2030 plus 0,2 mld intensivering, vanaf 2031 niets. Bron juist; boeking als 1.200 voor de horizon fout (blokkerend punt 3). CPB rekent onder de aanname dat alle nieuwe huurcontracten tijdelijk zijn: eerlijk benoemd bij de maatregel.
5. `m-woz-cap-loslaten`: CDA_296, "beperkte intensivering van de huurtoeslag". Past bij budgettair 0 met band 0 tot 20.
6. `m-huurverhoging-loon-inflatie`: GL-PvdA_117 -0,1 mld voor "matigen huurontwikkeling en reguleren huurmarkt" samen; de inventaris rekent het volledig toe aan de indexatiebeperking en zegt dat. Teken juist (besparing).

Nagerekend uit de citaten en toelichtingen in de inventaris (de IBO-fiches zelf niet geopend; hun citaten staan volgens het bronscript in de bron):

7. `m-verwarmingscomponent-toeslag`: 1,6 miljoen maal 1,20 euro maal 60 m2 maal 12 is 1.382 mln. Juist, aannames benoemd.
8. `m-sociale-huur-min10`: 10 procent van 17,9 mld is 1,79 mld; vpb-derving 1,0 mld; toeslagbesparing 0,40 tot 0,50 mld; netto 0,5 tot 0,6 mld voor het Rijk. Teken en grootte juist.
9. `m-huurbevriezing`: -412 mln uit de tabel van fiche O10, besparing op de huurtoeslag. Teken juist.
10. `m-niet-gebruik-huurtoeslag`: 196.000 maal 77 maal 12 is 181 mln volledig; 38 mln als deel. Juist, aanname benoemd.
11. `m-huurverlaging-slecht-label`: 3.987/20 en 220.000 maal 500 maal 0,757 zijn juist (herstelpunt 5).
12. `m-ovb-investeerders-7`: 302 mln voor 2,4 en 490 mln voor 3,4 procentpunt geven 126 tot 144 per procentpunt; 140 is verdedigbaar.
13. `kostenPerHuishouden` en `uitsplitsing`: zie beantwoording 2.
14. Alle 49 maatregelen: kosten, budgettair, status en conflicten uit de inventaris vergeleken met het dossier: geen afwijking.

Niet gevonden bij de steekproef: een bron die iets anders zegt dan beweerd, een aanname als bronwaarde, of een niet-geopende bron.

---

Oordeel: afgekeurd.

Blokkerende punten: (1) elkaar uitsluitende maatregelen (zeven toeslagvormen, vijf huurprijsformules, WBH afschaffen naast aanpassen en verruimen) zonder `vervangt` en `conflicteertMet` in de inventaris, zodat voorstel, kandidaten en gevoeligheid ze combineren; (2) optelling op overbelasting-lage-inkomens naar het fysieke minimum, overlapcorrectie te beperkt; (3) budgettair bedrag niet omgezet naar de horizon bij `m-tijdelijk-buiten-wws-heffingskorting` (1.200 moet 600) en `m-objectsubsidie-middenhuur` (100 moet 50).

Herstelpunten: budgettair voorstelsaldo niet additief en niet naast de maatschappelijke kosten getoond; `m-passend-toewijzen-grens-verhogen` in sjabloon en dossier; `budgettair` ontbreekt bij `m-huurverlaging-slecht-label` en `m-vermogenstoets-sociale-huur`; methodiekVersie 1.12 naast v1.13-regels; één kostenpost (120 mln) bepaalt de netto kosten.
