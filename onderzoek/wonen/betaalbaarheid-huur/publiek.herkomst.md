# Herkomst publiekstekst betaalbaarheid-huur

Elk getal en elke feitelijke uitspraak hieronder komt uit de genoemde velden. Geen beleidsscore, marge, bewijslabel, percentage bewijs, aantal maatregelen of combinaties, aandeel inwoners, aantal afgevallen combinaties, kosten per huishouden, robuustheid of toevalstreffer. Die toont de pagina zelf, net als de punten in `resultaat.json` `uitsplitsing`. De tekst zegt alleen wat die verdeling in gewone woorden betekent. Geen afbouw: `afbouwJaren` is overal `null`, en de tekst noemt afbouw niet.

Partijnamen staan niet in de tekst. "Middelste inkomen" is de gewone-taalweergave van mediaan. "Een derde" is 33%. "Hoogste 25%" is de gewone-taalweergave van het 75e percentiel. "Punten" zijn het woningwaarderingsstelsel: de tekst legt bij het kabinet uit dat die punten de maximale huur bepalen. "Huur bij de start" is de aanvangshuur. Die jargonwoorden staan niet in de publiekstekst.

7,58 euro per maand uit `huidigBeleid.omschrijving` staat niet in de tekst. De bron noemt een verhoging zonder te zeggen waarvan of voor wie.

## vraag, situatie, kernzin

- Vraag, grens 40% van het inkomen: `onderzoek/wonen/kader.json` subdoelen `overbelasting-lage-inkomens.omschrijving` en `overbelasting-huur-marktprijs.omschrijving`. Geen extra getal.
- Situatie, 39,5% en 2025: `kader.json` `overbelasting-huur-marktprijs.huidig.waarde` en `.jaar`. Zelfde cel in `lib/data/publicatie/wonen-betaalbaarheid-huur.json` en in `onderzoek/wonen/signalering.json` `P-11.omvang.waarde`.
- "Ongunstige kant" en "hoogste percentages in de EU": richting `lager-beter`. `kader.json` toelichting: NL 2025 ligt boven de EU-P90 (39,5 tegen 37,56). Publicatie `nu` is 0. De getallen 37,56 en 0 staan niet in de tekst. "Welk deel van de Nederlandse huur" niet vast: dezelfde indicator en `P-11` (niet als feit dat RENT_MKT de vrije sector is).
- Kernzin, beide huurgroepen vooruit: publicatie `breedte.perGroep`, beide `netto` 2. Oorzaak in het kort (lagere huur, isolatie, toeslag voor kamers): de gedeelde plussen, uitgewerkt onder wie merkt iets. Verhuurders leveren in: som van `wijzigingen[].groepen` voor `particuliere-verhuurders`, minteken bij `schrappen`, uitkomst -1.

## watWeMeten

- 29,9%, 39,5%, jaar 2025, woonlasten inclusief energie na huurtoeslag, grens 40%: `kader.json` subdoelen `overbelasting-lage-inkomens` en `overbelasting-huur-marktprijs`, velden `indicator` en `huidig`.
- "Onder 60% van het middelste inkomen": `indicator`.
- Rond het midden van de EU: publicatie `overbelasting-lage-inkomens.nu` (ongeveer 52 op 0-100). Het puntgetal staat niet in de tekst.
- Geen politiek streefgetal: `politiekDoel` is `null` bij beide meetellende subdoelen.
- Verschuiving kan het percentage veranderen zonder dat dezelfde mensen anders betalen: `overbelasting-huur-marktprijs.indicator` en `.toelichting`. Het segmentvoorbehoud zelf staat in de situatiezin, niet nog eens hier.
- Vinden van een huurwoning niet gemeten: `toegang-huurwoning`, rol context, `huidig.waarde` null. Deel met een wettelijke maximale huur niet gemeten: `regulering-huurprijs.huidig` waarde null. Minder volledig beoordeeld: daardoor telt toegang niet via een subdoel.

