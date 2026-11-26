# Signaleringscheck Bestaanszekerheid

Status: concept. Peildatum: 2026-11-26. Methodiek v1.16, paragraaf 8.9 en H11.51. Bronnen: `bronnen-signalering.json` (BES-SIG-001 tot en met BES-SIG-024). Herstelronde na toets 2026-11-26. Het rekenmodel leest dit bestand niet. Signalen zijn geen bewijs voor het effect van een maatregel en bepalen geen schaal of richting.

Kaderverwijzing: wat meetelt, staat in `kader.json` versie 1, status goedgekeurd, met toeslagenstelsel en arbeidsongeschiktheid als voorlopige subthema's. Een contextindicator heeft geen schaal en telt niet mee.

## Conclusie

Van de 28 records zijn er 6 breed en 22 een signaal. Twee brede problemen vallen samen met een meetellend subdoel: het Europese armoederisico van 13,4 procent (P-03) en, via dezelfde CBS-pagina, de kloof als gerelateerd cijfer. Het brede trefwoord-probleem van 23 procent (P-01) is een beleving en telt niet mee. De CBS-armoede van 3,1 procent (P-02) is in het kader een controle, geen subdoel (KL-BES-003).

Drie nieuwe brede problemen (P-04, P-23, P-24) raken het subthema schulden en de armoedekloof, maar het kader meet ze niet: subjectief rondkomen, financiële zorgen van 18-plussers, en geregistreerde problematische schulden. Zij zijn gekoppeld aan `betalingsachterstand` (context, H11.30) met het voorstel tot een kaderaanvulling of kennislacune, omdat de definities anders zijn dan ilc_mdes05. Geen breed probleem heeft koppeling `geen`. Twee signalen hebben koppeling `geen`: stigma bij schulden (P-17) en studieschuld (P-19).

## Brede problemen

| Id | Probleem | Koppeling | Telt mee |
|---|---|---|---|
| P-01 | 23% noemt inkomen, armoede of inkomensverschillen als probleem | `armoederisico` | nee, open vraag, geen inkomensgrens |
| P-02 | 3,1% onder de Nederlandse armoedegrens in 2024 | KL-BES-003 | nee, controle naast Eurostat |
| P-03 | 13,4% onder 60% van de mediaan in 2025 | `armoederisico` | ja, zelfde indicator als het kader |
| P-04 | 19,8% van de huishoudens minstens enige moeite om rond te komen (EU 2025); Nibud 38% in 2026 | `betalingsachterstand` (context) | nee, andere indicator dan achterstand |
| P-23 | 28,1% van 18+ veel financiële zorgen in 2025 | `betalingsachterstand` (context) | nee, beleving, geen achterstand |
| P-24 | 8,6% van de huishoudens geregistreerde problematische schulden, 1 jan 2025 | `betalingsachterstand` (context) | nee, CBS-registratie, niet ilc_mdes05 |

P-01 komt uit SCP Burgerperspectieven 2026 bericht 3 (NIB, 18+). Stijgende prijzen staan in dezelfde open vraag en zijn hier niet als apart woon- of energieprobleem geteld. P-02 en P-03 zijn verschillende definities; ze mogen niet worden opgeteld. P-04 noemt alle Eurostat-categorieën: Great 1,7, Difficult 5,6, Some 12,5 (som 19,8; Difficult plus Great 7,3) en de rest Fairly easy 23,8, Easy 36,1, Very easy 20,3. Nibud splitst 38 procent in 13 procent (zeer) moeilijk en 25 procent eerder moeilijk dan makkelijk; populatie 18-75, zelfstandige huishoudens, gewogen. Eurostat en Nibud niet optellen.

### Voorstel kaderaanvulling

