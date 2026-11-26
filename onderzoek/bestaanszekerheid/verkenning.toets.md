# Toets verkenning Bestaanszekerheid, ronde 1

Datum: 2026-11-26. Oordeel: **afgekeurd**.

## Reikwijdte en uitgangspunten

Eerste toets van `verkenning.json`, `verkenning.md` en `bronnen-verkenning.json`, de eerste verkenning volgens methodiek v1.16 (7 stap 1, H11.65, 5.6, H11.47, H11.48) en de modus verkenning in `.claude/agents/pc-onderzoeker.md`. Gevraagd: ontbreken per subthema serieuze oplossingen buiten de partijprogramma's, zijn de tegenwerpingen concreet en van meer dan een kant, zijn de beslissende aannames echt omslagpunten, en worden peilingen alleen als context gebruikt. De meegegeven bronscriptuitkomst is: 123 verwijzingen over beide JSON-bestanden, alle ok. Er zijn 16 bronnen opnieuw opgehaald en op betekenis gelezen (zie onderaan). Het kader is niet opnieuw getoetst.

## Blokkerende punten, grootste invloed eerst

1. **Per subthema ontbreken serieuze oplossingen met een eigen instrument, deels in de eigen bronnen.** Bestand `verkenning.json`, `subthemas[].oplossingen`; `verkenning.md`, paragraaf 1, 2 en 4 en "Niet gevonden".
   - **Toeslagenstelsel.** Alleen IBO Toeslagen deel 1 (2019, uitruilen binnen het bestaande stelsel, BES-VK-007) is gebruikt; `verkenning.md` zegt zelf dat deel 2, "Alternatieven voor het bestaande toeslagenstelsel", niet is geopend. Dat deelonderzoek en het eindrapport "Toekomst Toeslagenstelsel" (februari 2024) bevatten juist de uitgewerkte stelselalternatieven (vervanging door een basisbedrag en inkomensafhankelijke betaling). Deze twee heb ik via zoekresultaten gevonden en niet zelf geopend; hun inhoud is dus niet door mij getoetst. De opgenomen oplossingen voor dit subthema zijn daardoor binnen het stelsel (o-tsl-01), een algemene vervanging zonder uitwerking (o-tsl-02) en het Britse Universal Credit.
   - **Minimuminkomen en armoede, subdoel `voorwaarden-bijstand`.** Geen enkele oplossing raakt de voorwaarden van de bijstand. Kansrijk armoedebeleid (BES-VK-004, de bron die de verkenning zelf gebruikt) bevat beleidsoptie U1a/U1b "Kostendelersnorm in de bijstand afschaffen of aanpassen", met raming; de signalering (P-12) laat zien dat CDA en GroenLinks-PvdA die afschaffen, en de Commissie sociaal minimum (BES-VK-002) behandelt de kostendelersnorm en sancties ("strengere regels en sancties kunnen averechts uitpakken"). Niets hiervan staat als oplossing of tegenwerping in de verkenning.
   - **Schulden.** Alle vier oplossingen komen uit een bron (IBO Problematische schulden, BES-VK-005) of uit het sociaal-minimumrapport. Het IBO zelf noemt een pakket van zes essentiele maatregelen en veertien praktische maatregelen (BES-VK-005, samenvatting). Opgenomen zijn eenheid van traject, vroegsignalering en kwaliteitskader; ontbreken onder meer eenheid van overheidsincasso, zorgplicht voor gerechtsdeurwaarders, collectief afbetalingsplan met pauzeknop, herijking van incassokosten en aanpassing van de preferente positie van publieke schuldeisers.
   **Dit blokkeert volgens H11.47b omdat een ontbrekende serieuze oplossing met een eigen instrument per definitie de pakketkeuze kan veranderen; bij toeslagen is het bovendien het centrale alternatief van het subthema.** Route: **onderzoeker** (aanvullen van de verkenning, daarna door naar de inventaris).

