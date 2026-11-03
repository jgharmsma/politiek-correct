# Herkomst publiekstekst verduurzaming-woningvoorraad

Elk getal en elke feitelijke uitspraak in `publiek.json` staat hieronder, met bestand en veld. Afrondingen zijn gemarkeerd. Groepsrichtingen van het hele pakket zijn de som van `lib/data/publicatie/wonen-verduurzaming-woningvoorraad.json` `wijzigingen[].groepen` en `laagsteInkomens`, met omgekeerd teken bij `actie: schrappen`. Die som komt voor de zes hoofdgroepen overeen met `resultaat.json` `breedte.perGroep`.

Niet herhaald, omdat de pagina ze zelf toont: beleidsscore, marge, bewijslabel, bewijsaandeel, aantal maatregelen en pakketten, aandeel inwoners vooruit of achteruit, aantal afgevallen combinaties, kosten per huishouden, of het voorstel robuust is, en of het verschil een toevalstreffer is.

## Vraag, situatie, kernzin

- Vraag: vrije formulering van de twee meetellende subdoelen en de kosten. Geen getal. `kader.json` subthema `verduurzaming-woningvoorraad`, subdoelen `warm-wonen-lage-inkomens` en `uitstoot-huishoudens`, plus `maatschappelijke-kosten`.
- 21,3 procent, 2025, mensen onder 60 procent van het middelste inkomen: `kader.json` subdoel `warm-wonen-lage-inkomens`, `huidig.waarde` 21.3 en `huidig.jaar` 2025. Ook publicatie `subdoelen[id=warm-wonen-lage-inkomens].huidig`. "Middelste inkomen" is de mediaan uit `indicator`.
- "Lager is volgens de bron beter": `richting` `lager-beter` en `richtingOnderbouwing.toelichting` ("Lager is beter omdat de wet energiearmoede laat terugdringen").
- Eigenaar-bewoners, huurders met huurtoeslag en huishoudens met een laag inkomen het meest vooruit, particuliere verhuurders leveren in: zie "Wie merkt iets". De drie groepen hebben pakketsom +2, verhuurders -1.

## Wat we meten

- Twee cijfers tellen mee: `warm-wonen-lage-inkomens.rol` verdeling en `uitstoot-huishoudens.rol` doel. Overige subdoelen hebben rol context, vrijheid of kosten.
- Zelfrapportage: `richtingOnderbouwing.toelichting` (zelfbeoordeling) en aanvullend WON-1207.
- Wet noemt energiearmoede, niet dit percentage. Geen politiek doel met een getal: `politiekDoel` null, `richtingOnderbouwing.toelichting` ("De wet noemt ilc_mdes01 niet").
- 11,8 megaton, 2025: `uitstoot-huishoudens.huidig.waarde` 11.8, `huidig.jaar` 2025. Voorlopig, definitief in februari 2027: kennislacune `KL-WON-1203`.
- "Een miljoen ton": `KL-WON-1204` ("Een miljard kg is een megaton"). Een miljoen ton is diezelfde eenheid in gewone woorden.
- Vooral aardgas. Stroom en stadswarmte zitten er niet in: `uitstoot-huishoudens.richtingOnderbouwing.toelichting`.
- Doel 2050 noemt deze reeks niet. Geen politiek doel in megaton voor alleen huishoudens: `politiekDoel` null. Bronnen WON-1216 (gebouwenvoorraad) en WON-1217 (nationale netto-uitstoot).
- Niet gemeten: frequentie en intensiteit, geen oorzaak, niet alle energiearmoede: aanvullend WON-1207 en `toelichting` ("21,3 procent is het aandeel personen onder 60 procent van de mediaan, niet alle energiearmoede"). Papierlast: subdoel `administratieve-lasten-verduurzaming.huidig.waarde` null. "De score beweegt dan niet" volgt daaruit: die gaten hebben geen meetellend cijfer.

## Wat mensen ervaren

Alleen problemen met `koppeling.subthema` `verduurzaming-woningvoorraad` in `onderzoek/wonen/signalering.json`: P-12, P-13, P-24 en P-27. Partijnamen zijn weggelaten.

