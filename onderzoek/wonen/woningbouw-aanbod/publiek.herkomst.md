# Herkomst publiekstekst woningbouw-aanbod

Elk getal en elke feitelijke uitspraak in `publiek.json` komt uit de bestanden hieronder. Afgeronde formuleringen staan bij het brongetal. Partijen staan niet in de publiekstekst. De beleidsscore, de marge, het bewijslabel, het aantal maatregelen en pakketten, de breedtepercentages en de kosten per huishouden staan niet in de tekst: die toont de pagina zelf.

## vraag, situatie, kernzin

- Vraag (genoeg woningen, kosten, wie merkt het): `onderzoek/wonen/kader.json`, subthema `woningbouw-aanbod`, subdoel `woningtekort.omschrijving` en `maatschappelijke-kosten.omschrijving`. Geen nieuw getal.
- 4,6 procent en jaar 2026: `kader.json` `subdoelen[woningtekort].huidig.waarde` en `.jaar`. Zelfde waarde in `lib/data/publicatie/wonen-woningbouw-aanbod.json` `subdoelen[id=woningtekort].huidig`.
- 384.000 woningen: `kader.json` `kennislacunes[KL-WON-601].bronnen`, citaat "In 2026 wordt het tekort geraamd op 384.000, ofwel 4,6% van de woningvoorraad."
- "hoog": `onderzoek/wonen/signalering.json` `problemen[P-02].bronnen`, citaat "Het tekort blijft echter hoog".
- Eigenaar-bewoners licht vooruit, dakloze mensen licht achteruit: `publicatie` `breedte.perGroep` (`eigenaar-bewoner` netto 1, `dak-en-thuisloos` netto -1). Licht = score 1 op de schaal -2 tot +2, niet het woord uit de bron.
- Particuliere verhuurders licht vooruit, apart: `publicatie` `wijzigingen[m-envelop-7mld].groepen` netto -1, actie `schrappen` (teken omgekeerd), plus `wijzigingen[m-wet-regie].groepen` allemaal 0. Zij staan in `extraGroepen`, niet in `breedte.perGroep`.
- "midden van drie beoordelingen": `onderzoek/wonen/woningbouw-aanbod/dossier.json` `scoringen` run 1 tot en met 3 (`run.soort` normaal). De spiegelrun telt niet mee in de groepsscore. De mediaan is het getal in de publicatie.

## watWeMeten

