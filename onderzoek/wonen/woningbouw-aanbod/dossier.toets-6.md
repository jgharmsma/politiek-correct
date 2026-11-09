# Dossiertoets woningbouw en aanbod, ronde 6 (hertoets met beperkte reikwijdte)

Datum: 2026-11-09. Dossier versie 6 (concept), methodiek v1.11. Rol: onafhankelijke pc-toetser. Reikwijdte volgens H11.48: de twee blokkerende punten van `dossier.toets-5.md`, de wijzigingen daarvoor (herstelopdrachten `herstel-r5-1.md` en `herstel-r5-3.md`, commits e210a61 en bc49482 in de blinde repo), de herstelpunten voor run 1 en de vraag of het herstel een nieuwe materiële fout heeft gemaakt. Een nieuwe bevinding elders blokkeert alleen bij integriteit (H11.47a).

Oordeel: **goedgekeurd**.

Beide blokkerende punten zijn opgelost. Het A6-citaat en de zoekverslagzin staan nergens meer in run 3. De A5-zin staat in run 1 en run 3 alleen nog bij het effect op het woningtekort van S10 en S45. De nieuwe bronnen en aannames voor de verschuiving van grondwaarde zijn correct of eerlijk als aanname gemarkeerd. Alle effectwaarden in run 1 en run 3 zijn gelijk aan de vorige versie, behalve de beoogde band van S11 en S17. Geen nieuwe integriteitsfout; wel twee herstelpunten.

## Blokkerende punten

Geen.

## Herstelpunten (niet blokkerend, zonder nieuwe toetsronde)

1. **Run 3, S39, effect op het woningtekort: richting `positief` rust alleen op een aanname, terwijl de enige geopende bron de andere kant op wijst.** Bestand en veld: `scoring-3.json`, S39, `effecten[subdoel=woningtekort]`. Na het verwijderen van de A5-zin is SCR-3-007 (Cebeon 2024, par. 2.1: "naarmate de inbrengwaarde (onder c) hoger is, de ruimte voor kostenverhaalsbijdragen kleiner wordt") de bron. Die zin draagt alleen de overdracht aan de gemeente (financiële ruimte), niet een groter woningaanbod. Het tweede citaat uit hetzelfde rapport (samenvatting S.3, beleidsalternatief gebruikswaarde: "Daartegenover staat dat er negatief effect op de realisatie van de woningbouwopgave wordt verwacht") wijst voor de variant met lagere inbrengwaarde op een negatief effect. De toelichting zegt dit zelf en markeert de richting als aanname (`aanname: true`), dus eerlijk en niet blokkerend. Kies richting `?` zonder klasse, of benoem in de toelichting waarom het positieve kanaal (grond eerder beschikbaar) zwaarder weegt dan het negatieve uit Cebeon. Klasse klein, waarde en groepseffecten veranderen niet.

## Verbeterpunten (niet blokkerend)

- Run 3, S43 en S58: bij `incidentie[]` en bij 14 groepseffecten staat de A7-zin ("De heffing kan gemakkelijk worden ontweken waardoor het verwachte effect gering is.", tabel 4, A7, leegstandsheffing). In run 3 beschrijft het incidentieveld het woningeffect en geen verschuiving van grondwaarde, en A7 staat in het CPB-rapport als "nauwelijks" effect bij een leegstandsheffing op panden. Dat draagt de zin "het woningeffect is gering" voor S58 en grotendeels voor S43 (bouwklare grond, geen panden). In run 1 is de A7-zin bij incidentie wel verwijderd; run 3 kan hetzelfde doen. Het herstelverzoek voor run 3 vroeg dit niet.
- Run 3, S45, effect op het woningtekort: de A5-zin ("De heffing stimuleert gemeenten om meer aanbod toe te staan.") staat bij richting negatief. De toelichting legt uit dat de prikkel omslaat zonder terugsluis; zo was het in ronde 5 al aanvaard.
- Run 1, S31, incidentie: het CPB-citaat over W3 (grondwaardebelasting) draagt "een deel van het effectieve eigendom verschuift van de markt naar de overheid". Dat is een verschuiving van eigendom, geen grondwaardeheffing op de eigenaar als zodanig; de toelichting benoemt dat de drempel van 1 miljoen euro niet in de passage staat. Voldoende.

## Toetsing per punt uit de opdracht

### 1. Blokkerend punt 1: A6-citaat in run 3

Controle in `scoring-3.json`, `bronnen-scoring-3.json` en `dossier.json`:

| Controle | Resultaat |
|---|---|
| Zin "In tijden met woningschaarste is het effect ..." | 0 treffers in scoring-3.json (was 52), 0 in dossier.json |
| Vindplaats "Tabel 4, maatregel A6" of "Vraagsubsidie bij schaarste" | 0 treffers |
| Groepseffecten | Geen A6-citaat meer; de 14 groepseffecten (onder meer S40 en S47) verwijzen niet meer naar SCR-3-005 voor A6 |
| Zoekverslagzin "CPB/PBL Kansrijk woonbeleid update 2020 (bij schaarste is het effect van een vraagsubsidie ...)" | 0 treffers (was 28). In de toelichtingen bij S10, S35, S38 en S54 staat nu een zin die A6 uitdrukkelijk beperkt: "Tabel 4 optie A6 ... gaat over een budgetneutrale verhoging van de heffingsvermindering voor nieuwbouw binnen de verhuurdersheffing en is niet als oordeel over vraagsubsidies gebruikt" |
| Resterend gebruik van SCR-3-005 in run 3 | De A1, A2, A3 en A7 zinnen en de A5-zin bij S10 en S45; geen A6 |

