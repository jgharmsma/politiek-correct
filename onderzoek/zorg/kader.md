# Kader Zorg (versie 1)

Peildatum: 2026-10-31. Bronnen gecontroleerd: 2026-10-31. Status: concept.
Methode: `docs/methodiek.md` v1.1, hoofdstuk 4 en 5.4, met de besluiten in H11 punten 11 tot en met 19 (v1.2-concept). Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (ZRG-001 t/m ZRG-018).

## Samenvatting volledigheid

| Subthema | Volledigheid | Wat er ligt |
|---|---|---|
| `toegankelijkheid-wachttijden` | uitgewerkt | Drie Eurostat-indicatoren 2025 met P10/P90 en P25/P75 (EU-27), richting uit de zorgplicht, standaardtrend 2030 en 2035. Kosten-subdoel leeg (rekenmodel). Verzekeringsplicht is context zonder meting. |
| `kosten-eigen-risico` | uitgewerkt | Twee Eurostat-indicatoren (reden te duur) met schaal en basislijn. Hoogte eigen risico is context: 385 euro in 2026 volgens Rijksoverheid, zonder schaal. Kosten-subdoel leeg. |
| `ggz` | kennislacune | Subdoelen benoemd, geen waarden, geen schaal, geen basislijn (KL-ZRG-001). |
| `ouderenzorg` | kennislacune | Subdoelen benoemd, geen waarden (KL-ZRG-002). |
| `preventie` | kennislacune | Subdoelen benoemd, geen waarden en geen richtingsbron (KL-ZRG-003). |

De startlijst uit methodiek H3 is aangehouden. Niets samengevoegd: ggz, ouderenzorg en preventie meten andere populaties dan de Eurostat-vraag over medisch onderzoek.

Subdoelen: 21. Bronnen: 18. Alle subthema's hebben `status: concept`.

## 1. Schaal en basislijn

P10, P25, P75 en P90 zijn percentielen van de 27 lidstaten in 2025, met lineaire interpolatie (positie = (n-1) x p, Excel PERCENTILE.INC). `p10` is het kleinste getal. Bij `lager-beter` hoort 100 bij `p10`. Dat omkeren doet het rekenmodel.

In 2025 heeft Luxemburg op deze reeksen een breukvlag en Litouwen de vlag voorlopig. Beide landen tellen mee. n=27. De landenwaarden staan in paragraaf 6.

Geen planbureauprognose geopend voor deze indicatoren. De basislijn is de standaardtrend: kleinste kwadraten over 2016-2025, start op de waarde van 2025, band van geen verandering tot helling x 1,5 (methodiek 4.3 en H11.11). Nederland heeft in die tien jaren geen breukvlag. De begrenzing van het midden op het gemeten bereik (H11.16) geldt bij een reeksbreuk. Hier blijft het midden de gewone trend. Waarden in de basislijn zijn afgerond op twee decimalen, fijner dan de publicatie in tienden, zodat de band zichtbaar blijft.

Het kosten-subdoel heeft geen waarde en geen schaal (H11.1). Noemer: 8.474.674 particuliere huishoudens op 1 januari 2026 (ZRG-015).

## 2. Toegankelijkheid en wachttijden

Uitgewerkt. Definities zijn niet voorlopig. Status blijft concept tot de toetser goedkeurt.

De indicator is zelfgerapporteerde onvervulde behoefte aan medisch onderzoek in de afgelopen 12 maanden, personen van 16 jaar of ouder (ZRG-007). Tandheelkunde valt erbuiten. Eurostat bundelt drie toegangsredenen: te duur, wachtlijst, te ver. Per persoon telt één hoofdreden.

1. **onvervuld-laag-inkomen** (verdeling). Eerste kwintiel, drie redenen samen. NL 2025: 1,3%. EU-27: P10 0,72, P25 1,3, P75 4,8, P90 9,26. NL ligt op P25. Reeks 2016-2025: 0,3 / 0,2 / 0,6 / 0,7 / 0,7 / 0,5 / 0,3 / 0,3 / 1,6 / 1,3. Helling +0,096 procentpunt per jaar. Basislijn 2030: 1,78 (1,3 tot 2,02). Basislijn 2035: 2,26 (1,3 tot 2,75). De sprong in 2024 trekt de helling omhoog (KL-ZRG-009).
2. **onvervuld-totaal** (doel). Zelfde redenen, hele populatie 16+. NL 2025: 0,5%. P10 0,42, P25 1,0, P75 3,05, P90 7,64. NL zit vlak bij P10. Basislijn 2030: 0,70 (0,5 tot 0,80). Basislijn 2035: 0,91 (0,5 tot 1,11).
3. **onvervuld-wachttijd** (doel). Alleen hoofdreden wachtlijst, hele populatie. NL 2025: 0,2%. P10 0,1, P25 0,55, P75 2,15, P90 3,72. In het eerste kwintiel is dat aandeel 0,6% (ZRG-004). Dat is geen zesde subdoel. 2017 is 0,0 met vlag n (not significant) en blijft in de reeks. Basislijn 2030: 0,32 (0,2 tot 0,37). Basislijn 2035: 0,43 (0,2 tot 0,55).
4. **netto-budgettaire-last** (kosten). Rekenmodel, H11.1.
5. **verzekeringsplicht** (context). Geen meting. De richting van een verplichte basisverzekering is omstreden (H11.14). Geen D5 op dit subdoel.

