# Toetsrapport inventaris Wonen: betaalbaarheid huur

Versie: **methodiek v1.4, H11.1-41**. Ronde: **4, eerste toets kostenaanvulling na goedkeuring in ronde 3**. Datum: 2026-10-31. Toetser: pc-toetser.

Getoetst: `inventaris.json`, `inventaris.md` en `bronnen-inventaris.json`, met nadruk op de zoektocht naar maatschappelijke kosten van twaalf maatregelen. Aanvullend toetskader: `docs/bronarchitectuur.md`, `onderzoek/README.md` en de lessen in `.claude/agents/pc-onderzoeker.md`.

Meegegeven bronscriptresultaat: **207/208 ok**, met alleen de URL-fout bij WON-525 (Bundesverfassungsgericht, weigering van geautomatiseerde verzoeken). Deze ronde bevestigt een rechtstreekse webpoging HTTP 403. Dit is geen nieuwe inhoudelijke tegenstrijdigheid en geen zelfstandige afkeurgrond voor deze kostenaanvulling. Het blijft een open punt voor de publicatiecontrole volgens bronarchitectuur H5. Het volledige bronscript is niet opnieuw gedraaid; de inhoudelijke steekproef hieronder is zelf opgehaald.

## Oordeel: **afgekeurd**

De zoektocht is per onderzochte maatregel herkenbaar gedocumenteerd. De redenen om bedragen van andere instrumenten niet over te nemen zijn overwegend overtuigend. Ontbrekende eurobedragen zijn op zichzelf geen afkeurgrond: een toegelichte kennislacune is hier beter dan een verzonnen raming. De nieuw ingevulde kostenband van het huurregister voldoet echter niet aan methodiek 4.4 en de vereiste behandeling van onzekerheid.

`inventaris.json.status` is daarom op `afgekeurd` gezet. De inhoud van de inventaris en het bronregister is verder ongewijzigd.

## Blokkerende punten

