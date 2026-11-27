# Inventaris Bestaanszekerheid: arbeidsongeschiktheid

Status in `inventaris.json`: concept. Methodiekversie 1.17. Peildatum: 26 november 2026. Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's BES-INV-ARB-001 tot en met BES-INV-ARB-018).

Afbakening: WIA (IVA en WGA), WAO/WAZ, Wajong, poortwachter/loondoorbetaling voor zover die de WIA-poort bepaalt, tegemoetkoming AO, BAZ/AOV zelfstandigen, re-integratie vanuit AO, en stelselalternatieven (OCTAS, IBO, ACC, fleksjob). Bijstand, AOW en toeslagen horen bij andere subthema's.

Kosten volgens methodiek 4.4: uitkeringen zijn overdrachten (`budgettair`); uitvoering wel in `kosten`. Een post die vóór 2030 afloopt heeft op de horizon 0 (H11.53).

## 1. Huidig beleid op de peildatum

Op 26 november 2026 regeert het minderheidskabinet-Jetten (D66, VVD, CDA), minister SZW J.A. Vijlbrief. De Tweede Kamer telt 17 fracties (PRO 20, PVV 19 na afsplitsing Groep-Markuszower). WIA met IVA en WGA, drempel 35 procent; WAO/WAZ gesloten; Wajong op artikel 4. Bestand IVA/WGA/WAO 654 duizend in 2027. Premie-uitgaven artikel 3 in 2030 23,7 mld; Wajong 5,0 mld. Aangekondigd en in de begroting: IVA afschaffen voor nieuwe gevallen per 2030 (CA 54, 2030 min 53 mln, structureel min 1.151), taakherschikking, voorwaarden herbeoordelingen (formulier sinds 1 april 2026), BAZ met opt-out, CRTV-LAO afschaffen vanaf 2028, tegemoetkoming AO uitgesteld naar 2029 daarna afgeschaft, maximumdagloon min 20 procent teruggedraaid, CA 58 min 100 mln re-integratie. Lange termijn: gesprek over een stelsel met focus op re-integratie.

Scorebare huidige maatregelen: `m-wia-iva`, `m-wia-wga`, `m-wao`, `m-wajong`, `m-tegemoetkoming-ao`, `m-iva-afschaffen-nieuw`, `m-taakherschikking`, `m-herbeoordeling-voorwaarden`, `m-baz`, `m-crtv-lao`, `m-reintegratie-korting`, `m-loondoorbetaling-104`, `m-arbeidsinspectie-preventie`, `m-terugvaloptie`.

**CA 58 (`m-reintegratie-korting`).** Coalitiepunt 58 verlaagt de re-integratiebudgetten met 100 miljoen euro vanaf 2028, structureel min 100 (BES-INV-ARB-010, budgettaire tabel en toelichting punt 58). De Memorie van toelichting SZW 2027 noemt dit "CA 58 Ombuiging re-integratiemiddelen": de ombuiging is voorlopig geboekt op de re-integratiemiddelen van artikel 3; het kabinet werkt de invulling nog uit (BES-INV-ARB-002). UWV gebruikt dat premiegefinancierde budget voor inkoop van trajecten en voorzieningen voor uitkeringsgerechtigden in de WIA, WAO, WAZ, ZW en WW. De verdeling van de korting over die regelingen is nog niet vastgelegd. Tegenover de ombuiging staat een verhoging van Leven Lang Ontwikkelen op de Aanvullende Post bij Financiën, buiten dit subthema. Kandidaat `m-reintegratie-wia-plus` (D66, plus 0,2 mld voor WIA) keert de richting om voor de WIA-groep en is groter dan deze korting.

**VerplichtDoor.** Bij alle maatregelen `null`. ILO 159 en EPSR principe 17 eisen inkomenssteun en participatie, niet dit WIA-regime, deze drempel of de IVA. De gekozen vorm staat in nationale wet.

**Wat ik niet zeker weet.**
- Of CA 54 (min 53 mln in 2030) al in tabel 48 is verwerkt; de IVA-reeks stijgt nog in 2030.
- Actuele wachtlijst 2026; OCTAS noemt 55 duizend (2024), IBO 33 duizend tekort in 2030 zonder maatregelen.
- Nederlandse raming van ACC, fleksjob, 15-procentdrempel, BAZ-basispad.
- Groep-Markuszower en Groep-Keijzer: geen programma. PVV: geen WIA-instrument in het geopende programma (gecontroleerd op WIA/Wajong/arbeidsongeschikt).
- NSC heeft geen zetels; NSC_185 is alleen gebruikt als raming voor de 25-procentdrempel.
- Verdeling van CA 58 over WIA, WAO, WAZ, ZW en WW: de begroting reserveert 100 mln op artikel 3, zonder uitsplitsing.

