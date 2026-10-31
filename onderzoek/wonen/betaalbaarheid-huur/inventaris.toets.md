# Toetsrapport inventaris Wonen: betaalbaarheid huur

Ronde: **3**. Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `inventaris.json`, `inventaris.md` en `bronnen-inventaris.json`.
Toetskader: `docs/methodiek.md` v1.4, inclusief hoofdstuk 11 punten 1 tot en met 39, `docs/bronarchitectuur.md`, `onderzoek/README.md` en de lessen in `.claude/agents/pc-onderzoeker.md`.
Uitkomst laatste bronscriptcontrole: 187 van 188 controles ok; alleen WON-525 gaf de bekende tijdelijke URL-fout. Een eerdere controle in dezelfde toetsrun gaf 188 van 188 ok. WON-525 is daarnaast rechtstreeks geopend en handmatig gecontroleerd.

## Oordeel: **goedgekeurd**

| Subthema | Status | Reden |
|---|---|---|
| `betaalbaarheid-huur` | **goedgekeurd** | De drie blokkerende punten uit ronde 2 zijn opgelost. De inventaris is breed, brongetrouw en voldoende concreet voor het neutrale sjabloon en de blinde scoring. |

De dekking omvat 42 maatregelen, alle vier hoekkwadranten, tien samenhangende pakketten, zes steelmans en alle 17 Kamerfracties. Tegengestelde beleidslijnen zijn met dezelfde strengheid op instrument, omvang, budgettair effect en maatschappelijke kosten beschreven.

## Blokkerende punten

Geen.

## Controle herstelpunten ronde 2

1. **H12 normhuur: opgelost.** `m-huurtoeslag-normhuur` bevat nu uitsluitend de Nederlandse CPB/PBL-variant met standaardhuur, inkomensafhankelijke eigen bijdrage en de bijbehorende budgetneutrale raming. De buitenlandse lokale-huurvariant is expliciet uitgesloten.
2. **H1 marktconforme huren: opgelost.** `m-marktconforme-huren` legt nu het doorgerekende pad vast: maximaal 3% reële huurstijging per jaar, uiterlijk na dertig jaar marktconform en uitvoering via een hogere verhuurderheffing die volledig wordt doorberekend. De raming van 0,8 miljard euro hoort bij deze variant. De afwijkende formule van driejaarsinflatie plus 0,5 procentpunt is uit het pakket verwijderd.
3. **Vermogenstoets: opgelost.** `m-vermogenstoets-sociale-huur` bevat de twee grenzen van 118.714 en 237.428 euro, de hogere aanvangshuur tot het WWS-plafond en de sociale huurgrens van 932,93 euro, het bereik van circa 5.000 toewijzingen en de beoogde invoering. De nog niet vastgestelde jaarlijkse vermogenstoets en eigenwoningtoets zijn uitgesloten.

## Verbeterpunten, niet blokkerend

1. Benoem vóór de scoring bij `m-vermogenstoets-sociale-huur` ook dat WON-528 voor uitzonderlijke gevallen boven 237.428 euro nog beperkte afwijkingsruimte overweegt. De centrale variant is scorebaar, maar deze onzekerheid hoort in de band en de kwetsbaarheidscheck.
2. Controleer vóór de scoringsruns opnieuw of het aangekondigde besluit over het huurregister inmiddels is genomen. De peildatum van deze inventaris blijft 30 oktober 2026.
3. Houd in het sjabloon zichtbaar dat de H1- en H12-ramingen uit 2016 parameters voor 2021 gebruiken en geen actuele gezamenlijke doorrekening voor 2030 vormen.

## Gecontroleerde claims

Zelf opnieuw opgehaald op 2026-10-31: Rijksoverheid, CBS, Rijksfinanciën, Parlement.com, Officiële bekendmakingen, Bundesverfassungsgericht, CPB/PBL en de American Economic Review.

| # | Claim | Resultaat |
|---|---|---|
| 1 | Kabinet-Jetten trad aan op 23 februari 2026 | Klopt in WON-529. Het benoemingsbesluit geldt met ingang van die datum. |
| 2 | Maximale huurverhoging 2026: sociaal 4,1%, middenhuur 6,1%, vrije sector 4,4% | Klopt in WON-506. De berekeningen 3,6 + 0,5, 5,1 + 1 en min(3,4, 5,1) + 1 kloppen. |
| 3 | Gerealiseerde huurstijging juli 2026: totaal 4,4%, sociaal 4,3%, vrije sector 4,5% | Klopt in WON-507. |
| 4 | Inkomensafhankelijke verhoging: 50 of 100 euro per maand, circa 8% en 177.000 huishoudens | Klopt in WON-504, met 2024 als populatiejaar. |
| 5 | Lage en hoge grens vermogenstoets: 118.714 en 237.428 euro | Klopt in WON-528. De hoge grens is tweemaal de lage grens. |
| 6 | Tussen de grenzen geldt een hogere aanvangshuur tot het WWS-maximum en maximaal 932,93 euro | Klopt in WON-528. |
| 7 | Circa 5.000 toewijzingen lagen in 2023 boven de lage grens, waarvan minder dan 2.000 boven de hoge grens | Klopt in WON-528. |
| 8 | Objectsubsidie middenhuur: 100 miljoen euro per jaar in 2029-2033 | Klopt in WON-503 en is terecht als maatschappelijke kosten opgenomen. |
| 9 | Overdrachtsbelasting voor investeerders daalt van 8% naar 7% per 2027 | Klopt in WON-503. |
| 10 | Huurregister: besluit uiterlijk november 2026, implementatie 2027-2030 | Klopt in WON-503. |
| 11 | Borging middenhuur voor corporaties wordt mogelijk vanaf 2028 | Klopt in WON-503. |
| 12 | De Tweede Kamer heeft 17 fracties met de vermelde zetelaantallen | Klopt in WON-512. |
| 13 | San Francisco: 15% minder huuraanbod bij getroffen verhuurders en 20% minder mobiliteit | Klopt in WON-524. De bron noemt ook minder verdringing van zittende huurders. |
| 14 | Berlijn kende een huurstop op de huur van 18 juni 2019 | Klopt in WON-525. De URL opende rechtstreeks; de regeling werd wegens ontbrekende deelstaatbevoegdheid nietig verklaard. |
| 15 | De verhuurderheffing is per 1 januari 2023 afgeschaft | Klopt in WON-527. |
| 16 | CPB/PBL H12 gebruikt standaardhuren van 5.600 en 7.000 euro per jaar en is budgetneutraal | Klopt in WON-511. Ook de normhuurformules met factor 0,375 zijn bevestigd. |
| 17 | CPB/PBL H1 gebruikt 3% reële huurstijging, dertig jaar en een volledig doorberekende verhuurderheffing | Klopt in WON-511. De ex-ante opbrengst in 2021 is 0,8 miljard euro. |

## Verslag aan de hoofdagent

`betaalbaarheid-huur`: goedgekeurd in ronde 3. Alle blokkers uit ronde 2 zijn opgelost; er zijn geen resterende punten die de methodiek schenden of de pakketvergelijking eenzijdig maken.
