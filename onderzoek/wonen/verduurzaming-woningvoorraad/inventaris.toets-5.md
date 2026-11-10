# Inventaris verduurzaming-woningvoorraad, ronde 5 (hertoets na herstel, methodiek v1.13, H11.48)

Datum: 2026-11-10. Toetser: pc-toetser. Getoetst: commit c0cff6d (`inventaris.json`, `inventaris.md` met sectie 11, `bronnen-inventaris.json`) tegen fcd16b9 en het rapport `inventaris.toets-4.md`. Reikwijdte volgens H11.48: de blokkerende punten van ronde 4 en de wijzigingen sinds fcd16b9. Diff op veldniveau met `git show` en python3 (werkmap `/tmp/claude-1001/-home-jgharmsma/5eff58d9-66de-42ff-95a9-9ccab227027d/scratchpad/verd-toets5`). `inventaris.json.status` is niet door mij gewijzigd en blijft `concept`.

## Oordeel: **afgekeurd**

Beide blokkerende punten uit ronde 4 zijn werkelijk en juist verwerkt (de Ierse cijfers en de drie fondsmaatregelen). Er blijft een blokkerend punt van integriteit: de vastlegging die dubbel tellen van `m-fvd-stop-voorraad` met het schrappen van de vijftien onderliggende posten moet uitsluiten, werkt niet. Dat is geen nieuwe bevinding elders maar de verwerking van herstelpunt 1 uit ronde 4, waarin ik zelf had gezegd dat het blokkerend wordt als het rekenmodel de combinatie toelaat. Het model laat de combinatie toe.

## Diff op veldniveau (fcd16b9 naar c0cff6d)

- Maatregelen: 58 en 58, geen toegevoegd of verwijderd. Gewijzigd: `m-hybride-norm` (alleen `kosten.bronnen` en de slotzin van de toelichting), `m-gl-label-c`, `m-d66-dak-zon` (alleen toelichting), `m-pvv-klimaatfonds`, `m-bbb-fonds`, `m-ja21-fonds`, `m-fvd-stop-voorraad`, `m-pvdd-2030`, `m-de-gmodg` (alleen toelichting en omschrijving), `m-ibo-koop-standaard` (alleen toelichting), `m-ie-onestop`. Geen andere maatregel gewijzigd.
- Pakketten: 12 naar 10 (`p-expert-2` en `p-expert-3` weg), `p-expert-1` alleen toelichting, `p-geen-plicht` van 29 naar 16 maatregelen (de vijftien posten eruit, `m-fvd-stop-voorraad` erin).
- Bronnen: één nieuwe bron (`WON-V112-VERD-H01`, Milieu Centraal via archive.org, 3 november 2025) en een gewijzigd uitgeverlabel bij `WON-1525`.
- Bovenin: `status` concept, `methodiekVersie` 1.12, ongewijzigd. Alle pakket-id's verwijzen naar bestaande maatregelen. Geen `kostenStatus` onbekend. Bandregels van de gewijzigde maatregelen (kwart en vier keer, zelfde teken) kloppen allemaal; ik heb de rekensommen nagerekend (zie onder).

## Blokkerende punten

