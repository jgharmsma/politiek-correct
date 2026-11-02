# Inventaris Wonen: verduurzaming van de woningvoorraad

Status in `inventaris.json`: goedgekeurd. Peildatum: 31 oktober 2026. Modus: inventaris. Herstelronde 2, daarna de dossiertoetsronde van 2 november 2026. Horizonboeking v1.10: kosten en budgettair zijn het gemiddelde van 2030 en 2035 (H11.53). Per kandidaat staat de verhouding tot het huidige beleid in `zelfdeAlsSchrappen` of `vervangt`, of in geen van beide (H11.52d-e). Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (WON-1501 tot en met WON-1530, nog samen te voegen met `../bronnen.json`). Nieuw in deze ronde: WON-1527 tot en met WON-1530.

Op de peildatum bestaat het beleid uit lopende subsidies en leningen, een nulregel voor het lokale isolatieprogramma in 2030, de aparte regels voor SAH-warmteprojecten, de Renovatieversneller, het Energiehuis en soortenmanagement, een aangekondigde hybride-warmtepompnorm per 2029, een ontwerpbesluit dat labels E, F en G voor huurwoningen per 2029 uitfaseert, het einde van de salderingsregeling, labelpunten in het woningwaarderingsstelsel, de Nationale Deelneming Warmte met een geboekte organisatiekostenpost, en de eerste tranche van de EPBD. De inventaris telt 55 maatregelen, waarvan 23 huidig beleid. Alle vier de hoekkwadranten zijn gevuld: markt/behoudend 9, markt/vernieuwend 1, overheid/behoudend 13, overheid/vernieuwend 25. Daarnaast midden/behoudend 4, midden/vernieuwend 2 en midden/midden 1. Kostenstatus: bron 22, geschat 12, onbekend 21. Drie posten zijn van bron naar geschat gegaan omdat 2035 niet in de tabel staat: SAH-vaststellingen, Groningen en de CU-uitbreiding van het isolatieprogramma. Eurobedragen ontbreken voor het restant van de EPBD, de woningdelen van fondsombuigingen, de afgeronde IBO-opties, de WEii-renovatienorm, de overnameprijs boven de geboekte kapitaalstorting en een advies van de Raad van State over het labelbesluit. Die posten blijven onbekend en verschuiven een pakketkeuze niet (methodiek H11.46).

`kosten` en `budgettair` zijn het gemiddelde jaarbedrag van 2030 en 2035 (H11.53). De band is onzekerheid, geen kaspad. Een regeling die voor 2030 afloopt, of waarvan de begroting in 2031 op nul staat zonder voortzetting in dezelfde maatregel, heeft op de horizon het gemiddelde van het jaar 2030 en nul. Een bedrag voor een ander peiljaar is omgezet met de meerjarenraming, een structureel eindjaar of een benoemde aanname. Bij een aanname is de band ruim. De half-dubbel-regel geldt bij `geschat`, behalve waar die band het bronbedrag zou overschrijden: SAH, Groningen en de CU-uitbreiding, toegelicht per maatregel. Maatschappelijke kosten volgen methodiek 4.4: extra overheidsuitgaven plus verplichte private kosten, min besparingen in euro. Belastingen, premies, toeslagen en huurverschuivingen zijn overdrachten: wel in `budgettair`, niet in `kosten`, behalve een aparte uitvoerings- of nalevingspost. Een 0 met status bron staat er alleen als de bron een nulregel, een afwezige verplichting of een zuivere overdracht toont.

Geen maatregel heeft `dekking.vereist` (H11.52c). De 25 procent subsidie bij de labelnorm en de ISDE-aftrek bij de hybride norm zijn overlap: de aftrek vervalt als het andere instrument uit het pakket gaat. De norm kan zonder die subsidie blijven bestaan. De uitvoering van de hybride norm heeft geen eigen dekking en gebruikt de twee standaarddekkingen. Dat is geen ander instrument uit deze inventaris.

## 1. Afbakening en toerekening

Dit subthema gaat over verduurzaming van de bestaande woningvoorraad: isolatie, installaties, labels, subsidies, leningen en normen voor die voorraad. Nieuwbouw hoort bij woningbouw en aanbod. De energiebelasting en de betalingsachterstand horen bij klimaat-energie, subthema energierekening. Directe megatonnen van huishoudens worden later alleen gescoord op `uitstoot-huishoudens`. Dezelfde tonnen niet nog eens op `broeikasgas-index` (overlapfactor 1). Extra productie-uitstoot door elektriciteit of warmte uit een net is eenmaal een neveneffect D7 in de klimaatcheck, niet een derde nationale boeking. `uitstoot-gebouwde-omgeving` is context. Effecten worden hier niet beoordeeld.

Kwadranten:

- overheid / vernieuwend: 25
- overheid / behoudend: 13
- markt / behoudend: 9
- midden / behoudend: 4
- midden / vernieuwend: 2
- markt / vernieuwend: 1
- midden / midden: 1

## 2. Huidig beleid op de peildatum

Het minderheidskabinet is D66, VVD en CDA. Het coalitieakkoord van 30 januari 2026 noemt een nationaal isolatieoffensief, uitfasering van labels E, F en G per 2029 en van C en D per 2040, hybride slimme warmtepompen per 2029, en een staatsdeelneming in private warmtebedrijven binnen de huidige financiële kaders (WON-1501). De Tweede Kamer telt 17 fracties (WON-1509). NSC heeft geen zetels en staat niet in de lijst. KiK noemt de fractie van 20 zetels nog GroenLinks-PvdA. Hier heet die fractie PRO, zoals op de Kamerlijst. Een formele naamsverandering is niet apart vastgesteld.

