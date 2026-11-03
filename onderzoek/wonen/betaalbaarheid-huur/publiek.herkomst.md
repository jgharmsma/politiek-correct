# Herkomst publiekstekst betaalbaarheid-huur

Elk getal en elke feitelijke uitspraak hieronder komt uit de genoemde velden. Goedgekeurde maatregelteksten en afwijkingsteksten zijn overgenomen uit `app/proef/wonen-betaalbaarheid-huur/page.tsx` (`PUBLIEK` en `AFWIJKING`), goedgekeurd in `publiek.toets-3.md`, voor zover de maatregel nog in `lib/data/publicatie/wonen-betaalbaarheid-huur.json` veld `wijzigingen` staat. Nieuwe teksten: `m-wbh-afschaffen` en `m-huurverhoging-loon-inflatie`.

Geen beleidsscore, marge, bewijslabel-woord, aantal maatregelen, aantal pakketten, breedtepercentage of kosten per huishouden herhaald. Die toont de pagina zelf.

## vraag, situatie, kernzin

- Vraag: omschrijving subdoelen `overbelasting-lage-inkomens` en `overbelasting-huur-marktprijs` in `onderzoek/wonen/kader.json` (grens 40% van het inkomen). Geen extra getal.
- Situatie, 29,9% en 2025: `kader.json` subdoel `overbelasting-lage-inkomens.huidig.waarde` en `.jaar`. Zelfde cel in `lib/data/publicatie/wonen-betaalbaarheid-huur.json` subdoelen, en in `onderzoek/wonen/signalering.json` probleem `P-10.omvang.waarde`.
- "onder 60% van het middelste inkomen": `kader.json` subdoel `overbelasting-lage-inkomens.indicator` (onder 60% van het mediane equivalente inkomen). "Middelste" is de gewone-taalweergave van mediaan, geen ander getal.
- 39,5%: `kader.json` `overbelasting-huur-marktprijs.huidig.waarde` (2025). Zelfde in publicatie en `P-11`.
- Kernzin, beide huurgroepen vooruit: publicatie `breedte.perGroep`, `huur-met-huurtoeslag.netto` 2 en `huur-zonder-huurtoeslag.netto` 2. Overige hoofdgroepen `netto` 0.
- Kernzin, particuliere verhuurders leveren in: som van publicatie `wijzigingen[].groepen` waar `groep` = `particuliere-verhuurders`, met minteken bij `actie` `schrappen`. Uitkomst -1. Zij staan niet in `breedte.perGroep` (`extraGroepen`).

## watWeMeten

- 29,9%, 39,5%, jaar 2025, definitie woonlasten inclusief energie na huurtoeslag, grens 40%: `kader.json` subdoelen `overbelasting-lage-inkomens` en `overbelasting-huur-marktprijs`, velden `indicator` en `huidig`.
- 68,6% huurder: `kader.json` `overbelasting-lage-inkomens.aandeelHuurders.waarde` (2025).
- Inkomensgrens is niet de laagste inkomensgroep: `kader.json` toelichting bij dat subdoel (60% mediaan is niet het eerste kwintiel, KL-WON-020). Het woord kwintiel staat niet in de publiekstekst.
- Segment marktprijs niet officieel vastgesteld, en verschuiving kan het percentage veranderen zonder dat dezelfde huishoudens veranderen: `kader.json` `overbelasting-huur-marktprijs.indicator` en `.samenstelling.waarschuwing`.
- Geen politiek streefgetal: `kader.json` `politiekDoel` is `null` bij beide meetellende subdoelen. Toelichting lage inkomens: "Geen politiek doel voor deze indicator gevonden."
- Rond het midden van de EU, en bij de hoogste aandelen: publicatie subdoel `overbelasting-lage-inkomens.nu` (rond het midden van de schaal 0-100) en `overbelasting-huur-marktprijs.nu` (0, lage uiteinde, omdat de Nederlandse waarde boven de hoge kant van de EU-schaal ligt). De puntenscores zelf staan niet in de tekst. `kader.json` toelichting marktprijs: NL 2025 ligt boven de hoge kant van de EU-schaal.
- 12,9% en 2025: `kader.json` `overbelasting-huur-gereduceerd.huidig`. Rol `context`, telt niet mee: `kader.json` subthema `betaalbaarheid-huur.tellingMeetellend.nietMeetellend`.
- 61,0%: `kader.json` `overbelasting-huur-gereduceerd.overlapMetLageInkomens.waarde`. Reden context: overlap groter dan de helft (`contextReden`).
- Geen landelijk totaal zoektijd, geen reeks die meetelt: `kader.json` `toegang-huurwoning.huidig.toelichting` en `schaal` null. Rol context.
- 28 maanden corporatie, 9 maanden private huur, 2024, alleen geslaagde verhuizers: `kader.json` `toegang-huurwoning.waarnemingen`. Kop 29 maanden: `waarnemingen` corporatie `afwijkendeKop`. Zelfde feiten in `signalering.json` `P-06`.
- Aandeel gereguleerde huur na 1 juli 2024 niet gevonden: `kader.json` `regulering-huurprijs.huidig.toelichting`. Datum wet: `inventaris.json` `huidigBeleid.omschrijving`.
- Basislijn 27,9% in 2030 en 2035, stop op de laagste gemeten waarde: `kader.json` `overbelasting-lage-inkomens.basislijn`.
- Ongeveer 39,5% in 2030 en 39,6% in 2035: `kader.json` `overbelasting-huur-marktprijs.basislijn` waarden 39,55 en 39,6. "Ongeveer" omdat 39,55 is afgerond naar 39,5.
- 30,1% in 2020 en 4,0% in 2021: `kader.json` `overbelasting-huur-marktprijs.samenstelling.bron.vindplaats`.
- Geen procentpunt-effect van het voorstel op de indicator zelf: de publicatie geeft voor het voorstel alleen schaalposities (`aiVoorstel`), geen nieuw percentage in de eenheid van de indicator. Lage uiteinde marktprijs: publicatie `overbelasting-huur-marktprijs.aiVoorstel` p10 en p50 zijn 0, gelijk aan `huidigBeleid` dat op p10, p50 en p90 ook 0 is. De bovenkant van de band bij het voorstel is `aiVoorstel.p90` (iets boven 0). Het puntgetal staat niet in de tekst.

