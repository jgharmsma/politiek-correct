# Inventaris woningbouw-aanbod, ronde 6 (herziening onder methodiek v1.12, H11.48)

Datum: 2026-11-09. Toetser: pc-toetser. Getoetst: commit 8028449 (`inventaris.json`, `inventaris.md`, `bronnen-inventaris.json`) tegen de goedgekeurde versie 11714cf (`inventaris.toets-5.md`). Toetskader: methodiek v1.12 (4.4, 5.1, 5.2, H11.47-49, H11.52e, H11.54, H11.57-59). Reikwijdte volgens H11.48: alleen de wijzigingen sinds de goedkeuring plus naleving van v1.12.

Een diff op veldniveau tussen 11714cf en nu toont: alleen `kosten` en `budgettair` (en bij twee maatregelen `doelBuitenSubthema`) zijn gewijzigd bij de 11 voormalige onbekenden, 3 maatregelen en 5 pakketten zijn toegevoegd, `methodiekVersie` en `status` zijn gezet. Geen enkele andere bestaande maatregel of pakket is gewijzigd.

## Oordeel: **goedgekeurd**

Geen blokkerende punten. Er is geen integriteitsfout gevonden (alle 22 gecontroleerde nieuwe citaten staan letterlijk in de bron en dragen de claim) en geen materiele fout in de zin van H11.47b. Wel zijn er herstelpunten, vooral een inconsistente uurprijs achter twee eenheidsprijzen en een te ruime koppeling van twee maatregelen aan een expertpakket. Die blokkeren niet. `inventaris.json.status` is niet gewijzigd en blijft `concept`; de maker of hoofdagent zet hem.

## Blokkerende punten

Geen.

## Herstelpunten (naar invloed op de uitkomst, de grootste eerst)

1. **Uurprijs achter twee eenheidsprijzen is niet consistent met de eigen formule.** `m-pvdd-materialenpaspoort` rekent "8 uur maal 80.000 euro per fte-jaar, ongeveer 640 euro per woning" en `m-verkoop-corporaties` rekent "20 uur maal 80.000 euro per fte-jaar, ongeveer 1.600 euro per procedure". Beide getallen volgen alleen als een fte-jaar 1.000 uur telt (80 euro per uur). Bij een gangbaar fte-jaar van 1.600 uur is het 400 en 1.000 euro. Gevolg: materialenpaspoort ongeveer 32 in plaats van 51 miljoen (verschil 19 miljoen), verkoop corporaties ongeveer 2,2 in plaats van 3,5 miljoen. Beide centrale waarden liggen binnen de band (13 tot 208 en -7 tot -1,75) en beide zijn als `aanname: true` gemarkeerd, dus eerlijk benoemde onzekerheid en geen H11.47: ik heb overwogen dit blokkerend te maken voor het paspoort (meer dan 25 procent en meer dan 10 miljoen), maar de waarheid is niet vast te stellen, de aanname is benoemd en de band omvat beide waarden. Herstel: noem het aangenomen aantal uren per fte-jaar of reken met het uurtarief dat bij 80.000 euro hoort.
2. **`p-expert-4` koppelt `m-wet-regie` aan de Rli zonder dat de bron dat draagt.** Het Rli-advies (WON-V112-004, 2021) bepleit meer rijksregie op de ruimtelijke ordening (een minister voor ruimte) en dateert van voor de Wet versterking regie volkshuisvesting. De Wet regie in de inventaris is afdwingbare volkshuisvestingsprogramma's. Het citaat- en grondbankdeel klopt (de nationale grondbank en de ambtelijke capaciteit staan letterlijk in het advies); alleen de regie-koppeling is een ruime lezing. Herstel: haal `m-wet-regie` uit `p-expert-4` of zeg in de toelichting dat het een analogie is. Idem, minder sterk, `m-industrieel-bouwen` in `p-expert-2`: het IPO noemt typegoedkeuring, niet industrieel bouwen als zodanig.
3. **De IPO-raming "4 tot 5 miljard per jaar" staat ook in de JSON.** De raming van een pakket als geheel hoort alleen in `inventaris.md` (ijkpunt). In `inventaris.json` staat zij in de `toelichting` van `p-expert-2` ("Het IPO noemt 4 tot 5 miljard per jaar ..."). Het bedrag gaat niet in de berekening (de toelichting is tekst en `maatregelIds` bepalen het pakket), dus geen doorlek naar het rekenmodel, maar de scheiding is niet zuiver. Herstel: laat het getal in de JSON weg en verwijs naar `inventaris.md`.
4. **Pakketaantal en tekst in `inventaris.md`.** Methodiek 6.1 noemt 5 tot 10 vooraf samengestelde pakketten; er zijn er nu 15. 5.1 (v1.12) staat expertpakketten toe en `inventaris.md` zegt dat al, maar noem 6.1 en 5.1 beide. Verder zegt `inventaris.md` "325 bronverwijzingen (telling van objecten met id en citaat)": het script telt 325, een eigen telling van alle objecten met id en citaat geeft 377. Pas de omschrijving aan ("325 unieke verwijzingen volgens het bronscript").
5. **Vindplaats WON-V112-002 mislabelt een kolom.** Bij "2025 5.174 22 730 1.426 176 3" noemt de vindplaats "investeerder, rechtspersoon" als twee categorieen. De tabelkoppen zijn "NP - Eigen gebruik, Investeerder, Investeerder (Rechtspersoon), Woningcorporatie, Overig, Onbekend". De som 22 + 730 + 1.426 = 2.178 klopt met de toelichting; alleen het label.
6. **Eerder (niet gewijzigd in deze ronde): `budgettair` is leeg bij `m-de-grundsteuer-c` en `m-atad-corporaties`.** Dit is in `inventaris.md` punt 1 benoemd en stond al in de goedgekeurde versie; 4.4 vraagt voor elke maatregel een budgettair effect. Alleen ter herinnering, geen onderdeel van deze toets.

