# Herkomst publiekstekst betaalbaarheid-huur

Elk getal en elke feitelijke uitspraak hieronder komt uit de genoemde velden. Geen beleidsscore, marge, bewijslabel, percentage bewijs, aantal maatregelen of combinaties, aandeel inwoners, aantal afgevallen combinaties, kosten per huishouden, robuustheid of toevalstreffer. Die toont de pagina zelf. Geen afbouw: `afbouwJaren` is overal `null`, en de tekst noemt afbouw niet.

Partijnamen staan niet in de tekst. "Middelste inkomen" is de gewone-taalweergave van mediaan. "Een derde" is 33%. "Hoogste 25%" is de gewone-taalweergave van het 75e percentiel. Die woorden staan niet in de publiekstekst.

## vraag, situatie, kernzin

- Vraag, grens 40% van het inkomen: `onderzoek/wonen/kader.json` subdoelen `overbelasting-lage-inkomens.omschrijving` en `overbelasting-huur-marktprijs.omschrijving`. Geen extra getal.
- Situatie, 39,5% en 2025: `kader.json` `overbelasting-huur-marktprijs.huidig.waarde` en `.jaar`. Zelfde cel in `lib/data/publicatie/wonen-betaalbaarheid-huur.json` subdoelen, en in `onderzoek/wonen/signalering.json` `P-11.omvang.waarde`.
- "Slecht" en "hoogste aandelen in de EU": richting `lager-beter`. `kader.json` toelichting bij dat subdoel: NL 2025 ligt boven de EU-P90 (39,5 tegen 37,56). Publicatie `overbelasting-huur-marktprijs.nu` is 0, het lage uiteinde van de schaal. De getallen 37,56 en 0 staan niet in de tekst.
- Kernzin, beide huurgroepen vooruit: publicatie `breedte.perGroep`, `huur-met-huurtoeslag.netto` 2 en `huur-zonder-huurtoeslag.netto` 2. Overige hoofdgroepen `netto` 0.
- Kernzin, particuliere verhuurders leveren in: som van publicatie `wijzigingen[].groepen` waar `groep` = `particuliere-verhuurders`, met minteken bij `actie` `schrappen`. Uitkomst -1. Zij staan niet in `breedte.perGroep` (`extraGroepen`).

## watWeMeten

- 29,9%, 39,5%, jaar 2025, woonlasten inclusief energie na huurtoeslag, grens 40%: `kader.json` subdoelen `overbelasting-lage-inkomens` en `overbelasting-huur-marktprijs`, velden `indicator` en `huidig`. Eenheid procent.
- "Onder 60% van het middelste inkomen": `indicator` (onder 60% van het mediane equivalente inkomen).
- Rond het midden van de EU: publicatie `overbelasting-lage-inkomens.nu` (ongeveer 52 op de schaal 0-100). Het puntgetal staat niet in de tekst.
- Geen politiek streefgetal: `kader.json` `politiekDoel` is `null` bij beide meetellende subdoelen. Toelichting lage inkomens: "Geen politiek doel voor deze indicator gevonden."
- Segment niet vastgesteld, en verschuiving kan het percentage veranderen: `kader.json` `overbelasting-huur-marktprijs.indicator` en de waarschuwing in `.toelichting`.
- Vinden van een huurwoning niet gemeten: `kader.json` `toegang-huurwoning`, rol context, `schaal` null, `huidig.waarde` null. Geen landelijk totaal en geen reeks die meetelt: `huidig.toelichting`.
- Aandeel met een wettelijke maximale huur niet gemeten: `kader.json` `regulering-huurprijs.huidig` waarde null. Toelichting: geen landelijke reeks na de Wet betaalbare huur (1 juli 2024).
- Minder volledig beoordeeld: dezelfde toelichting bij toegang. Omdat het subdoel niet meetelt, is toegang niet via een subdoel gemeten.

Niet overgenomen, omdat de opdracht alleen de meetellende cijfers, het politieke doel en kort wat niet gemeten wordt vraagt: 68,6% huurders, 12,9%, 61,0%, de basislijn 27,9% en 39,5/39,6, en de sprong van 30,1% naar 4,0%.

## watMensenErvaren

Alleen problemen die bij dit subthema horen. P-10 en P-11 hebben `koppeling.subthema` `betaalbaarheid-huur`. P-06 heeft `koppeling.subthema` `dakloosheid-sociale-huur`, maar de toelichting noemt het gat `KL-WON-018` bij betaalbaarheid-huur, en het kader heeft hier het subdoel `toegang-huurwoning`. Daarom staat P-06 erbij. Andere brede problemen van het thema wonen niet.

