# Herkomst publiekstekst woningbouw-aanbod

Elk getal en elke feitelijke uitspraak in `publiek.json` komt uit de bestanden hieronder. Afgeronde formuleringen staan bij het brongetal. Partijen staan niet in de publiekstekst.

De pagina toont zelf de beleidsscore, de marge, het bewijslabel, het percentage bewijs, het aantal maatregelen en combinaties, het aandeel inwoners dat vooruit of achteruit gaat, het aantal afgevallen combinaties, de kosten per huishouden, of het voorstel robuust is en of het geen toevalstreffer is. Die staan niet in de tekst. De pagina zegt ook dat het verschil niet met voldoende zekerheid is aangetoond, dat de score voorlopig is, en dat de overige maatregelen blijven staan. Die zinnen zijn niet herhaald.

## vraag, situatie, kernzin

- Vraag (genoeg woningen, welk beleid, kosten, wie merkt het): `onderzoek/wonen/kader.json`, subthema `woningbouw-aanbod`, subdoel `woningtekort.omschrijving`. Geen nieuw getal.
- 4,6 procent en jaar 2026: `kader.json` `subdoelen[woningtekort].huidig.waarde` en `.jaar`. Zelfde waarde in `lib/data/publicatie/wonen-woningbouw-aanbod.json` `subdoelen[id=woningtekort].huidig`.
- 384.000 woningen: `kader.json` `kennislacunes[KL-WON-601].bronnen`, citaat "In 2026 wordt het tekort geraamd op 384.000, ofwel 4,6% van de woningvoorraad."
- "hoog": `onderzoek/wonen/signalering.json` `problemen[P-02].bronnen`, citaat "Het tekort blijft echter hoog".
- Eigenaar-bewoners licht vooruit, dakloze mensen licht achteruit: `publicatie` `breedte.perGroep` (`eigenaar-bewoner` netto 1, `dak-en-thuisloos` netto -1). Licht = score 1 op de schaal -2 tot +2.
- Particuliere verhuurders licht vooruit, apart: `publicatie` `wijzigingen[m-envelop-7mld].groepen` netto -1, actie `schrappen` (teken omgekeerd), plus `wijzigingen[m-wet-regie].groepen` allemaal 0. Zij staan in `extraGroepen`, niet in `breedte.perGroep`.

## watWeMeten

- Drie cijfers tellen mee, gewenste richting lager: `kader.json` rol `doel` of `verdeling` en `richting` `lager-beter` bij `woningtekort`, `overbewoning-lage-inkomens` en `overbewoning-jongvolwassenen`.
- 4,6 procent, 2026, 384.000: dezelfde velden als bij situatie.
- 13,4 procent in 2025: `kader.json` `overbewoning-lage-inkomens.huidig`.
- 9,3 procent in 2025, leeftijd 20 tot 29: `kader.json` `overbewoning-jongvolwassenen.huidig`.
- 60 procent van het middelste inkomen is niet de laagste inkomensgroep: `kader.json` `kennislacunes[KL-WON-606].omschrijving`.
- Kabinetsdoel 2 procent, twee populaties (elke regio met een woonafspraak, en landelijk in de loop van 2034 bij 100.000 woningen per jaar), het meetellende cijfer is het landelijke percentage: `kader.json` `woningtekort.politiekDoel`.
- 213.000 woningen per direct: `signalering.json` `P-02.omschrijving` en broncitaat.
- Geen kabinetsdoel in een percentage voor krap wonen: `politiekDoel` null bij beide overbewoningsubdoelen.
- 2 procent is een politieke keuze: `kader.json` `woningtekort.richtingOnderbouwing.toelichting` (Primos noemt het acceptabele percentage een politieke afweging).
- Productie, plannen, doorlooptijd en regionaal tekort tellen niet mee: rol `context` bij `woningproductie`, `plancapaciteit`, `doorlooptijd-woningbouw` en `woningtekort-regio`.
- Administratieve lasten in euro of uren onbekend: `kader.json` `administratieve-lasten-woningbouw.huidig.waarde` null en `kennislacunes[KL-WON-608]`.
- Wie bij zijn ouders woont zit in dat huishouden, en het cijfer zegt niet of die persoon een eigen woning kreeg: `kader.json` `overbewoning-jongvolwassenen.richtingOnderbouwing.toelichting`.