- Drie cijfers tellen mee: `kader.json` rollen `doel` of `verdeling` bij `woningtekort`, `overbewoning-lage-inkomens` en `overbewoning-jongvolwassenen`. Productie, plancapaciteit, doorlooptijd, ervaren achterstelling en regionaal tekort hebben rol `context`.
- Gewenste richting lager: `kader.json` `richting` `lager-beter` bij die drie subdoelen.
- 2 procent, twee populaties, landelijk cijfer: `kader.json` `woningtekort.politiekDoel` (waarde 2, soort kabinet) en `.toelichting`.
- 213.000 woningen per direct, 100.000 per jaar, 89.400, niet in 2034 op 2 procent: `signalering.json` `P-02.omschrijving` en broncitaten.
- 2 procent is een politieke keuze, meting tot 0 procent, leegstand korter dan een jaar: `kader.json` `woningtekort.richtingOnderbouwing.toelichting` en `schaal.bron` (WON-626, circa 0,0 procent).
- 4,9 procent in 2024, reeks 2018-2026: `kader.json` `woningtekort.schaal.aanvullend` (citaat "2018 naar 4,9% in 2024") en `toelichting` (reeks 3,4 / 3,8 / 4,2 / 3,5 / 3,9 / 4,8 / 4,9 / 4,8 / 4,6).
- Geen EU-reeks voor het tekort: `kader.json` `kennislacunes[KL-WON-601].omschrijving`.
- 3,8 procent in 2030 en 2,9 procent in 2035, lineair tussen 3,6 procent in 2031 en 1,9 procent in 2041: `kader.json` `woningtekort.basislijn` en `.bron.vindplaats`.
- Bovenkant 4,6 procent, stijging daarboven niet uitgesloten en niet gekwantificeerd, beeld kan te optimistisch zijn, latente vraag: `kader.json` `woningtekort.basislijn` hoog 4,6 en `kennislacunes[KL-WON-604].omschrijving`.
- 79.979 (2025), 69.189, 79.910, doel 100.000, 92.400 en 73.900, geen band: `kader.json` `woningproductie.huidig`, `.politiekDoel`, `.basislijn` en `kennislacunes[KL-WON-602]`. Productie telt niet mee: rol `context`, toelichting H11.24.
- 13,4 procent (2025) en 9,3 procent (2025): `kader.json` `overbewoning-lage-inkomens.huidig` en `overbewoning-jongvolwassenen.huidig`. Geen politiek percentage: `politiekDoel` null bij beide.
- Dicht bij de EU-landen met het minste krap wonen: zelfde subdoelen, `schaal` (lage inkomens p10 12,6 en p90 41,6; jongvolwassenen p10 8,58 en p90 48,18, jaar 2025). De tekst noemt die schaalgrenzen niet.
- 60 procent van de mediaan is niet het eerste kwintiel: `kader.json` `overbewoning-lage-inkomens.richtingOnderbouwing.toelichting` (KL-WON-606).
- 20,4 procent overlap, beide tellen mee: `kader.json` `overbewoning-jongvolwassenen.toelichting`.
- Thuiswonenden zitten in het huishouden waar ze wonen: `kader.json` `overbewoning-jongvolwassenen.richtingOnderbouwing.toelichting`.
- Basislijn 13,4 procent, trend rondt daarop af: `kader.json` `overbewoning-lage-inkomens.basislijn` en `.toelichting`.
- Midden 8,8 procent, band 8,3 tot 9,3 in 2030 en 7,3 tot 9,3 in 2035: `kader.json` `overbewoning-jongvolwassenen.basislijn`.
- Voorstel verandert de verwachting nauwelijks, verschil niet aangetoond: `publicatie` `subdoelen` (huidigBeleid en aiVoorstel liggen op elkaar) en `verschilAantoonbaar` false. De schaalpunten zelf staan niet in de tekst.
- 823.400 woningen, 126 procent, periode 2026-2030: `kader.json` `plancapaciteit.huidig`.
- 30 procent meer plancapaciteit, het getal 130 staat niet in de brief: `kader.json` `plancapaciteit.richtingOnderbouwing`.
- Gemiddeld 10 jaar, geen meetjaar: `kader.json` `doorlooptijd-woningbouw.huidig`.
- Vijf tot tien jaar voor grote projecten, ander traject: `kader.json` `doorlooptijd-woningbouw.richtingOnderbouwing.aanvullend` (EIB) en `.toelichting`.
- Korter is niet de gewenste richting, rechtsbescherming: dezelfde `toelichting` (Raad van State).
- Administratieve lasten onbekend: `kader.json` `administratieve-lasten-woningbouw.huidig` waarde null.
- 2,4 procent Maastricht, 6,4 procent Den Haag, geen regio onder 2 procent, 19 van 31 boven 4 procent: `kader.json` `woningtekort-regio.richtingOnderbouwing`.
- Krimp tot 2041 in Maastricht, laag tekort is niet hetzelfde als krimp: `signalering.json` `P-19.omschrijving`.
- 30 procent achtergesteld (2026) en ongeveer 20 procent in het voordeel: `kader.json` `ervaren-achterstelling-wonen.huidig` en `.toelichting`. Beleving, geen toewijzing: `signalering.json` `P-01`.
- 60 procent verhuiswens, geen meting dat zij geen woning vinden: `signalering.json` `P-08.omschrijving`. Koppeling kennislacune `KL-WON-613` in `kader.json`.

