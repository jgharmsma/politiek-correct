# Subthema koopmarkt-starters, nieuwe versie, ronde 1

Toetser: pc-toetser (Finn). Datum: 2026-11-02.
Getoetst: `kader-subthema.json`, `kader-subthema.md` en `bronnen-kader.json` in deze map. Vergelijking met het goedgekeurde `onderzoek/wonen/kader.json` (versie 3), het actuele thematoetsrapport en de historische rapporten uit kaderversie 1. De latere thematoetsen van versies 2 en 3 namen koopmarkt-starters niet opnieuw inhoudelijk in behandeling.
Toetskader: `docs/methodiek.md` v1.6, inclusief H11.1-46, `docs/bronarchitectuur.md`, `onderzoek/README.md` en de lessen in `.claude/agents/pc-onderzoeker.md`.
Bronscript aangeleverd: alle verwijzingen ok. Zelf herhaald: **55 verwijzingen, 55 ok, 0 fouten, 0 niet leesbaar**.

## Oordeel: **afgekeurd**

De oude afkeurpunten zijn opgelost. Er tellen twee subdoelen mee, waaronder een verdelingsindicator. De onafhankelijk opgehaalde cijfers, percentielen en trendberekeningen kloppen. Er resteert één feitelijke fout in de doelgroepomschrijving van de startersvrijstelling. Dat is een bronfout volgens H7 stap 5, geen afkeuring wegens onzeker bewijs of een ontbrekende exacte raming.

Alleen de status van dit losse subthemakader is op `afgekeurd` gezet. Het canonieke themakader is niet gewijzigd.

## Blokkerende punten

1. **`kader-subthema.json`, `subdoelen[id=startersvrijstelling].omschrijving`: eerste woning is ten onrechte een voorwaarde.**
   De omschrijving luidt: "Vrijstelling van overdrachtsbelasting voor een eerste eigen woning onder voorwaarden". De aangehaalde bron WON-1124 zegt bij het onderdeel over een eerdere koopwoning juist dat ook iemand die al een koopwoning had in aanmerking kan komen. De voorwaarde is dat de vrijstelling niet eerder is gebruikt, naast leeftijd, zelfbewoning en woningwaarde. Dat is iets anders dan een eerste aankoop. De betreffende doelgroep kan dus ook doorstromers omvatten. De overige voorwaarden staan correct in het JSON, maar herstellen de onjuiste omschrijving niet. Dit kan bij de inventarisatie en groepseffecten ten onrechte begunstigden uitsluiten en verwart de fiscale doelgroep met de afzonderlijke Kadasterdefinitie van koopstarters. Herstel de omschrijving en leg dit onderscheid vast. De maker doet dat; in deze toets is de inhoud niet aangepast. [Belastingdienst, voorwaarden en eerdere koopwoning](https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/woning/overdrachtsbelasting/startersvrijstelling/startersvrijstelling).

## Afkeurpunten uit kaderversie 1

| Herkomst | Afkeurpunt of relevant aandachtspunt | Beoordeling nieuwe versie |
|---|---|---|
| Ronde 1, `e0175ed`, blokkerend punt 3 | Hoger eigenwoningbezit onder 25-34-jarigen kreeg een betwiste richting en een ontbrekende parlementsbron | **Opgelost.** Deze indicator is vervallen. Het transactiesaandeel van koopstarters is context zonder richting. De meetellende jongerenindicator meet financiële overbelasting in alle woonvormen en beloont geen eigendom op zichzelf. |
| Ronde 1, blokkerend punt 5; ronde 3, `fef5ece`, blokkerend punt 2 | Voorlopige definities van toegang en leennormen konden niet worden bevroren | **Opgelost.** Populaties, eenheden en bronnen zijn uitgewerkt. Leennormen vormen een normstelsel met twee doelen, zonder geforceerd enkelvoudig getal. Ontbrekende toegang- en regeldrukmetingen hebben een expliciete lacune en tellen niet mee. |
| Ronde 2, `41c2c20`, en ronde 3 | Geen meetellende verdelingsindicator | **Opgelost.** `overbelasting-jong-laag` telt mee, met leeftijd, inkomensgrens, huidige waarde, EU-schaal en basislijn. De grens van 60% mediaan wordt terecht onderscheiden van het eerste CBS-kwintiel voor de harde regel. |
| Ronde 3, blokkerend punt 2 | Richting hypotheekoverbelasting steunde uitsluitend op algemeen betaalbaarheidsbeleid | **Opgelost.** De onderbouwing gaat nu over de overbelastingsindicator zelf: de scoreboardbijlage, de Eurostat-uitleg en voor de jongerenindicator de brief over financieel draaglijke hypotheeklasten. De richting is als consensus gepresenteerd, zonder beroep op een wet die de 40%-grens niet noemt. De hypotheekindicator blijft context. |
| Ronde 1, verbeterpunten 2 en 3; ronde 3 | Hypotheekindicator bij de EU-vloer, basislijn buiten de schaal, rente na belastingvoordeel zonder aflossing | **Correct verwerkt.** Definitie en belastinggevoeligheid zijn zichtbaar. Midden 1,0 en band 0-1,1 volgen H11.23 en H11.27. H11.15 laat effecten buiten de weergaveschaal meetellen wanneer een indicator scorebaar is. De contextkeuze berust op overlap, niet op een ongewenste Nederlandse positie. |

