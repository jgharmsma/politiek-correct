# Inventaris Wonen: verduurzaming van de woningvoorraad

Status: concept. Peildatum: 31 oktober 2026. Modus: inventaris. Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (WON-1501 tot en met WON-1522, nog samen te voegen met `../bronnen.json`).

Op de peildatum bestaat het beleid uit lopende subsidies en leningen, een nulregel voor het lokale isolatieprogramma in 2030, een aangekondigde hybride-warmtepompnorm per 2029, een ontwerpbesluit dat labels E, F en G voor huurwoningen per 2029 uitfaseert, het einde van de salderingsregeling, labelpunten in het woningwaarderingsstelsel, een warmtenetdeelneming binnen bestaande kaders, en de eerste tranche van de EPBD. De inventaris telt 49 maatregelen, waarvan 18 huidig beleid. Alle vier de hoekkwadranten zijn gevuld: markt/behoudend 9, markt/vernieuwend 1, overheid/behoudend 11, overheid/vernieuwend 21. Daarnaast midden/behoudend 4, midden/vernieuwend 2 en midden/midden 1. Kostenstatus: bron 21, geschat 7, onbekend 21. Eurobedragen ontbreken voor de hybride norm, het restant van de EPBD, de woningdelen van fondsombuigingen, de afgeronde IBO-opties en een advies van de Raad van State over het labelbesluit. Die posten blijven onbekend en verschuiven een pakketkeuze niet (methodiek H11.46).

Referentiejaar voor `mlnPerJaar` is 2030, het eerste scorejaar. Eerdere jaren staan in de toelichting. Maatschappelijke kosten volgen methodiek 4.4: extra overheidsuitgaven plus verplichte private kosten, min besparingen in euro. Belastingen, premies, toeslagen en huurverschuivingen zijn overdrachten: wel in `budgettair`, niet in `kosten`, behalve een aparte uitvoerings- of nalevingspost. Een geschatte post heeft een band van hoogstens de helft tot minstens het dubbele. Een 0 met status bron staat er alleen als de bron een nulregel, een afwezige verplichting of een zuivere overdracht toont.

## 1. Afbakening en toerekening

Dit subthema gaat over verduurzaming van de bestaande woningvoorraad: isolatie, installaties, labels, subsidies, leningen en normen voor die voorraad. Nieuwbouw hoort bij woningbouw en aanbod. De energiebelasting en de betalingsachterstand horen bij klimaat-energie, subthema energierekening. Directe megatonnen van huishoudens worden later alleen gescoord op `uitstoot-huishoudens`. Dezelfde tonnen niet nog eens op `broeikasgas-index` (overlapfactor 1). Extra productie-uitstoot door elektriciteit of warmte uit een net is eenmaal een neveneffect D7 in de klimaatcheck, niet een derde nationale boeking. `uitstoot-gebouwde-omgeving` is context. Effecten worden hier niet beoordeeld.

Kwadranten:

- overheid / vernieuwend: 21
- overheid / behoudend: 11
- markt / behoudend: 9
- midden / behoudend: 4
- midden / vernieuwend: 2
- markt / vernieuwend: 1
- midden / midden: 1

## 2. Huidig beleid op de peildatum

Het minderheidskabinet is D66, VVD en CDA. Het coalitieakkoord van 30 januari 2026 noemt een nationaal isolatieoffensief, uitfasering van labels E, F en G per 2029 en van C en D per 2040, hybride slimme warmtepompen per 2029, en een staatsdeelneming in private warmtebedrijven binnen de huidige financiële kaders (WON-1501). De Tweede Kamer telt 17 fracties (WON-1509). NSC heeft geen zetels en staat niet in de lijst. KiK noemt de fractie van 20 zetels nog GroenLinks-PvdA. Hier heet die fractie PRO, zoals op de Kamerlijst. Een formele naamsverandering is niet apart vastgesteld.

Lopende uitgaven, referentie 2030, afgerond op hele miljoenen uit de begrotingsreeksen (x € 1.000):

