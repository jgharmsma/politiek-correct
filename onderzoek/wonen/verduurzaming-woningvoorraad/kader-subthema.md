# Verduurzaming woningvoorraad (kader, concept)

Peildatum: 2026-10-31. Status: concept. Dit bestand hoort bij `kader-subthema.json` en `bronnen-kader.json` (WON-1201 tot en met WON-1221). `onderzoek/wonen/kader.json` is niet gewijzigd.

Methode: `docs/methodiek.md` v1.6, hoofdstuk 4 en hoofdstuk 11 punten 1 tot en met 46. Formaat: `onderzoek/README.md`.

## 1. Verkenning van het debat

De kern is of de bestaande woningvoorraad snel genoeg zuiniger wordt. Daaromheen staan vier discussies: de energieprestatie van woningen (labels, isolatie), de norm voor huurwoningen, de energiearmoede, en het tempo tegenover het klimaatdoel voor de gebouwde omgeving. Subsidies (ISDE, SVOH, SVVE, lokale isolatie) zijn het middel. De uitkomst is lagere directe uitstoot en een woning die mensen met een laag inkomen warm kunnen houden.

**Uitstoot.** De klimaatsector gebouwde omgeving is huishoudens plus diensten (WON-1212, WON-1215). In 2025 is de uitstoot 16,3 megaton CO2-equivalent, voorlopig en niet voor het weer gecorrigeerd (WON-1213, WON-1215). Ongeveer 70 procent van het aardgas in die sector gaat naar huishoudens. De CO2 komt nagenoeg volledig uit aardgas. Stroom en stadswarmte tellen bij de sector waar ze worden opgewekt, niet hier.

Het deel particulier huishouden (SBI T) is 11,8 megaton in 2025, eveneens voorlopig (WON-1208, WON-1211). Dat is de woningkant. 11,8 van 16,3 is 72 procent.

Het sectordoel dat PBL rapporteert is 13,2 megaton voor de hele gebouwde omgeving in 2030, 56 procent onder 1990. Het basispad komt op 14,3 megaton, band 11,7 tot 16,6. De kans dat het doel wordt gehaald is circa 25 procent. PBL noemt dat onwaarschijnlijk (WON-1215). De brief die 13,2 vaststelt is in deze run niet geopend (KL-WON-1209). De Klimaatwet noemt de nationale netto-uitstoot en 55 procent in 2030, niet de woningen (WON-1217). De woorden woning en gebouw komen in die geldende tekst niet voor.

De EPBD IV heeft als doel een emissievrije gebouwenvoorraad in 2050 (WON-1216). Dat draagt de richting lager voor de uitstoot van gebouwen. Het noemt de CBS-reeks niet, dus de soort is consensus en niet wet (H11.25).

**Tempo en middelen.** De KEV schrijft dat de daling tot 2030 vooral uit warmtepompen en na-isolatie komt, en dat een deel van de gasbesparing van 2022-2023 gedragsverandering was, niet investering. Het ISDE-budget in het basispad is 2,2 miljard euro voor 2026 tot en met 2030. Voor Groningen en Noord-Drenthe staat 1,65 miljard. Dat zijn budgetten, geen uitkomst. Het aardgas van huishoudens gaat in het basispad van 196 petajoule in 2025 naar 184 (152 tot 218) in 2030.

**Labels en normen.** Het CLO: eind 2024 had ruim 5 miljoen van bijna 8,3 miljoen woningen een geldig label. Het aandeel E, F en G onder die labels daalde van 25 procent in 2010 naar minder dan 14 procent in 2024. 3,2 miljoen woningen hebben geen geldig label. Het cijfer is niet representatief voor de voorraad (WON-1218). Een label is een middel (H11.24).

Voorgenomen beleid: huurwoningen met label E, F of G uiterlijk 1 januari 2029 naar minimaal D. De KEV noemt handhaving en naleving door particuliere verhuurders onzeker. Corporaties spraken af dat E-, F- en G-labels uiterlijk in 2028 weg zijn. Begin 2026 concludeerde een doorrekening dat die afspraken niet meer haalbaar zijn, omdat de investeringsruimte daalde en de opgave steeg (WON-1215). Drie populaties: alle gelabelde woningen, alle huurwoningen, alleen corporaties.