De overige historische blokkades betroffen andere subthema's. Zij zijn geen openstaande afkeurpunten voor dit losse kader. Het actuele rapport `onderzoek/wonen/kader.toets.md` keurde huur en woningbouw goed en liet koopmarkt-starters buiten de toets.

## Kern van het koopdebat en evenwicht

De meetellende set meet twee verschillende uitkomsten: financiële overbelasting van jongeren met een laag inkomen en de ontwikkeling van koopprijzen tegenover inkomen. Daarmee is verdeling onderdeel van de score. Prijs tegenover inkomen is rechtstreeks relevant voor het koopdebat. De jongerenrate betreft ook huurders en thuiswonenden en is geen meting van de woonlasten van uitsluitend kopers of van alle starters. Het kader noemt die afbakening expliciet.

De woonlasten van eigenaren met hypotheek staan afzonderlijk cijfermatig in context. Die contextkeuze voorkomt een mogelijke dubbele weging van hetzelfde lastenkenmerk bij overlappende populaties. De overlap is onbekend, niet aangetoond groter dan 50%. H11.33 bevat geen afzonderlijk verbod op onbekende overlap; de keuze om voorzichtig één lastenindicator te laten meetellen is hier verdedigbaar. Het is geen verplichting die aan andere kaders moet worden toegevoegd.

