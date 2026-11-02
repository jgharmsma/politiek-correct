# Subthema verduurzaming-woningvoorraad, nieuwe versie, ronde 1

Toetser: pc-toetser (Finn). Datum: 2026-11-02.
Getoetst: `kader-subthema.json`, `kader-subthema.md` en `bronnen-kader.json` in deze map. Vergelijking met het goedgekeurde `onderzoek/wonen/kader.json` (versie 3), het actuele `onderzoek/wonen/kader.toets.md`, de toetsrapporten uit commits `e0175ed`, `41c2c20` en `fef5ece`, en `onderzoek/klimaat-energie/kader.json` en de bijbehorende toelichting en toets.
Toetskader: `docs/methodiek.md` v1.6, inclusief H11.1-46, `docs/bronarchitectuur.md`, `onderzoek/README.md` en `.claude/agents/pc-onderzoeker.md`.

## Oordeel: **afgekeurd**

De eerdere afkeurpunten zijn inhoudelijk grotendeels opgelost. Warm wonen heeft een gedragen richting, een verdelingspopulatie en een controleerbare EU-meetlat. Directe huishouduitstoot is een uitkomst met een controleerbare Nederlandse meetlat. Er zijn twee meetellende subdoelen, een maatschappelijke kostenindicator en expliciete lacunes voor vrijheid, toegang en bovenkant. De nieuwe versie heeft echter nog twee fouten in de verwerking van de toekomst en overlap. Goedkeuring zou die werkwijze vastleggen.

## Blokkerende punten

1. **`kader-subthema.json`, `uitstoot-huishoudens.basislijn.2035` en `uitstoot-gebouwde-omgeving.basislijn.2035`, met de uitleg in §4 van `kader-subthema.md`: de uitzondering voor een officiële prognose wordt ook op de eigen trend toegepast.** H11.28 schrijft bij verlenging van een prognose de begrenzing van H11.27 voor. H11.35 staat een officiële prognose buiten het historische bereik toe, maar stelt de standaardtrend niet van die begrenzing vrij. Het midden voor huishoudens is voor 2030 als benoemde prognoseafleiding 11,1. Vervolgens wordt zonder begrenzing vijfmaal de historische helling toegevoegd: 7,3 in 2035, bij een gemeten minimum van 11,8. De toelichting zegt uitdrukkelijk dat dit trendpunt niet wordt teruggezet. Ook de sectorcontext trekt het officiële punt 14,3 onbegrensd door naar 8,7, terwijl het gemeten minimum 16,3 is. De som klopt rekenkundig; de methodische rechtvaardiging niet. Deze 2035-punten zijn geen officiële PBL-puntprognoses. Herstel de toepassing van H11.28/H11.27 op de verlenging, met behoud van het onderscheid tussen het officiële anker en de eigen extrapolatie. Presenteer een onbegrensde trend alleen waar de methodiek die toestaat, in de band. De vergelijkbare uitleg in het klimaatkader verandert de leidende methodiek niet. De contextfout alleen zou de score niet blokkeren, maar dezelfde fout staat in de meetellende huishoudreeks.

2. **`kader-subthema.json`, `uitstoot-huishoudens.toelichting` en `KL-WON-1213`, en §1/§4 van `kader-subthema.md`: dubbeltelling met Klimaat en energie is benoemd, maar niet uitgesloten.** De meetellend bedoelde nationale `broeikasgas-index` bij `co2-reductie` bevat ook de directe huishouduitstoot. De nieuwe tekst zegt dat dezelfde tonnen niet tweemaal mogen scoren, maar legt niet vast welk dossier het effect van een woningmaatregel krijgt en hoe hetzelfde effect uit de nationale beoordeling wordt gehouden. Het onderscheid tussen twee datasetnamen lost de inhoudelijke insluiting niet op. Bovendien laat `KL-WON-1213.benodigdeData` de toerekening van indirecte uitstoot nog open. Een warmtepomp of aansluiting op stadswarmte verlaagt de directe huishoudreeks ook als uitstoot naar elektriciteits- of warmteproductie verschuift. Er ontbreekt een bindende aanwijzing voor scoring van die verschuiving en voor uitsluiting van hetzelfde netto-effect elders (H5.3, H11.6 en H11.45). Dit is een ontbrekende toerekenregel, geen afkeur om een onzeker emissiegetal. Leg in deze kaderversie vast waar directe en indirecte effecten worden geboekt en hoe die instructie doorwerkt naar de andere dossiers en gedeelde maatregelen. Een nieuwe waarde of wijziging van het klimaatbestand door deze toetser is daarvoor niet nodig. Het klimaatkader en zijn betrokken subthema's zijn nu afgekeurd respectievelijk niet-gepubliceerd. Er is dus geen aangetoonde actuele dubbele publicatie; de voorgenomen meetlat voorkomt die bij latere scoring nog niet aantoonbaar.