## watMensenErvaren

P-10 en P-11 horen bij dit subthema. P-06 hoort bij dakloosheid, maar de toelichting noemt het gat bij betaalbaarheid-huur en het kader heeft hier `toegang-huurwoning`. Daarom staat P-06 erbij.

- P-10: 29,9% en 2025, niet de laagste inkomensgroep: `P-10.omschrijving`. Telt mee: `koppeling` subdoel `overbelasting-lage-inkomens`.
- P-11: 39,5%. Telt mee: `koppeling`. Het segmentvoorbehoud staat in de situatiezin, bron dezelfde `P-11` en de kaderindicator.
- P-06: 28 maanden corporatie, kop 29, 9 maanden private huur, alleen wie een woning vond: `P-06.omschrijving` en `omvang`. De partijzin is niet overgenomen. Telt niet mee: `koppeling.toelichting` en `toegang-huurwoning.huidig.toelichting`.

## watHetKabinetDoet

Bron, tenzij anders genoemd: `inventaris.json` `huidigBeleid.omschrijving`. Peildatum 2026-10-30. Geen partijnamen.

- Wet sinds 1 juli 2024 en tot en met 186 punten: omschrijving en `kader.json` `regulering-huurprijs.indicator`. "Die punten bepalen de maximale huur" is de gewone-taalweergave van dat stelsel.
- 4,1%, 6,1% en 4,4% in 2026: `huidigBeleid.omschrijving` en broncitaat. "In 2026" is niet één ingangsdatum: sociaal per 1 juli 2026, middenhuur vanaf 1 januari 2026.
- Gerealiseerde stijging 4,4% in juli 2026: broncitaat juli 2026 tegen juli 2025.
- Ongeveer 1,6 miljoen huishoudens en 6,7 miljard euro in 2027: citaat huurtoeslag en `m-huurtoeslag-afschaffen.omschrijving`.
- Geen maximale huur, vanaf 21 jaar, geen servicekosten: `huidigBeleid.omschrijving`. De 7,58 euro is weggelaten (zie bovenaan).
- Huurgrens bij toewijzen en vaste contracten: "passend toewijzen" en "Wet vaste huurcontracten".
- Nog open: tijdelijk contract voor alle studenten en subsidie middenhuur. Het subsidiebedrag staat niet in de tekst.
- Vier geschrapte plannen: publicatie `actie` `schrappen`: `m-iah-verplicht`, `m-ovb-investeerders-7`, `m-vermogenstoets-sociale-huur`, `m-wbh-optimalisatie`. De andere ids in `huidigBeleid.maatregelIds` blijven staan.

## maatregelen

Instrument, doelgroep en omvang: publicatie `wijzigingen`, gelijk aan `dossier.json`. De pagina toont toevoegen of schrappen.