De bullets hieronder noemen het bronjaar. De tabel daarna is het horizonbedrag, het gemiddelde van 2030 en 2035.

- ISDE: 347 miljoen subsidie. De memorie noemt voor 2027 499 miljoen en zegt dat uitvoeringskosten daar nog buiten vallen. Aanname 2 procent, 7 miljoen. Totaal 354, status geschat, band 177 tot 708 omdat de post daardoor geschat is. Het anker blijft 347. Subsidie en uitvoering blijven apart. Van de 347 is 46 miljoen toegerekend aan de extra hybride pompen op het volume van de effecten. Dat deel blijft in deze post (WON-1503, WON-1504).
- SVVE via de post energiebesparing koopsector: 25 miljoen (WON-1502).
- SVOH: 26 miljoen. Nieuwsbericht: tot 2030, nog ongeveer 113 miljoen, maximum 15.000 euro per woning. Ontwerpbesluit: 114 miljoen en looptijd tot en met 2029. Beide jaartallen blijven staan. Het kasbedrag 2030 dekt de uitgesmeerde 25 procent van de labelnorm, 22,5 miljoen. Dat is geen tweede claim op ISDE (WON-1502, WON-1505, WON-1508).
- SAH, lopende vaststellingen: 10 miljoen in 2030. De tekst noemt 22,8 miljoen in 2027. SAH-warmteprojecten is een andere regel: 38,5 miljoen in 2030, afgerond 39 (WON-1502).
- Renovatieversneller: 2,35 miljoen in 2030, afgerond 2. Procesondersteuning en opschaling, geen tweede boeking van de private labelinvestering (WON-1502).
- Energiehuis SCF: subsidie 3,8 miljoen plus 0,467 miljoen bijdrage aan medeoverheden in 2030, samen afgerond 4. De 42,7 miljoen hoort bij 2027 (WON-1502).
- NIP soortenmanagement: 6 miljoen in 2030 voor natuurinclusief isoleren. De KEF-regel met dezelfde naam is 0 in 2030 (WON-1502).
- Warmtefonds: 96 miljoen kasuitgave in 2030, status bron voor de begroting, horizon 48. Het aandeel gift tegenover revolverende hoofdsom is niet gesplitst. De maatschappelijke kosten zijn de rentekorting, aanname de helft van de kasuitgave, horizon 24 (12 tot 48), status geschat (WON-1502).
- NIP lokale aanpak: 0 in 2030. De reeks toont 467 miljoen in 2025. PBL noemt 475 miljoen voor de SPUK LAI in 2025. Beide blijven staan (WON-1502, WON-1510).
- Ondersteuning energiearmoede: 0 in 2030, 45 miljoen in 2026 en 2027. De splitsing isolatie tegenover hulp bij de rekening is niet gevonden (WON-1502).
- NPLV: aanvullend 135 miljoen per jaar vanaf 2029 tot en met 2035, overgeboekt van de Aanvullende Post. Het bedrag is het hele programma, niet alleen isolatie (WON-1502).
- Groningen en Noord-Drenthe: isolatie 127,779 miljoen plus uitvoering 5,015, ontzorging 3,501, overige medeoverheden 4,478, subsidie 1, innovatie 0,5 en ZBO 0,75. Som 143,023 miljoen, afgerond 143. Wooncorporaties is 0 in 2030 (WON-1502).
- NPLW: 9 miljoen aan regio's plus 2,023 miljoen uitvoeringsopdracht, afgerond 11. Geen netinvestering (WON-1502).
- Ontzorgen van VvE's: 5 miljoen (WON-1502).
- Kleine restregel Nationaal Isolatie Programma: 1 miljoen. Dat is niet het isolatieoffensief (WON-1502).
- Saldering: de maatregel is het einde. Tabel 33 boekt 847 miljoen in 2025 en 819 miljoen in 2026, daarna geen bedrag. PBL noemt voor 2025 684 miljoen. Beide cijfers blijven staan. Maatschappelijke kosten 0, want de derving is een overdracht en een uitvoeringspost is niet gevonden. Budgettair op de horizon -819 (-847 tot -684): het einde voorkomt de derving, dus schrappen van het einde is een begrotingslast (WON-1503, WON-1510).
- Label E, F en G bij huur naar label D per 1 januari 2029: ontwerpbesluit in voorhang, daarna de Raad van State, beoogde inwerkingtreding in het Bbl eind 2026 (WON-1505, WON-1508). Alleen private verhuurders zijn additioneel, scenario 2028: investering 1.798 miljoen en naleving 77,719 miljoen. Het totaal van 91 miljoen naleving telt corporaties mee en is niet gebruikt. Corporaties blijven buiten de additionele kosten vanwege de NPA. Gemiddelde subsidie 25 procent zit niet in de bruto investering. Uitgesmeerd is het subsidiedeel 22,5 miljoen per jaar. Het SVOH-kasbedrag 2030 van 26 miljoen dekt dat. De labelnorm claimt daardoor niets van het ISDE-budget 2030. De aftrek geldt zolang SVOH in het pakket blijft. Uitgesmeerd over een aangenomen levensduur van 20 jaar is de private rest plus naleving 71 miljoen per jaar. Sira raamt 39,4 miljoen bestuurlijke lasten in totaal, met de piek in 2029 en 2030. Aanname: 20 miljoen daarvan in 2030. Daar gaat de gasbesparing af: 220.000 woningen x 500 m3 x 0,757 euro = 83 miljoen per jaar (WON-1508, WON-1528). Horizon -2 (-36 tot 81,3), status geschat. Budgettair alleen de bestuurlijke 20, horizon 10 (5 tot 20). Na 2030 reserveert het besluit 29 miljoen voor een scenario van circa 19 miljoen in totaal.
- Hybride norm per 2029: aangekondigd, nog geen besluit op de peildatum. Uitzondering als de woning (binnenkort) op een warmtenet zit. Nieuwe hybrides moeten slim zijn. Het volume is hetzelfde als in de effecten: mediaan 0,0541 megaton in 2030 en 0,3245 megaton in 2035, omgerekend 44.700 extra pompen per jaar, niet 217.000 bij volledige naleving. Bruto 277 miljoen. ISDE-deel bij dat volume 46 miljoen, blijft in de ISDE-post. Gas- en stroombesparing exclusief belastingen gaat eraf, ongeveer 95 euro per pomp per jaar. Horizon 244 (5 tot 1.225), status geschat. De onderkant is geen extra pomp, alleen uitvoering, zoals de KEV-band. De bovenkant is volledige naleving. Budgettair blijft de uitvoering 5 (2 tot 10) (WON-1506, WON-1524, WON-1527, WON-1528, WON-1530). KiK boekt dezelfde verplichting bij ketelvervanging voor GroenLinks-PvdA, D66, CDA, SGP en ChristenUnie. Dat is één maatregel, geen vijf duplicaten (WON-1507).
- WWS-labelpunten: een overdracht. EIB: label A kan de huur bij mutatie met ongeveer 30 euro verhogen, label G moet die met ongeveer 100 euro verlagen. Kosten 0, status bron (WON-1512).
- Warmtenet: staatsdeelneming binnen de huidige financiële kaders is geen bewijs van kosteloosheid. Organisatiesubsidie 4 miljoen in 2030, status bron. Kapitaalstorting 21 miljoen in 2026 en 40 miljoen in 2027, 0 in 2030, en die storting telt niet integraal als maatschappelijke kost (WON-1501, WON-1503). Een koopprijs daarboven blijft onbekend.
- EPBD IV: eerste tranche vanaf 29 mei 2026, doel een emissievrije gebouwenvoorraad in 2050. De rest van de omzetting, bovenop de labelnorm, heeft geen eurobedrag. Kosten onbekend (WON-1513).

