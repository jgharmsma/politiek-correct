# Subthema verduurzaming-woningvoorraad, nieuwe versie, ronde 2

Toetser: pc-toetser (Finn). Datum: 2026-11-02.
Getoetst: `kader-subthema.json`, `kader-subthema.md` en `bronnen-kader.json` in deze map, ronde 1 in `kader.toets.md` en de volledige herstelwijziging `ff40425481cbea1e225a36505a4a2871fc16c769` ten opzichte van zijn oudercommit.
Toetskader: `.claude/agents/pc-toetser.md`, `docs/methodiek.md` v1.6, inclusief H11.1-46, `docs/bronarchitectuur.md` en `onderzoek/README.md`. Voor de boekingsplaatsen zijn ook `onderzoek/klimaat-energie/kader.json` en het bestaande rekenmodel gelezen.

## Oordeel: **afgekeurd**

Het eerste blokkerende punt uit ronde 1 is opgelost. De eigen verlengingen naar 2035 zijn begrensd, de onbegrensde uitkomsten blijven in de band en de prognoseankers van 2030 blijven herkenbaar. De nieuwe eenheidsbron en de toelichtingen op warmte, weer en 2040 zijn inhoudelijk juist. Het tweede blokkerende punt is gedeeltelijk opgelost: directe tonnen krijgen een exclusieve boekingsplaats, maar het productiedeel wordt verwezen naar een ontbrekende indicator en uit de afweging in Wonen gesloten. Daardoor is de toerekening nog niet sluitend.

## Blokkerende punten

1. **Ontbrekende verwerking van verschoven uitstoot.** Bestand `kader-subthema.json`, velden `toerekenregel.bindend[2]`, `toerekenregel.bindend[4]`, `toerekenregel.dossiers.klimaatEnEnergie`, `toerekenregel.nietIngevuld` en `KL-WON-1213`; dezelfde regel staat in §1 van `kader-subthema.md`.

   De nieuwe regel boekt extra uitstoot door elektriciteits- of warmteproductie uitsluitend in Klimaat en energie, op de indicator van de productiesector. Dat kader heeft geen uitstootindicator voor elektriciteits- of warmteproductie. De genoemde bestemming `co2-reductie.broeikasgas-index` meet het nationale totaal. Voor die index sluit de regel het directe deel en het gecombineerde netto-effect uit, maar hij benoemt geen uitvoerbare verwerking van uitsluitend het productiedeel op deze bestaande indicator. Tegelijk verbiedt `bindend[4]` om het productiedeel als neveneffect in Wonen mee te nemen. De toezegging dat de hoofdagent de tekst overneemt, maakt de ontbrekende bestemming niet beschikbaar.

   Ook een boeking in een afzonderlijk dossier zou op zichzelf niet aantonen dat de productielast de keuze van de woningmaatregel beïnvloedt. Het rekenmodel kiest per subthema (`berekenSubthema` in `lib/rekenmodel/subthema.ts`), op basis van de effecten en neveneffecten uit dat dossier. Het leest geen productiesectorresultaat uit een ander dossier. De nieuwe uitsluiting laat de directe daling dus wel meewegen bij de woningkeuze, terwijl de daardoor veroorzaakte productie-uitstoot daar wegvalt. H5.3, H5.5 en H11.6 vragen dat ook het nog niet door een subdoel gemeten klimaateffect wordt beoordeeld. De KEV-sectorindeling beschrijft waar emissies worden geregistreerd; zij rechtvaardigt het weglaten uit de afweging van de veroorzakende maatregel niet.

   Leg een bestaande boekingsplaats en een sluitende verwerking in de pakketafweging vast. Een kleine herstelroute is het resterende productiedeel bij de woningmaatregel via de klimaatcheck/neveneffect D7 te laten meetellen en dezelfde veroorzaakte effecten elders expliciet van een tweede beoordeling uit te sluiten. De omvang mag volgens H5.3/H11.41 onderbouwd indicatief worden gescoord als een kwantitatieve bron ontbreekt. Er is geen nieuw exact emissiegetal of wijziging van het klimaatbestand door de toetser nodig. De fout is de ontbrekende verwerking van een effect. Het klimaatkader is nog afgekeurd en zijn subthema's zijn niet gepubliceerd; er is geen actuele dubbele publicatie aangetoond.