1. **Een gedeeltelijke ondergrens staat als volledige, zekere kostenband in de data.** Bestand: `inventaris.json`, maatregel `m-huurregister`, velden `kosten.mlnPerJaar`, `kosten.laag`, `kosten.hoog` en de overeenkomstige velden onder `budgettair`; tevens de tabelrij in `inventaris.md`. Alle waarden zijn 5. De eigen toelichting noemt dit slechts een ondergrens en sluit nog onbekende maatschappelijke en publieke uitvoeringskosten uit. De geopende [bron WON-530, paragraaf 5.4, p. 26-27](https://zoek.officielebekendmakingen.nl/blg-1244672.pdf) geeft een startbudget van 18 miljoen euro en structurele uitvoering vanaf 2030 van zeker 30% van de totale programmakosten. Die programmakosten zijn nog onzeker; ondersteuning, gegevensleveranciers en gemeenten zijn niet volledig begroot. De berekening 18 × 0,30 = 5,4 is dus een voorwaardelijke benadering van een deelpost, geen volledige raming met bovenkant 5. Een tekstueel voorbehoud verandert de numerieke band niet. Dit onderschat kosten en onzekerheid bij pakketten met het huurregister, in strijd met H4.4, H11.37 en de bronregels tegen schijnprecisie. **Benodigd herstel:** behoud het gevonden bedrag als afzonderlijk toegelichte deelraming, maar behandel de totale maatschappelijke en budgettaire jaarlast als onbekend zolang geen onderbouwde volledige raming en band beschikbaar zijn. Een onderbouwde volledige band mag ook; verzin geen bovengrens om het veld te vullen. Maak de tabel hiermee consistent.

## Beoordeling van de zoektocht per maatregel

De twaalf onderzochte maatregelen zijn hieronder afzonderlijk beoordeeld. De daarnaast bestaande kennislacune `m-huurtoeslag-zorgkostenaftrek` is geen dertiende kostenonderzoek: die begrotingsmutatie heeft nog geen instrumentvariant en blijft buiten de pakketten en scorebare basislijn.

| Maatregel | Gedocumenteerde zoektocht en beoordeling |
|---|---|
| `m-wbh-optimalisatie` | ATR-advies WON-532 en IBO B7 genoemd. Het advies onderscheidt geringe extra regeldruk en niet begrote kennisnamekosten. `null` is verdedigbaar; geringe kosten betekenen geen aangetoonde nul. |
| `m-iah-verplicht` | Kamerbrief WON-528, Kansrijk woonbeleid en IBO geraadpleegd. De brief bevestigt uitvoeringsaanpassingen zonder bedrag. Een budgettair nuleffect uit een oude variant bewijst geen nul aan uitvoeringskosten. `null` is overtuigend. |
| `m-vermogenstoets-sociale-huur` | Kamerbrief, IBO en ontbrekende uitvoeringstoets expliciet benoemd. De toewijzingsvariant blijft gescheiden van nog verkende toetsen voor zittende huurders. Kosten onbekend is verdedigbaar. |
| `m-huurregister` | Actueler voorstel WON-530 gevonden naast IBO B8. De zoektocht levert bruikbare deelinformatie op, maar de verwerking als vaste totale jaarlast is blokkerend, zie punt 1. |
| `m-wws-uitbreiden-250` | WON-531 en Keuzes in Kaart genoemd. Regeldruk van de bestaande wet wordt terecht niet als raming van de extra uitbreiding gebruikt. `null` is verdedigbaar. |
| `m-wws-alle-woningen` | WON-531 en het partijprogramma genoemd; ontbreken uit Keuzes in Kaart toegelicht. Er is geen aangetoonde eurovertaling voor de extra reikwijdte en het schrappen van WOZ-punten. `null` is verdedigbaar. |
| `m-huursubsidie-t2` | CPB-variant CU_106 en ontbrekende uitvoeringstoets genoemd. De toeslagintensivering blijft onder `budgettair`; minder terugvorderingen is zonder eurovertaling geen vastgestelde uitvoeringsbesparing. `null` is verdedigbaar. |
| `m-huurtoeslag-via-corporaties` | VVD-programma, Keuzes in Kaart en ontbreken van een uitvoeringstoets voor deze vormgeving genoemd. Het verleggen van uitvoering heeft geen gevonden kostenraming. `null` is verdedigbaar, maar de zoekverantwoording kan concreter. |
| `m-huurverhoging-systematiek-gelijk` | IBO B7 en de beperkte relevantie van ATR-adviezen uitgelegd. B7 bevestigt de uitvoeringsaanpassing, zonder eurobedrag. `null` is overtuigend. |
| `m-referentiehuur` | IBO en zoekactie op Mietspiegel-kosten beschreven. Er is geen geopend buitenlands kostendocument met een Nederlandse vertaling. Dat draagt een kennislacune, geen conclusie dat zulke kosten niet bestaan. `null` is verdedigbaar; dit is de minst uitgewerkte zoektocht. |
| `m-huurverlaging-slecht-label` | WON-533 onderzocht en van de vastgelegde maatregel onderscheiden. Een regeldrukrapport voor een ander isolatievoorschrift is geen raming van deze maatregel of van de isolatierekening. `null` is overtuigend. |
| `m-handhaving-huurprijzen` | WON-531 onderzocht, inclusief gemeentelijke uitvoering en Huurcommissie. Bestaande wettelijke taken en extra proactieve capaciteit worden onderscheiden. Voor die extra inzet is geen raming gevonden. `null` is overtuigend. |

## Zelf opnieuw opgehaalde claims

Opgehaald op 2026-10-31. Tabellen zijn op rij, kolom, periode en eenheid gecontroleerd. Voor WON-533 is ook de PDF rechtstreeks opgehaald en met `pdftotext -layout` gelezen; de web-screenshotroute gaf een cachefout. WON-528 en WON-510 waren via de webtool niet beschikbaar, maar rechtstreeks downloaden van de geregistreerde URL gaf voor beide HTTP 200 en leesbare PDF-inhoud.

| # | Claim en bron | Resultaat |
|---|---|---|
| 1 | Huurregister: 18 miljoen euro over 2026-2030, WON-530, par. 5.4 | Bevestigd als totaal startbudget, niet als jaarlijkse uitgave. |
| 2 | Huurregister: zeker 30% voor structurele uitvoering vanaf 2030, WON-530, par. 5.4 | Bevestigd; grondslag is totale programmakosten, niet een definitief vastgesteld kostenbedrag. |
| 3 | Huurregister: 18 × 30% = 5,4, afgerond 5 miljoen | Rekenkundig correct. De gevolgtrekking naar een volledige band 5-5 is niet gedragen. |
| 4 | WWS-wijziging: beperkte extra regeldruk, maar kennisnamekosten niet in beeld, [WON-532, par. 4, p. 5](https://www.adviescollegeregeldruk.nl/site/binaries/site-content/collections/documents/2025/08/25/atr-advies-besluit-aanpassingen-regelgeving-verhuur/11-2025-u127-min-vro-aanpassingen-huurregelgeving-w-g.pdf) | Bevestigd. Hetzelfde advies noemt ongekwantificeerde verlichting bij studentencontracten, een andere maatregel. |
| 5 | Bestaande Wet betaalbare huur: eenmalige regeldruk 30,1-36,6 miljoen, WON-531, par. 5.4 | Bevestigd. |
| 6 | Dezelfde wet: structurele regeldruk 1,1-1,7 miljoen per jaar, WON-531, par. 5.4 | Bevestigd; geen zelfstandige raming voor uitbreiding naar 250 punten of alle woningen. |
| 7 | Gemeenten: 5,5 miljoen eenmalige implementatie, WON-531, par. 8.1.2 | Bevestigd, kolom jaar 1. |
| 8 | Gemeenten: 6,5 miljoen structureel voor meldingen, WON-531, par. 8.1.2 | Bevestigd, structurele kolom. |
| 9 | Huurcommissie: 4,1 miljoen structureel, WON-531, par. 8.2 | Bevestigd, structurele kolom; geen extra proactieve capaciteit. |
| 10 | Gemeenten mogen ook proactief optreden, maar de raming vertrekt vanuit verplichte taken, [WON-531, par. 8.1.3.2](https://zoek.officielebekendmakingen.nl/kst-36496-3.html) | Bevestigd; onderbouwt waarom bestaande bedragen niet zonder meer extra kosten zijn. |
| 11 | Label-D-ontwerp: kennisname 5.851.494 euro, WON-533, par. 1.2.1 | Bevestigd; afgerond 5,9 miljoen. |
| 12 | Label-D-ontwerp: naleving 73.854.900 en 36.927.450 euro, WON-533, par. 1.2.2 | Beide kolommen bevestigd voor uitvoering in respectievelijk 2027 en 2028; geen structurele jaarlast of optelsom. |
| 13 | Hetzelfde rapport telt administratieve handelingen rond uitvoering, [WON-533, par. 5.1](https://www.internetconsultatie.nl/efg_huurwoningen/document/14895) | Bevestigd. Offertes, opdrachtverlening, planning en controle zijn geen volledige isolatierekening. |
| 14 | Overgang naar kalenderjaar vraagt substantiële uitvoeringsaanpassing, [WON-509, fiche B7, p. 18](https://zoek.officielebekendmakingen.nl/blg-1209638.pdf) | Bevestigd; geen eurobedrag in het fiche. B8, p. 20, zegt dat registerkosten nog worden onderzocht. |
| 15 | Scheefhuurmaatregelen vragen ICT- en procesaanpassingen; dekking vanuit VRO, [WON-528, p. 5](https://zoek.officielebekendmakingen.nl/kst-1273064.pdf) | Bevestigd, zonder kostenbedrag; geldt voor de beschreven uitvoering, geen bewijs van kosteloosheid. |
| 16 | CU_106: huursubsidie op inkomen t-2 met vangnet en hogere bedragen, 0,9 miljard euro, [WON-510, PDF-p. 261](https://www.cpb.nl/system/files/cpbmedia/CPB_Keuzes-in-Kaart-2027-2030.pdf) | Bevestigd als begrotingsintensivering van het voorstel. Geen maatschappelijke kostenraming van de uitvoering. |

## Eenzijdigheid, volledigheid en afbakening

Tegengestelde lijnen zijn expliciet vergeleken: WWS-optimalisatie tegenover uitbreiding tot 250 punten, en huursubsidie op t-2 tegenover uitbetaling via corporaties. Bij beide kanten blijven overdrachten buiten maatschappelijke kosten en worden ongekwantificeerde uitvoeringskosten onbekend gelaten. Geen verschillende bewijsdrempel gevonden. De huurregisterband vormt wel een methodisch probleem, ongeacht welke politieke lijn het register ondersteunt.

Ten opzichte van de in ronde 3 goedgekeurde versie zijn geen maatregelen, herkomsten, kwadranten, pakketten, steelmans of bevolkingsgroepen gewijzigd. De gerichte structuurcontrole bevestigt 42 maatregelen, tien pakketten, zes steelmans en alle vier hoekkwadranten. Alle 208 bronverwijzingen verwijzen naar een van de 33 geregistreerde bronnen. Het lokale bronregister moet volgens zijn eigen toelichting nog worden samengevoegd met het themaregister; dat is geen nieuw ontbrekende-bronprobleem van deze aanvulling.

Kosten worden niet dubbel uit bestaande wetgeving overgenomen en toeslagen worden niet als maatschappelijke kosten geboekt. Incidentie naar mensen, groepseffecten, horizonafleidingen en spiegeluitkomsten horen bij scoring en dossier; die zijn in deze inventaristoets niet opnieuw beoordeeld. H11.40-41 zijn gelezen, maar verplichten deze inventaris niet tot het verzinnen van kwantitatieve effecten of onbekende kosten.

## Verbeterpunten, niet blokkerend

1. Maak de negatieve zoekverantwoording bij referentiehuur en uitvoering via corporaties beter reproduceerbaar met concrete zoektermen, onderzochte kandidaatdocumenten en waarom een buitenlandse kostenparameter niet bruikbaar is. De huidige tekst bewijst geen uitputtende afwezigheid van ramingen, maar rechtvaardigt wel de kennislacune.
2. Leg de relevante uitvoeringpassage uit WON-528 ook rechtstreeks onder `kosten.bronnen` van de vermogenstoets vast. De bron staat al onder `budgettair` en de inhoudelijke toelichting klopt.
3. Noem bij WON-533 expliciet dat de twee jaarkolommen alternatieve uitvoeringsmomenten betreffen. De inventaris telt ze nu niet op en gebruikt ze niet als maatregelkosten; daarom geen blokkerend punt.
4. Houd onbekende kosten en incidentie zichtbaar bij de latere dossier- en rekenmodelcontrole. Goedkeuring van een gedocumenteerde zoektocht betekent niet dat `null` als een vastgestelde nul mag worden gepresenteerd.

## Verslag aan de hoofdagent

Oordeel: afgekeurd, ronde 4 (kostenaanvulling).
Blokkerende punten: één, de onvolledige ondergrens van het huurregister is als vaste totale band 5-5 opgenomen; de overige elf zoektoelichtingen zijn voldoende voor behoud van onbekende kosten.
