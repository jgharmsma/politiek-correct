# Kadertoets Bestaanszekerheid en sociale zekerheid, versie 2

Datum: 2026-11-26. Toetser: onafhankelijke pc-toetser (Finn/Codex).

## Reikwijdte

Getoetst: `kader.json` versie 2, `kader.md` en `bronnen.json`, met `signalering.json` (goedgekeurd) en `verkenning.json` als invoer. Leidend: `docs/methodiek.md`, inhoudelijk tot en met v1.17, in het bijzonder H4, H9, 8.9 en H11.47-48; daarnaast `docs/bronarchitectuur.md`, `onderzoek/README.md` en lessen 1-33 van `pc-onderzoeker.md`.

`kader.toets.md` is het eerdere rapport van 31 oktober, zelf al aangeduid als ronde 2. Dit rapport toetst de nieuwe kaderversie en is geen nieuwe volledige afkeurronde van de al goedgekeurde onderdelen. De drie oorspronkelijke blokkerende punten (D4-labels, richting als wet, definitie-asymmetrie) blijven opgelost. Ongewijzigde bevindingen worden volgens H11.48 uitsluitend bij integriteit opnieuw blokkerend; de nieuwe uitwerking van arbeidsongeschiktheid, toeslagen en de nieuwe indicatoren zijn inhoudelijk beoordeeld. De eerdere goedkeuring van de Eurostat-kern van schulden blijft inhoudelijk staan, maar de nieuwe contextindicator bevat een integriteitsfout.

Aangeleverde bronnencheck: **89 verwijzingen in kader.json, alle ok**. Dit is de aangeleverde mechanische uitkomst, geen door mij opnieuw gedraaide volledige bronnencheck. Zelf 19 geregistreerde bron-URL's opgehaald en de hieronder genoemde claims inhoudelijk gecontroleerd, plus aanvullende Eurostat-methodologie voor de noemer. Werkbestanden staan uitsluitend in `/tmp/pc-kadertoets-bfa3/`.

## Oordeel per subthema

| Subthema | Oordeel | Meetellende indicatoren zonder kosten | Motivering en vervolg |
|---|---|---:|---|
| `minimuminkomen-armoede` | **goedgekeurd** | 2 | Armoederisico en armoedekloof hebben passende definities, EU-schalen, gedragen richting en controleerbare basislijnen. Kosten volgen nu 4.4. Toegang, voorwaarden, werkprikkel en de beperking van de inkomensmaat zijn zichtbaar als indicator of lacune. Geen blokkerend punt. Het kader is klaar voor de pilotinventaris; zie de afzonderlijke verkenningsvoorwaarde hieronder. |
| `schulden` | **afgekeurd** | 1 | De eerder goedgekeurde achterstandsindicator en zijn schaal/basislijn kloppen. Nieuwe contextindicator `rondkomen-subjectief` verwisselt personen en huishoudens: blokkerend punt B3. De brede signalen hebben inhoudelijk een plek gekregen. |
| `aow-ouderen` | **goedgekeurd** | 1 | Eerder goedgekeurde Eurostat-indicator, schaal en basislijn blijven juist; de CBS-herziening en AIO-snapshot zijn correct overgenomen. Geen nieuwe integriteitsfout. Het al bestaande tekort aan een tweede meetellende indicator is herstelpunt H1, geen heropening van de eerdere goedkeuring onder H11.48. |
| `toeslagenstelsel` | **afgekeurd** | 0 | Nog geen bruikbare meetellende uitkomst, schaal of basislijn; de nieuwe snapshot maakt het kader niet scorebaar. Blokkerend punt B1. Dit onderdeel was eerder concept en niet goedgekeurd. |
| `arbeidsongeschiktheid` | **afgekeurd** | 1 | De nieuwe CBS-meting en ankerschaal zijn inhoudelijk juist, maar de nu ter goedkeuring aangeboden set mist een tweede meetellende uitkomst volgens H11.38. Blokkerend punt B2. De korte basislijnreeks vraagt toelichting, zie H3. |
| Kader als geheel | **goedgekeurd** | | Het pilot-subthema is goedgekeurd, conform de opdracht en H11.17. Alleen goedgekeurde subthema's liggen vast; dit is geen themabrede publicatiegoedkeuring. |

