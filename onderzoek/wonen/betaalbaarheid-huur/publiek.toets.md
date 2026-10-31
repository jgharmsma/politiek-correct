# Toets publiekstekst betaalbaarheid huur

Datum: 2026-10-31. Rol: onafhankelijke pc-toetser, controle 9. Norm: methodiek v1.6, met name 4.3, H7 stap 5, 8.6, H10 en H11.40. Ook gelezen: bronarchitectuur, onderzoek/README.md en de relevante modelcode.

Getoetst: `app/proef/wonen-betaalbaarheid-huur/page.tsx`, `scripts/publicatie.py` en `lib/data/publicatie/wonen-betaalbaarheid-huur.json`, tegen kader versie 3 en de actuele `resultaat.json`, `dossier.json` en `ijkpunt.json` in `onderzoek/wonen/betaalbaarheid-huur/`. De goedkeuring in `dossier.toets-3.md` is uitgangspunt; dit is een afzonderlijke toets van de publicatie. De bestaande bronbeoordeling is niet als eigen nieuwe externe bronnencontrole gepresenteerd.

## Oordeel: **afgekeurd**

De hoofdgetallen, groepsmedianen en benoemde winnaars en verliezers kloppen. Afkeuring betreft zes concrete fouten in de presentatie en uitleg, niet het zwakke bewijs of de eerlijk gemelde ontbrekende toegangsmeting. De onderstaande punten veranderen het goedgekeurde dossier niet.

## Blokkerende punten

1. **Het CPB krijgt een conclusie toegeschreven die het ijkpunt niet bevat.** Bestand: `page.tsx:29`, `AFWIJKING["m-woz-cap-loslaten"]`.

   Exacte zin: "Het CPB ziet geen verbetering van betaalbaarheid of aanbod."

   In `ijkpunt.json`, maatregel `m-woz-cap-loslaten`, staat dat geen geopende bron concludeert dat betaalbaarheid of aanbod verbetert. Dat is geen conclusie van het CPB dat verbetering uitblijft. Het CPB beschrijft een klein aantal geraakte woningen en een beperkte extra huurtoeslag door hogere huren. Afwezig bewijs voor verbetering mag niet veranderen in een toegeschreven negatieve effectconclusie. Dit schendt de trouw aan de bron, controle 9 en methodiek 4.3.

   Juiste versie: "Het CPB beschrijft dat een klein aantal woningen wordt geraakt en dat hogere huren tot iets meer huurtoeslag leiden. In de geraadpleegde bronnen is geen berekende verbetering van betaalbaarheid of aanbod gevonden."

2. **Onjuiste uitleg over de invloed van het advies van de Raad van State.** Bestand: `page.tsx:33`, `AFWIJKING["m-wbh-optimalisatie"]`.

   Exacte zin: "Het is geen effectstudie: daarom weegt dit oordeel niet zwaar in de berekening."

   Het rekenmodel leest `ijkpunt.json` niet en kent geen gewicht toe aan dit advies. `scripts/publicatie.py:21,60` voegt het ijkpunt achteraf aan de publicatie toe. De berekening gebruikt de blinde effecten, kosten en neveneffecten; de normale D5-checks voor deze maatregel zijn -1, 0 en -1, mediaan -1. Het ontbreken van een effectstudie is dus niet de reden voor een lager rekengewicht van het advies. Methodiek 4.3 vraagt juist uitleg van de werkelijke aanname, bron of waardekeuze achter de afwijking.

   Juiste versie: "De Raad van State had geen opmerkingen over het ontwerpbesluit en adviseerde het te nemen. Dat advies is geen effectstudie en wordt niet in het rekenmodel gebruikt. De beoordelaars schatten kleine nadelige effecten op de woonlasten en extra regeldruk door de aangepaste puntentelling. Daarom komt de berekening uit op schrappen."