1. **`m-fvd-stop-voorraad` en `p-geen-plicht`: de vastlegging tegen dubbel tellen werkt niet (H11.52d, H11.47a dubbele telling).** De maker legt de maatregel vast als `conflicteertMet` met de vijftien posten, met kosten 0 als "increment" en met de bewering dat het rekenmodel een conflict afwijst. Ik heb `scripts/dossier.py` en `lib/rekenmodel/subthema.ts` gelezen:
   - Het veld `conflicteertMet` op de inventaris wordt door niets gelezen. `dossier.py` neemt uit de inventaris alleen kosten, budgettair, dekking, `vervangt`, `doelBuitenSubthema`, `afbouw`, het sjabloon en de herkomst over. Het rekenmodel leest conflicten alleen uit de scoringsruns (`ScoringMaatregel.conflicteertMet`, meerderheid van de normale runs) en uit `vervangt`. Het veld staat ook niet in het inventarisformaat van `onderzoek/README.md`. Het is dus een dode vastlegging.
   - Zelfs als de scorers het conflict noemen, blokkeert dat alleen het pakket waarin de posten blijven staan en `m-fvd-stop-voorraad` erbij komt. Het blokkeert niet het pakket waarin de posten ontbreken en `m-fvd-stop-voorraad` erbij staat. Dat laatste is precies `p-geen-plicht` (16 maatregelen: alle vijftien posten weg, `m-fvd-stop-voorraad` erin). De maker schrijft dat zelf ("niet 'de post schrappen en deze som erbij'").
   - Kosten 0 voorkomt alleen de dubbele telling van het geld. De effecten staan niet op 0: in de huidige scoringsruns scoort `S35` (`m-fvd-stop-voorraad`) negatief op uitstoot-huishoudens (groot), warm wonen lage inkomens (middel of groot) en efg-labels (middel), het effect van het stoppen van de hele voorraadverduurzaming. In `p-geen-plicht` verdwijnen de effecten van de vijftien posten al doordat ze ontbreken (`pakketwaarde(set) - waardeHuidig`), en daar komt het volle effect van `m-fvd-stop-voorraad` nog bij. Dezelfde schade telt twee keer. De conflictlijst van de scorers is ook onbetrouwbaar als vangnet: `S35` heeft in run 1 zes conflicten, in run 2 geen en in run 3 eenentwintig, en een conflict telt pas bij een meerderheid.
   - De zin in de omschrijving ("Deze rij telt daar niets bovenop") bereikt de blinde scorer hooguit via het sjabloon en dwingt geen effect van 0 af. Een correctie van een effect na de toets mag ook niet buiten een nieuwe blinde scoring om (H11.57).
   - Waarom dit blokkeert: een dubbele telling (H11.47a), en materieel, omdat `p-geen-plicht` het enige startpakket van markt/behoudend is en de pakketkeuze erdoor kan verschuiven. Daarbij is een band 0 tot 0 met `kostenStatus: geschat` een nul die 4.4 alleen toestaat als de maatregel aantoonbaar niets kost; de maker noemt dat zelf "geen claim dat stoppen niets kost".
   - Herstel (een van beide): (a) neem `m-fvd-stop-voorraad` uit `p-geen-plicht` en uit elke kandidaatset door de maatregel niet als aparte kandidaat te boeken: zijn betekenis is het pakket `p-geen-plicht` zelf (de vijftien posten ontbreken), en dat is de herkomst Forum voor Democratie die in `inventaris.md` blijft staan; of (b) leg de maatregel vast met een mechanisme dat het model werkelijk leest, bijvoorbeeld door hem met zijn dekking als variant te laten gelden via `vervangt` of door hem in `doelBuitenSubthema`-achtige bevriezing te zetten, en zeg dan niet dat een niet-gelezen veld het regelt. Pas ook de zin in `inventaris.md` sectie 11 (herstelpunt 1) en de toelichting aan.

## Herstelpunten (naar invloed op de uitkomst, de grootste eerst)

1. **`m-bbb-fonds` en `m-ja21-fonds`: de bron bij `doelBuitenSubthema` draagt de verdeling niet.** Bij BBB is de bron het fiche met 0,7 miljard op het hele fonds, bij JA21 de WIS-regel (952.556 in 2030). Geen van beide toont het woningaandeel; dat staat alleen in `kosten.bronnen` (tabel 33). H11.54 eist een reden met een bron voor de verdeling. Zet bij beide de bron op de totaalrij van tabel 33 en de woningregels. Bij JA21 komt daar de zin van het fiche bij die het geld typeert ("subsidieregelingen voor bedrijven en financieringsregelingen innovatief mkb"), die de aanname ondersteunt dat het grootste deel van de 2,0 miljard geen woningpost is.
2. **Kostenbasis niet uniform tussen links-voorstellen.** `m-pvdd-2030` rekent nu als kaspad (investering over vier jaar, 2030 bruto 27.359 miljoen, 2035 alleen de besparing, gemiddelde 12.600), zoals H11.53 vraagt. `m-gl-label-c` rekent daarentegen een jaarlast over 20 jaar levensduur (950 in 2035, 0 in 2030) en terwijl de norm in 2034 bereikt is, zou het kaspad in 2035 de investering al achter zich hebben. `m-ibo-huur-pad` en `m-ibo-koop-standaard` volgen weer de jaarstroom. Het verschil maakt `m-pvdd-2030` een factor tientallen duurder dan de rest. Dat past bij een sprint, maar de methode moet per maatregel verklaard worden, anders is het een ongelijke streng van schatten (controle 3 van de toetser). Leg in `inventaris.md` vast welke basis geldt (kaspad of jaarlast) en waarom de andere maatregelen er niet onder vallen.
3. **Horizon bij de fondsmaatregelen.** De "horizon" van de drie fondsmaatregelen gebruikt 2030 en 2031, niet 2030 en 2035 (de begroting loopt tot 2031). `reden` en toelichting noemen dat niet. De aanname dat 2035 gelijk is aan 2031 (0,467 miljoen) moet als aanname benoemd zijn. Bij JA21 loopt de subsidie-ombuiging structureel door op 0,8 miljard vanaf 2031 terwijl de woningpost in 2035 op 0 is gezet, omdat de WIS in 2031 op 0 staat. Dat is verdedigbaar maar het is een aanname over de samenstelling van de 0,8 miljard die het fiche niet geeft.
4. **`inventaris.md` sectie 11 herstelpunt 4:** de zin dat het bronscript het id `WON-V112-VERD-H01` niet herkent klopt niet meer; het script gaf bij mijn run alle 357 verwijzingen ok. Pas de tekst aan of laat hem weg.

