# Dossiertoets arbeidsongeschiktheid

Datum: 2026-11-27  
Getoetst: `dossier.json` versie 1, samengesteld uit inventaris, sjabloon, sleutel, spiegel en drie blinde runs; `resultaat.json` concept. De overlap is vergeleken met de gedeelde `doelgroepoverlap.json`.

## Oordeel

**Afgekeurd.** De geselecteerde maatregel `m-ao-einduitkering` veroorzaakt een onterechte besparing in het maatschappelijke kostensubdoel doordat een ontbrekend re-integratietraject als kostenbesparing wordt verwerkt. Dit kan de pakketkeuze veranderen.

## Blokkerende punten

1. **`dossier.json`, `maatregelen[m-ao-einduitkering].kostenAfhankelijkVan`; `resultaat.json`, `voorstel` en `uitsplitsing.kosten`. Route: onderzoeker.** De einduitkering verwijst voor € 3.000 miljoen per jaar naar `m-reintegratie-eerst`, maar die maatregel ontbreekt in het gekozen pakket en de huidige WGA-regeling blijft erin; het rekenmodel boekt bij afwezigheid van de verwijzing juist € 3.000 miljoen als vermindering van maatschappelijke kosten. De dossieromschrijving zegt dat de einduitkering alleen na dat traject volgt. Dit is geen maatschappelijke besparing maar een budgettaire uitgave (`budgettair.waarde: 3.000`), terwijl de maatschappelijke kosten van de einduitkering op € 40 miljoen staan. `resultaat.json` schrijft 33,58 punten aan de kosten toe en meldt € 337,03 lagere kosten per huishouden. Dit raakt H11.47a (integriteit van de kostenboeking) en H11.47b (kan pakketkeuze veranderen). Herstel de instrumentrelatie en kostenboeking in de inventaris, laat de relevante effecten blind beoordelen en bouw het dossier en resultaat opnieuw op.

## Kosten, budget en effecten van beslissende maatregelen

De volledige kosten- en budgetvelden zijn nagezien in `inventaris.json` voor de maatregelen in het AI-voorstel, het geschrapte huidige beleid en de gevoeligheidsvarianten. Bedragen hieronder zijn centrale waarden in miljoen euro per jaar; de bron en band staan bij de maatregel in de inventaris. De taakstellende schattingen en hun ruime band zijn als onzekerheid benoemd. De fout met de einduitkering hierboven is de uitzondering die de pakketuitkomst aantast.

| Maatregel | Maatschappelijke kosten | Budgettair |
|---|---:|---:|
| `m-arbeidsinspectie-preventie` | 30 | 30 |
| `m-crtv-lao` | 5 | -242 |
| `m-iva-afschaffen-nieuw` | 25 | -602 |
| `m-loondoorbetaling-104` | 200 | 0 |
| `m-taakherschikking` | 40 | 40 |
| `m-terugvaloptie` | 20 | 80 |
| `m-wajong` | 77 | 5.100 |
| `m-wao` | 20 | 2.077 |
| `m-wia-iva` | 80 | 8.466 |
| `m-wia-wga` | 90 | 9.513 |
| `m-ao-einduitkering` | 40 | 3.000 |
| `m-fleksjob` | 80 | 1.500 |
| `m-baz` (geschrapt) | 50 | 100 |
| `m-herbeoordeling-voorwaarden` (geschrapt) | 8 | 8 |
| `m-reintegratie-korting` (geschrapt) | -100 | -100 |
| `m-tegemoetkoming-ao` (geschrapt) | 2 | 0 |
| `m-reintegratie-wia-plus` (gevoeligheidsvariant) | 200 | 200 |
| `m-wia-drempel-15` (gevoeligheidsvariant) | 50 | 600 |
| `m-uwv-capaciteit` (gevoeligheidsvariant) | 120 | 120 |
| `m-wajong-hoger` (gevoeligheidsvariant) | 20 | 800 |
| `m-voorschot-geen-terugvordering` (gevoeligheidsvariant) | 25 | 400 |

Bronnen voor de budgetregels en ramingen zijn onder meer de begroting en het coalitieakkoord (BES-INV-ARB-002 en -010), OCTAS (BES-INV-ARB-005), de Keuzes-in-Kaart-tabellen (BES-INV-ARB-004), en de buitenlandse flexjob-bron (BES-INV-ARB-016). Overdrachten zijn niet als maatschappelijke kosten geboekt, behalve waar de foutieve afhankelijkheidsboeking hierboven dat alsnog doet. De voor de einduitkering gebruikte € 3 miljard staat als budgettaire raming in `inventaris.json`, niet als onderbouwde maatschappelijke kostenbesparing.

De effecten zijn per beslissende maatregel nagelopen over de drie normale runs en de spiegelrun, inclusief effectsoort, klasse/richting, overlap, groepseffecten, incidentie, neveneffecten en de vier checks. In het gekozen pakket is participatie van gedeeltelijk WGA-gerechtigden het meetdoel met de grootste verbetering (P50 7,25 naar 20,95). De armoede-indicator verandert nauwelijks (P50 78,74 naar 78,89), zodat de uitkomst niet door een niet-gebruiksindicator van de geschrapte tegemoetkoming wordt gedragen. De tegemoetkoming loopt volgens de inventaris vóór de meetjaren af; in de gevoeligheidsanalyse staat ook expliciet de variant zonder het armoedesubdoel. De resultaatvelden zijn gebruikt zoals aangeleverd; ik heb geen variant zelf doorgerekend.