## watMensenErvaren

Alleen problemen met `klasse` `breed` in `onderzoek/wonen/signalering.json`. Koppeling en of iets meetelt: veld `koppeling` van dat probleem.

- P-01: `omvang.waarde` 30. Beleving, geen toewijzing: `omschrijving`. Telt niet mee: `koppeling.toelichting` (context, schaal null, subthema woningbouw-aanbod).
- P-02: 4,6% en 213.000 en 2%: `omschrijving` en `omvang`. Telt mee bij woningbouw: `koppeling`. De 2% is een politieke markering, niet het optimum: `koppeling.toelichting`.
- P-06: 28, 29 en 9 maanden, alleen wie een woning vond: `omschrijving`. Telt niet mee: `koppeling.toelichting` (schaal null). Verwijzing naar het gat bij dit subthema: dezelfde toelichting (KL-WON-018). De partijzin over wachtlijsten is niet overgenomen.
- P-07: hoge prijzen, huur en koop: `omschrijving` en `koppeling.toelichting`. Koop telt mee bij koopmarkt-starters. Huur-marktprijs telt hier mee. Wie geen woning heeft: KL-WON-018 in die toelichting.
- P-10: 29,9% en 2025, niet de laagste inkomensgroep: `omschrijving`. Telt mee: `koppeling` soort subdoel `overbelasting-lage-inkomens`.
- P-11: 39,5%, segment niet vastgelegd: `omschrijving`. Telt mee: `koppeling`.
- P-12: 21,3%, ongeveer 503.000, 6%, gelijk aan 2024: `omschrijving` en `omvang`. "Ongeveer" bij 503.000 omdat de bron "naar schatting" zegt. Telt mee bij verduurzaming, andere definitie niet opgeteld: `koppeling.toelichting`.
- P-13: ongeveer een kwart koop, bijna de helft huur: `omschrijving`. "Ongeveer" bij het kwart omdat de bron dat zo samenvat. Telt niet mee: `koppeling.toelichting` (context, geen schaal).
- P-14: 33.000 op 1 januari 2024, bijna 27.000 begin 2022, leeftijdsgrens 18 tot 65: `omschrijving`. Telt mee bij dakloosheid: `koppeling`.
- P-19: overal boven 2%, 2,4% Maastricht, 6,4% Den Haag, 19 van 31, krimp Maastricht tot 2041: `omschrijving`. Een partijwens over jongeren in het dorp is niet overgenomen. Telt niet als aparte score: `koppeling.toelichting`. Landelijk tekort is P-02.
- P-24: één op de vijf, 15% in 2021, 14%, 29%, 31%, zelfrapportage: `omschrijving`. Een op de vier meldingen, tweede helft 2024: `omschrijving` en bronnen. Een partijzin is niet overgenomen. Telt niet mee: `koppeling.toelichting`. De klasse breed komt uit de enquête, niet uit de meldpunten: dezelfde toelichting.
- P-26: 7% en 26%, ongeveer een derde, som 99 door afronding: `omschrijving` en `koppeling.toelichting`. Telt niet mee, context, alle bewoners: die toelichting.