- ISDE: 347 miljoen subsidie. De memorie noemt voor 2027 499 miljoen en zegt dat uitvoeringskosten daar nog buiten vallen. Aanname 2 procent, 7 miljoen. Totaal 354, status geschat, band 177 tot 708 omdat de post daardoor geschat is. Het anker blijft 347 (WON-1503, WON-1504).
- SVVE via de post energiebesparing koopsector: 25 miljoen (WON-1502).
- SVOH: 26 miljoen. Nieuwsbericht: tot 2030, nog ongeveer 113 miljoen, maximum 15.000 euro per woning. Ontwerpbesluit: 114 miljoen en looptijd tot en met 2029. Beide jaartallen blijven staan (WON-1502, WON-1505, WON-1508).
- SAH, lopende vaststellingen: 10 miljoen in 2030. De tekst noemt 22,8 miljoen in 2027 (WON-1502).
- Warmtefonds: 96 miljoen kasuitgave, status bron voor de begroting. Het aandeel gift tegenover revolverende hoofdsom is niet gesplitst. De maatschappelijke kosten zijn daarom 96 met band 48 tot 192, status geschat (WON-1502).
- NIP lokale aanpak: 0 in 2030. De reeks toont 467 miljoen in 2025. PBL noemt 475 miljoen voor de SPUK LAI in 2025. Beide blijven staan (WON-1502, WON-1510).
- Ondersteuning energiearmoede: 0 in 2030, 45 miljoen in 2026 en 2027. De splitsing isolatie tegenover hulp bij de rekening is niet gevonden (WON-1502).
- NPLV: aanvullend 135 miljoen per jaar vanaf 2029 tot en met 2035, overgeboekt van de Aanvullende Post. Het bedrag is het hele programma, niet alleen isolatie (WON-1502).
- Groningen, isolatie en ventilatie: 128 miljoen in 2030 (WON-1502).
- NPLW: 9 miljoen procesgeld, geen netinvestering (WON-1502).
- Ontzorgen van VvE's: 5 miljoen (WON-1502).
- Kleine restregel Nationaal Isolatie Programma: 1 miljoen. Dat is niet het isolatieoffensief (WON-1502).
- Saldering: 847 miljoen in 2025 en 819 miljoen in 2026, geen bedrag vanaf 2027. In 2030 is de regeling afgelopen. Kosten en budgettair effect 0, status bron. PBL noemt voor 2025 684 miljoen. Beide cijfers blijven staan (WON-1503, WON-1510).
- Label E, F en G bij huur naar label D per 1 januari 2029: ontwerpbesluit in voorhang, daarna de Raad van State, beoogde inwerkingtreding in het Bbl eind 2026 (WON-1505, WON-1508). Private investering scenario 2028: 1.798 miljoen euro. Naleving 91 miljoen. Corporaties: gepercipieerde kosten, niet additioneel. Gemiddelde subsidie 25 procent zit niet in die investering en is hier niet nog eens geteld. Netto, uitgesmeerd over een aangenomen levensduur van 20 jaar, plus 10 miljoen handhaving: 82 miljoen per jaar, band 41 tot 164, status geschat. Budgettair alleen de handhaving, 10 (5 tot 20).
- Hybride norm per 2029: aangekondigd, nog geen besluit op de peildatum. Uitzondering als de woning (binnenkort) op een warmtenet zit. Nieuwe hybrides moeten slim zijn. Geen prijs en geen vervangingsvolume in de geopende stukken. Kosten onbekend (WON-1501, WON-1506). KiK boekt dezelfde verplichting bij ketelvervanging voor GroenLinks-PvdA, D66, CDA, SGP en ChristenUnie. Dat is één maatregel, geen vijf duplicaten (WON-1507).
- WWS-labelpunten: een overdracht. EIB: label A kan de huur bij mutatie met ongeveer 30 euro verhogen, label G moet die met ongeveer 100 euro verlagen. Kosten 0, status bron (WON-1512).
- Warmtenet: staatsdeelneming binnen de huidige financiële kaders. Extra kosten 0, status bron (WON-1501).
- EPBD IV: eerste tranche vanaf 29 mei 2026, doel een emissievrije gebouwenvoorraad in 2050. De rest van de omzetting, bovenop de labelnorm, heeft geen eurobedrag. Kosten onbekend (WON-1513).

Het isolatieoffensief is een beleidsnaam zonder eigen euroregel naast de posten hierboven.

## 3. Kandidaatmaatregelen

