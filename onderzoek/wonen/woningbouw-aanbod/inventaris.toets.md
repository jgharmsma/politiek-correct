# Inventaris woningbouw-aanbod, ronde 1

Datum: 2026-11-02. Toetser: pc-toetser. Peildatum inventaris: 2026-10-31. Toetskader: methodiek v1.6, inclusief H11.1-46, bronarchitectuur, onderzoek/README.md en de lessen van pc-onderzoeker.

Getoetst: `inventaris.json`, `inventaris.md` en `bronnen-inventaris.json`, tegen het goedgekeurde subthema in `../kader.json` en de toelichting `kader-subthema.md`. Vergelijking: de goedgekeurde inventaris betaalbaarheid-huur, het huidige toetsrapport en het voorafgaande kostenrapport uit commit `6b84e07`. Meegegeven bronscriptresultaat: alle verwijzingen ok. De volledige URL- en citaatcontrole is niet opnieuw gedraaid; onderstaande inhoudelijke steekproef is zelfstandig opgehaald.

## Oordeel: **afgekeurd**

Vijf blokkerende fouten: onvolledig huidig beleid, ontbrekende serieuze alternatieven, een onvolledige kostenpost als zekere nul, onjuiste verwerking van de planbatenvarianten en een overgeslagen kostenzoek- en schattingsstap. Dit oordeel berust niet op het ontbreken van exacte ramingen. De expliciete SP-schatting met ruime band is toegestaan. Andere eerlijk onderbouwde onbekenden worden niet gezamenlijk afgekeurd.

`inventaris.json.status` is op `afgekeurd` gezet. Verder is uitsluitend dit rapport geschreven; inhoudelijk herstel blijft bij de maker.

## Blokkerende punten