- `m-huurtoeslag-normhuur`: standaardhuur min inkomensafhankelijke eigen bijdrage, ook boven de liberalisatiegrens, bedragen per huishoudtype. Wie duurder woont betaalt het verschil zelf.
- `m-passend-toewijzen-grens-verhogen`: grens omhoog bij nieuwe verhuring door een corporatie (`instrument` en `doelgroep`). Bedrag ontbreekt.
- `m-wbh-afschaffen`: aanvangshuur vrij bij nieuwe verhuring, ongeveer 144 tot 186 punten. "Ongeveer" omdat de omvang "circa" zegt. Niet voor bestaande contracten: de tekst zegt dat de vrije starthuur niet voor bestaande contracten geldt.
- `m-huurverhoging-loon-inflatie`: maximum is het laagste van cao-loon en inflatie, zonder opslag, alle zittende huurders. Opslag die vervalt: 0,5 procentpunt sociaal en 1 procentpunt midden en vrij.
- `m-sociale-huur-inflatievolgend`: maximum gelijk aan inflatie, zonder de opslag van 0,5 procentpunt, alleen sociale huur.
- Strengste grens voor de sociale huur: het laagste van cao-loon en inflatie ligt nooit boven de inflatie, dus die grens is minstens even strak als "gelijk aan de inflatie". Beide instrumenten laten de opslag vervallen. De tekst zegt dat in beide kaarten. Het rekenmodel trekt overlap af met de hoogste factor uit de runs (`dossier.json` scoring run 3, factor 0,9 op `overbelasting-lage-inkomens` tussen deze twee; runs 1 en 2 noemen die overlap niet). Dat getal staat niet in de tekst.
- `m-inkomensgrens-sociale-huur-hoger`: iedereen behalve de hoogste 25%.
- `m-woz-cap-loslaten`: maximaal 33% vervalt. "Een derde" is die 33%. "Punten" is het stelsel uit de kabinetszin.
- `m-huurtoeslag-onzelfstandig`: recht voor kamers. Aantal ontvangers niet gespecificeerd.
- `m-huurverlaging-slecht-label`: huurverhoging pas na isolatie, zonder label, termijn of bedrag (`instrument.omvang`). Geen plicht voor alle woningen.
- `m-iah-verplicht` (schrappen): 50 of 100 euro per maand, ongeveer 177 duizend huishoudens in 2024, beoogde ingang 2028.
- `m-ovb-investeerders-7` (schrappen): tarief van 8% naar 7%.
- `m-vermogenstoets-sociale-huur` (schrappen): nieuwe toewijzing, onder de inkomensgrens, dezelfde grenzen voor alle huishoudens. Ongeveer 119 en 237 duizend zijn 118.714 en 237.428 euro in 2026. "Aan vermogen": de grenzen zijn vermogensgrenzen. Plafond: maximale huur en de sociale huurprijsgrens. Het bedrag 932,93 euro staat niet in de tekst.
- `m-wbh-optimalisatie` (schrappen): drie aanpassingen. Voorbeeld circa 95 euro per maand bij 200 in plaats van 186 punten (`instrument.omvang`). De woning blijft gereguleerd.

## afwijking

Alleen maatregelen met publicatie `ijkpunt.overeenstemming` = `nee`.

- `m-woz-cap-loslaten`: woonlasten klein tot middel negatief: `dossier.json` runs 1 en 2 klasse klein op beide meetellende subdoelen, run 3 klein op lage inkomens en middel op huur tegen marktprijs, richting negatief. Centraal Planbureau, klein aantal woningen en iets meer huurtoeslag, geen bron die verbetering van betaalbaarheid of aanbod concludeert: `ijkpunt.toelichting`. Minder regels: `checks.vrijheidRegeldruk.score` 1 in runs 1, 2 en 3. Even zwaar: methodiek H9.9. Toch toevoegen, en dat dit zwaarder weegt dan het nadeel: publicatie `actie` `toevoegen` ondanks die negatieve subdoelen.
- `m-ovb-investeerders-7`: ongeveer 140 miljoen per jaar, afgeleide schatting, geen officiële raming: `inventaris.json` `budgettair.toelichting` en publicatie `budgettair` 140 (laag 120, hoog 190). Geen effect op de huurgroepen: hun `groepen.netto` is 0. IBO, lager tarief beter voor het investeringsklimaat, verschil 8 en 7 niet doorgerekend: `ijkpunt.toelichting`. "Onderzoeksgroep van het Rijk (IBO)" is de gewone-taalweergave. Niet doen: `actie` `schrappen`. Reden: `checks.houdbaarheid.score` -1 in runs 1, 2 en 3, terwijl de meetellende subdoelen 0 of `?` zijn. Even zwaar als klimaat en regeldruk: H9.9. Minder belasting zonder dekking telt negatief: de checktoelichting noemt belastingderving, en `dekking` is de standaarddekking. Belasting is geen maatschappelijke kostenpost: `kosten.waarde` 0 en `kader.json` `netto-budgettaire-last`. Ander gewicht, andere uitkomst: dezelfde waardekeuze, geen aparte berekening.
- `m-wbh-optimalisatie`: Raad van State geen opmerkingen en adviseerde het besluit te nemen, geen effectstudie: `ijkpunt.toelichting`. "Adviseerde invoering" is die zin. Klein nadeel: runs 1, 2 en 3, klasse klein, richting negatief. Extra regels: `checks.vrijheidRegeldruk` -1 in run 1 en 3 (run 2 is 0, mediaan -1). Schrappen: `actie` `schrappen`.

