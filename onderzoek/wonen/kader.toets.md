# Toetsrapport kader Wonen (versie 1)

Toetser: pc-toetser. Datum: 2026-10-31. Getoetst: `onderzoek/wonen/kader.json`, `kader.md`, `bronnen.json`.
Toetskader: `docs/methodiek.md` v1.1 met hoofdstuk 11 (v1.2-concept, punten 1-14), `docs/bronarchitectuur.md`, `onderzoek/README.md`.
Uitkomst bronscript (aangeleverd): 56 bronverwijzingen, alle citaten letterlijk gevonden, geen URL-fouten, geen onbekende ID's.

## Oordeel: **afgekeurd**

De rekenkundige basis is goed: alle percentielen, trends en groepsaantallen die ik heb nagerekend kloppen met de bron (zie de lijst onderaan). Het kader wijkt op een paar punten echter af van de methodiek, of bevriest bij goedkeuring keuzes die nog niet vastliggen of niet kloppen. Schaal, richting en subdoelen liggen na goedkeuring vast (methodiek 4.2), dus die punten moeten nu worden opgelost.

## Blokkerende punten

1. **`kader.json`, `betaalbaarheid-huur` > `overbelasting-huur-marktprijs` en `overbelasting-huur-gereduceerd`, `basislijn`: afwijking van H11.12.**
   H11.12 schrijft "geen verandering" alleen voor als er na de breuk **minder dan 5** meetjaren zijn. Na de breuk van 2021 zijn er precies 5 (2021-2025), dus geldt de gewone standaardtrend over 2021-2025. Volgens `kader.md` §2 is "op aanwijzing van de hoofdagent" toch "geen verandering" toegepast. De hoofdagent kan geen methodiekregel opzijzetten. Het verschil is groot: voor RENT_FR geeft de regel een basislijn van 0 in 2030 en 2035 (helling -2,84 vanaf 12,9), het kader 12,9. Door de begrenzing op 0-100 bepaalt dat ook of effecten zichtbaar zijn. Herstel: pas H11.12 toe zoals die luidt, of laat de eigenaar de regel wijzigen (bijv. "5 of minder") en verwijs daarnaar.

2. **`kader.json`, `woningbouw-aanbod` > `woningtekort`, `schaal` en `basislijn`: de schaal voldoet niet aan 4.2, en de basislijn wekt een te grote precisie.**
   - `schaal.basis` is `nl-25jaar`, maar de reeks beslaat 9 jaar (2018-2026). Het label klopt niet en 4.2 voorziet niet in een kortere reeks.
   - Binnen die 9 jaar zit een meetwijziging die niet is behandeld. Volgens de voetnoot bij Primos tabel 3.2 is de leegstand "In 2023 sterk verbeterd als gevolg van een betere koppeling tussen woningen en energieverbruiksmetingen", en sinds 2025 is de CBS Leegstandsmonitor een extra bron. De sprong van 3,9% (2022) naar 4,8% (2023) valt samen met een daling van de beschikbare leegstand van 90.000 naar 47.000. Dat is een reeksbreuk in de zin van H11.12. Toch is de schaal (P10 3,48, P90 4,82, dus een breedte van 1,34 procentpunt) over de hele reeks berekend.
   - Door die smalle schaal komt de huidige waarde 4,6 uit op ongeveer 16 punten, de basislijn 2030 (3,8) op ongeveer 76 en 2035 (2,9) op 100. Kleine meetverschillen worden zo grote scoreverschillen.
   - Bij `basislijn` zijn `laag` en `hoog` leeg. Het rekenmodel (`trekBand`) trekt dan steeds dezelfde waarde: geen onzekerheid. Primos waarschuwt zelf dat de productieveronderstelling "Mogelijk ... te optimistisch" is (p. 7 en par. 3.3). Een eenzijdige band naar boven ligt voor de hand.
   - Herstel: behandel de breuk volgens H11.12 of leg de schaal met een correct label aan de eigenaar voor (de methodiek heeft geen regel voor een reeks korter dan 25 jaar), en geef de basislijn een band met onderbouwing.

3. **`kader.json`, `koopmarkt-starters` > `toegang-starters`: de richting is strijdig met 4.2 en met de rest van het kader.**
   `eigenwoningbezit` is terecht `context`, omdat het politiek omstreden is of meer eigenwoningbezit beter is. `toegang-starters` gebruikt echter "aandeel eigenaar-bewoners onder huishoudens met een hoofdbewoner van 25-34 jaar", met `hoger-beter` en rol `verdeling`. Dat is dezelfde omstreden richting, alleen voor een leeftijdsgroep. Daardoor scoren maatregelen die het eigen huis bevoordelen beter dan maatregelen die de toegang tot huur verbeteren. De `richtingOnderbouwing` is bovendien `parlement` zonder bron. Herstel: kies een verdelingsindicator met breed gedragen richting (bijv. woonlastenoverbelasting of betaalbaarheid voor jonge huishoudens, ongeacht woonvorm) of maak deze indicator `context`.