De horizonbedragen staan in de tabel. Waar kolom 2031 nul is of de regeling voor 2035 afloopt, is het veld de helft van het jaar 2030. NPLV blijft 135 en de CDA-taakstelling 500, omdat 2030 en 2035 gelijk zijn. Groningen gebruikt kolom 2031 als aanname voor 2035. De hybride norm loopt door. Alleen de ISDE-aftrek valt in 2035 weg.

Het isolatieoffensief is een beleidsnaam zonder eigen euroregel naast de posten hierboven.

## 3. Kandidaatmaatregelen

32 maatregelen naast het huidige beleid. Herkomst: coalitie en begrotingen, KiK 2027-2030 (CPB-boekingen, geen CPB-advies), de geopende programma's van PVV, SP, Forum voor Democratie, VVD, DENK, 50PLUS en Partij voor de Dieren, PBL-publicatie 6187, de taakopdracht van het IBO energietransitie van de woningvoorraad, het Rli-advies van december 2025, het EIB-rapport van april 2025 voor de WWS-huur, en de Duitse Gebäudemodernisierungsgesetz-pagina. De programma-PDF's van D66, GroenLinks-PvdA, CDA, ChristenUnie, SGP, Volt, JA21 en BBB zijn in deze ronde niet als aparte tekstlaag geciteerd. Hun concrete varianten komen uit KiK, en bij D66 ook uit het coalitieakkoord. BBB en JA21 staan als fondsombuiging. SGP staat als mede-indiener van de hybride norm, zonder eigen eurofiche voor de voorraad.

Bij FvD, DENK en de Partij voor de Dieren lopen twee kolommen in de tekstlaag door elkaar. Alleen aaneengesloten stukken zijn geciteerd. De volzin is daar aannemelijk uit de kolomvolgorde, niet als één doorlopend citaat vastgesteld.

Groep-Markuszower (7) en Groep-Keijzer (1) hebben geen eigen programma in de geopende bronnen.

De tabel toont het gemiddelde van 2030 en 2035 (H11.53).

