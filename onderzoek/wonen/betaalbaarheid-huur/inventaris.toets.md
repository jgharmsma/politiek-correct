# Inventarisversie 2, ronde 2

Toetsrapport Wonen: betaalbaarheid huur. Datum: 2026-10-31. Toetser: pc-toetser. Kader: methodiek v1.4, inclusief H11.1-41, bronarchitectuur, onderzoek/README.md en de lessen van pc-onderzoeker.

Getoetst: inventaris.json, inventaris.md en bronnen-inventaris.json, na herstel van de kostenaanvulling. Het vorige rapport noemde één blokkerend punt: een gedeeltelijke huurregisterraming was als volledige kostenband 5-5 geboekt. Deze toets controleert het herstel, de bronbetekenis en mogelijke eenzijdigheid. Het betreft goedkeuring van de inventaris, geen publicatiebesluit of toets van een berekend dossier.

## Oordeel: **goedgekeurd**

Het blokkerende punt is opgelost. Bij m-huurregister zijn mlnPerJaar, laag en hoog onder zowel kosten als budgettair nu null. De voorwaardelijke berekening 18 × 0,30 = 5,4 staat uitsluitend in de toelichtingen. Er wordt geen volledige kostenraming of bovengrens aan ontleend. dekking.eigen is false; voor het onbekende deel worden de twee standaarddekkingen genoemd. De tabel en kennislacunes in inventaris.md zijn hiermee consistent.

Dit voldoet aan H4.4 en H11.37: onbekende maatschappelijke en budgettaire kosten blijven zichtbaar, overdrachten worden onderscheiden en onzekerheid wordt niet door een vaste band vervangen. inventaris.json.status is op goedgekeurd gezet. Verder is alleen dit toetsrapport gewijzigd.

## Blokkerende punten

Geen. Het enige blokkerende punt uit het vorige rapport is opgelost; geen nieuwe methodiekschending of eenzijdigheid vastgesteld binnen deze hersteltoets.

## Controle van bronnen en claims

Het bestaande bronscript is opnieuw uitgevoerd op de volledige inventaris:

    env TMPDIR=/data/jgharmsma/specialist-runner/worktrees/task_1341efa75f/dev node --experimental-strip-types scripts/bronnencheck.ts wonen onderzoek/wonen/betaalbaarheid-huur/inventaris.json
    Verwijzingen: 225. ok 224, citaat niet gevonden 0, niet eenduidig 0,
    geen citaat 0, onbekende ID 0, URL-fout 1, niet leesbaar 0.
    Exitcode: 1. Alleen WON-525: fetch failed.

De gebruikelijke npm-aanroep strandde vooraf op de tsx-IPC-pipe in het alleen-lezen /tmp. De bovenstaande aanroep voert hetzelfde ongewijzigde script uit met Node en een schrijfbare tijdelijke locatie. Er zijn geen packages of scriptbestanden aangepast.

Onderstaande claims zijn inhoudelijk gecontroleerd op 2026-10-31. De Nederlandse bronnen zijn zelf geopend. WON-528 gaf rechtstreeks HTTP 200 en is in het geheugen met pdftotext -layout gelezen. De tabellen van WON-531 zijn in de officiële HTML op rij, kolom en eenheid bekeken. De PDF-tekst van WON-530 was leesbaar; de aanvullende screenshotpogingen gaven een cachefout.