## watMensenErvaren

Alleen problemen met `klasse` `breed` in `signalering.json`. De `inBerekening`-zin volgt `koppeling` plus de rol in `kader.json`.

- P-01: `omschrijving`, omvang 30 procent. Telt niet mee: koppeling `ervaren-achterstelling-wonen`, rol context. Tekort telt wel: P-02.
- P-02: `omschrijving` (4,6 procent, 213.000, 100.000, 89.400, 2034). Telt mee: koppeling `woningtekort`, rol doel, geen EU-schaal (`KL-WON-601`). 2 procent is `politiekDoel`, niet het anker 0.
- P-06: 28 en 29 maanden, negen maanden, ouderen sneller, onderzoek 2024, alleen geslaagde verhuizers. Koppeling `zoektijd-corporatie` in `dakloosheid-sociale-huur`, schaal null volgens de toelichting. Telt hier niet.
- P-07: hoge prijzen, WoON 2024, huur en koop. Koppeling `prijs-inkomen` in `koopmarkt-starters`. Telt hier niet.
- P-10: 29,9 procent, 2025, onder 60 procent van de mediaan, grens 40 procent. Koppeling `overbelasting-lage-inkomens` in `betaalbaarheid-huur`. Niet het eerste kwintiel: toelichting KL-WON-020.
- P-11: 39,5 procent, 2025, huur tegen marktprijs, segment niet vastgesteld. Koppeling `overbelasting-huur-marktprijs`. Telt hier niet.
- P-12: 21,3 procent (2025) en 503.000 huishoudens, 6 procent, 2025 gelijk aan 2024. Koppeling `warm-wonen-lage-inkomens` in `verduurzaming-woningvoorraad`. De toelichting zegt dat de twee definities niet worden opgeteld.
- P-13: een kwart (koop) en bijna de helft (huur), WoON 2024. Koppeling `niet-aangenaam-koel`, rol context, telt niet mee.
- P-14: 33.000 op 1 januari 2024, bijna 27.000 begin 2022, geen kinderen en geen 65-plus. Koppeling `dakloze-mensen`. Het groepseffect -1 staat in `publicatie` `breedte.perGroep` `dak-en-thuisloos`, niet in dit dakloosheidcijfer. Aantal 33.000 ook in `publicatie` `groepen[dak-en-thuisloos].aantalPersonen`.
- P-19: 2 procent, 2,4 en 6,4 procent, 19 van 31, Maastricht, 2041. Koppeling `woningtekort-regio`, rol context. `KL-WON-614`: geen koppeling aan woongroepen.
- P-24: één op de vijf, 15 procent in 2021, 14, 29 en 31 procent, zelfrapportage. Koppeling `vocht-schimmel-klachten`, rol context.
- P-26: 7, 26 en 66 procent, som 99 door afronding, ongeveer een derde. Koppeling `geluidsoverlast-woning`, rol context. "Ongeveer een derde" staat in `P-26.omschrijving`.

Signalen (onder meer P-03, P-05, P-08 en P-22) staan niet in deze lijst. Hun feiten die de tekst wel gebruikt, staan bij watWeMeten en zekerheid.

## watHetKabinetDoet

Huidig beleid: `dossier.json` `maatregelen[onderdeelHuidigBeleid=true]`, veld `instrument` (instrument, doelgroep, omvang, looptijd), `kosten`, `dekking`.