**Pilot en verkenning.** Het kader van `minimuminkomen-armoede` kan door naar een inventaris. De aangeleverde verkenning heeft nog top-level `status: afgekeurd` en voor dit subthema `concept`; dit rapport keurt die verkenning niet goed en herstelt haar status niet. De invoer bevat inmiddels kostendelersnorm en sancties, concrete tegenwerpingen, twee buitenlandse systeemalternatieven en AI-instrumenten bij beide beslissende aannames. Laat de eigen hersteltoets van de verkenning haar open punten en vrijgave afhandelen, en neem vervolgens alle oplossingen mee naar de pilotinventaris (H7, H11.65-66). Start de overige inventarissen pas na de volledige pilot tot en met publiekstoets. Er is geen nieuwe kaderherstelronde voor het pilot-subthema nodig.

## Blokkerende punten

1. **B1, toeslagenstelsel: geen meetellende uitkomst.** Bestand `kader.json`, `subthemas[id=toeslagenstelsel].subdoelen`: `niet-gebruik.schaal` en beide horizonwaarden zijn null; `uitvoeringslast-toeslagen` is ongemeten en terugvorderingen zijn context. Er zijn dus nul meetellende indicatoren, terwijl 4.1/4.2 en H11.38 een scorebare set verlangen. **Dit is materieel volgens H11.47b omdat het rekenmodel hier uitsluitend kosten en bijeffecten zou kunnen afwegen en geen verbetering van de centrale uitkomst meet.** Route: **onderzoeker**, werk een onderbouwde meetellende set met schaal en basislijn uit, met behoud van de symmetrie. Pas H11.50 letterlijk toe: minder dan drie metingen sluit een ankerschaal niet categorisch uit; in dat geval is ook een basislijn met band vereist. De herhaalde bewering in `kader.md` paragraaf 5 en in `niet-gebruik` dat drie metingen altijd verplicht zijn, is onjuist. Een snapshot of eerlijk benoemde onzekerheid is op zichzelf geen afkeurreden; het ontbrekende scorebare kader wel.

2. **B2, arbeidsongeschiktheid: onvolledige nieuwe meetellende set.** Bestand `kader.json`, `subthemas[id=arbeidsongeschiktheid].subdoelen`: alleen `armoede-arbeidsongeschikten` telt mee. `maatschappelijke-kosten` telt volgens H11.38 niet voor de vereiste twee tot vijf indicatoren; `wia-toegang` is context zonder meting. De nieuwe schaal lost het eerdere ontbreken van een meetlat op, maar maakt de set nog niet volledig. **Dit is materieel volgens H11.47b omdat bij goedkeuring alleen armoede binnen de SEC-groep arbeidsongeschikte de gemeten opbrengst zou bepalen, terwijl de toegang en participatiekant uit de verkenning geen tweede gemeten uitkomst krijgt en daardoor de pakketafweging kan veranderen.** Route: **onderzoeker**, vul een tweede inhoudelijk zelfstandige uitkomst met schaal en basislijn aan; toets daarbij overlap volgens H11.30/33 en gebruik H11.50 waar een reguliere schaal ontbreekt. Een middel als de WIA-drempel zelf mag geen doelindicator worden. Dit is de eerste inhoudelijke beoordeling van dit eerder voorlopige subthema, niet de heropening van een goedgekeurd onderdeel.

3. **B3, schulden: verkeerde populatie bij rondkomen.** Bestand `kader.json`, `subthemas[id=schulden].subdoelen[id=rondkomen-subjectief]`, velden `omschrijving`, `indicator` en `eenheid`; tevens `kader.md` paragraaf 3. De som 1,7 + 5,6 + 12,5 = 19,8 klopt, maar betreft **personen in particuliere huishoudens** met minstens enige moeite met rondkomen, niet 19,8 procent van de huishoudens. De categorie is een huishoudensantwoord dat op persoonsniveau wordt gewogen. De geopende [Eurostat-methodologie economic strain](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=EU_statistics_on_income_and_living_conditions_(EU-SILC)_methodology_-_economic_strain), onderdelen Description en Calculation method 9, noemt personen en de persoonsweging RB050a. **Dit blokkeert op integriteit volgens H11.47a: de bron draagt de opgegeven noemer niet, ook al is de indicator slechts context.** Route: **onderzoeker**, herstel populatie en label samen en neem de definitiebron op; maak dezelfde correctie in P-04 van de signalering via de eigen herstelroute. Nibud blijft een andere vraag/populatie en mag niet worden opgeteld. De signalering is hier alleen invoer en is niet door mij gewijzigd.

## Herstelpunten en verbeterpunten, zonder extra kaderherstelronde