Richting lager-beter: de NZa-beleidsregel (ZRG-008, geldend vanaf 5 september 2026) noemt tijdige toegang een pijler van de Zorgverzekeringswet. De geconsolideerde wettekst van artikel 11 is in deze run niet geopend.

Het Eurostat-kwintiel is het kwintiel van het gestandaardiseerd inkomen van personen van 16 jaar of ouder. H11.18 is het kwintiel van het besteedbaar huishoudinkomen. Dat zijn verschillende groepen (KL-ZRG-010).

Wisselt iemand van hoofdreden, of schuift de samenstelling van het kwintiel, dan verandert het percentage zonder dat vaststaat dat dezelfde mensen de zorg kregen of misten.

Geen politiek doel in deze eenheid. De Treeknormen zijn termijnen in weken (ZRG-008, artikel 4). Zie KL-ZRG-006.

## 3. Kosten en eigen risico

Uitgewerkt voor de uitkomst "zorg niet gekregen omdat die te duur was". Het bedrag van het eigen risico telt niet mee in de score.

1. **onvervuld-te-duur-laag-inkomen** (verdeling). Hoofdreden te duur, eerste kwintiel. NL 2025: 0,5%. P10 0,16, P25 0,3, P75 1,85, P90 4,26. Vlag n in 2017, 2022 en 2023. Basislijn 2030: 0,65 (0,5 tot 0,72). Basislijn 2035: 0,79 (0,5 tot 0,94).
2. **onvervuld-te-duur-totaal** (doel). Hoofdreden te duur, hele populatie 16+. NL 2025: 0,3%. P10 0,1, P25 0,2, P75 0,75, P90 1,94. Basislijn 2030: 0,40 (0,3 tot 0,45). Basislijn 2035: 0,50 (0,3 tot 0,60).
3. **hoogte-eigen-risico** (context). Rijksoverheid: het verplichte eigen risico voor 2026 en in 2027 is 385 euro (ZRG-009). Dat is een informatiepagina. De vaststellende wetsbepaling is niet geopend (KL-ZRG-004). De NZa-beleidsregel zegt dat de zorgplicht geldt voor zorg waarop de verzekerde aanspraak heeft, verminderd met eigen bijdrage en eigen risico. Daaruit volgt geen richting voor de hoogte. Geen schaal, geen basislijn 2030/2035, geen D5.
4. **netto-budgettaire-last** (kosten). Rekenmodel, H11.1.

Overlap met toegankelijkheid: de reden te duur zit in de gebundelde indicator. Scoringsruns zetten een overlapfactor (KL-ZRG-005).

## 4. Ggz, ouderenzorg, preventie

Deze drie subthema's blijven concept met voorlopige definities (H11.17). Er is geen waarde, geen EU-schaal en geen basislijn ingevuld. Elk heeft een verdelingsindicator, een doelindicator, het verplichte kosten-subdoel en een context-item voor een gebod waarvan de richting omstreden is (verplichte ggz, leveringsvorm thuis of instelling, vaccinatieplicht). Voor ggz en ouderenzorg steunt de richting lager-beter voor wachten op dezelfde zorgplicht (ZRG-008). Voor preventie is in deze run geen richtingsbron geopend, dus de richting blijft leeg.

## 5. Groepsindeling en inkomen

Dimensie leeftijd. Peiljaar 1 januari 2024, omdat de armoedetabel 2024 voorlopig is en 2025 nog niet in die tabel staat (ZRG-013: cijfers 2024 zijn voorlopig, nieuwe cijfers verwacht in december 2026). Totale bevolking: 17.942.942 (ZRG-010).

De negen leeftijdsgroepen zijn personen in particuliere huishoudens met waargenomen inkomen (86127NED, kenmerk T009002, eenheid x 1.000). Samen 17.507.300. Institutionele huishoudens: 289.000 (eenheid x 1.000, ZRG-011). Restgroep: 146.642. Som: 17.942.942.

| Groep | Personen | Onder de armoedegrens | Kwetsbaar |
|---|---|---|---|
| 0 tot 15 jaar | 2.684.300 | 2,9% | nee |
| 15 tot 25 jaar | 2.123.400 | 4,6% | nee |
| 25 tot 35 jaar | 2.308.700 | 4,4% | nee |
| 35 tot 45 jaar | 2.165.200 | 3,5% | nee |
| 45 tot 55 jaar | 2.260.800 | 3,1% | nee |
| 55 tot 65 jaar | 2.433.300 | 3,1% | nee |
| 65 tot 75 jaar | 1.942.500 | 1,7% | nee |
| 75 tot 85 jaar | 1.248.000 | 1,4% | nee |
| 85 jaar of ouder | 341.100 | 1,5% | nee |
| institutioneel | 289.000 | onbekend | nee, criterium niet toetsbaar |
| overig | 146.642 | onbekend | nee, criterium niet toetsbaar |