2. **De tegenwerpingen zijn niet concreet genoeg en komen niet van meer dan een kant.** Bestand `verkenning.json`, `tegenwerpingen` bij `t-mia-02`, `t-aow-02`, `t-ao-02`, en het geheel van `bronnen-verkenning.json`.
   - Bij de belangrijkste alternatief in het eerste subthema (verhoging van bijstand en minimumloon, `o-mia-01`) staat als enige tegenwerping `t-mia-02`: "regeling wordt duurder of minder gericht". Er staan geen groep, geen effect, geen bedrag en geen termijn bij; het IBO-citaat gaat over eenvoud versus gerichtheid, niet over de verhoging. De ramingen in Kansrijk armoedebeleid (tabel 0.1, o.a. optie U3 bijstand naar AOW-niveau) zijn niet als tegenwerping gebruikt.
   - Bij twee alternatieven is de enige tegenwerping een peiling: `t-aow-02` (67 procent negatief over meestijgen van de AOW-leeftijd) en `t-ao-02` (42 procent negatief over afschaffen van de IVA), beide Ipsos I&O. Dat is populariteit als argument tegen een instrument, terwijl 5.6 en H11.65 bepalen dat een peiling alleen context is en nooit als argument of score telt. Een echte tegenwerping (groep, effect, termijn) ontbreekt daarmee bij de 1-op-1-koppeling van de AOW-leeftijd en bij het afschaffen van de IVA.
   - De zestien bronnen zijn allemaal van overheid, planbureau, IBO, adviescommissie, uitvoerder, wetenschap, een buitenlandse rekenkamer of een peilingbureau. De opdracht vraagt maatschappelijke organisaties van alle kanten (vakbond, werkgevers, belangenorganisaties, ouderen, schuldhulp, zelfstandigen). Er is er geen enkele opgenomen, terwijl de signalering FNV, VNO-NCW, ZZP Nederland, ANBO-PCOB en NVVK al heeft gevonden. Daardoor komt er bij geen enkele oplossing een werkgevers- of arbeidsmarktkant, noch een belangenorganisatiekant in beeld.
   **Dit blokkeert volgens H11.47b omdat de inventaris alle oplossingen en tegenwerpingen overneemt en een peiling of een algemene opmerking als tegenwerping bij twee alternatieven de wegingsuitkomst en de pakketkeuze kan scheeftrekken.** Route: **onderzoeker**.

## Herstelpunten

1. **`t-tsl-01` (terugvordering 2.511 euro).** Het getal is het gemiddelde terug te vorderen bedrag bij huishoudens met vier toeslagen (BES-VK-007), niet bij flexibele inkomens in het algemeen; het gaat om circa 5.000 huishoudens, en het gemiddelde bij een enkele toeslag is 404 euro (stapeling bij 30 procent van de 2,3 miljoen terugvorderingen, 2016). Het aangehaalde citaat draagt het getal niet. Neem 404 euro en 2.511 euro samen op en koppel het getal aan de juiste groep, of vervang het.
2. **`t-tsl-03` (Universal Credit).** De feiten kloppen (912 miljoen pond, minstens zes jaar later, NAO 2024). De zin "Een Nederlands analogon heeft hetzelfde uitvoeringsrisico" is een inschatting van de onderzoeker, geen bronuitspraak; benoem als afleiding. Het citaat over "niet kunnen meten van de economische impact" verwijst naar het NAO-rapport van 2018 en is in het huidige rapport een terugverwijzing; vermeld dat. Let ook op dat DWP in dit rapport wel een geraamde economische impact noemt (11,1 miljard pond).
3. **`o-tsl-04` (proportionele terugvordering).** De bron (BES-VK-011) is een rapport van de Nationale ombudsman over 232 gezinnen in 2014 en geen uitvoerder; `herkomst: uitvoerder` klopt niet. Zet het op toezichthouder of ombudsman en benoem dat het een casus is, geen stelselvoorstel.
4. **`a-mia-01`.** Deze aanname ("hangt af van huishoudtype, huur en gemeentelijke aanvullingen") is een meetvoorbehoud, geen aanname die een pakketkeuze kan omdraaien. `a-mia-02` (niet-gebruik van 35 procent, Inspectie SZW 2021) is dat wel. Formuleer a-mia-01 als vraag met een omslagpunt of schrap hem.
5. **Buitenlands geevalueerd beleid** staat alleen bij minimuminkomen (Finland) en toeslagen (VK). Voor AOW-leeftijd, arbeidsongeschiktheid en schulden is het gezocht noch gevonden (de verkenning meldt dit zelf onder "Niet gevonden"; het IBO schulden en OCTAS bevatten internationale vergelijkingen).
6. **AOW en ouderen.** Instrumenten die de tegenwerping "mensen in zware beroepen of met een korte gezonde levensverwachting" beantwoorden (regeling voor zware beroepen, flexibel of gedeeltelijk pensioen) ontbreken; de verkenning noemt de zorg zelf in `a-aow-01`.
7. **Vindplaatsen.** `o-aow-01` heeft vindplaats "paragraaf AOW, p. 33-achtig"; geef de paragraaf (3.3.2) en de pagina. Controleer ook de overige vindplaatsen die alleen een hoofdstuk noemen.
8. **Peilingen.** De peilingenparagraaf is terecht context, maar de peilingen bij schulden en toeslagen beantwoorden de vraag niet (geen schuldhulpvraag; een niet-gekende maatregel met 26 procent "weet niet" en 30 procent bekendheid). Vermeld dat per peiling, zodat ze niet als steun worden gelezen.

## Verbeterpunten, niet blokkerend