**Energiearmoede.** Onder mensen met een inkomen onder 60 procent van de mediaan kan 21,3 procent de woning in 2025 niet voldoende warm houden (WON-1201). In 2016 was dat 7,9 procent, met een reeksbreukvlag, en in 2023 21,6 procent (WON-1203, WON-1204). De Energiewet neemt als uitgangspunt dat energiearmoede wordt tegengegaan en spreekt van terugdringen (WON-1206). De wet noemt deze Eurostat-vraag niet. De EPAH-leaflet van de Commissie noemt de indicator een zelfbeoordeling van de energiearmoedesituatie (WON-1207).

**Afbakening Klimaat en energie.** De betalingsachterstand op de energierekening is het subthema energierekening in dat thema. Die indicator komt hier niet terug. De nationale broeikasgasindex ook niet. Wat hier telt is de directe uitstoot van huishoudens en het warm kunnen houden van de woning. Dezelfde tonnen horen niet in beide thema's nog eens te scoren. Stroom voor een warmtepomp zit in de elektriciteitssector, niet in de huishoudreeks (KL-WON-1213).

**Groepen.** De indeling in `kader.json` blijft. Bewoners van een slecht geïsoleerde woning vallen in een bestaande woongroep. Een eigen groep zou mensen dubbel tellen (KL-WON-1212).

## 2. Wat kaderversie 1 afkeurde, en hoe het nu staat

Drie toetsrondes, daarna niet gepubliceerd.

Ronde 1 (`e0175ed`): vier subdoelen waren voorlopig, waaronder de administratieve lasten. De basislijn van warm wonen (30,0 en 38,8) lag boven de schaal en was niet begrensd. Het EFG-doel van 0 gold alleen corporaties, terwijl de indicator de hele voorraad zou meten. De richtingsoort parlement klopte niet bij een afspraak van Rijk, Aedes, VNG en Woonbond.

Ronde 2 (`41c2c20`): het subthema bleef concept. De begrenzing van de warmtetrend was nog de vraag aan de eigenaar. `efg-labels.politiekDoel.soort` was kabinet terwijl de onderbouwing consensus zei. `co2-woningen` had soort wet zonder bron.

Ronde 3 (`fef5ece`), blokkerend punt 3: de lastenindicator had geen definitie en geen eenheid. CO2 en labels waren terecht context, waardoor alleen warm wonen meetelde en het klimaateffect alleen een neveneffect was, terwijl de kosten volledig meetelden. De richting van warm wonen steunde op een zin die de indicator beschrijft, niet op een bron die lager-beter draagt.

Deze versie:

- De lastenindicator heeft een definitie en de eenheid euro per jaar. Een bedrag is niet gevonden. Schaal null, kennislacune. Geen tekst "voorlopig" of "nog vast te stellen".
- De directe huishouduitstoot telt mee, met schaal en basislijn. Het klimaateffect is daarmee een subdoel, niet alleen een neveneffect.
- De richting van warm wonen steunt op artikel 1.7 van de Energiewet (tegengegaan, terugdringen) en op de EPAH-leaflet die de indicator aan energiearmoede koppelt. Soort consensus. De wet noemt de indicator niet, dus geen soort wet.
- De warmtetrend is begrensd: midden 21,6, de hoogste meting. De band loopt tot helling maal 1,5.
- EFG blijft een middel, zonder puntwaarde en zonder doel 0 op de verkeerde populatie. De norm van 2029 en de corporatieafspraak van 2028 staan in de toelichting, uit elkaar.
- De uitstootrichting is niet soort wet. De Klimaatwet noemt de nationale netto-uitstoot. De richting komt uit het doel van een emissievrije gebouwenvoorraad.

## 3. Gekozen subdoelen

Meetellend zijn er twee. Dat is het minimum van H11.38. Kosten, context en subdoelen zonder schaal tellen niet mee voor die grens.