- P-10: 29,9% en 2025, niet de laagste inkomensgroep: `signalering.json` `P-10.omschrijving`. Telt mee: `koppeling` soort subdoel `overbelasting-lage-inkomens`.
- P-11: 39,5%, segment niet vastgelegd: `P-11.omschrijving`. Telt mee: `koppeling`.
- P-06: 28 maanden corporatie, kop 29 maanden, 9 maanden private huur, alleen wie een woning vond: `P-06.omschrijving` en `omvang`. De partijzin over wachtlijsten is niet overgenomen. Telt niet mee: `koppeling.toelichting` (schaal null). "Geen bruikbare reeks voor alle huur": `kader.json` `toegang-huurwoning.huidig.toelichting`.

## watHetKabinetDoet

Bron, tenzij anders genoemd: `onderzoek/wonen/betaalbaarheid-huur/inventaris.json` `huidigBeleid.omschrijving`. Peildatum van dat bestand: `peildatum` 2026-10-30. Partijnamen en namen van bewindspersonen staan niet in de tekst.

- Wet sinds 1 juli 2024: dezelfde omschrijving (middenhuurregulering). Tot en met 186 punten: `kader.json` `regulering-huurprijs.indicator`.
- 4,1%, 6,1% en 4,4% in 2026: `huidigBeleid.omschrijving` en het citaat in `huidigBeleid.bronnen` (maxima 4,1%, 6,1% en 4,4%). De tekst zegt "in 2026", niet één ingangsdatum voor alle drie: sociaal per 1 juli 2026, middenhuur vanaf 1 januari 2026.
- Gerealiseerde stijging 4,4% in juli 2026: `huidigBeleid.bronnen`, citaat over juli 2026 tegen juli 2025.
- Ongeveer 1,6 miljoen huishoudens: citaat "Circa 1,6 miljoen huishoudens ontvangen huurtoeslag."
- 6,7 miljard euro in 2027: `inventaris.json` maatregel `m-huurtoeslag-afschaffen.omschrijving` ("6,7 mld euro in 2027").
- Geen maximale huur, vanaf 21 jaar, geen servicekosten, plus 7,58 euro per maand: `huidigBeleid.omschrijving`. 7,58 is het bedrag uit de bron, geen afgerond miljoenbedrag.
- Toewijzingsgrens en vaste huurcontracten: dezelfde omschrijving ("passend toewijzen" en "Wet vaste huurcontracten"). Goed verhuurderschap staat niet in die omschrijving en staat daarom niet in de tekst.
- Nog open: tijdelijk contract voor alle studenten en subsidie voor middenhuur: `huidigBeleid.omschrijving` ("tijdelijke contracten voor alle studenten", "objectsubsidie middenhuur 2029-2033"). Het bedrag van de subsidie staat niet in de tekst.
- Vier geschrapte plannen: publicatie `wijzigingen` met `actie` `schrappen`: `m-iah-verplicht`, `m-ovb-investeerders-7`, `m-vermogenstoets-sociale-huur`, `m-wbh-optimalisatie`. De andere ids in `huidigBeleid.maatregelIds` zitten niet in `wijzigingen` en blijven staan.

## maatregelen

Instrument, doelgroep en omvang: publicatie `wijzigingen[].instrument`, gelijk aan `dossier.json` `maatregelen[].instrument` voor dezelfde id. De pagina toont zelf of een maatregel wordt toegevoegd of geschrapt. De tekst beschrijft de maatregel.

