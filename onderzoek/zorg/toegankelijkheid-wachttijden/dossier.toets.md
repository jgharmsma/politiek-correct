# Dossiertoets toegankelijkheid en wachttijden

Datum: 2026-11-27  
Getoetst: dossier versie 2, resultaat concept, gedeelde doelgroepoverlap en de vier scoringsbestanden.

## Oordeel

**Afgekeurd.** De mechanische voorcheck meldt 0 fouten. Het dossier is transparant over onzekerheid en de rekenuitkomst, maar de indicator dekt een belangrijk deel van het beleidsterrein niet. Daardoor kan het huidige resultaat niet vaststellen of de geschrapte wachtmaatregelen weinig opleveren.

## Blokkerende punten

1. **`onderzoek/zorg/kader.json`, subdoelen `onvervuld-wachttijd` en `onvervuld-laag-inkomen`: onvolledige meetlat voor wachttijden. Route: onderzoeker (kader).** De EU-SILC-indicator vraagt of iemand in de afgelopen 12 maanden een nodig medisch onderzoek of behandeling niet kreeg en als hoofdreden een wachtlijst noemt; hij meet niet de wachttijd in weken, de omvang van de wachtende groep of langdurig wachten waarna zorg uiteindelijk wel volgt. Eurostat beschrijft deze indicator als zelfgerapporteerde onvervulde behoefte en één hoofdreden ([methodologie EU-SILC](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Health_variables_in_SILC_-_methodology)). De Nederlandse wachtlijstreden is 0,2%, onder de EU-P10 van 0,72%; de laag-inkomensindicator van 1,3% is gelijk aan P25. In `resultaat.json` is de bijdrage van meetcijfers 0 en komt de totale voorzichtige ruimte van 7,69 punten uit kosten (5,91) en bijeffecten (1,78). Vier huidige maatregelen worden geschrapt, waaronder proactieve wachtlijstbemiddeling (`m-azwa-c3`) en wachtnormen (`m-azwa-c4`, `m-treeknormen`). De officiële telling noemt 108.878 ggz-wachtplekken, waarvan 62.598 buiten de Treeknorm, met expliciete waarschuwing dat wachtplekken geen unieke wachtenden zijn ([Tweede Kamer, kst-36800-XVI-16, antwoord 108](https://zoek.officielebekendmakingen.nl/kst-36800-XVI-16.html)). Dit verschil in meeteenheid maakt de nulbijdrage geen bewijs dat deze maatregelen weinig effect hebben; de gemiste wachttijd- en wachtendenuitkomst kan de effecten en pakketkeuze zichtbaar veranderen (H11.20, H11.24, H11.47). Herstel via de onderzoeker: voeg een passende, onderbouwde uitkomstmaat voor duur of omvang van wachttijden toe of motiveer waarom die buiten het kader valt; daarna neutraliseren, opnieuw blind scoren en herberekenen. Alleen de bestaande EU-SILC-uitkomst herbeoordelen of code aanpassen lost de ontbrekende meetlat niet op.

## Controle van gevraagde punten

- **`doelBuitenSubthema` (H11.54):** de 17 markeringen zijn inhoudelijk verdedigbaar waar het om GGZ-wachttijden, acute GGZ, preventie/sociale basis en jeugdzorg gaat; die horen bij de genoemde aangrenzende subthema's. De acht gemarkeerde huidige posten blijven in de huidige stand en worden niet geschrapt. De vier geschrapte huidige wachtmaatregelen zijn terecht niet gemarkeerd als buiten het subthema. Herstelpunt: `m-iza-transformatiemiddelen` is ongemarkeerd terwijl de inventaris het omschrijft als brede zorgtransformatie, niet alleen wachttijden. Beoordeel bij de herstelronde of de beschreven werking dit kader primair dient; de horizonkas is 0 en er is nu geen afzonderlijk pakketverschil aan deze markering toegeschreven.
- **Kosten en budget:** volledig gericht bekeken voor de vier geschrapte, twee toegevoegde en de overige beslissende posten in het voorstel. De grote posten (`m-azwa-c3`, €250 mln maatschappelijke kosten en €200 mln budgettair; beide geschat met ruime band) en de overige horizonbedragen zijn als bron of schatting herkenbaar geboekt. Ik vond geen onderbouwde afwijking die de drempel van H11.47 haalt. De kosten zijn wel de dragende positieve bijdrage in deze uitkomst, dus het indicatorprobleem hierboven is bepalend.
- **Samenloop en dubbeltelling:** de runs verwijzen naar dezelfde `doelgroepoverlap.json`. De tabel maakt onder meer expliciet dat de overlap tussen de landelijke wachtlijstreden en de wachtlijstreden in het eerste inkomenskwintiel een aanname is met richtfactor 0,60. De dossierafbakening benoemt de overlap tussen de twee meetellende subdoelen; gezondheidseffecten staan apart als D2-bijeffecten. Ik vond in de beslissende posten geen aanwijzing dat dezelfde D4-toegangswinst ook als D2-gezondheidswinst is geboekt zonder afzonderlijke onderbouwing.
- **Runs en spiegel:** alle vier runs zijn van dezelfde modelfamilie. De spiegel en normale runs lopen uiteen over klasse/richting bij meerdere beslissende effecten; dat is onzekerheid, geen zelfstandige blokkade. Het bewijslabel is zwak en aandeel gekwantificeerd 0%, in lijn met die terughoudendheid.
- **Steekproef niet-gevonden citaat:** de veelvoorkomende citaatvermelding over 108.878 ggz-wachtplekken is letterlijk terug te vinden in de officiële Tweede Kamerbron hierboven. Deze steekproef bevestigt een opmaak-gerelateerde misser van de automatische citaatcontrole, geen fout citaat. 403- en 500-antwoorden zijn op zichzelf geen inhoudelijk tegenbewijs.
- **Mechanisch:** `python3 scripts/voorcheck.py onderzoek/zorg/toegankelijkheid-wachttijden` gaf 0 fouten en 391 signalen. De signalen betreffen onder meer overlapgrenzen en incompleet gespecificeerde indicatieve klassen; de laatstgenoemde verschillen tussen runs zijn zichtbaar in de onzekerheid. Geen daarvan is hier als extra blokkerend punt aangemerkt.

## Herstelpunten en verbeterpunten

1. Herbeoordeel de markering van `m-iza-transformatiemiddelen` bij herstel van het kader en motiveer hoe de verlopen middelen nog effect hebben op 2030/2035.
2. Behoud in een volgende versie de expliciete waarschuwing dat Eurostat-wachtreden, NZa-wachtplekken en unieke personen verschillende grootheden zijn.

## Niet gecontroleerd

Geen nieuwe bronnenrun over alle 3.377 verwijzingen; de aangeleverde uitvoer en de gerichte bronsteekproef zijn gebruikt. Geen varianten nagerekend; de al berekende varianten, marges en uitsplitsing uit `resultaat.json` zijn gevolgd.