3. **De uitgesloten pakketten scoorden niet allemaal beter.** Bestand: `page.tsx:216-217`, tekst in "Wie merkt er wat van".

   Exacte gerenderde zin: "9 pakketten die op papier beter scoorden, vielen af omdat een kwetsbare groep er sterk op achteruit zou gaan."

   `resultaat.uitgesloten` bevat negen uitsluitingen wegens kwetsbaarheid, maar geen claim dat deze pakketten beter scoorden. `subthema.ts:344-347` sluit ze uit vóór de waardering. Ter controle zijn alle negen bestaande pakketten uitsluitend in het geheugen opnieuw gewaardeerd, met dezelfde seed en 1.000 iteraties, en alleen de kwetsbaarheidsvlaggen van de kadergroepen uitgezet. Er bleef geen andere uitsluitingsreden over. Vier hebben zelfs een negatieve verwachte verbetering tegenover huidig beleid; slechts één heeft een positieve voorzichtige verbetering. Hun verwachte verbeteringen liggen tussen -24,5617 en +3,5965 punten, tegenover +19,5554 voor het gekozen voorstel. De toevoeging "die op papier beter scoorden" is dus onjuist, ongeacht of daarmee huidig beleid of het gekozen voorstel wordt bedoeld.

   Juiste versie: "Negen vooraf samengestelde pakketten vielen af omdat een kwetsbare groep er sterk op achteruit zou gaan."

4. **De echte cijfers in hun eigen eenheid ontbreken.** Bestand: `page.tsx:181-186`, "Wat we meten"; de benodigde actuele waarden staan in `onderzoek/wonen/kader.json` bij `subthemas[id=betaalbaarheid-huur].subdoelen[].huidig`.

   Exacte gerenderde zin: "Op de Europese meetlat haalt Nederland nu 52 van 100 voor lage inkomens en 0 voor huurders tegen marktprijs: bij die laatste groep hoort Nederland bij de slechtste landen van Europa."

   De 52 en 0 zijn correct berekende schaalpunten, maar nergens staan de werkelijke aandelen 29,9% en 39,5%, of hun meetjaar 2025. Het genoemde 40% is de definitie van hoge woonlasten, niet het aandeel mensen dat die grens overschrijdt. H10 schrijft op laag 2 de echte cijfers in hun eigen eenheid voor. Alleen schaalpunten tonen voldoet daar niet aan. Beide indicatoren tellen personen, niet aantallen huishoudens.

   Juiste versie, als vervanging en aanvulling: "In 2025 besteedde 29,9% van de mensen met een laag inkomen meer dan 40% van het inkomen aan wonen. Onder huurders tegen marktprijs was dat 39,5%. Op de Europese meetlat is dat respectievelijk 52 en 0 van 100 punten. Voor huurders tegen marktprijs hoort Nederland daarmee bij de slechtst presterende landen van de EU."

   Exporteer deze bronwaarden en het meetjaar uit het kader zodat ook deze cijfers uit de data komen. Beide `politiekDoel`-velden zijn null; verzin geen numeriek politiek doel.

5. **Expliciet verboden jargon staat op laag 2.** Bestand: `page.tsx:78,82`, getoonde naam en instrumenttekst van `m-inkomensgrens-sociale-huur-hoger`, afkomstig uit de publicatie-JSON.

   Exacte kop: "Inkomensgrens sociale huur tot het 75e percentiel".

   Exacte zin: "De inkomensgrens voor toewijzing van sociale huur verhogen tot het 75e inkomenspercentiel."

   Methodiek 8.6 noemt "percentiel" uitdrukkelijk als term die alleen op laag 3 thuishoort. Dit is een concrete taalregel, geen voorkeur voor een andere schrijfstijl. De verdere uitleg met de hoogste 25% laat zien dat een begrijpelijke formulering mogelijk is.

   Juiste kop: "Sociale huur openstellen voor alle inkomens behalve de hoogste 25%".

   Juiste zin: "De inkomensgrens verhogen, zodat iedereen behalve de hoogste 25% van de inkomens op grond van inkomen voor sociale huur in aanmerking komt."

   Ook "WOZ-cap", "WWS", "aftoppingsgrens", "liberalisatiegrens" en "budgetneutraal" worden zonder uitleg op laag 2 overgenomen. Schrijf bij eerste gebruik bijvoorbeeld "het plafond voor de invloed van de woningwaarde op de maximale huur", "het puntenstelsel voor de maximale huur" en "zonder extra uitgaven voor de overheid". De relevante instrumenten en beperkingen moeten daarbij behouden blijven.