- `m-huurtoeslag-normhuur`: toeslag is standaardhuur min inkomensafhankelijke eigen bijdrage, ook boven de liberalisatiegrens, bedragen verschillen per huishoudtype. Wie duurder woont betaalt het verschil zelf: `instrument`.
- `m-passend-toewijzen-grens-verhogen`: grens omhoog, bedrag ontbreekt (`instrument.omvang`).
- `m-wbh-afschaffen`: aanvangshuur vrij bij nieuwe verhuring, ongeveer 144 tot 186 punten. "Ongeveer" omdat de omvang "circa 144 en 186" zegt. Bestaande contracten vallen erbuiten: de omvang gaat over de aanvangshuur bij nieuwe verhuring.
- `m-huurverhoging-loon-inflatie`: maximum is het laagste van cao-loon en inflatie, zonder opslag, alle zittende huurders. Opslag die vervalt: 0,5 procentpunt sociaal en 1 procentpunt midden en vrij (`instrument.omvang`).
- `m-sociale-huur-inflatievolgend`: maximum gelijk aan inflatie, zonder opslag, alleen sociale huur.
- `m-inkomensgrens-sociale-huur-hoger`: iedereen behalve de hoogste 25% (`instrument.omvang`, 75e percentiel).
- `m-woz-cap-loslaten`: maximaal 33% WOZ-punten vervalt. "Een derde" is die 33%.
- `m-huurtoeslag-onzelfstandig`: recht voor kamers en andere onzelfstandige woonruimte. Aantal ontvangers niet gespecificeerd.
- `m-huurverlaging-slecht-label`: huurverhoging 0% tot isolatie is uitgevoerd.
- `m-iah-verplicht` (schrappen): 50 of 100 euro per maand, tot de maximale huur, ongeveer 177 duizend huishoudens in 2024, beoogde ingang 2028. "Ongeveer" en "circa" staan in `instrument.omvang`. "177 duizend" is de afronding van circa 177.000.
- `m-ovb-investeerders-7` (schrappen): tarief van 8% naar 7%.
- `m-vermogenstoets-sociale-huur` (schrappen): alleen nieuwe toewijzing door een corporatie, onder de inkomensgrens, geen onderscheid naar huishoudgrootte. Ongeveer 119 duizend en 237 duizend zijn de afronding van 118.714 en 237.428 euro in 2026. Plafond: WWS-huur en de sociale huurprijsgrens. Het bedrag 932,93 euro staat niet in de tekst.
- `m-wbh-optimalisatie` (schrappen): drie aanpassingen, woning blijft gereguleerd, ongeveer 95 euro per maand (`instrument.omvang`: "circa 95 euro"). Kleine rijksmonumenten. "Geen aftrek meer" is het vervallen van de minpunten voor ontbrekende buitenruimte.

## afwijking

Alleen maatregelen met publicatie `ijkpunt.overeenstemming` = `nee`.

- `m-woz-cap-loslaten`: nadelig effect op de woonlasten: `dossier.json` `scoringen` runs 1, 2 en 3, klasse klein of middel, richting negatief op de twee meetellende subdoelen. Minder regels: `checks.vrijheidRegeldruk.score` 1 in die drie runs. CPB, klein aantal woningen, iets meer huurtoeslag, geen bron die verbetering van betaalbaarheid of aanbod concludeert: publicatie `ijkpunt.toelichting`. Toch toevoegen: publicatie `actie` `toevoegen`.
- `m-ovb-investeerders-7`: ongeveer 140 miljoen euro per jaar: publicatie `budgettair.waarde` 140 (laag 120, hoog 190). Geen effect op de huurgroepen: hun `groepen.netto` is 0. IBO ziet een lager tarief als beter voor het investeringsklimaat, verschil 8 en 7 niet apart doorgerekend: `ijkpunt.toelichting`. Het voorstel doet de verlaging niet: `actie` `schrappen`.
- `m-wbh-optimalisatie`: Raad van State geen opmerkingen, adviseerde het besluit te nemen, geen effectstudie: `ijkpunt.toelichting`. Klein nadelig effect: `dossier.json` runs 1, 2 en 3, klasse klein en richting negatief op beide meetellende subdoelen. Schrappen: publicatie `actie` `schrappen`.

`ijkpunt` `null` bij `m-wbh-afschaffen` en `m-sociale-huur-inflatievolgend`: geen afwijkingstekst. `onbekend` bij isolatie en vermogenstoets: ook geen afwijkingstekst. Dat staat onder zekerheid.

## wieMerktIets

Groepsrichting per maatregel: publicatie `wijzigingen[].groepen[].netto` en `laagsteInkomens`. Bij `actie` `schrappen` keert het teken om. Het groepssaldo van de hoofdgroepen: publicatie `breedte.perGroep`.

Aantallen, afgerond: publicatie `groepen[].aantalPersonen`.

- 2,4 miljoen: 2.443.800 huurders met huurtoeslag.
- 3,7 miljoen: 3.722.300 huurders zonder huurtoeslag.
- 11 miljoen: 11.341.200 eigenaar-bewoners, afgerond op hele miljoenen.
- 290 duizend: 289.000 bewoners van instellingen.
- 33 duizend: 33.000 dakloze mensen.
- 114 duizend: 113.642 overige inwoners.
- 376 duizend: 375.890 particuliere verhuurders.

Beide huurgroepen vooruit, andere hoofdgroepen nul: `breedte.perGroep`. Inleveren op een hogere toewijzingsgrens en volledige woningwaarde: `groepen` van `m-passend-toewijzen-grens-verhogen` en `m-woz-cap-loslaten` (beide huurgroepen netto -1). "Onder meer": niet de volledige lijst.

Laagste inkomens licht vooruit: som van `wijzigingen[].laagsteInkomens` met minteken bij schrappen is +1. "Licht" is die som, geen eurobedrag.