## 2. Kandidaatmaatregelen

42 maatregelen, waarvan 14 huidig beleid.

| ID | Maatregel | Huidig | Kwadrant | Budgettair mln/jaar | Kosten mln/jaar |
|---|---|---|---|---|---|
| `m-wia-iva` | IVA: uitkering bij volledige duurzame arbeidsongeschiktheid | ja | overheid / behoudend | 8466 | 80 (geschat) |
| `m-wia-wga` | WGA: uitkering bij gedeeltelijke of niet-duurzame arbeidsongeschiktheid | ja | overheid / behoudend | 9513 | 90 (geschat) |
| `m-wao` | WAO en WAZ voor het zittend bestand | ja | overheid / behoudend | 2077 | 20 (geschat) |
| `m-wajong` | Wajong: inkomensvoorziening jonggehandicapten | ja | overheid / behoudend | 5100 | 77 (bron) |
| `m-tegemoetkoming-ao` | Tegemoetkoming arbeidsongeschikten tot 2029 | ja | overheid / behoudend | 0 | 2 (geschat) |
| `m-iva-afschaffen-nieuw` | IVA en duurzaamheidscriterium afschaffen voor nieuwe gevallen per 2030 | ja | overheid / vernieuwend | -602 | 25 (geschat) |
| `m-taakherschikking` | Taakherschikking bij sociaal-medische beoordelingen UWV | ja | overheid / vernieuwend | 40 | 40 (geschat) |
| `m-herbeoordeling-voorwaarden` | Voorwaarden aan WIA-herbeoordelingen | ja | midden / behoudend | 8 | 8 (geschat) |
| `m-baz` | Voortzetting behandeling wet BAZ met private opt-out | ja | midden / vernieuwend | 100 | 50 (geschat) |
| `m-crtv-lao` | Afschaffen compensatie transitievergoeding na langdurige arbeidsongeschiktheid | ja | markt / behoudend | -242 | 5 (geschat) |
| `m-reintegratie-korting` | Korting van 100 miljoen op UWV-re-integratiemiddelen vanaf 2028 | ja | overheid / behoudend | -100 | -100 (bron) |
| `m-loondoorbetaling-104` | Loondoorbetaling bij ziekte gedurende 104 weken | ja | markt / behoudend | 0 | 200 (geschat) |
| `m-wia-drempel-25` | WIA-drempel van 35 naar 25 procent verlies verdiencapaciteit | nee | overheid / vernieuwend | 250 | 30 (geschat) |
| `m-wia-drempel-15` | WIA-drempel naar 15 procent arbeidsongeschiktheid | nee | overheid / vernieuwend | 600 | 50 (geschat) |
| `m-wia-een-regime` | Eén WIA-uitkeringsregime in plaats van IVA en WGA | nee | overheid / vernieuwend | -400 | 80 (geschat) |
| `m-octas-max-maatman` | Maximeren van het oude loon bij de WIA-schatting voor hoge inkomens | nee | markt / behoudend | -150 | 10 (geschat) |
| `m-octas-aov-zzp-min` | Eenvoudige publieke AOV voor zelfstandigen op sociaal minimum, wachttijd twee jaar | nee | overheid / vernieuwend | 200 | 40 (geschat) |
| `m-reintegratie-eerst` | Eerst re-integratieuitkering, daarna pas AO-beoordeling | nee | overheid / vernieuwend | 2000 | 400 (geschat) |
| `m-ao-einduitkering` | AO-einduitkering na mislukte re-integratie | nee | overheid / vernieuwend | 3000 | 40 (geschat) |
| `m-basisverzekering-werkenden` | Eén basisverzekering ziekte en AO voor werknemers en zelfstandigen op sociaal minimum | nee | overheid / vernieuwend | 0 | 300 (geschat) |
| `m-uwv-capaciteit` | Extra beoordelingscapaciteit en vereenvoudigingswet WIA | nee | overheid / behoudend | 120 | 120 (geschat) |
| `m-een-ao-regeling` | Lange termijn: één regeling voor arbeidsongeschiktheid | nee | overheid / vernieuwend | 0 | 200 (geschat) |
| `m-acc-nofault` | No-fault inkomensverzekering bij letsel (Nieuw-Zeelands ACC-model) | nee | overheid / vernieuwend | 2000 | 150 (geschat) |
| `m-fleksjob` | Loon plus publiek loonkostensupplement bij beperkte verdiencapaciteit (fleksjob) | nee | midden / vernieuwend | 1500 | 80 (geschat) |
| `m-voorschot-geen-terugvordering` | Doorlopende loondervingsuitkering tot het WIA-besluit, zonder terugvordering onder de drempel | nee | overheid / vernieuwend | 400 | 25 (geschat) |
| `m-lks-zonder-keuring` | Loonkostensubsidie op resterende inzet zonder WIA-keuring als poort | nee | midden / vernieuwend | 1800 | 60 (geschat) |
| `m-aov-zzp-100wml` | Verplichte AOV zelfstandigen tot 100 procent WML, wachttijd zes maanden | nee | overheid / vernieuwend | 650 | 40 (geschat) |
| `m-tegemoetkoming-terug` | Tegemoetkoming arbeidsongeschikten behouden of herinvoeren | nee | overheid / behoudend | 205 | 5 (geschat) |
| `m-wachtdagen-afschaffen` | Twee wettelijke onbetaalde wachtdagen bij ziekte afschaffen | nee | overheid / behoudend | 0 | 250 (geschat) |
| `m-functiebestand-deeltijd` | Functiebestand UWV: elke functie geldt ook in deeltijd | nee | markt / behoudend | -500 | 8 (geschat) |
| `m-loondoorbetaling-1jaar-klein` | Loondoorbetaling bij ziekte één jaar voor werkgevers tot 25 werknemers | nee | markt / vernieuwend | 500 | 50 (geschat) |
| `m-loondoorbetaling-18mnd` | Loondoorbetaling bij ziekte maximaal anderhalf jaar voor alle werkgevers | nee | markt / behoudend | 300 | 40 (geschat) |
| `m-maxdagloon-min75` | Maximumdagloon werknemersverzekeringen min 7,5 procent | nee | markt / behoudend | -300 | 8 (geschat) |
| `m-maxdagloon-200wml` | Maximumdagloon WIA op 200 procent WML | nee | markt / behoudend | -100 | 5 (geschat) |
| `m-ao-korting-volt` | Alle AO-uitkeringen en Ziektewet min 6,5 procent | nee | markt / vernieuwend | -1700 | 10 (geschat) |
| `m-ao-korting-ja21` | Alle AO-uitkeringen en Ziektewet min 5 procent | nee | markt / behoudend | -1300 | 10 (geschat) |
| `m-reintegratie-wia-plus` | Intensivering re-integratie voor WIA-gerechtigden | nee | overheid / behoudend | 200 | 200 (bron) |
| `m-wajong-hoger` | Hogere Wajong en geen doorverwijzing naar de bijstand | nee | overheid / behoudend | 800 | 20 (geschat) |
| `m-fvd-geen-verplichte-aov` | Geen verplichte arbeidsongeschiktheidsverzekering voor zzp'ers | nee | markt / behoudend | -100 | 5 (geschat) |
| `m-denk-collectieve-aov` | Betaalbare collectief georganiseerde AOV | nee | midden / midden | 80 | 30 (geschat) |
| `m-arbeidsinspectie-preventie` | Meer toezicht Arbeidsinspectie op preventie van uitval | ja | overheid / behoudend | 30 | 30 (geschat) |
| `m-terugvaloptie` | Terugvaloptie bij werkhervatting vanuit de WIA | ja | overheid / vernieuwend | 80 | 20 (geschat) |