Leencapaciteit komt aan bod via de leennormen en de regionale financierbaarheid bij een gegeven inkomen. Een verruiming heeft geen onbetwist gunstige richting: de brief verbindt toegankelijkheid aan bescherming tegen onhoudbare lasten. Het startersaandeel is vermeld met de juiste periode en definitie, maar heeft evenmin automatisch een gunstige richting. Een hoger aandeel binnen transacties zegt niets beslissends over de kansen van alle zoekers. Het alleen daarom laten meetellen zou de oude eigendomsbias terugbrengen. [Leennormenbrief, maximale leenruimte](https://zoek.officielebekendmakingen.nl/kst-32847-1387.html), [Kadaster, samenvatting en afbakening](https://www.kadaster.nl/documents/d/kadaster.nl/starters-op-de-koopwoningmarkt-2020-2025).

Toegang telt niet als subdoel mee. Het kader geeft de regionale momentopnamen, benoemt het ontbrekende landelijke totaal en de te korte reeks, en registreert KL-WON-1101. Dat voldoet aan de toegestane kennislacune van H11.21-22. De twee meetellende subdoelen dragen uitsluitend D1, zodat toegang via D4 beschikbaar blijft. Dit is een beperking van wat de score kan vertellen, geen verzwegen weglating. Een eis dat alle vier genoemde debatcijfers een score moeten krijgen, zou botsen met de regels over richting, middelen en ontbrekende schalen.

Eenzijdigheid is ook gecontroleerd aan de hand van twee tegengestelde instrumenten: hypotheekrenteaftrek en strengere leennormen. De rente na belastingvoordeel wordt voor beide kanten volgens dezelfde Eurostatdefinitie gemeten. Het kader benoemt dat afbouw van de aftrek de gemeten last kan verhogen, terwijl een aflossingseis niet op dezelfde manier zichtbaar wordt. Vermogens-, toegangs- en vrijheidseffecten die niet al zijn gemeten moeten bij scoring apart worden opgenomen, zonder dubbeltelling. Er zijn in deze kaderfase nog geen maatregelramingen of spiegelresultaten te vergelijken.

## Aansluiting op het goedgekeurde themakader

- H4.1 en H11.14, 21-22, 38-39: twee meetellende subdoelen, verdeling, maatschappelijke kosten en een regeldrukitem met kennislacune. De bovenkant is besproken in KL-WON-1110. Het ontbreken van een regeldrukmeting is geen ontbrekende vrijheidscheck bij latere scoring.
- H4.2 en H11.11-12, 16, 22-28, 35-36: de jongerenrate gebruikt 27 EU-landen in 2025. De prijs-inkomensindex gebruikt 14 vergelijkbare Nederlandse metingen, voldoende voor H11.22. De tekst noemt de werkelijke periode. De historische inkomensreeksen vóór 2011 zijn volgens CBS niet geheel vergelijkbaar. Beide actieve basislijnen volgen de standaardtrend en de voorgeschreven begrenzing en band. Er is in het kader geen bruikbare officiële prognose van precies deze indicatoren aangewezen.
- H11.6, 19-20, 24-25, 30 en 33: labels sluiten geen volledig uitkomstdoel uit; alleen reeds gemeten effecten mogen niet nogmaals als neveneffect meetellen. De prijsindex is geen tweede overbelastingspercentage van dezelfde groep. Regulering en fiscale tarieven blijven middelen in context.
- H11.13, 18, 29, 32 en 34: de bestaande hoofdgroepen, inkomensgroepen en extra indeling blijven van toepassing. De hoofdgroepen tellen rekenkundig op tot 17.942.942, geen groep omvat meer dan 80%, en onbekende armoede leidt tot voorzorg. De bestaande onzekerheid over de restgroep blijft KL-WON-014. Starters kunnen van woongroep wisselen; een nieuwe overlappende hoofdgroep toevoegen is geen oplossing. Hun belangen moeten bij scoring wel herkenbaar worden toegelicht, ook als hun huidige huishouden eigenaar-bewoner is.
- H11.1, 19, 37 en 39: omschrijving en indicator van het kostensubdoel zijn identiek aan die in de goedgekeurde subthema's. De noemer is dezelfde 8.474.674 huishoudens. Belastingen en vrijstellingen zijn overdrachten. Budgettaire bedragen, dekking en private nalevingskosten moeten in de inventaris volgen; hun ontbreken als maatregelraming is geen kaderfout.
- H11.17 en 31: eigen subthemastatus, gefilterde cijferbronnen, volledige verwijzingen en kennislacunes aanwezig. Alle 55 bronverwijzingen zijn oplosbaar. De bronregisters hebben geen nieuwe inhoudelijke status nodig voor deze toets.
- H11.2-5, 7-10, 40-46 en de controles op kandidaten, steelmans, kosten per maatregel, blind scoren en publiekstekst: vervolgfases. Geen beleidsscores of pakketten berekend.

## Verbeterpunten, niet blokkerend

1. Onderbouw de keuze voor de specifieke Nederlandse prijs-inkomensindex uitgebreider tegenover internationale alternatieven. Eurostat `tipsho60` en de OESO hebben wel prijs-inkomensindicatoren, maar gebruiken andere inkomensbegrippen en normalisaties. Die leveren dus niet direct de schaal van deze CBS-index. KL-WON-1103 is geen bewijs dat internationale prijs-inkomensdata in het algemeen ontbreken. Beschrijf bij een volgende versie de definitieverschillen en toon bij publicatie altijd "Nederlandse vergelijking, 2011-2024, 14 jaar". De vaste formaatwaarde `nl-25jaar` mag geen letterlijk schermlabel van 25 gemeten jaren worden. [Eurostat, definitie tipsho60](https://ec.europa.eu/eurostat/databrowser/view/tipsho60__custom_19917831/default/table), [OESO, definitie prijs-inkomensratio](https://www.oecd.org/en/data/indicators/housing-prices.html).
2. De financierbaarheid in `toegang-koopstarter` meet meer dan de prijs-inkomensindex: ook rente en leennormen bepalen wat met een hypotheek kan worden gekocht. De stelling dat dit volgens H11.30 hetzelfde feit is, is te stellig. De huidige contextkeuze blijft overeind door de afzonderlijk onderbouwde ontbrekende schaal; bij een toekomstige bruikbare reeks moet overlap opnieuw inhoudelijk worden getoetst.
3. Noem bij publicatie even zichtbaar wat niet in de score zit: daadwerkelijke toegang, de woonlasten van de volledige koperspopulatie en aflossing. Benoem dat 20-29 jaar geen definitie van koopstarter is. De afwezigheid van een afzonderlijke startergroep in de goedgekeurde hoofdindeling blijft een beperking, geen bewijs dat startersbelangen vanzelf zichtbaar zijn.
4. De richtingvoetnoot in WON-1107 is voorwaardelijk en gebruikt werkloosheid als voorbeeld. De combinatie met de betreffende scoreboardrij, Eurostats betaalbaarheidsuitleg en de brief over draaglijke lasten is voldoende voor consensus. Een rechtstreekse passage over het terugdringen van deze overbelasting zou de onderbouwing helderder maken. De bron is via een rechtstreekse download gelezen nadat de webtool HTTP 429 gaf.
5. De voorlopige inkomenswaarde van 2024 en beperkingen van de standaardtrend zijn eerlijk genoemd. De banden zijn methodiekbanden, geen door CBS geschatte voorspellingsintervallen. Het label laag/hoog mag bij publicatie geen statistische zekerheid suggereren die de bron niet geeft.
6. Bronmetadata: WON-1123 en WON-1124 zijn uitlegpagina's van de Belastingdienst, geen wetteksten. De geregistreerde datum is hier een raadpleegdatum. De inhoud en geldigheidsperiode zijn controleerbaar; nauwkeuriger bronmetadata helpt bij vervolggebruik. De markdownkop en openingsalinea blijven concepttekst omdat de toetser alleen het statusveld mag wijzigen.

## Onafhankelijke cijfer- en claimcontrole

Op 2026-11-02 zijn 17 gefilterde API-responsen, vier responsen met volledige reeksen en zes documenten of metadataresponsen rechtstreeks opnieuw opgehaald. Daarnaast zijn de Kadasterpublicatie, de leennormenbrief, beide belastingpagina's en Eurostats definitiepagina's geopend. Percentielen en basislijnen zijn met Python nagerekend, zonder beleidsscores te berekenen. WON-ID's verwijzen naar de exacte selecties in `bronnen-kader.json`.

| Claim | Resultaat |
|---|---|
| Jongeren 20-29, onder 60% mediaan: 61,0% in 2025 | Bevestigd, WON-1101, `ilc_lvho07a`, exact de opgegeven leeftijd, inkomensgrens en eenheid. |
| Jongerenreeks 2016-2025, inclusief 71,7 in 2016 en 73,9 in 2022 | Volledige reeks bevestigd. Alleen 2016 heeft breukvlag b; die markeert het begin van het gebruikte venster. WON-1102/1103 en heropgehaalde reeks. |
| EU-jongerenschaal P10/P25/P75/P90 | Alle 27 landwaarden bevestigd: 16,30 / 26,85 / 45,85 / 59,68. Vlaggen b voor DK/LU/SK en p voor LT correct vermeld, WON-1104. |
| Jongerentrend en basislijn | Helling -0,861212 procentpunt per jaar; midden 61,0 in beide horizonjaren; banden 54,5-61,0 en 48,1-61,0 correct. |
| Hypotheekoverbelasting 1,1% in 2025, 3,1% in 2016, 1,0% in 2024 | Bevestigd, WON-1108/1109/1110. Een waarde 1,0 als contextcitaat is correct eenduidig verpakt. |
| EU-hypotheekschaal | Alle 27 landwaarden bevestigd: 1,02 / 1,75 / 5,25 / 10,84. WON-1111. |
| Hypotheektrend en basislijn | Helling -0,175152 procentpunt per jaar; midden 1,0 en band 0-1,1 in beide horizonjaren correct. |
| CBS-prijsindex 2015/2022/2024 | 69,5 / 130,4 / 137,7 bevestigd, WON-1113/1114/1112, 2020=100. |
| Mediaan besteedbaar inkomen dezelfde jaren | 32,5 / 41,7 / 47,6 duizend euro bevestigd, WON-1116/1117/1115. Eenheid en voorlopige status 2024 bevestigd, WON-1120/1119. |
| Afgeleide prijs-inkomensindex 2024 | Formule geeft 135,277492, correct afgerond tot 135,28. Het is een afleiding uit twee reeksen, geen rechtstreeks gepubliceerde cel. |
| Nederlandse schaal 2011-2024 | Alle 14 afgeleide jaarwaarden en percentielen bevestigd: 99,32 / 103,40 / 130,02 / 135,49. CBS waarschuwt dat oudere inkomensreeksen niet geheel vergelijkbaar zijn. |
| Prijs-inkomenstrend 2015-2024 | Helling 4,714342 indexpunten per jaar. Maximum 146,231216 in 2022; midden 146,23; banden 135,28-177,71 en 135,28-213,06 correct. |
| Definitie overbelasting en richting | Woonlasten boven 40% van besteedbaar inkomen, na woontoeslag; hypotheekrente na belastingvoordeel. Definitie, scoreboardrij en richtingvoetnoot gelezen, WON-1105/1106/1107. Aflossing is niet inbegrepen in de genoemde lastencomponenten. |
| Kadaster: inkomen tegenover woningprijs, financierbaarheid en startersaandeel | Samenvatting en afbakening dragen de claims. Financierbaarheid G4 38 naar 10%, G40 56 naar 13%, elders 51 naar 9%; starters 27 naar bijna 42%. 2025 is het eerste halfjaar, combi-starters uitgesloten. WON-1121. |
| Leennormenbrief: meer leenruimte én bescherming | De brief draagt beide doelen en noemt de invloed van inkomen en rente. Geen universeel maximumbedrag; de contextkeuze is terecht. WON-1122. |
| Hypotheekrenteaftrek 2026 | 37,56%, tariefsaanpassing 11,94% en drempel 78.426 euro bevestigd. WON-1123. |
| Startersvrijstelling 2026 | Grens 555.000 euro, leeftijd, zelfbewoning en niet eerder gebruiken bevestigd; de beperking tot een eerste eigen woning is onjuist. WON-1124, blokkerend punt 1. |
| Noemer maatschappelijke kosten | 8.474.674 particuliere huishoudens op 1 januari 2026 bevestigd, WON-1125; gelijk aan het goedgekeurde kader. |
| Mediaan vermogen jong/oud | 13,9 en 265,8 duizend euro op 1 januari 2024 bevestigd, verhouding 0,052295, correct afgerond tot 0,052. Eenheid, definitieve status 2024 en gewijzigde samenstelling vanaf 2011 bevestigd, WON-1126/1127/1128/1129. De historische vermogensreeks is niet integraal herberekend. |

## Technische controle

`env TSX_DISABLE_CACHE=1 TMPDIR=/data/jgharmsma/specialist-runner/worktrees/task_18d3b15fb0/dev/onderzoek/wonen/koopmarkt-starters node --import tsx scripts/bronnencheck.ts wonen onderzoek/wonen/koopmarkt-starters/kader-subthema.json`: **55 verwijzingen, 55 ok, alle foutcategorieën 0**, exit 0. Tijdelijke PDF-bestanden zijn door het bestaande script opgeruimd.

Een gerichte Python-controle bevestigt geldige JSON, 55 volledige bestaande bronverwijzingen, twee meetellende subdoelen inclusief verdeling, geordende schalen en basislijnbanden, identieke maatschappelijke kostentekst en de rekenkundige aansluiting op de hoofdgroepen. De onafhankelijke API-ophaal en trendberekening staan hierboven. Een applicatiebuild is niet relevant: er is geen applicatiecode gewijzigd.

De eindcontrole vergelijkt het JSON met `HEAD`: uitsluitend het top-level statusveld wijzigt. Het themakader en bronregister zijn ongewijzigd. Volgens de meegegeven sandboxinstructie zijn geen git-schrijfacties uitgevoerd; vastlegging gebeurt door de runner.

## Verslag aan de hoofdagent

Oordeel: afgekeurd, subthema koopmarkt-starters, nieuwe versie, ronde 1; de oude blokkades zijn opgelost en de gecontroleerde cijfers en berekeningen kloppen.
Blokkerende punten: 1, de omschrijving van de startersvrijstelling beperkt de doelgroep ten onrechte tot een eerste eigen woning; ook eerdere woningeigenaren kunnen voldoen.