## Hercontrole per blokkerend punt uit ronde 1

| Punt ronde 1 | Herstel en controle | Resultaat |
|---|---|---|
| 1. Eigen 2035-trend ten onrechte vrijgesteld van begrenzing | Huishoudens: midden 11,8, band 5,5-11,8. Sectorcontext: midden 16,3, band 5,9-16,3. Beide middens zijn het gemeten minimum. De onbegrensde punten 7,3 en 8,7 blijven in de band. De banden bevatten het midden en zijn breder dan de prognosebanden van 2030 | Opgelost volgens H11.23/27/28/35. Geen nieuwe cijferfout gevonden |
| 2. Directe en indirecte uitstoot zonder sluitende toerekening | Directe huishoudtonnen uitsluitend in Wonen; sectorcontext en nationale index krijgen die tonnen niet opnieuw. Overname in het klimaatsjabloon is opgedragen. Het productiedeel gaat echter naar een ontbrekende sectorindicator en is als neveneffect in Wonen verboden | Gedeeltelijk opgelost. De resterende fout staat bij blokkerend punt 1 van deze ronde |

De verhoogde bovengrenzen van de 2035-banden houden het begrensde midden binnen de band. Het ongewijzigde 2030-anker ligt daar ook binnen. De schijnbare stijging van midden 2030 naar midden 2035 is expliciet verklaard als gevolg van de voorgeschreven trendbegrenzing. Zij wordt niet als PBL-verwachting gepresenteerd.

De directe exclusieve boeking is een bruikbare verbetering. De aanvullende verwijzing naar overlapfactor 1 werkt echter alleen volgens H11.5/45 tussen maatregelen op gedeelde effecten. `overlapMet` in het huidige model corrigeert twee maatregelen binnen hetzelfde dossier en op hetzelfde subdoel. Het is geen automatische correctie tussen de huishoudindicator in megaton en de nationale index in een ander dossier. Houd daarom de expliciete uitsluiting van een tweede direct effect leidend; de factor alleen lost de thematoerekening niet op.

## Onafhankelijke bron- en cijfersteekproef

Op 2026-11-02 rechtstreeks opnieuw opgehaald: WON-1201/1202/1205/1207/1210/1211/1212/1215/1251. Daarnaast is de sectorreeks van CBS 85669NED opgehaald met dezelfde filters als WON-1210, met alleen sectorcode `A050127` in plaats van `1050010`. De webtool kon enkele URL's niet openen; rechtstreekse HTTP-ophaal slaagde. De twee pdf's zijn met `pdftotext -layout` uit geheugen gelezen. Percentielen en hellingen zijn onafhankelijk in Python herberekend, zonder beleidsscores te berekenen.