- Noem bij elke raming in `ramingOfEvaluatie` of het een ex-ante raming of een ex-post evaluatie is en welk jaar; bij Kansrijk armoedebeleid (2020) is de raming oud.
- Leg `verkenning.md` en `verkenning.json` gelijk: de naamsafwijking van het IBO ("Vereenvoudiging inkomensondersteuning") staat nu onder "Niet gevonden" in plaats van bij de bron.

## Gecontroleerde claims en uitkomst

Eigen heropening op 2026-11-26; pdf's met pdftotext, Finland-pdf met pdftotext (23 pagina's).

| Claim | Bron en vindplaats | Uitkomst |
|---|---|---|
| Niet-gebruik bijstand 35 procent (2021), AIO 30 procent (2018), AOW 0,04 procent (2017) | BES-VK-008, tabel samenvatting | Klopt; bijstand is Inspectie SZW 2021, AIO CBS 2018. |
| AOW-uitgaven 48 naar 57 miljard, 2/3-koppeling, 1-op-1 als verdere optie | BES-VK-013, par. 3.3.2 | Klopt; 1-op-1 staat als "bijvoorbeeld" en een lagere uitkering als "ook mogelijk". |
| 2,3 miljoen terugvorderingen, 1,0 miljard, 2.511 euro bij vier toeslagen | BES-VK-007, samenvatting en par. over terugvordering | Getal klopt, maar het gaat om vier toeslagen (zie herstelpunt 1). |
| UC: 912 miljoen pond, minstens zes jaar later | BES-VK-010, NAO 2024 | Klopt. |
| 55 duizend wachtenden, achterstanden sinds 2015, uitkeringen niet rechtmatig onderbouwd | BES-VK-006, probleemanalyse | Klopt; het citaat "De achterstanden zijn hardnekkig" staat er, de rest in de alinea eromheen. |
| OCTAS-variant Huidig stelsel beter, drempel naar 25 procent, IVA vervalt | BES-VK-006 | Klopt; Basis voor werkenden houdt 35 procent. |
| Eén op vijf tot zes, 80.000 per jaar, 10 tot 20 procent terug | BES-VK-005, samenvatting | Klopt. |
| 47 procent inkomenszekerheid, 43 procent ervaart dit niet of matig | BES-VK-012 | Klopt (Menselijke Maat Monitor UWV). |
| Flitspeiling n=1.017, 67 procent negatief AOW-leeftijd, IVA 21/23/42, AO-stelsel 56 procent positief | BES-VK-014, p. 5-7 | Klopt. |
| Finland: werkgelegenheid iets beter, activation model, welbevinden beter | BES-VK-009 | Klopt. |
| Onevenredig harde aanpak 232 gezinnen | BES-VK-011 | Klopt; casus van 2014. |
| Eenvoud "was vaak geen criterium" | BES-VK-003, samenvatting | Klopt. |
| Zweden en Belgie: vindbare hulp, vroegsignalering | BES-VK-005 | Klopt. |

## Wat ik niet controleerde

BES-VK-001 en -002 zijn alleen op de aangehaalde citaten en de kostendelersnorm gelezen, niet op de volledige aanbevelingen. BES-VK-004 (Kansrijk armoedebeleid) is gelezen op de optietabellen en niet doorgerekend; de cijfers in tabel 0.1 heb ik niet gebruikt. BES-VK-015 (SCP Burgerperspectieven) is alleen op het narratief economisch verval bekeken. IBO Toeslagen deel 2 en het eindrapport Toekomst Toeslagenstelsel heb ik alleen via zoekresultaten gezien en niet geopend. De rest van het IBO-pakket schulden is gelezen op de samenvattingstabel, niet op de uitwerking. Ik heb niet beoordeeld of de ontbrekende oplossingen de pakketkeuze daadwerkelijk omdraaien; dat blijkt pas bij de inventaris.

## Verslag aan de hoofdagent

Oordeel: afgekeurd. Blokkerend (beide route onderzoeker): (1) per subthema ontbreken serieuze oplossingen, namelijk de alternatieven in IBO Toeslagen deel 2 en het eindrapport Toekomst Toeslagenstelsel, de kostendelersnorm (Kansrijk U1a/U1b, ook in P-12 van de signalering), en het grootste deel van het IBO-pakket schulden (o.a. eenheid van overheidsincasso); (2) de tegenwerpingen zijn niet concreet en niet van meer kanten: de hoofdoptie bijstand en minimumloon omhoog heeft geen concrete tegenwerping, twee alternatieven (AOW-leeftijd, IVA) hebben een peiling als tegenwerping, en maatschappelijke organisaties ontbreken volledig. Overige punten zijn herstelpunten. De bronnen die ik heb heropend kloppen op een gewenste nuance bij `t-tsl-01` na; de beslissende aannames zijn op `a-mia-01` na echte omslagpunten.