## 3. Verkenning en ideeënregister

Alle tien oplossingen o-ao-01 tot o-ao-10 zijn opgenomen:
- o-ao-01: `m-wia-een-regime` en `m-wia-drempel-25` (plus `m-octas-max-maatman` en `m-octas-aov-zzp-min` uit dezelfde variant)
- o-ao-02: `m-reintegratie-eerst` en `m-ao-einduitkering`
- o-ao-03: `m-basisverzekering-werkenden`
- o-ao-04: `m-uwv-capaciteit` (naast huidige taakherschikking)
- o-ao-05: `m-een-ao-regeling`
- o-ao-06: samengevoegd met o-ao-02 (`m-reintegratie-eerst`); zelfde instrument (Deens model als basis van Werk staat voorop)
- o-ao-07: `m-acc-nofault`
- o-ao-08: `m-fleksjob`
- o-ao-09: `m-voorschot-geen-terugvordering` (herkomst ai)
- o-ao-10: `m-lks-zonder-keuring` (herkomst ai)

Ideeënregister: geen record met subthema `arbeidsongeschiktheid` of status `nieuw` voor dit subthema. Niets afgewezen.

## 4. Expertpakketten

- `p-expert-octas-1`: OCTAS Huidig stelsel beter, vier instrumenten. Gezamenlijk 1 tot 2 mld hoort in het ijkpunt.
- `p-expert-octas-2`: Werk staat voorop, twee instrumenten. Geen euro in de bron.
- `p-expert-octas-3`: Basis voor werkenden, één stelselinstrument.
- `p-expert-ibo-doen`: IBO WIA minimale basispakket, drie dragende maatregelen (taakherschikking, herbeoordeling, IVA afschaffen). Geen extra maatregelen toegevoegd.

