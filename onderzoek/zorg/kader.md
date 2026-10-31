# Kader Zorg (versie 1, herstelronde 1)

Peildatum: 2026-10-31. Bronnen gecontroleerd: 2026-10-31. Status: concept.
Methode: `docs/methodiek.md` v1.2, hoofdstuk 4, 5.4 en H11 punten 1 tot en met 31. Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (ZRG-001 t/m ZRG-031).

## Samenvatting volledigheid

| Subthema | Volledigheid | Wat er ligt |
|---|---|---|
| `toegankelijkheid-wachttijden` | uitgewerkt | Twee meetellende Eurostat-indicatoren (eerste kwintiel en wachtlijstreden) met P10/P90 en P25/P75 (EU-27). Het totaal is context (H11.30). Richting is consensus uit artikel 11 Zvw, niet soort wet (H11.25). Standaardtrend 2030 en 2035, midden begrensd (H11.23). Kosten-subdoel leeg. Verzekeringsplicht is context. |
| `kosten-eigen-risico` | uitgewerkt | Meetellend: reden te duur, eerste kwintiel. Het totaal van die reden is context (H11.30). Hoogte eigen risico is context: 385 euro in 2026 (ZRG-009). Kosten-subdoel leeg. |
| `ggz` | kennislacune | Subdoelen benoemd, geen waarden (KL-ZRG-001). Uitkomstdoel van de wachtindicatoren is D4. |
| `ouderenzorg` | kennislacune | Subdoelen benoemd, geen waarden (KL-ZRG-002). Richting consensus uit de Wlz, niet uit de Zvw. |
| `preventie` | kennislacune | Subdoelen benoemd, geen waarden en geen richting (KL-ZRG-003). `vermijdbare-sterfte` houdt D2. |

De startlijst uit methodiek H3 is aangehouden. Niets samengevoegd: ggz, ouderenzorg en preventie meten andere populaties dan de Eurostat-vraag over medisch onderzoek.

Subdoelen: 21. Bronnen: 31. Alle statussen, ook per subthema, staan op `concept`.

## 1. Schaal en basislijn

P10, P25, P75 en P90 zijn percentielen van de 27 lidstaten in 2025, met lineaire interpolatie (positie = (n-1) x p, Excel PERCENTILE.INC). `p10` is het kleinste getal. Bij `lager-beter` hoort 100 bij `p10`. Dat omkeren doet het rekenmodel.

In 2025 heeft Luxemburg op deze reeksen een breukvlag en Litouwen de vlag voorlopig. Beide landen tellen mee. n=27. De landenwaarden en een op jaar en eenheid gefilterde URL staan in paragraaf 6 (H11.31).

Tien meetjaren, 2016 tot en met 2025 (H11.26). De schaal is EU-27, niet `nl-25jaar`. Geen planbureauprognose voor deze indicator geopend. H11.28 (`prognose+trend`) is daarom niet van toepassing. De basislijn is de standaardtrend: kleinste kwadraten over 2016-2025, start op de waarde van 2025 (H11.11).

**Midden en band (H11.23 en H11.27).** Het midden is de trend, maar niet voorbij de laagste of hoogste waarde in 2016-2025. Dat geldt ook zonder reeksbreuk. De band loopt van geen verandering tot de onbegrensde trend maal 1,5, binnen het fysieke bereik. H11.27 vervangt daarmee de oudere band uit H11.16, waarin de onbegrensde trend zelf de bovenkant was. Elk subdoel heeft een veld `bereik`. Percentages: 0 tot 100. Het eigen risico: 0 tot 1.000.000 euro (technische bovenrand, geen wettelijk maximum). Vermijdbare sterfte: 0 tot 100.000 per 100.000. Kosten-subdoelen: `bereik` null, omdat een netto last negatief kan zijn.

Nederland heeft in die tien jaren geen breukvlag. De sprong in 2024 blijft een open punt (KL-ZRG-009). Waarden in de basislijn zijn afgerond op twee decimalen waar de tweede decimaal niet nul is.

Het kosten-subdoel heeft geen waarde en geen schaal (H11.1). Noemer: 8.474.674 particuliere huishoudens op 1 januari 2026 (ZRG-015).

## 2. Toegankelijkheid en wachttijden

Uitgewerkt. Definities zijn niet voorlopig. Status blijft concept tot de toetser goedkeurt.

Laag 2, in gewone taal: het aandeel volwassenen dat zegt een nodig medisch onderzoek in de afgelopen 12 maanden niet te hebben gekregen. Bij het subdoel wachtlijst is de reden een wachtlijst. Dat is geen wachttijd in weken en geen Treeknorm (KL-ZRG-006).