Particuliere verhuurders per saldo achteruit: som -1. Achteruit onder meer door `m-huurverhoging-loon-inflatie` (netto -1) en `m-huurverlaging-slecht-label` (netto -1). Vooruit onder meer door `m-wbh-afschaffen` (netto 1) en `m-woz-cap-loslaten` (netto 1).

Kwetsbaar omdat een armoedecijfer ontbreekt, voorzorg, geen vastgesteld armoedeaandeel: `kader.json` `groepsindeling.particuliereVerhuurders.kwetsbaarOnderbouwing`. Publicatie `groepen` id `particuliere-verhuurders` `kwetsbaar` true.

Corporaties zijn geen groep: `kader.json` `groepsindeling.particuliereVerhuurders.reden` (organisaties zijn geen groep).

## kosten

Eenheid miljoen euro per jaar. Maatschappelijke kosten tellen toeslag en belasting niet: `kader.json` subdoel `netto-budgettaire-last.indicator`. Positief budgettair is een last voor de begroting. Bij schrappen keert het teken van `budgettair.waarde` en van `kosten.waarde` om.

- Isolatie 120, band 40 tot 300, status geschat: publicatie `m-huurverlaging-slecht-label.kosten`.
- Schrappen 5 (band 2 tot 12), 12 (band 5 tot 30) en 2 (band 1 tot 6), alle geschat: `m-iah-verplicht`, `m-vermogenstoets-sociale-huur` en `m-wbh-optimalisatie`, veld `kosten`. De tekst noemt de volgorde 5, 12 en 2.
- Overige wijzigingen maatschappelijke kosten 0: hun veld `kosten.waarde`. Dat zijn toeslag, belasting of een verschuiving van de huur.
- Som 1040: middenwaarden `budgettair.waarde`, minteken bij schrappen, `null` overgeslagen. 1300 (`m-huurtoeslag-onzelfstandig`) min 100 (`m-huurverhoging-loon-inflatie`, waarde -100) min 20 (`m-sociale-huur-inflatievolgend`, waarde -20) min 140 (schrappen van `m-ovb-investeerders-7`, waarde 140). 1300 miljoen is 1,3 miljard.
- Drie keer begroting onbekend: `budgettair` is `null` bij de hogere toewijzingsgrens, de isolatieplicht en de vermogenstoets.
- Geen eigen dekking, twee standaardroutes even zwaar: `dossier.json` maatregel `m-huurtoeslag-onzelfstandig.dekking` ("Geen eigen dekking genoemd; doorrekenen met de twee standaarddekkingen"). Hogere belastingen en lagere uitgaven: de twee standaarddekkingen in dat dossier (lastenverzwaring en uitgavenverlaging). Even zwaar: methodiek H11.7.
- Kosten per huishouden niet herhaald.

## zekerheid

- Rekenbedragen 2021, niet bijgewerkt naar 2026: publicatie `m-huurtoeslag-normhuur.instrument.omvang`.
- Hoogte van de toewijzingsgrens niet vast: `m-passend-toewijzen-grens-verhogen.instrument.omvang`.
- Tot ongeveer 100 miljoen euro extra toeslag: `m-wbh-afschaffen.budgettair` waarde 0, hoog 100.
- Tot ongeveer 20 miljoen euro: `m-woz-cap-loslaten.budgettair` waarde 0, hoog 20.
- Geen ijkpunt vastgelegd: `ijkpunt` `null` bij `m-wbh-afschaffen` en `m-sociale-huur-inflatievolgend`.
- Gezocht, geen conclusie: `ijkpunt.overeenstemming` `onbekend` bij `m-huurverlaging-slecht-label` en `m-vermogenstoets-sociale-huur`.
- Geen procentpunt-daling van de twee aandelen: de publicatie geeft voor het voorstel alleen schaalposities (`aiVoorstel`), geen nieuw percentage in de eenheid van de indicator.

## totstandkoming

- Dossier goedgekeurd: `dossier.json` `status`. Drie normale rondes en één spiegel: `scoringen[].run` nummer 1, 2, 3 (`soort` normaal) en `S` (`soort` spiegel).
- De vierde ronde telt niet als groepsscore: methodiek H11.40. De tekst zegt dat in gewone woorden.
- Rekenmodel koos het voorstel: publicatie `wijzigingen` is die keuze.
- 3 november 2026: publicatie `peildatum` `2026-11-03T09:11:21.107Z`. Methodiekversie 1,11: publicatie `methodiek` `1.11`.
- Beleid 30 oktober 2026: `inventaris.json` `peildatum`.
