# Kadertoets bestaanszekerheid, versie 3

Datum: 2026-11-26. Toetser: onafhankelijke pc-toetser (Finn/Codex).

## Reikwijdte

Hertoets volgens `.claude/agents/pc-toetser.md`, `docs/methodiek.md` 4.1, 4.2 en H11.11, H11.22, H11.26, H11.38, H11.47, H11.48 en H11.50. Alleen B1-B3, herstelpunten H1-H6, acht nieuwe bronnen BES-052 t/m BES-059 en de wijzigingen aan het goedgekeurde subthema `minimuminkomen-armoede` zijn beoordeeld. De aangeleverde mechanische uitkomst is 109 verwijzingen, 108 ok en 1 URL-fout. Geen brede nieuwe rondgang.

## Oordeel per subthema

| Subthema | Oordeel | Bevinding |
|---|---|---|
| `minimuminkomen-armoede` | **goedgekeurd** | Alleen de toelichtingen zijn gewijzigd: CBS-armoede 3,0 procent en de SEC-aandelen 3,4 en 2,7 procent. De meetellende indicatoren, schalen en basislijnen zijn ongewijzigd. |
| `schulden` | **afgekeurd** | B3 is inhoudelijk hersteld: `rondkomen-subjectief` noemt personen in particuliere huishoudens en BES-052 onderbouwt de persoonsweging. De geregistreerde BES-052-URL is een niet-toegankelijke archieflink; de aangeleverde bronnencheck meldt één URL-fout zonder ID. Dit laat de herleidbaarheid van de noemerclaim in de bronregistratie onopgelost (blokkerend punt 1). |
| `aow-ouderen` | **goedgekeurd** | H1 is verwerkt: AIO-niet-gebruik telt nu als tweede meetellende indicator. De CBS/SVB-meting uit 2018 en de afwijkende Rekenkamermethode uit 2017 staan naast elkaar, met een band voor de korte reeks. |
| `toeslagenstelsel` | **goedgekeurd** | B1 is opgelost: niet-gebruik van zorgtoeslag en huurtoeslag zijn twee meetellende indicatoren, elk met ankerschaal en basislijnband. Kindgebonden budget blijft context; de SZW-synthese wordt niet als bewijs voor huur- of zorgtoeslag gebruikt. |
| `arbeidsongeschiktheid` | **goedgekeurd** | B2 is opgelost met twee zelfstandige uitkomsten: armoede onder arbeidsongeschikten en arbeidsparticipatie van gedeeltelijk arbeidsongeschikten in de WGA. De WIA-toegangsdrempel blijft context. Acht metingen na de benoemde meetwijziging voldoen aan de H11.16-regel voor een standaardtrend na reeksbreuk; de ankerschaal verandert die trendregel niet. |

Het kader als geheel blijft **goedgekeurd**. Alleen `status` per subthema is beoordeeld en gezet.

## Blokkerend punt

1. **Schulden, bronherleidbaarheid van de noemer.** Bestand `bronnen.json`, bron `BES-052`, URL naar de gearchiveerde Eurostat-pagina over de methode voor economic strain. Deze specifieke URL was bij controle niet toegankelijk; de meegeleverde mechanische uitkomst meldt één URL-fout maar noemt de bron-ID niet. De claim over de persoonsweging is bevestigd met actuele Eurostat-methodologie, maar die vervangt de niet-werkende geregistreerde bronverwijzing niet. **Dit blokkeert op integriteit volgens H11.47a zolang de gebruikte bron niet via een controleerbare URL in het bronregister is terug te vinden.** Route: **onderzoeker**, vervang de dode URL door de actuele officiële Eurostat-methodologie en laat de bronverwijzing opnieuw controleren. Dit is geen heropening van de inhoudelijke correctie van B3.

## Herstelpunten H1-H6

1. **H1 verwerkt.** Schulden heeft nu `problematische-schulden-register` als tweede meetellende indicator. AOW heeft `niet-gebruik-aio` als tweede meetellende indicator.
2. **H2 verwerkt.** De ankerschalen bij zorg- en huurtoeslag, AIO en geregistreerde problematische schulden noemen nu de voorwaarden en band van H11.50; de toelichting bij niet-gebruik van bijstand blijft terecht zonder schaal.
3. **H3 verwerkt.** De AO-basislijn noemt de methodewijziging, de acht metingen na de breuk, de begrensde trend en de band. Dit sluit aan bij H11.16 en laat zien dat H11.50 geen algemene vrijstelling voor trends geeft.
4. **H4 verwerkt.** De oude CBS- en SEC-percentages zijn geactualiseerd. De toelichting presenteert afrondingsverschillen van 200 personen en huishoudens niet als exact sluitende totalen. Belastingen worden niet als maatschappelijke kosten behandeld.
5. **H5 verwerkt.** Voor AIO zijn de CBS/SVB-schatting (2018) en Rekenkamerband (2017) met jaren en verschil in methode benoemd. Voor de reikwijdte van toeslagen is de passende CPB- en Panteia/Leiden-monitor gebruikt.
6. **H6 niet verwerkt.** In `signalering.json` verwijzen P-04, P-23 en P-24 nog naar `betalingsachterstand` en bevatten zij de oude toelichting. `kader.md` vermeldt wel de nieuwe koppelingen, maar verandert de signalering niet. Dit was in ronde 2 een herstelpunt zonder herafkeuring volgens H11.48 en leidt hier niet tot een nieuw blokkerend punt. Route voor de volgende reguliere signaleringsbewerking: **hoofdagent**.