1. **H1, aantal indicatoren bij al goedgekeurde subthema's.** `schulden` en `aow-ouderen` tellen elk maar één meetellende indicator, exclusief kosten en context (H11.38). De vorige toets keurde die set onder v1.2 goed; die ongewijzigde keuze wordt nu niet alsnog als nieuwe materiële afkeurgrond gebruikt (H11.48). Verwerk dit bij de volgende inhoudelijke kaderwijziging, zonder dubbel meten. Bij schulden blijft alleen de nieuwe integriteitsfout B3 blokkerend.

2. **H2, onjuiste korte samenvatting van H11.50.** Ook bij `niet-gebruik-bijstand`, `niet-gebruik-aio`, KL-BES-005/015/020 en `kader.md` wordt minder dan drie metingen te absoluut als uitsluitingsgrond voor een ankerschaal gebruikt. H11.50 kent juist de voorwaarde van een basislijn met band bij een korte reeks. Onderzoek die mogelijkheid; maak geen anker of basislijn zonder onderbouwing. Dit heropent de goedgekeurde inkomenskern niet: de toegangsbeperking is eerlijk zichtbaar en de onzekerheid wordt niet als bronwaarde voorgesteld. Bij toeslagen hoort de uitwerking wel bij B1 omdat daar anders geen enkele uitkomst meetelt.

3. **H3, basislijn arbeidsongeschiktheid.** De acht geopende metingen leveren rekenkundig de opgegeven helling -1,458333 en de begrensde waarden 4,1 met band 0 tot 4,8 voor beide horizonnen. Acht metingen zijn echter geen tien volgens H11.11/26. Leg bij herstel van dit subthema expliciet vast hoe de gekozen basislijn aan die regels voldoet, of welke gedocumenteerde reeksbreukregel uit H11.12/16 van toepassing is; H11.50 verruimt de schaalkeuze en geeft geen algemene vrijstelling voor een standaardtrend. Dit is niet als afzonderlijke nieuwe integriteitsafkeuring gebruikt: de korte reeks, voorlopige laatste waarde en ruime band worden eerlijk genoemd.

4. **H4, verouderde toelichtingen en afronding.** `armoederisico.toelichting` noemt nog 3,1% CBS-armoede en oude SEC-percentages 3,9%/3,0%; de actuele groepsdata en KL-BES-003 noemen 3,0% totaal en 3,4%/2,7%. KL-BES-013 herhaalt de oude SEC-percentages. Actualiseer de toelichtingen. KL-BES-014 zegt nog dat belastingdruk via het kostensubdoel loopt; dat past niet bij de terecht gewijzigde omschrijving van maatschappelijke kosten. Belastingen zijn overdrachten en horen bij inkomen/groepen, budget en het niet dubbel getelde deel van de bijeffecten (4.4). Acht afgeronde SEC-bladcategorieën plus institutioneel en rest tellen op tot 17.942.742, 200 minder dan `totaalPersonen`; de lacune noemt de afronding al, maar `kader.md` paragraaf 7 en KL-BES-006 mogen niet zeggen dat die bladsom exact het totaal volmaakt. Ook de afgeronde inkomenskwintielen verschillen samen 200 huishoudens van hun tabeltotaal. Geen ontbrekende bevolkingsgroep aangetoond.

5. **H5, AIO en bronreikwijdte toeslagen.** BES-046 paragraaf 3.1.2 geeft naast CBS circa 30% in 2018 ook de Rekenkamerband 48-56% in 2017. Noem beide met jaar en methode bij de AIO-snapshot; de geciteerde CBS-claim is op zichzelf juist. De tabellen van deze SZW-synthese bevatten huur- en zorgtoeslag niet; er staat geen rij met `na` voor die twee regelingen. Hun ontbreken in deze bron bewijst geen datalacune over het hele toeslagenstelsel. Zoek daarvoor bronnen met de juiste reikwijdte bij herstel van B1.

6. **H6, koppelingen en scoringsinstructies.** Werk later de signaleringsverwijzingen P-04/P-23/P-24 bij naar de nieuwe context-ID's. Ze verwijzen nog naar `betalingsachterstand`, met een toelichting die de verschillende definities correct onderscheidt; inhoudelijk zijn hun blinde vlekken nu afgedekt. P-17/P-19 zijn alleen signalen en hebben inmiddels KL-BES-019, dus geen materiële ontbrekende brede koppeling. Houd de bestaande waarschuwingen over het samenstellingseffect van de armoedekloof, vermogen/imputed rent en overlap tussen subthema's zichtbaar in het sjabloon en de latere dossiertoets. Een werkaanbod- of middeninkomenseffect mag alleen buiten het reeds gemeten inkomen als bijeffect meetellen (H11.6, les 33).

## Alle brede problemen uit de signalering