De uitkomst is niet robuust (`robuust: false`). In `uitsplitsing` zijn de kosten de grootste component (+33,58), tegenover +13,73 uit meetcijfers en -5,63 uit bijeffecten. Daarom is de foutieve kostenbesparing beslissend en blokkerend. In de gecontroleerde voorbeelden zijn D1-neveneffecten afgebakend als koopkracht buiten de armoede-headcount en D4-effecten als werk of toegang buiten de WGA-deelgroep; ik zag daar geen afzonderlijke dubbeltelling. De verplichte houdbaarheidscheck is nagezien naast D8-neveneffecten; het rekenmodel gebruikt de check als waarde voor hetzelfde uitkomstdoel in plaats van deze erbij op te tellen.

## Samenloop en spiegel

De overlapdata zijn gedeeld door alle vier runs en maken aannames over ontbrekende kruistabellen zichtbaar. Een vergelijking van de signalen met de regels bevestigt dat het conflict `m-iva-afschaffen-nieuw` / `m-wia-iva` in slechts één normale run voorkomt; onder H11.52b is dat op zichzelf geen vastgesteld conflict. De echte inconsistentie is de ontbrekende voorwaarde bij `m-ao-einduitkering`, beschreven bij het blokkerende punt.

## Bronnensteekproef en mechanische controles

De broncontrole over de vier scoringsbestanden telde 1.818 verwijzingen: 749 ok, 117 citaat niet gevonden, 941 URL-fouten en 11 niet leesbaar; geen niet-eenduidige citaten, lege citaten of onbekende ID's. De HTTP 500's bij CBS en HTTP 403's bij OECD bewijzen niet dat een citaat onjuist is.

Steekproef van niet-gevonden citaten:

- `SCR-1-004`: de geciteerde volzin over € 1.600 is geen letterlijke CBS-citaatregel. CBS-tabel A1 bevat wel € 1.600 voor een eenpersoonshuishouden in 2024; de numerieke claim wordt gedragen, maar de quote moet als tabelcel met rij, kolom en vindplaats worden vastgelegd.
- `SCR-2-001`: de memorie van toelichting vermeldt de 826 duizend ontvangers en netto € 219,90 in 2025. De PDF toont deze inhoud op pagina 4 met een voetnootmarkering na “826 duizend”; de feiten worden bevestigd, maar de bronquote moet letterlijk met de markering of als tabel-/tekstpassage worden vastgelegd.
- `SCR-2-003`: de aangehaalde uitleg over de vergelijking met oude lonen en het CBBS staat in de OCTAS-fichebundel, pagina 82. De handmatige controle bevestigt de inhoud; de bronscript-uitkomst lijkt hier door PDF-tekstextractie en regelafbreking te komen.

De 437 verwijzingen naar `file://doelgroepoverlap.json` zijn geen geldige bronverwijzingen. De gedeelde tabel bevat wel onderliggende BES-DO-ARB-bronnen en expliciet gemarkeerde aannames. Herstelpunt: laat de scorer de concrete bron-ID's en citaten uit de tabel zelf noemen in plaats van het lokale bestand als bron te registreren. Dit herstelt de herleidbaarheid; in de bekeken voorbeelden vond ik geen aanwijzing dat een overlap-aanname als bronwaarde was gepresenteerd.

De mechanische voorcheck gaf `0 fouten, 179 signalen`. De signalen over minderheidsconflicten, hoge overlap of een tekstuele samenloop zijn beoordeeld als signalen; zij zijn geen automatische fouten. Het bronnenresultaat en de voorcheck zijn meegewogen, niet als zelfstandig bewijs van onjuiste claims.

## Herstelpunten (niet blokkerend)

1. Vervang de `file://`-bronverwijzingen in de vier scoringsbestanden door de concrete externe bronverwijzingen uit `doelgroepoverlap.json`.
2. Maak de drie gecontroleerde niet-letterlijke citaten letterlijk of vermeld de tabelcel en vindplaats. De handmatige controle bevestigt deze steekproef inhoudelijk.

## Claims gecontroleerd

- Kosten, budget, dekking en horizon voor alle 21 beslissende maatregelen uit de hoofd- en gevoeligheidspakketten.
- Effectsoorten, richting en klasse in drie normale runs en de spiegelrun, met bijzondere aandacht voor arbeidsongeschikte groepen, kosten, participatie, en de meetgrens van de armoede-indicator.
- Overlapfactoren en conflicten rond WIA/IVA en re-integratie, plus het ontbreken van het OCTAS-traject dat de geselecteerde einduitkering veronderstelt.
- Steekproef van drie niet-gevonden citaten, drie relevante bronverwijzingen en de kostenbijdrage aan de modeluitkomst.

## Mechanische controle

- `python3 scripts/voorcheck.py onderzoek/bestaanszekerheid/arbeidsongeschiktheid`: 0 fouten, 179 signalen.
- `npm run -s bronnencheck -- bestaanszekerheid onderzoek/bestaanszekerheid/arbeidsongeschiktheid/scoring-1.json onderzoek/bestaanszekerheid/arbeidsongeschiktheid/scoring-2.json onderzoek/bestaanszekerheid/arbeidsongeschiktheid/scoring-3.json onderzoek/bestaanszekerheid/arbeidsongeschiktheid/scoring-spiegel.json`: 1.818 verwijzingen, uitkomst zoals hierboven.
- Officiële CBS-, internetconsultatie- en Rijksoverheid/OCTAS-bronnen handmatig nagezien voor de steekproef.

## Niet opnieuw gecontroleerd

De modelvarianten zijn niet opnieuw doorgerekend. De bredere bron- en volledigheidstoets van de inventaris valt buiten deze dossiertoets, behalve waar die nodig was om de beslissende kosten, maatregelen en samenloop te beoordelen.