`overeenstemming` `gemengd` bij `m-wbh-afschaffen` en `m-sociale-huur-inflatievolgend`: geen afwijkingstekst, wel de vergelijking onder zekerheid. `onbekend` bij isolatie en vermogenstoets: ook geen afwijkingstekst.

## wieMerktIets

Richting per maatregel: publicatie `wijzigingen[].groepen[].netto`, minteken bij `schrappen`. Saldo hoofdgroepen: `breedte.perGroep`.

Aantallen, afgerond: `groepen[].aantalPersonen`. 2,4 miljoen is 2.443.800. 3,7 miljoen is 3.722.300. 11 miljoen is 11.341.200. 290 duizend is 289.000. 33 duizend is 33.000. 114 duizend is 113.642. 376 duizend is 375.890.

Beide huurgroepen vooruit door lagere huurstijging, geen verhoging tot isolatie, toeslag voor kamers en geen puntenaanpassing: `m-huurverhoging-loon-inflatie`, `m-sociale-huur-inflatievolgend`, `m-huurverlaging-slecht-label` en `m-huurtoeslag-onzelfstandig`, beide huurgroepen netto +1, plus `m-wbh-optimalisatie` netto -1 op de maatregel en dus +1 bij schrappen. Zonder toeslag ook door het schrappen van de extra huurverhoging en de vermogenstoets: `m-iah-verplicht` en `m-vermogenstoets-sociale-huur`, `huur-zonder-huurtoeslag` netto -1 op de maatregel, dus +1 bij schrappen. Bij huurders met toeslag is dat saldo 0. De tekst noemt die twee daarom alleen bij huurders zonder toeslag.

Inleveren bij een hogere huurgrens voor nieuwe corporatiewoningen: `m-passend-toewijzen-grens-verhogen`, beide huurgroepen -1. "Toeslag vergoedt een deel": runtoelichting en `ijkpunt.toelichting` (fiche: maar een deel van de hogere huur wordt vergoed). Volledige woningwaarde: `m-woz-cap-loslaten`, beide huurgroepen -1. De maximale huur kan stijgen waar de grens bindt; de toeslag loopt tot hoogstens 20 miljoen (`budgettair.hoog`). Of de feitelijke huur meestijgt, hangt van de verhuurder af (runtoelichting). De tekst vat dat samen als "huur kan stijgen, toeslag beperkt".

Eigenaar-bewoners per saldo nul: `breedte.perGroep`. De twee posten die elkaar opheffen: `m-huurtoeslag-onzelfstandig` eigenaar -1, en `m-ovb-investeerders-7` eigenaar -1 die bij schrappen +1 wordt. Zij betalen mee aan de toeslag voor kamers: runtoelichting standaarddekking, lastenverzwaring naar draagkracht, vooral eigenaar-bewoners. `dossier.json` `dekking` van die maatregel: geen eigen dekking, twee standaarddekkingen. Dat is een aanname van de methode (H11.7), geen meting. "Dat compenseert het niet doorgaan van de lagere aankoopbelasting": de +1 van het schrappen.

Instellingen, dakloze mensen en de rest blijven op nul: `breedte.perGroep` netto 0. Laagste inkomens licht vooruit: som van `laagsteInkomens` met minteken bij schrappen is +1. "Licht" is die som, geen eurobedrag.