## watHetKabinetDoet

Bron, tenzij anders genoemd: `onderzoek/wonen/betaalbaarheid-huur/inventaris.json` veld `huidigBeleid.omschrijving`, peildatum van dat bestand `peildatum` 2026-10-30. Partijnamen, de naam van het kabinet en de naam van de minister zijn weggelaten.

- Wet sinds 1 juli 2024, punten tot en met 186, evaluatie 2027: `huidigBeleid.omschrijving`.
- 4,1%, 6,1%, 4,4% en de samenstelling (inflatie over drie jaar plus 0,5, cao-loon plus 1, laagste van inflatie en cao-loon plus 1): dezelfde omschrijving. Citaat in `huidigBeleid.bronnen` (maxima 4,1%, 6,1% en 4,4%).
- Gerealiseerde huurstijging 4,4% in juli 2026: `huidigBeleid.bronnen` citaat over juli 2026.
- Ongeveer 1,6 miljoen huishoudens: citaat "Circa 1,6 miljoen huishoudens ontvangen huurtoeslag." "Ongeveer" dekt "circa".
- 6,7 miljard euro in 2027: `inventaris.json` maatregel `m-huurtoeslag-afschaffen.omschrijving` ("6,7 mld euro in 2027") en de budgettaire toelichting daarbij (6,7 mld in 2027).
- Geen maximale huurgrens, vanaf 21 jaar, geen servicekosten, plus 7,58 euro per maand: `huidigBeleid.omschrijving`.
- Passend toewijzen, vaste contracten, goed verhuurderschap: dezelfde omschrijving.
- Aangekondigde plannen (puntenstelsel 2027, studentencontract, verlengde nieuwbouwopslag, 8% naar 7% per 2027, objectsubsidie, borging vanaf 2028, verplichte extra huurverhoging en vermogenstoets beoogd 2028): `huidigBeleid.omschrijving` en `huidigBeleid.maatregelIds`.
- Subsidie 100 miljoen euro per jaar, 2029 tot en met 2033: `inventaris.md` paragraaf 1 en de tabelrij `m-objectsubsidie-middenhuur` (budgettair 100). Het jaarbereik staat in `huidigBeleid.omschrijving` als "objectsubsidie middenhuur 2029-2033".
- Vier plannen geschrapt, de rest blijft: publicatie `wijzigingen` met `actie` `schrappen` zijn `m-iah-verplicht`, `m-ovb-investeerders-7`, `m-vermogenstoets-sociale-huur` en `m-wbh-optimalisatie`. De andere ids in `huidigBeleid.maatregelIds` zitten niet in `wijzigingen` en blijven dus staan. `resultaat.json` `voorstel.geschrapt` bevestigt dezelfde vier.
- Onzeker: maximum per 1 juli 2027 en huurtoeslagparameters 2027 niet bekendgemaakt. Motie om het ontwerpbesluit in te trekken, kabinet zet door: `huidigBeleid.omschrijving`. De namen van de indieners staan niet in de publiekstekst.

## maatregelen

Instrument, doelgroep en omvang: publicatie `wijzigingen[].instrument`, gelijk aan `dossier.json` `maatregelen[].instrument` voor dezelfde id. Teksten die al goedgekeurd waren, zijn letterlijk uit `page.tsx` `PUBLIEK` overgenomen.