## Hercontrole van de eerdere afkeurpunten

| Eerder punt | Nieuwe versie | Resultaat |
|---|---|---|
| Ronde 1, blokkerend punt 5: voorlopige definitie administratieve lasten zou worden bevroren | Definitie: lasten van energieprestatie-eisen bij gelijk doelbereik; eenheid euro per jaar. Waarde en schaal ontbreken met KL-WON-1207 | Opgelost. Een benoemde kennislacune is toegestaan; geen fictieve nul |
| Ronde 1, verbeterpunt 2, en ronde 2, aandachtspunt B: warmtetrend buiten het gemeten bereik | Midden 21,6 in beide horizonjaren; band 21,3-34,4 en 21,3-47,5 | Opgelost volgens H11.23/27. De schaalgrens P90 is geen begrenzing van de fysieke waarde |
| Ronde 1, verbeterpunt 5: brede uitkomstlabels sloten niet-gemeten effecten uit | Warm wonen alleen D1; huishouduitstoot alleen D7; expliciet ruimte voor resterende neveneffecten | Opgelost binnen het subthema volgens H11.6/19/20 |
| Ronde 1, verbeterpunt 8, en ronde 2, verbeterpunt 3: EFG-doel nul gold alleen voor corporaties; richtingsoort onjuist | Labels context, geen richting of doel nul. Hele gelabelde voorraad, voorgenomen huurminimum D in 2029 en corporatieafspraak 2028 onderscheiden | Opgelost; geen doel op een verkeerde populatie |
| Ronde 2, verbeterpunt 3: `co2-woningen` had soort wet zonder bron | Huishouduitstoot met consensusbron EPBD; Klimaatwet niet voorgesteld als wet voor de woningindicator | Opgelost volgens H11.25 |
| Ronde 3, blokkerend punt 3: lasten zonder definitie/eenheid | Uitgewerkt zoals hierboven | Opgelost |
| Ronde 3, blokkerend punt 3: alleen warm wonen telde mee; klimaatuitkomst slechts neveneffect | Huishouduitstoot is nu een tweede meetellende uitkomst; labels en bredere sector context | Opgelost op indicatorniveau. Nieuwe problemen met basislijn en toerekening staan hierboven |
| Ronde 3, blokkerend punt 3: richting warm wonen alleen beschrijvend onderbouwd | Energiewet artikel 1.7 draagt terugdringen energiearmoede; EPAH koppelt deze vraag aan energiearmoede | Opgelost als consensus, zonder te beweren dat de wet deze Eurostat-vraag voorschrijft |

De oude fouten bij koopmarkt, woningbouw en dakloosheid zijn geen herstelopdracht voor dit subthema. Het goedgekeurde Wonen-kader bevriest alleen zijn goedgekeurde subthema's; verduurzaming is daarin nog niet-gepubliceerd. Deze toets wijzigt dat bestand niet.

## Inhoudelijke beoordeling en methodiek

**Warm wonen en energiearmoede.** De Eurostat-vraag gaat over het kunnen betalen van voldoende warmte en betreft personen in particuliere huishoudens onder 60% van het mediane equivalente inkomen. De meting is zelfrapportage, geen binnentemperatuur, isolatiekwaliteit of volledige telling van energiearmoede. Dat maakt haar wel bruikbaar als verdelingsuitkomst. De aparte TNO/CBS-monitor meet een andere grootheid en hoeft deze indicator niet te vervangen. De crisesprong is zichtbaar; de voorgeschreven standaardtrend is terecht niet als betrouwbare voorspelling gepresenteerd. De afbakening tegenover het eerste inkomenskwintiel staat correct in KL-WON-1206. Gezondheid en woningtoegang worden niet ten onrechte direct gemeten genoemd.

