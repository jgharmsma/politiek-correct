# Signaleringscheck Wonen

Status: concept. Peildatum: 2026-11-02. Methodiek v1.10, paragraaf 8.9 en H11.51. Bronnen: `bronnen-signalering.json` (WON-SIG-001 tot en met WON-SIG-026). Het rekenmodel leest dit bestand niet. Signalen zijn geen bewijs voor het effect van een maatregel en bepalen geen schaal of richting.

Kaderverwijzing: wat meetelt, staat in `kader.json` versie 5, status goedgekeurd. Nieuwe contextindicatoren en kennislacunes staan in het subthemakader met status concept en zijn nog niet in dat themakader samengevoegd. Een contextindicator heeft geen schaal en telt niet mee. Uit een enquête is geen richting afgeleid.

## Conclusie

Van de 28 records zijn er 12 breed en 16 een signaal. Zes brede problemen vallen samen met een subdoel dat in het goedgekeurde kader meetelt: het woningtekort van 4,6% (ankerschaal), de hoge woningprijs als belemmering (alleen de koopindicator, de huurkant zit bij een ander subdoel), woonlasten onder 60% van de mediaan (29,9%), woonlasten bij huur tegen marktprijs (39,5%), niet warm kunnen houden in die inkomensgroep (21,3%, naast een andere TNO-meting) en 33 duizend dakloze mensen van 18 tot 65 jaar (ankerschaal). Eén breed probleem staat in het goedgekeurde kader en telt niet mee: de zoektijd naar een corporatiewoning, schaal null. Vijf brede problemen hebben een nieuwe contextindicator in een concept-subthemakader en tellen niet mee: ervaren achterstelling, koelte, de regionale spreiding van het tekort, vocht en schimmel, en geluidsoverlast. Geen breed probleem heeft nog koppeling `geen`.

Een tevredenheidscijfer, een verhuiswens, productie onder een kabinetsdoel, een procesduur, bouwknelpunten zonder gemeten uitval en de groei van het aantal ouderen zijn geen brede problemen. Vocht en schimmel wel: WoON 2024 meet de klacht bij één op de vijf huishoudens.

## Brede problemen die meetellen

| Id | Probleem | Koppeling | Telt mee |
|---|---|---|---|
| P-02 | Tekort 4,6% in 2026 | `woningtekort` | ja, ankerschaal, kader.json versie 5 |
| P-07 | Hoge prijs als belangrijkste belemmering | `prijs-inkomen`, plus `overbelasting-huur-marktprijs` en KL-WON-018 | ja, de koopindicator dekt niet de hele zin |
| P-10 | 29,9% woonlastenoverbelasting onder 60% mediaan | `overbelasting-lage-inkomens` | ja |
| P-11 | 39,5% bij huur tegen marktprijs | `overbelasting-huur-marktprijs` | ja |
| P-12 | 21,3% kan de woning niet warm houden | `warm-wonen-lage-inkomens` | ja, alleen de Eurostat-cel |
| P-14 | 33 duizend dakloze mensen van 18 tot 65 jaar | `dakloze-mensen` | ja, ankerschaal, kader.json versie 5 |

P-02: 2% is een markering, niet 100 op de schaal. 2% in de loop van 2034 hoort bij 100.000 woningen per jaar, niet bij de centrale prognose. P-11 is niet vastgesteld als de vrije sector of als de groep zonder huurtoeslag (KL-WON-003). P-10 is niet het eerste kwintiel (KL-WON-020). P-12: TNO noemt voorlopig 503.000 huishoudens en 6%. Dat is een andere definitie en wordt niet opgeteld. P-14: leeftijden buiten 18 tot 65 jaar en niet-registreerbare mensen blijven buiten de schatting.

## Brede problemen die het kader toont en die niet meetellen

| Id | Probleem | Koppeling | Waarom het niet meetelt |
|---|---|---|---|
| P-01 | 30% voelt zich bij wonen achtergesteld | `ervaren-achterstelling-wonen` | context, concept versie 6 woningbouw, geen richting uit de enquête |
| P-06 | 28 maanden zoeken naar een corporatiewoning, alleen geslaagde verhuizers | `zoektijd-corporatie` | schaal null, KL-WON-1302 en KL-WON-018 |
| P-13 | Woning niet aangenaam koel | `niet-aangenaam-koel` | context, concept versie 2 verduurzaming, KL-WON-1216 |
| P-19 | Tekort van 2,4% tot 6,4% per regio | `woningtekort-regio` | context, geen extra regioscore, KL-WON-614. Het landelijke tekort telt mee via P-02 |
| P-24 | Vocht en/of schimmel, één op de vijf huishoudens | `vocht-schimmel-klachten` | context, concept versie 2 verduurzaming, KL-WON-1217 |
| P-26 | Geluidsoverlast, 7% veel en 26% een beetje | `geluidsoverlast-woning` | context, concept versie 3 dakloosheid, KL-WON-1315 |