- `m-huurtoeslag-normhuur`: toeslag is standaardhuur min inkomensafhankelijke eigen bijdrage, ook boven de liberalisatiegrens, bedragen verschillen per huishoudtype. Wie duurder woont betaalt het verschil zelf: instrument plus de goedgekeurde tekst. Geen eurobedragen uit 2021 in de kaart gezet.
- `m-passend-toewijzen-grens-verhogen`: grens omhoog, bedrag ontbreekt (`instrument.omvang`: "Niet scorebaar zonder gekwantificeerde verhoging").
- `m-wbh-afschaffen` (nieuw): aanvangshuur vrij bij nieuwe verhuring, ongeveer 144 tot 186 punten. "Ongeveer" omdat de omvang "circa 144 en 186" zegt. Bestaande contracten: doelgroep en instrument noemen nieuwe verhuring en aanvangshuur.
- `m-huurverhoging-loon-inflatie` (nieuw): maximum is het laagste van cao-loon en inflatie, zonder opslag, alle zittende huurders, sociaal, midden en vrij. Opslag die vervalt: 0,5 procentpunt sociaal en 1 procentpunt midden en vrij (`instrument.omvang`). De huidige opslagen staan ook in `inventaris.json` `huidigBeleid.omschrijving`.
- `m-sociale-huur-inflatievolgend`: maximum gelijk aan inflatie, zonder opslag, alleen sociale huur.
- `m-inkomensgrens-sociale-huur-hoger`: iedereen behalve de hoogste 25%. Dat is de gewone-taalweergave van "75e percentiel" in `instrument.omvang`. Het woord percentiel staat niet in de publiekstekst.
- `m-woz-cap-loslaten`: hoogstens een derde van de punten. Instrument: maximaal 33% WOZ-punten vervalt. "Een derde" is de goedgekeurde afronding van 33%.
- `m-huurtoeslag-onzelfstandig`: recht voor kamers en andere onzelfstandige woonruimte. Aantal ontvangers niet gespecificeerd (`instrument.omvang`).
- `m-huurverlaging-slecht-label`: huurverhoging 0% tot isolatie is uitgevoerd. Geen label of termijn (`instrument.omvang`).
- `m-iah-verplicht` (schrappen): 50 of 100 euro per maand, tot de maximale huur, ongeveer 177.000 huishoudens in 2024, beoogde ingang 2028. "Ongeveer" en "circa" staan in `instrument.omvang`.
- `m-ovb-investeerders-7` (schrappen): tarief van 8% naar 7%.
- `m-vermogenstoets-sociale-huur` (schrappen): alleen nieuwe toewijzing door een corporatie, onder de inkomensgrens. Ongeveer 119.000 en 237.000 zijn de afronding van 118.714 en 237.428 euro in 2026 (`instrument.omvang`). Twee plafonds: WWS-huur en de sociale huurprijsgrens. Geen onderscheid naar huishoudgrootte: "geen onderscheid tussen een- en meerpersoonshuishoudens". Het bedrag 932,93 euro staat niet in de kaart. De goedgekeurde tekst noemt de plafonds zonder dat eurobedrag.
- `m-wbh-optimalisatie` (schrappen): drie aanpassingen, woning blijft gereguleerd, ongeveer 95 euro per maand in het voorbeeld (`instrument.omvang`: "circa 95 euro"). Kleine rijksmonumenten. Geen vijf minpunten in de kaart herhaald. De goedgekeurde tekst zegt "geen aftrek meer".

## afwijking

Alleen maatregelen met publicatie `ijkpunt.overeenstemming` = `nee`: `m-woz-cap-loslaten`, `m-ovb-investeerders-7`, `m-wbh-optimalisatie`. Teksten letterlijk uit `page.tsx` `AFWIJKING`.

- Klein nadelig woonlasteffect en minder regels bij het loslaten van de woningwaardegrens: `dossier.json` `scoringen` run 2, maatregel `m-woz-cap-loslaten`, effecten klasse klein en richting negatief op beide meetellende subdoelen. De toets `publiek.toets-3.md` legde de drie normale runs vast als klein/klein/klein en klein/klein/middel, en vrijheid/regeldruk +1/+1/+1. Het dossier is daarna niet opnieuw gescoord. CPB: klein aantal woningen, beperkte extra huurtoeslag, geen bron die verbetering van betaalbaarheid of aanbod concludeert: publicatie `ijkpunt.toelichting`.
- Ongeveer 140 miljoen: publicatie `wijzigingen` id `m-ovb-investeerders-7` `budgettair.waarde` 140 (laag 120, hoog 190). "Ongeveer" omdat het een midden met band is. Weinig effect op huurders: groepsscores huurders 0 op deze maatregel. IBO ziet een lager tarief als beter investeringsklimaat, verschil 8 en 7 niet apart doorgerekend: `ijkpunt.toelichting`.
- Raad van State geen opmerkingen, geen effectstudie. Kleine nadelige woonlasten en extra regels, daarom schrappen: `ijkpunt.toelichting` en de goedgekeurde afwijkingstekst.

