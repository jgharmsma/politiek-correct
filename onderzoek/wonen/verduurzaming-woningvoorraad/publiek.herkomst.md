# Herkomst publiekstekst verduurzaming-woningvoorraad

Elk getal en elke feitelijke uitspraak in `publiek.json` staat hieronder, met bestand en veld. Afrondingen zijn gemarkeerd. Groepsrichtingen van het hele pakket zijn de som van `wijzigingen[].groepen` en `laagsteInkomens`, met omgekeerd teken bij `actie: schrappen`. Die som komt voor de zes hoofdgroepen overeen met `resultaat.json` `breedte.perGroep`. Particuliere verhuurders en de laagste inkomens staan niet als pakketsom in `resultaat.json`. Die twee sommen zijn hier uit de maatregelregels gerekend.

Niet herhaald, omdat de pagina ze zelf toont: beleidsscore, marge, bewijslabel, aantal maatregelen, aantal pakketten, breedte in procenten, kosten per huishouden.

## Vraag, situatie, kernzin

- Vraag: vrije formulering van de twee meetellende subdoelen en het kostensubdoel. Geen getal. `kader.json` `subthemas[id=verduurzaming-woningvoorraad].subdoelen` `warm-wonen-lage-inkomens` en `uitstoot-huishoudens`, plus `maatschappelijke-kosten`.
- 21,3 procent, 2025, mensen onder 60 procent van het middelste inkomen: `kader.json` zelfde subthema, subdoel `warm-wonen-lage-inkomens`, veld `huidig.waarde` 21.3 en `huidig.jaar` 2025. Ook `lib/data/publicatie/wonen-verduurzaming-woningvoorraad.json` `subdoelen[id=warm-wonen-lage-inkomens].huidig`. "Middelste inkomen" is de mediaan uit `indicator`.
- 11,8 megaton, 2025: `kader.json` subdoel `uitstoot-huishoudens`, `huidig.waarde` 11.8, `huidig.jaar` 2025. Voorlopig: `huidig.bron.vindplaats` en kennislacune `KL-WON-1203`.
- Eigenaar-bewoners en huurders met huurtoeslag het meest vooruit, huurders zonder toeslag minder, particuliere verhuurders achteruit, verlies van de isolatiesubsidie: zie "Wie merkt iets".

## Wat we meten