Voor het effect van subsidies op de woningbouw verwijzen de effecten naar SCR-3-006 (CPB januari 2025), die in dezelfde run al aanwezig was en in ronde 5 is gecontroleerd. Het A6-citaat is dus overal weg. Punt opgelost.

### 2. Blokkerend punt 2: A5-zin en de verschuiving van grondwaarde

Telling van "De heffing stimuleert gemeenten om meer aanbod toe te staan." (SCR-1-003 en SCR-3-005, tabel 4, A5) per veld:

| Run | Effecten | Groepseffecten | Incidenties | Waar |
|---|---|---|---|---|
| Run 1 | 2 | 0 | 0 | S10 en S45, subdoel woningtekort |
| Run 3 | 2 | 0 | 0 | S10 en S45, subdoel woningtekort |

Bij S16, S31, S39, S43 en S58 en bij alle groepseffecten en incidenties is de zin weg (run 1 had hem 8 keer in effecten en 4 in incidentie, run 3 45 keer). `dossier.json` bevat de zin nog 4 keer, de twee effecten per run, gelijk aan de scoringsbestanden (0 verschillen na sleutelomzetting voor effecten, groepseffecten, incidentie en neveneffecten in run 1 en run 3). Punt opgelost voor de plaats van de zin.

Nieuwe bronnen en aannames voor de verschuiving van grondwaarde, nagelezen op de bron zelf (CPB Kansrijk woonbeleid update 2020, pdf van cpb.nl; Cebeon 2024, pdf van tweedekamer.nl, 78 pagina's, geopend en doorzocht):

| Maatregel en run | Nieuwe bron of aanname | Controle |
|---|---|---|
| S31, run 1, incidentie | SCR-1-003, W3 grondwaardebelasting: "een deel van het effectieve eigendom van de markt naar de overheid verschuift" | Letterlijk in het rapport, de zin loopt door met "gaat ook een deel van de impact van dalende huizenprijzen naar de overheid". Past bij een grondwaardebelasting. De toelichting zegt dat de drempel van 1 miljoen euro niet in de passage staat. Correct. |
| S45, run 1, incidentie | SCR-1-003, voetnoot 45 bij A5: "De heffing belast de meerwaarde die ontstaat door een bestemmingswijziging." | Letterlijk in voetnoot 45 bij A5, een planbatenheffing; S45 is een heffing bij functiewijziging. Correct. Het is een andere zin dan de verboden A5-zin. |
| S43 en S58, run 1, incidentie | Geen bron, `aanname: true`, bronnen leeg | Toelichting zegt uitdrukkelijk dat het CPB deze verschuiving niet beschrijft, en dat A5 en A7 hier niet worden gebruikt. Correct als aanname. |
| S39, run 3, incidentie en effect | SCR-3-007 Cebeon 2024: "naarmate de inbrengwaarde (onder c) hoger is, de ruimte voor kostenverhaalsbijdragen kleiner wordt" en "Daartegenover staat dat er negatief effect op de realisatie van de woningbouwopgave wordt verwacht" | Beide zinnen letterlijk teruggevonden (par. 2.1 en samenvatting S.3). De eerste draagt de overdracht (ruimte voor kostenverhaal). De tweede komt uit het beleidsalternatief 'gebruikswaarde' en wordt in de toelichting niet verdoezeld. Zie herstelpunt 1 voor de richting. Nieuwe bron is geopend, bibliografische velden kloppen (Cebeon, 2024-12-17, categorie wetenschap, betrouwbaarheid midden). |
| S10, run 3, incidentie | Geen bron en geen verschuivingsclaim; alleen opbrengst naar gemeenten en horizonbedrag circa 70 miljoen euro per jaar | Correct. |
| S16, S31, run 3 | Incidentie als aanname, effect met `aanname: true`, bronnen leeg | Correct; klasse klein en richting positief blijven en zijn als aanname gemarkeerd. |
| S45, run 3, incidentie | Geen bron; zin over A5 uitdrukkelijk alleen bij het effect | Correct. |

Alle nieuwe bronvermeldingen zijn dus correct, of eerlijk als aanname gemarkeerd. Punt opgelost.

### 3. Herstelpunten run 1 en nieuwe materiële fout

**Richting bij S28, S45 en S56 (run 1).** Alle vier effecten per maatregel hebben nu richting `?` zonder klasse, met per maatregel een toelichting waarom de richting onbekend is (S28: CPB ziet geen consensus dat een lager btw-tarief de bouwproductie verhoogt; S45: de prikkel kan omslaan zonder terugsluis; S56: Primos zegt dat het tekort onderschat kan worden en dat ingeschreven arbeidsmigranten woningen delen). Dit is de tweede optie uit herstel-r5-1.md (klasse weglaten en uitleg) en past bij het rekenmodel (onbekende richting telt 0). Verwerkt.

**Band S11 en S17 tot 0 (run 1).** In `extra2030` en `extra2035` is de ondergrens van 4.800 en 20.000 (S11) en van 10.000 en 30.000 (S17) nu 0. De band op woningtekort loopt nu tot 0 (S11 2030 -0,37 tot 0, 2035 -1,53 tot 0; S17 2030 -0,73 tot 0, 2035 -2,44 tot 0); de waarde blijft ongewijzigd (-0,26 en -1,10; -0,37 en -1,22). Formule gecontroleerd: (extra woningen / 213.000) maal 2,6, dus 0 extra woningen geeft 0. Bij woningproductie loopt de band eveneens tot 0 (S11 5.400 midden, 0 tot 10.000; S17 7.500, 0 tot 20.000). Verwerkt.

**Vergelijking met de vorige versie (a10b8f2).** Alle velden behalve toelichting, bronnen, citaat, vindplaats, opmerking en uitleg zijn per maatregel vergeleken met `git show a10b8f2:...scoring-1.json` en `...scoring-3.json`.

| Run | Gewijzigde maatregelen | Aard van de wijziging |
|---|---|---|
| Run 1 | S11, S17 | Alleen de ondergrens van de band (laag-effect en variabelen) tot 0; waarde, klasse, richting en hoog ongewijzigd |
| Run 1 | S28, S45, S56 | Klasse `klein` weggelaten bij vier effecten met richting `?`; geen waarden geraakt |
| Run 1 | S31, S43, S45, S58 | Alleen incidentietekst, bronnen en `aanname` bij incidentie |
| Run 3 | S16, S31, S39 | Alleen `aanname: true` toegevoegd bij het effect op het woningtekort; klasse en richting gelijk; incidentie herschreven |
| Run 3 | S10, S35, S38, S45, S54 | Alleen incidentietekst; geen scoring gewijzigd |
| Run 3 | Alle andere maatregelen | Geen verschil in effecten, groepsscores, klasse of richting |
| Run 1 en run 3 | Alle andere effectwaarden | Gelijk; geen enkele waarde, klasse of richting is verschoven buiten de bovenstaande lijst |

Er is dus geen nieuwe materiële fout door het herstel, en geen waarde is veranderd behalve de beoogde band van S11 en S17. `dossier.json` bevat voor run 1 en run 3 exact dezelfde effecten, groepseffecten, incidenties en neveneffecten als de scoringsbestanden (0 verschillen over 62 maatregelen per run). In `scoring-1.json` en `scoring-3.json` komt geen em dash-teken voor. De bronnenlijst `bronnen-scoring-3.json` heeft precies een nieuwe bron (SCR-3-007); `bronnen-scoring-1.json` is ongewijzigd.

## Gecontroleerde claims en bronnen

Zelf geopend en nagelezen (pdf's opnieuw opgehaald): CPB Kansrijk woonbeleid update 2020 (tabel 4, rij A7 "De heffing kan gemakkelijk worden ontweken waardoor het verwachte effect gering is", par. 4.3.7, de W3-passage over het effectieve eigendom, voetnoot 45 bij A5); Cebeon, Effectrapport inbrengwaarde bij kostenverhaal (par. 2.1, samenvatting S.3). Niet herhaald: de bronnen uit ronde 5 die niet zijn gewijzigd (CPB januari 2025, EIB, Primos, Aedes). Bestanden gecontroleerd: `scoring-1.json`, `scoring-3.json`, `bronnen-scoring-1.json`, `bronnen-scoring-3.json`, `dossier.json`, `sjabloon-sleutel.json`, de twee herstelopdrachten en de commits in de blinde repo. Er zijn geen andere bestanden gewijzigd en niets is gecommit. Het bronscript is niet herhaald; de hoofdagent beoordeelt dat.

## Verslag aan de hoofdagent

Goedgekeurd, geen blokkerende punten. Beide bronpunten uit ronde 5 zijn opgelost: in run 3 is het A6-citaat en de zoekverslagzin overal weg, en de A5-zin staat in run 1 en run 3 alleen nog bij het woningtekort van S10 en S45. De nieuwe bronnen (CPB W3 en voetnoot 45, Cebeon) zijn geopend en kloppen; de overige grondwaardeverschuivingen zijn als aanname gemarkeerd. Run 1 S28, S45 en S56 hebben richting `?` zonder klasse; de band van S11 en S17 loopt tot 0. De effectwaarden in run 1 en run 3 zijn gelijk aan a10b8f2, behalve de beoogde band van S11 en S17. Herstelpunt: run 3 S39 richting positief tegenover de negatieve verwachting in Cebeon voor de variant (aanname, eerlijk benoemd).

Oordeel: goedgekeurd, woningbouw-aanbod, dossiertoets ronde 6.
Blokkerende punten: 0.