## Verbeterpunten (niet blokkerend)

- **Balans over stromingen bij de nieuwe maatregelen.** Alle drie (provinciale toets, ladder, doorbouwfonds) komen uit een CPB-rapport; twee zijn markt/vernieuwend en een overheid/vernieuwend. Geen nieuwe maatregel is groen, sociaaldemocratisch of christendemocratisch. De zes stromingen waren al gedekt (steelman ongewijzigd) en het kwadrant markt/vernieuwend was met 4 maatregelen het dunste, dus de keuze is verdedigbaar, maar de opdracht vroeg om evenwicht. Ik kan geen serieuze maatregel met eigen instrument aanwijzen die ontbreekt (geen H11.47b).
- **Buitenlandse hervormingen.** Engeland (permitted development) en Zweden (miljonprogrammet) zijn terecht niet opgenomen (zelf gecontroleerd: 208.600 netto, min 6 procent, 7.681 en 304 via PDR; Boverket: "inget egentligt program", 80.000 woningen in 1963). Oostenrijk en Duitsland zijn zonder geopende primaire bron afgewezen, dat staat er eerlijk bij. Een gerichtere zoektocht (bijvoorbeeld Duitsland Bau-Turbo, Finland, Ierland) is een verbeterpunt.
- **Kosten van drie regel-versoepelingen zijn alleen uitvoeringsfte** (`m-bbb-kernen` 1,92, `m-cpb-geen-provinciale-toets` -1,92, `m-cpb-ladder-afschaffen` -2 miljoen). De infrastructuur van extra woningen is steeds bewust niet geboekt en dat staat er bij; het is verdedigbaar onder 4.4 ("verplicht opgelegd"), maar de kosten van deze maatregelen zijn daardoor vrijwel nul. De twee CPB-maatregelen en `m-bbb-kernen` heffen elkaar bij combinatie ongeveer op. Let bij het blind scoren op dat de scorer de effecten niet te voorzichtig inschat (H11.57).
- **`doelBuitenSubthema` bij `m-grip-migratie`.** De bron die de reden draagt (EIB, WON-V112-003: "In dit scenario ligt de focus van het beleid op het beperken van asiel") beschrijft een scenario van het EIB, niet de coalitietekst. De coalitietekst zelf (WON-1001) noemt als doel "om de vraag op de woningmarkt te beheersen". Noem in `reden` dat dit doel er staat en waarom toch meer dan de helft van de werking bij toelating en opvang ligt (thema 11, Migratie en integratie, bestaat in methodiek 3). Dit raakt de zichtbaarheid op de site (H11.54: de site vermeldt dat de maatregel buiten de beoordeling valt).
- **`m-ja21-migratieplafond` is geen huidig beleid.** H11.54 zegt dat een kandidaat met hoofddoel buiten het subthema "hier niet wordt toegevoegd". De maatregel stond al in de goedgekeurde inventaris, dus de markering is een logische reparatie, maar hij staat nog in `p-crisis-pvv`. Controleer bij `scripts/dossier.py` dat hij daar niet als effect wordt gescoord.
- **Sleutel en sjabloon.** `sjabloon-sleutel.json` en `sjabloon.json` bevatten de drie nieuwe maatregelen en de vijf pakketten nog niet (volgende stap). Schrijf het sjabloon van de drie nieuwe maatregelen zonder de namen CPB en IBO uit hun `omschrijving` en zonder "m-cpb-" in het id.