- Twee cijfers tellen mee: `kader.json` `warm-wonen-lage-inkomens.rol` = verdeling en `uitstoot-huishoudens.rol` = doel. De overige subdoelen hebben `rol` context, vrijheid of kosten.
- Zelfrapportage, geen oorzaken, geen intensiteit of frequentie: `kader.json` `warm-wonen-lage-inkomens.richtingOnderbouwing.aanvullend` (citaten WON-1207) en `toelichting`.
- Niet alle energiearmoede, niet het eerste kwintiel: zelfde `toelichting` ("21,3 procent is het aandeel personen onder 60 procent van de mediaan, niet alle energiearmoede" en "60 procent van de mediaan is niet het eerste kwintiel").
- Wet noemt energiearmoede, niet deze meting: `richtingOnderbouwing.bron` (Energiewet) en `toelichting` ("De wet noemt ilc_mdes01 niet"). `politiekDoel` is null.
- Megaton = miljoen ton: `kader.json` kennislacune `KL-WON-1204` ("Een miljard kg is een megaton").
- Definitief cijfer februari 2027: `KL-WON-1203`.
- Vooral aardgas, stroom en stadswarmte zitten er niet in: `uitstoot-huishoudens.richtingOnderbouwing.toelichting`.
- Doel 2050 noemt deze reeks niet: `richtingOnderbouwing` bronnen WON-1216 (gebouwenvoorraad) en WON-1217 (nationale netto-uitstoot). `politiekDoel` null. Sectordoel 13,2 hoort niet bij deze reeks: `uitstoot-huishoudens.toelichting` ("Het sectordoel van 13,2 megaton hoort bij de bredere gebouwde omgeving").
- 11,1 megaton in 2030, band 9,2 tot 13,1, aanname evenredig met aardgas, geen officiële rekenwaarde voor 2035: `uitstoot-huishoudens.basislijn` `2030.waarde` 11.1, `laag` 9.2, `hoog` 13.1, `methode` prognose-verandering, en `2035` (geen KEV-rekenwaarde, midden begrensd). Ook `KL-WON-1202`.
- 16,3 megaton, 2025, voorlopig, niet weergcorrigeerd: subdoel `uitstoot-gebouwde-omgeving.huidig` en aanvullend citaat WON-1215.
- Sectordoel 13,2 megaton in 2030: `politiekDoel.waarde` 13.2. Vaststellende brief niet geopend: `politiekDoel.bron.vindplaats` ("soort blijft leeg"). `politiekDoel.soort` is null.
- Waarschijnlijk niet gehaald, kans ongeveer 25 procent: `politiekDoel.toelichting` en `basislijn.aanvullend` ("Kans circa 25 procent"). "Ongeveer" omdat de bron "circa" zegt.
- Basispad 2030: 14,3 megaton, band 11,7 tot 16,6: `basislijn.2030`.
- 11,8 van 16,3, daarom context: `uitstoot-gebouwde-omgeving.toelichting` ("11,8 van 16,3 is 72 procent" en H11.33). De tekst noemt 11,8 en 16,3, niet het afgeleide percentage 72.
- Minder dan 14 procent in 2024, 25 procent in 2010, geen puntwaarde: subdoel `efg-labels.huidig` en `toelichting`. `huidig.waarde` is null.
- Ruim 5 miljoen van bijna 8,3 miljoen, 61 procent, 3,2 miljoen zonder label: `efg-labels.toelichting`. "Ongeveer 3,2 miljoen" omdat de bron "3,2 miljoen" al afrondt.
- Label is een middel en telt niet mee: `efg-labels.rol` context, `richting` null, `toelichting` (H11.24).
- Geen eurobedrag voor administratieve lasten: subdoel `administratieve-lasten-verduurzaming.huidig.waarde` null en `toelichting`. "Bij dezelfde energieprestatie" vervangt het woord doelbereik uit de kaderomschrijving. Dat woord staat niet in de publiekstekst.
- Kwart bij koop, bijna de helft bij huur, 2024: subdoel `niet-aangenaam-koel.huidig` en `richtingOnderbouwing.bron`.
- 40 tot 50 procent van de huurders: `richtingOnderbouwing.aanvullend` ("Dus voor 40% tot 50% van de huurders is dat niet het geval"). Geen landelijk totaal: `huidig.waarde` null.
- Vocht 20 procent in 2024, 15 procent in 2021: subdoel `vocht-schimmel-klachten.huidig.waarde` 20, jaar 2024, en `richtingOnderbouwing.aanvullend` (tabel 15 en 20).
- 14 procent eigenaren (2021: 10), 29 procent corporatie (2021: 24), 31 procent privaat (2021: 23): zelfde `aanvullend`. De publiekstekst noemt de 2021-cijfers per groep niet, alleen het totaal van 15 procent. Geen bouwkundige keuring: `richtingOnderbouwing.bron.vindplaats`.
- Koelte en vocht tellen niet mee: beide `rol` context, `schaal` null.
- Toerekening warmtepomp en warmtenet, productiedeel eenmaal als neveneffect, geen megaton in de KEV, niet nog eens bij klimaat: `kader.json` `toerekenregel.bindend` en `nietIngevuld`.

## Wat mensen ervaren

De probleemteksten volgen `onderzoek/wonen/signalering.json` `problemen[]`. Partijnamen uit die omschrijvingen zijn weggelaten (methodiek 6.4). Koppeling en of iets meetelt: veld `koppeling`, gecheckt tegen `kader.json` versie 6. De signaleringstekst zegt bij P-13 en P-24 nog dat de indicator niet in kader versie 5 staat. In kader versie 6 staan ze wel, als context. De publiekstekst volgt kader versie 6.

