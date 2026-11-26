# Inventaris Bestaanszekerheid: AOW en ouderen

Status in `inventaris.json`: concept. Methodiekversie 1.17. Peildatum: 26 november 2026. Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's BES-INV-AOW-001 tot en met BES-INV-AOW-032). BES-INV-AOW-008 wijst naar de Wayback-kopie van 17 april 2026 van dezelfde CPB-PDF (stabiele vindplaats na een 404 op de live CPB-link; live CPB-PDF gaf op 26 november 2026 HTTP 200).

Afbakening: hoogte, leeftijd, opbouw en toegang van de AOW, AIO, ouderenkorting, RVU tot de AOW-leeftijd, en stelselalternatieven voor het basispensioen. Tweede pijler alleen waar die de AOW-franchise of zwaar werk raakt. Minimumloon en bijstand horen bij minimuminkomen-armoede, tenzij een bron de AOW-doorwerking als eigen instrument beschrijft.

Kosten volgens methodiek 4.4: overdrachten tellen in `budgettair`, uitvoering in `kosten`. Horizon: gemiddelde 2030 en 2035 (H11.53). 2035 van AOW-kas is lineair doorgetrokken vanaf tabel 86 (aanname, in de toelichting).

## 1. Huidig beleid op de peildatum

Op 26 november 2026 regeert het minderheidskabinet-Jetten (D66, VVD, CDA), minister van SZW Hans Vijlbrief. Tweede Kamer: 17 fracties (D66 26, VVD 22, PRO 20, PVV 19, CDA 18, JA21 9, FvD 7, Groep-Markuszower 7, BBB 3, CU 3, DENK 3, PvdD 3, SGP 3, SP 3, 50PLUS 2, Groep-Keijzer 1, Volt 1).

AOW: 70/50 procent van het WML-normbedrag; bruto 1.662,16 euro alleenstaand en 1.139,39 euro gehuwd per 1 juli 2026; 3.823 duizend personen in 2027; 19 procent onvolledige opbouw; uitgaven inclusief nominaal 71,1 mld in 2030. Leeftijd 67 (2026-2027) en 67 jaar en 3 maanden (2028-2032) via 2/3-koppeling. De een-op-eenkoppeling per 2033 uit het coalitieakkoord gaat volgens de begroting 2027 niet door. AIO 581,6 mln en 59 duizend huishoudens in 2027; niet-gebruik 30 procent in 2018 (CBS-meting 29,8 procent per 1 januari 2018). Partnertoeslag gesloten sinds 1 april 2015. IO-AOW 0 vanaf 2026. RVU-drempel en ouderenkorting lopen.

Scorebare huidige maatregelen: `m-aow-uitkering`, `m-aow-leeftijd-23`, `m-aio`, `m-aow-partnertoeslag`, `m-ouderenkortring`, `m-rvu-drempel`.

**VerplichtDoor.** Bij alle maatregelen `null`. Artikel 20 Grondwet en EPSR principe 15 eisen een toereikend oudedagsinkomen, niet deze leeftijd, dit tarief of deze toets. Een volledige juridische beoordeling volgt bij het dossier.

**Wat ik niet zeker weet.**
- Of de 5,5 mld bij afschaffen ouderenkorting (KiK) exact het huidige jaarlijkse belang in 2030/2035 is.
- Het kasbedrag van de uitdovende partnertoeslag op de horizon (IBO: structureel geen).
- Het 2035-bedrag van de AOW (niet in de begroting tot 2031).
- RVU-derving 2026 in de Miljoenennota (niet in de geopende SZW-tabel).
- NSC heeft geen zetels; Groep-Markuszower en Groep-Keijzer hebben geen eigen programma.

## 2. Kandidaatmaatregelen

37 maatregelen, waarvan 6 huidig beleid.