`ijkpunt` `null` bij `m-wbh-afschaffen` en `m-sociale-huur-inflatievolgend`: geen afwijkingstekst. `onbekend` bij isolatie en vermogenstoets: ook geen afwijkingstekst. Dat staat onder zekerheid.

## wieMerktIets

Groepsrichting per maatregel: publicatie `wijzigingen[].groepen[].netto` en `laagsteInkomens`. Bij `actie` `schrappen` keert het teken om, dezelfde regel als in de proefpagina. Het gepubliceerde groepssaldo van de hoofdgroepen is begrensd: `resultaat.json` en publicatie `breedte.perGroep`.

- Beide huurgroepen vooruit, andere hoofdgroepen nul: `breedte.perGroep`.
- Zelfde hoogste stap: beide `netto` 2. Dat is de bovengrens die het rekenmodel op het groepssaldo zet (`lib/rekenmodel/subthema.ts`, functie `groepsVerschil`, begrensd op -2 tot 2). De tekst noemt het getal 2 niet.
- Vaker een plus bij huurders zonder huurtoeslag: de losse plussen en minnen in `wijzigingen`, na omkering bij schrappen. Niet als nieuw puntensaldo gepresenteerd naast `breedte`.
- Hogere toewijzingsgrens, volledige woningwaarde, einde maximale beginhuur middensegment: groepsscores van `m-passend-toewijzen-grens-verhogen`, `m-woz-cap-loslaten` en `m-wbh-afschaffen`.
- Hogere inkomensgrens, min voor huurtoeslag en dakloze mensen, plus voor huurders zonder toeslag: `m-inkomensgrens-sociale-huur-hoger.groepen`. "Minder bereikbaar voor lage inkomens": publicatie `ijkpunt.toelichting` van die maatregel.
- Particuliere verhuurders per saldo achteruit: som van hun groepsrichtingen is -1 (zie kernzin). De plussen en minnen per maatregel staan in `groepen` van `m-huurverhoging-loon-inflatie`, `m-huurverlaging-slecht-label`, `m-ovb-investeerders-7`, `m-wbh-optimalisatie`, `m-wbh-afschaffen`, `m-woz-cap-loslaten` en `m-huurtoeslag-onzelfstandig`.
- Kwetsbaar omdat een armoedecijfer ontbreekt, voorzorg, geen vastgesteld armoedeaandeel: `kader.json` `groepsindeling.kwetsbaarCriterium` en `particuliereVerhuurders.kwetsbaarOnderbouwing`. Publicatie `groepen` id `particuliere-verhuurders` `kwetsbaar` true.
- Corporaties zijn geen groep: `kader.json` `groepsindeling` toelichting bij de extra indeling (organisaties zijn geen groep).
- Eigenaar-bewoners: min op `m-huurtoeslag-onzelfstandig`, plus door het schrappen van `m-ovb-investeerders-7` (die maatregel heeft voor hen netto -1). Saldo in `breedte` is 0.
- Dakloze mensen: plus op kamers, min op de inkomensgrens. Saldo in `breedte` is 0.
- Laagste inkomens licht vooruit: som van `wijzigingen[].laagsteInkomens` met minteken bij schrappen is +1. Vier minnen bij toevoegen: passend toewijzen, middenhuurregels afschaffen, hogere inkomensgrens, woningwaarde. "Licht" omdat de som +1 is, niet een eurobedrag.
- Negen pakketten: publicatie `uitgesloten` 9. Acht keer particuliere verhuurders, één keer dakloze mensen: `resultaat.json` `uitgesloten[].reden`. Het woord "sterk" staat in die reden.

## kosten

Eenheid miljoen euro per jaar. Positief budgettair is een last voor de begroting: `inventaris.md` paragraaf kosten (positief = kost geld). Maatschappelijke kosten tellen toeslag en belasting niet: `kader.json` subdoel `netto-budgettaire-last.indicator` en methodiek 4.4.