Particuliere verhuurders per saldo achteruit: som -1. Achteruit onder meer door `m-huurverhoging-loon-inflatie` (-1), `m-huurverlaging-slecht-label` (-1) en het schrappen van `m-ovb-investeerders-7` (netto +1 op de maatregel, dus -1 bij schrappen). Vooruit bij `m-wbh-afschaffen` en `m-woz-cap-loslaten` (beide +1). Kwetsbaar omdat een armoedecijfer ontbreekt, voorzorg: `kader.json` `kwetsbaarOnderbouwing`. Corporaties zijn geen groep: `groepsindeling.particuliereVerhuurders.reden`.

## kosten

Eenheid miljoen euro per jaar. Maatschappelijke kosten tellen toeslag en belasting niet. Positief budgettair is een last voor de begroting. Bij schrappen keert het teken om.

- Isolatie 120, band 40 tot 300, geschat: publicatie `m-huurverlaging-slecht-label.kosten`. Circa 220.000 woningen label E, F of G: `inventaris.json` `kosten.toelichting` en broncitaat "ongeveer 220.000 woningen die energielabel EFG hebben". Dat cijfer hoort bij een ander besluit (uitfasering naar label D), niet bij deze maatregel. "Aantal hier niet vast": `instrument.omvang` noemt geen label en geen aantal.
- Schrappen, allemaal geschat: 5 (band 2 tot 12) `m-iah-verplicht`, 12 (band 5 tot 30) `m-vermogenstoets-sociale-huur`, 2 (band 1 tot 6) `m-wbh-optimalisatie`.
- Overige wijzigingen tellen niet mee: hun `kosten.waarde` is 0. Dat zijn toeslag, belasting of een verschuiving van de huur.
- Ongeveer 1 miljard: middenwaarden 1300 min 100 min 20 min 140 = 1040, afgerond. Geen officieel totaal.
- 1,3 miljard kamers, band 1,0 tot 1,6: `m-huurtoeslag-onzelfstandig.budgettair` 1300, laag 1000, hoog 1600. Centraal Planbureau: `ijkpunt.toelichting` van die maatregel.
- Min 100 miljoen: `m-huurverhoging-loon-inflatie.budgettair` -100 (laag -150, hoog -50). "Groter pakket, hier volledig": `inventaris.json` budgettairtoelichting, CPB-raming voor indexatiebeperking plus uitbreiding van het puntenstelsel samen, hier volledig aan de indexatie toegerekend.
- Min 20 miljoen, inschatting, kan overlappen: `m-sociale-huur-inflatievolgend.budgettair` -20 (laag -50, hoog 0). `inventaris.json`: "inschatting onderzoeker", geen CPB-raming per maatregel. Beide maatregelen verlagen de huurstijging in de sociale huur, dus de besparingen kunnen deels dezelfde euro zijn.
- Min 140 miljoen, afgeleid, geen officiële raming, omdat de belastingverlaging niet doorgaat: schrappen van `m-ovb-investeerders-7` (waarde 140, laag 120, hoog 190).
- Band ongeveer 0,6 tot 1,4 miljard: de buitenste combinatie van die vier banden, alsof de posten losstaan. Laag 1000-150-50-190 = 610. Hoog 1600-50-0-120 = 1430. Afgerond op één decimaal miljard. Geen modeluitkomst. Overlap kan de besparing kleiner maken dan die optelling.
- Onbekend: `budgettair` null bij de hogere huurgrens, de isolatie en de vermogenstoets.
- Zonder dekking tellen hogere belastingen en lagere uitgaven allebei: `m-huurtoeslag-onzelfstandig.dekking` en methodiek H11.7.
- De bovengrenzen van ongeveer 100 en 20 miljoen extra toeslag staan onder zekerheid en zitten niet in dit miljard: hun middenwaarde is 0.

## zekerheid