Alle zes records met `klasse: breed` hebben een inhoudelijke plek. Er is geen breed record met koppeling `geen`; de koppeling hoeft volgens 8.9 geen meetellend subdoel te zijn.

| Probleem | Plaats in kader versie 2 | Beoordeling |
|---|---|---|
| P-01, ervaren belang van inkomen/armoede | `minimuminkomen-armoede/armoederisico` | Geen enquêtepercentage als armoedewaarde of schaal gebruikt. |
| P-02, CBS-armoede en langdurige armoede | KL-BES-003 | Verschil CBS- en Eurostat-grens expliciet; oude 3,1% in een toelichting actualiseren, H4. |
| P-03, Europese armoede en inkomenstekort | `armoederisico`, `armoedekloof` | Beide definities en waarden herkenbaar opgenomen. |
| P-04, subjectief rondkomen | `schulden/rondkomen-subjectief`, KL-BES-021 | Onderwerp afgedekt; noemer fout, B3. |
| P-23, financiële zorgen | `schulden/financiele-zorgen`, KL-BES-021 | 28,1% personen 18+, geen vermenging met Nibud. |
| P-24, geregistreerde problematische schulden | `schulden/problematische-schulden-register`, KL-BES-018 | 8,6% huishoudens op 1 januari 2025; niet als Eurostat-achterstand voorgesteld. |

Voor elk subthema is tevens kosten, verdeling, vrijheid/voorwaarden en toegang nagegaan. Minimuminkomen heeft een gemeten verdelingsindicator; schulden, AOW en arbeidsongeschiktheid meten een afgebakende lage-inkomens- of doelgroep. Toeslagen heeft alleen een ongeschaalde snapshot; de terugvalregel verdeling uit 4.1 vervangt geen ontbrekende scorebare uitkomst. Bovenkant, participatie en niet gemeten toegang zijn als context of lacune benoemd. Kwetsbaarheid volgt het vaste CBS-criterium, met institutioneel en rest kwetsbaar bij ontbrekende data; laagste inkomens blijven apart beschermd.

## Zelf geopende bronnen en gecontroleerde claims

De BES-ID's verwijzen naar de exacte URL en filters in `bronnen.json`. De vier EU-doorsneden zijn opnieuw uit de API gelezen, uitsluitend voor de 27 lidstaten en zonder het EU-aggregaat. P10/P25/P75/P90 zijn met lineaire interpolatie nagerekend; dit zijn schaalparameters, geen door mij berekende beleidsscores.

| Bron | Gecontroleerde claim | Uitkomst |
|---|---|---|
| BES-001, Eurostat ilc_li02 totaal | NL 13,4; 27 landen, percentielen 12,04/13,40/19,05/20,24 | Juist. |
| BES-006, Eurostat ilc_li11 | NL 16,0; percentielen 16,62/18,35/24,50/26,36 | Juist; diepte ten opzichte van de grens, geen aandeel armen. |
| BES-009, Eurostat ilc_li02 Y_GE65 | NL 15,2; percentielen 8,94/11,80/25,25/35,90 | Juist; 65-plus, geen Nederlandse AOW-leeftijd. |
| BES-043, Eurostat ilc_mdes05 B_60 | NL 11,2; percentielen 10,64/13,35/23,00/31,98 | Juist; personen onder 60% mediaan, niet eerste kwintiel. |
| BES-016, CBS 86127NED 2024 | Acht SEC-aantallen en armoedepercentages, waaronder 544,3 duizend/5,1% arbeidsongeschikt | Juist; afrondingsverschil 200 personen, H4. |
| BES-017, TableInfos 86127NED | Definitie, populatie en revisie | Nieuwe CBS/SCP/Nibud-methode; particuliere huishoudens met waargenomen inkomen; 2018-2024 definitief en 2025 voorlopig; wijziging 25 november 2026. Studentenhuishoudens apart, buiten arm/niet-arm. |
| BES-018, DataProperties 86127NED | Eenheid groepsaantallen en armoede | Personen x 1.000, armoede in procenten; geen huishoudensaantallen. |
| BES-019, SEC-codelijst | Codes van de acht bladcategorieën | Labels kloppen; de hele uitsluitende dekking is niet opnieuw bewezen. |
| BES-020, CBS 85496NED | Bevolking 2024 17.942.942, institutioneel 289 duizend | Juist; aftrekking met tabeltotaal levert 142.242 rest. |
| BES-023, CBS 71486ned | Noemer kosten 8.474.674 particuliere huishoudens op 1 januari 2026 | Juist; landelijk totaal en passende huishoudenseenheid. |
| BES-040, Europese pijler | Principes 14, 15, 17, 19 en 20 als richtingsgrond | Dragen minimuminkomen, ouderdomsinkomen, inkomenssteun bij beperking, wonen en essentiële diensten. Geen exacte wettelijke indicatorgrens; `consensus` past. |
| BES-044, CBS 86127NED 2025 | Armoede SEC arbeidsongeschikte 4,8% | Juist, voorlopig. |
| BES-045, CBS 86127NED 2018 | Slechtste AO-meting 14,4% en ankers | Juist tegen de acht geopende jaarcijfers. Nul is de natuurlijke probleemvrije ondergrens; alternatief 3,6/10,8 klopt. H11.50 maakt deze schaal mogelijk. |
| BES-046, SZW-synthesestudie, p. 17-18 | Kindgebonden budget 7% in 2020, AIO circa 30% in 2018 | Juist per regeling; bron noemt daarnaast KGB 17% in 2016 en AIO 48-56% in 2017. Huur/zorg staan niet als `na` in de tabel, H5. |
| BES-047, Inspectie SZW, samenvatting en hoofdstuk 2 | Bijstand niet-gebruik circa 35%, smalle definitie | Juist: waarschijnlijk rechthebbende huishoudens op 1 januari 2018. Publicatiejaar 2021 is geen nieuwe meting. |
| BES-048, CBS SDG 1 | 28,1% financiële zorgen en 8,6% problematische schulden | Juist: respectievelijk personen 18+ in 2025 en huishoudens op 1 januari 2025. |
| BES-049, Eurostat ilc_mdes09 | GRT 1,7, DIF 5,6, SOME 12,5, som 19,8 | Getallen juist; huishoudensnoemer onjuist volgens de aanvullende Eurostat-methodologie, B3. |
| BES-050, Werk en zekerheid, regeerakkoord | Armoede-inzet zonder getal voor deze indicatoren | Juist; politieke positie, geen effectbewijs en geen numerieke schaalmarkering. |
| BES-051, Eurostat glossary Material deprivation | Betalingsachterstanden als materiële deprivatie | Juist; versterkt de eerder indirecte richtingsgrond bij achterstand. |