| Gecontroleerde claim | Bron en resultaat |
|---|---|
| NL warm wonen 2025: 21,3% onder 60% mediaan | [Eurostat WON-1201](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_mdes01?format=JSON&lang=EN&hhcomp=TOTAL&rskpovth=B_60&geo=NL&time=2025&unit=PC): waarde, inkomensfilter, jaar en eenheid bevestigd |
| EU-meetlat met 27 lidstaten en alternatieve schaal | [Eurostat WON-1202](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_mdes01?format=JSON&lang=EN&hhcomp=TOTAL&rskpovth=B_60&time=2025&unit=PC): P10/P25/P75/P90 opnieuw 8,14 / 10,40 / 25,25 / 32,20. Luxemburg b en Litouwen p bevestigd |
| Warmtereeks en basislijnen | [Eurostat WON-1205](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_mdes01?format=JSON&lang=EN&hhcomp=TOTAL&rskpovth=B_60&geo=NL&unit=PC): tien waarden 2016-2025 bevestigd, helling +1,7490909; midden 21,6 en bovengrenzen 34,4/47,5 kloppen |
| Nieuwe beperkingen van de warmte-indicator | [EPAH WON-1207](https://energy-poverty.ec.europa.eu/sites/default/files/indicator-leaflets/Inability_to_keep_home_adequately_warm_EPAH_indicators_June24.pdf): subjectieve warmtebehoefte, ontbreken van oorzaken, intensiteit en frequentie bevestigd. 21,3% wordt terecht niet als alle energiearmoede gepresenteerd |
| Huishoudens: huidige uitstoot en historische schaal | [CBS 85669NED](https://opendata.cbs.nl/statline/#/CBS/nl/dataset/85669NED), sector 1050010, totaal broeikasgassen: 2025 = 11,8 en alle 25 waarden 2001-2025 bevestigd. P10/P25/P75/P90 opnieuw 12,56 / 16,5 / 20,9 / 22,1 |
| Huishoudens: helling en begrenzing 2035 | Zelfde CBS-reeks, 2016-2025: helling -0,7484848. Anker 11,077551 plus vijf jaar trend = 7,335127; met hellingfactor 1,5 = 5,463915. Afgerond 7,3 en 5,5. Begrensd midden 11,8 klopt |
| Gebouwde omgeving: helling en begrenzing 2035 | Zelfde CBS-tabel, sector A050127, 2016-2025: helling -1,1157576. 14,3 plus vijf jaar trend = 8,721212; met hellingfactor 1,5 = 5,931818. Afgerond 8,7 en 5,9. Begrensd midden 16,3 klopt |
| Nieuwe expliciete eenheidsbron | [CBS DataProperties WON-1251](https://opendata.cbs.nl/ODataApi/odata/85669NED/DataProperties?$format=json): `EmissieBroeikasgassen_1.Unit` is miljard kg CO2-equivalent, dus megaton. Het voorbehoud over de andere tekst in TableInfos blijft herkenbaar |
| Voorlopig jaar en herberekende reeks | [CBS TableInfos WON-1211](https://opendata.cbs.nl/ODataApi/odata/85669NED/TableInfos?$format=json): 2025 voorlopig, t/m 2024 definitief en hele reeks jaarlijks herberekend, bevestigd |
| Sector bevat huishoudens plus diensten, zonder vervoer | [CBS Klimaatsectoren WON-1212](https://opendata.cbs.nl/ODataApi/odata/85669NED/Klimaatsectoren?$format=json): definities A050127 en 1050010 bevestigd. Sectorcontext voorkomt interne dubbeltelling |
| Gasafleiding voor huishoudens 2030 | [KEV 2026 WON-1215, §4.3](https://www.pbl.nl/system/files/document/2026-09/pbl-2026-klimaat-en-energieverkenning-2026-6050.pdf): 196 PJ feitelijk, 217 na weercorrectie, 184 met band 152-218 in 2030 bevestigd. Evenredige toepassing op 11,8 geeft 11,077551 met band 9,151020-13,124490; JSON 11,1 en 9,2-13,1 klopt. Evenredigheid blijft benoemde aanname |
| Nieuwe uitleg over weer | Zelfde KEV, §4.3: feitelijke emissies zonder weercorrectie en weersafhankelijk gasverbruik bevestigd. Gebruik van de feitelijke noemer 196 is toegelicht |
| Prognose-informatie na 2030 | Zelfde KEV, §4.3: huishoudelijk gas 104-181 PJ en sectoruitstoot 8-13 megaton in 2040 bevestigd. §1.4 geeft alleen een band voor 2040 vanwege onzekerheid; geen officiële 2035-puntwaarde gebruikt |
| Sectorprognose 2030 | Zelfde KEV, §4.3, tabel 4.5: 14,3 met band 11,7-16,6, doel 13,2 en kans circa 25% bevestigd. Populatie blijft de hele sector |
| Boekhouding van stroom en stadswarmte | Zelfde KEV, §4.3: emissies worden toegerekend aan de productiesector. Dat ondersteunt de afbakening van de CBS-indicator. De keuze waar een beleidseffect meetelt moet daarnaast voldoen aan H5.3/H11.6; daar blijft het blokkerende punt |

## Overige kadercontroles

De scorebare kern blijft twee uitkomsten: warm wonen voor de genoemde inkomenspopulatie en directe huishouduitstoot. Kosten en context tellen volgens H11.38 niet mee voor dat aantal. De vrijheid-indicator heeft een definitie en eenheid, met ontbrekende schaal en expliciete lacune. Toegang en bovenkant blijven eveneens zichtbaar als lacunes. De labels blijven een middel; huurminimum en corporatieafspraak zijn onderscheiden. Uitkomstlabels D1 en D7 meten de beschreven uitkomsten. De maatschappelijke kostendefinitie is ongewijzigd en volgt 4.4, met overdrachten uitgesloten.

De themahoofdgroepen en hun kwetsbaarheidsregels zijn door dit herstel niet gewijzigd. De eerdere controle daarop blijft staan. De onderscheidingen tussen personen onder 60% mediaan, het eerste inkomenskwintiel en bewoners van slechte labels worden niet opgeheven. Er is geen nieuwe overlappende hoofdgroep toegevoegd.

Subsidie en verplichte labelverbetering blijven langs dezelfde uitkomsten en maatschappelijke kosten te beoordelen. De resterende fout bij verschoven uitstoot kan de vergelijking tussen isoleren en elektrificeren vertekenen. Concrete kwadranten, steelmans, incidentie, dekking, blinde runs en spiegelrun horen bij de latere inventaris/scoring en zijn hier niet als ontbrekende kaderinhoud aangemerkt.

H11.1-46 is op toepasselijkheid gecontroleerd: schaal, trend, bronfilters, symmetrie, doelbereik, kosten en groepen blijven inhoudelijk intact; de toerekening raakt H11.6/45. De regels voor pakketkeuze, bewijslabel, spiegelrun en robuustheid hebben in deze kaderfase nog geen aangeboden berekeningsresultaten. Eerlijk benoemde onzekerheid in de gasafleiding en ontbrekende metingen zijn niet als afkeurgrond gebruikt.

## Verbeterpunten, niet blokkerend

1. Schrijf de ondergrensformule expliciet als `anker2030 + 5 * 1,5 * helling`. De formulering over de onbegrensde verlenging maal 1,5 kan worden gelezen als vermenigvuldiging van de hele eindwaarde. De opgeslagen ondergrenzen 5,5 en 5,9 zijn wel correct.
2. Houd bij publicatie de beperkingen van warmte, de Nederlandse historische meetlat, het ontbreken van een afzonderlijke band voor de evenredigheidsaanname, en de lacunes voor vrijheid, toegang en bovenkant zichtbaar. De verbeteringen uit ronde 1 zijn verwerkt.

## Technische controle en afbakening

- Bronscript opnieuw uitgevoerd: `env TMPDIR="$PWD/onderzoek/wonen/verduurzaming-woningvoorraad" TSX_DISABLE_CACHE=1 node --import tsx scripts/bronnencheck.ts wonen onderzoek/wonen/verduurzaming-woningvoorraad/kader-subthema.json`. Resultaat: **53 verwijzingen, 53 ok, 0 fouten, 0 niet leesbaar**, exit 0.
- Zelfstandige cijfercontrole via Python en rechtstreekse CBS/Eurostat-ophaal: percentielen, beide emissiehellingen, gasverhouding, warmtebanden, emissiebanden, gemeten minima en nieuwe eenheid bevestigd. De 2035-banden zijn minstens zo breed als de 2030-banden.
- JSON, unieke bron- en subdoel-ID's, bronverwijzingen, fysieke bereiken, bandvolgorde en aantal meetellende doelen gecontroleerd. De resterende fout betreft de inhoudelijke boekingsregel.
- Alleen de bovenste `status` van `kader-subthema.json` is op `afgekeurd` gezet en dit rapport is toegevoegd. `kader.json`, de onderzoekstoelichting en het bronregister zijn niet gewijzigd. Geen applicatiecode gewijzigd; een applicatiebuild is niet van toepassing.
- Volgens de expliciete omgevingsnotitie zijn geen git-schrijfacties uitgevoerd. De runner legt de werkmapwijzigingen vast.

## Verslag aan de hoofdagent

Oordeel: afgekeurd, nieuwe versie, ronde 2.
Blokkerende punten: verschoven productie-uitstoot heeft geen uitvoerbare boekingsplaats en valt door de uitsluiting als neveneffect buiten de pakketafweging in Wonen.