## Verbeterpunten (niet blokkerend)

- `m-ie-onestop` is nu juist (zie onder), maar het scenario van 1.474 woningen per jaar is "niet opgeschaald" naar Nederland. Een Nederlands loket zou ook bij schaling op bevolking (3,4 maal Ierland) op ruim 5.000 komen. Onderbouw waarom de Ierse schaal geldt, of rond de band daarop af. Het mengt ook particuliere en AHB-woningen (mediane werkkosten 33.702 euro voor AHB) terwijl de eenheidsprijs 63.600 particulier is; de bron noemt dat de meerderheid nu particulier is.
- `m-de-gmodg`: de kosten prijzen alleen het brandstofpad (+150) en laten bewust de vermeden pompaankoop weg. Dat voldoet aan herstelpunt 5 uit ronde 4, maar het teken van het saldo van deze maatregel is daardoor een beperking van de maker en geen schatting van het netto effect (H11.57, te voorzichtig of onzeker). Vermeld in de toelichting dat de scorer het besparingseffect apart moet scoren.
- `m-pvv-klimaatfonds`: het geschatte woningdeel (-208) is de som van posten die ook als eigen maatregel in de inventaris staan (ISDE, SAH, Warmtefonds, enzovoort). Dat is bewust, omdat de maatregel bevroren is, maar noem het ook in de maatregelregel zodat niemand de som optelt.
- `m-hybride-norm`: de bronnen wijzen nu naar de gearchiveerde pagina van november 2025 (6.200 euro, 8.300 euro, subsidie 2.125 euro), de live pagina geeft nu 2.215 euro. Dat is verklaard in de toelichting en verandert het bedrag 244 niet. Prima.
- Pakkettoelichting `p-geen-plicht`: `m-50plus-geen-plicht` `vervangt` `m-hybride-norm`, terwijl `m-hybride-norm` ook een van de vijftien onderliggende posten van `m-fvd-stop-voorraad` is. Beschrijf hoe die twee zich in dit pakket tot elkaar verhouden, ook zodra punt 1 is opgelost.

## Controle per punt uit ronde 4

| Punt ronde 4 | Verwerkt | Uitkomst |
|---|---|---|
| Blokkerend 1, `m-ie-onestop` en `p-expert-3` | ja | Cijfers van het loket zelf. Zie onder. `p-expert-3` is geschrapt. Juist en werkelijk verwerkt. |
| Blokkerend 2, drie fondsmaatregelen | ja, met nieuwe onderbouwing | H11.54 geldt. Zie onder. Alleen herstelpunten 1 en 3. |
| Herstelpunt 1, `m-fvd-stop-voorraad` | gedeeltelijk | Vastlegging werkt niet, nu blokkerend punt 1. |
| Herstelpunt 2, `m-gl-label-c` | ja | 0 in 2030 en 950 in 2035, horizon 475 (118,75 tot 1.900), budgettair 5 (1,25 tot 20). Onder `m-ibo-huur-pad` (600), met de reden in de toelichting. Klopt. Zie wel herstelpunt 2 hierboven over de basis. |
| Herstelpunt 3, `p-expert-2` | ja | Geschrapt, reden in `inventaris.md` (Rli noemt de normen niet). |
| Herstelpunt 4, `m-hybride-norm` bronnen | ja | Bronnen naar `WON-V112-VERD-H01`, ik heb de archiefpagina zelf gehaald: "De kosten voor een hybride warmtepomp (4 kW) met buitenunit zijn zo'n € 6.200", "ongeveer € 8.300" en "€ 2.125" staan in de leesbare tekst. Bedrag 244 ongewijzigd. |
| Herstelpunt 5, `m-de-gmodg` | ja | Beperkt tot het brandstofpad, expliciet gemaakt. |
| Herstelpunt 6, `m-pvdd-2030` | ja | Vier jaar in plaats van twintig: 86.000 / 4 = 21.500, 0,7 x 5,4 miljoen x 6.200 = 23.436 / 4 = 5.859, bruto 27.359, min 1.100 is 26.259, 2035 min 1.100, gemiddelde 12.580 (12.600), subsidie 21.000 / 4 = 5.250 en 30 procent van 5.859 = 1.758, gemiddelde 3.504. Rekensom klopt. |
| Herstelpunt 7, `p-expert-1` | ja | Uitsluitingen met reden in de pakkettoelichting. |
| Herstelpunt 8, `p-expert-3` | ja | Geschrapt. |
| Herstelpunt 9, afbouw | ja | `m-renovatieversneller`, `m-energiehuis-scf` en `m-nplw` staan in sectie 10 met reden. |
| Herstelpunt 10, `m-ibo-loopt` | ja | Nul op de horizon, reden genoemd, status `geschat`. |
| Verbeterpunten | grotendeels | Markt, buitenland, koopnormen en daken zijn beantwoord; pakketaantal is 10. |