| ID | Maatregel | Huidig | Kwadrant | Budgettair mln/jaar | Kosten mln/jaar |
|---|---|---|---|---|---|
| `m-aow-uitkering` | AOW-basispensioen gekoppeld aan het wettelijk minimumloon | ja | overheid / behoudend | 80521 (40260 tot 161042) | 199 (bron) |
| `m-aow-leeftijd-23` | AOW-leeftijd met twee-derde-koppeling aan de levensverwachting | ja | overheid / behoudend | 0 (0 tot 0) | 5 (geschat) |
| `m-aio` | Aanvullende inkomensvoorziening ouderen met inkomenstoets | ja | overheid / behoudend | 705 (352 tot 1410) | 55 (bron) |
| `m-aow-partnertoeslag` | AOW-partnertoeslag voor instroom van voor 1 april 2015 | ja | overheid / behoudend | 0 (0 tot 50) | 2 (geschat) |
| `m-ouderenkortring` | Ouderenkorting in de inkomstenbelasting | ja | overheid / behoudend | 5500 (2750 tot 11000) | 40 (geschat) |
| `m-rvu-drempel` | RVU-drempelvrijstelling tot drie jaar voor de AOW-leeftijd | ja | markt / midden | 310 (78 tot 1240) | 20 (geschat) |
| `m-aow-leeftijd-1op1` | Een-op-eenkoppeling van de AOW-leeftijd aan de levensverwachting | nee | markt / behoudend | 0 (-400 tot 400) | 8 (geschat) |
| `m-aow-leeftijd-8op10` | Acht-op-tienkoppeling van de AOW-leeftijd aan de levensverwachting | nee | markt / behoudend | 0 (-200 tot 200) | 8 (geschat) |
| `m-aow-leeftijd-plus1` | AOW-leeftijd structureel een jaar hoger dan de twee-derde-koppeling | nee | markt / vernieuwend | -400 (-1600 tot -100) | 10 (geschat) |
| `m-aow-leeftijd-65` | AOW-leeftijd naar 65 jaar | nee | overheid / behoudend | 7000 (1750 tot 28000) | 80 (geschat) |
| `m-aow-leeftijd-66` | AOW-leeftijd naar 66 jaar en AOW na 40 jaar zwaar werk | nee | overheid / behoudend | 3500 (875 tot 14000) | 50 (geschat) |
| `m-aow-leeftijd-bevriezen` | AOW-leeftijd gelijk houden in de kabinetsperiode | nee | overheid / behoudend | 800 (200 tot 3200) | 5 (geschat) |
| `m-aow-flex-later-5j` | AOW tot vijf jaar later actuarieel neutraal laten ingaan | nee | markt / vernieuwend | -300 (-600 tot -150) | 40 (geschat) |
| `m-aow-flex-later-3j` | AOW tot drie jaar later actuarieel neutraal laten ingaan | nee | markt / vernieuwend | -200 (-400 tot -100) | 35 (geschat) |
| `m-aow-ontkoppel-wml` | AOW netto minder snel laten stijgen dan extra WML-verhoging | nee | markt / vernieuwend | -1500 (-6000 tot -375) | 15 (geschat) |
| `m-aow-netto-min1` | Netto-AOW 1 procent onder het basispad | nee | markt / behoudend | 800 (100 tot 3200) | 15 (geschat) |
| `m-aow-dertiende-maand` | Dertiende maand AOW als compensatie voor de IO-AOW | nee | overheid / vernieuwend | 6710 (3355 tot 13420) | 30 (geschat) |
| `m-aow-light` | Vervroegde lagere AOW (AOW-light) na 40 jaar werk of zwaar beroep | nee | overheid / vernieuwend | 2500 (625 tot 10000) | 60 (geschat) |
| `m-ouderenvoordeel` | Ouderenvoordeel van 3.322 euro tot 45.000 euro verzamelinkomen | nee | overheid / vernieuwend | 10380 (5190 tot 20760) | 80 (geschat) |
| `m-ao-korting-plus` | Alleenstaandeouderenkorting plus 663 euro | nee | overheid / behoudend | 1110 (555 tot 2220) | 10 (geschat) |
| `m-ahk-aow-afschaffen` | Algemene heffingskorting voor AOW-gerechtigden afschaffen | nee | markt / vernieuwend | -4685 (-9370 tot -2342) | 15 (geschat) |
| `m-compensatie-zwaar` | Compensatie AOW-leeftijdsstijging bij fysiek zwaar werk | nee | overheid / midden | 200 (100 tot 400) | 25 (geschat) |
| `m-aow-fiscaliseren` | AOW geleidelijk verder fiscaliseren | nee | overheid / vernieuwend | -2100 (-7400 tot -1050) | 50 (geschat) |
| `m-overlijdensuitkering-aow-afschaffen` | Overlijdensuitkering AOW afschaffen | nee | markt / behoudend | -300 (-600 tot -150) | 5 (geschat) |
| `m-aow-leefvormen` | Vereenvoudigen van de 21 leefvormen in de AOW | nee | overheid / vernieuwend | -10 (-40 tot -2.5) | -10 (geschat) |
| `m-aow-gat-suriname` | Compensatie AOW-gat Surinaams-Nederlandse ouderen | nee | overheid / vernieuwend | 200 (50 tot 800) | 15 (geschat) |
| `m-bbb-deeltijd-aow` | Onderzoek en invoering deeltijd-AOW van twee jaar eerder tot vijf jaar later | nee | markt / vernieuwend | 0 (-800 tot 800) | 50 (geschat) |
| `m-aio-ambtshalve` | Ambtshalve of vereenvoudigde toekenning van de AIO | nee | overheid / vernieuwend | 350 (88 tot 1400) | 90 (geschat) |
| `m-ouderenkortring-verzilverbaar` | Ouderenkorting verzilverbaar maken (Kansrijk O1a) | nee | overheid / vernieuwend | 880 (440 tot 1760) | 80 (geschat) |
| `m-zorgtoeslag-ouderen` | Zorgtoeslag alleen voor ouderen verhogen (Kansrijk O3a) | nee | overheid / behoudend | 320 (160 tot 640) | 20 (geschat) |
| `m-aftrek-zorgkosten-ouderen` | Aftrek specifieke zorgkosten voor ouderen verhogen (Kansrijk O2) | nee | overheid / behoudend | 320 (160 tot 640) | 20 (geschat) |
| `m-aio-armoedegrens` | AIO verhogen tot de armoedegrens (Kansrijk O4) | nee | overheid / behoudend | 30 (15 tot 60) | 8 (geschat) |
| `m-partnertoeslag-afschaffen-rest` | Restant AOW-partnertoeslag voor bestaande gevallen afschaffen | nee | markt / behoudend | 0 (0 tot 50) | 2 (geschat) |
| `m-nz-super` | Residentieel vlak basispensioen zonder middelentoets (NZ Super) | nee | overheid / vernieuwend | 0 (-20000 tot 20000) | 400 (geschat) |
| `m-fr-carriere-longue` | Vervroegd AOW-recht op loopbaanstart (Frans carrière-longue-model) | nee | overheid / vernieuwend | 1800 (450 tot 7200) | 70 (geschat) |
| `m-aow-arbeidsjaren` | AOW na een wettelijk aantal verzekerde arbeidsjaren in plaats van kalenderleeftijd | nee | overheid / vernieuwend | 0 (-8000 tot 8000) | 120 (geschat) |
| `m-aio-zonder-vermogen` | AIO ambtshalve uit belastingdata zonder vermogenstoets | nee | overheid / vernieuwend | 600 (150 tot 2400) | 100 (geschat) |

