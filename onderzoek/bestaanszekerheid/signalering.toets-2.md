# Toets signalering Bestaanszekerheid, ronde 2

Datum: 2026-11-26. Oordeel: **goedgekeurd**.

## Reikwijdte en uitgangspunten

Beperkte hertoets van `signalering.json`, `signalering.md` en `bronnen-signalering.json`, volgens methodiek 8.9, H11.47, H11.48 en H11.51. Alleen de blokkade uit `signalering.toets.md`, de wijzigingen daarvoor en een steekproef van de herstelpunten zijn gecontroleerd. Geen nieuwe brede rondgang. Referentie voor koppelingen blijft het bestaande `kader.json`, versie 1.

De meegegeven bronscriptuitkomst voor beide JSON-bestanden is: alle verwijzingen ok. De gezamenlijke steekproef van zes nieuwe bronnen bestaat uit BES-SIG-019 en -023 hieronder en BES-VK-017, -025, -034 en -041 in `verkenning.toets-2.md`. Voor de oorspronkelijke signaleringsblokkade zijn daarnaast de bestaande Eurostat-respons BES-SIG-017 en CBS-pagina BES-SIG-010 opnieuw opgehaald. Werkbestanden staan in `/tmp/pc-hertoets-d8977b7c07/`.

## Blokkerende punten, grootste invloed eerst

Geen resterende blokkerende punten binnen deze hertoets.

## Uitkomst van het eerdere blokkerende punt

**Het ontbreken van brede problemen over rondkomen, financiële zorgen en geregistreerde problematische schulden is hersteld.**

- **P-04:** bevat nu alle Eurostat-categorieën, met 12,5 procent enige moeite, 5,6 procent moeite en 1,7 procent grote moeite. De sommen 19,8 en 7,3 procent kloppen met de respons voor Nederlandse huishoudens in 2025. Het probleem is nu `breed`; de verkleinende redenering over alleen de 1,7-procentcel is verwijderd. Het nieuwe Nibud-onderzoek is daadwerkelijk gebruikt, met 38 procent en de uitsplitsing 13/25 procent, en met de juiste leeftijds- en huishoudensafbakening.
- **P-23:** registreert 28,1 procent van de bevolking van 18+ met veel zorgen over de financiële toekomst in 2025. De heropende CBS-pagina bevestigt getal, periode en definitie.
- **P-24:** registreert 8,6 procent van de huishoudens met geregistreerde problematische schulden op 1 januari 2025. De heropende CBS-pagina bevestigt dit, inclusief de afname ten opzichte van een jaar eerder.
- **Koppeling:** alle drie zijn gekoppeld aan het bestaande subdoel `betalingsachterstand` binnen schulden. De toelichting benoemt expliciet dat dit een contextindicator is, dat de drie nieuwe grootheden er niet mee worden gemeten en dat een kaderaanvulling of kennislacune nodig is. Dit volgt de toegestane koppelroute uit de eerste toets en 8.9; er wordt geen meetdekking of scorewinst gesuggereerd die er niet is.
- **Markdown:** de telling is bijgewerkt naar 28 records, 6 breed, 22 signalen en twee signalen met `geen` (P-17 en P-19). Alle zes brede problemen hebben een geldige koppeling. `signalering.md` beschrijft de drie ontbrekende metingen en het voorstel voor het kader afzonderlijk.

## Evenwicht en steekproef van herstelpunten

De zoektocht vermeldt nog steeds alle tien kadergroepen en zes stromingen. De oorspronkelijke dekking is niet opnieuw breed onderzocht.

| Herstelpunt uit ronde 1 | Uitkomst hertoets |
|---|---|
| P-17, etnografie verkeerd als gemeten geclassificeerd | Verwerkt: `brontypen: [instantie]`, expliciet kwalitatief, geen representatieve omvang. |
| Dunne opbrengst bij burgerinitiatieven en PvdD | PvdD staat nu in P-12, P-14 en P-25; Iederin, LSVb, Voedselbanken en Landelijke Armoedecoalitie zijn opgenomen. BES-SIG-023 is inhoudelijk heropend; de andere nieuwe pagina's zijn beoordeeld op de meegegeven groene bronscriptuitkomst. |
| Nibud openen en zo nodig opnemen | Verwerkt: BES-SIG-019 is een primair rapport met methodeverantwoording; P-04 en P-23 gebruiken het en onderscheiden de definities van Eurostat en CBS. |
| P-08, panel expliciet in omvang | Verwerkt: `omvang.eenheid` noemt 6.786 senioren in het Nationaal Seniorenpanel en zegt dat dit geen steekproef van alle 65-plussers is. Bronpagina niet opnieuw geopend. |
| Aantallen en telling | Verwerkt: 28/6/22 en twee keer `geen` kloppen met JSON. |
| P-12 en P-14, context zonder schaal | Verwerkt: de koppelingen beschrijven `voorwaarden-bijstand` en `wia-toegang` als context, niet als meetellend subdoel. |
| WW-ontvangers en restgroepen | Dunne opbrengst blijft expliciet vermeld, inclusief hernieuwde WW-zoekstap. Er wordt geen afwezigheid van problemen uit afgeleid. |

## Herstelpunten