- Doel 100.000: `m-doel-100000`.
- Twee derde, 30 procent sociaal, 25 procent betaalbare koop, kosten onbekend: `m-betaalmix`.
- 7.000 euro, 2025-2029, ongeveer 1,5 miljard, voortzetting niet dubbel geteld: `m-realisatiestimulans.instrument.omvang`. "Ongeveer" omdat de bron "circa" zegt.
- 454,767 miljoen in 2030, niets in 2035, gemiddelde 227,3835: `m-realisatiestimulans.dekking` en `kosten.waarde`. 227,3835 is (454,767 + 0) / 2.
- Ongeveer 100 miljoen per jaar tot en met 2029, ongeveer 11.000 woningen in 2027 bij volledige uitputting, minstens 50 procent betaalbaar, voortzetting 650 miljoen in 2030-2035: `m-woningbouwimpuls.instrument.omvang`. "Ongeveer" bij de bedragen die de bron met "circa" aanduidt.
- 1 miljard per jaar, 2029-2035, 7 miljard, ongeveer 2,3 miljard en 650 miljoen binnen die 7 miljard, dekking algemene reserve: `m-envelop-7mld`.
- Grondrisico 100 miljoen per jaar in 2027-2029, samen 300 miljoen; 90 miljoen per jaar in 2030 en 2031 hoort bij de envelop: `m-grondfaciliteit-huidig`.
- 20.000 euro per woning, 79 bovenop 100, samen 179 miljoen, ongeveer 2.600 woningen, uitkering 0 in 2030 en 2031: `m-flex-transformatie`.
- Wet, 1 juli 2026, 56,2 en 17,8, samen 74: `m-wet-regie.instrument` en `ijkpunt.json` `maatregelen[m-wet-regie].toelichting` ("de wet die op 1 juli 2026 in werking is"). 56,2 + 17,8 = 74 staat in de omvang.
- Beter benutten 10.000 tot 20.000: `m-beter-benutten`.
- Bouweisen en landelijke bouwregels: `m-eisen-standaardiseren`.
- Eén beroepsgang, 8 naar 4 jaar: `m-procedures-versnellen`.
- Helft uit een fabriek in 2030, typegoedkeuring: `m-industrieel-bouwen`.
- Tien extra locaties, 21 bestaande, samen 31, meer dan 400.000, geen eurobedrag los van de envelop: `m-ngw-locaties`.
- Stroomnet: `m-netcongestie`.
- Ouderenwoonvormen, middelen deels in de envelop: `m-ouderenwoonvormen`.
- Recreatiewoningen: `m-recreatie-permanent`.
- Verkoop corporatiewoningen: `m-verkoop-corporaties`.
- Werkgevers en arbeidsmigranten: `m-werkgever-huisvesting`.
- Onderwijs en internationale studenten: `m-onderwijs-huisvesting`.
- Renteaftrek, ongeveer 28 miljard investeringsruimte, geen jaarlijkse derving: `m-atad-corporaties`. "Ongeveer" omdat de bron "circa" zegt.
- Migratie zonder plafond, aantal of bedrag: `m-grip-migratie`.
- Onbekende kosten, daarom blijven staan: `dossier.json` `kostenOnbekend` en `resultaat.json` `waarschuwingen`. Regel: methodiek H11.46, niet een extra brongetal.
- Niets toegevoegd, twee geschrapt, rest blijft: `resultaat.json` `voorstel.toegevoegd` (leeg) en `voorstel.geschrapt` (`m-envelop-7mld`, `m-wet-regie`). Zelfde lijst in `publicatie` `wijzigingen`.

## maatregelen