## De drie aandachtspunten van de opdracht

**1. Ierse cijfers (`m-ie-onestop`): juist.** Ik heb het SEAI Full Year Report 2024 gehaald en gelezen (`pdftotext`). Appendix 1 "Property upgrades by year by programme": National Home Energy Upgrade Scheme 2024 is 1.474 (alle regelingen samen 53.984). Kapitaaluitgave per programma, 2024: National Home Energy Upgrade Scheme €32.3M (totaal 416,7 miljoen). Hoofdstuk 4.1.1: mediane werkkosten particuliere woningen € 63,600, mediane subsidie € 21,649. Als controle: 1.474 maal 21.649 is 31,9 miljoen, dicht bij de 32,3 miljoen kapitaaluitgave, dus de 32,3 miljoen is inderdaad de subsidie en het budgettair bedrag klopt als publiek deel dat in de werkkosten zit. Rekensom: 1.474 x 63.600 = 93,7 miljoen; besparing 204 euro per woning (1,1 miljard / 5,4 miljoen), vier cohorten in 2030 en negen in 2035, gemiddeld ongeveer 2 miljoen; netto 92. Band 23 tot 368 en budgettair 8,075 tot 129,2: kwart en vier keer. Klopt. De bron zegt dat het aantal toepassingen verschuift naar een meerderheid particuliere woningen; dat staat letterlijk in de bron. De drie nieuwe citaten bij `WON-V112-VERD-005`, "643 1,336 1,474 4,579", "€32.3M" en "€ 63,600", staan letterlijk in de tekst en dragen de claim. Het blokkerende punt van ronde 4 is hiermee opgelost.

**2. Drie fondsmaatregelen en H11.54: de geldverdeling staat in de bron en H11.54 geldt.** Ik heb de Memorie van toelichting Klimaatfonds 2027 geopend (`rijksfinancien.nl`, bijlage 1, tabel 33).
- Het totaal van het fonds staat er: 5.339.095 in 2030 en 3.596.599 in 2031 (x 1.000 euro). De som klopt: Klimaat en Groene Groei 2.274.130 plus de overige ministeries plus het KEF zelf 2.164.439 is 5.339.095.
- De negen woningregels op VRO in 2030 (koopsector NIP 24.184, doe-het-zelvers 980, ontzorgen VvE 4.919, SAH-warmteprojecten 38.500, Warmtefonds 35.300, Groningen 23.670, Energiehuis 467, DPC 1.629, EGO 1.110) tellen op tot 130.759; met de ISDE-regel 283.778 is dat 414.537. In 2031 blijft 467 over. Alle regels staan letterlijk in de bron.
- Mijn eigen bovengrens: neem het hele VRO-totaal (381.690), de ISDE (283.778) en de volledige WIS (952.556) en de overige warmte-regels (circa 4.000 voor de Nationale Deelneming Warmte): dat is circa 1,6 miljard, ongeveer 30 procent van 5,34 miljard. Ook in die ruimste afbakening blijft het woningdeel ver onder de helft. Het geld dient dus in meerderheid een doel dat het kader niet meet (industrie, waterstof, kernenergie, netten) en bij klimaat-energie hoort. H11.54 is van toepassing op `m-pvv-klimaatfonds` en `m-bbb-fonds`, en op `m-ja21-fonds` voor zover de 2,0 miljard subsidie-ombuiging bedrijfssubsidies zijn: het fiche zegt "verschillende subsidies, waaronder op Warmtenetten Investeringssubsidie (WIS), subsidieregelingen voor bedrijven en financieringsregelingen innovatief mkb". Zelfs als de hele WIS en de hele ISDE bij JA21 als woningpost telden, blijft het woningdeel (circa 1.300 van 2.800 miljoen in 2030, 46 procent) onder de helft.
- Tabel 23 (artikel 6 op de KEF-begroting, "Uitgaven 0 0 0 3.430 22.000 0 0") draagt het woningdeel niet; de maker erkent dat in sectie 11. Dat deel van mijn blokkerend punt 2 uit ronde 4 is dus erkend.
- Wat nog moet: herstelpunten 1 en 3 hierboven (bron per markering en horizon). Dat zijn geen integriteitsfouten, omdat tabel 33 de verdeling wel draagt, en dus niet blokkerend. De bevriezing werkt in het model: `vast` haalt bevroren maatregelen die geen huidig beleid zijn uit elke kandidaat.