- P-12: `omschrijving` en `omvang.waarde` 21.3. Bron WON-SIG-011: 503 duizend, 6 procent, 967 euro bij koop en 1.295 euro bij zeer slechte energiekwaliteit (de omschrijving noemt koop eerst, dan 967 en 1.295). Koppeling `warm-wonen-lage-inkomens`. Alleen 21,3 telt mee: `koppeling.toelichting` (TNO niet optellen).
- P-13: kwart bij koop, bijna de helft bij huur, 2024. Koppeling `niet-aangenaam-koel`. Telt niet mee: kader `rol` context, `huidig.waarde` null (geen landelijk totaal, geen schaal).
- P-24: 20 procent in 2024 ("één op de vijf"), 15 procent in 2021, 14 procent eigenaar-bewoners, 29 procent corporatie, 31 procent privaat. Koppeling `vocht-schimmel-klachten`. Telt niet mee: `rol` context, `schaal` null. De tekst zegt "eigenaar-bewoners", zoals de bron, niet alle eigenaren.
- P-27: `klasse` signaal. "Eén partij" vervangt de partijnaam. "In de belasting" vervangt fiscaal. Koppeling `KL-WON-1218`. Geen gemeten aandeel en geen eurobedrag: die toelichting en `administratieve-lasten-verduurzaming`.

## Wat het kabinet doet

Peildatum 31 oktober 2026: `inventaris.json` `peildatum` "2026-10-31".

- Subsidie, vrijwillig, isolatie, warmtepomp en andere maatregelen, niet zonnepanelen: `dossier.json` `m-isde.instrument`. "Andere maatregelen" vat zonneboiler, ventilatie, warmtenet en elektrische kookplaat samen. Zonnepanelen staan niet in die lijst.
- 499 miljoen in 2027: instrument `omvang` en citaat "€ 499 mln". Ongeveer 523 in 2025 en ongeveer 347 in 2030: dezelfde omvang rondt de tabel af. De tabelciteert 522.586 en 346.991. "Ongeveer" is die afronding naar hele miljoenen.
- Leningen, laag of middeninkomen en verenigingen van eigenaren: `m-warmtefonds.instrument`.
- Ongeveer 48 miljoen kas en ongeveer 24 miljoen kosten: `budgettair.waarde` 48.0295 en `kosten.waarde` 24.015, `kostenStatus` geschat. "Ongeveer" is de afronding. Gift en terugbetaling niet gesplitst: `instrument.omvang`.
- Hybride standaard vanaf 2029, uitzondering warmtenet, op de peildatum nog geen besluit: `m-hybride-norm.instrument` en `ijkpunt.json` `m-hybride-norm.toelichting`.
- Ontwerp in voorhang, label E, F of G uiterlijk 1 januari 2029 minstens label D: `inventaris.json` omschrijving huidig beleid ("nog in voorhang", "labelnorm D voor huur per 1 januari 2029").
- Verrekening stopt na 2026. Derving 819 miljoen per jaar, band 684 tot 847. Geen kosten voor de samenleving: `m-saldering-einde` `budgettair.waarde` -819, `laag` -847, `hoog` -684, `kosten.waarde` 0, `looptijd` tot en met 2026. De tekst noemt de absolute bedragen. Overdracht: `kostenStatus` bron met waarde 0 en methodiek 4.4.

## Maatregelen

Namen zonder partij. De partij staat in `dossier.json` `naam`, niet in de publiekstekst. Geen zin over afbouw: alle `afbouwJaren` zijn null, en de tekst noemt afbouw alleen als die jaren zijn ingevuld.

### m-sp-isolatie

- Toevoegen: publicatie `actie` toevoegen. 1,5 miljoen, huur en koop, tot 2030: `instrument`.
- 257 miljoen, band 40 tot 825, geschat. Geen begrotingsbedrag. Wie betaalt staat er niet bij: `kosten`, `budgettair` null, `kostenStatus` geschat, `instrument.omvang`.
- Eigenaar-bewoners en beide huurgroepen +1, particuliere verhuurders 0: publicatie `groepen`. De tekst noemt de verhuurders hier niet.

### m-gl-huurkorting

- Percentages en jaren: `instrument.instrument`.
- Overdracht van verhuurder naar huurder. Uitvoering 8 miljoen, geschat: `kosten.waarde` 8, `kostenStatus` geschat, `instrument.omvang`. De band 4 tot 16 staat in `kosten` en staat niet in deze korte tekst. Huurders +2 en +1, verhuurders -2: `groepen`.

### m-d66-batterijen

