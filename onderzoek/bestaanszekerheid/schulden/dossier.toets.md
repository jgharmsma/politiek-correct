# Dossiertoets schulden

Datum: 27 november 2026  
Getoetst: `dossier.json` versie 1 en `resultaat.json` concept, inclusief de drie scoringsruns, spiegelrun en gedeelde `doelgroepoverlap.json`. Toets volgens methodiek 4.4, 5.3-5.5, 6.1-6.2, 8.4, H11.6, H11.45, H11.47-49 en H11.56-64.

## Oordeel

**Afgekeurd.** Er is één blokkerend punt over een bronverwijzing in een geselecteerde maatregel. De overige geconstateerde onzekerheden zijn expliciet als schatting of aanname vastgelegd en halen de blokkeerdrempel van H11.47 niet.

## Blokkerende punten

1. **`scoring-1.json`, maatregel `m-vroegsignalering`, effect `problematische-schulden-register`, bron `SCR-1-014` in `bronnen` en `afleiding.variabelen.kansRegister.bron`. Route: onderzoeker.** De quote “van 61% naar 66%” is gekoppeld aan `https://www.divosa.nl/`, de homepage, waar deze claim niet staat; de passage staat op het specifieke [Divosa-artikel over het CBS-dashboard](https://www.divosa.nl/nieuws/cbs-dashboard-geeft-gemeenten-meer-inzicht-de-schulden-van-inwoners). Dit is een onjuiste bronverwijzing bij de onderbouwing van een afgeleid effect van een maatregel in het hoofdvoorstel en schendt de bronintegriteit, ongeacht de omvang van de schatting (H11.47a). Vervang de verwijzing met de daadwerkelijk geopende bron en laat de onderzoeker bepalen of een nieuwe blinde scoring en berekening nodig zijn.

## Controle van kosten en budget

Voor de beslissende set is de volledige set van het AI-voorstel, de geschrapte huidige maatregelen en de maatregelen uit de gevoeligheidsvarianten gecontroleerd: 20 unieke maatregelen. Bedragen zijn miljoen euro per jaar. K = maatschappelijke kosten; B = budgettair effect.

| Maatregel | K, midden [laag-hoog] | B, midden [laag-hoog] |
|---|---:|---:|
| Basisdienstverlening | 15 [4-60], geschat | 15 [4-60] |
| Beslagvrije voet | 15 [4-60], geschat | 5 [1-20] |
| Betaalmomenten | 10 [2,5-40], geschat | 10 [2,5-40] |
| BNPL-leeftijd | 8 [2-32], geschat | 8 [2-32] |
| Clustering Rijksincasso | 10 [2,5-40], geschat | 10 [2,5-40] |
| Een overheidsincasso | 10 [5-20], bron | 10 [5-20] |
| Een schuldentraject | 40 [10-160], geschat | 40 [10-160] |
| Financiële educatie | 0 [0-1,5], geschat | 0 [0-1,5] |
| Integraal schuldenoverzicht | 27,5 [20-35], bron | 27,5 [20-35] |
| Landelijke pauzeknop | 8 [2-32], geschat | 8 [2-32] |
| Preferentie afschaffen | 8 [2-32], geschat | 40 [10-160] |
| Preferentie publiek | 5 [1-20], geschat | 0 [0-0] |
| Schuldenpardon | 40 [10-160], geschat | 0 [0-0] |
| Skuldsanering besluit | 50 [12-200], geschat | 50 [12-200] |
| Verjaring beperken | 5 [1-20], geschat | 0 [0-0] |
| Vroegsignalering | 20 [10-40], bron | 20 [10-40] |
| Wet schuldregelen | 20 [5-80], geschat | 20 [5-80] |
| Wgs schuldhulp | 199 [50-796], bron | 199 [50-796] |
| Wki | 8 [2-32], geschat | 8 [2-32] |
| Wsnp | 80 [20-320], geschat | 0 [0-0] |

De herstelbedragen uit de vorige inventaristoets zijn verwerkt: Wgs en financiële educatie boeken de brede SZW-envelop niet meer dubbel; het integrale schuldenoverzicht gebruikt het horizonmidden van 2030 en structurele kosten. De Wgs-raming van €199 miljoen volgt de Divosa-benchmark uit 2022, is als opschaling met ruime band benoemd, en de extra €20 miljoen voor vroegsignalering staat apart. Ik vond geen onderbouwing dat deze twee afzonderlijke posten dezelfde extra dienstverlening financieren; de overlap in doelgroepen wordt in de scoringsruns verwerkt.

Niet-blokkerend herstelpunt: `m-wsnp` heeft `budgettair: 0` omdat de post niet op de SZW-begroting staat. De begroting van JenV vermeldt wel een Wsnp-bedrag van €7,850 miljoen in 2030 ([begroting JenV 2027](https://www.rijksfinancien.nl/memorie-van-toelichting/2027/OWB/VI)); dit blijft onder de materiële grens van €10 miljoen per jaar. Laat de maker controleren of dit in de budgetpost hoort en of de kostenraming van €80 miljoen voldoende is onderbouwd. De raming noemt rechtbanken, bewindvoerders en griffie, maar heeft geen onderliggende berekening; de brede band maakt deze onzekerheid zichtbaar.

## Effecten, samenloop en uitkomst

Alle effecten van de 20 beslissende maatregelen zijn in de drie normale runs en de spiegelrun bekeken, samen met groepseffecten, incidentie, neveneffecten en verplichte checks. De berekende uitkomst vermeldt bewijslabel “zwak”, geen robuust voorstel en pakketwisselingen bij de P25-P75-schaal en bij weglaten van elk meetellend subdoel. Ik heb die varianten niet zelf doorgerekend. De uitsplitsing in `resultaat.json` is 1,313 punten meetcijfers, 0,886 kosten en 0,515 bijeffecten, totaal 2,714; kosten zijn dus een substantieel onderdeel maar niet de grootste component. De bestaande variant zonder bijeffecten blijft positief. De zwakke bewijsbasis en de zichtbare gevoeligheid zijn geen blokkerende fout op zichzelf.

De effecten zijn overwegend indicatief of afgeleid uit aannames. De runs gebruiken onder meer de waargenomen 19% contact en 35% acceptatie bij vroegsignalering; die gegevens onderbouwen bereik, niet rechtstreeks het causale effect op beide subdoelen. Deze stap is als afleiding of aanname herkenbaar gemarkeerd en de berekening toont ruime onzekerheid. Dit is een verbeterpunt voor toekomstige scoring, geen bewezen te hoge of te lage klasse onder H11.47.

De runs gebruiken dezelfde `doelgroepoverlap.json`. De tabel maakt ontbrekende kruistabellen, aannames en banden zichtbaar. Ik heb geen tweede telling van een meetellend subdoel als neveneffect vastgesteld bij de beslissende set: effecten op toegang tot hulp en gezondheid staan als D4/D2, terwijl toegang niet als meetellend subdoel is opgenomen. De gerapporteerde overlapfactoren en pakketvarianten zijn gebruikt zoals aangeleverd; ik heb geen eigen variant berekend.

## Steekproef van citaten die het bronscript niet vond

De bronscriptuitvoer noemt 44 “citaat niet gevonden”, vooral voor AFM-pdf-citaten. Ik heb tien verwijzingslocaties uit die meldingen nagelopen, verdeeld over de volgende claims: de AFM-cijfers over ingebrekestellingen en 6,9 miljoen gevallen (onder meer `scoring-1.json` maatregelen 5 en 11), 38% van BNPL-gebruikers (`scoring-2.json`), het AFM-cijfer over circa 600.000 mogelijke transacties door minderjarigen (`scoring-2.json`), de daling van 4,3% naar 3,5% niet-nakomingskosten (`scoring-3.json`) en “bijna 8 op de 10” quick fixes (`scoring-2.json`). De AFM-claims staan inhoudelijk in de officiële [AFM Marktupdate 2025](https://www.afm.nl/~/profmedia/files/rapporten/2025/rapport-marktupdate--bnpl-2025-ned.pdf); de quick-fixclaim staat op de Divosa-pagina van de [jaarrapportage 2024](https://www.divosa.nl/publicaties/divosa-monitor-vroegsignalering-schulden-jaarrapportage-2024-0). De automatische missers zijn voor deze steekproef dus geen bewijs dat de claims onjuist zijn. De homepageverwijzing bij `SCR-1-014` is anders: die URL draagt de claim niet en vormt het blokkerende punt hierboven. De overige 34 meldingen zijn niet handmatig afzonderlijk nagegaan.

## Mechanische controles

- `python3 scripts/voorcheck.py onderzoek/bestaanszekerheid/schulden`: 0 fouten, 680 signalen.
- `npm run -s bronnencheck -- bestaanszekerheid onderzoek/bestaanszekerheid/schulden/scoring-1.json onderzoek/bestaanszekerheid/schulden/scoring-2.json onderzoek/bestaanszekerheid/schulden/scoring-3.json onderzoek/bestaanszekerheid/schulden/scoring-spiegel.json`: 2.129 verwijzingen; 2.085 ok; 44 citaten niet gevonden; overige foutcategorieën 0.

## Niet gecontroleerd

Geen herberekening, volledige handmatige controle van alle 44 automatisch gemelde citaten, of nieuwe berekening van een variant uitgevoerd. De status blijft afgekeurd totdat de bronintegriteitsfout is hersteld.