De indicator is zelfgerapporteerde onvervulde behoefte aan medisch onderzoek, personen van 16 jaar of ouder (ZRG-007). Tandheelkunde valt erbuiten. Eurostat bundelt drie toegangsredenen: te duur, wachtlijst, te ver. Per persoon telt één hoofdreden. Uitkomstdoel is alleen D4. D2 is eraf: dit meet toegang, niet gezondheid (H11.20). Gezondheidseffecten van een maatregel tellen als neveneffect op D2 (H11.6).

1. **onvervuld-laag-inkomen** (verdeling, telt mee). Eerste kwintiel, drie redenen samen. NL 2025: 1,3% (ZRG-021). EU-27: P10 0,72, P25 1,3, P75 4,8, P90 9,26 (ZRG-026). NL ligt op P25. Reeks 2016-2025: 0,3 / 0,2 / 0,6 / 0,7 / 0,7 / 0,5 / 0,3 / 0,3 / 1,6 / 1,3 (ZRG-001). Helling +0,096 procentpunt per jaar. Gemeten bereik 0,2 tot 1,6. Basislijn 2030: 1,6 (1,3 tot 2,02). Basislijn 2035: 1,6 (1,3 tot 2,75). Het midden stopt op 1,6. De sprong in 2024 trekt de helling omhoog (KL-ZRG-009).
2. **onvervuld-totaal** (context, H11.30). Zelfde redenen, hele populatie 16+. Het cijfer bevat de wachtlijstreden en het eerste kwintiel, dus het telt niet mee. NL 2025: 0,5% (ZRG-022). P10 0,42, P25 1,0, P75 3,05, P90 7,64 (ZRG-027). Reeks: 0,2 / 0,1 / 0,2 / 0,2 / 0,2 / 0,2 / 0,2 / 0,3 / 0,6 / 0,5. Gemeten bereik 0,1 tot 0,6. Basislijn 2030: 0,6 (0,5 tot 0,8). Basislijn 2035: 0,6 (0,5 tot 1,11).
3. **onvervuld-wachttijd** (doel, telt mee). Alleen hoofdreden wachtlijst, hele populatie. NL 2025: 0,2% (ZRG-023). P10 0,1, P25 0,55, P75 2,15, P90 3,72 (ZRG-028). In het eerste kwintiel is dat aandeel 0,6% (ZRG-004). Dat is geen zesde subdoel. Reeks: 0,1 / 0,0 (vlag n) / 0,1 / 0,1 / 0,1 / 0,1 / 0,2 / 0,2 / 0,3 / 0,2. Gemeten bereik 0,0 tot 0,3. Basislijn 2030: 0,3 (0,2 tot 0,37). Basislijn 2035: 0,3 (0,2 tot 0,55).
4. **netto-budgettaire-last** (kosten). Rekenmodel, H11.1. `bereik` null.
5. **verzekeringsplicht** (context). Geen meting. De richting van een verplichte basisverzekering is omstreden (H11.14). Geen D5 op dit subdoel.

Richting lager-beter is consensus, niet soort wet (H11.25). Artikel 11 van de Zorgverzekeringswet (ZRG-019, geldend 2026-01-01) geeft recht op de zorg waaraan de verzekerde behoefte heeft. De wet noemt het Eurostat-percentage niet. De NZa-beleidsregel (ZRG-008) noemt tijdige toegang een pijler van de Zvw. Dat is geen wet. Die zin draagt de wachtlijstreden, niet de redenen te duur en te ver.

Het Eurostat-kwintiel is het kwintiel van het gestandaardiseerd inkomen van personen van 16 jaar of ouder. H11.18 is het kwintiel van het besteedbaar huishoudinkomen. Dat zijn verschillende groepen (KL-ZRG-010).

Wisselt iemand van hoofdreden, of schuift de samenstelling van het kwintiel, dan verandert het percentage zonder dat vaststaat dat dezelfde mensen de zorg kregen of misten.

Geen politiek doel in deze eenheid. De Treeknormen zijn termijnen in weken (ZRG-008). Zie KL-ZRG-006.

H11.24: de indicator is de uitkomst (zorg niet gekregen), niet het aandeel van een middel. H11.21: de vraag gaat over wie de zorg niet kreeg, niet alleen over wie al in behandeling is.

## 3. Kosten en eigen risico