**3. Dubbel tellen `m-fvd-stop-voorraad`: de vastlegging werkt niet.** Zie blokkerend punt 1. Het model leest `conflicteertMet` alleen uit de scoringsruns, de dubbele telling zit in het geval waarin de posten ontbreken, niet waarin ze blijven staan, en `p-geen-plicht` is daar zelf een voorbeeld van.

## Steekproef nieuwe en gewijzigde citaten

27 nieuwe citaten in `inventaris.json` (afwijkend van fcd16b9). Alle opnieuw tegen de bron gelegd (spatie- en apostrofnormalisatie, daarna letterlijk): SEAI (6, `pdftotext`), Begroting Klimaatfonds 2027 tabel 33 (13, HTML), Milieu Centraal archief (5, HTML), CPB Keuzes in Kaart (3 fiches BBB_164, JA21_189 en JA21_158, `pdftotext`). 27 van 27 staan letterlijk in de bron. Het bronscript gaf bij mijn run 357 van 357 ok, 0 niet leesbaar.

| # | Claim | Citaat | Resultaat |
|---|---|---|---|
| 1 | `m-ie-onestop` volume 1.474 | SEAI Appendix 1, "643 1,336 1,474 4,579" | Letterlijk, draagt de claim (loketrij) |
| 2 | `m-ie-onestop` publiek bedrag | SEAI, "€32.3M" | Letterlijk, draagt (kapitaaluitgave van het loket) |
| 3 | `m-ie-onestop` eenheidsprijs | SEAI 4.1.1, "€ 63,600" | Letterlijk, draagt (mediaan alle particuliere woningen) |
| 4 | `m-ie-onestop` marktprijs/rolverdeling | SEAI "apply for the grant, complete the works, and then claim the grant..." | Letterlijk, draagt het mechanisme |
| 5 | Fondstotaal | KEF tabel 33 totaalrij | Letterlijk; totaal klopt met de componenten |
| 6 | Woningdeel VRO en ISDE | KEF tabel 33, tien regels | Letterlijk; som 414.537 klopt |
| 7 | WIS 952.556 (JA21) | KEF tabel 33 | Letterlijk; draagt de WIS-waarde, niet de verdeling (herstelpunt 1) |
| 8 | BBB 0,7 miljard, JA21 0,8 en 2,0 miljard | CPB Keuzes in Kaart, fiches | Letterlijk; "verschillende subsidies" zonder uitsplitsing |
| 9 | `m-hybride-norm` 6.200, 8.300, 2.125 | Milieu Centraal, archief 3 nov 2025 | Letterlijk in leesbare tekst, draagt het bedrag |

Niet opnieuw getoetst (binnen de reikwijdte niet gewijzigd): de 28 citaten uit ronde 4 en de overige 330 verwijzingen; de bronnencheck is geslaagd.

## Welke claims zijn gecontroleerd

27 nieuwe citaten bij vijf bronnen, vijf maatregelen op rekensom en band (`m-ie-onestop`, `m-pvdd-2030`, `m-gl-label-c` en de drie fondsen), de diff op veldniveau over alle 58 maatregelen en twaalf pakketten, het model (`dossier.py` en `subthema.ts`) op de verwerking van `conflicteertMet`, `vervangt`, `doelBuitenSubthema` en het conflictfilter, en de oude scoringsruns van `m-fvd-stop-voorraad` om het gedrag van de scorers te zien. Een gecontroleerde claim faalt: de vastlegging van `m-fvd-stop-voorraad`.