## Controle per punt van de opdracht

### 1. De 11 voormalige onbekenden

Alle 11 hebben nu `kostenStatus: "geschat"`, `aanname: true`, een volume, een eenheidsprijs, benoemde aannames en een toelichting die zegt wat niet is geboekt. Rekenwerk nagelopen, bandregel gecontroleerd (kwart tot vier keer bij geschat volume; half tot dubbel bij bekend volume en geschatte prijs):

| Maatregel | Centraal (laag tot hoog) | Rekenwerk en band | Teken, 4.4 |
|---|---|---|---|
| `m-rvs-beroep-behouden` | 0,64 (0,16 tot 2,56) | 8 fte maal 80.000; band 1/4 tot 4x klopt | Kosten, publiek. De 200 miljoen besparing blijft bij `m-procedures-versnellen`, geen dubbele telling |
| `m-denk-bouwbedrijf` | 500 (125 tot 2.000) | scenario half envelop; band klopt | Kosten, rijksuitgave; sluit niet aan op het woonfonds van 30 miljard |
| `m-grip-migratie` | 16 (4 tot 64) | 200 fte maal 80.000; band klopt | Kosten; bevroren (punt 2) |
| `m-ja21-migratieplafond` | 40 (10 tot 160) | 500 fte maal 80.000; band klopt | Kosten; bevroren (punt 2) |
| `m-bbb-kernen` | 1,92 (0,48 tot 7,68) | 12 maal 2 fte maal 80.000; band klopt | Kosten; zie verbeterpunt over alleen uitvoering |
| `m-werkgever-huisvesting` | 27 (6,75 tot 108); budgettair 2 (0,5 tot 8) | 1.100 plekken maal 22.500 is 24,75, plus 2; band klopt | Kosten, verplichte private last meegeteld (4.4) |
| `m-onderwijs-huisvesting` | 8,5 (2,1 tot 34) | 21.500 maal 128.200/727.000 is ongeveer 3.800, in 10 jaar, maal 22.500; band klopt | Kosten |
| `m-recreatie-permanent` | 6,9 (1,7 tot 27,6); budgettair 2,1 (0,5 tot 8,4) | 13.800 in 10 jaar maal 5.000; band klopt | Kosten; voorraad van 124.037 terecht niet gebruikt |
| `m-verkoop-corporaties` | -3,5 (-7 tot -1,75); budgettair -1,75 | 2.178 procedures maal 1.600 euro; band half tot dubbel, zelfde teken; zie herstelpunt 1 | Besparing, teken klopt; verkoopopbrengst terecht als overdracht niet geboekt |
| `m-pvdd-verkoop-een-op-een` | 137,25 (34,3 tot 549) | 6.100 maal 22.500; band klopt | Kosten; de 16.500 van Rebel en de verkoopopbrengst terecht niet gebruikt |
| `m-pvdd-materialenpaspoort` | 52 (13 tot 208); budgettair 0,8 (0,2 tot 3,2) | 80.000 maal 640 plus 0,8; band klopt; zie herstelpunt 1 | Kosten, private last meegeteld |