| ID | Maatregel | Herkomst | Huidig | Kwadrant | Budgettair mln/jaar | Maatschappelijk mln/jaar |
|---|---|---|---|---|---|---|
| `m-isde` | Investeringssubsidie duurzame energie en energiebesparing (ISDE) | Begroting KGG 2027; RVO, stand van zaken budget | ja | midden / behoudend | 177 (88,5 tot 354) | 177 (88,5 tot 354), geschat |
| `m-svve` | Subsidie verduurzaming voor verenigingen van eigenaars (SVVE), post energiebesparing koop | Begroting VRO 2027 | ja | overheid / behoudend | 12,302 (12,302 tot 12,302) | 12,302 (12,302 tot 12,302), bron |
| `m-svoh` | Subsidie verduurzaming en onderhoud huurwoningen (SVOH) | Begroting VRO 2027; Nieuwsbericht VRO 10 juli 2026; Ontwerpbesluit EFG | ja | overheid / behoudend | 12,8805 (12,8805 tot 12,8805) | 12,8805 (12,8805 tot 12,8805), bron |
| `m-sah` | Stimuleringsregeling aardgasvrije huurwoningen (SAH), lopende vaststellingen | Begroting VRO 2027 | ja | overheid / behoudend | 5,1 (5,1 tot 26,35) | 5,1 (5,1 tot 26,35), geschat |
| `m-sah-warmteprojecten` | SAH warmteprojecten, subsidie voor aardgasvrije huurwoningen | Begroting VRO 2027 | ja | overheid / vernieuwend | 19,25 (19,25 tot 19,25) | 19,25 (19,25 tot 19,25), bron |
| `m-renovatieversneller` | Renovatieversneller, procesondersteuning en opschaling | Begroting VRO 2027 | ja | overheid / vernieuwend | 1,175 (1,175 tot 1,175) | 1,175 (1,175 tot 1,175), bron |
| `m-energiehuis-scf` | Energiehuis, Social Climate Fund | Begroting VRO 2027 | ja | overheid / behoudend | 2,1335 (2,1335 tot 2,1335) | 2,1335 (2,1335 tot 2,1335), bron |
| `m-warmtefonds` | Nationaal Warmtefonds, gunstige leningen | Begroting VRO 2027 | ja | midden / behoudend | 48,0295 (48,0295 tot 48,0295) | 24,015 (12,007 tot 48,0295), geschat |
| `m-nip-lokaal` | Specifieke uitkering lokale aanpak woningisolatie (NIP) | Begroting VRO 2027; PBL, beleidsreconstructie 2013-2025 | ja | overheid / behoudend | 0 (0 tot 0) | 0 (0 tot 0), bron |
| `m-nip-soorten` | NIP soortenmanagement, natuurinclusief isoleren | Begroting VRO 2027 | ja | overheid / behoudend | 3 (3 tot 3) | 3 (3 tot 3), bron |
| `m-energiearmoede-gemeenten` | Ondersteuning aanpak energiearmoede via gemeenten | Begroting VRO 2027 | ja | overheid / behoudend | 0 (0 tot 0) | 0 (0 tot 0), bron |
| `m-nplv` | Aanvulling Nationaal Programma Leefbaarheid en Veiligheid, wijken met energiearmoede | Begroting VRO 2027 | ja | overheid / behoudend | 135 (135 tot 135) | 135 (135 tot 135), bron |
| `m-groningen-isolatie` | Verduurzaming Groningen en Noord-Drenthe (Nij Begun), inclusief uitvoering | Begroting VRO 2027 | ja | overheid / behoudend | 145,46 (71,5115 tot 198,9435) | 145,46 (71,5115 tot 198,9435), geschat |
| `m-nplw` | Nationaal Programma Lokale Warmtetransitie, bijdrage aan gemeenten | Begroting VRO 2027 | ja | overheid / vernieuwend | 5,5115 (5,5115 tot 5,5115) | 5,5115 (5,5115 tot 5,5115), bron |
| `m-ontzorgen-vve` | Ontzorgen van verenigingen van eigenaars | Begroting VRO 2027 | ja | overheid / behoudend | 2,4595 (2,4595 tot 2,4595) | 2,4595 (2,4595 tot 2,4595), bron |
| `m-nip-rest` | Nationaal Isolatieprogramma, resterende subsidieregel | Begroting VRO 2027 | ja | overheid / behoudend | 0,49 (0,49 tot 0,49) | 0,49 (0,49 tot 0,49), bron |
| `m-saldering-einde` | Salderingsregeling, derving tot en met 2026 | Begroting KGG 2027; PBL | ja | markt / behoudend | -819 (-847 tot -684) | 0 (0 tot 0), bron |
| `m-label-efg` | Minimum label D voor huurwoningen per 1 januari 2029 | Nieuwsbericht 10 juli 2026; Coalitieakkoord; Ontwerpbesluit | ja | overheid / vernieuwend | 10 (5 tot 20) | -2 (-36 tot 81,3), geschat |
| `m-hybride-norm` | Norm slimme hybride warmtepomp bij vervanging van de cv-ketel, vanaf 2029 | Nieuwsbericht 7 oktober 2026; Coalitieakkoord; Keuzes in Kaart, vijf partijen; Milieu Centraal; Installatie.nl; RVO ISDE-budget | ja | overheid / vernieuwend | 5 (2 tot 10) | 244 (5 tot 1225), geschat |
| `m-wws-energielabel` | Energielabelpunten in het woningwaarderingsstelsel | EIB | ja | midden / behoudend | 0 (0 tot 0) | 0 (0 tot 0), bron |
| `m-warmtenet-staat` | Nationale Deelneming Warmte, organisatie en geboekte kapitaalstorting | Coalitieakkoord; Begroting KGG 2027 | ja | overheid / vernieuwend | 2 (2 tot 2) | 2 (2 tot 2), bron |
| `m-warmtenet-overname` | Overnameprijs private warmtebedrijven boven de geboekte kapitaalstorting | Coalitieakkoord; Begroting KGG 2027 | ja | overheid / vernieuwend | onbekend | onbekend |
| `m-epbd-tranches` | Eerste tranche implementatie EPBD IV | IPLO | ja | overheid / vernieuwend | onbekend | onbekend |
| `m-gl-wijkaanpak` | Wijkaanpak verduurzaming gebouwde omgeving, 0,4 miljard in 2030 (GroenLinks-PvdA) | GroenLinks-PvdA, fractie PRO | nee | overheid / vernieuwend | 200 (200 tot 200) | 200 (200 tot 200), bron |
| `m-gl-huurkorting` | Huurkorting als een huurwoning de labelnorm mist (GroenLinks-PvdA) | GroenLinks-PvdA, fractie PRO | nee | overheid / vernieuwend | 8 (4 tot 16) | 8 (4 tot 16), geschat |
| `m-gl-label-c` | Huurwoningen minimaal label C in 2032 en isolatiestandaard in 2034 (GroenLinks-PvdA) | GroenLinks-PvdA, fractie PRO | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-gl-waterzijdig` | Waterzijdig inregelen van warmte-installaties bij vervanging of onderhoud (GroenLinks-PvdA) | GroenLinks-PvdA, fractie PRO; Techniek Nederland | nee | midden / behoudend | 0 (0 tot 0) | 174 (87 tot 348), geschat |
| `m-d66-batterijen` | Middelen zodat zonnestroom meer zelf wordt gebruikt, waaronder thuisbatterijen (D66) | D66 | nee | midden / vernieuwend | 200 (200 tot 200) | 200 (200 tot 200), bron |
| `m-d66-label-2028` | Labels E, F en G bij huur uit in 2028, C en D in 2040 (D66) | D66 | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-d66-dak-zon` | Verplichte zonne-energiesystemen op geschikte daken (D66) | D66 | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-cda-gebouwde` | Taakstellend 0,5 miljard voor verduurzaming gebouwde omgeving (CDA) | CDA | nee | overheid / behoudend | 500 (500 tot 500) | 500 (500 tot 500), bron |
| `m-cu-nip` | Uitbreiding Nationaal Isolatieprogramma, 0,2 miljard in 2030 (ChristenUnie) | ChristenUnie | nee | overheid / behoudend | 116,667 (100 tot 200) | 116,667 (100 tot 200), geschat |
| `m-cu-huur-d` | Huurlabels: E, F en G uit in 2028, label D uit in 2030 (ChristenUnie) | ChristenUnie | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-cu-koop-label` | Koopwoningen na verhuizing beter dan label G, later F en E (ChristenUnie) | ChristenUnie; Ontwerpbesluit, context koop | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-cu-warmtenetten` | Extra energie-infrastructuur, waaronder warmtenetten, 0,2 miljard in 2030 (ChristenUnie) | ChristenUnie | nee | overheid / vernieuwend | 100 (100 tot 100) | 100 (100 tot 100), bron |
| `m-volt-renovatie` | CO2-neutraal bij renovatie vanaf 2035 (Volt) | Volt | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-cu-weii` | Norm werkelijk gebouwgebonden energiegebruik na renovatie vanaf 2028 (ChristenUnie) | ChristenUnie | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-sp-isolatie` | 1,5 miljoen slecht geïsoleerde woningen aanpakken tot 2030 (SP) | SP | nee | overheid / vernieuwend | onbekend | 257 (40 tot 825), geschat |
| `m-sp-huur-automatisch` | Automatische huurverlaging bij label E, F of G (SP) | SP | nee | overheid / vernieuwend | 8 (4 tot 16) | 8 (4 tot 16), geschat |
| `m-sp-warmte-publiek` | Overname van drie private warmtebedrijven (SP) | SP | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-pvv-geen-warmtepomp` | Geen verplichte warmtepomp en niet verplicht van het gas (PVV) | PVV | nee | markt / behoudend | 0 (0 tot 0) | 0 (0 tot 0), bron |
| `m-pvv-klimaatfonds` | Klimaatfonds schrappen (PVV), woningdeel | PVV | nee | markt / behoudend | onbekend | onbekend |
| `m-fvd-stop-voorraad` | Geen verduurzaming van de bestaande voorraad (FvD) | Forum voor Democratie | nee | markt / behoudend | onbekend | onbekend |
| `m-fvd-warmtepomp-vrij` | Cv-ketels blijven toegestaan, warmtepomp niet verplicht (FvD) | Forum voor Democratie | nee | markt / behoudend | 0 (0 tot 0) | 0 (0 tot 0), bron |
| `m-50plus-geen-plicht` | Geen warmtepompplicht of gasafsluiting zonder betaalbaar alternatief (50PLUS) | 50PLUS | nee | markt / behoudend | 0 (0 tot 0) | 0 (0 tot 0), bron |
| `m-denk-investeren` | Fors investeren in verduurzaming van woningen (DENK) | DENK | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-pvdd-2030` | Woningvoorraad in 2030 energieneutraal (Partij voor de Dieren) | Partij voor de Dieren | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-pvdd-lening-0` | Nultarief op verduurzamingsleningen tot 60.000 euro verzamelinkomen (Partij voor de Dieren) | Partij voor de Dieren | nee | midden / vernieuwend | onbekend | onbekend |
| `m-pvdd-huur-na-isolatie` | Huurverhoging pas na verplichte isolatie (Partij voor de Dieren) | Partij voor de Dieren | nee | overheid / vernieuwend | 5 (2 tot 10) | 5 (2 tot 10), geschat |
| `m-bbb-fonds` | Ombuiging Klimaatfonds, behalve kernenergie en groen gas (BBB) | BBB | nee | markt / behoudend | onbekend | onbekend |
| `m-ja21-fonds` | Ombuiging Klimaatfonds, behalve kernenergie (JA21) | JA21 | nee | markt / behoudend | onbekend | onbekend |
| `m-vvd-lease` | Isolatie en warmte stimuleren, lease via de energierekening onderzoeken (VVD) | VVD | nee | markt / vernieuwend | onbekend | onbekend |
| `m-de-gmodg` | Duitse gebouwmoderniseringswet: geen vast aandeel hernieuwbare warmte, ketels blijven toegestaan | Duitse federale regering | nee | markt / behoudend | onbekend | onbekend |
| `m-rli-norm-prijs` | Normering en beprijzing zodat wie kan verduurzamen dat ook doet (Rli) | Raad voor de leefomgeving en infrastructuur | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-ibo-loopt` | IBO energietransitie van de woningvoorraad, opdracht november 2025 | Rijk, taakopdracht IBO | nee | midden / midden | onbekend | onbekend |

### Verhouding tot huidig beleid (H11.52d-e)

De 23 maatregelen met `onderdeelHuidigBeleid: true` zijn de referentie en hebben geen veld. Een kandidaat krijgt `zelfdeAlsSchrappen` als hij niets anders doet dan één lopende regeling volledig laten vervallen. Hij krijgt `vervangt` als hij dezelfde regeling anders inricht. Twee kandidaten met hetzelfde doel sluiten elkaar uit. Een zelfstandig instrument dat naast de lopende regeling kan bestaan, krijgt geen veld. Geen nieuwe bron: de afbakening volgt de al vastgelegde omschrijvingen.

| ID | Veld | Doel |
|---|---|---|
| `m-gl-wijkaanpak` | geen | extra wijkenvelop naast NPLV en ISDE |
| `m-gl-huurkorting` | geen | huurkorting als de labelnorm wordt gemist |
| `m-gl-label-c` | `vervangt` | `m-label-efg` |
| `m-gl-waterzijdig` | geen | aparte plicht bij vervanging of onderhoud |
| `m-d66-batterijen` | geen | geld voor zelfgebruik, geen andere ISDE |
| `m-d66-label-2028` | `vervangt` | `m-label-efg` |
| `m-d66-dak-zon` | geen | nieuwe dakverplichting |
| `m-cda-gebouwde` | geen | extra Klimaatfondsenvelop naast de ISDE |
| `m-cu-nip` | geen | extra budget boven op de resterende isolatieregel |
| `m-cu-huur-d` | `vervangt` | `m-label-efg` |
| `m-cu-koop-label` | geen | nieuwe plicht voor koop, niet de huurlabelnorm |
| `m-cu-warmtenetten` | geen | extra infrastructuurgeld |
| `m-volt-renovatie` | geen | aparte CO2-eis bij renovatie |
| `m-cu-weii` | geen | aparte norm op werkelijk energiegebruik |
| `m-sp-isolatie` | geen | resultaatvolume, overlap met subsidies, geen herinrichting |
| `m-sp-huur-automatisch` | geen | automatische huurverlaging, een overdracht |
| `m-sp-warmte-publiek` | geen | overname van drie bedrijven, ander instrument dan de staatsdeelneming |
| `m-pvv-geen-warmtepomp` | `zelfdeAlsSchrappen` | `m-hybride-norm` |
| `m-pvv-klimaatfonds` | geen | schrapt het hele Klimaatfonds, niet één woningregeling |
| `m-fvd-stop-voorraad` | geen | stopt de hele voorraad, niet één regeling |
| `m-fvd-warmtepomp-vrij` | `zelfdeAlsSchrappen` | `m-hybride-norm` |
| `m-50plus-geen-plicht` | `vervangt` | `m-hybride-norm` |
| `m-denk-investeren` | geen | extra investeringen zonder instrument |
| `m-pvdd-2030` | geen | andere prestatie dan label D |
| `m-pvdd-lening-0` | `vervangt` | `m-warmtefonds` |
| `m-pvdd-huur-na-isolatie` | geen | huurkoppeling naast de labelnorm |
| `m-bbb-fonds` | geen | ombuiging Klimaatfonds, geen woningdeel |
| `m-ja21-fonds` | geen | ombuiging Klimaatfonds, geen woningdeel |
| `m-vvd-lease` | geen | stimulering zonder bedrag boven het basispad |
| `m-de-gmodg` | geen | ketels plus brandstofpad tot 2045, niet alleen het schrappen van de Nederlandse norm |
| `m-rli-norm-prijs` | geen | adviesrichting zonder instrument |
| `m-ibo-loopt` | geen | lopend onderzoek zonder geprijsde optie |

De drie labelvarianten (`m-gl-label-c`, `m-d66-label-2028`, `m-cu-huur-d`) sluiten elkaar uit. PVV en FvD zijn hetzelfde als het schrappen van de hybride norm. 50PLUS is een andere inrichting van die norm. Het nultarief van de PvdD is een andere inrichting van het Warmtefonds.

## 4. Pakketten

Negen pakketten, omdat er meer dan 20 maatregelen zijn. Maatregelen met kostenstatus onbekend blijven op hun plek in het huidige beleid en veranderen de kostenkeuze niet (H11.46).

- `p-huidig` (Huidig en aangekondigd beleid, 23 maatregelen). Alle maatregelen met onderdeelHuidigBeleid. De 25 procent subsidie bij de labelnorm niet nog eens tellen zolang SVOH in het pakket blijft. In het jaar 2030 dekt dat kasbedrag de uitgesmeerde 22,5 miljoen, zodat de labelnorm niets van ISDE claimt. Het hybride ISDE-deel van 46 miljoen is het jaar 2030 en blijft eenmaal in ISDE. In 2035 is de ISDE-aftrek nul. De norm bevat de private rest. SAH-vaststellingen en SAH-warmteprojecten zijn twee regels. Groningen is één post. De onbekende overnameprijs verschuift de keuze niet.
- `p-subsidie-zwaarder` (Huidig beleid plus extra publiek geld, 28 maatregelen). Extra enveloppen boven op de begroting. D66-batterijen en de CU-infrapost overlappen met klimaat-energie. Niet dezelfde euro daar nog eens scoren.
- `p-strengere-normen` (Huidig beleid plus strengere prestatie-eisen, 29 maatregelen). De drie strengere labelvarianten hebben `vervangt` op `m-label-efg` en sluiten elkaar uit. Hun kosten blijven onbekend. De WEii-norm en de Volt-renovatienorm zijn één keuze. De hybride norm blijft.
- `p-sociaal` (Volume-aanpak en huurkoppeling, 27 maatregelen). De SP-investering overlapt met ISDE, SVOH en de CU-uitbreiding. In een pakket de gedeelde woningen een keer tellen. De huurverlaging is een overdracht. De SP-aanpak en de labelnorm gebruiken allebei twintig gebruiksjaren, min de gasbesparing. De voorraad van de SP-aanpak ligt in 2030 en in 2035.
- `p-groen` (Energieneutrale voorraad en daken, 27 maatregelen). PvdD 2030 is een andere prestatie dan label D. Kosten onbekend. De wijkaanpak is de geprijsde publieke poot.
- `p-markt-vrijwillig` (Subsidies en leningen, zonder ketelnorm, 23 maatregelen). De hybride norm gaat eruit. De labelnorm voor huur blijft. Lease is een onderzoeksvariant zonder bedrag.
- `p-geen-plicht` (Geen ketelverplichting, fondsen ombuigen waar het woningdeel onbekend is, 29 maatregelen). De hybride norm gaat eruit. PVV en FvD zijn `zelfdeAlsSchrappen` van die norm. 50PLUS `vervangt` haar. Niet alle drie als extra kost (H11.52d-e). De fondsombuigingen hebben een onbekend woningdeel en verschuiven de pakketkeuze daarom niet (H11.46).
- `p-publieke-warmte` (Huidig beleid plus overname van drie warmtebedrijven, 22 maatregelen). De kabinetsdeelneming, de organisatiesubsidie en de onbekende meerprijs zijn vervangen door de SP-overname. Niet allebei.
- `p-prijsprikkel` (Huidig beleid plus huurkorting en waterzijdig inregelen, 26 maatregelen). Twee huurprijsvarianten niet allebei uitvoeren. De uitvoering een keer. De prestatie-eis blijft de kabinetsnorm. Waterzijdig inregelen is een aparte private naleving.

## 5. Steelman

Zes stromingen, sterkste argumentatie uit de geopende voorstellen. Geen oordeel over effecten.

**sociaaldemocratisch.** De voorraad wordt alleen op tijd zuiniger als de overheid slechte woningen zelf laat aanpakken en de huur van een slecht label omlaag gaat zonder dat de huurder de procedure hoeft te voeren. De SP noemt 1,5 miljoen woningen tot 2030 en een automatische huurverlaging. GroenLinks-PvdA legt er een wijkaanpak van 0,4 miljard in 2030 naast en een huurkorting als de norm niet gehaald wordt.
**groen.** De voorraad hoort in 2030 energieneutraal te zijn, met daken die stroom leveren en een huur die pas stijgt nadat er geïsoleerd is. De raad voor de leefomgeving voegt toe dat subsidie niet genoeg is: wie kan meedoen, moet dat ook doen, via normering en beprijzing.
**sociaal-liberaal.** Norm en subsidie samen. Labels E, F en G bij huur gaan eruit, hybride pompen worden de standaard waar geen warmtenet komt, en er komt geld zodat zonnestroom vaker in huis blijft, bijvoorbeeld met een thuisbatterij.
**christendemocratisch.** De plicht om bij ketelvervanging een hybride pomp te plaatsen hoort samen met geld: een half miljard in het klimaatfonds voor de gebouwde omgeving, een groter isolatieprogramma, en bij koop een plicht die ingaat na verhuizing, niet op een willekeurige dag voor elke bewoner. Vanaf 2028 geldt na renovatie een norm op het werkelijke gebouwgebonden energiegebruik, Paris proof volgens de WEii, gedifferentieerd naar gebruiksfunctie. Dat is een andere eis dan het energielabel (WON-1507, CU_315).
**conservatief-liberaal.** Mensen helpen de rekening omlaag te brengen door isolatie en een warmtepomp te stimuleren, en onderzoeken of isolatie of panelen via de energierekening kunnen worden afbetaald. Geen apart begrotingsbedrag boven op het basispad. De energiebelastingverlaging in hetzelfde programma hoort bij de rekening, niet bij deze voorraadpost.
**nationaal-conservatief.** Geen verplichte warmtepomp en niet verplicht van het gas. Het klimaatfonds gaat omlaag of eruit. Duitsland laat sinds 2026 de vaste eis van 65 procent hernieuwbare warmte vallen en laat gas- en olieketels toe. De woningvoorraad blijft verwarmbaar zonder een voorgeschreven apparaat.

## 6. Overlap

Zelfde instrument, ander ID:

- Betaalbaarheid huur `m-huurverlaging-slecht-label` overlapt met `m-gl-huurkorting`, `m-sp-huur-automatisch` en `m-pvdd-huur-na-isolatie`. Die post boekt daar ook een schatting van de uitgelokte isolatie naar label D, inclusief gasbesparing in euro. Hier staat die investering eenmaal bij `m-label-efg`, min de gasbesparing uit het ontwerpbesluit, en bij de huurvarianten alleen de uitvoering. Bij samenvoeging de investering niet twee keer, de besparing niet twee keer, en de huurverschuiving nergens als maatschappelijke kost. DENK noemt een huurstop. De koppeling met isolatie is in de tekstlaag niet als doorlopende zin citeerbaar en is daarom niet als feit geboekt.
- Woningbouw `m-cu-biobased` is niet opnieuw opgenomen. Biobased isolatiemateriaal blijft bij dat subthema. De WEii-norm na renovatie staat hier wel, als `m-cu-weii`.
- Woningbouw `m-atad-corporaties` is niet opnieuw opgenomen. De fiscale ruimte kan corporatie-investeringen raken. Geen tweede derving hier. De corporatie-investering voor labels E, F en G is in `m-label-efg` al buiten de additionele kosten gelaten.
- Woningbouw `m-netcongestie` overlapt met de slimme aansturing in `m-hybride-norm`. Nieuwbouwnet en bestaande voorraad blijven gescheiden.
- Klimaat-energie heeft nog geen inventaris. `broeikasgas-index` (co2-reductie) krijgt dezelfde huishoudtonnen niet nog eens. `energierekening` overlapt met `m-energiearmoede-gemeenten`. De energiebelastingverlaging van de VVD is daar niet geboekt. `energietransitie` overlapt met `m-saldering-einde`, `m-d66-dak-zon` en `m-d66-batterijen`. `netcongestie` overlapt met `m-hybride-norm`, `m-d66-batterijen` en het elektriciteitsdeel van `m-cu-warmtenetten`.

In één pakket niet dubbel tellen: de 25 procent subsidie uit het ontwerpbesluit is in 2030 gedekt door SVOH, en die aftrek vervalt als een pakket SVOH schrapt. Het ISDE-deel van de hybride norm, 46 miljoen, blijft in ISDE. De norm boekt de private rest. Die aftrek vervalt als een pakket ISDE schrapt. Waterzijdig inregelen heeft geen ISDE-deel. De 174 miljoen blijft private naleving. De basis daarvan is een aanname: 80 procent dekt betere naleving bij vervanging en uitbreiding naar onderhoud, niet een bewezen nul. Gedeelde woningen van de SP-aanpak, de CU-uitbreiding en de bestaande subsidies een keer. Twee huurprijsvarianten of twee warmtebedrijfvarianten niet allebei. Twee zinnen die allebei alleen de afwezigheid van een warmtepompplicht zijn, een keer. De WEii-norm en de CO2-norm bij renovatie niet allebei. Directe huishoudtonnen eenmaal op uitstoot-huishoudens. Verschoven productie eenmaal als neveneffect D7.

## 7. Wat ontbreekt

- Een planbureau- of begrotingsraming van de hybride norm, en een verdeling van het ISDE-budget 2030 naar maatregel. De schatting gebruikt een eenheidsprijs van Milieu Centraal, het leveringsvolume van 2024 en het warmtepompaandeel in de ISDE-claim van 2025. Dat aandeel is een aanname voor 2030, geen begrotingsregel.
- Een prijs voor de WEii-norm na renovatie (CU_315). Het fiche noemt hoge investeringen zonder euro. De prijzen tot label D meten een andere stap.
- De koopprijs van private warmtebedrijven boven de geboekte kapitaalstorting. De organisatiesubsidie is 4 miljoen in 2030 en 0 in 2035, horizon 2 miljoen. De stortingen van 2026 en 2027 zijn wel geboekt en vallen voor de horizon.
- Woningdeel van de fondsombuigingen van PVV, BBB (0,7 miljard in 2030), JA21 (0,8 miljard en een bredere subsidiekorting) en van de FvD-zin die verduurzaming van de voorraad afwijst. Het hele fonds is niet als woningpost geboekt.
- Afgerond IBO-rapport met geprijsde opties. Alleen de taakopdracht van 14 november 2025 is geopend (`m-ibo-loopt`).
- Advies van de Raad van State over het EFG-besluit. Het nieuwsbericht zegt dat dit advies na de voorhang komt. Geen RvS-stuk geopend.
- Eurobedrag voor de EPBD-tranches na de labelnorm, voor label C in 2032, voor de D66-variant 2028, voor de CU-stappen bij koop, en voor een energieneutrale voorraad in 2030. De geopende eenheidsprijzen stoppen bij label D. Het CBS-kwartaalcijfer van bijna 59 duizend verkopen is geen jaartotaal en geen aandeel met een slecht label. De 4 miljoen daken zonder panelen in het position paper hebben geen prijs en geen uitzondering voor ongeschikte daken.
- Aandeel gift in het Warmtefonds. Splitsing van NPLV en van de energiearmoederegeling naar isolatie.
- Jaarlijks aantal kooptransacties voor de CU-verhuisplicht. Het ontwerpbesluit noemt 19,5 procent EFG van 4,6 miljoen koopwoningen, geen transactieaantal.
- 2035-jaarbedrag van de CU-uitbreiding van het isolatieprogramma. Het fiche noemt 0,2 miljard in 2030, cumulatief 1,0 miljard tot en met 2035, en nul vanaf 2036. Aanname: lineaire afloop, 2035 is 33,333 miljoen, horizon 116,667, band 100 tot 200.
- Aankoopprijs van Eneco, Vattenfall en Ennatuurlijk.
- Kamerbrief bij het hybride nieuwsbericht is niet apart opgehaald. Het nieuwsbericht en het coalitieakkoord zijn wel geopend.
- Programma's van D66, GroenLinks-PvdA, CDA, ChristenUnie, SGP, Volt, JA21 en BBB niet als eigen PDF geciteerd. BBB-PDF is wel gedownload, niet als tekstlaag gebruikt. Citaten van die partijen komen uit KiK of het coalitieakkoord.

Partijen op de peildatum: D66 (26), VVD (22), PRO (20), PVV (19), CDA (18), JA21 (9), Forum voor Democratie (7), Groep-Markuszower (7), BBB (3), ChristenUnie (3), DENK (3), Partij voor de Dieren (3), SGP (3), SP (3), 50PLUS (2), Groep-Keijzer (1), Volt (1).