| Id | Rol | Telt mee | Waarom |
|---|---|---|---|
| `warm-wonen-lage-inkomens` | verdeling | ja | EU-27-schaal. Onderkant bij lage inkomens. D1. |
| `uitstoot-huishoudens` | doel | ja | Nederlandse schaal, 25 jaren. Directe uitstoot van huishoudens. D7. |
| `uitstoot-gebouwde-omgeving` | context | nee | Officieel tempo en sectordoel 13,2. Bevat de huishoudens. H11.33. |
| `efg-labels` | context | nee | Middel. Niet representatief voor de voorraad. |
| `administratieve-lasten-verduurzaming` | vrijheid | nee | Verplichte vrijheid-indicator. Geen meting. |
| `maatschappelijke-kosten` | kosten | nee, wel in de pakketkeuze | Methodiek 4.4 en H11.1. |

De scorebare kern is dus: kunnen mensen met een laag inkomen de woning warm houden, en daalt de directe uitstoot van huishoudens. Labels, de huurnorm, het sectordoel van 13,2 en de subsidies staan in het kader en tellen niet als score. Het sectordoel telt niet mee omdat het een breder totaal is dan de woningen.

## 4. Rekenregels

Percentielen: lineaire interpolatie, positie = (n - 1) x p, zoals Excel PERCENTILE.INC. In de JSON is p10 het kleinste getal. Bij lager-beter geeft het rekenmodel 100 bij p10.

**Warmte, onder 60 procent mediaan, 2025, 27 landen** (WON-1202). Laag naar hoog: EE 5,7, FI 6,1, PL 7,3, LU 8,7 (vlag b), AT 9,0, SI 10,0, SE 10,1, IE 10,7, MT 10,9, DK 11,7, DE 12,6, CZ 12,8, LV 12,8, BE 13,2, HR 13,7, HU 16,8, IT 20,9, NL 21,3, RO 21,4, FR 23,5, SK 27,0, ES 28,3, PT 30,6, LT 31,6 (vlag p), BG 33,1, CY 34,6, EL 36,1.

P10 = 8,14. P25 = 10,4. P75 = 25,25. P90 = 32,2. NL 21,3 zit tussen P25 en P75. Landen met vlag p of b blijven in de percentielen (KL-WON-1214).

**Standaardtrend warmte, NL 2016-2025** (WON-1205). 7,9 (vlag b) / 7,8 / 6,3 / 11,3 / 8,8 / 7,6 / 14,9 / 21,6 / 19,5 / 21,3. Helling +1,749 per jaar. Gemeten bereik 6,3 tot 21,6. Onbegrensde trend 30,0 (2030) en 38,8 (2035). H11.23 zet het midden op 21,6. H11.27: band 21,3 tot 34,4 in 2030 en 21,3 tot 47,5 in 2035, binnen 0 tot 100. De vlag b staat op het eerste jaar. Zo telde het goedgekeurde huurkader een vlag b aan het begin van 2016-2025 ook als tien metingen.

**Uitstoot huishoudens, megaton, 2001-2025** (WON-1210). 22,6 / 21,8 / 22,3 / 21,3 / 20,5 / 20,7 / 18,5 / 20,9 / 20,8 / 24,1 / 18,8 / 20,1 / 21,3 / 16,0 / 17,0 / 17,7 / 17,2 / 17,1 / 16,5 / 15,7 / 17,9 / 13,4 / 12,0 / 11,8 / 11,8.

P10 = 12,56. P25 = 16,5. P75 = 20,9. P90 = 22,1. NL 2025 is 11,8, onder P10. Getoonde positie 100. Pakketkeuze onbegrensd (H11.15).

Helling 2016-2025: 17,7 / 17,2 / 17,1 / 16,5 / 15,7 / 17,9 / 13,4 / 12,0 / 11,8 / 11,8. Helling -0,748 megaton per jaar. Minimum van dat venster 11,8. Anker 2016: 17,7 (WON-1209).