31 maatregelen naast het huidige beleid. Herkomst: coalitie en begrotingen, KiK 2027-2030 (CPB-boekingen, geen CPB-advies), de geopende programma's van PVV, SP, Forum voor Democratie, VVD, DENK, 50PLUS en Partij voor de Dieren, PBL-publicatie 6187, de taakopdracht van het IBO energietransitie van de woningvoorraad, het Rli-advies van december 2025, het EIB-rapport van april 2025 voor de WWS-huur, en de Duitse Gebäudemodernisierungsgesetz-pagina. De programma-PDF's van D66, GroenLinks-PvdA, CDA, ChristenUnie, SGP, Volt, JA21 en BBB zijn in deze ronde niet als aparte tekstlaag geciteerd. Hun concrete varianten komen uit KiK, en bij D66 ook uit het coalitieakkoord. BBB en JA21 staan als fondsombuiging. SGP staat als mede-indiener van de hybride norm, zonder eigen eurofiche voor de voorraad.

Bij FvD, DENK en de Partij voor de Dieren lopen twee kolommen in de tekstlaag door elkaar. Alleen aaneengesloten stukken zijn geciteerd. De volzin is daar aannemelijk uit de kolomvolgorde, niet als één doorlopend citaat vastgesteld.

Groep-Markuszower (7) en Groep-Keijzer (1) hebben geen eigen programma in de geopende bronnen.