Bronnen onder de eenheidsprijzen zelf geopend: IPO (WON-1009) "Uitgaande van € 80.000 bruto per jaar gemiddeld", "Het gaat veelal om € 10.000 tot € 35.000 per woning", "met uitschieters naar € 60.000". De hoge uitschieter van 60.000 valt binnen de band van de pvdd-maatregel. Alle teksten zijn met "aanname" als zodanig benoemd en geen enkele aanname wordt als bronwaarde gepresenteerd. Het teken is bij alle elf correct voor maatschappelijke kosten; geen enkele overdracht (verkoopopbrengst, aankoop en wederverkoop van woningen, belasting) is als kosten geboekt.

### 2. `doelBuitenSubthema` (H11.54)

Terecht, met een kanttekening. De bron WON-V112-003 (EIB, "Migratie en de woningmarkt", oktober 2026) staat letterlijk in de bron en wordt voor een zinvolle claim gebruikt: het beleid richt zich op asiel en overige migratie. Voor `m-ja21-migratieplafond` draagt WON-1015 de reden ("Een beleid ontwikkelen om de bevolkingsgroei van Nederland te beperken ... juridisch verankeren van migratie plafonds ... scherpe selectie van arbeidsmigranten en gezinshereniging"). Thema 11 (Migratie en integratie) bestaat en dekt toelating, arbeidsmigratie en terugkeer, dus het hoofddoel hoort bij een ander thema. Het bedrag is expliciet een aangenomen uitvoeringspost en geen raming van de asielbegroting. Kanttekeningen staan bij de verbeterpunten (coalitietekst noemt woningvraag als doel; JA21-maatregel is geen huidig beleid).

### 3. Nieuwe maatregelen (5.2, 5.1, H11.52e)

Drie nieuwe maatregelen, ruim onder de grens van 10: `m-cpb-geen-provinciale-toets`, `m-cpb-ladder-afschaffen`, `m-doorbouwfonds`.
- Eigen instrument: provinciale toets aan woonbehoefte (geen variant van Wet regie), motiveringsplicht ladder (geen variant van de grootschalige locaties), garantiefonds (geen variant van de woningbouwimpuls). Geen bestaande maatregel in de inventaris dekt deze instrumenten (zoektocht op ladder, provinciale toets, doorbouw, voorverkoop: alleen de drie nieuwe treffers). Geen `vervangt` nodig.
- Neutraal sjabloon (5.2): instrument, doelgroep, omvang, looptijd en kosten staan in de omschrijving. De herkomst (CPB) staat alleen in `herkomst`; zie het verbeterpunt over het sjabloon zelf.
- Herkomst met bron: `adviesorgaan`, WON-V112-001, hoofdstuk 4.3.3 en 4.3.4. Citaten letterlijk gecontroleerd in de CPB-pdf (A1: "In deze maatregel vervalt de bevoegdheid van provincies om woningplannen te toetsen aan de woonbehoefte"; A2: "Het afschaffen van de ladder geeft gemeenten meer vrijheid voor buitenstedelijke bouw ..."; A3: "revolverend fonds met een startkapitaal van 2 mld euro ... met de staat als enige aandeelhouder" en "Zeker in een dalende markt kan dit tot grote verliezen leiden bij het doorbouwfonds").
- Kosten: CPB-tabel zet A1 en A2 op 0,0 (2025 en structureel) en de voorverkoopgarantie op 0,5 en 0,0; de maker neemt die nullen niet over maar schat de uitvoering (fte) en het verlies (2,5 procent van 2 miljard is 50 miljoen), met band kwart tot vier keer en zelfde teken. De tekst vermeldt dit eerlijk (en de tabelnummering A3 tegenover A4). Het teken en de bandregel kloppen.
- Balans over stromingen: zie verbeterpunt. Kwadranttelling in `inventaris.md` (5 + 6 + 14 + 14 + 5 + 21 = 65) klopt met de JSON.

