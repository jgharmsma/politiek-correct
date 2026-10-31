# Toetsrapport kader Zorg, Ronde 1

Ronde 1 (eerste toets, nog twee herstelrondes mogelijk). Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/zorg/kader.json`, `kader.md`, `bronnen.json`.
Toetskader: `docs/methodiek.md` v1.1 met hoofdstuk 11 (v1.2-concept, punten 1-23), `docs/bronarchitectuur.md`, `onderzoek/README.md`, de lessen in `.claude/agents/pc-onderzoeker.md`.
Uitkomst bronscript (aangeleverd): 68 verwijzingen, alle citaten letterlijk gevonden, geen URL-fouten.

## Oordeel: **afgekeurd**

| Subthema | Status | Reden |
|---|---|---|
| `toegankelijkheid-wachttijden` | **afgekeurd** | Blokkerend punt 1 (D2-label op toegangsindicatoren) en 2 (midden voorbij de gemeten grens) |
| `kosten-eigen-risico` | **afgekeurd** | Blokkerend punt 1 en 2 |
| `ggz` | concept | Voorlopige definities, geen waarden (H11.17, KL-ZRG-001). Punt 1 moet bij uitwerking ook hier worden toegepast |
| `ouderenzorg` | concept | Idem (KL-ZRG-002) |
| `preventie` | concept | Idem (KL-ZRG-003); geen richting |
| Top-level | **afgekeurd** | Er is geen goedgekeurd subthema |

De cijfers zijn goed: ik heb alle zes Eurostat-reeksen opnieuw opgehaald, de percentielen en hellingen nagerekend en de CBS-tabellen opnieuw geopend. Alles klopt. De twee blokkerende punten zijn regelkwesties die in Wonen al zijn gevonden en die hier opnieuw voorkomen. Het herstel is klein.

## Blokkerende punten

1. **`kader.json`, `toegankelijkheid-wachttijden` > `onvervuld-laag-inkomen`, `onvervuld-totaal`, `onvervuld-wachttijd`; `kosten-eigen-risico` > `onvervuld-te-duur-laag-inkomen`, `onvervuld-te-duur-totaal`, veld `uitkomstdoelen` (D2): gezondheidseffecten vallen zo buiten de pakketkeuze.**
   - Volgens H11.20 krijgt een subdoel alleen de uitkomstdoelen die het direct meet. Alle vijf indicatoren meten zelfgerapporteerde onvervulde behoefte aan medisch onderzoek (ZRG-007): iemand die zegt zorg nodig te hebben gehad en die niet te hebben gekregen. Dat is toegang (D4). Het is geen gezondheid of welbevinden (D2: fysieke en mentale gezondheid, levensvoldoening).
   - Volgens H11.6 en H11.20 tellen neveneffecten alleen op doelen die geen subdoel al meet. Door het D2-label telt in beide subthema's geen enkel neveneffect op D2. Maatregelen die vooral via kwaliteit, preventie of uitkomsten van zorg werken (bijvoorbeeld meer capaciteit of juist een prikkel om zorg te mijden) krijgen hun gezondheidseffect nergens erkend. Dat is hetzelfde patroon als Wonen blokkerend punt 1 (D4 op woonlasten): het label sluit precies het tegenargument of het hoofdargument uit het eigen domein uit.
   - Herstel: haal D2 van deze vijf subdoelen (D4 blijft). Gezondheidseffecten tellen dan als neveneffect op D2. Doe hetzelfde bij `ggz`, `ouderenzorg` en `preventie` zodra die worden uitgewerkt (bij `vermijdbare-sterfte` mag D2 wel blijven, die meet gezondheid direct).

2. **`kader.json`, `basislijn` van vijf subdoelen, en `kader.md` §1 en KL-ZRG-009: het midden wordt voorbij de hoogste gemeten waarde doorgetrokken.**
   - H11.23 (aanscherping van H11.16) geldt voor alle trends, met of zonder reeksbreuk: het midden gaat niet verder dan de laagste of hoogste waarde in de gebruikte periode. `kader.md` zegt "De begrenzing ... geldt bij een reeksbreuk. Hier blijft het midden de gewone trend" en KL-ZRG-009 zegt "H11.16 beperkt het midden niet". Dat is na H11.23 onjuist. Dit is Wonen aandachtspunt B, dat inmiddels regel is geworden.
   - Nagerekend met de Eurostat-reeks 2016-2025 (hoogste waarde in die periode, midden volgens het kader):

   | Subdoel | Hoogste gemeten | Midden 2030 | Midden 2035 |
   |---|---|---|---|
   | `onvervuld-laag-inkomen` | 1,6 | 1,78 (te hoog) | 2,26 (te hoog) |
   | `onvervuld-totaal` | 0,6 | 0,70 (te hoog) | 0,91 (te hoog) |
   | `onvervuld-wachttijd` | 0,3 | 0,32 (te hoog) | 0,43 (te hoog) |
   | `onvervuld-te-duur-laag-inkomen` | 0,7 | 0,65 | 0,79 (te hoog) |
   | `onvervuld-te-duur-totaal` | 0,3 | 0,40 (te hoog) | 0,50 (te hoog) |

   - Herstel: begrens het midden op de hoogste gemeten waarde (hier 1,6; 0,6; 0,3; 0,7; 0,3). Zet `hoog` op de onbegrensde trend, zoals bij Wonen is gedaan (H11.16: "de onbegrensde trend en geen verandering vormen de band"). Het kader gebruikt nu helling x 1,5 uit 4.3; dat past niet bij H11.16 en geeft hier een `hoog` van 2,02 en 2,75 voor het eerste kwintiel. Pas `kader.md` §1 en KL-ZRG-009 aan.
   - Het gewicht is groot: de reeksen springen in 2024 en de helling hangt daaraan. Bij `onvervuld-laag-inkomen` is de helling over 2016-2023 nagenoeg nul (+0,002 per jaar); de gehele stijging komt van 2024 en 2025.

## Verbeterpunten (niet blokkerend)

1. **`richtingOnderbouwing.soort` is `wet`, maar de bron is een beleidsregel van de NZa (ZRG-008).** De regeling is een beleidsregel op grond van Awb 4:81 die de zorgplicht uitlegt. Het is geen wet en geen parlementsbesluit. Bij Wonen is een vergelijkbare keuze (NPA) naar `consensus` gezet. Kies `consensus`, of open de wettekst van art. 11 Zvw (die in deze run niet is geopend, kader.md §2). De NZa-zin gaat over "tijdige" toegang; de redenen "te duur" en "te ver" worden daarmee niet direct gedragen. Aanvaardbaar als consensus met ZRG-007.
2. **`bereik` ontbreekt bij alle subdoelen.** README en H11.23 gebruiken `bereik`. Het standaard 0 tot 100 voor percentages is hier fysiek wel juist, maar vul het in zodat het rekenmodel niet hoeft te raden. `hoogte-eigen-risico` is in euro: `bereik` ondergrens 0.
3. **Dubbeltelling tussen subdoelen (KL-ZRG-005).** Eén Eurostat-vraag levert vijf subdoelen op: `onvervuld-wachttijd` zit in `onvervuld-totaal`, `onvervuld-laag-inkomen` is een deelpopulatie van `onvervuld-totaal`, en `onvervuld-te-duur-totaal` zit in beide en in het andere subthema. Het overlapmechanisme (5.3 punt 2) gaat over maatregelen op dezelfde indicator, niet over indicatoren die elkaar bevatten. Een maatregel die wachtlijsten kort, scoort zo op drie van vier meetellende subdoelen in het ene subthema, een maatregel op prijs op drie in het andere. Leg vast hoe scoringsruns hiermee omgaan, of laat de eigenaar vastleggen dat dit zo bedoeld is.
4. **Groepsindeling.** De cijfers kloppen (negen leeftijdsgroepen, som 17.507.300, plus institutioneel 289.000 plus restgroep 146.642 is 17.942.942). Twee kanttekeningen. (a) Alleen leeftijd als dimensie: chronisch zieken en mensen met een beperking, de groepen die een eigen risico het hardst raken, hebben geen eigen groepseffect. Benoem dat als lacune. (b) `institutioneel` (verpleeghuis, opvang, detentie) heeft `kwetsbaar: false` bij gebrek aan data. Het deel in opvang is per definitie zonder buffer (H11.13) en de verpleeghuisbewoners zijn de hoofdgroep van `ouderenzorg`. Dit is als keuze benoemd (KL-ZRG-008), net als bij Wonen; leg de keuze aan de eigenaar voor. De restgroep is een berekend verschil met een niet-geverifieerde aanname.
5. **Kennislacune voor kostgerelateerd zorgmijden.** `kosten-eigen-risico` meet de kostenbarrière alleen via de Eurostat-reden "te duur" (NL 0,3%, alleen medisch onderzoek, 16+). Of een breder gemeten reeks bestaat (uitstel van zorg om kosten, zorg die niet wordt gebruikt), heb ik niet gecontroleerd. Noem het expliciet als lacune, omdat dit het centrale argument tegen een hoog eigen risico is.
6. **Naamgeving subthema.** `toegankelijkheid-wachttijden` meet geen wachttijd in weken (Treeknorm, KL-ZRG-006) maar het aandeel dat zorg niet kreeg wegens een wachtlijst. Dat staat juist in de indicator; zorg dat laag 2 het zo verwoordt.

## Aandachtspunten voor de eigenaar (niet blokkerend voor het kader)

A. **Plafondeffect: Nederland zit bij vier van de vijf indicatoren op of vlak bij P10.** NL 2025: 1,3 (P25), 0,5 (P10 is 0,42), 0,2 (P10 is 0,1), 0,5 (P25 is 0,3) en 0,3 (P25 is 0,2). De pakketkeuze rekent onbegrensd (H11.15), maar de fysieke ondergrens is 0. Alle onvervulde behoefte wegnemen is dan hooguit waard: 15,2 punten (`onvervuld-laag-inkomen`), 6,9 (`onvervuld-totaal`) en 5,5 (`onvervuld-wachttijd`). Het kosten-subdoel geeft 50 punten per 500 euro per huishouden (H11.1), dus 1 punt is circa 85 miljoen euro per jaar (8,47 miljoen huishoudens). Alle drie de subdoelen op nul is zo evenveel waard als circa 2,3 miljard euro aan netto last; bij `kosten-eigen-risico` is dat circa 2,4 miljard euro. Aan de kant van verslechtering is er geen plafond. Het gevolg is een structurele neiging in de pakketkeuze tegen maatregelen die geld kosten en voor maatregelen die bezuinigen, in thema's waar NL al bij de Europese top zit. Dit is een gevolg van de gekozen meetlat (H9.2) en geen fout van de maker, maar de site moet het kunnen uitleggen. Doe de gevoeligheidsanalyse op dit punt.

B. **Schijnprecisie bij lage percentages.** Eurostat publiceert in tienden. De klasse "klein" is 2% van P90 min P10 (5.3): 0,17; 0,14; 0,07; 0,08 en 0,04 procentpunt. Voor drie van de vijf is dat kleiner dan de publicatie-eenheid, en `onvervuld-te-duur-totaal` heeft drie van tien jaren op vlag n (niet significant: 2017, 2021 en 2023). Basislijnen op twee decimalen en een band "geen verandering tot trend x 1,5" zijn smaller dan de steekproeffout van deze enquête, die niet in de bron staat. Scoringsruns moeten effecten in deze eenheid zeer voorzichtig schatten en liever `indicatief` kiezen.

C. **2024 als mogelijke meetwijziging.** Alle zes reeksen springen in 2024 (bijvoorbeeld 0,3 naar 1,6 en 0,0 naar 0,7). Ik vind geen breukvlag en de ESMS noemt geen Nederlandse wijziging; Duitsland en Oostenrijk springen in 2024 ook. Een meetwijziging zou volgens H11.16 een reeksbreuk zijn. Blijft als KL-ZRG-009 openstaan, correct benoemd.

## Gecontroleerde claims

Eurostat via API opnieuw opgehaald op 2026-10-31 (hlth_silc_08, sex=T, age=Y_GE16, unit=PC, bijgewerkt 2026-10-20), CBS via OData, NZa en Rijksoverheid via de pagina zelf.

| # | Claim | Resultaat |
|---|---|---|
| 1 | NL 2016-2025 reeks `onvervuld-laag-inkomen` (QU1, TXP_TFAR_WLIST): 0,3 ... 1,6, 1,3; helling +0,0964; 2030 1,78, 2035 2,26 | Klopt rekenkundig; voldoet niet aan H11.23 (blokkerend punt 2) |
| 2 | Idem totaal, wachtlijst, te duur QU1 en te duur totaal: reeksen, vlaggen n, hellingen +0,0406, +0,0230, +0,0291, +0,0200 | Klopt. Vlaggen n in 2017 (wachtlijst), 2017/2022/2023 (te duur QU1), 2017/2021/2023 (te duur totaal) komen overeen. Geen vlag b |
| 3 | P10/P25/P75/P90 EU-27 2025 voor alle vijf reeksen (27 landen, LU b, LT p) | Klopt tot de tweede decimaal, inclusief interpolatie PERCENTILE.INC |
| 4 | Landenlijsten in `kader.md` §6 voor alle vijf reeksen | Alle 27 waarden per reeks gelijk aan de API |
| 5 | Huidige waarden NL 2025 (1,3 / 0,5 / 0,2 / 0,5 / 0,3) en 0,6 voor wachtlijst QU1 | Klopt (0,6 = reeks f) |
| 6 | ZRG-007: definitie van de bundel, referentieperiode 12 maanden | Draagt de claim. ESMS: "reasons of barriers of access" omvat te duur, wachtlijst en te ver; alleen medisch onderzoek is hier gebruikt |
| 7 | ZRG-008: "belangrijke pijler in de Zvw", artikel 4.3 bemiddeling, artikel 3 eigen risico, geldend vanaf 2026-09-05 | Citaten kloppen; het is een NZa-beleidsregel, geen wet (verbeterpunt 1). Draagt richting lager-beter voor toegang, niet rechtstreeks voor "te duur" of "te ver" |
| 8 | ZRG-009: eigen risico 385 euro in 2026 en 2027 | Klopt op de Rijksoverheid-pagina; als informatiepagina benoemd (KL-ZRG-004). Terecht `context` |
| 9 | Bevolking 1 januari 2024: 17.942.942; institutioneel 289 (x 1.000) | Klopt (85496NED) |
| 10 | 86127NED T009002: negen leeftijdsgroepen en armoedepercentages, som 17.507,3 duizend | Klopt per groep; geen groep boven de helft (H11.13) |
| 11 | Restgroep 146.642 | Rekenkundig juist; aanname niet geverifieerd (verbeterpunt 4) |
| 12 | Inkomensindeling 83932NED: tien groepen van 826,2 duizend, totaal 8.262,2; laag 1.652.400, midden 4.957.200, hoog 1.652.400 | Klopt; afronding van 200 correct benoemd |
| 13 | Huishoudens 1 januari 2026: 8.474.674 | Klopt (71486ned) |
| 14 | Groepsindeling en `kwetsbaar` volgens H11.13 | Volgt de regel; zie verbeterpunt 4 voor institutioneel |
| 15 | Format: alle ZRG-ID's in `kader.json` staan in `bronnen.json` en omgekeerd, alle KL-verwijzingen bestaan, 2 tot 5 subdoelen per subthema, kosten-subdoel overal aanwezig zonder waarde en schaal (H11.1), geen em dash | Klopt, op het ontbrekende `bereik` na |

Controles die in de kaderfase niet van toepassing zijn: kwadranten, steelman, spiegelrun, blind scoren en publiekstekst. Eenzijdigheid is getoetst op indicator- en labelniveau: de vrijheidskant is met vier context-items (verzekeringsplicht, eigen risico, verplichte ggz, leveringsvorm, vaccinatieplicht) aan beide zijden evenwichtig ingevuld, en `hoogte-eigen-risico` en `verzekeringsplicht` zijn terecht context (H11.14).

## Verslag aan de hoofdagent

Kader afgekeurd in ronde 1. Cijfers en bronnen kloppen, de problemen zijn twee regeltoepassingen.

- `toegankelijkheid-wachttijden`: afgekeurd. D2-label op toegangsindicatoren (H11.20) en midden voorbij de hoogste gemeten waarde (H11.23).
- `kosten-eigen-risico`: afgekeurd, om dezelfde twee redenen.
- `ggz`, `ouderenzorg`, `preventie`: concept (H11.17).
- Voor de eigenaar: plafondeffect (aandachtspunt A) en schijnprecisie bij lage percentages (B).