## 5. Kwadranten

{"overheid/behoudend": 12, "overheid/vernieuwend": 14, "midden/behoudend": 1, "midden/vernieuwend": 3, "markt/behoudend": 9, "markt/vernieuwend": 2, "midden/midden": 1}

Gedekt: overheid/behoudend (IVA, WGA, Wajong), overheid/vernieuwend (drempel, één regime, re-integratie eerst), markt/behoudend (functiebestand, dagloon, FvD geen AOV), markt/vernieuwend (loondoorbetaling 1 jaar klein, Volt-korting), midden (herbeoordeling, fleksjob, DENK).

## 6. SIGNAAL voorcheck

`m-tegemoetkoming-ao` noemt een incidenteel bedrag (311 mln in 2028) terwijl `mlnPerJaar` op de horizon 0 is. Dat is bewust H11.53: de post loopt in 2029 af.

`m-iva-afschaffen-nieuw` combineert invoeringsjaren (plus) en structurele min. Het midden is het gemiddelde van 2030 en structureel.

Nul kosten als bron: nergens `kostenStatus: bron` met exact 0.

**H11.60 en 4.4 (herstel 2026-11-27, dossiertoets blokkerend punt 1).** `kostenAfhankelijkVan` is alleen voor een maatschappelijke besparing die al in `kosten` zit en vervalt als de andere maatregel uit het pakket gaat. Het rekenmodel boekt bij afwezigheid `-mlnPerJaar`, dus een positief bedrag wordt een kostenverlaging. Vijf velden deden dat ten onrechte met een budgettaire overdracht of met uitvoeringskosten die geen besparing op een andere regeling zijn:

| Maatregel | Was `kostenAfhankelijkVan` | Fout | Herstel |
|---|---|---|---|
| `m-ao-einduitkering` | `m-reintegratie-eerst`, +3000 | Uitkeringslast is overdracht (`budgettair` 3000); `kosten` blijven 40. Bij afwezigheid van het traject boekte het model 3 mld lagere maatschappelijke kosten. | Veld `null`. Harde koppeling: `dekking.vereist` = `m-reintegratie-eerst` (H11.52c). Geen `conflicteertMet`: de twee horen bij elkaar (OCTAS Werk staat voorop, `p-expert-octas-2`). |
| `m-iva-afschaffen-nieuw` | `m-wia-iva`, -602 | De 602 is dezelfde budgettaire besparing als in `budgettair`, geen post in `kosten` (25, uitvoering). | Veld `null`. Bestaande `conflicteertMet` met `m-wia-een-regime`; `m-reintegratie-eerst` conflicteert al met deze maatregel. |
| `m-taakherschikking` | `m-wia-wga`, +40 | Uitvoeringskosten van deze maatregel zelf, geen besparing op WGA. | Veld `null`. Geen `vereist`: taakherschikking kan ook bij andere beoordelingen (Ziektewet, latere keuring). |
| `m-voorschot-geen-terugvordering` | `m-wia-wga`, +400 | 400 is uitkeringsoverdracht (`budgettair`); `kosten` 25. | Veld `null`. Geen `vereist` naar WGA: `p-stelsel-letsel` koppelt het voorschot aan ACC. |
| `m-terugvaloptie` | `m-wia-wga`, +80 | 80 is uitkeringsoverdracht; `kosten` 20. | Veld `null`. Blijft huidig beleid naast IVA en WGA; geen extra harde koppeling. |

Geen andere `kostenAfhankelijkVan` in deze inventaris.

## 7. Twijfel en niet gevonden

- IBO WIA-fichebundel met aparte euro's per doen-maatregel: de geopende hoofdtekst heeft het pakket, niet alle fichebedragen.
- CPB-doorrekening drempelverlaging WIA 2021: niet opnieuw geopend; OCTAS verwijst ernaar, KiK NSC_185 is de recente raming.
- PVV: geen WIA-maatregel in het programma.
- Uitvoeringskosten UWV uitgesplitst naar WIA: niet in tabel 48; geschat.