### 4. Expertpakketten `p-expert-1` tot en met `-5`

- **Samenstelling** met de bronnen vergeleken (zelf geopend en met `pdftotext` gelezen: CPB Kansrijk woonbeleid update 2020, IPO Nationale rapportage 2025, IBO Woningbouw en grond 2024, Rli Geef richting maak ruimte, EIB quickscan STOER):
  - `p-expert-1` (CPB): opties A1, A2, A3 en A5 (planbatenheffing, tabel: "positief, positief") kloppen. Dat de btw-verlaging, verhuurderheffing en leegstandsheffing er niet in zitten, klopt met de tabelcommentaren.
  - `p-expert-2` (IPO): stikstof (rekenkundige ondergrens), netcongestie (netbewust bouwen), onrendabele toppen, vennootschapsbelasting en ATAD, ambtelijke capaciteit, typegoedkeuring en actief grondbeleid staan allemaal in het IPO-document. Typegoedkeuring is gekoppeld aan `m-industrieel-bouwen` (zie herstelpunt 2).
  - `p-expert-3` (IBO): inbrengwaarde, planbatenheffing, grondfaciliteit, realisatiestimulans, woningbouwimpuls, volkshuisvestingsprogramma's en gedeeltelijk "Belast het onbebouwd laten van bouwgrond" (de Duitse Grundsteuer C) staan in het IBO; ook het uniformeren van eisen (regels 371 en 2538 van de tekst).
  - `p-expert-4` (Rli): rijksgronden en nationale grondbank, ambtelijke capaciteit kloppen; de Wet-regie-koppeling is te ruim (herstelpunt 2).
  - `p-expert-5` (EIB STOER): ondergrens 1 mol, beroep in een instantie (EIB: "circa € 200 miljoen per jaar van alleen deze maatregel") en het inperken van lokale eisen (hoofdstuk 7 van de quickscan) kloppen. De uitsluitingen (alle stikstofregels, twee instanties, biobased-norm) volgen de conflicten in de inventaris.
- **Raming als geheel alleen in `inventaris.md`:** ja, met een uitzondering (herstelpunt 3). Alle anderen ramingen (CPB: geen eurototaal; EIB 23.000 woningen en 400 miljoen over de periode; IPO 4 tot 5 miljard, 160 miljoen, 10.000 tot 35.000) staan in de sectie "Ramingen van expertpakketten" en niet in `kosten` of `budgettair` van een maatregel. Het rekenmodel leest geen pakkettoelichting. Het EIB-periodebedrag is terecht niet overgenomen (jaarbedrag uit tabel 2.2 blijft). Alle quotes in die sectie zijn in de bron teruggevonden (de CPB-zinnen staan in een tabel met kolommen en staan er letterlijk, in de volgorde van de lopende tekst).
- **Lekt herkomst naar het sjabloon?** Nee. Pakket-id's zijn neutraal (`p-expert-N`). De bronnaam staat alleen in de `toelichting` van het pakket (zoals de opdracht vraagt) en in `herkomst` van de maatregel. Het sjabloon wordt apart opgesteld uit `sjabloon.json` en de sleutel (S01 enzovoort) en leest de toelichtingen niet. Wel de aandachtspunten bij de nieuwe maatregelen (verbeterpunt over het sjabloon).

### 5. Integriteit en steekproef van citaten

Bronscript zelf gedraaid: `npm run bronnencheck -- wonen onderzoek/wonen/woningbouw-aanbod/inventaris.json`: 325 verwijzingen, 325 ok, 0 fouten. Enige waarschuwing is WON-1005 in meer dan een bronnenbestand (geen inhoudelijke fout).