| ID | Maatregel | Herkomst | Huidig | Kwadrant | Budgettair mln/jaar | Maatschappelijk mln/jaar |
|---|---|---|---|---|---|---|
| `m-isde` | Investeringssubsidie duurzame energie en energiebesparing (ISDE) | Begroting KGG 2027; RVO, stand van zaken budget | ja | midden / behoudend | 354 (177 tot 708) | 354 (177 tot 708), geschat |
| `m-svve` | Subsidie verduurzaming voor verenigingen van eigenaars (SVVE), post energiebesparing koop | Begroting VRO 2027 | ja | overheid / behoudend | 25 (25 tot 25) | 25 (25 tot 25), bron |
| `m-svoh` | Subsidie verduurzaming en onderhoud huurwoningen (SVOH) | Begroting VRO 2027; Nieuwsbericht VRO 10 juli 2026; Ontwerpbesluit EFG | ja | overheid / behoudend | 26 (26 tot 26) | 26 (26 tot 26), bron |
| `m-sah` | Stimuleringsregeling aardgasvrije huurwoningen (SAH), lopende vaststellingen | Begroting VRO 2027 | ja | overheid / behoudend | 10 (10 tot 10) | 10 (10 tot 10), bron |
| `m-warmtefonds` | Nationaal Warmtefonds, gunstige leningen | Begroting VRO 2027 | ja | midden / behoudend | 96 (96 tot 96) | 96 (48 tot 192), geschat |
| `m-nip-lokaal` | Specifieke uitkering lokale aanpak woningisolatie (NIP) | Begroting VRO 2027; PBL, beleidsreconstructie 2013-2025 | ja | overheid / behoudend | 0 (0 tot 0) | 0 (0 tot 0), bron |
| `m-energiearmoede-gemeenten` | Ondersteuning aanpak energiearmoede via gemeenten | Begroting VRO 2027 | ja | overheid / behoudend | 0 (0 tot 0) | 0 (0 tot 0), bron |
| `m-nplv` | Aanvulling Nationaal Programma Leefbaarheid en Veiligheid, wijken met energiearmoede | Begroting VRO 2027 | ja | overheid / behoudend | 135 (135 tot 135) | 135 (135 tot 135), bron |
| `m-groningen-isolatie` | Isolatie en ventilatie Groningen en Noord-Drenthe (Nij Begun) | Begroting VRO 2027 | ja | overheid / behoudend | 128 (128 tot 128) | 128 (128 tot 128), bron |
| `m-nplw` | Nationaal Programma Lokale Warmtetransitie, bijdrage aan gemeenten | Begroting VRO 2027 | ja | overheid / vernieuwend | 9 (9 tot 9) | 9 (9 tot 9), bron |
| `m-ontzorgen-vve` | Ontzorgen van verenigingen van eigenaars | Begroting VRO 2027 | ja | overheid / behoudend | 5 (5 tot 5) | 5 (5 tot 5), bron |
| `m-nip-rest` | Nationaal Isolatieprogramma, resterende subsidieregel | Begroting VRO 2027 | ja | overheid / behoudend | 1 (1 tot 1) | 1 (1 tot 1), bron |
| `m-saldering-einde` | Salderingsregeling, derving tot en met 2026 | Begroting KGG 2027; PBL | ja | markt / behoudend | 0 (0 tot 0) | 0 (0 tot 0), bron |
| `m-label-efg` | Minimum label D voor huurwoningen per 1 januari 2029 | Nieuwsbericht 10 juli 2026; Coalitieakkoord; Ontwerpbesluit | ja | overheid / vernieuwend | 10 (5 tot 20) | 82 (41 tot 164), geschat |
| `m-hybride-norm` | Norm slimme hybride warmtepomp bij vervanging van de cv-ketel, vanaf 2029 | Nieuwsbericht 7 oktober 2026; Coalitieakkoord; Keuzes in Kaart, vijf partijen | ja | overheid / vernieuwend | onbekend | onbekend |
| `m-wws-energielabel` | Energielabelpunten in het woningwaarderingsstelsel | EIB | ja | midden / behoudend | 0 (0 tot 0) | 0 (0 tot 0), bron |
| `m-warmtenet-staat` | Staatsdeelneming in warmtebedrijven, binnen bestaande kaders | Coalitieakkoord | ja | overheid / vernieuwend | 0 (0 tot 0) | 0 (0 tot 0), bron |
| `m-epbd-tranches` | Eerste tranche implementatie EPBD IV | IPLO | ja | overheid / vernieuwend | onbekend | onbekend |
| `m-gl-wijkaanpak` | Wijkaanpak verduurzaming gebouwde omgeving, 0,4 miljard in 2030 (GroenLinks-PvdA) | GroenLinks-PvdA, fractie PRO | nee | overheid / vernieuwend | 400 (400 tot 400) | 400 (400 tot 400), bron |
| `m-gl-huurkorting` | Huurkorting als een huurwoning de labelnorm mist (GroenLinks-PvdA) | GroenLinks-PvdA, fractie PRO | nee | overheid / vernieuwend | 8 (4 tot 16) | 8 (4 tot 16), geschat |
| `m-gl-label-c` | Huurwoningen minimaal label C in 2032 en isolatiestandaard in 2034 (GroenLinks-PvdA) | GroenLinks-PvdA, fractie PRO | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-gl-waterzijdig` | Waterzijdig inregelen van warmte-installaties bij vervanging of onderhoud (GroenLinks-PvdA) | GroenLinks-PvdA, fractie PRO | nee | midden / behoudend | onbekend | onbekend |
| `m-d66-batterijen` | Middelen zodat zonnestroom meer zelf wordt gebruikt, waaronder thuisbatterijen (D66) | D66 | nee | midden / vernieuwend | 400 (400 tot 400) | 400 (400 tot 400), bron |
| `m-d66-label-2028` | Labels E, F en G bij huur uit in 2028, C en D in 2040 (D66) | D66 | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-d66-dak-zon` | Verplichte zonne-energiesystemen op geschikte daken (D66) | D66 | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-cda-gebouwde` | Taakstellend 0,5 miljard voor verduurzaming gebouwde omgeving (CDA) | CDA | nee | overheid / behoudend | 500 (500 tot 500) | 500 (500 tot 500), bron |
| `m-cu-nip` | Uitbreiding Nationaal Isolatieprogramma, 0,2 miljard in 2030 (ChristenUnie) | ChristenUnie | nee | overheid / behoudend | 200 (200 tot 200) | 200 (200 tot 200), bron |
| `m-cu-huur-d` | Huurlabels: E, F en G uit in 2028, label D uit in 2030 (ChristenUnie) | ChristenUnie | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-cu-koop-label` | Koopwoningen na verhuizing beter dan label G, later F en E (ChristenUnie) | ChristenUnie; Ontwerpbesluit, context koop | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-cu-warmtenetten` | Extra energie-infrastructuur, waaronder warmtenetten, 0,2 miljard in 2030 (ChristenUnie) | ChristenUnie | nee | overheid / vernieuwend | 200 (200 tot 200) | 200 (200 tot 200), bron |
| `m-volt-renovatie` | CO2-neutraal bij renovatie vanaf 2035 (Volt) | Volt | nee | overheid / vernieuwend | onbekend | onbekend |
| `m-sp-isolatie` | 1,5 miljoen slecht geïsoleerde woningen aanpakken tot 2030 (SP) | SP | nee | overheid / vernieuwend | onbekend | 4100 (2050 tot 8200), geschat |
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

## 4. Pakketten

Negen pakketten, omdat er meer dan 20 maatregelen zijn. Maatregelen met kostenstatus onbekend blijven op hun plek in het huidige beleid en veranderen de kostenkeuze niet.

- `p-huidig` (Huidig en aangekondigd beleid, 18 maatregelen). Alle maatregelen met onderdeelHuidigBeleid. Subsidies niet optellen bij de private netto-investering van m-label-efg voor het deel dat het ontwerpbesluit op 25 procent subsidie raamt. Het Isolatieoffensief heeft geen eigen bedrag naast deze posten.
- `p-subsidie-zwaarder` (Huidig beleid plus extra publiek geld, 23 maatregelen). Extra enveloppen boven op de begroting. D66-batterijen en de CU-infrapost overlappen met klimaat-energie. Niet dezelfde euro daar nog eens scoren.
- `p-strengere-normen` (Huidig beleid plus strengere prestatie-eisen, 22 maatregelen). De kabinetsnorm label D is vervangen door de strengere partijvarianten, niet ernaast gezet. De hybride norm blijft. Kosten van de strengere normen zijn deels onbekend.
- `p-sociaal` (Volume-aanpak en huurkoppeling, 22 maatregelen). De SP-investering overlapt met ISDE, SVOH en de CU-uitbreiding. In een pakket de gedeelde woningen een keer tellen. De huurverlaging is een overdracht.
- `p-groen` (Energieneutrale voorraad en daken, 22 maatregelen). PvdD 2030 is een andere prestatie dan label D. Kosten onbekend. De wijkaanpak is de geprijsde publieke poot.
- `p-markt-vrijwillig` (Subsidies en leningen, zonder ketelnorm, 18 maatregelen). De hybride norm gaat eruit. De labelnorm voor huur blijft. Lease is een onderzoeksvariant zonder bedrag.
- `p-geen-plicht` (Geen ketelverplichting, fondsen ombuigen waar het woningdeel onbekend is, 24 maatregelen). Normen eruit. De afwijzingen van de norm niet stapelen als drie aparte kosten. De fondsombuigingen hebben een onbekend woningdeel en verschuiven de pakketkeuze daarom niet (H11.46).
- `p-publieke-warmte` (Huidig beleid plus overname van drie warmtebedrijven, 18 maatregelen). De kabinetsdeelneming binnen bestaande kaders is vervangen door de SP-overname. Niet allebei.
- `p-prijsprikkel` (Huidig beleid plus huurkorting en waterzijdig inregelen, 21 maatregelen). Twee huurprijsvarianten niet allebei uitvoeren. De uitvoering een keer. De prestatie-eis blijft de kabinetsnorm.

## 5. Steelman

Zes stromingen, sterkste argumentatie uit de geopende voorstellen. Geen oordeel over effecten.

**sociaaldemocratisch.** De voorraad wordt alleen op tijd zuiniger als de overheid slechte woningen zelf laat aanpakken en de huur van een slecht label omlaag gaat zonder dat de huurder de procedure hoeft te voeren. De SP noemt 1,5 miljoen woningen tot 2030 en een automatische huurverlaging. GroenLinks-PvdA legt er een wijkaanpak van 0,4 miljard in 2030 naast en een huurkorting als de norm niet gehaald wordt.
**groen.** De voorraad hoort in 2030 energieneutraal te zijn, met daken die stroom leveren en een huur die pas stijgt nadat er geïsoleerd is. De raad voor de leefomgeving voegt toe dat subsidie niet genoeg is: wie kan meedoen, moet dat ook doen, via normering en beprijzing.
**sociaal-liberaal.** Norm en subsidie samen. Labels E, F en G bij huur gaan eruit, hybride pompen worden de standaard waar geen warmtenet komt, en er komt geld zodat zonnestroom vaker in huis blijft, bijvoorbeeld met een thuisbatterij.
**christendemocratisch.** De plicht om bij ketelvervanging een hybride pomp te plaatsen hoort samen met geld: een half miljard in het klimaatfonds voor de gebouwde omgeving, een groter isolatieprogramma, en bij koop een plicht die ingaat na verhuizing, niet op een willekeurige dag voor elke bewoner.
**conservatief-liberaal.** Mensen helpen de rekening omlaag te brengen door isolatie en een warmtepomp te stimuleren, en onderzoeken of isolatie of panelen via de energierekening kunnen worden afbetaald. Geen apart begrotingsbedrag boven op het basispad. De energiebelastingverlaging in hetzelfde programma hoort bij de rekening, niet bij deze voorraadpost.
**nationaal-conservatief.** Geen verplichte warmtepomp en niet verplicht van het gas. Het klimaatfonds gaat omlaag of eruit. Duitsland laat sinds 2026 de vaste eis van 65 procent hernieuwbare warmte vallen en laat gas- en olieketels toe. De woningvoorraad blijft verwarmbaar zonder een voorgeschreven apparaat.

## 6. Overlap

Zelfde instrument, ander ID:

- Betaalbaarheid huur `m-huurverlaging-slecht-label` overlapt met `m-gl-huurkorting`, `m-sp-huur-automatisch` en `m-pvdd-huur-na-isolatie`. DENK noemt een huurstop. De koppeling met isolatie is in de tekstlaag niet als doorlopende zin citeerbaar en is daarom niet als feit geboekt.
- Woningbouw `m-cu-biobased` is niet opnieuw opgenomen. Biobased isolatiemateriaal blijft bij dat subthema.
- Woningbouw `m-netcongestie` overlapt met de slimme aansturing in `m-hybride-norm`. Nieuwbouwnet en bestaande voorraad blijven gescheiden.
- Klimaat-energie heeft nog geen inventaris. `broeikasgas-index` (co2-reductie) krijgt dezelfde huishoudtonnen niet nog eens. `energierekening` overlapt met `m-energiearmoede-gemeenten`. De energiebelastingverlaging van de VVD is daar niet geboekt. `energietransitie` overlapt met `m-saldering-einde`, `m-d66-dak-zon` en `m-d66-batterijen`. `netcongestie` overlapt met `m-hybride-norm`, `m-d66-batterijen` en het elektriciteitsdeel van `m-cu-warmtenetten`.

In één pakket niet dubbel tellen: de 25 procent subsidie uit het ontwerpbesluit zit al in SVOH en ISDE. Gedeelde woningen van de SP-aanpak, de CU-uitbreiding en de bestaande subsidies een keer. Twee huurprijsvarianten of twee warmtebedrijfvarianten niet allebei. Twee zinnen die allebei alleen de afwezigheid van een warmtepompplicht zijn, een keer.

## 7. Wat ontbreekt

- Prijs en vervangingsvolume van de hybride norm. ISDE is een subsidie, geen kostprijs.
- Woningdeel van de fondsombuigingen van PVV, BBB (0,7 miljard in 2030), JA21 (0,8 miljard en een bredere subsidiekorting) en van de FvD-zin die verduurzaming van de voorraad afwijst. Het hele fonds is niet als woningpost geboekt.
- Afgerond IBO-rapport met geprijsde opties. Alleen de taakopdracht van 14 november 2025 is geopend (`m-ibo-loopt`).
- Advies van de Raad van State over het EFG-besluit. Het nieuwsbericht zegt dat dit advies na de voorhang komt. Geen RvS-stuk geopend.
- Eurobedrag voor de EPBD-tranches na de labelnorm, voor label C in 2032, voor de D66-variant 2028, voor de CU-stappen bij koop, en voor een energieneutrale voorraad in 2030.
- Aandeel gift in het Warmtefonds. Splitsing van NPLV en van de energiearmoederegeling naar isolatie.
- Jaarlijks aantal kooptransacties voor de CU-verhuisplicht. Het ontwerpbesluit noemt 19,5 procent EFG van 4,6 miljoen koopwoningen, geen transactieaantal.
- 2035-jaarbedrag van de CU-uitbreiding van het isolatieprogramma. Geboekt is het genoemde bedrag van 0,2 miljard in 2030.
- Aankoopprijs van Eneco, Vattenfall en Ennatuurlijk.
- Kamerbrief bij het hybride nieuwsbericht is niet apart opgehaald. Het nieuwsbericht en het coalitieakkoord zijn wel geopend.
- Programma's van D66, GroenLinks-PvdA, CDA, ChristenUnie, SGP, Volt, JA21 en BBB niet als eigen PDF geciteerd. BBB-PDF is wel gedownload, niet als tekstlaag gebruikt. Citaten van die partijen komen uit KiK of het coalitieakkoord.

Partijen op de peildatum: D66 (26), VVD (22), PRO (20), PVV (19), CDA (18), JA21 (9), Forum voor Democratie (7), Groep-Markuszower (7), BBB (3), ChristenUnie (3), DENK (3), Partij voor de Dieren (3), SGP (3), SP (3), 50PLUS (2), Groep-Keijzer (1), Volt (1).
