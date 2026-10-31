# Kaderversie 3, ronde 1

Toetser: pc-toetser (Finn). Datum: 2026-10-31.
Getoetst: `onderzoek/wonen/kader.json`, `kader.md`, `bronnen.json`, `woningbouw-aanbod/kader-subthema.md` en `woningbouw-aanbod/bronnen-kader.json`. De geïntegreerde woningbouwdefinitie is inhoudelijk gelijk aan `woningbouw-aanbod/kader-subthema.json`.
Toetskader: `docs/methodiek.md` v1.4, H11.1-41, `docs/bronarchitectuur.md`, `onderzoek/README.md` en de lessen in `.claude/agents/pc-onderzoeker.md`.

## Oordeel: **goedgekeurd**

| Onderdeel | Status | Motivering |
|---|---|---|
| `betaalbaarheid-huur` | **goedgekeurd** | Twee meetellende subdoelen, waaronder verdeling. De zoektocht naar huurtoegang overtuigt; de ontbrekende meting is expliciet een kennislacune. |
| `woningbouw-aanbod` | **goedgekeurd** | Twee meetellende uitkomstindicatoren met EU-schaal. De kerncijfers van het woondebat zijn opgenomen. Het ontbreken van een scorebare tekortindicator is methodisch verantwoord en zichtbaar gemaakt. |
| `koopmarkt-starters` | **niet-gepubliceerd** | Buiten deze toets; status ongewijzigd. |
| `verduurzaming-woningvoorraad` | **niet-gepubliceerd** | Buiten deze toets; status ongewijzigd. |
| `dakloosheid-sociale-huur` | **niet-gepubliceerd** | Buiten deze toets; status ongewijzigd. |
| Top-level `kader.json` | **goedgekeurd** | Alleen de twee goedgekeurde subthema's liggen vast volgens H11.17. |

Deze statussen staan in het canonieke `kader.json`. Goedkeuring betreft het kader, geen dossier, scoringsrun of publiekstekst.

## Blokkerende punten

Geen voor beide getoetste subthema's.

## Inhoudelijke beoordeling

### Betaalbaarheid huur: zoektocht naar toegang