## 3. Verkenning en ideeënregister

Alle elf oplossingen o-aow-01 tot en met o-aow-11 zijn opgenomen:
- o-aow-01: `m-aow-leeftijd-1op1` (ook Denemarken o-aow-07)
- o-aow-02: `m-aow-leeftijd-23`
- o-aow-03: `m-aio-ambtshalve`
- o-aow-04: `m-ouderenkortring-verzilverbaar`, `m-zorgtoeslag-ouderen`, plus herstel `m-aftrek-zorgkosten-ouderen` (O2) en `m-aio-armoedegrens` (O4) uit dezelfde Kansrijk-hoofdstuk
- o-aow-05: `m-partnertoeslag-afschaffen-rest` (`zelfdeAlsSchrappen` van de huidige partnertoeslag)
- o-aow-06: `m-rvu-drempel`
- o-aow-07: herkomst buitenland bij `m-aow-leeftijd-1op1`
- o-aow-08: `m-nz-super`
- o-aow-09: `m-fr-carriere-longue`
- o-aow-10: `m-aow-arbeidsjaren` (herkomst ai)
- o-aow-11: `m-aio-zonder-vermogen` (herkomst ai)

Ideeënregister: geen record met subthema `aow-ouderen`. IDEE-0003 is toeslagenstelsel en blijft `nieuw` voor die inventaris. Geen statuswijziging in `register.json`.