6. **Bij schrappen worden oorspronkelijke kosten als kosten van de wijziging getoond.** Bestand: `page.tsx:72,95-99`, kostenvelden van de kaarten voor `m-iah-verplicht`, `m-vermogenstoets-sociale-huur` en `m-wbh-optimalisatie`.

   Exact getoonde label: "Kosten voor de samenleving". Exact getoonde bedragen bij "Schrappen": respectievelijk "5 mln per jaar (geschat)", "12 mln per jaar (geschat)" en "2 mln per jaar (geschat)".

   Deze bedragen zijn de positieve kosten van invoeren of voortzetten van de oorspronkelijke maatregelen in `dossier.maatregelen[].kosten`. Het model trekt ze juist af bij schrappen (`subthema.ts:261-263`). De groepslabels keren het teken wel om. Zonder nadere aanduiding betekenen de kostenlabels op deze wijzigingskaarten ten onrechte dat schrappen geld kost. De centrale kostenmutatie van de elf wijzigingen is 120 - 5 - 12 - 2 = 101 miljoen euro per jaar; dit is niet hetzelfde als de mediaan van de getrokken kostenbanden.

   Juiste versies op deze drie kaarten: "Besparing door schrappen: ongeveer 5 miljoen euro per jaar (geschat)", "Besparing door schrappen: ongeveer 12 miljoen euro per jaar (geschat)" en "Besparing door schrappen: ongeveer 2 miljoen euro per jaar (geschat)". Een expliciet label "Kosten van de oorspronkelijke maatregel" met uitleg dat die vervallen is ook correct.

## Verbeterpunten, niet blokkerend voor de getoonde publiekstekst

- **Technische fout in nog niet getoonde effectsamenvattingen.** De groepsmedianen in `publicatie.py:53,59` zijn correct, maar `effecten[].mediaan2030` uit regels 45-52 is geen consistente indicatorwaarde. Indicatieve effecten worden als fractie van de schaal opgeslagen, met positief = verbetering, terwijl kwantitatieve effecten in de eigen eenheid van de indicator staan. Het model vermenigvuldigt een indicatieve klasse wel met de schaalbreedte en keert bij `lager-beter` de richting om (`subthema.ts:101-115`). Voor normhuurtoeslag bij lage inkomens zijn de centrale indicatieve waarden per normale run +1,423, +1,423 en -1,423 procentpunt, mediaan +1,423; de publicatie bevat -0,05. Bij marktprijshuur is de centrale mediaan -1,178 procentpunt, terwijl de publicatie +0,05 bevat. Ook leest de export bij afgeleide effecten het ingevulde controlegetal in plaats van de formule uit te voeren. Meng deze grootheden niet en geef eenheid en betekenis aan. De pagina gebruikt dit veld nergens; daarom is dit geen extra blokkade voor de huidige zichtbare tekst of de correcte groepsmedianen. Het is wel een echte fout die vóór toekomstig gebruik van deze effectsamenvatting moet worden opgelost.
- **Reikwijdte van 34%/0%.** De percentages beschrijven de indeling naar woonsituatie op basis van groepsscores. Particuliere verhuurders overlappen daarmee en staan apart op -1. Dat verlies is in dezelfde alinea en op de kaarten zichtbaar, dus verliezers worden niet verzwegen. Maak begrijpelijk waarom "0% achteruit" en verlies voor verhuurders naast elkaar staan: "In de indeling naar woonsituatie vallen groepen met samen 34% van de inwoners positief uit. Daarnaast gaan particuliere verhuurders als afzonderlijk bekeken groep licht achteruit." Tel hen niet nogmaals bij de bevolkingsnoemer op. Een neutrale groepsscore betekent bovendien niet dat ieder individu niets merkt.
- **Zekerheid en waardekeuzes preciezer verwoorden.** "Een score van 100 zou betekenen dat het huidige beleid al het beste is wat we konden vinden" wordt duidelijker als "Bij 100 hebben we geen alternatief gevonden dat met voldoende zekerheid beter is." Bij de WOZ-cap is D5 = +1 bevestigd, maar "Wie regeldruk minder zwaar laat wegen, komt hier anders uit" is geen gepubliceerde gevoeligheidsvariant. Formuleer dat als mogelijke afhankelijkheid of onderbouw het met een aparte berekening. "Grotendeels hetzelfde" bij robuustheid betekent hier minstens de helft overlap in wijzigingen, geen identiek pakket.
- **Nog eenvoudiger taal.** De normhuurkaart bevat veel rekenparameters, een formule en code H12; de kaart over passend toewijzen bevat "Niet scorebaar zonder gekwantificeerde verhoging", terwijl de beoordeling in het dossier uitdrukkelijk indicatief mag zijn. Bewaar die details voor de onderbouwing en leg hier kort uit wat verandert en wat onbekend is. De ontbrekende precieze omvang blijft eerlijk vermeld.
- **Voorlopigheid behouden.** De proefstatus, het bewijslabel zwak, het aandeel 19%, de kostenmarkeringen en de tweemaal benoemde ontbrekende toegangsmeting zijn adequaat. Ze vormen geen afkeuringsgrond. Een link naar de onderliggende berekening, het kader, ijkpunt, dossier en toetsrapporten zou de controleerbaarheid volgens H10 verbeteren.