**Basislijn huishoudens, prognose-verandering.** 11,8 x 184/196 = 11,08, afgerond 11,1 in 2030. Laag: 11,8 x 152/196 = 9,15, afgerond 9,2. Hoog: 11,8 x 218/196 = 13,12, afgerond 13,1. Aanname: de uitstoot beweegt evenredig met het huishoudelijke aardgas (KL-WON-1202). 2035 = 11,08 + 5 x -0,748 = 7,34, afgerond 7,3. Laag: helling maal 1,5, 5,46, afgerond 5,5. Hoog: geen verdere daling na het 2030-midden, 11,1. Dat is breder dan de 2030-band. 11,1 ligt onder het gemeten minimum 11,8. H11.35 laat een prognoseverandering daar. Niet teruggezet.

**Gebouwde omgeving, context.** 2030 is de KEV zelf: 14,3 (11,7 tot 16,6). Helling van de sector 2016-2025 is -1,116 megaton per jaar (25,2 / 24,7 / 24,3 / 23,2 / 21,7 / 24,4 / 19,0 / 17,1 / 16,4 / 16,3). 2035 = 14,3 + 5 x -1,116 = 8,72, afgerond 8,7. Laag 5,9. Hoog 14,3. Methode `prognose+trend` (H11.28). 14,3 ligt onder de recente metingen. Dat mag: het is de KEV van dezelfde grootheid (H11.35).

**Eenheid.** CBS-toelichting noemt miljoen kg voor CO2 op honderdtallen. Het nationale totaal in dezelfde tabel is 144,7 in 2025 (WON-1214) en de gebouwde omgeving is 16,3, het KEV-getal in megaton. De indicator staat daarom in megaton (KL-WON-1204).

**Overlap (H11.33).** 11,8 zit geheel in 16,3. Dat is meer dan de helft. De sector telt niet mee. Warmte en uitstoot meten een ander kenmerk. In 2022-2023 daalde de uitstoot terwijl het aandeel dat de woning niet warm kan houden steeg. Beide blijven daarom staan.

## 5. Groepen, vrijheid, kosten, bovenkant

De groepsindeling van het thema staat in `kader.json` en is hier niet aangepast. Er ontbreekt geen groep die de indeling in precies een deel zou snijden. Wat ontbreekt is een doorsnede naar label of energiearmoede binnen die groepen (KL-WON-1212).

De indicatoren meten bewoners en de uitstoot van huishoudens. Ze meten niet of iemand een verduurzaamde woning kan krijgen (KL-WON-1211, H11.21).

Vrijheid: de labelplicht is een gebod. De richting daarvan is omstreden en is geen vrijheid-indicator. Administratieve lasten bij gelijk blijvende prestatie en uitstoot wel (H11.14), zonder getal (KL-WON-1207). D5 blijft via de vrijheidscheck per maatregel meetellen.

Kosten: maatschappelijke kosten volgens 4.4. Belastingen, premies en toeslagen zijn overdrachten. Noemer 8.474.674 huishoudens (WON-1219). Het ISDE-budget is geen waarde van dit subdoel.

Bovenkant: een aandeel zeer zuinige labels is een middel. Geen subdoel, wel KL-WON-1210.

## 6. Wat volledig is en wat niet

Volledig genoeg om te toetsen: de verkenning, twee meetellende subdoelen, de EU-schaal van de warmte-indicator met percentielen en trend, de Nederlandse schaal van de huishouduitstoot over 25 jaren, de basislijn uit de KEV-gasverandering met benoemde aanname en ruime band, het sectordoel als context, de labels als middel zonder verkeerde populatie, de vrijheid-indicator met eenheid en zonder getal, het kostensubdoel, en de kennislacunes. De drie afkeurpunten van ronde 3 zijn verwerkt.

Niet ingevuld, en ook niet verzonnen: een eurobedrag voor regeldruk, een puntwaarde voor het EFG-aandeel van de hele voorraad, een EU-schaal van de Nederlandse klimaatsector, een KEV-megaton voor alleen huishoudens, de kamerbrief achter 13,2 megaton, en een groep bewoners van slechte labels die de bevolking zonder overlap snijdt.

De getoonde positie van de huishouduitstoot is 100, omdat 11,8 onder de Nederlandse P10 ligt. De pakketkeuze ziet een verdere daling wel. De warmteband tot 47,5 is de methodiekregel na een prijsschok, niet een voorspelling dat het aandeel zo hoog wordt.