Ook opnieuw geopend: de Nederlandse reeksen achter BES-029/031/035/037 met dezelfde filters, nu voor 2016-2025, en de CBS-reeks achter BES-044 voor 2018-2025. De vier Eurostat-reeksen hebben tien metingen. De hellingen zijn respectievelijk +0,012121, -0,072727, -0,259394 en +0,620000; de basislijnen en banden voor beide horizonnen komen rekenkundig overeen met het kader. De AO-reeks is 14,4; 12,4; 9,1; 9,9; 6,1; 4,1; 5,1; 4,8. Geen beleidsscores, effecten van maatregelen of pakketkeuzes berekend.

## Wat niet is gecontroleerd

Geen volledige herhaling van alle 89 citaatcontroles, geen volledige nieuwe zoektocht naar indicatoren/prognoses en geen integrale hertoets van de al goedgekeurde signalering of de afzonderlijke verkenning. De zes EU-schalen uit versie 1 zijn niet alle opnieuw berekend: vier doorsneden en vier bijbehorende tijdreeksen zijn herhaald, niet het totale achterstandspercentage of de context-inkomensverhouding 65-plus. De actuele CBS-inkomenskwintielen en de volledige wederzijds uitsluitende groepsdekking zijn niet opnieuw extern vastgesteld. Geen maatregelenkosten, dekking, steelman, blinde runs, spiegelrun of publiekstekst getoetst; die bestaan hier nog niet als op te leveren dossier.

`scripts/voorcheck.py` leest een inventaris plus dossier; `scripts/getallencheck.py` leest een publiekstekst. Deze hebben geen kaderstand en zijn daarom niet op ontbrekende fasebestanden gedraaid. JSON, bron-ID's, schaalparameters, statuswijzigingen, wijzigingsscope en het ontbreken van U+2014 zijn gericht gecontroleerd. Geen appcode gewijzigd, dus geen Next.js-build of UI-test uitgevoerd.

## Verslag aan de hoofdagent

Minimuminkomen en AOW zijn goedgekeurd. Schulden vraagt herstel van de personennoemer; toeslagen mist een scorebare set en arbeidsongeschiktheid een tweede meetellende uitkomst. Alle drie blokkerende punten hebben route onderzoeker. Het pilotkader kan verder; rond de afzonderlijke verkenningshersteltoets af voordat de inventaris daarop wordt vrijgegeven. Alleen dit rapport en de zes statusvelden in `kader.json` zijn gewijzigd.