Uitgewerkt voor de uitkomst "zorg niet gekregen omdat die te duur was". Het bedrag van het eigen risico telt niet mee in de score. Uitkomstdoel van de Eurostat-indicator is alleen D4 (H11.20).

1. **onvervuld-te-duur-laag-inkomen** (verdeling, telt mee). Hoofdreden te duur, eerste kwintiel. NL 2025: 0,5% (ZRG-024). P10 0,16, P25 0,3, P75 1,85, P90 4,26 (ZRG-029). Reeks: 0,2 / 0,0 (vlag n) / 0,3 / 0,3 / 0,5 / 0,1 / 0,0 (vlag n) / 0,0 (vlag n) / 0,7 / 0,5. Gemeten bereik 0,0 tot 0,7. Basislijn 2030: 0,65 (0,5 tot 0,72). Basislijn 2035: 0,7 (0,5 tot 0,94). Alleen 2035 ligt boven het gemeten maximum en is daarom op 0,7 gezet.
2. **onvervuld-te-duur-totaal** (context, H11.30). Hoofdreden te duur, hele populatie 16+. Dit totaal bevat het eerste kwintiel en telt niet mee. NL 2025: 0,3% (ZRG-025). P10 0,1, P25 0,2, P75 0,75, P90 1,94 (ZRG-030). Reeks: 0,1 / 0,0 (vlag n) / 0,1 / 0,1 / 0,1 / 0,0 (vlag n) / 0,1 / 0,0 (vlag n) / 0,3 / 0,3. Gemeten bereik 0,0 tot 0,3. Basislijn 2030 en 2035: 0,3 (band tot 0,45 en 0,60). Het begrensde midden valt samen met de laatste meting.
3. **hoogte-eigen-risico** (context). Rijksoverheid: het verplichte eigen risico voor 2026 en in 2027 is 385 euro (ZRG-009). Dat is een informatiepagina. Artikel 11 Zvw noemt het bedrag niet (KL-ZRG-004). De wet definieert het verplicht eigen risico als een bedrag dat voor rekening van de verzekerde blijft (ZRG-019). Daaruit volgt geen richting voor de hoogte (H11.14, H11.24: het bedrag is een middel). `bereik` 0 tot 1.000.000 euro. Geen schaal, geen basislijn 2030/2035, geen D5.
4. **netto-budgettaire-last** (kosten). Rekenmodel, H11.1. `bereik` null.

Richting lager-beter voor de reden te duur is consensus uit artikel 11 (recht op nodige zorg), niet soort wet. De NZa-zin over tijdige toegang draagt de prijsreden niet. De hoogte van het eigen risico blijft apart context.

Overlap met toegankelijkheid: de reden te duur in het eerste kwintiel zit ook in `onvervuld-laag-inkomen`. Scoringsruns tellen die persoon één keer (KL-ZRG-005). Een bredere reeks van zorgmijding om kosten is niet de indicator (KL-ZRG-012, Nivel-peiling ZRG-031 is eenmalig).

## 4. Ggz, ouderenzorg, preventie

Deze drie subthema's blijven concept met voorlopige definities (H11.17). Er is geen waarde, geen EU-schaal en geen basislijn ingevuld. Elk heeft een verdelingsindicator, een doelindicator, het verplichte kosten-subdoel en een context-item voor een gebod waarvan de richting omstreden is (verplichte ggz, leveringsvorm thuis of instelling, vaccinatieplicht).

Ggz: richting lager-beter voor wachten is consensus uit artikel 11 Zvw (ZRG-019), niet soort wet. De wachtindicatoren hebben alleen D4. Ze zien alleen wie al wacht (H11.21, KL-ZRG-001).

Ouderenzorg: de Zvw-beleidsregel is hier niet de bron. De Wlz draagt levering binnen redelijke termijn (ZRG-020). Dat is consensus, niet soort wet, omdat de wet het aandeel wachtenden niet noemt (H11.25, KL-ZRG-002). Alleen D4. `bereik` is null zolang de eenheid (weken of personen) niet vastligt.

Preventie: geen richtingsbron, dus geen richting. `vermijdbare-sterfte` houdt D2, want die indicator meet gezondheid direct (H11.20). `bereik` 0 tot 100.000 per 100.000. `leefstijl-laag-inkomen` heeft D2 zolang de indicator een gezondheidsuitkomst is. Leveringsvorm en vaccinatieplicht blijven context (H11.14 en H11.24).

## 5. Groepsindeling en inkomen