Bronnen zelf geopend (PDF's met `pdftotext`, gov.uk en Boverket via HTML) en de nieuwe WON-V112-citaten naast de claim gelegd. 13 uniek geciteerde WON-V112-teksten in `inventaris.json` (WON-V112-001, -002 en -003; -004, -005 en -006 komen alleen in `inventaris.md` en `bronnen-inventaris.json` voor), plus negen citaten bij hergebruikte bronnen die in deze ronde bij een gewijzigde maatregel staan. 22 gecontroleerd, 22 letterlijk aanwezig; de claim wordt gedragen door:

- WON-V112-001 (CPB): A1 "In deze maatregel vervalt de bevoegdheid van provincies ...", A2 "Het afschaffen van de ladder ...", A3 "revolverend fonds ... startkapitaal van 2 mld euro ... 2022 en 2025", "grote verliezen" bij een dalende markt, "De middelen voor verkoopgaranties ...", "staat als enige aandeelhouder". Tabel: A1 0,0 en 0,0, A2 0,0 en 0,0, A4 (voorverkoopgarantie) 0,5 en 0,0.
- WON-V112-002 (Kamerbrief verkoopregels): "Ik zie geen mogelijkheden voor vereenvoudiging ... bij deze categorie verkopen" (verkoop aan eigenaar-bewoners), "(beperkte) vereenvoudiging" (verkoop tussen corporaties), tabel 2025 "5.174 22 730 1.426 176 3" en "van 5100 woningen in 2025 tot naar verwachting 6100 woningen in 2029". Som 22 + 730 + 1.426 = 2.178 klopt.
- WON-V112-003 (EIB): "In dit scenario ligt de focus van het beleid op het beperken van asiel", "Als het streefgetal van een netto migratie van 50.000 personen per jaar wordt gerealiseerd", "In 2024 bewonen arbeidsmigranten ongeveer 115.000 woningen".
- WON-1015 (JA21, hergebruikt): "het juridisch verankeren van migratie plafonds" in de context van het beperken van bevolkingsgroei en scherpe selectie.
- WON-HEF-A08 (LMS 2025, nieuw geciteerd): "geschat op 21.500 wooneenheden", "128.200 internationale diplomastudenten", tabel "Aantal hbo- en wo-studenten 334.000 393.000" (tot 727.000, ook in de bron genoemd).
- WON-1009 (IPO): drie citaten voor de 80.000 en de 10.000 tot 35.000 per woning plus de uitschieter van 60.000.

Inhoudelijk geen citaat dat iets anders zegt dan beweerd. De eerder (toets-5) gecontroleerde bronnen zijn niet opnieuw geopend, op de genoemde na. Aanvullend de ramingquotes in `inventaris.md` (CPB, IPO, IBO, Rli, EIB STOER) in de bron teruggevonden, en de buitenlandse feiten bij WON-V112-005 en -006.

### 6. Kostenstatus en versie

`kostenStatus: "onbekend"` komt in `inventaris.json` nergens meer voor (alle 65 maatregelen: 28 `bron`, 37 `geschat`). Het woord "onbekend" staat nog vier keer in de tekst van toelichtingen ("onbekende omvang", "onbekend bedrag" enzovoort) en niet als status. `methodiekVersie` staat op `"1.12"`; `status` is `concept`. Banden gecontroleerd op volgorde en teken voor alle 65 maatregelen (laag hoogstens centraal hoogstens hoog; bij besparing hetzelfde teken); `budgettair` ontbreekt alleen bij `m-de-grundsteuer-c` en `m-atad-corporaties` (herstelpunt 6, niet nieuw).

## Welke claims zijn gecontroleerd

22 citaten bij 6 bronnen, de 11 kostenschattingen en 3 nieuwe maatregelen volledig doorgerekend, de 5 pakketten naast de bronnen gelegd, de ramingquotes in `inventaris.md` en de buitenlandse feiten, bronscript gedraaid. Geen enkel gecontroleerd citaat faalt.