Geen uitleg in de tekst over de basislijn of de band. De prognosewaarden 3,8 en 2,9 procent, de interpolatie, de productieaantallen en de plancapaciteit staan daarom niet in `watWeMeten`.

## watMensenErvaren

Alleen problemen met `klasse` `breed` en `koppeling.subthema` `woningbouw-aanbod`. Dat zijn P-01, P-02 en P-19. De signalen van dit subthema (P-03, P-04, P-05, P-08, P-22) en de brede problemen van andere subthema's staan niet in de lijst. De `inBerekening`-zin volgt `koppeling` plus de rol in `kader.json`.

- P-01: `omschrijving` (30 procent, hoogste van vijf onderwerpen, rijke mensen en statushouders, beleving en geen toewijzing). Telt niet mee: koppeling `ervaren-achterstelling-wonen`, rol context. Het landelijke tekort telt wel: P-02.
- P-02: `omschrijving` (4,6 procent, 213.000, 100.000, 89.400, 2034). Telt mee: koppeling `woningtekort`, rol doel. Geen EU-vergelijking: `kader.json` `kennislacunes[KL-WON-601]`. 2 procent is `politiekDoel`, niet het nulpunt van de meting.
- P-19: `omschrijving` (overal boven 2 procent, 2,4 procent Maastricht, 6,4 procent Den Haag, 19 van 31, krimp tot 2041). Koppeling `woningtekort-regio`, rol context. Geen koppeling aan woongroepen: `kader.json` `kennislacunes[KL-WON-614]`.

## watHetKabinetDoet

Huidig beleid: `dossier.json` `maatregelen` met `onderdeelHuidigBeleid` true, veld `instrument`. Alleen de hoofdlijn, niet elk bedrag.

- 100.000 woningen per jaar: `m-doel-100000`.
- Twee derde betaalbaar, waarvan 30 procent sociale huur en 25 procent betaalbare koop, met ruimte voor regionale verschillen: `m-betaalmix.instrument`.
- Bedrag per gestarte betaalbare woning: `m-realisatiestimulans`. Bijdrage voor locaties met een tekort: `m-woningbouwimpuls`. De eurobedragen van die regelingen staan niet in de tekst.
- 1 miljard euro per jaar, 2029 tot en met 2035, samen 7 miljard euro: `m-envelop-7mld.instrument.omvang`.
- Wet, sturen op hoeveel, waar en voor wie: `m-wet-regie.instrument`.
- Kortere procedures: `m-procedures-versnellen`. Eenvoudigere bouwregels: `m-eisen-standaardiseren`.
- In 2030 de helft van de woningen uit een fabriek: `m-industrieel-bouwen.instrument.omvang`.
- Grote bouwlocaties: `m-ngw-locaties`. Het aantal locaties en de 400.000 woningen staan niet in de tekst.
- Beter gebruik van bestaande gebouwen: `m-beter-benutten`. Aansluiting op het stroomnet: `m-netcongestie`. Woonvormen voor ouderen: `m-ouderenwoonvormen`.
- Werkgevers huisvesten arbeidsmigranten als de regio die woonruimte niet heeft: `m-werkgever-huisvesting.instrument`.
- Onderwijsinstellingen verantwoordelijker voor huisvesting van internationale studenten: `m-onderwijs-huisvesting.instrument`.
- Niets toegevoegd, twee geschrapt: `lib/data/publicatie/wonen-woningbouw-aanbod.json` `wijzigingen` (alleen `m-envelop-7mld` en `m-wet-regie`, actie schrappen). `buitenBeoordeling` is leeg. De vaste zin over een maatregel buiten de beoordeling staat daarom niet in de tekst.

## maatregelen