1. **Bestaand beleid en beschikbare bedragen ontbreken.** Bestanden: `inventaris.json`, `huidigBeleid`, `m-envelop-7mld.omschrijving`, `m-grondbeleid-kabinet.kosten` en `.budgettair`; `inventaris.md`, §1 en §6. De al aangehaalde [begroting WON-1002, artikel 1, financiële instrumenten](https://www.rijksfinancien.nl/memorie-van-toelichting/2027/OWB/XXII) bevat wél een uitsplitsing: cumulatief circa 2,3 miljard voor realisatiestimulans en 650 miljoen voor woningbouwimpuls uit de nieuwe middelen. Ook bestaat al een grondfaciliteit: 100 miljoen per jaar in 2027-2029, totaal 480 miljoen inclusief latere middelen. Daarnaast ontbreken de bestaande realisatiestimulans (7.000 euro per gestarte betaalbare woning), lopende woningbouwimpuls en flex- en transformatieondersteuning als uitgewerkte huidige instrumenten. Een extra envelop vanaf 2029 beschrijft die bestaande inzet niet. **Herstel:** inventariseer de bestaande instrumenten en onderscheid hun budgetten van de extra envelop en partijvarianten. Verwerk de gevonden grondfaciliteit; boek niet tweemaal dezelfde middelen. Regel: H5.1 en H4.4. De fout is het weglaten van aantoonbaar bestaand beleid en broninformatie, niet het ontbreken van een exacte verdeling van iedere euro.

2. **Serieuze groene alternatieven zijn ten onrechte niet geïnventariseerd.** Bestanden: `inventaris.json`, `maatregelen`, groene `steelman` en `betrokkenPartijen` bij PvdD; `inventaris.md`, §2, §4 en §6. Het ontbreken van een fonds of jaarlijks bouwgetal is geen selectiecriterium uit H5.1. Het reeds geregistreerde [PvdD-ontwerpprogramma WON-1018, p. 114-117](https://dnpprepo.ub.rug.nl/88761/1/PvdD%20Ontwerpverkiezingsprogramma%20TK%202025.pdf) bevat onder meer verkoop van sociale huur alleen met minstens één-op-éénvervanging in dezelfde gemeente (regels 4459-4461), een materialenpaspoort (4515-4517) en natuurinclusieve nieuwbouw (4561-4562). De verkoopvoorwaarde is een concrete tegenhanger van `m-verkoop-corporaties`; het materialenpaspoort valt niet samen met de CU-biobasednorm. Deze ontbreken ook als afgebakende verwijzing naar een ander subthema. **Herstel:** neem de zelfstandige instrumenten op, of leg een concrete toedeling elders vast, en verwerk de relevante herkomsten en tegenargumenten in de steelman. Een stikstofdiagnose uit de inleiding vervangt dit niet. Regels: H5.1 en H8.2.

3. **Een bekende uitvoeringspost staat buiten een totale kostenband van nul.** Bestand: `inventaris.json`, `m-grondwaardebelasting.kosten` en de overeenkomstige tabelrij in `inventaris.md`. `mlnPerJaar`, `laag` en `hoog` zijn 0 met `kostenStatus: bron`. De eigen toelichting erkent echter een ongeprijsde extra registratie. [CPB WON-1005, GL-PvdA_255, p. 178](https://www.cpb.nl/system/files/cpbmedia/CPB_Keuzes-in-Kaart-2027-2030.pdf) bevestigt die uitvoeringsvereiste. De belasting is een overdracht, de registratie niet. **Herstel:** zoek en schat de uitvoering met een ruime band, of onderbouw waarom zelfs de orde onbekend blijft; verwerk dat in de totale kostenstatus. Controleer dezelfde standaardtoelichting bij de overige fiscale maatregelen. Regels: H4.4 en H11.37,46. Net als bij het huurregister in het eerdere huurtoetsrapport kan een tekstueel voorbehoud een onvolledige numerieke totaalraming niet herstellen.

4. **Afroming en terugbesteding van planbaten zijn verwisseld.** Bestanden: `inventaris.json`, `m-planbatenheffing.budgettair`, `.kosten.toelichting` en `.dekking`; `inventaris.md`, §6 punt 4. [CPB WON-1005](https://www.cpb.nl/system/files/cpbmedia/CPB_Keuzes-in-Kaart-2027-2030.pdf) beschrijft bij D66_278 (p. 222) afroming via het gemeentefonds. Bij CDA_128_a en CDA_128_b (p. 244 en 238) staat daarnaast expliciete herinvestering in woningbouw. **Boekhoudkundige gevolgtrekking:** afroming verlaagt de rijksbijdrage aan gemeenten; zij bewijst geen terugsluis. De algemene band 0-0 wegens terugsluis volgt dus niet uit de D66-bron. **Herstel:** onderscheid heffings- en bestedingsvarianten en hun begrotingsscope; registreer eventuele woningbouwuitgaven met hun eigen kosten en voorkom overlap met subsidies. Regel: H4.4 en bronarchitectuur H1.

5. **Bij de JA21-investering is onbekend gebaseerd op een niet uitgevoerde zoekstap.** Bestanden: `inventaris.json`, `m-ja21-bbp.kosten.toelichting` en `.budgettair`; `inventaris.md`, §6 punt 1. Als enige reden staat er dat naast het voorstel geen bbp-niveau in de geopende bronnen staat en een gekozen bbp verzonnen zou zijn. Het [programma WON-1015, p. 32](https://ja21.nl/fileadmin/user_upload/04_Documenten/Verkiezingsprogramma_TK_25_A4_v15.pdf) geeft 0,5% als schaal. Een officiële bbp-bron is beschikbaar: [CBS 85865NED, 2025, werkelijke prijzen, miljoen euro](https://opendata.cbs.nl/ODataApi/odata/85865NED/TypedDataSet?$filter=Perioden%20eq%20%272025JJ00%27&$select=Perioden,BrutoBinnenlandsProduct_21). Daaruit volgt als controle van de orde van grootte 0,005 × 1.170.579 = 5.852,895 miljoen euro. Dit is uitdrukkelijk geen raming voor 2030 en geen bedrag bovenop bestaand beleid. **Herstel:** zoek een passende bbp-raming en specificeer wat ‘handhaven’ omvat en welke bestaande uitgaven worden vervangen. Schat vervolgens de relevante kosten met aannames en band, of motiveer een resterend onbekend bedrag vanuit die inhoudelijke afbakening. Alleen een ontbrekend bbp-getal naast de programmazin voldoet niet aan de volgorde zoeken, schatten, onbekend uit H4.4. H11.46 maakt dit materieel: onbekend bevriest de maatregel in de huidige stand.

## Zelf opnieuw opgehaalde claims

Opgehaald op 2026-11-02. Bedragen zijn gecontroleerd op periode, eenheid en betekenis. De links verwijzen naar de geregistreerde bron of, bij CBS, naar de gefilterde cel.

| # | Claim en bron | Resultaat |
|---|---|---|
| 1 | 7 × 1 miljard, 2029-2035, WON-1002, beleidsagenda | Bevestigd als extra middelen; geen volledig overzicht van bestaand beleid. |
| 2 | Uitvoering Wet regie, WON-1002, mutatie 38 | 56,2 + 17,8 = 74 miljoen per jaar bevestigd. |
| 3 | Geen uitsplitsing en geen kabinetsbedrag voor grondfaciliteit, WON-1002 | Onjuist; zie blokkerend punt 1. |
| 4 | 31 locaties, meer dan 400.000 woningen in tien jaar, [WON-1003, p. 2](https://www.eerstekamer.nl/nonav/behandeling/20260921/brief_regering_actieplan/document3/f=/vn1idz96pnz7.pdf) | Bevestigd als beleidsvoornemen, geen gerealiseerde productie. |
| 5 | Beter benutten: 10.000-20.000 extra woningen per jaar, WON-1003, p. 1 | Bevestigd als streven. |
| 6 | Helft fabrieksbouw in 2030, WON-1003, p. 2-3 | Bevestigd als doel. |
| 7 | Ontwerp- en vergunningstraject 8 naar 4 jaar, WON-1003, p. 3 | Bevestigd als mogelijke versnelling, niet gemeten resultaat. |
| 8 | Circa 28 miljard extra investeringscapaciteit, WON-1003, p. 1,3 | Bevestigd als gezamenlijke capaciteit van maatregelen; terecht niet geboekt als jaarlijkse ATAD-derving. |
| 9 | VVD-realisatiestimulans en woningbouwimpuls, WON-1005, VVD_145/336 | 1,2 en 0,6 miljard in 2030 bevestigd. |
| 10 | D66-bouwintensivering en grondfaciliteit, WON-1005, D66_224/229 | 2,0 en 0,3 miljard in 2030; grondfaciliteit nul vanaf 2035 bevestigd. |
| 11 | Btw 9%, WON-1005, D66_286, p. 224 | 1,4 miljard belastingderving bevestigd; overdracht onderscheiden van uitvoering. |
| 12 | Corporatieleningen en WSW, WON-1005, GL-PvdA_291_a/290, p. 172 | 6,8 en 4,0 miljard schuldtoename in 2030 bevestigd; geen jaarlijkse uitgavenbedragen. |
| 13 | Kostennul grondwaardebelasting en netto nul planbaten, WON-1005 | Niet gedragen als totale kosten respectievelijk algemene variant; zie punten 3 en 4. |
| 14 | IBO-realisatiestimulans, [WON-1006, §4.3.3, p. 51](https://www.rijksfinancien.nl/sites/default/files/extrainfo/ibos/2024%20IBO%20Woningbouw%20en%20grond.pdf) | 100.000 × 2.500-3.500 euro = 250-350 miljoen per jaar bevestigd. |
| 15 | SP-woonfonds, [WON-1012, p. 8](https://dnpprepo.ub.rug.nl/88738/1/SP%20Concept-verkiezingsprogramma%20TK%202025.pdf) | 30 miljard bovenop bestaande investeringen bevestigd. Delen door tien jaar geeft de expliciete schatting 3.000 miljoen; band 1.500-6.000 voldoet aan H4.4. |
| 16 | PvdD uitsluitend diagnose zonder eigen aanbodinstrument, WON-1018 | Onvolledig; concrete voorstellen staan verderop, zie punt 2. |
| 17 | JA21 0,5% bbp en ontbreken schatbare orde | Percentage bevestigd; CBS maakt een ordecontrole mogelijk, zie punt 5. |

De webtool kon WON-1005 en WON-1003 niet ophalen. Rechtstreekse downloads van exact de geregistreerde URLs gaven HTTP 200 en leesbare tekst via `pdftotext -layout`. WON-1012 gaf eveneens HTTP 200. JA21 gaf bij rechtstreeks downloaden 403, maar de webtool leverde het geregistreerde PDF met de passage op p. 32. Screenshotpogingen voor WON-1018 en WON-1006 gaven een cachefout; hun tekst was wel beschikbaar. Geen technische toegangsbeperking is als inhoudelijke fout geteld.

## Volledigheid, neutraliteit en overlap

De structuurcontrole vindt 50 unieke maatregelen, 18 huidige maatregelen, tien pakketten, zes verschillende steelmans en alle vier hoekkwadranten. Alle 214 bronobjecten bevatten citaat en vindplaats en verwijzen naar een van de achttien lokale bronnen. De huidige maatregelvlaggen komen exact overeen met `huidigBeleid.maatregelIds`; pakketverwijzingen bestaan en bevatten geen dubbele IDs. Alle maatregelen hebben kosten, budgettair en dekking. Numerieke banden zijn geordend. Kostenstatussen: 25 bron, één geschat, 24 onbekend. Structurele volledigheid bewijst geen inhoudelijke volledigheid, zoals punten 1 en 2 laten zien.

De instrumentbeschrijvingen zijn overwegend neutraal. Partijherkomst hoort in deze fase bij de inventaris. Vergeleken zijn onder meer VVD-subsidies tegenover het SP-woonfonds en fiscale grondheffingen tegenover deregulering. De expliciete SP-aanname krijgt geen strengere bewijsdrempel dan een begrotingsbedrag; omgekeerd rechtvaardigt een belastingopbrengst geen kosteloze uitvoering. Er zijn nog geen scoringsruns of spiegeluitkomsten voor deze inventaris beoordeeld.

Overlap binnen de inventaris is op verschillende plaatsen benoemd: de envelop tegenover partijsubsidies, fiscale varianten voor corporaties, twee grondfaciliteiten, betaalmixen en beroepsprocedures. Bij samenvoeging moeten deze tekstuele aanwijzingen volgens H11.45 in bruikbare conflicten en overlapfactoren worden omgezet. Dat is nog geen ontbrekende scoringsdata in deze inventarisfase.

Met betaalbaarheid-huur is de btw-overlap expliciet benoemd, maar de IDs verschillen: hier `m-d66-btw9`, daar `m-btw-sociale-middenhuur`. Ook verdient `m-pvv-crisisplan` een koppeling aan `m-borging-middenhuur-corporaties`: de bouw van middenhuur via verruimde staatssteun/geborgde financiering komt in beide voor, en de huurinventaris noemt de PVV al als herkomst. Corporatiefinanciering kan bovendien gedeelde aanbodseffecten hebben. ‘Alleen btw’ in §6 punt 10 is daarom te stellig als uitspraak over alle effectoverlap. Dit is een verbeterpunt voor samenvoeging en scoring; er zijn hier nog geen effecten daadwerkelijk dubbel berekend.

Het goedgekeurde kader blijft leidend: meetellend zijn de twee overbewoningsindicatoren; productie en plancapaciteit zijn context, het tekort heeft geen schaal. Groepen en kwetsbaarheid zijn niet herzien. Incidentie naar mensen, inkomenseffecten, de verplichte checks en effecten op toegang en vrijheid moeten in scoring en dossier volgen; deze toets verzint daar geen waarden voor.

## Verbeterpunten, niet blokkerend

1. Maak negatieve zoekverantwoording reproduceerbaarder met concrete zoektermen, kandidaatdocumenten en redenen waarom vergelijking of schatting niet bruikbaar is. De onbekende kosten van bijvoorbeeld een nog onbepaald migratie-instrument zijn op zichzelf geen fout.
2. Leg bekende jaarpaden apart vast vóór het sjabloon: de afbouw van grondfaciliteiten en SGP-uitgaven is een tijdpad, geen onzekerheidsband. De huidige toelichtingen benoemen de jaren eerlijk; laat de scoring die niet verwarren.
3. Verduidelijk bij `m-rvs-beroep-behouden` de herkomst: [WON-1010, adviespunt 5.a](https://zoek.officielebekendmakingen.nl/stcrt-2024-23102.html) bepleit afsplitsing naar een afzonderlijk wetsvoorstel en noemt beperkingen van het beroepsrecht. Dat is niet zonder meer een advies om elke versnelling definitief te verbieden. Het advies dateert van 22 november 2023 en is gepubliceerd in 2024.
4. Onderzoek buitenlandse primaire bronnen en de afzonderlijke BBB-programmavoorstellen alsnog. Een CPB-uitkomst dat het totale aanbod ongeveer gelijk blijft, bewijst niet dat een programma geen individuele aanbodmaatregelen bevat. Zonder een concreet aangetoonde ontbrekende optie is dit geen extra afkeurgrond.
5. Werk na herstel de verwijzingsaantallen en statusweergave in `inventaris.md` bij en voeg het lokale bronregister volgens de bestaande werkwijze samen. De 212 in de toelichting is niet het nu getelde aantal van 214.

## Verslag aan de hoofdagent

Oordeel: afgekeurd, inventaris woningbouw-aanbod, ronde 1.
Blokkerende punten: vijf, huidig beleid en bedragen ontbreken, groene instrumenten ontbreken, uitvoeringskosten staan buiten een zekere nul, planbatenvarianten zijn onjuist verwerkt en de kostenzoek- en schattingsstap voor JA21 is overgeslagen.