P-24 is zelfrapportage, geen bouwkundige keuring. De Woonbond telt meldingen bij haar meldpunten (een op de vier in de tweede helft van 2024), geen bevolkingsprevalentie. Het SP-programma is een positie.

## Signalen

Zestien signalen. Productie onder 100.000 (P-03) blijft context bij `woningproductie`. Het beschikbaarheidsprobleem is P-02. Onrendabele top (P-04) bij KL-WON-609. Doorlooptijd en capaciteit (P-05) bij `doorlooptijd-woningbouw`. De 60%-wens van thuiswonenden (P-08) bij KL-WON-613. Tevredenheid (P-09) is geen probleem en houdt koppeling `geen`. Urgentie in één casus (P-15) en voorrang als partijpositie (P-21) bij KL-WON-1314. Ongeveer 1.300 huisuitzettingen (P-16) bij `huisuitzettingen-corporaties`. Meer bouwkundige onderzoeken (P-17) en leegstand als partijclaim (P-23) houden koppeling `geen`. Passende ouderenwoning (P-18) bij KL-WON-1313. Rendement en box 3 (P-20) bij de groep `particuliere-verhuurders`. Stikstof en netcongestie (P-22) bij `woningproductie` en KL-WON-604. Niet-ingeschreven arbeidsmigranten (P-25) zijn niet de restgroep. Geen nieuwe verduurzamingsplicht (P-27) bij KL-WON-1218. Het MIND-panel over beschermd wonen (P-28) bij KL-WON-1316.

Een signaal zonder koppeling is een verbeterpunt. P-09, P-17, P-23 en P-25 hebben koppeling `geen`.

## Dunne opbrengst, na gerichte heropening

- **Institutioneel.** Geopend: MIND Platform, rapport toegang beschermd wonen, 24 oktober 2024 (WON-SIG-025). Van de respondenten vond een deel geen geschikte plek. Dat is een panel, geen steekproef van de CBS-groep. Geen enquête van bewoners van zorginstellingen, opvang en detentie samen.
- **Overig-particulier.** Geopend: CBS-longread Inkomen 2025 (WON-SIG-026). De inkomenscijfers gaan over personen in particuliere huishoudens met inkomen. Geen woonprobleem van de restgroep. Niet-ingeschreven arbeidsmigranten vallen er niet in. De Migrantenmonitor is niet geopend.
- **Huurders.** Geopend: Woonbond, 24 februari 2025 (WON-SIG-023). Vocht en schimmel waren in de tweede helft van 2024 het meest gemelde probleem bij de meldpunten, een op de vier meldingen. Dat ondersteunt P-24 en is geen prevalentie.
- **Particuliere verhuurders.** Geopend: Vastgoed Belang, 30 september 2026 (WON-SIG-024). De vereniging noemt een hogere box-3-belastingdruk van ruim 31,2 procent. Dat is haar positie over een voorgenomen heffing, geen gemeten rendement. De VVD-zin blijft een partijpositie (P-20).
- **Ouderen.** In WoON 2024 staat dat gezondheid en zorgbehoefte vaker een verhuismotief worden naarmate huishoudens ouder worden. Een aandeel met een beperking en een onvervulde passende woonwens staat er niet (KL-WON-1313).
- **Raad van State.** De nieuwspagina van 26 oktober 2026 heeft geen bron-id. Het eerdere bronscript kreeg HTTP 403. De claim is daarom niet herhaald. Het advies over beroepsprocedures uit 2024 blijft een kaderbron (WON-620) en staat niet als nieuw signaleringscitaat.

## Wat de zoektocht verder liet zien

De eerste SearXNG-ronde op Woonbond gaf geen treffers: Brave, DuckDuckGo en Google CSE reageerden niet. Een tweede ronde leverde de organisatiepagina's wel. Partijteksten blijven standpunten. Waar een pdf twee kolommen heeft, is alleen een aaneengesloten fragment geciteerd.