## Steekproef nieuwe bronnen BES-052 t/m BES-059

| Bron | Gecontroleerde claim en resultaat |
|---|---|
| BES-052, Eurostat-methodologie | Een huishoudensantwoord over rondkomen wordt naar personen gewogen met RB050a; de indicatorpopulatie is personen in particuliere huishoudens. Claim inhoudelijk bevestigd. Geregistreerde archieflink niet toegankelijk; zie blokkerend punt 1. |
| BES-053, CPB Onbenut recht | Ondersteunt de reeksen en uitkomsten voor zorg- en huurtoeslag tot 2021. De toelichting benoemt de verschillen in indicatornoemer en gebruikt de korte reeksen met band, niet als tienjarige trend. |
| BES-054, Panteia/Universiteit Leiden | Tabel 1 geeft voor 2021 11,8% zorgtoeslag, 11,0% huurtoeslag en 8,0% kindgebonden budget; de tekst contrasteert zorg- en huurtoeslag met CPB. Correct als afwijkende monitor gebruikt, niet bij CPB-percentages opgeteld. |
| BES-055, UWV Monitor 2025 | Tabel 1.2 geeft WGA-gedeeltelijk 47,2; 46,3; 47,9; 49,2; 48,8; 48,3 procent voor 2019-2024. Huidige waarde, richting en indicatoromschrijving sluiten op de tabel aan. |
| BES-056, Algemene Rekenkamer | De bron geeft 48 tot 56 procent AIO-niet-gebruik voor 2017 en de daarbij behorende huishoudensband. Kader noemt dit terecht als andere methode dan CBS/SVB. |
| BES-057, SZW/CBS/SVB-notitie | De bron geeft 29,8 procent potentieel rechthebbende huishoudens op peildatum 1 januari 2018. Kader noemt de benadering en zet de afwijkende Rekenkamermethode ernaast. |
| BES-058, CPB-publicatiepagina | Publicatie betreft dezelfde CPB-studie over niet-gebruik van huur- en zorgtoeslag en het kindgebonden budget. Geen zelfstandige cijferclaim eraan toegeschreven. |
| BES-059, CBS Schuldenproblematiek in beeld | De bron geeft 8,6 procent huishoudens in 2015 en 8,3 procent in 2018. Kader gebruikt de waarden als afzonderlijke meetjaren en meldt dat latere dashboardjaren niet zijn geopend. |

De nieuwe schalen en richting zijn steekproefsgewijs nagegaan. Toeslagpercentages hebben een laag-niveau, duidelijk benoemde indicatorrichting en een band op de korte reeks. De AIO-band laat het verschil tussen methoden zien. Voor AO is de richting van participatie gekoppeld aan het in BES-040 genoemde doel van volledige maatschappelijke participatie voor mensen met een beperking en arbeidsmogelijkheden. De ankers gebruiken het probleemvrije nulpunt of de expliciet beschreven bovengrens en de slechtste waargenomen waarde; de korte meetreeksen zijn in de toelichtingen zichtbaar.

## Niet gecontroleerd

Geen volledige herhaling van de 109 verwijzingen, geen brede nieuwe bronzoektocht en geen herbeoordeling buiten de genoemde scope. Geen wijzigingen aangebracht aan `signalering.json`, de broninhoud, de toelichting van andere subthema's of overige bestanden.

## Verslag aan de hoofdagent

B1 en B2 zijn opgelost. B3 is inhoudelijk opgelost, maar `schulden` blijft afgekeurd totdat de BES-052-bronverwijzing weer controleerbaar is; dit is de enige blokkerende bevinding en de route is onderzoeker. H1-H5 zijn verwerkt; H6 blijft een niet-blokkerend herstelpunt voor de volgende signaleringsbewerking. De nieuwe AOW-indicator voor niet-gebruik AIO telt mee. Alleen `onderzoek/bestaanszekerheid/kader.toets-3.md` en de vijf subthema-statusvelden in `kader.json` zijn gewijzigd.