Dimensie leeftijd. Peiljaar 1 januari 2024, omdat de armoedetabel 2024 voorlopig is en 2025 nog niet in die tabel staat (ZRG-013). Totale bevolking: 17.942.942 (ZRG-010).

De negen leeftijdsgroepen zijn personen in particuliere huishoudens met waargenomen inkomen (86127NED, kenmerk T009002, eenheid x 1.000). Samen 17.507.300. Institutionele huishoudens: 289.000 (ZRG-011). Restgroep: 146.642. Som: 17.942.942.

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
| institutioneel | 289.000 | onbekend | ja (H11.29) |
| overig | 146.642 | onbekend | ja (H11.29) |

Geen leeftijdsgroep met een armoedecijfer haalt de helft onder de CBS-armoedegrens (H11.13). De grootste groep, 0 tot 15 jaar, is 2.684.300 van 17.942.942, dus onder 15%. Geen groep haalt 80% (H11.29). Ouderen zijn zichtbaar in drie groepen. Mensen met een chronische ziekte of een beperking niet. Een extra dimensie zou dezelfde persoon twee keer tellen (KL-ZRG-011).

Institutioneel en de restgroep hebben geen armoedecijfer. H11.29 zet ze daarom op kwetsbaar, met kennislacune KL-ZRG-008. De tabel 86127NED gaat over particuliere huishoudens. Dat maakt aannemelijk dat institutionele bewoners erbuiten vallen. Een kruistabel die dat hard maakt, is niet geopend. Studentenhuishoudens zitten in het totaal van de leeftijdsgroep en zijn niet als arm of niet-arm geteld (ZRG-013).

Inkomensgroepen naast leeftijd (H11.18), 2024, besteedbaar huishoudinkomen (ZRG-018). Elke gepubliceerde 10%-groep telt 826,2 duizend huishoudens (ZRG-016, ZRG-017). Laag 1.652.400, midden 4.957.200, hoog 1.652.400. De totaalregel is 8.262.200. Tien keer 826,2 duizend is 8.262,0 duizend. Het verschil van 200 huishoudens komt door afronding op één decimaal. De kwintielen gebruiken de gepubliceerde groepsgrootte. De harde regel 6.2.1 geldt voor laag. Dit is een andere groep dan het Eurostat-kwintiel. De inkomensgroepen zijn een tweede as voor de harde regel, niet een tweede bevolkingsindeling die personen dubbel telt in de leeftijdsgroepen.

## 6. EU-27 in 2025

Bron: Eurostat hlth_silc_08, bijgewerkt 2026-10-20, sex=T, age=Y_GE16, unit=PC, time=2025. vlag b = breuk, vlag p = voorlopig. Elke URL filtert op eenheid en jaar (H11.31). De percentielen zijn herberekend op 2026-10-31 (n=27, PERCENTILE.INC).

- **Drie redenen, eerste kwintiel (ZRG-026):** `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/hlth_silc_08?format=JSON&lang=EN&sex=T&age=Y_GE16&unit=PC&quant_inc=QU1&reason=TXP_TFAR_WLIST&time=2025`
  MT 0,3, CY 0,4, CZ 0,6, SK 0,8, LU 1,2 b, DE 1,3, HU 1,3, NL 1,3, ES 1,6, AT 1,8, BG 2,1, BE 2,5, IE 2,9, SE 3,0, SI 3,3, HR 3,4, PL 3,7, PT 4,2, IT 4,4, DK 4,7, LT 4,9 p, FR 5,8, RO 6,0, EE 8,3, FI 10,7, LV 13,5, EL 18,9.
  P10 0,72, P25 1,3, P75 4,8, P90 9,26.
- **Drie redenen, totaal (ZRG-027):** `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/hlth_silc_08?format=JSON&lang=EN&sex=T&age=Y_GE16&unit=PC&quant_inc=TOTAL&reason=TXP_TFAR_WLIST&time=2025`
  CY 0,1, MT 0,1, CZ 0,3, NL 0,5, BE 0,9, AT 0,9, BG 1,0, DE 1,0, LU 1,1 b, SK 1,1, HR 1,4, HU 1,4, ES 1,6, SE 2,1, IT 2,5, PT 2,5, IE 2,7, DK 2,9, PL 2,9, RO 2,9, SI 3,2, LT 3,3 p, FR 3,7, LV 7,6, EE 7,7, FI 7,8, EL 11,5.
  P10 0,42, P25 1,0, P75 3,05, P90 7,64.