Geen leeftijdsgroep haalt de helft onder de CBS-armoedegrens (H11.13). Studentenhuishoudens zitten in het totaal van de leeftijdsgroep en zijn niet als arm of niet-arm geteld (ZRG-013). De aanname dat institutionele bewoners buiten 86127NED vallen, is niet geverifieerd (KL-ZRG-008).

Inkomensgroepen naast leeftijd (H11.18), 2024, besteedbaar huishoudinkomen (ZRG-018). Elke gepubliceerde 10%-groep telt 826,2 duizend huishoudens (ZRG-016, ZRG-017). Laag 1.652.400, midden 4.957.200, hoog 1.652.400. De totaalregel is 8.262.200. Tien keer 826,2 duizend is 8.262,0 duizend. Het verschil van 200 huishoudens komt door afronding op één decimaal. De kwintielen gebruiken de gepubliceerde groepsgrootte. De harde regel 6.2.1 geldt voor laag. Dit is een andere groep dan het Eurostat-kwintiel.

## 6. EU-27 in 2025

Bron: Eurostat hlth_silc_08, bijgewerkt 2026-10-20, sex=T, age=Y_GE16, unit=PC. vlag b = breuk, vlag p = voorlopig.

- **Drie redenen, eerste kwintiel (ZRG-001):** MT 0,3, CY 0,4, CZ 0,6, SK 0,8, LU 1,2 b, DE 1,3, HU 1,3, NL 1,3, ES 1,6, AT 1,8, BG 2,1, BE 2,5, IE 2,9, SE 3,0, SI 3,3, HR 3,4, PL 3,7, PT 4,2, IT 4,4, DK 4,7, LT 4,9 p, FR 5,8, RO 6,0, EE 8,3, FI 10,7, LV 13,5, EL 18,9.
- **Drie redenen, totaal (ZRG-002):** CY 0,1, MT 0,1, CZ 0,3, NL 0,5, BE 0,9, AT 0,9, BG 1,0, DE 1,0, LU 1,1 b, SK 1,1, HR 1,4, HU 1,4, ES 1,6, SE 2,1, IT 2,5, PT 2,5, IE 2,7, DK 2,9, PL 2,9, RO 2,9, SI 3,2, LT 3,3 p, FR 3,7, LV 7,6, EE 7,7, FI 7,8, EL 11,5.
- **Wachtlijst, totaal (ZRG-003):** BG 0,0, CY 0,0, BE 0,1, MT 0,1, CZ 0,2, NL 0,2, HR 0,5, AT 0,6, RO 0,6, DE 0,8, IT 0,9, LU 0,9 b, SK 1,0, HU 1,1, FR 1,4, ES 1,5, PT 1,5, SE 1,7, EL 2,0, IE 2,1, PL 2,2, DK 2,3, LT 2,9 p, SI 3,0, LV 4,8, EE 6,9, FI 7,3.
- **Te duur, eerste kwintiel (ZRG-005):** CZ 0,0, MT 0,0, SK 0,1, LT 0,2 p, SI 0,2, DE 0,3, ES 0,3, CY 0,3, HR 0,4, HU 0,5, NL 0,5, DK 0,7, LU 0,7 b, AT 0,8, IE 0,9, PL 1,0, FI 1,0, SE 1,1, EE 1,3, BG 1,8, PT 1,9, BE 2,3, IT 3,0, FR 3,9, RO 4,8, LV 6,2, EL 14,5.
- **Te duur, totaal (ZRG-006):** CZ 0,0, MT 0,0, CY 0,1, SK 0,1, DE 0,2, ES 0,2, HR 0,2, LT 0,2 p, SI 0,2, LU 0,3 b, HU 0,3, NL 0,3, AT 0,3, SE 0,3, DK 0,4, FI 0,4, EE 0,5, PL 0,5, IE 0,6, BG 0,7, BE 0,8, PT 1,0, IT 1,6, FR 1,9, RO 2,0, LV 2,5, EL 8,8.

## 7. Kennislacunes

De volledige tekst staat in `kader.json` (KL-ZRG-001 t/m KL-ZRG-010).

- KL-ZRG-001 tot en met 003: ggz, ouderenzorg en preventie zijn niet gemeten.
- KL-ZRG-004: eigen risico 385 euro komt van de informatiepagina, niet uit de wettekst. Geen pad naar 2030.
- KL-ZRG-005: overlap tussen de gebundelde behoefte en de reden te duur, en binnen toegankelijkheid tussen totaal, kwintiel en wachtlijst.
- KL-ZRG-006: Treeknorm is een andere eenheid dan het percentage.
- KL-ZRG-007: geen vrijheid-indicator met breed gedragen richting, geen aantal onverzekerden.
- KL-ZRG-008: overlap institutioneel en armoedepopulatie niet geverifieerd.
- KL-ZRG-009: trend is gevoelig voor 2024-2025 en voor vlag n. Geen planbureauprognose.
- KL-ZRG-010: Eurostat-kwintiel en H11.18 zijn verschillende groepen.