| # | Claim en vindplaats | Resultaat |
|---|---|---|
| 1 | Huurregister: startbudget 18 miljoen euro over 2026-2030, [WON-530, par. 5.4, p. 26](https://zoek.officielebekendmakingen.nl/blg-1244672.pdf) | Bevestigd als totaal, niet per jaar. |
| 2 | Dezelfde bron: begroting nog onzeker | Bevestigd; toereikendheid van het startbudget is onbekend. |
| 3 | Dezelfde bron: structurele uitvoering vanaf 2030, zeker 30% van programmakosten | Bevestigd; geen volledige vaste jaarlast. |
| 4 | Dezelfde bron: ondersteuningsteam en kosten van gegevensleveranciers en afnemers | Bevestigd; ongekwantificeerde posten blijven buiten de deelraming. |
| 5 | Dezelfde bron, p. 27: gemeentelijke gevolgen | Bevestigd; artikel 2-onderzoek moet die nog bepalen. |
| 6 | Afleiding in m-huurregister.kosten.toelichting | 18 × 0,30 = 5,4 klopt alleen onder de genoemde aanname over programmakosten; terecht niet numeriek geboekt. |
| 7 | WWS-optimalisatie: nauwelijks extra regeldruk, [WON-532, par. 4, p. 5](https://www.adviescollegeregeldruk.nl/site/binaries/site-content/collections/documents/2025/08/25/atr-advies-besluit-aanpassingen-regelgeving-verhuur/11-2025-u127-min-vro-aanpassingen-huurregelgeving-w-g.pdf) | Bevestigd als verwachting in de toelichting, geen aangetoonde nul. |
| 8 | Dezelfde bron: kennisnamekosten en verlichting studentencontracten | Beide niet gekwantificeerd; null bij WWS-optimalisatie is verdedigbaar. |
| 9 | Bestaande Wet betaalbare huur: 30,1-36,6 miljoen eenmalige en 1,1-1,7 miljoen structurele regeldruk, [WON-531, par. 5.4](https://zoek.officielebekendmakingen.nl/kst-36496-3.html) | Bevestigd; geen raming van extra uitbreiding tot 250 punten of alle woningen. |
| 10 | Dezelfde bron, par. 8.1.2: gemeenten 5,5 miljoen implementatie en 6,5 miljoen structureel | Bevestigd; juiste kolommen en eenheid. |
| 11 | Dezelfde bron, par. 8.2: Huurcommissie structureel 4,1 miljoen | Bevestigd; betreft het wetsvoorstel, niet extra proactieve capaciteit. |
| 12 | Dezelfde bron, par. 8.1.3.2: ruimte voor proactieve handhaving | Bevestigd; kostenraming gaat uit van verplichte taken. Bestaande kosten terecht niet opnieuw geboekt. |
| 13 | Kalenderjaarovergang vraagt substantiële uitvoeringsaanpassing, [WON-509, fiche B7, p. 18](https://zoek.officielebekendmakingen.nl/blg-1209638.pdf) | Bevestigd, zonder eurobedrag; onbekende maatschappelijke kosten zijn verdedigbaar. |
| 14 | Dezelfde bron, fiche B8, p. 20: registerkosten en administratieve lasten verhuurders | Bevestigd; kosten moeten nog worden onderzocht, dus geen vaste nul. |
| 15 | Dezelfde bron: mogelijke besparing op gemeentelijke handhavingscapaciteit | Bevestigd als mogelijkheid, zonder eurobedrag; terecht geen geboekte besparing. |
| 16 | Scheefhuurmaatregelen vragen ICT- en procesaanpassingen, [WON-528, p. 5](https://zoek.officielebekendmakingen.nl/kst-1273064.pdf) | Bevestigd; geen kostenbedrag. |
| 17 | Dezelfde bron: uitvoeringskosten gedekt uit VRO-begroting | Bevestigd; dekking bewijst geen omvang of kosteloosheid van de vermogenstoets. |
| 18 | Berlijn kende een huurstop met peildatum 18 juni 2019, [WON-525, Sachverhalt](https://www.bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/DE/2021/bvg21-028.html) | Het aangehaalde instrument bevestigd in de geïndexeerde officiële tekst; rechtstreekse toegang geweigerd, zie hieronder. |
| 19 | Dezelfde bron: nietigverklaring en juridische grond | Officiële zoektekst bevestigt ontbrekende deelstaatbevoegdheid door uitputtende federale regeling. Geen bewijs dat een landelijke Nederlandse huurstop daardoor verboden is. |

### WON-525: zelf gecontroleerd, met toegangsbeperking

De geregistreerde URL gaf via de webtool HTTP 403. Ook de variant zonder www, de Engelse persberichtvariant en de officiële uitspraak van 25 maart 2021 waren rechtstreeks niet toegankelijk. Een webzoekactie op het officiële domein leverde wel de geïndexeerde tekst van persbericht 28/2021 van 15 april 2021, inclusief de aangehaalde huurstop en de bevoegdheidsgrond. Dit is een inhoudelijke kruiscontrole van officiële zoektekst, geen geslaagde rechtstreekse download.

De inventaris gebruikt deze verwijzing uitsluitend als buitenlandse herkomst van huurbevriezing. Daarvoor draagt de gecontroleerde tekst de claim. De fout is daarom geen inhoudelijk blokkerend inventarispunt. Het bronscript is echter niet volledig groen: de toegang tot WON-525 blijft vóór publicatie op te lossen volgens bronarchitectuur H5. Geen automatische publicatievrijgave.

## Volledigheid, eenzijdigheid en dubbeltelling

Vergelijking met de vorige toetsversie (6b84e07) toont dat alleen m-huurregister inhoudelijk is gewijzigd; verder verschilt uitsluitend de bestandsstatus. De andere elf kostenzoektoelichtingen, maatregelen, herkomsten, pakketten en steelmans zijn gelijk gebleven. Hun eerdere beoordeling als gedocumenteerde kennislacunes blijft daarmee staan. Er is geen nieuwe volledige zoektocht naar alle partijprogramma's uitgevoerd.

De gerichte structuurcontrole bevestigt 42 unieke maatregelen, tien pakketten, zes verschillende stromingen en alle vier hoekkwadranten. Alle 225 bronverwijzingen hebben citaat en vindplaats en verwijzen naar een van de 33 lokale bronnen. Elke maatregel heeft kosten, budgettair en dekking; volledige numerieke banden zijn geordend. Pakketten verwijzen naar bestaande maatregelen, bevatten geen dubbele IDs en sluiten de twee ongespecificeerde instrumentvarianten uit.

WWS-optimalisatie tegenover uitbreiding tot 250 punten is met dezelfde bewijsdrempel bekeken: huurverschuivingen blijven overdrachten; onbekende extra uitvoering wordt bij beide null. De kostenzoektoelichtingen voor huursubsidie t-2 en uitbetaling via corporaties blijven eveneens onbekende uitvoering onderscheiden van de toeslag zelf. Het huurregister staat in beide huurderspakketten en het middenpakket; de herstelde onzekerheid geldt voor alle drie. Geen selectieve kostenbehandeling gevonden.

Kosten uit bestaande wetgeving worden niet als extra maatregelkosten overgenomen; een mogelijke besparing op handhaving wordt niet zonder raming afgetrokken. Onbekende kosten mogen later niet als vastgestelde nul worden verwerkt. Groepsindeling, kwetsbaarheid en indicatoren horen bij het kader; incidentie naar mensen, effectafleidingen, overlap en spiegelonzekerheid bij scoring en dossier. H11.40-41 gelden daar en vragen hier geen verzonnen effecten. Deze inventaristoets geeft daarover geen nieuwe goedkeuring.

## Verbeterpunten, niet blokkerend

1. Los de technische bronfout bij WON-525 vóór publicatie op; laat de bevoegdheidsgrond zichtbaar bij de latere juridische toets.
2. Maak de negatieve zoekverantwoording voor referentiehuur en uitvoering via corporaties reproduceerbaarder met concrete zoektermen en kandidaatdocumenten. De bestaande kennislacunes blijven verdedigbaar.
3. Koppel de uitvoeringpassage uit WON-528 ook rechtstreeks aan m-vermogenstoets-sociale-huur.kosten.bronnen; de bron staat al bij het budgettaire veld.
4. Verduidelijk volgens het vorige rapport bij WON-533 dat de jaarkolommen alternatieve uitvoeringsmomenten betreffen. De betreffende toelichting is ongewijzigd; er is geen bedrag uit die tabel als maatregelkost geboekt.
5. De kop van inventaris.md beschrijft nog de conceptstatus van de herstelrun. De actuele toetsstatus staat in inventaris.json en dit rapport; inhoudelijke documentatie is conform de opdracht niet aangepast.

## Verslag aan de hoofdagent

Oordeel: goedgekeurd, inventarisversie 2, ronde 2.
Blokkerende punten: geen; de onvolledige huurregisterband is hersteld, de technische fout bij WON-525 blijft een publicatiepunt.