**Huishouduitstoot en meetlat.** CBS onderscheidt huishoudens en diensten binnen de gebouwde omgeving en sluit verkeer en vervoer van die sector uit. De indicator meet directe uitstoot, geen consumptievoetafdruk. De Nederlandse schaal bevat 25 jaarlijks herberekende metingen. De onderzochte Europese CRF-reeks is anders afgebakend en heeft een andere actuele waarde; de keuze voor alleen Nederlandse vergelijking en de beperking zijn expliciet. De meetlat is dus historisch nationaal, geen positie tegenover de Europese top. De voorlopige status van 2025 is vermeld en is op zichzelf geen reeksbreuk. Voor 2030 is de evenredigheid met aardgas een herkenbaar benoemde aanname met een band, geen rechtstreeks door PBL gemeten huishouduitstoot. Die onzekerheid is volgens H7 geen afkeurgrond.

**Symmetrie en gelijke behandeling.** Beide warmtebronnen en klimaatbronnen dragen de richting beter dan in versie 1. Subsidies en verplichtingen worden niet als resultaatindicator gebruikt. Isolatiesubsidie en verplichte labelverbetering worden langs dezelfde uitkomsten en dezelfde maatschappelijke kostendefinitie beoordeeld; een vrijwillige en een verplichte route kunnen beide baten en lasten hebben. Er is nog geen inventaris of scoring om twee concrete politiek tegengestelde maatregelen te vergelijken. Kwadranten, zes steelmans, kosten/dekking per maatregel, incidentie, drie blinde runs en spiegelrun zijn daarom vervolgfasecontroles, geen ontbrekende kaderinhoud.

**Aansluiting op het goedgekeurde kader.** Kostentekst en eenheid zijn gelijk aan het bestaande kader, met dezelfde noemer van 8.474.674 huishoudens. Kosten krijgen geen handmatig berekende waarde of schaal. Belastingen, premies en toeslagen blijven overdrachten. De hoofdgroepen tellen op tot 17.942.942 personen, de grootste omvat 63,2%, de restgroep 0,63%. CBS-armoede van eigenaar-bewoners, huur met en huur zonder toeslag is respectievelijk 0,6%, 9,4% en 6,9%. Ontbrekende armoedegegevens blijven onder de bestaande voorzorgsregel vallen. Particuliere verhuurders blijven zichtbaar in de extra indeling voor de harde regel, zonder optelling bij de breedte. Slechte isolatie of energiearmoede wordt geen overlappende extra hoofdgroep. De al bekende onzekerheid rond dakloze mensen en institutionele huishoudens blijft KL-WON-014 van het moederkader; deze versie introduceert daar geen nieuwe aantallen of stellige uitsluiting.

**Dekking van H11.** Punten 1, 13-14, 17-20, 29, 32, 34 en 37-39: kosten, labels, statussen, groepen, inkomen en kwetsbaarheid gecontroleerd. Punten 11-12, 16, 22-28, 31 en 35-36: beide schalen, meetjaren, bronfilters, breukvlaggen en basislijnen gecontroleerd, met blokkerend punt 1. Punten 6, 19-21, 24 en 30/33: direct gemeten doelen, toegang en overlap gecontroleerd; de bredere sector is terecht context, met de resterende thematoerekening uit blokkerend punt 2. Warmte en uitstoot meten verschillende kenmerken en zijn geen totaal en deelgroep van dezelfde uitkomst. Punten 2-5, 7-10, 15, 40-46 betreffen grotendeels latere pakketberekening en scoring. Daarvoor zijn geen runs of resultaten aangeboden. H11.45 raakt hier al wel de instructie tegen gedeelde effecten. Er zijn geen beleidsscores of pakketten berekend.

## Verbeterpunten, niet blokkerend