## Gecontroleerde claims en resultaten

| Claim of gegevenspad | Controle en resultaat |
|---|---|
| Goedkeuring en definitieve berekening | `dossier.status = goedgekeurd`, `resultaat.concept = false`; betaalbaarheid-huur heeft een goedgekeurd kader. De publicatieguard accepteert deze toestand terecht. |
| Publicatie reproduceerbaar | Het volledige script is met uitsluitend geheugenuitvoer uitgevoerd. De geproduceerde JSON is inhoudelijk exact gelijk aan het opgeslagen publicatiebestand. |
| Groepsmedianen volgens H11.40 | Alle 77 groepswaarden en 11 waarden voor laagste inkomens van de elf wijzigingen zijn onafhankelijk vergeleken met `mediaan` uit `lib/rekenmodel/kans.ts`: 88 van 88 gelijk. Alleen de drie normale runs tellen mee. |
| Pakketgroepen | Per maatregel eerst de mediaan, daarna optellen met omgekeerd teken bij schrappen, begrenzen op -2 tot +2. Alle zes hoofdnetscores zijn gelijk aan `resultaat.breedte.perGroep`. |
| Grootste winnaar en laagste inkomens | Huurders zonder toeslag +2 tegenover huurders met toeslag +1; laagste inkomens +1. Beide vaste zinnen zijn correct. |
| Zichtbaarheid van verlies | Particuliere verhuurders netto -1, expliciet in dezelfde samenvatting als de winnaars. Alle niet-neutrale kaartlabels hebben de juiste richting, ook bij schrappen. Geen kleurvoorkeur voor winst. |
| Breedte | 34,3650% positief, 0% negatief, 65,6350% neutraal op de hoofdindeling met 17.942.942 personen. Afgerond 34% en 0% correct; zie toelichting hierboven over de afzonderlijke verhuurdersgroep. |
| Hoofdgetal en marge | Beleidsscore 80,4446, band 74,3060-87,6631; gerenderd 80 en 74-88. Achterstand 19,5554, gerenderd 20 punten. Correct. |
| Bewijslabel en aanname | Aandeel 0,191919, label zwak: gerenderd 19% en voorlopige score. De normale runs bevatten geen direct gemeten effect bij de gewijzigde maatregelen. De aanname-uitleg klopt. |
| Europese posities en horizon | Lage inkomens nu 52,2136, huidig beleid 71,6898, voorstel 81,3065: afgerond 52/72/81 correct. Marktprijshuur nu 0, toekomst huidig beleid 0 en voorstel 0,3901: "verandert ... weinig" klopt. Horizon is het gemiddelde van 2030 en 2035. De werkelijke percentages ontbreken, zie blokkade 4. |
| Aantal wijzigingen en kandidaten | 42 maatregelen, 267 gewaardeerde pakketten, 7 toevoegingen en 4 schrappingen correct. De overige huidige maatregelen blijven staan. |
| Instrumenten en bedragen op kaarten | Alle elf kaartnamen, instrumenten en omvangvelden volgen het dossier, inclusief 2021-parameters voor normhuur, 50/100 euro huurverhoging, 33% WOZ-plafond, de twee vermogensgrenzen en het WWS-voorbeeld van 95 euro. Geen nieuwe bronwaarde verzonnen; wel taal- en kostenpresentatiefouten hierboven. |
| Kosten per huishouden | P50 14,4606, band 6,9521-24,0503 euro: gerenderd 14 en 7-24 correct. Isolatie is de enige toevoeging met positieve maatschappelijke kosten. Geschatte kosten herkenbaar aangegeven. |
| Begroting en dekking | Ondertekende centrale begrotingsmutatie 1.300 - 20 - 140 = 1.140 miljoen euro: gerenderd 1,1 miljard. Geen verwarring met maatschappelijke kosten. Dekking en betalers staan in de bestaande groepsbeoordelingen; zo bevat kamerhuurtoeslag een min voor eigenaar-bewoners. |
| Drie afwijkingen | Precies drie gewijzigde maatregelen hebben `overeenstemming = nee`. D5 bij loslaten WOZ-cap +1, D8 bij belastingverlaging -1 en D5 bij WWS-optimalisatie -1 zijn de juiste normale medianen. De budgettaire 140 miljoen klopt. De twee foutieve bron-/rekenverklaringen staan in blokkades 1 en 2. |
| Toegang | In het kader `rol = context`, geen schaal en geen bruikbare landelijke of EU-reeks volgens de vastgelegde criteria. Het ontbreken van een meetellend toegangssubdoel is duidelijk benoemd. Toegang kan nog via neveneffect D4 meetellen; de tekst beweert niet dat alle toegangseffecten verdwijnen. |
| Robuustheid en nieuwe trekkingen | Alle drie gevoeligheidsvarianten `beter = true`, overlap 0,5/0,5833/0,7692; `robuust = true`. Onafhankelijke controle P20 +14,8378 en P50 +19,1197: de positieve herhaling klopt. |
| Totstandkoming | Runmetadata: driemaal normaal en eenmaal spiegel, model grok-4.7 met vastgelegde instructiehash. De twee afkeuringen en derde goedkeuring staan in de toetsrapporten. Toets 2 verantwoordt 2.123 bronverwijzingen en twee afzonderlijk onderzochte uitzonderingen; de zin over ruim 2.100 citaten is daarmee verenigbaar. De gepubliceerde beleidsscore komt uit code. |