- `m-envelop-7mld`: naam en tekst volgen `dossier.json` `instrument`, `dekking` en `looptijd`. Geen `afbouw` (veld ontbreekt, `publicatie` `afbouwJaren` null). Effect op het tekort is een aanname en loopt uiteen: `dossier.json` `scoringen[0..2]`, maatregel `m-envelop-7mld`, effect `woningtekort` (2030: -0,0 / 0 / -0,0174; 2035: -0,2798 / -0,0244 / -0,1671). Die decimalen staan niet in de publiekstekst. "Het geschatte effect in 2030 ligt in het midden bij nul" is de mediaan van die drie 2030-middens.
- Studies oneens, CPB beperkt aanbod en grondprijs, hulp bij prijsregulering, gerichte subsidies, interdepartementaal onderzoek wil zekerheid over het geld en noemt weglekken, Rekenkamer over de locatiebijdrage, geen doorrekening van deze 7 miljard: `ijkpunt.json` `maatregelen[m-envelop-7mld].toelichting` en `.overeenstemming` `gemengd`. Daarom geen sleutel in `afwijking` (die is alleen voor `nee`).
- `m-wet-regie`: `instrument` en ingangsdatum zoals hierboven. Groepsscores mediaan 0: `publicatie` `wijzigingen[m-wet-regie].groepen`. Run 1 heeft overal `?`: `dossier.json` `scoringen[0]`. Vrijheid/regeldruk -1 in alle drie de normale runs: `scoringen[0..2].checks.vrijheidRegeldruk`. Geen gemeten woningeffect: effecten `indicatief` of `afgeleid` met `aanname`, geen `direct-gemeten`.

## afwijking

Alleen `m-wet-regie`, omdat `ijkpunt.json` `overeenstemming` daar `nee` is. De envelop is `gemengd` en staat in de maatregeltekst.

- Raad voor de leefomgeving, interdepartementaal onderzoek, Raad van State (aanpassing, niet intrekking), snellere beroepsprocedure is een andere maatregel, planbureaus concluderen niet over schrappen, geen effectstudie, adviezen zitten niet in het rekenmodel: `ijkpunt.json` `maatregelen[m-wet-regie].toelichting`.
- Effect onzeker of klein: dezelfde scoringen (run 3 klasse klein, run 2 een kleine afgeleide daling, run 1 zonder richting).
- 74 miljoen telt als kosten: `kosten.waarde` 74, `kostenStatus` bron.
- Extra sturing telt als extra regels: `checks.vrijheidRegeldruk` -1 in drie runs.
- De berekening komt uit op schrappen: `resultaat.json` `voorstel.geschrapt`.

## wieMerktIets

- 11.341.200 eigenaar-bewoners en 33.000 dakloze mensen, kwetsbaar true bij dakloze mensen: `publicatie` `groepen`.
- Netto +1 en -1: `publicatie` `breedte.perGroep`.
- Drie ruwe scores envelop, eigenaar-bewoners 0 / -- / -: `dossier.json` `scoringen[0].groepseffecten`, `[1]`, `[2]`. -- is de sterkste stap op de schaal. Schrappen keert het teken om (`publicatie` `actie` schrappen).
- Dakloze mensen + / + / 0 in diezelfde drie runs.
- 375.890 particuliere verhuurders, kwetsbaar true: `publicatie` `groepen[particuliere-verhuurders]`. Armoedecijfer ontbreekt: `dossier.json` `scoringen[0]` toelichting bij de kwetsbaarheidscheck van `m-envelop-7mld` ("omdat een armoedecijfer ontbreekt, niet omdat armoede is vastgesteld"). Overlap met de hoofdgroepen: zij staan in `extraGroepen`.
- Overige groepen mediaan 0, en laagste inkomens 0: `publicatie` `wijzigingen[].groepen` en `.laagsteInkomens`. Neutraal is niet "niemand merkt iets": dat is een leeswaarschuwing, geen extra meting.
- Laagste inkomens bij de envelop + / - / ?: `scoringen[0..2].inkomenseffecten.laag` van `m-envelop-7mld`.
- Wet, alle groepen en laagste inkomens mediaan 0: `publicatie` `wijzigingen[m-wet-regie]`. 74 miljoen is uitvoeringsgeld voor gemeenten en provincies: `instrument.doelgroep` en `omvang`.
- Acht combinaties: `publicatie` `uitgesloten` is 8, en `resultaat.json` `uitgesloten` heeft acht objecten. Eén reden "laagste inkomensgroep gaat er sterk op achteruit", zeven keer "kwetsbare groep dak-en-thuisloos". Geen veld zegt dat die combinaties beter scoorden.

## kosten