## 4. Expertpakketten

Geen `p-expert-*`. Kansrijk O1a, O2, O3a en O4 zijn losse fiches, geen door de bron gekozen samenhangend pakket (les 32). De Studiegroep noemt 1-op-1 als optie, geen set. IBO 1G is één fiche. Commissie sociaal minimum-pakketten 1 en 2 zitten in het subthema minimuminkomen-armoede (WML, bijstand, kind, huur), niet hier.

## 5. Kwadranten

{"overheid/behoudend": 12, "markt/midden": 1, "markt/behoudend": 5, "markt/vernieuwend": 6, "overheid/vernieuwend": 12, "overheid/midden": 1}

Gedekt: overheid/behoudend (AOW, AIO, leeftijd 65, Kansrijk O2 en O4), overheid/vernieuwend (ambtshalve AIO, NZ Super, arbeidsjaren), markt/behoudend (1-op-1, netto-AOW min 1 procent), markt/vernieuwend (later laten ingaan, ontkoppeling extra WML).

## 6. Twijfel, signalen en niet gevonden

- 2035-AOW: begroting loopt tot 2031; lineaire doorwerking is een aanname (SIGNAAL H11.53 als het script een tijdelijk bedrag leest: hier structureel).
- Uitvoering AOW/AIO heeft een bron in tabel 116; nieuwe fiscale kortingen zijn geschat (les 28).
- PVV/SP/50PLUS/FvD/DENK/BBB staan niet in KiK; hun euro's zijn schattingen.
- Ouderenkorting 2026-bedrag op belastingdienst.nl niet geopend (pagina niet gevonden); 1.600 euro is Kansrijk 2020, 5,5 mld is KiK-afschaffing.
- Kansrijk O4-budget: bron noemt "beperkt" en niet doorgerekend; schatting 30 mln uit 59 duizend huishoudens (tabel 39) maal 39 euro per maand (midden 31/47 euro, 2017). Gap in 2030 onbekend.
- Hersteltoets 26-11: O2 en O4 toegevoegd; KiK-URL van 008 via Wayback 20260417061303. Overige kosten van niet-beslissende maatregelen niet opnieuw nagecijferd (H11.49).
- ANBO-PCOB is een panel, geen steekproef van alle pensioenontvangers.
- Geen expertpakket in dit subthema; dat is een vondst, geen weglating van een bronpakket.

**Voorcheck-signalen.** `python3 scripts/voorcheck.py onderzoek/bestaanszekerheid/aow-ouderen`: 0 fouten, 0 signalen (geen tijdelijke kaspost als jaarbedrag; uitvoering AOW/AIO heeft tabel 116).

**Bronnencheck.** DNPP-pdf's van CDA en CU faalden herhaald in `fetch` (timeout); citaten voor leefvormen lopen via het coalitieakkoord (CDA is ondertekenaar) en fiscalisering via KiK CU_193/SGP_189. De CDA- en CU-programmabestanden blijven in `bronnen-inventaris.json` staan.