- P-12: `omschrijving`, `omvang.waarde` 21.3, bronnen WON-SIG-011 (503 duizend, 6 procent, 1.295 en 967 euro, steden en regio's). Koppeling `subdoel` `warm-wonen-lage-inkomens`, `toelichting` (TNO niet optellen).
- P-13: `omschrijving`. Koppeling `niet-aangenaam-koel`. Telt niet mee: kader `rol` context.
- P-24: `omschrijving` (20 procent via "één op de vijf", 15, 14, 29, 31, één op de vier meldingen). Koppeling `vocht-schimmel-klachten`. "Andere meting van slechte woningen" is `zware-woondeprivatie` in de koppelingstoelichting. Partijzin uit de omschrijving is weggelaten.
- P-27: `omschrijving` en `klasse` signaal. "Eén partij" vervangt de partijnaam. Koppeling `kennislacune` `KL-WON-1218`. Vrijheidscheck per maatregel: die toelichting ("D5 blijft de vrijheidscheck").
- P-01: `omschrijving`, `omvang.waarde` 30. Koppeling `subthema` woningbouw-aanbod. Telt hier niet mee.
- P-02: `omschrijving` (4,6 procent, 213.000, 2 procent, 100.000, 89.400, 2034). Koppeling woningbouw-aanbod.
- P-06: `omschrijving` (28 maanden, 29 maanden, negen maanden). De partijzin over wachtlijsten is weggelaten. Koppeling dakloosheid-sociale-huur.
- P-07: `omschrijving`. Koppeling koopmarkt-starters, toelichting noemt ook betaalbaarheid-huur.
- P-10: `omschrijving` (29,9 procent, 2025, 40 procent, 60 procent van de mediaan, niet het eerste kwintiel). Koppeling betaalbaarheid-huur.
- P-11: `omschrijving` (39,5 procent, RENT_MKT, segment niet vastgelegd). Koppeling betaalbaarheid-huur.
- P-14: `omschrijving` (33 duizend, 1 januari 2024, bijna 27 duizend begin 2022, leeftijdsgrenzen). Koppeling dakloosheid-sociale-huur. "Op nul": `resultaat.json` `breedte.perGroep` groep `dak-en-thuisloos` `netto` 0. "Niet ieder individu": methodiek H10, ook de paginatekst. Geen extra getal.
- P-19: `omschrijving` (2 procent, 2,4 Maastricht, 6,4 Den Haag, 19 van 31, krimp Maastricht tot 2041). De partijzin is weggelaten. Koppeling woningbouw-aanbod, rol context in die toelichting.
- P-26: `omschrijving` (7, 26, 66, 100 procent, ongeveer een derde). Koppeling dakloosheid-sociale-huur, context, telt niet mee. "Niet alleen sociale huur": die toelichting.

## Wat het kabinet doet

Peildatum 31 oktober 2026: `inventaris.json` `peildatum` "2026-10-31" en `kader.omschrijving`.

- ISDE, vrijwillig, voorzieningen zonder zonnepanelen, 499 miljoen in 2027, 523 in 2025, 347 in 2030, geen budget 2035: `dossier.json` maatregel `m-isde` `instrument` en `looptijd`. "Ongeveer" omdat de omvang de tabel afrondt (522.586 en 346.991 staan in de herkomstcitaten van die maatregel).
- Leningen, doelgroep laag of middeninkomen en verenigingen van eigenaren: `m-warmtefonds.instrument`.
- Ongeveer 48 miljoen kas en ongeveer 24 miljoen maatschappelijke kosten: `m-warmtefonds.budgettair.waarde` 48.0295 en `kosten.waarde` 24.015, `kostenStatus` geschat. "Ongeveer" is de afronding. Splitsing gift en hoofdsom onbekend: `instrument.omvang`.
- Subsidie verenigingen van eigenaren en private verhuurders, maximum 15.000 euro: `m-svve` en `m-svoh` in `dossier.json`. 15.000: `inventaris.json` maatregel SVOH, citaat "maximaal € 15.000".
- Aparte afwikkeling al toegekende subsidies en nieuwe openstelling 1 oktober 2026: `m-sah` en `m-sah-warmteprojecten`. Datum: `inventaris.json` omschrijving SAH-warmteprojecten ("Openstelling 1 oktober 2026").
- Groningen ongeveer 145 miljoen, geschat: `m-groningen-isolatie.kosten.waarde` 145.46, `kostenStatus` geschat.
- 135 miljoen van 2029 tot en met 2035, hele programma: `m-nplv.instrument.omvang`.
- Kleinere posten (warmteplannen, ontzorging, bundelen renovatie): `m-nplw`, `m-ontzorgen-vve`, `m-renovatieversneller`, `m-energiehuis-scf`, `m-nip-soorten`, `m-nip-rest`. Geen extra bedragen in de tekst.
- Lokale isolatie 0 in 2030, 467 miljoen in 2025, planbureau 475 miljoen: `inventaris.json` maatregel NIP-lokaal, omschrijving en kostentoelichting.
- Energiearmoede gemeenten 0 in 2030, 45 miljoen in 2026 en 2027, 5 miljoen in 2028, daarna 0: `inventaris.json` die maatregel, omschrijving.
- Hybride norm vanaf 2029, uitzondering warmtenet, nog geen besluit: `dossier.json` `m-hybride-norm.instrument` en `ijkpunt.json` maatregel `m-hybride-norm` `toelichting` (aangekondigd 7 oktober 2026, peildatum geen besluit).
- Ontwerpbesluit label D per 1 januari 2029, in voorhang: `inventaris.json` maatregel labelnorm, omschrijving.
- Labels C en D in 2040, nog geen investeringsbedrag in het ontwerpbesluit: zelfde omschrijving ("Coalitie: labels C en D per 2040 uitfaseren. Dat latere doel heeft in het ontwerpbesluit nog geen investeringsbedrag.") en citaat "labels C en D per 2040".
- Meer en minder punten in de huurregels: `dossier.json` `m-wws-energielabel.instrument`.
- Einde saldering, derving tot en met 2026, horizon 819 miljoen, band 684 tot 847, kosten 0: `m-saldering-einde` `budgettair` -819, laag -847, hoog -684, `kosten.waarde` 0, `instrument.omvang`. De tekst noemt de absolute bedragen. Overdracht: `inventaris.json` toelichting bij deze maatregel en methodiek 4.4, ook `kostenStatus` bron met waarde 0.
- EPBD-tranche en overnameprijs onbekend, blijven staan: `dossier.json` `kostenOnbekend` bevat `m-epbd-tranches` en `m-warmtenet-overname`. `resultaat.json` `waarschuwingen` ("Kosten onbekend, stand vast op huidig beleid") en `voorstel.maatregelIds` bevat beide. `buitenBeoordeling` is leeg.

## Maatregelen

Kaartnamen zonder partij. De partij staat alleen in `dossier.json` `naam` en `herkomst`, niet in de publiekstekst.

### m-sp-isolatie

- Instrument, 1,5 miljoen, huur en koop, 2027 tot en met 2030, geen eurobedrag, niet wie betaalt: `dossier.json` `instrument`.
- 257 miljoen, band 40 tot 825, geschat, geen begroting: `kosten` en `budgettair` null, `kostenStatus` geschat. Zelfde velden in de publicatie-JSON.
- 11.000 euro, label F naar D, 20 jaar, min gasbesparing: `inventaris.json` kostentoelichting van deze maatregel ("Aanname eenheidsprijs 11.000 euro", "uitgesmeerd over 20 gebruiksjaren", "Netto 825 - 568 = 257"). De tekst noemt 568 en 825 niet apart. De band 40 tot 825 staat in `dossier.json` `kosten`.
- Groepen +1 voor eigenaar-bewoner, huur-met-huurtoeslag en huur-zonder-huurtoeslag, 0 voor particuliere verhuurders: publicatie `wijzigingen[id=m-sp-isolatie].groepen`.
- Geen bron rekent 1,5 miljoen door, ander instrument: `ijkpunt.json` `m-sp-isolatie` is in de publicatie `overeenstemming` gemengd, `toelichting` ("Geen bron rekent deze 1,5 miljoen woningen door" en "Dat is een ander instrument dan een ongespecificeerd volume"). Niet in `afwijking`, omdat overeenstemming niet "nee" is.

### m-gl-huurkorting

- Percentages en jaren: `dossier.json` `instrument.instrument`.
- Overdracht, uitvoering 8 miljoen, band 4 tot 16, geschat, ook budgettair, geen eigen dekking: `kosten`, `budgettair`, `dekking.eigen` false, `dekking.omschrijving`.
- Groepen: huur-met-huurtoeslag +2, huur-zonder +1, particuliere verhuurders -2. Publicatie `groepen`.
- Geen bron raamt deze percentages. PBL over de prikkel en een ander instrument. WWS-punten blijven: `ijkpunt.json` `m-gl-huurkorting.toelichting`. Overeenstemming onbekend, daarom geen `afwijking`. Dat de punten blijven: `resultaat.json` `voorstel.maatregelIds` bevat `m-wws-energielabel`.

### m-d66-batterijen

- Instrument, doelgroep, cumulatief 1 miljard, 0,4 miljard in 2030, daarna geen bedrag: `dossier.json` `instrument`.
- 200 miljoen, status bron, ook budgettair, geen eigen dekking: `kosten.waarde` 200, `kostenStatus` bron, `dekking.eigen` false.
- Alleen eigenaar-bewoner +1, laagste inkomens 0: publicatie `groepen` en `laagsteInkomens`.
- Geen effectraming op gas, energiearmoede of warm wonen: `ijkpunt.json` `toelichting`.

### m-hybride-norm

- Schrappen: `resultaat.json` `voorstel.geschrapt`.
- Inhoud van de plicht, uitzondering warmtenet, ook volledig elektrisch: `dossier.json` `instrument` en `ijkpunt.json` `toelichting` ("een volledig elektrische pomp voldoet ook").
- 7 oktober 2026, nog geen besluit: `ijkpunt.json` `toelichting`.
- Geen vastgesteld aantal: `instrument.omvang`.
- 244 miljoen, band 5 tot 1.225, geschat. Budget 5, band 2 tot 10: `kosten` en `budgettair`.
- Onderkant is geen extra pomp. Midden ongeveer 44.700 pompen per jaar maal 6.200 euro, min besparing. Bovenkant 217.000, de helft van 434.000: `inventaris.json` kostentoelichting hybride norm ("Jaarlijkse instroom dus 44.700, niet de 217.000 van volledige naleving. Bruto 44.700 x 6.200 = 277 miljoen"). 217.000 en 434.000 en 6.200 ook in `dossier.json` `instrument.omvang`. "Ongeveer" bij 44.700 omdat die toelichting het getal uit megatonmen deelt. De tekst noemt 277 miljoen bruto niet.
- Private rest bij de eigenaar: `dekking.omschrijving`.
- Bij schrappen keren de groepstekens om. Opgeslagen scores: eigenaar-bewoner -1, particuliere verhuurders -1, laagste inkomens -1. Na omkeren: vooruit. Publicatie `groepen`, `laagsteInkomens`, `actie` schrappen.
- KEV, grootste effect 2040, ongeveer 0,3 megaton in 2030 voor al het aanvullende beleid, uitwerking onbekend: `ijkpunt.json` `toelichting`. "Ongeveer" omdat de bron "circa 0,3" zegt. Overeenstemming gemengd, daarom geen `afwijking`.

### m-isde

- Schrappen: `voorstel.geschrapt`.
- Voorzieningen en vrijwillig: `instrument`.
- 499, ongeveer 523 en ongeveer 347: `instrument.omvang`.
- 177 miljoen, band 88,5 tot 354, geschat, ook budgettair: `kosten` en `budgettair`. Gemiddelde van 2030 en 2035 omdat 2035 ontbreekt: `instrument.looptijd` en `inventaris.json` inleiding (horizon is het gemiddelde, bij afloop de helft van 2030). 354 / 2 = 177. De tekst zegt dat, zonder de deling als apart getal te presenteren.
- Dekking klimaatbegroting: `dekking.omschrijving` (Klimaat en Groene Groei, artikel 31, Klimaat- en energiefonds).
- Groep eigenaar-bewoner +1 op de maatregel zelf, dus bij schrappen achteruit. Per saldo vooruit: zie pakketsom hieronder.
- Afwijking: `ijkpunt.json` `m-isde.overeenstemming` nee en `toelichting` (continueren, 663 kiloton, 17 procent en 95 kiloton, 63 procent en 334 kiloton, 37 procent, 94, 147 en 552 euro, spouwmuur en vloer, zonneboiler, 2,2 miljard, ongeveer 790 miljoen, 347 miljoen in 2030). "Ongeveer 790" omdat de bron "circa 790" zegt. "Kiloton is duizend ton" is de gewone betekenis van het eenheidwoord in die toelichting, geen extra meetwaarde.

### m-sah

- Schrappen alleen de vaststellingen. Nieuwe openstelling blijft: `voorstel.geschrapt` bevat `m-sah` en `voorstel.maatregelIds` bevat `m-sah-warmteprojecten`. `ijkpunt.json` `toelichting`.
- 22,8 miljoen in 2027, 10,2 miljoen in 2030, ongeveer 43 miljoen in 2031: `instrument.omvang` (42,5 afgerond tot ongeveer 43, zoals de omvang zelf zegt).
- 5,1 miljoen, bovenkant 26,35, geschat: `kosten.waarde` 5.1, `laag` 5.1, `hoog` 26.35. Geen 2035-bedrag: `looptijd` en `inventaris.json` (drie posten geschat omdat 2035 niet in de tabel staat, waaronder SAH-vaststellingen).
- Dekking woningbegroting: `dekking.omschrijving` (begroting VRO, artikel 2).
- Geen afbouw: publicatie `afbouwJaren` null en `resultaat.json` `voorstel.afgebouwd` leeg.
- Huurders +1 op de maatregel, dus bij schrappen achteruit. Particuliere verhuurders 0. Publicatie `groepen`.
- Praktijktest: `ijkpunt.json` `toelichting`. Overeenstemming gemengd, daarom geen `afwijking`.

## Afwijking

Alleen maatregelen met `ijkpunt.overeenstemming` "nee": `m-d66-batterijen` en `m-isde`. Bron: `ijkpunt.json` veld `toelichting` van die twee maatregelen, gelijk aan de publicatie-JSON.

- Batterijen: advies tegen subsidie, 40 tot 80 procent, productie en recycling, piekbelasting, niet terugverdiend, 2,5 procent, geen negatief effect bij meer eigen verbruik, geen ramingen op gas of energiearmoede, KEV beoordeelt het budget niet, saldering blijft apart. "De berekening leest het advies niet": methodiek 4.3, het rekenmodel gebruikt de blinde scores, niet `ijkpunt.json`. "Welk van die inschattingen de doorslag geeft, staat niet apart": `resultaat.json` heeft geen veld met een doorslagreden per maatregel.
- ISDE: zie de getallen bij de maatregel. Zelfde methodezin.

## Wie merkt iets

Pakketsom, teken omgekeerd bij schrappen. Bron per regel: publicatie `wijzigingen[].groepen` en `laagsteInkomens`.

Eigenaar-bewoner: isolatie +1, huurkorting 0, batterijen +1, hybride -1 wordt +1, ISDE +1 wordt -1, SAH 0. Som +2.

Huur met toeslag: +1, +2, 0, 0, 0, +1 wordt -1. Som +2.

Huur zonder toeslag: +1, +1, 0, 0, 0, -1. Som +1.

Laagste inkomens: +1, +1, 0, -1 wordt +1, 0, +1 wordt -1. Som +2.

Particuliere verhuurders: 0, -2, 0, -1 wordt +1, 0, 0. Som -1. De korting (-2) is groter dan het voordeel van schrappen (+1).

De zes hoofdgroepen in `resultaat.json` `breedte.perGroep` zijn 2, 2, 1, 0, 0 en 0. Dat klopt met de som hierboven. Particuliere verhuurders staan in `extraGroepen`, niet in `perGroep`.

- Kwetsbaar: publicatie `groepen[id=particuliere-verhuurders].kwetsbaar` true.
- Afgevallen combinaties, reden "kwetsbare groep particuliere-verhuurders gaat er sterk op achteruit": `resultaat.json` `uitgesloten` (twee regels, dezelfde reden). De tekst zegt niet dat die combinaties hoger scoorden. Het aantal 2 toont de pagina zelf (`uitgesloten`).
- Instellingen, dakloze mensen en overige inwoners op 0: `breedte.perGroep`.

## Kosten

- Niet optellen tot het bedrag per huishouden: de pagina toont `kostenPerHuishouden` (mediaan van trekkingen). De losse `kosten.waarde` zijn middens. De tekst noemt die mediaan niet.
- 257 (40 tot 825), geen begroting, betaler onbekend: `m-sp-isolatie`.
- Huurkorting is overdracht: `instrument.omvang`. Uitvoering 8 (4 tot 16): `kosten` en `budgettair`.
- 200 miljoen, status bron: `m-d66-batterijen`.
- Geen eigen dekking, twee standaarddekkingen: `dekking.omschrijving` van isolatie, huurkorting en batterijen ("generieke lastenverzwaring naar draagkracht en generieke uitgavenverlaging"). Methodiek 4.4 en H11 samenvatting punt 7: beide tellen even zwaar, het model kiest niet.
- Hybride 244 (5 tot 1.225) en budget 5 (2 tot 10): `m-hybride-norm`.
- ISDE 177 (88,5 tot 354): `m-isde`.
- SAH 5,1 tot 26,35: `m-sah`.
- Geen afbouw over tien jaar: `afbouwJaren` null bij alle drie, `voorstel.afgebouwd` leeg. Warmtepomp is een plicht (`instrument`), ISDE is vrijwillig per aankoop (`instrument`), SAH heeft bedragen in 2030 en 2031 (`omvang`). Dat er geen afbouwtermijn op de vaststellingen staat, terwijl H11.55 zo'n geval kan raken, is een leemte in de bestanden, geen extra berekening.

## Zekerheid

- 11,8 voorlopig, februari 2027: `KL-WON-1203`. Stroom en stadswarmte, productiedeel zonder megaton: `toerekenregel`.
- Geen direct gemeten of aannamevrij afgeleid effect bij de wijzigingen: publicatie `bewijs.aandeelGekwantificeerd` 0. De tekst noemt het percentage niet. De soorten per effect staan in `wijzigingen[].effecten[].soorten` (indicatief of aanname). Verschil kan beide kanten op: `resultaat.json` `verschilAantoonbaar` false en `verschil.p10` negatief, `verschil.p90` positief. De tekst noemt die percentielgrenzen niet.
- Onbekende kosten blijven staan: `resultaat.json` `waarschuwingen` en `dossier.json` `kostenOnbekend`. EPBD en overnameprijs: de twee huidige maatregelen in die lijst die ook in `voorstel.maatregelIds` staan.
- Smallere meetlat: `gevoeligheid` variant "schaal P25-P75", `overlap` 0,857, `beter` true. Het woord percentiel staat niet in de publiekstekst.
- Zonder uitstoot: variant "zonder subdoel uitstoot-huishoudens", `overlap` 0,714, `beter` true.
- Zonder warm wonen: variant "zonder subdoel warm-wonen-lage-inkomens", `overlap` 0,455, `beter` true. Minder dan de helft: 0,455 is kleiner dan 0,5 (methodiek H11.43).
- Wat er dan af valt en wat erbij komt: vergelijk `gevoeligheid[].voorstel` van die variant met `resultaat.json` `voorstel.maatregelIds`. Afwezig ten opzichte van het hoofdvoorstel: `m-gl-huurkorting`, `m-saldering-einde`, `m-warmtefonds`, `m-nip-rest`, `m-svoh`. Extra: `m-pvdd-huur-na-isolatie`. Instrument van die extra maatregel: `dossier.json` "Verhuurders mogen de huur pas verhogen na verplichte isolatie". "Boven het huidige beleid": veld `beter` true. `resultaat.json` `robuust` false.

## Totstandkoming

- Peildatum inventaris 31 oktober 2026: `inventaris.json` `peildatum`.
- Drie normale rondes en een spiegelronde: `dossier.json` `scoringen` (drie keer soort normaal, model grok-4.7) en `scoring-spiegel.json` bestaat. De spiegel telt niet mee: methodiek H11 punt 4. De publiekstekst noemt het model niet.
- 1.000 trekkingen: `resultaat.json` `iteraties` 1000.
- Kader, inventaris en dossier goedgekeurd na eerdere afkeuring: `kader.json` subthema `status` goedgekeurd, `inventaris.json` status goedgekeurd, `dossier.json` `status` goedgekeurd. Afkeuringen staan in `kader.toets.md`, `kader.toets-2.md`, `inventaris.toets.md`, `inventaris.toets-2.md`, `dossier.toets.md` en `dossier.toets-2.md`. Goedkeuring in de bijbehorende `*.toets-3.md`.
- Berekening 3 november 2026: `resultaat.json` `berekend` "2026-11-03T08:23:46.667Z".

## Bewust niet gebruikt

- Beleidsscore, band, bewijsaandeel 0, 53 maatregelen, 170 pakketten, breedte 97,6 procent en kosten per huishouden. De pagina toont ze.
- 510 duizend huishoudens en 6,1 procent in 2024 uit de ijkpunttoelichting van het isolatieprogramma. De signalering gebruikt voor 2025 503 duizend en 6 procent. Die twee zijn niet gelijkgesteld.
- 55 maatregelen in de kop van `inventaris.md`. `dossier.json` en de publicatie hebben 53. De publiekstekst noemt geen van beide.
- Partijnamen uit maatregeltitels en uit signalering P-06, P-19, P-24 en P-27.