- Isolatie 120, band 40 tot 300, status geschat: publicatie `wijzigingen` `m-huurverlaging-slecht-label.kosten` en `kostenStatus`.
- Schrappen ongeveer 5 (2 tot 12), 12 (5 tot 30) en 2 (1 tot 6), alle geschat: `m-iah-verplicht`, `m-vermogenstoets-sociale-huur`, `m-wbh-optimalisatie`, veld `kosten`. "Ongeveer" omdat het middenwaarden met band zijn.
- Overige wijzigingen maatschappelijke kosten 0: hun veld `kosten.waarde`.
- Kosten per huishouden niet herhaald: publicatie `kostenPerHuishouden` toont de pagina.
- Som 1.040: middenwaarden `budgettair.waarde`, minteken bij schrappen, `null` overgeslagen. 1.300 (`m-huurtoeslag-onzelfstandig`) min 100 (`m-huurverhoging-loon-inflatie`, waarde -100, dus 100 minder uitgaven) min 20 (`m-sociale-huur-inflatievolgend`, waarde -20) min 140 (schrappen van `m-ovb-investeerders-7`, waarde 140). Banden: 1.000 tot 1.600, 50 tot 150 (het minteken van -150 tot -50 omgekeerd als besparing), 0 tot 50, 120 tot 190.
- Drie keer begroting onbekend: `budgettair` is `null` bij passend toewijzen, isolatie en de vermogenstoets.
- Band tot 100 miljoen bij afschaffen middenhuurregels: `m-wbh-afschaffen.budgettair.hoog` 100, waarde 0.
- Band tot 20 miljoen bij de woningwaarde: `m-woz-cap-loslaten.budgettair.hoog` 20, waarde 0.
- Geen eigen dekking bij huurtoeslag voor kamers, twee standaardroutes: `dossier.json` maatregel `m-huurtoeslag-onzelfstandig.dekking` ("Geen eigen dekking genoemd; doorrekenen met de twee standaarddekkingen"). Hogere belastingen en lagere uitgaven: methodiek H11.7, de twee standaarddekkingen. Geen eurobedrag per persoon voor die dekking in de publicatie.

## zekerheid

- Aandeel 0: publicatie `bewijs.aandeelGekwantificeerd`. Voorlopige score bij dat aandeel: methodiek 4.3 (label zwak, het woord zwak staat niet in de tekst omdat de pagina het label toont).
- Verschil aantoonbaar: publicatie `verschilAantoonbaar` true. Extra controle beter dan huidig beleid: `controle.voorzichtig` en `controle.verwacht` zijn beide positief in publicatie en `resultaat.json`. De puntwaarden staan niet in de tekst.
- Drie varianten beter, minstens de helft gelijk: publicatie `gevoeligheid`. Alle drie `beter` true. `overlap` 0,6428571428571429, 0,5 en 0,6875. De laagste is de helft. `robuust` true.
- Zoektijd en segment: zie watWeMeten.
- Geen ijkpunt vastgelegd: `ijkpunt` `null` bij `m-wbh-afschaffen` en `m-sociale-huur-inflatievolgend`.
- Gezocht, geen conclusie: `ijkpunt.overeenstemming` `onbekend` bij `m-huurverlaging-slecht-label` en `m-vermogenstoets-sociale-huur`, met `toelichting`.
- Rekenbedragen 2021, niet bijgewerkt naar 2026: publicatie `m-huurtoeslag-normhuur.instrument.omvang` en `ijkpunt.toelichting`.
- Hoogte van de toewijzingsgrens niet vast: `m-passend-toewijzen-grens-verhogen.instrument.omvang`.
- Geen afbouw: publicatie `wijzigingen[].afbouwJaren` overal `null`. `resultaat.json` `voorstel.afgebouwd` is een lege lijst.

## totstandkoming

- Dossier goedgekeurd: `dossier.json` `status`. Drie normale rondes en één spiegel: `dossier.json` `scoringen[].run.soort` en `nummer` 1, 2, 3 en `S`.
- Spiegel telt niet als groepsscore: methodiek H11.40. De tekst zegt dat in gewone woorden.
- Toetser keurde goed: `dossier.toets-3.md` oordeel goedgekeurd.
- Rekenmodel koos het voorstel: `resultaat.json` `voorstel`, overgenomen in publicatie `wijzigingen`.
- Berekening 3 november 2026: publicatie `peildatum` `2026-11-03T09:11:21.107Z`. Methodiek `1.11`: publicatie `methodiek`.
- Beleid peildatum 30 oktober 2026: `inventaris.json` `peildatum`.

## Niet in de tekst gezet

- Beleidsscore, band daarvan, bewijslabel-woord, `nuEuropa`, aantal maatregelen (42), aantal pakketten (312), breedte-percentages en kosten per huishouden: de pagina haalt die uit de publicatie.
- Partijnamen en de namen van bewindspersonen.
- Het woord percentiel en het woord doelbereik.
- Eurobedragen van de normhuurparameters uit 2021, omdat die niet de bedragen van 2026 zijn.
- Een procentpunt-effect van het voorstel op 29,9% of 39,5%. Dat percentage staat niet in de publicatie.
