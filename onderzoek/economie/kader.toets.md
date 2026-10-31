# Toetsrapport kader Economie, werk en belastingen, Ronde 3

Ronde 3, laatste ronde na herstelronde 2 van 2. Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/economie/kader.json`, `kader.md`, `bronnen.json`.
Toetskader: `docs/methodiek.md` v1.4, in het bijzonder hoofdstuk 11 punten 1-39, `docs/bronarchitectuur.md`, `onderzoek/README.md` en de lessen in `.claude/agents/pc-onderzoeker.md`.
Uitkomst bronscript (aangeleverd): alle citaten gevonden, geen URL-fouten.

## Oordeel: **afgekeurd** (top-level)

| Subthema | Status | Reden |
|---|---|---|
| `arbeidsmarkt-flexwerk` | **niet-gepubliceerd** | Blokkerend punt 1: één meetellend niet-kostensubdoel na toepassing van H11.30, waar H11.38 er 2 tot 5 vereist. |
| `belastingstelsel-lastendruk` | **niet-gepubliceerd** | Blokkerend punt 2: alleen de onderkant van de inkomensuitkomst wordt gemeten, zonder bovenkant of specifieke kennislacune volgens methodiek 4.1. |
| `ondernemerschap-regeldruk` | concept | Voorlopige definities, geen schaal en basislijn. Niet beoordeeld op goedkeuring (H11.17). |
| `pensioenen` | concept | Voorlopige definities, geen waarde. Niet beoordeeld op goedkeuring (H11.17). |
| `concurrentiepositie` | concept | Voorlopige definities, geen schaal en richting. Niet beoordeeld op goedkeuring (H11.17). |
| Top-level | **afgekeurd** | Geen subthema voldoet in deze laatste ronde aan alle publicatie-eisen. |

De twee subthema's met een blokkerend punt zijn na deze laatste ronde in `kader.json` op `niet-gepubliceerd` gezet, met een reden. De drie voorlopige subthema's blijven inhoudelijk en qua status ongewijzigd.

## Status van eerdere blokkerende punten

| Herkomst | Punt | Nu |
|---|---|---|
| Ronde 1 | Midden en band van werkgelegenheid en tijdelijk contract (H11.23 en H11.27) | **Opgelost.** Begrenzingen en banden kloppen. |
| Ronde 1 | D4 op armoederisico werkenden (H11.20) | **Opgelost.** Alleen D1 blijft staan. |
| Ronde 1 | Geen positie van mensen buiten werk (H11.21) | **Opgelost.** `niet-werkenden-armoederisico` vult dit in. |
| Ronde 1 | Midden 2035 van armoederisico werkenden onder het gemeten minimum | **Opgelost.** Midden is begrensd op 4,7. |
| Ronde 2 | Totaal en deelgroep werkgelegenheid telden beide mee (H11.30) | **Opgelost.** `werkgelegenheid-20-64` is context, heeft geen uitkomstdoelen en telt niet mee. |
| Ronde 2 | `rest-15-74` was niet kwetsbaar ondanks ontbrekende armoededata | **Opgelost.** De groep staat op `kwetsbaar: true`, met KL-ECO-005. |

## Blokkerende punten

1. **`kader.json`, `arbeidsmarkt-flexwerk` > `subdoelen`: te weinig meetellende subdoelen (H11.38).**
   - Na het terechte herstel van H11.30 is `werkgelegenheid-20-64` context. `aandeel-tijdelijk` is eveneens context en `netto-budgettaire-last` is kosten. Alleen `werkgelegenheid-laagopgeleid` telt mee.
   - H11.38 bepaalt dat de grens van 2 tot 5 geldt voor meetellende subdoelen en dat kosten en context niet meetellen. Eén is dus onvoldoende.
   - Dit is ook inhoudelijk eenzijdig: de arbeidsmarktuitkomst wordt alleen bepaald door werkgelegenheid van ISCED 0-2. Werk voor andere groepen en de zekerheidskant van flexwerk lopen alleen via neveneffecten. KL-ECO-002 en KL-ECO-016 benoemen delen daarvan, maar lossen het minimumaantal niet op. Omdat dit de laatste ronde is, staat het subthema op `niet-gepubliceerd`.

2. **`kader.json`, `belastingstelsel-lastendruk` > `subdoelen` en `kennislacunes`: verplichte onder- en bovenkantsymmetrie ontbreekt (methodiek 4.1).**
   - De twee meetellende subdoelen zijn het armoederisico van werkenden en van niet-werkenden. Beide meten uitsluitend de onderkant van de inkomensuitkomst.
   - Methodiek 4.1 verlangt bij zo'n uitkomst ook de bovenkant of een kennislacune. Er is geen bovenkant en geen kennislacune die dit specifieke gemis registreert. KL-ECO-003 gaat alleen over administratieve lasten en KL-ECO-013 over de aansluiting van huishoudensaantallen.
   - Daardoor sturen belastingmaatregelen op armoedereductie en maatschappelijke kosten, terwijl effecten op midden- en hogere inkomens alleen via groeps- en neveneffecten zichtbaar worden. Dat maakt de uitkomst eenzijdig. Omdat dit de laatste ronde is, staat het subthema op `niet-gepubliceerd`.

## Verbeterpunten (niet blokkerend)

1. De hoofdgroepen en de armoedecategorieën hebben niet exact dezelfde afbakening. KL-ECO-004 maakt dit zichtbaar. De geopende percentages liggen ruim onder 50 procent, zodat dit naast de blokkerende punten niet doorslaggevend is.
2. `rest-15-74` mengt peildata en afronding. De groep is 1,1 procent, blijft onder H11.32 toegestaan en wordt nu voorzichtig als kwetsbaar behandeld.
3. Gepensioneerden hebben geen eigen hoofdgroep. KL-ECO-015 moet worden opgelost voordat `pensioenen` wordt uitgewerkt.
4. De inkomensindeling dekt 8.318.600 huishoudens, tegenover 8.474.674 voor de kostennoemer. KL-ECO-013 registreert het verschil van 156.074 huishoudens.
5. De drie voorlopige subthema's blijven concept. Voor goedkeuring zijn daar nog definities, schalen, richtingsbronnen en basislijnen nodig.

## Gecontroleerde claims

Opnieuw opgehaald op 2026-10-31 via de Eurostat- en CBS-API. De zes EU-27-percentielreeksen zijn opnieuw berekend met lineaire interpolatie op positie `(n-1) x p`.

| # | Claim | Resultaat |
|---|---|---|
| 1 | Werkgelegenheid 20-64, NL 83,4; EU-27 P10/P25/P75/P90 71,84 / 74,90 / 81,10 / 82,24 | Klopt, 27 landen. |
| 2 | Werkgelegenheid ISCED 0-2, NL 68,5; percentielen 44,80 / 49,30 / 61,30 / 69,66 | Klopt, 27 landen. |
| 3 | Tijdelijke contracten, NL 22,3; percentielen 2,50 / 5,15 / 13,05 / 14,84 | Klopt, 27 landen. |
| 4 | Armoederisico werkenden, NL 5,3; percentielen 4,82 / 6,20 / 9,35 / 10,44 | Klopt, inclusief vlaggen LT voorlopig en LU/SK breuk. |
| 5 | Lastendruk S13, NL 39,3; percentielen 30,28 / 35,20 / 41,70 / 43,86 | Klopt, inclusief voorlopige waarden voor BE en DE. |
| 6 | Armoederisico niet-werkenden, NL 26,3; percentielen 17,12 / 21,40 / 28,95 / 36,62 | Klopt, inclusief vlaggen LT voorlopig en LU/SK breuk. |
| 7 | CBS 85264NED: werknemers 8.290 duizend, zelfstandigen 1.543 duizend, werklozen 396 duizend, niet-beroepsbevolking 3.197 duizend | Klopt. Samen 13.426 duizend. |
| 8 | CBS 85264NED: 2.688 duizend werknemers met een flexibele arbeidsrelatie en 4.782 duizend deeltijdwerkenden op 9.833 duizend werkzamen | Klopt. De berekende 32,4 en 48,6 procent kloppen. |
| 9 | CBS 85496NED: totale bevolking op 1 januari 2026 is 18.130.208 en personen in institutionele huishoudens zijn 335 duizend | Klopt. |
| 10 | CBS 71486ned: 8.474.674 particuliere huishoudens op 1 januari 2026 | Klopt. |
| 11 | CBS 83932NED: totaal 8.318,6 duizend huishoudens en 831,9 duizend per 10%-groep | Klopt. Laag, midden en hoog zijn 1.663,8 / 4.991,4 / 1.663,8 duizend. |
| 12 | Restgroep: 18.130.208 min 2.683.698 min 1.815.067 min 13.426.000 = 205.443, of 1,1 procent | Klopt. Onder 5 procent en nu `kwetsbaar: true`. |
| 13 | H11.30: totaal werkgelegenheid en laagopgeleide deelgroep tellen niet meer beide mee | Klopt. De totaalgraad is context, zonder uitkomstdoelen. |
| 14 | H11.38: arbeidsmarkt heeft na uitsluiting van context en kosten één meetellend subdoel | Klopt en blokkeert publicatie. |
| 15 | Methodiek 4.1: belastingstelsel heeft twee meetellende armoede-indicatoren, maar geen bovenkant of specifieke kennislacune | Klopt en blokkeert publicatie. |

Niet van toepassing in de kaderfase: kwadranten, steelman, spiegelrun, blind scoren en publiekstekst. De kostensubdoeltekst volgt H11.39 en is niet als fout van de maker behandeld.

## Verslag aan de hoofdagent

Ronde 3 is de laatste ronde. De herstelpunten uit ronde 2 zijn opgelost en de opnieuw opgehaalde cijfers kloppen, maar beide uitgewerkte subthema's voldoen niet aan v1.4.

- `arbeidsmarkt-flexwerk`: niet-gepubliceerd, één meetellend niet-kostensubdoel in plaats van 2 tot 5 (H11.38).
- `belastingstelsel-lastendruk`: niet-gepubliceerd, alleen de onderkant zonder bovenkant of specifieke kennislacune (methodiek 4.1).
- Top-level: afgekeurd. De drie voorlopige subthema's blijven concept.
