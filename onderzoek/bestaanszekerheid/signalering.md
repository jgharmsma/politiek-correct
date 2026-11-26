# Signaleringscheck Bestaanszekerheid

Status: concept. Peildatum: 2026-11-26. Methodiek v1.16, paragraaf 8.9 en H11.51. Bronnen: `bronnen-signalering.json` (BES-SIG-001 tot en met BES-SIG-018). Het rekenmodel leest dit bestand niet. Signalen zijn geen bewijs voor het effect van een maatregel en bepalen geen schaal of richting.

Kaderverwijzing: wat meetelt, staat in `kader.json` versie 1, status goedgekeurd, met toeslagenstelsel en arbeidsongeschiktheid als voorlopige subthema's. Een contextindicator heeft geen schaal en telt niet mee.

## Conclusie

Van de 22 records zijn er 3 breed en 19 een signaal. Twee brede problemen vallen samen met een meetellend subdoel: het Europese armoederisico van 13,4 procent (P-03) en, via dezelfde CBS-pagina, de kloof als gerelateerd cijfer. Het brede trefwoord-probleem van 23 procent (P-01) is een beleving en telt niet mee. De CBS-armoede van 3,1 procent (P-02) is in het kader een controle, geen subdoel (KL-BES-003). Geen breed probleem heeft koppeling `geen`. Drie signalen hebben koppeling `geen`: subjectief rondkomen (P-04), stigma bij schulden (P-17) en studieschuld (P-19).

## Brede problemen

| Id | Probleem | Koppeling | Telt mee |
|---|---|---|---|
| P-01 | 23% noemt inkomen, armoede of inkomensverschillen als probleem | `armoederisico` | nee, open vraag, geen inkomensgrens |
| P-02 | 3,1% onder de Nederlandse armoedegrens in 2024 | KL-BES-003 | nee, controle naast Eurostat |
| P-03 | 13,4% onder 60% van de mediaan in 2025 | `armoederisico` | ja, zelfde indicator als het kader |

P-01 komt uit SCP Burgerperspectieven 2026 bericht 3 (NIB, 18+). Stijgende prijzen staan in dezelfde open vraag en zijn hier niet als apart woon- of energieprobleem geteld. P-02 en P-03 zijn verschillende definities; ze mogen niet worden opgeteld.

## Signalen

Negentien signalen. Schulden bij werkenden en NVVK-aanmeldingen (P-05) horen bij KL-BES-010; de 13 dagen wachttijd is geen bevolkingscijfer. WIA-fouten en UWV-achterstanden (P-06, P-14) horen bij `wia-toegang`, context (KL-BES-007). Toeslagenonzekerheid (P-07, P-13) bij KL-BES-005. Zorgen van 65-plussers (P-08) en koopkrachtdaling in het laagste pensioendeciel (P-22) bij `armoederisico-65plus` of de groep `pensioen`. FNV over het minimumloon (P-09) en de CBS-kloof van 19 procent plus werkende armen (P-20) bij `armoederisico` of `armoedekloof`. VVD-koppeling (P-10) bij KL-BES-014. PVV AOW 65 (P-11) bij `aow-leeftijd` (KL-BES-008). Kostendelersnorm (P-12) bij `voorwaarden-bijstand`. NVVK-ondernemers (P-15) bij groep `zelfstandige`. Kinderarmoede 1 op 28 (P-16) bij groep `schoolkind-student`. Bijstandskoopkracht 0,2 procent (P-18) bij groep `sociale-voorziening`. CDA financiële kwetsbaarheid (P-21) bij `betalingsachterstand`.

Koppeling `geen`: Eurostat grote moeite om rond te komen 1,7 procent (P-04; klein aandeel, andere indicator dan achterstand), stigma (P-17; etnografie), studieschuld (P-19; geen Eurostat-achterstand).

Lege brontypen bij P-10, P-11, P-12, P-13, P-19 en P-21: alleen partijprogramma's, en die vallen buiten de vijf brontypen van 8.9.

## Dunne opbrengst

- **Institutioneel.** Geen representatieve enquête van bewoners van zorg, opvang of detentie over inkomen of schulden geopend. Armoede is voor deze groep een kennislacune in het kader (KL-BES-006).
- **Overig-zonder-inkomen en overig-buiten-statistiek.** Geen geopende bron waarin deze groepen zelf een inkomensprobleem noemen.
- **Werkloosheidsuitkering.** Alleen partijteksten over WW/WIA, geen enquête van WW-ontvangers.
- **Burgerinitiatieven.** SearXNG op petities.nl gaf geen bruikbare treffers. Geen petitie als bron opgenomen.
- **Iederin en LSVb.** Pagina's niet als bruikbare primaire tekst geopend.
- **PvdD.** Pdf gedownload; tekstextractie was te groot en onvolledig. Groene stroming loopt via GroenLinks-PvdA.
- **Eurostat SOME.** Alleen de cel Great (1,7 procent) is geopend. Het aandeel met enige moeite is hier niet geciteerd.

## Wat de zoektocht verder liet zien

Partijteksten blijven standpunten. Waar een pdf twee kolommen of afgebroken regels heeft, is alleen een aaneengesloten fragment geciteerd. CBS-pagina's met scripts zijn alleen gebruikt waar de lead- of alinea-tekst in de HTML stond. ANBO-PCOB is een panel, geen bevolkingssteekproef.