Het kader ziet armoederisico, armoedekloof en betalingsachterstand (personen, ilc_mdes05). Het ziet niet: (1) subjectief rondkomen (ilc_mdes09 en Nibud), (2) financiële zorgen van 18-plussers (CBS SDG 1), (3) geregistreerde problematische schulden van huishoudens (CBS SDG 1, 8,6 procent). Omdat deze drie in representatieve metingen een substantieel deel van de bevolking of de huishoudens raken, is het kader hier onvolledig (8.9, H11.47b). Concrete aanvulling: drie contextindicatoren of één kennislacune die de definitieverschillen met `betalingsachterstand` en `armoederisico` vastlegt. Richting en schaal horen niet in de signalering.

## Signalen

Tweeëntwintig signalen. Schulden bij werkenden en NVVK-aanmeldingen (P-05) horen bij KL-BES-010; de 13 dagen wachttijd is geen bevolkingscijfer. WIA-fouten en UWV-achterstanden (P-06, P-14) horen bij `wia-toegang`, een contextindicator zonder schaal (KL-BES-007). Toeslagenonzekerheid (P-07, P-13) bij KL-BES-005. Zorgen van 65-plussers (P-08) en koopkrachtdaling in het laagste pensioendeciel (P-22) bij `armoederisico-65plus` of de groep `pensioen`. FNV over het minimumloon (P-09) en de CBS-kloof van 19 procent plus werkende armen (P-20) bij `armoederisico` of `armoedekloof`. VVD-koppeling (P-10) bij KL-BES-014. PVV AOW 65 (P-11) bij `aow-leeftijd` (KL-BES-008). Kostendelersnorm (P-12) bij `voorwaarden-bijstand`, context, geen meetellend subdoel. NVVK-ondernemers (P-15) bij groep `zelfstandige`. Kinderarmoede 1 op 28 (P-16) bij groep `schoolkind-student`. Bijstandskoopkracht 0,2 procent (P-18) bij groep `sociale-voorziening` (personen in bijstandshuishoudens). CDA financiële kwetsbaarheid (P-21) bij `betalingsachterstand`. PvdD armoede en schulden (P-25) bij `betalingsachterstand`. Iederin bestaansonzekerheid bij beperking (P-26) bij groep `arbeidsongeschikt`. Voedselhulp 155.600 mensen (P-27) bij `armoederisico`. Landelijke Armoedecoalitie (P-28) bij `betalingsachterstand`.

Koppeling `geen`: stigma (P-17; etnografie, brontype instantie), studieschuld (P-19; geen Eurostat-achterstand; LSVb als belangenorganisatie erbij).

Lege brontypen bij P-10, P-11, P-12, P-13, P-21 en P-25: alleen partijprogramma's, en die vallen buiten de vijf brontypen van 8.9.

## Dunne opbrengst

- **Institutioneel.** Geen representatieve enquête van bewoners van zorg, opvang of detentie over inkomen of schulden geopend. Armoede is voor deze groep een kennislacune in het kader (KL-BES-006). Iederin gaat over mensen met een beperking, niet over deze CBS-groep.
- **Overig-zonder-inkomen en overig-buiten-statistiek.** Geen geopende bron waarin deze groepen zelf een inkomensprobleem noemen.
- **Werkloosheidsuitkering.** Opnieuw gezocht (SearXNG UWV WW-enquête). Alleen partijteksten over WW/WIA, geen enquête van WW-ontvangers. Geen afwezigheid van het probleem afgeleid.
- **Petities.** Petities.nl niet als primaire tekst geopend. Burgerinitiatieven wel via Iederin, LSVb, Voedselbanken Nederland en de Landelijke Armoedecoalitie (MIND-weergave). Armoedecoalitie Utrecht is regionaal; de landelijke brief is gebruikt.

## Wat de zoektocht verder liet zien

Partijteksten blijven standpunten. Waar een pdf twee kolommen of afgebroken regels heeft, is alleen een aaneengesloten fragment geciteerd. CBS-pagina's met scripts zijn alleen gebruikt waar de lead- of alinea-tekst in de HTML stond. ANBO-PCOB is een panel van 6.786 senioren, geen bevolkingssteekproef van alle 65-plussers. Nibud is een gewogen survey van zelfstandige huishoudens (18 tot en met 75 jaar), geen Eurostat-reeks.