1. **P-23, precisering Nibud-vraag.** De 33 procent tegenover 27 procent uit BES-SIG-019 gaat om huishoudens die zich regelmatig tot altijd zorgen maken, niet om iedereen die zich weleens zorgen maakt. Neem die frequentie over in de omschrijving; tabel 4/paragraaf 2.5 onderscheidt ook 31 procent met soms zorgen. Het CBS-cijfer, de klasse `breed` en de koppeling worden hierdoor niet anders; dit is een precisering, geen bron die het genoemde cijfer tegenspreekt.
2. **Kaderaanvulling uitvoeren in de volgende fase.** De signalering legt nu correct bloot dat rondkomen, financiële zorgen en geregistreerde problematische schulden niet gemeten worden. Verwerk het concrete voorstel uit `signalering.md` in een kaderaanvulling of geregistreerde kennislacune voordat de latere publicatie deze signalen als afgedekt presenteert. De koppeling aan het bestaande contextsubdoel is nu geldig; dit oordeel wijzigt het kader niet.

## Verbeterpunten, niet blokkerend

- Houd de gemelde cijfers apart: Eurostat meet huishoudens, CBS financiële zorgen personen van 18+, en Nibud zelfstandig wonenden van 18 tot en met 75 jaar over hun huishouden. De huidige tekst benoemt dit al.
- Werk de conceptvermelding in `signalering.md` bij een volgende redactionele wijziging bij naar de formele JSON-status. Deze hertoets wijzigt alleen de toegestane JSON-status en het toetsrapport.

## Gecontroleerde claims en uitkomst

Eigen heropening op 2026-11-26. Nibud is eenmaal als PDF gedownload en met `pdftotext -layout` gelezen; HTML en Eurostat-JSON zijn eenmaal opgehaald. De twee nieuwe bronnen hieronder vormen met de vier in `verkenning.toets-2.md` de gevraagde steekproef van zes.

| Claim | Bron en vindplaats | Uitkomst |
|---|---|---|
| P-04, Nibud 38 procent moeilijker rondkomen, uitgesplitst in 13 en 25 procent; 2.515 respondenten, 18-75 jaar, zelfstandig huishouden, gewogen naar geslacht/leeftijd | BES-SIG-019, paragraaf 1.2 p. 7 en paragraaf 2.1 p. 8 | Klopt. Geeft geen identieke populatie of vraag als Eurostat en wordt terecht niet ermee opgeteld. |
| P-23, Nibud 33 procent financiële zorgen tegenover 27 procent in 2024 | BES-SIG-019, conclusies p. 3 en paragraaf 2.5 p. 12 | Cijfers kloppen; frequentie regelmatig tot altijd nog expliciteren. |
| P-27, 155.600 mensen voedselhulp in 2025 tegenover 144.500 in 2024, stijging 7,5 procent; organisatie stelt ruim 70 procent niet te bereiken | BES-SIG-023, persbericht 2 juni 2026, kerncijfers en CBS-alinea | Klopt als eigen hulpregistratie en uitspraak van de organisatie. Terecht `signaal`, geen bevolkingsmeting van armoede. |
| P-04, Eurostat 19,8 procent minstens enige moeite en 7,3 procent moeite/grote moeite | BES-SIG-017, ilc_mdes09, NL 2025, huishoudtype TOTAL, armoederisico TOTAL, alle categorieën | Klopt: GRT 1,7, SOME 12,5, DIF 5,6, FEASY 23,8, EASY 36,1, VEASY 20,3. |
| P-23 en P-24, CBS 28,1 procent financiële zorgen en 8,6 procent geregistreerde problematische schulden | BES-SIG-010, SDG 1, dashboard en toelichtende alinea's | Klopt, inclusief verschillende populaties en peildata. |

## Mechanische controle en wat ik niet controleerde

JSON is leesbaar. Alle 79 bronverwijzingen verwijzen naar bestaande bron-ID's. Alle 28 koppelingen zijn gecontroleerd tegen subdoelen, groepen en kennislacunes in `kader.json`; gekoppelde subdoelen horen bij het genoemde subthema. Er zijn zes brede records, geen daarvan met koppeling `geen`. Alle tien kadergroepen en zes stromingen zijn in de zoektocht aanwezig.

`voorcheck.py` vereist inventaris/dossier en `getallencheck.py` een publiekstekst; deze ontbreken in deze fase en de scripts zijn hier niet van toepassing. Geen app-code gewijzigd; build of frontendtests voegen voor deze onderzoekswijziging geen gerichte controle toe. De volledige bronnencheck is niet herhaald. De overige partijprogrammafragmenten en nieuwe belangenorganisatiepagina's zijn niet zelfstandig inhoudelijk heropend; dit is geen volledige nieuwe eerste toets.

## Verslag aan de hoofdagent

Oordeel: goedgekeurd. De eerdere blokkade is opgelost: P-04, P-23 en P-24 bevatten nu de drie brede problemen en geldige, eerlijk begrensde koppelingen; de cijfers zijn bevestigd aan Eurostat, CBS en Nibud. De gecontroleerde herstelpunten zijn verwerkt. Neem de Nibud-frequentie preciezer over en verwerk de voorgestelde kaderaanvulling in de volgende fase; daarvoor is geen nieuwe signaleringstoets nodig.