- `m-envelop-7mld`: naam en tekst volgen `dossier.json` `instrument` (1 miljard per jaar, zeven jaar, samen 7 miljard, algemene reserve bij Financiën, gemeenten, provincies en bouwers, indirect woningzoekenden). Ongeveer 2,3 miljard en 650 miljoen zitten in de 7 miljard: `instrument.omvang` ("circa"). De bijdragen tot en met 2029 blijven, omdat die in de lopende regelingen zitten en niet in deze reeks. Geen zin over afbouw: `publicatie` `afbouwJaren` is null, en de tekst noemt afbouw alleen als dat veld een aantal jaren heeft.
- `m-wet-regie`: `instrument` en omvang 56,2 miljoen, 17,8 miljoen en samen 74 miljoen. Inwerkingtreding 1 juli 2026: `dossier.json` herkomstcitaat bij `m-wet-regie` ("is op 1 juli 2026 in werking getreden") en `ijkpunt.json` `maatregelen[m-wet-regie].toelichting`. Geen zin over afbouw: `afbouwJaren` null.

Geen discussie over planbureaus in de maatregeltekst. Die hoort bij afwijking, en alleen waar `ijkpunt.overeenstemming` `nee` is. De envelop is `gemengd` en heeft daarom geen sleutel in `afwijking`.

## afwijking

Alleen `m-wet-regie`.

- Meer grip, ook als overheden weinig ingrijpen: `ijkpunt.json` `maatregelen[m-wet-regie].toelichting` (Rli: de mogelijkheid van ingrijpen stuurt al; IBO: meer grip op hoeveel, waar en hoe betaalbaar).
- Raad van State vroeg aanpassing, niet intrekking. Het zwaarste punt is de snellere beroepsprocedure, en die is een andere maatregel: dezelfde toelichting.
- Doorrekeningen concluderen niet over schrappen en ramen geen effect op het aantal woningen: dezelfde toelichting.
- De berekening schrapt de maatregel: `publicatie` `wijzigingen[m-wet-regie].actie` `schrappen`. 74 miljoen telt als kosten: `kosten.waarde` 74, `kostenStatus` bron. Extra sturing telt als extra regels: `dossier.json` `scoringen` run 1 tot en met 3, maatregel `m-wet-regie`, `checks.vrijheidRegeldruk.score` -1. Run 1: "meer publieke regie". Run 3: "Nieuwe bevoegdheid om te sturen op hoeveel, waar en voor wie."

## wieMerktIets

Ronde omvang, brongetal tussen haakjes. Geen uitsplitsing per beoordelingsronde. De pagina noemt het percentage inwoners al, en dat een neutraal groepseffect niet betekent dat ieder individu niets merkt. Dat staat niet nog eens in de tekst. Het aantal afgevallen combinaties evenmin.

- Ongeveer 11 miljoen eigenaar-bewoners: `publicatie` `groepen[eigenaar-bewoner].aantalPersonen` 11341200. Netto +1: `breedte.perGroep`.
- Ongeveer 33.000 dakloze mensen, 18 tot 65 jaar, kwetsbaar: `publicatie` `groepen[dak-en-thuisloos]` (33000, `kwetsbaar` true, naam met de leeftijdsgrens). Netto -1: `breedte.perGroep`.
- Ongeveer 376.000 particuliere verhuurders: `publicatie` `groepen[particuliere-verhuurders].aantalPersonen` 375890, afgerond op duizendtallen. Netto +1 na omkeren van het schrappen, zie kernzin. Zij staan in `extraGroepen`, dus niet nog eens bij de bevolking optellen.
- Ongeveer 2,4 miljoen huurders met huurtoeslag: 2443800. Ongeveer 3,7 miljoen zonder huurtoeslag: 3722300. Ongeveer 289.000 bewoners van instellingen: 289000. Ongeveer 114.000 overige inwoners: 113642, afgerond op duizendtallen. Geen verschil: `publicatie` `breedte.perGroep` netto 0 voor `huur-met-huurtoeslag`, `huur-zonder-huurtoeslag`, `institutioneel` en `overig-particulier`.
- Laagste inkomens geen verschil: `publicatie` `wijzigingen[].laagsteInkomens` 0 bij beide geschrapte maatregelen.
- Armoedecijfer ontbreekt, groep telt wel als kwetsbaar: `publicatie` `groepen[particuliere-verhuurders].kwetsbaar` true, en `dossier.json` toelichting bij de kwetsbaarheidscheck ("omdat een armoedecijfer ontbreekt, niet omdat een meerderheid zonder buffer is vastgesteld").