- 1 miljard en 74 miljoen, samen 1,074 miljard: `publicatie` `wijzigingen[].kosten.waarde` 1000 en 74, eenheid miljoen euro zoals in `dossier.json` `instrument.omvang`. De som 1.074 miljoen is 1,074 miljard. Zelfde bedragen in `budgettair`. `kostenStatus` bron. Laag en hoog gelijk aan de waarde.
- Dekking envelop: `m-envelop-7mld.dekking` (overboeking Aanvullende Post bij Financiën).
- Dekking wet: `m-wet-regie.dekking` (middelen naar gemeente- en provinciefonds).
- Belasting en toeslag tellen niet als maatschappelijke kosten: `kader.json` `maatschappelijke-kosten.indicator` en methodiek 4.4. Geen extra euro.
- Wat blijft: zie de posten bij watHetKabinetDoet. De besparing is alleen de twee geschrapte maatregelen (`resultaat.json` `voorstel.geschrapt`).
- Onbekende kosten blijven buiten de som: `resultaat.json` `waarschuwingen` en `dossier.json` `kostenOnbekend`.

## zekerheid

- Verschil niet aangetoond: `publicatie` `verschilAantoonbaar` false.
- Zelfde pakket bij vier varianten, en `beter` true: `publicatie` `gevoeligheid` (overlap 1 bij alle vier) en `robuust` true. De tekst zegt dat dit door de uitgaven komt, omdat de subdoelscores van huidig beleid en voorstel op elkaar liggen (`publicatie` `subdoelen`).
- Geen direct gemeten effect zonder aanname: `publicatie` `wijzigingen[].effecten` (soorten `aanname` of `indicatief`) en `bewijs.aandeelGekwantificeerd` 0. Het label zelf staat niet in de tekst.
- Spiegel als extra onzekerheid, vier maatregelen: `spiegel.json` `maatregelen` (S30, S03, S21, S56) en `dossier.json` `scoringen[3].run.soort` `spiegel`. Methodiek 8.4: de spiegel telt niet als aparte winnaar.
- Prognose zonder band, stikstof, stroomnet, personeel, latente vraag: `KL-WON-604`.
- Meer dan 30 procent, Utrecht, Flevoland en Gelderland, geen gemeten uitgevallen productie: `signalering.json` `P-22` (klasse signaal, daarom niet in watMensenErvaren).
- Wat niet meetelt: rollen en kennislacunes in `kader.json`, zoals hierboven.
- Vergelijking stuurt de berekening niet en is nog niet goedgekeurd: `ijkpunt.json` `status` `concept`. `scripts/publicatie.py` voegt het ijkpunt achteraf toe. Gemengd bij de envelop, `nee` bij de wet: `overeenstemming`.

## totstandkoming

- Berekening 3 november 2026: `publicatie` `peildatum` `2026-11-03T08:15:48.983Z` en `resultaat.json` `berekend`.
- Methodiek 1.11: `publicatie` `methodiek`.
- Kader versie 6, status goedgekeurd: `kader.json` subthema `woningbouw-aanbod` en `publicatie` `kaderVersie`.
- Inventaris goedgekeurd: `inventaris.json` `status`.
- Dossier versie 3, goedgekeurd: `dossier.json` `versie` en `status`.
- Signalering goedgekeurd: `signalering.json` `status`.
- Drie normale beoordelingen zonder herkomst, plus één spiegel met vier omgekeerd geformuleerde maatregelen: `dossier.json` `scoringen[].run` en `spiegel.json` `maatregelen`.
- IJkpunt nog niet goedgekeurd: `ijkpunt.json` `status` `concept`.

## Wat de tekst bewust niet herhaalt

`publicatie`: `beleidsscore`, `huidigBeleid` en `aiVoorstel` als schaalpunten, `bewijs.label`, `aantalMaatregelen`, `aantalPakketten`, `breedte.positief`, `breedte.negatief`, `breedte.neutraal`, `kostenPerHuishouden`.