4. **`kader.json`, `dakloosheid-sociale-huur`: de verplichte vrijheidsindicator ontbreekt, en er is geen kennislacune of context-subdoel.**
   `kader.md` §1 zegt zelf dat de verplichte urgentieregeling (WON-012) een gebod is, en dat 4.1 dan een vrijheidsindicator vraagt. In `kader.json` staat daar niets over: geen subdoel, geen context-indicator volgens H11.14, geen kennislacune. Bij `betaalbaarheid-huur` (KL-WON-016) en `koopmarkt-starters` (leennormen, KL-WON-011) is dit wel geregeld. Herstel: voeg een vrijheids- of contextsubdoel toe volgens H11.14, of een kennislacune op dezelfde manier als KL-WON-016.

5. **`kader.json`, alle subthema's behalve `betaalbaarheid-huur`: voorlopige definities kunnen niet worden bevroren.**
   Vier subdoelen hebben als indicator "definitie nog vast te stellen" of "voorlopig": `toegang-starters`, `leennormen`, `administratieve-lasten-verduurzaming` en `zoektijd-sociale-huur`. Volgens `kader.md` zijn drie subthema's "voorlopig". Methodiek 4.2 bevriest subdoelen en schalen bij goedkeuring, maar `kader.json` heeft geen veld dat aangeeft welk deel definitief is. Goedkeuring zou dus voorlopige definities vastleggen. Herstel (keuze voor de hoofdagent, eventueel met de eigenaar): werk de definities uit, of leg per subthema een status vast (bijv. `uitgewerkt` of `voorlopig`) zodat goedkeuring alleen het uitgewerkte deel bevriest. Leg dat laatste dan ook vast in `onderzoek/README.md`.

6. **`kader.json`, `overbelasting-huur-marktprijs.indicator` en `overbelasting-huur-gereduceerd.indicator`: een onzekere populatie staat er als feit.**
   In `kader.json` staat "vooral vrije sector" en "vooral sociale huur". `kader.md` §3 zegt "vermoedelijk", en KL-WON-003 meldt dat de herindeling niet officieel is bevestigd. Daarnaast reageren beide indicatoren op verschuivingen tussen segmenten. Zo valt sinds 1 juli 2024 een deel van de middenhuur onder de huurprijsregulering (Wet betaalbare huur). Als dat de indeling van Eurostat beïnvloedt, veranderen beide percentages zonder dat iemand andere woonlasten heeft. De daling van RENT_FR van 21,9 (2023) naar 14,3 (2024) kan hier deels door komen. Scorers moeten effecten "in de eenheid van de indicator" geven (5.3) en kunnen dat niet betrouwbaar zonder te weten wie in welke groep valt. Herstel, minimaal: schrijf de indicatortekst voorwaardelijk, zet een expliciete waarschuwing voor samenstellingseffecten in `toelichting` en neem dit op in KL-WON-003. Beter: zie verbeterpunt 1.

## Verbeterpunten (niet blokkerend)

