# Toetsrapport kader Zorg, Ronde 2

Ronde 2 (na herstelronde 1; nog een herstelronde mogelijk). Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/zorg/kader.json`, `kader.md`, `bronnen.json`.
Toetskader: `docs/methodiek.md` v1.3 met hoofdstuk 11 punten 1-31, `docs/bronarchitectuur.md`, `onderzoek/README.md`, de lessen in `.claude/agents/pc-onderzoeker.md`.
Uitkomst bronscript (aangeleverd): 76 verwijzingen, alle citaten letterlijk gevonden, geen dubbelzinnige getallen, geen URL-fouten. Eigen controle: alle `ZRG`-ID's in `kader.json` staan in `bronnen.json` en omgekeerd (31), alle `KL-ZRG`-verwijzingen in json en md bestaan, geen em dash in de drie bestanden, 21 subdoelen (5+4+4+4+4).

## Oordeel: twee subthema's **goedgekeurd**, drie blijven **concept**

| Subthema | Status | Reden |
|---|---|---|
| `toegankelijkheid-wachttijden` | **goedgekeurd** | Beide blokkerende punten van ronde 1 opgelost, geen nieuw blokkerend punt |
| `kosten-eigen-risico` | **goedgekeurd** | Idem |
| `ggz` | concept | Voorlopige definities, geen waarden (H11.17, KL-ZRG-001). Niet ter goedkeuring aangeboden |
| `ouderenzorg` | concept | Idem (KL-ZRG-002) |
| `preventie` | concept | Idem (KL-ZRG-003); geen richting |
| Top-level | **goedgekeurd** | Er zijn goedgekeurde subthema's. Alleen die liggen vast en gaan door (H11.17) |

Ik heb de drie voorlopige subthema's niet op `afgekeurd` gezet. Ze zijn door het kader zelf als voorlopig aangemerkt en dit is niet de laatste toetsronde.

## Blokkerende punten

Geen.

## Ronde 1: blokkerende punten

| # | Punt ronde 1 | Status | Toelichting |
|---|---|---|---|
| 1 | D2-label op de vijf toegangsindicatoren (H11.20) | **Opgelost** | Alle vijf hebben alleen `uitkomstdoelen: ["D4"]`. Ook de drie voorlopige ggz- en ouderenzorgindicatoren hebben alleen D4. `vermijdbare-sterfte` houdt D2 (meet gezondheid direct). Gezondheidseffecten tellen als neveneffect op D2 (H11.6). De kosten-subdoelen hebben D8 en D1, die volgens H11.19 niet uitsluiten |
| 2 | Midden voorbij de hoogste gemeten waarde (H11.23) | **Opgelost** | Zie rekentabel hieronder. `kader.md` §1 en KL-ZRG-009 zijn aangepast en verwijzen naar H11.23 en H11.27 |

Rekencontrole basislijn (Eurostat opnieuw opgehaald op 2026-10-31, NL 2016-2025, helling kleinste kwadraten, start op de waarde van 2025). Midden is trend, begrensd op de hoogste gemeten waarde. `hoog` is start plus helling x jaren x 1,5 (H11.27). `laag` is geen verandering.

| Subdoel | Helling | Hoogste gemeten | Midden 2030 / 2035 (kader) | Onbegrensd 2030 / 2035 | Hoog 2030 / 2035 (kader) |
|---|---|---|---|---|---|
| `onvervuld-laag-inkomen` | +0,0964 | 1,6 | 1,6 / 1,6 | 1,78 / 2,26 | 2,02 / 2,75 |
| `onvervuld-totaal` (context) | +0,0406 | 0,6 | 0,6 / 0,6 | 0,70 / 0,91 | 0,8 / 1,11 |
| `onvervuld-wachttijd` | +0,0230 | 0,3 | 0,3 / 0,3 | 0,32 / 0,43 | 0,37 / 0,55 |
| `onvervuld-te-duur-laag-inkomen` | +0,0291 | 0,7 | 0,65 / 0,7 | 0,65 / 0,79 | 0,72 / 0,94 |
| `onvervuld-te-duur-totaal` (context) | +0,0200 | 0,3 | 0,3 / 0,3 | 0,40 / 0,50 | 0,45 / 0,6 |

Alle midden- en bandwaarden komen overeen met het kader, het midden ligt binnen het gemeten bereik en de band binnen 0 tot 100. Alle `bereik`-velden zijn ingevuld (verbeterpunt 2 van ronde 1 verwerkt), net als `consensus` in plaats van `wet` (verbeterpunt 1), de kennislacune over breder kostgerelateerd zorgmijden (KL-ZRG-012, verbeterpunt 5) en de naamgeving in laag 2 (verbeterpunt 6). Verbeterpunt 3 (dubbeltelling) is deels verwerkt: zie verbeterpunt 1 hieronder.

## Verbeterpunten (niet blokkerend)

1. **Gedeeltelijke overlap tussen meetellende subdoelen (H11.30), `toegankelijkheid-wachttijden`.** De twee totalen zijn terecht `context` gemaakt. Maar `onvervuld-laag-inkomen` (eerste kwintiel, drie redenen) en `onvervuld-wachttijd` (hele bevolking, reden wachtlijst) delen de cel eerste kwintiel x wachtlijst. Dat is 0,6 van de 1,3 procentpunt bij `onvervuld-laag-inkomen` (ZRG-004 tegen ZRG-021), dus bijna de helft. Letterlijk is H11.30 niet geschonden: geen van beide bevat het andere, en de groepen en kenmerken zijn niet gelijk. Dit is dezelfde situatie als Wonen (verbeterpunt 2 ronde 3), waar het ook als niet-blokkerend is beoordeeld. Gevolg: een maatregel tegen wachtlijsten telt voor een deel op twee meetellende subdoelen, een maatregel tegen prijs of afstand op een. Dat kantelt de pakketkeuze licht naar wachtlijstmaatregelen. KL-ZRG-005 legt een scoringsinstructie vast ("alleen het deel dat daar nog niet in zit"). Die staat in een kennislacune en niet in iets dat een blinde scorer meekrijgt. De toetser van het dossier moet de overlapfactor (5.3.2) hierop controleren.
2. **Dubbele telling over subthema's heen.** `onvervuld-laag-inkomen` (toegankelijkheid) bevat de cel eerste kwintiel x te duur, die ook de kern van `onvervuld-te-duur-laag-inkomen` (kosten-eigen-risico) is. H11.30 geldt binnen een subthema, dus toegestaan, maar de themascore telt die cel dan in twee subthema's. KL-ZRG-005 noemt de drie subdoelen over beide subthema's heen als een groep terwijl de regel binnen een subthema geldt. Maak dat onderscheid expliciet.
3. **Richting van de "te duur"-subdoelen (H11.25).** Artikel 11 lid 1 Zvw draagt "recht op de zorg waaraan hij behoefte heeft". Dat is een aanvaardbare consensusbasis voor "geen nodige zorg missen", maar het citaat is afgekapt vóór "of b. vergoeding van de kosten" en de wet kent zelf het verplichte eigen risico als bedrag voor rekening van de verzekerde (ZRG-019 begripsbepaling). Voeg een bron toe die de richting voor financiële zorgmijding zelf draagt (kabinet, Kamer, NZa of Nivel ZRG-031, indien die dat zegt). Aanvaardbaar zoals nu, omdat een lager percentage zelfgerapporteerde onvervulde behoefte breed gedragen is.
4. **Eigen risico: de voordeelkant is niet benoemd.** `kosten-eigen-risico` meet alleen de nadeelkant van een hoger eigen risico (zorgmijding eerste kwintiel). De voordeelkant (lagere premie, kostenbewustzijn, doelmatigheid) is alleen via het kosten-subdoel en via neveneffecten op D1 en D8 zichtbaar. Het kosten-subdoel is gedefinieerd als netto budgettaire last van de overheid. De premie en het eigen risico lopen niet via de rijksbegroting. Of die onder "netto last per huishouden" vallen, is in de methodiek niet vastgelegd. Zie ook structureel punt 1. Noem dit minstens als kennislacune (les 18 van de onderzoeker: elke kant van de afweging meetbaar of als lacune benoemd).
5. **Groepsindeling (H11.29).** Chronisch zieken en mensen met een beperking, de groepen waar het eigen-risicodebat over gaat, zijn niet zichtbaar (KL-ZRG-011 en KL-ZRG-008). Als lacune benoemd, net als bij Wonen. Zie structureel punt 2.
6. **Methodiekversie in `kader.md`.** De kop noemt `docs/methodiek.md` v1.2. De methodiek is v1.3. H4.3 en H10 raken het kader niet, maar pas de verwijzing aan.
7. **Schijnprecisie lage percentages.** Aandachtspunt B van ronde 1 blijft staan. Drie van de vijf reeksen hebben jaren met vlag n (waarde 0,0, niet significant) die in de trend meedoen (`onvervuld-wachttijd` 2017, `onvervuld-te-duur-laag-inkomen` 2017, 2022, 2023, `onvervuld-te-duur-totaal` 2017, 2021, 2023). De bronnen blijven kloppen, maar het scoringsprotocol moet effecten in deze eenheid (tienden procentpunt) voorzichtig schatten en liever `indicatief` kiezen.
8. **Metadata.** `bronnen.json` ZRG-008 heeft `type: wet`, maar is een NZa-beleidsregel. De `richtingOnderbouwing` is al terecht `consensus`. `hoogte-eigen-risico.bereik` 0 tot 1.000.000 is een technische rand zonder wettelijke basis. Context-item, dus zonder gevolg.
9. **Voorlopige subthema's, bij uitwerking.** `leefstijl-laag-inkomen` (preventie) heeft D2 "zolang de indicator een gezondheidsuitkomst is". Roken of overgewicht is een risicofactor. Geef het alleen D2 als de gekozen indicator een gezondheidsuitkomst is, anders D4 of niets (H11.20). Kosten-subdoelen hebben `soort: consensus` zonder bron (zoals bij Wonen, verbeterpunt 7).

## Aandachtspunten voor de eigenaar en nieuwe structurele punten

Aandachtspunten A (plafondeffect: NL staat bij vier van de vijf indicatoren op of vlak bij P25 of P10) en C (2024 mogelijke meetwijziging, KL-ZRG-009) uit ronde 1 blijven staan. Nieuw:

1. **Wat telt het kosten-subdoel als last?** H9.10 en H11.1 spreken van netto last per huishouden, 4.1 van netto budgettaire last. Voor subthema's waar de last vooral via premies en eigen betalingen loopt (Zvw, eigen risico) bepaalt die definitie of een maatregel zijn kostenkant en voordeelkant in de pakketkeuze krijgt. Leg vast of premie en eigen betalingen meetellen.
2. **Een groepsdimensie per thema.** 5.4 en H11.29 vragen een indeling met iedereen in één groep en de groepen waar het thema over gaat zichtbaar. Bij Zorg botsen leeftijd (ouderen) en gezondheidsstatus (chronisch zieken). H11.18 gebruikt voor inkomen al een tweede as zonder dubbeltelling. Bepaal of dat ook voor gezondheidsstatus mag.
3. **Gedeeltelijke overlap in H11.30.** De regel dekt "bevat het ene het andere". Bij Wonen en Zorg komt dezelfde Eurostat- of CBS-bron in meerdere meetellende subdoelen terug met een deels gedeelde cel. Leg vast of dat is toegestaan (en met welke afkapping in het scoringsprotocol) of dat H11.30 moet worden uitgebreid tot "overlappende cel".

## Gecontroleerde claims

Eurostat via API opnieuw opgehaald op 2026-10-31 (hlth_silc_08, sex=T, age=Y_GE16, unit=PC, bijgewerkt 2026-10-20), CBS via OData, wettekst en Rijksoverheid via de pagina zelf.

| # | Claim | Resultaat |
|---|---|---|
| 1 | NL-reeks 2016-2025 en vlaggen voor alle vijf reeksen (`QU1`/`TOTAL` x `TXP_TFAR_WLIST`/`WLIST`/`TXP`) | Klopt, vlaggen n op dezelfde jaren als in het kader, geen vlag b |
| 2 | Hellingen +0,0964, +0,0406, +0,0230, +0,0291, +0,0200 | Nagerekend, klopt |
| 3 | Midden en band 2030 en 2035 bij alle vijf (H11.23, H11.27) | Nagerekend, klopt (tabel hierboven). Begrensd midden en onbegrensde `hoog` beide binnen bereik |
| 4 | P10, P25, P75, P90 EU-27 2025 (27 landen) voor alle vijf reeksen | Klopt tot de tweede decimaal (PERCENTILE.INC) |
| 5 | Landenlijsten in `kader.md` §6 inclusief vlaggen b en p | Alle 27 waarden per reeks gelijk aan de API, 5 van 5 |
| 6 | Huidige NL-waarden 2025 (1,3 / 0,5 / 0,2 / 0,5 / 0,3) | Klopt |
| 7 | Bevolking en leeftijdsgroepen 86127NED (negen groepen, aantallen en armoedepercentages), som 17.507.300 | Klopt per groep en in totaal. Geen groep boven 50% onder de grens (H11.13), geen groep boven 80% van de bevolking (H11.29) |
| 8 | Restgroep 146.642 (17.942.942 min 17.507.300 min 289.000) | Rekenkundig juist. Aanname dat institutionele bewoners buiten 86127NED vallen blijft niet geverifieerd (KL-ZRG-008, als zodanig benoemd) |
| 9 | ZRG-019: artikel 11 lid 1 en begripsbepaling verplicht eigen risico | Citaten kloppen in de wettekst (geldend 2026-01-01). Het citaat draagt de richting voor nodige zorg, niet specifiek voor kostenbarrières (verbeterpunt 3) |
| 10 | ZRG-009: eigen risico 385 euro in 2026 en 2027 | Klopt op de Rijksoverheid-pagina, terecht `context` als informatiepagina (KL-ZRG-004) |
| 11 | ZRG-031: Nivel-peiling november 2022, N=660, 44% respons | Citaat klopt. Terecht niet als indicator gebruikt (eenmalig, KL-ZRG-012) |
| 12 | ZRG-020: Wlz-zorgplicht "binnen redelijke termijn" | Citaat in lijn met de claim voor ouderenzorg (voorlopig subthema). Niet opnieuw geopend |
| 13 | Rol `context` voor beide totalen en voor `hoogte-eigen-risico`, `verzekeringsplicht` (H11.14, H11.30) | Volgt de regel. De keuze welk van twee overlappende subdoelen context wordt is aan de maker; de gekozen keuze (totalen context, deelgroep meetellend) is verdedigbaar |
| 14 | Format: alle ID's bestaan, `bereik` aanwezig, kosten-subdoel zonder waarde en schaal (H11.1), 2 tot 5 subdoelen per subthema | Klopt |

Controles die in de kaderfase niet van toepassing zijn: kwadranten, steelman, spiegelrun, blind scoren en publiekstekst. Eenzijdigheid is getoetst op indicator-, label- en definitieniveau: de vrijheidskant is aan beide zijden met context-items ingevuld (verzekeringsplicht, eigen risico, verplichte ggz, leveringsvorm, vaccinatieplicht).

## Verslag aan de hoofdagent

Kader goedgekeurd voor twee subthema's. Beide blokkerende punten van ronde 1 zijn opgelost. Cijfers, percentielen, landenlijsten en groepsaantallen heb ik opnieuw opgehaald en nagerekend: alles klopt.

- `toegankelijkheid-wachttijden`: goedgekeurd.
- `kosten-eigen-risico`: goedgekeurd.
- `ggz`, `ouderenzorg`, `preventie`: concept (H11.17).
- Nieuwe structurele punten voor de eigenaar: definitie kosten-subdoel (premie en eigen betalingen), gezondheidsstatus als groepsdimensie, gedeeltelijke overlap bij H11.30.