## Uitgevoerde controles en afbakening

- `npm test`: 21 tests, **21 geslaagd, 0 mislukt**.
- `node --import tsx -`: volledige herberekening met `berekenSubthema(kader, dossier)` en `assert.deepEqual` tegen het opgeslagen modelresultaat, uitgezonderd de drie opslagmetadata `berekend`, `kaderVersie` en `concept`: geslaagd. Inclusief alle kandidaten, uitsluitingen, banden, gevoeligheid en onafhankelijke controle.
- Dezelfde geheugencontrole: 88 medianen, alle hoofdnetscores, verhuurders -1, laagste inkomens +1, budget 1.140 miljoen en alle overgenomen hoofdvelden: geslaagd. Negen uitgesloten pakketten opnieuw gewaardeerd voor controle van de onjuiste vaste zin, zonder bestanden of beleidsvoorstel te veranderen.
- `python3 -` met `runpy.run_path('scripts/publicatie.py')`, onderschepte schrijfaanroep naar `io.StringIO` en uitgeschakelde `mkdir`: de volledige gegenereerde publicatie is exact gelijk aan de opgeslagen JSON. Alleen lezen en geheugenuitvoer. De twee genoemde indicatieve effecten zijn daarnaast tegen de schaal en richting van het model nagerekend.
- `node --import tsx -` met `react-dom/server.renderToStaticMarkup`: pagina succesvol gerenderd; de daadwerkelijke getallen, kaartteksten, verlieslabels en afwijkingsuitleg zijn in de uitvoer gecontroleerd.

Alleen dit toetsrapport is gewijzigd. Geen code-, JSON-, status- of stappenplanwijzigingen, geen build of deployment voor deze uitsluitend documentaire oplevering. Geen git-schrijfacties conform de laatste omgevingsinstructie; de runner legt het rapport vast.

Oordeel: afgekeurd.
Blokkerende punten: zes, onjuiste CPB-conclusie, onjuiste uitleg rekengewicht Raad van State, onjuiste claim over uitgesloten pakketten, ontbrekende werkelijke percentages, jargon op laag 2 en kosten bij schrappen zonder juiste betekenis.