- Instrument en thuisbatterijen. 1 miljard cumulatief 2027 tot en met 2030, waarvan 0,4 miljard in 2030: `instrument.omvang`.
- 200 miljoen per jaar, voor samenleving en begroting: `kosten.waarde` 200 en `budgettair.waarde` 200, `kostenStatus` bron.
- Alleen eigenaar-bewoner +1, overige groepen en laagste inkomens 0: publicatie `groepen` en `laagsteInkomens`.

### m-hybride-norm

- Schrappen: `resultaat.json` `voorstel.geschrapt`. Inhoud en uitzondering warmtenet: `instrument`.
- 244 miljoen, band 5 tot 1.225, geschat. Begroting 5 miljoen: `kosten` en `budgettair.waarde` 5. De band 2 tot 10 van de begroting staat niet in de korte tekst.
- Bij schrappen keren de tekens om. Opgeslagen: eigenaar-bewoner -1, particuliere verhuurders -1, laagste inkomens -1. Na omkeren: vooruit.

### m-isde

- Schrappen: `voorstel.geschrapt`. Vrijwillig, isolatie, warmtepomp en vergelijkbare maatregelen: `instrument`.
- 177 miljoen, band 88,5 tot 354, geschat: `kosten` en `budgettair`.
- Eigenaar-bewoner +1 op de maatregel, dus bij schrappen achteruit. Per saldo in het pakket vooruit: pakketsom +2, hieronder.

### m-sah

- Schrappen alleen de vaststellingen. Nieuwe openstelling blijft: `geschrapt` bevat `m-sah`, `voorstel.maatregelIds` bevat `m-sah-warmteprojecten`.
- 22,8 miljoen in 2027 en 10,2 miljoen in 2030: `instrument.omvang`. 5,1 miljoen per jaar, geschat: `kosten.waarde` 5.1. De bovenkant 26,35 staat niet in de korte tekst.
- Huurders +1 op de maatregel, dus bij schrappen achteruit. Per saldo blijven beide huurgroepen vooruit: som +2 en +1.

## Afwijking

Alleen maatregelen met `ijkpunt.overeenstemming` "nee": `m-d66-batterijen` en `m-isde`. Bron: `ijkpunt.json` `toelichting`, gelijk aan de publicatie.

- Batterijen: advies tegen subsidie voor minder uitstoot of tegen een vol stroomnet. 40 tot 80 procent. Productie en recycling naar verwachting groter dan de winst in de Nederlandse stroomsector. De tekst zegt "kan", omdat de bron "naar hun verwachting" schrijft. Januari 2025: DNV 23 januari 2025, niet terugverdiend met meer eigen verbruik. Geen raming op gasuitstoot of warm wonen. 200 miljoen: `kosten.waarde`.
- ISDE: evaluatie 2019 tot en met 2023, continueren. 663 kiloton is in de tekst 663 duizend ton. Hard extra 17 procent en 95 duizend ton. Ruimere schatting 63 procent en 334 duizend ton. Alleen onderdelen die weinig opleveren verlagen, niet de hele regeling: citaat over lage doelmatigheid. 2,2 miljard euro in het basispad 2026 tot en met 2030. Het voorstel schrapt de regeling: `geschrapt`.

## Wie merkt iets

Pakketsom, teken omgekeerd bij schrappen. Bron: publicatie `groepen` en `laagsteInkomens`.

Eigenaar-bewoner: isolatie +1, huurkorting 0, batterijen +1, hybride -1 wordt +1, ISDE +1 wordt -1, SAH 0. Som +2.

Huur met toeslag: +1, +2, 0, 0, 0, +1 wordt -1. Som +2.

Huur zonder toeslag: +1, +1, 0, 0, 0, -1. Som +1. Daarom "minder ver".

Laagste inkomens: +1, +1, 0, -1 wordt +1, 0, +1 wordt -1. Som +2. Daarom "even ver".

Particuliere verhuurders: 0, -2, 0, -1 wordt +1, 0, 0. Som -1. De korting (-2) weegt zwaarder dan het voordeel van schrappen (+1).

De zes hoofdgroepen in `resultaat.json` `breedte.perGroep` zijn 2, 2, 1, 0, 0 en 0.

Ronde omvang, één decimaal of hele duizendtallen:

- 11.341.200 eigenaar-bewoners: publicatie `groepen` `aantalPersonen`. Ongeveer 11,3 miljoen.
- 2.443.800 huurders met toeslag. Ongeveer 2,4 miljoen.
- 3.722.300 huurders zonder toeslag. Ongeveer 3,7 miljoen.
- 1.652.400 huishoudens met een laag inkomen: `kader.json` `inkomensindeling.groepen[id=laag].aantalHuishoudens`. Ongeveer 1,7 miljoen huishoudens. Dat zijn huishoudens, geen personen.
- 375.890 particuliere verhuurders. Ongeveer 376 duizend. Zij wonen ook in een andere groep: `extraGroepen` en de groepsnaam (eigenaar-bewoners inclusief verhuurders die zelf in een koopwoning wonen).
- 289.000 institutioneel. 33.000 dakloos. 113.642 overig, ongeveer 114 duizend. Netto 0: `breedte.perGroep`. "Niet allemaal niets merken" is de leeswaarschuwing bij een groepsgemiddelde van nul. De maatregelen gaan over isolatie, huur, subsidies en de warmtepompplicht.

## Kosten

- 257, 8 en 200 miljoen: `m-sp-isolatie` (geschat), `m-gl-huurkorting` (geschat, uitvoering) en `m-d66-batterijen` (status bron, dus niet "naar schatting").
- Geen eigen dekking. Twee manieren, even zwaar: `dekking.eigen` false en `dekking.omschrijving` van die drie ("generieke lastenverzwaring naar draagkracht en generieke uitgavenverlaging", methodiek 4.4). Het model kiest niet.
- Schrappen: 244, 177 en 5,1 miljoen, alle drie geschat: `m-hybride-norm`, `m-isde`, `m-sah`.
- Niet optellen tot het bedrag per huishouden: de pagina toont `kostenPerHuishouden`, de mediaan van trekkingen. De tekst noemt die mediaan niet. `p10` en `p50` zijn negatief, dus het totaal kan een besparing zijn. De losse `kosten.waarde` zijn andere middens.

## Zekerheid

- Verschuiving naar stroom of warmte, eenmaal, niet nog eens bij klimaat, geen megaton in het klimaatplan: `kader.json` `toerekenregel.bindend` en `nietIngevuld`.
- Zonder warm wonen verandert het pakket: publicatie `gevoeligheid` variant "zonder subdoel warm-wonen-lage-inkomens", vergeleken met `resultaat.json` `voorstel.maatregelIds`. Afwezig: `m-gl-huurkorting`, `m-saldering-einde`, `m-warmtefonds`, `m-nip-rest`, `m-svoh`. Extra: `m-pvdd-huur-na-isolatie`, instrument "de huur pas verhogen na verplichte isolatie". De tekst noemt overlap, robuustheid en "beter" niet.
- Onbekende kosten blijven: `dossier.json` `m-epbd-tranches` en `m-warmtenet-overname`, `kostenStatus` onbekend. Beide staan in `voorstel.maatregelIds`. `resultaat.json` waarschuwt dat onbekende kosten op het huidige beleid blijven.

## Totstandkoming

- Peildatum 31 oktober 2026: `inventaris.json` `peildatum`.
- Drie normale rondes en een vierde, omgekeerde ronde die niet meetelt: `dossier.json` `scoringen` (drie keer `soort` normaal, één keer spiegel). De spiegel telt niet mee in de score.
- 1.000 trekkingen: `resultaat.json` `iteraties` 1000.
- Kader, maatregelenlijst en dossier goedgekeurd: `kader.json` subthema `status` goedgekeurd, `inventaris.json` `status` goedgekeurd, `dossier.json` `status` goedgekeurd.
- Berekening 3 november 2026: `resultaat.json` `berekend` "2026-11-03T08:23:46.667Z".

## Bewust niet in de korte tekst

- Basislijn, band en rekenwijze van de uitstoot (11,1 megaton, 9,2 tot 13,1). De opdracht vraagt die berekening niet uit te leggen.
- Sectoruitstoot 16,3 megaton, labelpercentages, koelte 40 tot 50 procent, meldingen over schimmel, en de regio's van energiearmoede.
- Kleinere lopende regelingen (onder meer Groningen, wijkaanpak, subsidie per huurwoning, lokale isolatie).
- Aantallen warmtepompen, eenheidsprijzen, en de bovenkant 26,35 miljoen bij de afwikkeling.
- Euro per ton, 37 procent en circa 790 miljoen. De 2,2 miljard staat wel in de afwijking.
- Afbouw. Er is geen `afbouwJaren`. De tekst zegt daarom niet dat afbouw ontbreekt.