- Rekenbedragen 2021: `m-huurtoeslag-normhuur.instrument.omvang`.
- Hoogte van de huurgrens niet vast: `m-passend-toewijzen-grens-verhogen.instrument.omvang`.
- Tot ongeveer 100 miljoen en tot ongeveer 20 miljoen, bovengrenzen: `m-wbh-afschaffen.budgettair` waarde 0 hoog 100, en `m-woz-cap-loslaten.budgettair` waarde 0 hoog 20. Los van de besparing van 100 en 20 miljoen: dat zijn de andere posten hierboven (`budgettair.waarde` -100 en -20), geen bovengrens.
- Starthuur en inflatievolgende sociale huur vergeleken, uitkomst gemengd: `ijkpunt.json` `overeenstemming` "gemengd" bij `m-wbh-afschaffen` en `m-sociale-huur-inflatievolgend`. Niet `null`.
- Meer aanbod, slechtere betaalbaarheid voor een deel, vrijgeven niet apart doorgerekend, voorstel volgt het aanbod: `ijkpunt.toelichting` van `m-wbh-afschaffen`.
- Minder inkomsten en minder bouw, voorstel volgt de huurder: `ijkpunt.toelichting` van `m-sociale-huur-inflatievolgend` (minder huurinkomsten, minder investeringsruimte; het voorstel volgt de lagere maximale stijging).
- Isolatie en vermogenstoets gezocht, zonder conclusie: `overeenstemming` `onbekend`, geen bronfragmenten.
- Voorsprong grotendeels uit bijeffecten: `resultaat.json` `uitsplitsing` (bijeffecten groter dan meetcijfers en dan kosten). De pagina toont de punten. De tekst noemt ze niet.
- Zwaarst minder regels, zwaarder dan extra regels bij huurstijging en isolatie: `dossier.json` runs 1, 2 en 3, `checks.vrijheidRegeldruk`. Plus bij schrappen van extra huurverhoging, vermogenstoets en puntenaanpassing (score -1 op de maatregel, dus plus bij schrappen) en bij vrije starthuur en volledige woningwaarde (score +1). Min bij de lagere huurstijging en de isolatie (score -1). Het saldo van die controle is groter dan dat van klimaat en van de overheidsfinanciën.
- Klimaat minder, vooral isolatie: `checks.klimaat` mediaan +1 bij `m-huurverlaging-slecht-label` (runs 2, 1 en 1). De andere gewijzigde maatregelen hebben mediaan 0.
- Overheidsfinanciën vallen ongeveer weg: `checks.houdbaarheid`. Toeslag voor kamers -2, lagere huurstijging mediaan +1, schrappen van de belastingverlaging +1 (de maatregel zelf -1). Saldo van de medianen 0.
- Inkomen weegt minder: neveneffecten op uitkomstdoel D1 zijn klein naast de regelcontrole. Het model telt een controle op hetzelfde doel in plaats van een los neveneffect.
- Bij marktprijs blijft de middenwaarde buiten de Europese schaal: publicatie `overbelasting-huur-marktprijs.aiVoorstel.p50` is 0, net als `nu` en `huidigBeleid`. Mee bij de pakketkeuze, niet in de begrensde score: methodiek H11.15. "De twee percentages dalen niet allebei" hoort daarbij: de tekst noemt geen procentpuntdaling, en bij marktprijs laat de middenwaarde die niet zien.
- Inschattingen, geen metingen: de checks en neveneffecten zijn scores van richting en grootte in de runs, geen gemeten procentpunt.

## totstandkoming

- Dossier goedgekeurd: `dossier.json` `status`. Drie rondes zonder herkomst en een vierde met andere bewoordingen: `scoringen[].run` 1, 2 en 3 (`soort` normaal) en `S` (`soort` spiegel). De vierde telt niet als groepsscore: methodiek H11.40.
- Gekozen 3 november 2026: publicatie `peildatum` `2026-11-03T09:11:21.107Z`. Methodiek 1,11: publicatie `methodiek` `1.11`.
- Beleid 30 oktober 2026: `inventaris.json` `peildatum`.