- **Wachtlijst, totaal (ZRG-028):** `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/hlth_silc_08?format=JSON&lang=EN&sex=T&age=Y_GE16&unit=PC&quant_inc=TOTAL&reason=WLIST&time=2025`
  BG 0,0, CY 0,0, BE 0,1, MT 0,1, CZ 0,2, NL 0,2, HR 0,5, AT 0,6, RO 0,6, DE 0,8, IT 0,9, LU 0,9 b, SK 1,0, HU 1,1, FR 1,4, ES 1,5, PT 1,5, SE 1,7, EL 2,0, IE 2,1, PL 2,2, DK 2,3, LT 2,9 p, SI 3,0, LV 4,8, EE 6,9, FI 7,3.
  P10 0,1, P25 0,55, P75 2,15, P90 3,72.
- **Te duur, eerste kwintiel (ZRG-029):** `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/hlth_silc_08?format=JSON&lang=EN&sex=T&age=Y_GE16&unit=PC&quant_inc=QU1&reason=TXP&time=2025`
  CZ 0,0, MT 0,0, SK 0,1, LT 0,2 p, SI 0,2, DE 0,3, ES 0,3, CY 0,3, HR 0,4, HU 0,5, NL 0,5, DK 0,7, LU 0,7 b, AT 0,8, IE 0,9, PL 1,0, FI 1,0, SE 1,1, EE 1,3, BG 1,8, PT 1,9, BE 2,3, IT 3,0, FR 3,9, RO 4,8, LV 6,2, EL 14,5.
  P10 0,16, P25 0,3, P75 1,85, P90 4,26.
- **Te duur, totaal (ZRG-030):** `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/hlth_silc_08?format=JSON&lang=EN&sex=T&age=Y_GE16&unit=PC&quant_inc=TOTAL&reason=TXP&time=2025`
  CZ 0,0, MT 0,0, CY 0,1, SK 0,1, DE 0,2, ES 0,2, HR 0,2, LT 0,2 p, SI 0,2, LU 0,3 b, HU 0,3, NL 0,3, AT 0,3, SE 0,3, DK 0,4, FI 0,4, EE 0,5, PL 0,5, IE 0,6, BG 0,7, BE 0,8, PT 1,0, IT 1,6, FR 1,9, RO 2,0, LV 2,5, EL 8,8.
  P10 0,1, P25 0,2, P75 0,75, P90 1,94.

De Nederlandse cel van 2025 staat apart, gefilterd op land, jaar en eenheid: ZRG-021 (1,3), ZRG-022 (0,5), ZRG-023 (0,2), ZRG-004 (0,6, wachtlijst eerste kwintiel), ZRG-024 (0,5) en ZRG-025 (0,3). De tienjaarsreeks staat in ZRG-001, ZRG-002, ZRG-003, ZRG-005 en ZRG-006 (`geo=NL`, `sinceTimePeriod=2016`, `untilTimePeriod=2025`, `unit=PC`).

## 7. Kennislacunes

De volledige tekst staat in `kader.json` (KL-ZRG-001 t/m KL-ZRG-012).

- KL-ZRG-001 tot en met 003: ggz, ouderenzorg en preventie zijn niet gemeten. Bij ggz en ouderenzorg ook de blinde vlek van wie niet op de wachtlijst komt (H11.21).
- KL-ZRG-004: 385 euro komt van de informatiepagina. Artikel 11 noemt het bedrag niet.
- KL-ZRG-005: H11.30 maakt de twee totalen context. Scoringsruns tellen een persoon met één hoofdreden één keer op de overblijvende indicatoren.
- KL-ZRG-006: Treeknorm is een andere eenheid dan het percentage. Laag 2 gebruikt het percentage.
- KL-ZRG-007: geen vrijheid-indicator met breed gedragen richting, geen aantal onverzekerden.
- KL-ZRG-008: institutioneel en de restgroep zijn kwetsbaar omdat het armoedecijfer ontbreekt (H11.29). De aansluiting op 86127NED is aannemelijk, niet met een kruistabel aangetoond.
- KL-ZRG-009: geen prognose voor deze indicator. Midden begrensd, band maal 1,5. De helling hangt aan 2024-2025. Geen breukvlag.
- KL-ZRG-010: Eurostat-kwintiel en H11.18 zijn verschillende groepen.
- KL-ZRG-011: chronisch zieken en mensen met een beperking hebben geen eigen groep.
- KL-ZRG-012: geen tienjaarsreeks van zorgmijding om kosten, breder dan de Eurostat-reden te duur. Nivel 2022 is een eenmalige peiling (ZRG-031).