1. **De pilot weegt lage inkomens met een gereduceerde huur scheef en dempt effecten in de vrije sector.** Van de personen onder 60% mediaan valt 61,0% onder RENT_FR (ilc_lvho02, rskpovth=B_60, NL 2025). Wie een effect op `overbelasting-lage-inkomens` heeft, heeft dus vaak ook een effect op `overbelasting-huur-gereduceerd`. Dat geeft die groep binnen het subthema bijna dubbel gewicht. Tegelijk ligt RENT_MKT (39,5) boven de P90 (37,56): een verbetering tot 1,94 procentpunt levert 0 punten op. Samen bevoordeelt dit structureel maatregelen voor huurders met een laag inkomen in de gereguleerde sector boven maatregelen voor de vrije sector. Overweeg een indicator die niet van de huursoort afhangt, en benoem de overlap in `kader.md`.
2. **Begrenzing op 0-100 bij basislijnen buiten de schaal.** Bij RENT_MKT (2030/2035), `warm-wonen-lage-inkomens` (30,0 en 38,8 boven P90 32,2), `overbelasting-eigenaren-hypotheek` (0,2 en 0,0 onder P10 1,02) en `overbelasting-lage-inkomens` in 2035 (15,8 onder P10 16,3) vallen effecten geheel of deels weg. Dat is een methodiekkwestie (4.3), maar het kader moet het per subdoel melden zodat de hoofdagent of eigenaar kan beslissen.
3. **`overbelasting-eigenaren-hypotheek` (OWN_L): de definitie werkt politiek ongelijk uit.** Eurostat telt bij eigenaren "mortgage interest payments net of any tax relief", maar geen aflossing (WON-003). Minder hypotheekrenteaftrek verslechtert deze indicator dus direct, terwijl aflossingseisen niet meetellen. NL zit bovendien al op de P10 en de basislijn gaat naar 0, dus de indicator onderscheidt nauwelijks tussen maatregelen. Meld dit in de `toelichting` voordat er gescoord wordt.
4. **KL-WON-002 is verouderd.** H11.1 regelt nu de schaal van het kosten-subdoel (50 punten per € 500 per huishouden). Pas de lacune aan of sluit hem.
5. **De `uitkomstdoelen` van het kosten-subdoel botsen met H11.6.** Elk kosten-subdoel heeft `D8` en `D1`. Volgens H11.6 tellen neveneffecten alleen op uitkomstdoelen die niet al door subdoelen worden gemeten. Daardoor tellen de houdbaarheidscheck (D8) en alle neveneffecten op D1 in geen enkel Wonen-subthema mee. Hetzelfde geldt voor D5 in `woningbouw-aanbod` (via `doorlooptijd-woningbouw`) en D7 in `verduurzaming` (via `warm-wonen`). Controleer of dat zo bedoeld is. Zo niet, beperk de labels.
6. **`doorlooptijd-woningbouw` als vrijheidsindicator.** De bron (WON-012) zegt dat de bouw zelf 2 à 3 jaar duurt en dat vertraging "in alle fasen" ontstaat. Doorlooptijd meet dus meer dan regeldruk. Kortere beroepsprocedures raken ook de rechtsbescherming, die ook onder D5 valt, dus of korter beter is, is niet breed gedragen in de zin van H11.14. Het richtingcitaat is een kop uit de inhoudsopgave ("Versnellen van procedures"); de tekst van §3.1.9 is een sterker citaat. Als `jaar` staat 2024, maar het is een uitspraak in een MvT, geen meting.
7. **De claim van 68,6% in `overbelasting-lage-inkomens.toelichting`** klopt (nagerekend), maar de URL van WON-017 in `bronnen.json` filtert op `rskpovth=TOTAL`. De waarde staat alleen in de B_60-variant. Voeg een bron-ID toe of pas de URL aan.
8. **`efg-labels`:** het `politiekDoel` (0) komt uit een NPA-afspraak die alleen voor corporatiewoningen geldt, terwijl de indicator de hele voorraad meet. De populatie verschilt dus. De `richtingOnderbouwing.soort` is `parlement`, maar de NPA is een afspraak van Rijk, Aedes, VNG en Woonbond.
9. **`woningtekort`:** het kabinetsdoel van 2% geldt "in elke woondealregio", niet landelijk. Dat staat wel in `kader.md` maar niet in `politiekDoel`. Het citaat staat op pdf-pagina 3, niet op p. 4. Primos noemt het acceptabele tekortpercentage zelf "een politieke afweging"; neem dat op in `richtingOnderbouwing.toelichting`.
10. **Groepsindeling:**
    - Dat iedereen in precies één groep valt, is niet aangetoond. Dakloze mensen met een briefadres of in de maatschappelijke opvang kunnen ook in 86127NED of bij de institutionele huishoudens zitten (KL-WON-014 benoemt dat). Bij overlap wordt de restgroep kleiner of zelfs negatief.
    - `institutioneel` staat op `kwetsbaar: false` terwijl het criterium "niet toetsbaar" is. Dat is een keuze, geen uitkomst van het criterium. Maak dat expliciet in de `kwetsbaarOnderbouwing`, of gebruik een waarde "onbekend" als het formaat dat toelaat.
    - `huur-zonder-huurtoeslag` (3,7 miljoen) mengt corporatiehuurders en vrije sector. Groepseffecten van maatregelen voor één segment worden daardoor vaag; dat is gedeeltelijk gedekt door KL-WON-005.
11. **Inkomensindeling ontbreekt.** H11.13 laat harde regel 6.2.1 altijd gelden voor de groep met inkomen "laag", maar nergens staat wat laag, midden en hoog zijn (bijv. CBS-kwintielen of -tertielen) en hoe groot die groepen zijn. Leg dat vast in het kader of in de methodiek, zodat scoringsruns hetzelfde bedoelen.
12. **Formaat:** `basislijn.methode` heeft de waarden `afgeleid-door-rekenmodel` en `null`, die niet in de lijst van `onderzoek/README.md` staan. KL-WON-015 staat na KL-WON-016. Het rekenmodel heeft hier geen last van, maar het formaat moet kloppen.