De afwijzing van de kandidaten berust op concrete beperkingen van de bronnen, niet alleen op het ontbreken van een gemakkelijk cijfer. WoON meet geslaagde verhuizers: corporatie 27 maanden in 2021 en 28 maanden in 2024, private huur 9 maanden in 2024. De afwijkende kop van 29 maanden in WoON 2024 is correct vermeld. Twee metingen halen H11.26 niet. Een zoektijd onder geslaagden meet bovendien niet de positie van wie blijft zoeken. [WoON 2021, figuur 4.6](https://www.volkshuisvestingnederland.nl/site/binaries/site-content/collections/documents/2022/06/08/kernpublicatie-van-het-woon2021-onderzoek/Kernpublicatie-WoON-2021.pdf), [WoON 2024, hoofdstuk 4](https://www.rijksoverheid.nl/site/binaries/site-content/collections/documents/2025/04/10/kernpublicatie-woon-24/Tussen+wensen+en+wonen+Resultaten+van+het+WoonONderzoek+Nederland+2024.pdf).

RIGO beschrijft waarom regionale zoek- en inschrijftijden niet verantwoord tot één landelijk gemiddelde zijn samen te voegen: regels en meetsystematiek verschillen. De casussen leveren geen landelijke vergelijkbare reeks. Het CBS-onderzoek naar jongeren met een verhuiswens bevat drie golven, te weinig voor H11.26. [RIGO, methode, rapportpagina 9](https://www.rijksfinancien.nl/sites/default/files/extrainfo/ibos/2025%20IBO%20Huursector%20Bijlage%203%20Rapportage%20Stand%20van%20de%20woonruimteverdeling.pdf), [CBS, jongeren die uit huis willen](https://www.cbs.nl/nl-nl/nieuws/2024/25/jongeren-die-graag-het-huis-uit-willen-lukt-dat-minder-vaak).

De Europese thuiswoon- en vertrekleeftijdcijfers hebben wel een bruikbare doorsnede. Hun afwijzing wegens definitie en ontbrekende gedragen richting overtuigt: thuiswonen kent ook culturele en financiële redenen en is niet gelijk aan onvrijwillig wachten op huur. OESO HC1.4 combineert vinden en behouden en betreft 27 deelnemende OESO-landen, geen EU-27. De overige kandidaatbronnen en afwijzingen staan afzonderlijk in `kader.md`. [Eurostat, jongeren en wonen](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Young_people_-_housing_conditions), [OESO HC1.4](https://webfs.oecd.org/Els-com/Affordable_Housing_Database/HC1-4-Subjective-Measures-on-Housing.pdf).

Daarmee zijn `rol: context`, `schaal: null` en KL-WON-018 verdedigbaar volgens H11.21-26. Dit bewijst niet dat nooit een geschikte bron kan worden ontwikkeld. Het onderbouwt voldoende waarom de onderzochte kandidaten nu niet meetellen. D4 wordt niet aan woonlasten toegekend en blijft beschikbaar voor het nog niet gemeten toegangseffect bij scoring (H11.6 en H11.20).

### Woningbouw: kern van het debat en schaal

Tekort en productie tegenover het doel zijn daadwerkelijk cijfermatig opgenomen, evenals plancapaciteit en doorlooptijd. Het tekort van 4,6% en de productie van 79.979 tegenover 100.000 zijn bevestigd. De meetwijzigingen van 2023 en 2025 rechtvaardigen `schaal: null` voor het tekort (H11.16, 22 en 26). Het tekort blijft een uitkomstdoel zonder score; productie en plannen zijn middelen en daarom context (H11.24). Het kader onderscheidt de Primos-definitie van CBS-nieuwbouw en het voorwaardelijke 100.000-scenario van de centrale prognose. [Primos 2026, paragrafen 3.1, 3.3, 3.5 en 3.6](https://zoek.officielebekendmakingen.nl/blg-1261338.pdf).

Plancapaciteit bedraagt 126% van de resterende woondealopgave, tegenover een vuistregel van 130%; 59% is hard. Een schuivend planvenster is geen vergelijkbare uitkomstreeks. De tien jaar van plan tot oplevering is een puntschatting, geen meetjaar of volledige reeks. Kortere beroepsprocedures raken ook rechtsbescherming; doorlooptijd is terecht geen vervanging voor administratieve lasten. [Monitor voorjaar 2026, samenvatting](https://zoek.officielebekendmakingen.nl/blg-1261339.pdf), [Kamerbrief 32847-1493](https://zoek.officielebekendmakingen.nl/kst-32847-1493.html), [Raad van State, onderdeel 5](https://zoek.officielebekendmakingen.nl/stcrt-2024-23102.html).

De meetellende set meet krapte bij lage inkomens en 20- tot 29-jarigen. Dat zijn uitkomsten, met een onderbouwde richting en Europese schalen. De overlap blijft onder de helft van de kleinste populatie; H11.33 staat beide toe. De score meet hiermee geen succes bij het vinden van een zelfstandige woning. Die beperking is expliciet vastgelegd in KL-WON-601 en KL-WON-611. H11.21 staat de kennislacune toe; een verzonnen schaal of een extra eis dat productie moet meetellen zou juist botsen met de methodiek. [Eurostat, definitie overbewoning](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=EU_statistics_on_income_and_living_conditions_%28EU-SILC%29_methodology_-_housing_conditions).

### Overige methodiekcontroles

- H4.1 en H11.1, 14, 19, 37-39: beide subthema's hebben twee meetellende subdoelen, verdeling en het voorgeschreven maatschappelijke kostensubdoel. Ontbrekende vrijheidmetingen zijn benoemd. Belastingen, premies en toeslagen zijn overdrachten. De inkomensbescherming van H11.13 blijft apart gelden.
- H11.11-12, 16, 22-28, 35-36: schalen, tien metingen, breukvlaggen, trendbegrenzing en fysieke bereiken zijn gecontroleerd. De Primos-horizon omvat 2035; de interpolatie is herkenbaar als afleiding. Prognoses zijn terecht niet op het korte gemeten bereik afgekapt.
- H11.17-18, 29, 32 en 34: subthemastatussen zijn afzonderlijk gezet. Hoofdgroepen tellen op tot 17.942.942; geen groep overschrijdt 80%. De restgroep is 0,6%. Onbekende armoede leidt tot kwetsbaarheid. Particuliere verhuurders staan in de extra indeling voor de harde regel, niet voor de breedte. Onzekerheid over uitsluitende populaties blijft KL-WON-014. De Eurostat-inkomensgrens is niet het eerste CBS-kwintiel.
- H11.6, 15, 20-21 en 30-33: alleen direct gemeten uitkomsten zijn gelabeld; context telt niet mee. `RENT_FR` is terecht context wegens overlap van 61% met lage inkomens. De overlap van `RENT_MKT` is ongeveer 18,5%. Toegang en vrijheid verdwijnen niet uit de neveneffecten doordat een schaal ontbreekt.
- Bron-ID's zijn aanwezig in het themaregister of `bronnen-kader.json`; de bestaande bronnenchecker leest beide. Ontbrekende waarden hebben een toelichting of kennislacune.
- H11.2-5, 7-10, 40-41 en maatregelcontroles zoals steelmans, kwadranten, incidentie en spiegelverschillen betreffen vervolgfases en zijn hier niet inhoudelijk getoetst. Er zijn geen scores of pakketten berekend.

## Verbeterpunten, niet blokkerend

1. Maak bij publicatie zichtbaar dat de woningbouwscore uitsluitend overbewoning meet, terwijl tekort, productie, plannen en doorlooptijd eigen contextcijfers blijven. Benoem bij huur dat toegang niet meetelt. De kaderlacunes zijn voldoende; deze toets keurt geen toekomstige publiekstekst goed.
2. Benoem bij latere scoring expliciet dat Eurostat ook een alleenstaande in een studio zonder aparte slaapkamer als overbewoond telt. Meer zelfstandige kleine woningen kunnen daardoor anders uitwerken op overbewoning dan op toegang. Het nog niet gemeten D4-effect moet apart worden beoordeeld, zonder dubbeltelling. Dit is een definitiebeperking, geen reden om de uitkomstindicator te vervangen. [Eurostat, berekeningsmethode](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=EU_statistics_on_income_and_living_conditions_%28EU-SILC%29_methodology_-_housing_conditions).
3. Het CBS-artikel bevat wel uitsplitsingen naar huurvoorkeur en gerealiseerde huurverhuizing, waaronder 39% voor huurzoekers in 2021-2023. De formulering dat er geen huurreeks is, is dus te absoluut. Het blijven drie golven; de afwijzing op H11.26 houdt stand. [CBS, tabel huur- en koopverhuizingen](https://www.cbs.nl/nl-nl/nieuws/2024/25/jongeren-die-graag-het-huis-uit-willen-lukt-dat-minder-vaak).
4. Primos geeft geen band voor precies de tekortindicator of productie. De ingevulde grenzen zijn geen statistische onzekerheidsband en sluiten een slechtere uitkomst niet uit. KL-WON-604 maakt dat duidelijk; de indicatoren tellen niet mee. Ook de tot 13,4 afgeronde trendband van overbewoning bij lage inkomens betekent geen zekere toekomst.
5. De richting `lager-beter` van het tekort is niet onbeperkt gedragen onder 2%. Nu verandert dat geen score doordat de schaal ontbreekt. De typering `parlement` bij huurzoektijd is onnauwkeurig voor een kabinets-MvT. De kernrichting en status worden hierdoor niet anders.
6. De toelichtingen bevatten nog oude conceptstatussen en versiehistorie. Ook de nog niet aangetoonde uitsluiting van dakloze en institutionele inwoners verdient CBS-maatwerk (KL-WON-014). Deze toets verandert uitsluitend het rapport en de statussen in het canonieke kader.

## Onafhankelijke cijfersteekproef

Op 2026-10-31 zijn 21 gefilterde cijferresponsen opnieuw opgehaald bij CBS en Eurostat. Daarnaast zijn rapportpassages, de vier meetellende EU-schalen en drie volledige Nederlandse trendvensters gecontroleerd. Er zijn geen beleidsscores berekend.

| Claim | Resultaat en bron |
|---|---|
| Huurbelasting lage inkomens 29,9%; marktprijs 39,5%; gereduceerd 12,9% (2025) | Bevestigd, WON-031 (`ilc_lvho07a`), WON-025 en WON-027 (`ilc_lvho07c`), gefilterd op NL, 2025 en PC. |
| Lage inkomens: 68,6% huurder, 61,0% gereduceerde huur, 7,6% marktprijs (2025) | Bevestigd, WON-037, WON-038 en WON-057, `ilc_lvho02`. |
| Totale bevolking: 13,4% onder 60% mediaan; 25,7% gereduceerde huur; 5,5% marktprijs | Bevestigd, WON-055, WON-056 en WON-058. Overlapcontrole marktprijs: 7,6% x 13,4 / 5,5 = 18,5%. |
| 375.890 natuurlijke personen met huurwoningen, 1 januari 2024 | Bevestigd, WON-044, CBS 86288NED. |
| Thuiswonen 18-34 jaar: 34,9%; vertrekleeftijd: 23,4 jaar (2025) | Bevestigd, WON-046 (`ilc_lvps08`) en WON-047 (`yth_demo_030`). |
| CBS-nieuwbouw 2025: 69.189; woningbouw: 79.910; voorraadsaldo: 70.428 | Bevestigd, WON-604, CBS 82235NED; verschillende grootheden. |
| Huishoudens: 8.474.674 in 2026 en 8.430.352 in 2025 | Bevestigd, WON-606 en WON-607, CBS 71486NED. Groei 44.322; 70.428 min 44.322 = 26.106, correct als afleiding benoemd. |
| Transformatie 2024: 7.870 | Bevestigd, WON-608, CBS 86054NED. Nader voorlopig en bronvoorbehoud over late slooprespons bevestigd in WON-609. |
| Overbewoning lage inkomens 13,4%; jongvolwassenen 9,3% (2025) | Bevestigd, WON-610 en WON-613, `ilc_lvho05a`. |
| Armoederisico totaal 13,4%; 20-29 jaar 20,4%; bevolking 18.044.027 | Bevestigd, WON-616, WON-617 (`ilc_li02`) en WON-618 (`demo_pjan`). |
| EU-P10/P25/P75/P90, huur lage inkomens | Narekening klopt: 16,30 / 20,45 / 31,70 / 44,76, 27 lidstaten, WON-002. |
| Dezelfde percentielen, huur marktprijs | Narekening klopt: 14,00 / 18,25 / 27,00 / 37,56, 27 lidstaten, WON-001. |
| Dezelfde percentielen, overbewoning lage inkomens | Narekening klopt: 12,60 / 21,95 / 37,85 / 41,60, 27 lidstaten, WON-611. |
| Dezelfde percentielen, overbewoning 20-29 jaar | Narekening klopt: 8,58 / 14,50 / 39,15 / 48,18, 27 lidstaten, WON-614. |
| Trends 2016-2025, overbewoning lage inkomens en jongeren | Hellingen +0,002424 en -0,130909 procentpunt per jaar bevestigd. Middens en banden kloppen na begrenzing en afronding. Alleen 2016 heeft breukvlag b, aan het begin van het venster. |
| Trend huurbelasting lage inkomens | Helling -1,411515 bevestigd; midden 27,9 en banden 19,3-29,9 en 8,7-29,9 kloppen. |
| Tekort en productieprognose | Bronpassages en tabel 3.1 bevestigd. Interpolatie tekort 2030: 3,8 en 2035: 2,92, afgerond 2,9. Productie 92.400 en 73.900, WON-602. |
| Plancapaciteit hard/zacht | Bron noemt 386.200 en 437.300; afgeronde delen wijken 100 af van totaal 823.400. Geen onverklaarde afleiding, WON-603. |
| Publieke onrendabele toppen | IPO bevestigt veelal 10.000-35.000 euro per woning, meer dan 50% geraakt en jaarlijks meer dan 1,6 miljard nodig; herkomst Rebel 2024 en later kostenvoorbehoud correct vermeld. Geen gemeten kostensubdoelwaarde, WON-624. [IPO, paragraaf 3.3](https://www.ipo.nl/wp-content/uploads/sites/5/2025/10/231328-nationaal-document-woningbouw-2025pdf.pdf). |

De genoemde WON-ID's verwijzen naar de exacte geopende API-selecties in `bronnen.json` en `woningbouw-aanbod/bronnen-kader.json`.

## Technische controle

`node --import tsx scripts/bronnencheck.ts wonen onderzoek/wonen/kader.json` met een schrijfbare `TMPDIR`: **162 verwijzingen, 162 ok, 0 fouten, 0 niet leesbaar**. De npm/tsx-CLI startte aanvankelijk niet door een alleen-lezen tijdelijke IPC-map; de bestaande Node-importroute werkte. JSON-structuur, bronverwijzingen en de beperking tot statuswijzigingen zijn apart gecontroleerd. Een applicatiebuild is niet relevant voor deze kader- en rapportwijziging.

## Verslag aan de hoofdagent

Oordeel: betaalbaarheid-huur en woningbouw-aanbod zijn goedgekeurd in kaderversie 3, ronde 1; de overige drie subthema's blijven niet-gepubliceerd.
Blokkerende punten: geen.