1. KL-WON-1204 kan worden opgelost: de op 2026-11-02 opnieuw geopende [CBS DataProperties van 85669NED](https://opendata.cbs.nl/ODataApi/odata/85669NED/DataProperties?$format=json) vermeldt voor `EmissieBroeikasgassen_1` expliciet miljard kg CO2-equivalent. Dat is megaton. De gekozen eenheid is correct; zij hoeft niet uitsluitend uit vergelijking met het PBL-totaal te worden afgeleid.
2. Neem bij publicatie de beperkingen van de [EPAH-indicator](https://energy-poverty.ec.europa.eu/sites/default/files/indicator-leaflets/Inability_to_keep_home_adequately_warm_EPAH_indicators_June24.pdf) over: subjectieve warmtebehoefte, geen oorzaken, intensiteit of frequentie. Schrijf niet dat 21,3% alle energiearmoede meet. Het gaat om de genoemde inkomenspopulatie.
3. Maak de conventies van de gasafleiding explicieter: de [KEV 2026, §4.3](https://www.pbl.nl/system/files/document/2026-09/pbl-2026-klimaat-en-energieverkenning-2026-6050.pdf) noemt 196 PJ feitelijk en 217 PJ na weercorrectie in 2025. Het kader gebruikt de feitelijke 196 bij feitelijke emissies. Vermeld waarom dat past, welke invloed het weer heeft en dat de bronprognose geen aparte onzekerheid voor de aangenomen evenredigheid levert. De bron heeft ook banden voor 2040; ontbreken van een centraal punt voor 2035 betekent niet dat alle prognose-informatie na 2030 ontbreekt.
4. Houd toegang, vrijheid en bovenkant zichtbaar in de latere publicatie. De daarvoor geregistreerde lacunes voldoen in deze fase. De uitstootreeks is een landelijk totaal, geen gemiddelde per woning, zoals KL-WON-1210 haar noemt.
5. De vermelding van een getoonde positie 100 is bij deze historische schaal rekenkundig verklaarbaar, maar laat de daadwerkelijke scoreweergave aan het rekenmodel. Publiceer daarbij dat het een Nederlandse historische vergelijking is en dat verdere reductie in de pakketkeuze blijft meetellen.

## Onafhankelijke bron- en cijfersteekproef

Op 2026-11-02 opnieuw opgehaald: vijftien CBS/Eurostat-responsen uit WON-1201/1202/1203/1204/1205/1208/1209/1210/1211/1212/1213/1214/1219/1220/1221, plus CBS DataProperties en de bestaande groepsbronnen WON-006/008/044. Bron-ID's hieronder verwijzen naar de exacte URL's in de twee bronregisters. Daarnaast zijn de Energiewet, de EPAH-leaflet en de KEV-pdf rechtstreeks opgehaald; IPLO en CLO zijn opnieuw via web geopend. De webophaal van de KEV en Energiewet mislukte aanvankelijk, de rechtstreekse ophaal slaagde. De pdf's zijn met `pdftotext -layout` gelezen. Dit toetst de betekenis naast de aangeleverde citaatcontrole.

| Claim | Resultaat |
|---|---|
| Warmte NL 2025 onder 60% mediaan: 21,3% | Bevestigd, WON-1201; populatie en eenheid gecontroleerd |
| Warmte NL 2016: 7,9 met breukvlag; 2023: 21,6 | Bevestigd, WON-1203/1204 |
| Warmteschaal over 27 EU-landen | Herberekend uit WON-1202: P10/P25/P75/P90 = 8,14 / 10,40 / 25,25 / 32,20 |
| NL-warmtereeks 2016-2025 en trend | Tien waarden bevestigd, WON-1205; helling +1,7490909 procentpunt per jaar; midden 21,6 en bovengrenzen 34,4/47,5 kloppen |
| Huishouduitstoot 2025: 11,8; 2016: 17,7 | Bevestigd, WON-1208/1209 |
| Huishoudschaal 2001-2025 | Alle 25 waarden bevestigd, WON-1210; percentielen 12,56 / 16,5 / 20,9 / 22,1 |
| Trend huishouduitstoot 2016-2025 | Helling -0,7484848 megaton per jaar bevestigd; extrapolatie rekenkundig juist, methodische begrenzing onjuist zoals punt 1 |
| Voorlopig 2025, eerdere jaren definitief, hele reeks herberekend | Bevestigd, WON-1211; een voorlopige meting is niet automatisch een breuk |
| Huishoudens zijn onderdeel gebouwde omgeving, vervoer elders | Bevestigd in WON-1212 en KEV §4.3; gebouwde omgeving = huishoudens plus diensten |
| Gebouwde omgeving 16,3; nationaal totaal 144,7 in 2025 | Bevestigd, WON-1213/1214 |
| Eenheid huishoudreeks megaton | Bevestigd door aanvullende CBS DataProperties: miljard kg CO2-equivalent |
| 8.474.674 particuliere huishoudens in 2026 | Bevestigd, WON-1219 en gelijk aan de noemer van het goedgekeurde moederkader |
| Europese CRF1A4B: 11.375,11 duizend ton in 2024 en 21.319,88 in 1990 | Bevestigd, WON-1220/1221. 2024 is 11,37511 megaton en wijkt af van de CBS-reeks; geen stilzwijgende gelijkstelling |
| Energiearmoede terugdringen en relatie met warmtevraag | Energiewet artikel 1.7 en EPAH dragen de consensusrichting; geen claim dat de wet de exacte SILC-indicator noemt |
| Emissievrije gebouwenvoorraad in 2050 | Bevestigd op [IPLO, tijdlijn EPBD IV](https://iplo.nl/thema/energiebesparing/ontwikkeling-wetgeving-energiebesparing/ontwikkelingen-europese-richtlijn-epbd-iv/tijdlijn-ontwikkelingen-epbd-iv/). Draagt lager-beter voor gebouwen, zonder de CBS-reeks tot wettelijke grootheid te verklaren |
| Sectorprognose 14,3 met band 11,7-16,6; doel 13,2; kans circa 25% | Bevestigd in KEV §4.3. Sector omvat ook diensten; doel niet op huishoudens geplakt |
| Huishoudelijk gas 196 naar 184 met band 152-218 PJ | Bevestigd in KEV §4.3; 11,8 maal deze verhoudingen geeft afgerond 11,1 en 9,2-13,1. Evenredigheid is een aanname, geen PBL-megaton |
| ISDE 2,2 miljard voor 2026-2030 en 1,65 miljard Groningen/Noord-Drenthe | Bevestigd in KEV §4.3; terecht geen ingevuld maatschappelijk kostensubdoel |
| EFG minder dan 14%, 3,2 miljoen zonder geldig label, niet representatief | Bevestigd op [CLO, labels 2010-2024](https://www.clo.nl/indicatoren/nl055611-energielabels-van-woningen-2010-tm-2024); null is correcter dan een verzonnen puntwaarde |
| Groepsaantallen, kwetsbaarheid en verhuurders | CBS 86127NED bevestigt 11.341.200 / 2.443.800 / 3.722.300 en armoede 0,6 / 9,4 / 6,9%; 85496NED bevestigt bevolking 17.942.942 en institutioneel 289.000; 86288NED bevestigt 375.890 natuurlijke personen met huurwoningen |

## Technische controle

- Opnieuw uitgevoerd: `env TMPDIR="$PWD/onderzoek/wonen/verduurzaming-woningvoorraad" TSX_DISABLE_CACHE=1 node --import tsx scripts/bronnencheck.ts wonen onderzoek/wonen/verduurzaming-woningvoorraad/kader-subthema.json`. Uitkomst: **37 verwijzingen, 37 ok, 0 fouten, 0 niet leesbaar**. Tijdelijke pdf-bestanden bleven binnen de toegestane map en zijn door het script verwijderd.
- JSON-parse, unieke subdoel- en bron-ID's, bestaande bron- en lacuneverwijzingen, bandsortering, fysieke bereiken, kostentekst en aantal meetellende doelen gecontroleerd. Uitsluitend de subthemastatus is inhoudelijk gewijzigd; daarnaast is dit toetsrapport toegevoegd. Geen applicatiecode gewijzigd, dus geen applicatiebuild nodig.
- `onderzoek/wonen/kader.json`, de onderzoekstoelichting en het bronregister blijven ongewijzigd. Geen git-schrijfacties uitgevoerd wegens de expliciete sandboxinstructie; vastlegging gebeurt door de runner.

## Verslag aan de hoofdagent

Oordeel: afgekeurd, nieuwe versie, ronde 1.
Blokkerende punten: onbegrensde eigen trend naar 2035; ontbrekende sluitende toerekening van directe en indirecte uitstoot tussen Wonen en Klimaat en energie.