## kosten

- 1 miljard euro per jaar: `publicatie` `wijzigingen[m-envelop-7mld].kosten.waarde` 1000, eenheid miljoen euro, gelijk aan `budgettair.waarde`. `kostenStatus` bron.
- 74 miljoen euro per jaar: `wijzigingen[m-wet-regie].kosten.waarde` 74, gelijk aan `budgettair`.
- Dekking envelop: `dossier.json` `m-envelop-7mld.dekking` (overboeking van de Aanvullende Post bij Financiën) en `instrument` (algemene reserve bij Financiën). Gaat de reeks niet door, dan blijft die overboeking achterwege.
- Dekking wet: `m-wet-regie.dekking` (middelen op de begroting voor wonen, overgeboekt naar het gemeente- en provinciefonds).
- De kosten per huishouden toont de pagina. Die staan niet in de tekst.

## zekerheid

- Drie beoordelingen, niet dezelfde grootte voor het tekorteffect van de extra reeks: `dossier.json` `scoringen` run 1 tot en met 3 (`run.soort` normaal), maatregel `m-envelop-7mld`, effect `woningtekort`, midden. Run 1: 2030 -0,0 en 2035 -0,2798. Run 2: 2030 0 en 2035 -0,0244. Run 3: 2030 -0,0174 en 2035 -0,1671. Die decimalen staan niet in de publiekstekst.
- Eén beoordeling kon bij de wet niet zeggen wie er iets van merkt: `dossier.json` `scoringen[0]`, maatregel `m-wet-regie`, `groepseffecten` overal score `?`.
- Geen band voor tekort of productie, stikstof, vol stroomnet, personeel, latente vraag van thuiswonende jongvolwassenen: `kader.json` `kennislacunes[KL-WON-604].omschrijving`.
- Meer dan 30 procent, grootste knelpunten in Utrecht, Flevoland en Gelderland, geen gemeten aantal woningen dat niet is gebouwd: `signalering.json` `P-22` (klasse signaal, daarom niet in watMensenErvaren) en de koppelingstoelichting.
- Onbekende kosten, maatregelen blijven buiten toevoegen en schrappen: `dossier.json` `kostenOnbekend` en `resultaat.json` `waarschuwingen` ("Kosten onbekend, stand vast op huidig beleid"). Hun bedragen zitten niet in de 1 miljard en de 74 miljoen, want die som is alleen de twee geschrapte maatregelen.

Niet herhaald: bewijslabel, percentage bewijs, robuustheid, toevalstreffer, en dat het verschil niet is aangetoond. Dat staat al op de pagina.

## totstandkoming

- Berekening 3 november 2026: `publicatie` `peildatum` `2026-11-03T08:15:48.983Z`.
- Kader goedgekeurd, versie 6: `kader.json` `versie` en subthema `woningbouw-aanbod.status`.
- Inventaris goedgekeurd: `inventaris.json` `status`.
- Dossier goedgekeurd, versie 3: `dossier.json` `status` en `versie`.
- Signalering goedgekeurd: `signalering.json` `status`.
- Drie normale beoordelingen zonder herkomst: `dossier.json` `scoringen[0..2].run.soort` `normaal`.
- Vierde beoordeling, vier maatregelen in omgekeerde bewoordingen: `scoringen[3].run.soort` `spiegel` en `spiegel.json` `maatregelen` (S30, S03, S21, S56).
- Vergelijking met planbureaus nog niet goedgekeurd: `ijkpunt.json` `status` `concept`.

De pagina noemt zelf dat het rekenmodel het voorstel koos en volgens welke methodiekversie. Die zin staat niet nog eens in de tekst.