## Gecontroleerde claims

Nagerekend met de Eurostat-API en de CBS-OData (opgehaald op 2026-10-31), en met de pdf's en de html van WON-012/013/014.

| # | Claim | Resultaat |
|---|---|---|
| 1 | ilc_lvho07a B_60 NL 2025 = 29,9; P10/P25/P75/P90 = 16,30/20,45/31,70/44,76; EU-27 = 29,0 | Klopt (EU27_2020 = 29,0) |
| 2 | Helling 2016-2025 -1,412; basislijn 22,8 (19,3-29,9) en 15,8 (8,7-29,9) | Klopt (-1,4115) |
| 3 | RENT_MKT NL 2025 = 39,5; schaal 14,00/18,25/27,00/37,56; sprong van 22,8 (2020) naar 40,7 (2021); helling 2021-2025 +0,010 | Klopt. Toegepaste regel wijkt af (blokkerend punt 1) |
| 4 | RENT_FR NL 2025 = 12,9; 26 landen, DK ontbreekt; schaal 2,95/4,40/10,325/13,10; helling 2021-2025 -2,84 | Klopt. Toegepaste regel wijkt af (blokkerend punt 1) |
| 5 | Herindeling ilc_lvho02: RENT_MKT 30,1 naar 4,0 en RENT_FR 0,8 naar 25,9 (2020-2021); 5,5 en 25,7 in 2025 | Klopt. Officiële bevestiging ontbreekt (KL-WON-003) |
| 6 | 68,6% van de personen onder 60% mediaan is huurder | Waarde klopt, maar niet onder de URL in bronnen.json (verbeterpunt 7) |
| 7 | OWN_L 1,1; schaal 1,02/10,84; helling -0,175 | Klopt. Definitie werkt politiek ongelijk uit (verbeterpunt 3) |
| 8 | OWN 68,8; schaal 60,2/90,44; helling +0,013 | Klopt |
| 9 | Overbewoning B_60 13,4; schaal 12,6/41,6; helling +0,002 | Klopt |
| 10 | Woning niet warm kunnen houden, B_60: 21,3; schaal 8,14/32,2; helling +1,749; basislijn 30,0 (21,3-34,4) en 38,8 (21,3-47,5) | Klopt. Basislijn boven P90 (verbeterpunt 2) |
| 11 | 86127NED 2024: 11.341,2 / 2.443,8 / 3.722,3 (samen 17.507,3 = totaal); armoede 0,6 / 9,4 / 6,9; tot 125%: 43,8; tot 150%: 64,6 / 18,7 / 3,3 | Klopt. `PersonenArmRelatief_22` is volgens DataProperties "het percentage personen in arme huishoudens", dus het criterium van H11.13 is goed toegepast |
| 12 | Groepstotaal 17.942.942 | Klopt rekenkundig. Overlap niet uitgesloten (verbeterpunt 10) |
| 13 | 85616NED 26,6 / 30,6 / 33,0; helling 3,2; band 52,2 en 68,2 | Klopt |
| 14 | WON-012: einde dakloosheid in 2030 | Het citaat draagt het doel (Nationaal Actieplan, Lissabon Verklaring) |
| 15 | WON-012: doorlooptijd gemiddeld tien jaar | Klopt, maar de bron maakt onderscheid tussen bouwtijd en andere fasen (verbeterpunt 6) |
| 16 | WON-013: 4,6% in 2026, 3,6% in 2031, 1,9% in 2041; tabel 3.2; interpolatie 3,8 en 2,9 | Klopt. Meetwijziging 2023/2025 en waarschuwing voor optimisme niet verwerkt (blokkerend punt 2) |
| 17 | WON-014: 2% en risico op leegstand onder 2% | Klopt. Geldt per woondealregio; pdf-pagina 3 (verbeterpunt 9) |
| 18 | CBS-woonquote 2024: 25,4 / 34,2 / 33,0 / 18,7 | Klopt |
| 19 | WON-003: definitie van overbelasting en het Social Scoreboard | Klopt. Eigenaren: alleen rente, geen aflossing (verbeterpunt 3) |

Niet van toepassing in de kaderfase: kwadranten, steelman, spiegelrun, blind scoren en publiekstekst. Eenzijdigheid is alleen op het niveau van indicatoren getoetst (blokkerende punten 3 en 6, verbeterpunten 1 en 3).
