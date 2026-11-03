# Herkomst publiekstekst verduurzaming-woningvoorraad

Elk getal en elke feitelijke uitspraak in `publiek.json` staat hieronder, met bestand en veld. Afrondingen zijn gemarkeerd. Groepsrichtingen van het hele pakket zijn de som van `lib/data/publicatie/wonen-verduurzaming-woningvoorraad.json` `wijzigingen[].groepen` en `laagsteInkomens`, met omgekeerd teken bij `actie: schrappen`. Die som komt voor de zes hoofdgroepen overeen met `resultaat.json` `breedte.perGroep`.

Niet herhaald, omdat de pagina ze zelf toont: beleidsscore, marge van die score, bewijslabel, aantal maatregelen en pakketten, breedte, kosten per huishouden.

## Vraag, situatie, kernzin

- Vraag: vrije formulering van de twee meetellende subdoelen en de kosten. Geen getal. `kader.json` subthema `verduurzaming-woningvoorraad`, subdoelen `warm-wonen-lage-inkomens` en `uitstoot-huishoudens`, plus kosten.
- 21,3 procent, 2025, mensen onder 60 procent van het middelste inkomen, de woning niet voldoende warm houden: `kader.json` `warm-wonen-lage-inkomens.huidig.waarde` 21.3, `huidig.jaar` 2025. "Middelste inkomen" is de mediaan uit de indicator. "Niet voldoende warm houden" is de formulering van de indicator.
- Lager is beter, omdat de wet energiearmoede wil terugdringen. De wet noemt dit percentage niet: `richting` `lager-beter` en `richtingOnderbouwing.toelichting`. De richting is consensus, geen wet over dit percentage. Eurostat zegt niets over beter of slechter.
- Nederland zit rond het Europese midden. Laagste tien procent 8,1 en hoogste 32,2: `schaal` EU, `p10` 8.14 en `p90` 32.2. "8,1" is 8,14 afgerond op één decimaal. 32,2 staat al op één decimaal. Het midden van 8,14 en 32,2 is ongeveer 20,2. 21,3 ligt daarbij, niet bij 32,2. Daarom "rond het midden".
- Kernzin: eigenaar-bewoners, huurders met huurtoeslag en huishoudens met een laag inkomen het meest vooruit (pakketsom +2), particuliere verhuurders leveren in (pakketsom -1). Zie "Wie merkt iets".

## Wat we meten

- Twee cijfers tellen mee: `warm-wonen-lage-inkomens.rol` verdeling en `uitstoot-huishoudens.rol` doel.
- Zelfrapportage van 21,3: `richtingOnderbouwing.toelichting`. Geen politiek doel met een getal: `politiekDoel` null. De wet noemt het percentage niet: dezelfde toelichting.
- 11,8 megaton in 2025, voorlopig, definitief in februari 2027: `uitstoot-huishoudens.huidig.waarde` 11.8, `huidig.jaar` 2025, kennislacune `KL-WON-1203`.
- "11,8 miljoen ton" en "broeikasgas": `KL-WON-1204` (een megaton is een miljoen ton). De eenheid van de indicator is megaton CO2-equivalent.
- Vooral aardgas, zonder stroom en stadswarmte: `uitstoot-huishoudens.richtingOnderbouwing.toelichting`.
- Geen doel voor alleen huishoudens: `politiekDoel` null.
- 12,6 megaton, de laagste tien procent van 25 jaar: `schaal` `nl-25jaar`, `p10` 12.56. "12,6" is 12,56 afgerond op één decimaal. 11,8 ligt daaronder.
- De getoonde score stopt daardoor op 100: publicatie `subdoelen[id=uitstoot-huishoudens].nu` 100. Huidig beleid en voorstel hebben daar ook p50 100. Methodiek: de beleidsscore is begrensd op 0 en 100.
- Bij de pakketkeuze tellen effecten buiten die schaal wel mee: methodiek H11.15, de achterstand per trekking is onbegrensd. Alleen de getoonde score is begrensd. De kadertoelichting noemt daarbij dat verdere daling onbegrensd meetelt. De tekst zegt niet dat een stijging onder 12,6 geen punten kost.
- Niet gemeten: hoe vaak of hoe erg de kou is, de oorzaak, alle energiearmoede: aanvullend WON-1207 en de toelichting bij 21,3. Papierlast van eigenaren en verhuurders: subdoel `administratieve-lasten-verduurzaming.huidig.waarde` null. "De score beweegt daar niet van" volgt daaruit: die gaten hebben geen meetellend cijfer.

## Wat mensen ervaren

Alleen problemen met koppeling naar dit subthema die een ervaren probleem zijn: P-12, P-13 en P-24 in `onderzoek/wonen/signalering.json`. P-27 (klasse signaal, één partij) staat niet in de tekst. Geen partijnaam en geen tegenovergesteld partijstandpunt ernaast.

- P-12, andere definitie: `signalering.json` P-12, bron WON-SIG-011. 503 duizend huishoudens, 6 procent van alle huishoudens, gemiddeld 967 euro per jaar tekort bij koop en 1.295 euro per jaar bij zeer slechte energiekwaliteit. "Gemiddeld" en "per jaar" staan in die bron. De tekst noemt dit een andere definitie, niet dezelfde vraag met een ander antwoord.
- Alleen 21,3 procent telt mee. De 503 duizend worden niet opgeteld: koppeling `warm-wonen-lage-inkomens`, toelichting dat de TNO-telling niet wordt opgeteld bij de SILC-indicator.
- P-13: kwart bij een koopwoning, bijna de helft bij huur, 2024. Koppeling `niet-aangenaam-koel`. Telt niet mee: kader `rol` context, `huidig.waarde` null. "Geen cijfer om Nederland met andere landen of met vroeger te vergelijken" is die lege schaal in gewone woorden.
- P-24: 20 procent in 2024, 15 procent in 2021, 14 procent eigenaar-bewoners, 29 procent corporatiehuur, 31 procent private huur. "Naar eigen zeggen" volgt de bron. Koppeling `vocht-schimmel-klachten`. Zelfde reden dat het niet meetelt: `rol` context, geen schaal.

## Wat het kabinet doet

Peildatum van het beleid is 31 oktober 2026: `inventaris.json` `peildatum` "2026-10-31". Die datum staat bij de hybride norm, niet als losse zin bovenaan.

- Vrijwillige subsidie voor isolatie, een warmtepomp en andere maatregelen, niet voor zonnepanelen, voor eigenaren en huishoudens: `dossier.json` `m-isde.instrument`. "Andere maatregelen" vat zonneboiler, ventilatie en vergelijkbare posten uit het instrument samen. Doelgroep in het instrument: huishoudens en woningeigenaren.
- 499 miljoen euro in 2027: instrument `omvang`. Ongeveer 523 miljoen in 2025 en ongeveer 347 miljoen in 2030: dezelfde omvang rondt 522.586 en 346.991 af op hele miljoenen. "Ongeveer" is die afronding.
- Leningen voor laag of middeninkomen en verenigingen van eigenaren: `m-warmtefonds.instrument`.
- 96 miljoen euro in 2030, daarna niets: `inventaris.json` `m-warmtefonds.instrument` en `kosten.toelichting`. De bron noemt 96,059 miljoen kas in 2030 en 0 daarna. "96" is die afronding.
- Uitgave van de overheid gemiddeld ongeveer 48 miljoen per jaar: `dossier.json` `m-warmtefonds.budgettair.waarde` 48.0295. Dat is het gemiddelde van 96,059 in 2030 en 0 in 2035 (H11.53). "Ongeveer 48" is die afronding.
- Kosten voor de samenleving geschat op ongeveer 24 miljoen, rentekorting en niet de hele som. Die splitsing staat niet in de bron: `kosten.waarde` 24.015, `kostenStatus` geschat, `inventaris.json` `kosten.toelichting`. De bron splitst schenking, rentekorting en hoofdsom niet. Aanname in het model: de rentekorting is de helft van de kas in 2030 (48,030), en het horizon-gemiddelde met 0 in 2035 is 24,015. De tekst zegt niet dat de bron zelf de helft als uitgave en een kwart als kosten noemt.
- Hybride warmtepomp vanaf 2029 bij een nieuwe cv-ketel, behalve bij een warmtenet. Op 31 oktober 2026 nog geen besluit: `m-hybride-norm.instrument` en `ijkpunt.json` `m-hybride-norm.toelichting` ("op de peildatum nog geen vastgesteld besluit").
- Ontwerp, huur met energielabel E, F of G uiterlijk 1 januari 2029 op minstens label D: `inventaris.json` omschrijving huidig beleid (labelnorm D, nog in voorhang). "Energielabel, de score voor energiegebruik" is de uitleg van dat label in gewone woorden. "In voorhang" staat niet in de korte tekst.
- Salderen met stroom van zonnepanelen stopt na 2026. In 2026 loopt de overheid 819 miljoen euro mis. Voor 2025 noemen bronnen 847 en 684 miljoen: `m-saldering-einde.instrument.omvang` en `budgettair` -819, laag -847, hoog -684. 819 is 2026 (begroting). 847 is de begroting voor 2025. 684 is PBL voor 2025. Het zijn geen marge rond 819. Geen kosten voor de samenleving: `kosten.waarde` 0, `kostenStatus` bron. "Verschuiving tussen huishoudens en de overheid" is die nul.
- Ook blijven staan. Isolatie en ventilatie in Groningen en Noord-Drenthe, 143 miljoen in 2030: `m-groningen-isolatie.instrument.omvang`, 143,023 miljoen in 2030, afgerond 143. Dat totaal is isolatie en ventilatie plus uitvoering, ontzorging en kleinere posten. De tekst noemt de hoofdzaken isolatie en ventilatie en het afgeronde totaal, niet elke deelpost.
- Wijken met energiearmoede, 135 miljoen per jaar vanaf 2029: `m-nplv`, `kosten.waarde` 135, `kostenStatus` bron, omvang 2029 tot en met 2035.
- Gemeenten, 45 miljoen in 2026 en 2027: `m-energiearmoede-gemeenten.instrument.omvang`. De 5 miljoen in 2028 staat niet in de korte tekst.
- Subsidie voor verhuurders en voor verenigingen van eigenaren: `m-svoh` en `m-svve`, beide onderdeel van het huidige beleid en niet geschrapt. Geen bedrag in de tekst.

## Maatregelen

Namen zonder partij. De partij staat in `dossier.json` `naam`, niet in de publiekstekst. Geen zin over afbouw: `afbouwJaren` is null.

### m-sp-isolatie

- Toevoegen. Tot 2030, 1,5 miljoen slecht geïsoleerde huur- en koopwoningen: `instrument`.
- Kosten geschat op 257 miljoen euro per jaar, marge 40 tot 825. Wie betaalt staat er niet bij: `kosten` 257, laag 40, hoog 825, `kostenStatus` geschat, `budgettair` null. `inventaris.json` `kosten.toelichting`: 257 is netto na de gasbesparing in euro. De tekst noemt die aftrek niet apart, wel dat onbekend is wie betaalt.
- Eigenaren en huurders gaan vooruit op alleen de lagere energierekening: scoring `groepseffecten`, het voordeel dat meetelt is de lagere rekening bij de bewoner. Bij een groter programma gaat ongeveer 15 procent van de eigenaren en particuliere huurders meer dan 1 procent achteruit: `ijkpunt.json` `m-sp-isolatie.toelichting` en citaat WON-IJK5-006. Die studie rekent een grotere voorraad dan 1,5 miljoen. "Ongeveer" staat in die toelichting. Niet "15 procent van alle huurders": corporatiehuurders zitten niet in dat percentage.

### m-gl-huurkorting

- Labelnorm, de score voor energiegebruik. Percentages en jaren: `instrument`. Label E, F of G: 15 procent vanaf 2029 en 40 procent vanaf 2034. Label D: 15 procent vanaf 2032 en 25 procent vanaf 2034. Plus 15 procent vanaf 2034 als de isolatiestandaard mist.
- De huur gaat van verhuurder naar huurder, ook van corporaties. Zij vormen geen eigen groep: `ijkpunt.json` toelichting (overdracht) en scoring `incidentie` (zelfde huurkorting voor corporaties en andere verhuurders). `kader.json` heeft geen groep corporaties. Corporaties zijn organisaties, geen inwonersgroep.
- Uitvoering naar schatting 8 miljoen euro per jaar: `kosten.waarde` 8, `kostenStatus` geschat. De marge 4 tot 16 staat niet in de korte tekst.

### m-d66-batterijen

- Geld zodat huishoudens zonnestroom meer zelf gebruiken, onder meer met thuisbatterijen. 1 miljard euro van 2027 tot en met 2030, waarvan 0,4 miljard in 2030: `instrument.omvang`.
- Gemiddeld 200 miljoen euro per jaar, daarna geen budget: `kosten.waarde` 200 en `budgettair.waarde` 200, `kostenStatus` bron. Horizon H11.53: 400 miljoen in 2030 en 0 in 2035, gemiddelde 200. Geen "geschat": de status is bron.
- Alleen eigenaar-bewoners gaan vooruit, door het voordeel bij zonnepanelen: publicatie `groepen`, alleen eigenaar-bewoner netto +1. De andere groepen en de laagste inkomens zijn 0. Het voordeel is hieronder bij de afwijking uitgewerkt.

### m-hybride-norm

- Het voorstel schrapt de aangekondigde plicht vanaf 2029, behalve op een warmtenet: `instrument` en `resultaat.json` `voorstel.geschrapt`. "Aangekondigde" omdat er op 31 oktober 2026 nog geen besluit was (`ijkpunt.json`).
- Naar schatting 244 miljoen euro per jaar, marge 5 tot 1.225, netto na de gasbesparing: `kosten` 244, laag 5, hoog 1225, `kostenStatus` geschat. `inventaris.json` `kosten.toelichting`: de gasbesparing gaat eraf. "1.225" is 1225 met een duizendtalpunt. Bij 5 miljoen overheidsuitgave: `budgettair.waarde` 5. Dat begrotingsbedrag is niet de geschatte 244.
- De raming noemt dit het grootste uitstoteffect voor gebouwen richting 2040, dus schrappen kan de uitstoot verhogen: `ijkpunt.json` citaat WON-IJK5-001, "In de gebouwde omgeving komt het grootste effect van het aanvullende beleid voor 2040 voor rekening van de normering van hybride warmtepompen." De toelichting: schrappen wijkt af van die 2040-toerekening. De tekst noemt geen megaton voor dit schrappen en zegt niet dat de berekening die stijging overslaat.

### m-isde

- Schrappen. Vrijwillig, voor eigenaren en huishoudens. Isolatie, warmtepomp en vergelijkbare maatregelen: `instrument`.
- Naar schatting 177 miljoen euro per jaar, marge 88,5 tot 354: `kosten` en `budgettair`, `kostenStatus` geschat. 177 is het gemiddelde van 354 in 2030 (347 subsidie plus een aangenomen 7 uitvoering) en 0 in 2035. "88,5" is 88.5.
- Eigenaar-bewoners leveren de subsidie in en gaan op deze maatregel achteruit: opgeslagen groepsscore eigenaar-bewoner positief, bij schrappen het tegengestelde teken. Per saldo in het pakket blijven zij vooruit: pakketsom +2, bij "Wie merkt iets".

### m-sah

- Alleen de vaststelling van al toegekende subsidies voor gasvrije huurwoningen vervalt. De nieuwe openstelling blijft: `geschrapt` bevat `m-sah`, `voorstel.maatregelIds` bevat `m-sah-warmteprojecten`. Doelgroep: verhuurders, niet huurders. Geen "huursubsidie".
- In 2027 22,8 miljoen euro, in 2030 10,2 miljoen: `instrument.omvang`. Naar schatting 5,1 miljoen per jaar: `kosten.waarde` 5.1, `kostenStatus` geschat. De bovenkant 26,35 staat niet in de korte tekst.
- De toegezegde subsidie wordt niet uitbetaald: lezing van het schrappen van de vaststelling. Het instrument zegt "vaststelling", niet letterlijk "niet uitbetaald".
- Huurders krijgen minder verbeteringen maar blijven vooruit: de subsidie verbetert de huurwoning. Bij schrappen gaat dat voordeel voor huurders achteruit op deze maatregel. In het pakket blijven huurders met toeslag op +2 en zonder toeslag op +1.
- De evaluatie raadt aan wel vast te stellen: `ijkpunt.json` `m-sah.toelichting`, "niet om toegekende subsidies niet vast te stellen". Overeenstemming is "gemengd", niet "nee", dus geen apart afwijkingsblok. De zin staat in de maatregeltekst tot het ijkpunt is heroverwogen.

## Afwijking

Alleen maatregelen met `ijkpunt.overeenstemming` "nee": `m-d66-batterijen` en `m-isde`.

### Batterijen

- Studies raden subsidie op thuisbatterijen af voor minder uitstoot of een vol stroomnet. Een sluitende rekening vergt 40 tot 80 procent van de aankoop. Productie en recycling stoten naar verwachting meer uit dan de winst in de stroomsector. In januari 2025 verdient de batterij zich niet terug: `ijkpunt.json` `m-d66-batterijen.toelichting` en bronnen WON-IJK5-007 en WON-IJK5-009. "Naar verwachting" volgt de bron. Niet "kan".
- Toch 200 miljoen euro per jaar: `kosten.waarde` 200.
- Uitstoot van huishoudens: nul. Drie normale scoringen, effect `uitstoot-huishoudens` waarde 0 in 2030 en 2035. Run 1: warm wonen "?" (niet ingevuld). Run 2 en 3: warm wonen waarde 0. Elektriciteit staat niet op de gasreeks.
- Voordeel dat meetelt: eigenaar-bewoners met zonnepanelen, onder meer een lagere stroomrekening. De kosten tellen ook mee. Run 1: neveneffect D1 +1, "Voordeel bij wie al panelen heeft", en groep eigenaar-bewoner positief, "Baat bij huishoudens met panelen". Run 2: geen neveneffecten, groep "De subsidie komt bij eigenaar-bewoners terecht". Run 3: neveneffect D1 +1, "Meer eigen gebruik kan de elektriciteitsrekening verlagen", en dezelfde groep positief. De 200 miljoen staan in `kosten` en in de houdbaarheidscheck. De tekst zegt niet dat de rekening zwaarder weegt dan de kosten, en niet dat dit het enige voordeel is.
- Geen megaton voor het stroomnet. Twee beoordelingen tellen een productie-effect zonder getal: run 1 en run 3, `checks.klimaat` score +1, toelichting dat de KEV geen megaton geeft. Run 2: klimaatscore 0. Geen van de drie vult een megaton voor het net in.

### ISDE

- De evaluatie (2019-2023) raadt aan door te gaan. Bruto 663 duizend ton per jaar minder. Hard extra 17 procent (95 duizend ton), ruimer 63 procent (334 duizend ton). Alleen delen met weinig opbrengst zouden omlaag: `ijkpunt.json` `m-isde.toelichting` en citaten WON-IJK5-002. 663 kiloton is in de tekst 663 duizend ton. De evaluatie wil de regeling laten doorlopen en alleen maatregelen met een lage doelmatigheid verlagen, niet de hele regeling schrappen.
- Tot 2030 staat 2,2 miljard euro in de raming: citaat WON-IJK5-001, ISDE-budget in het basispad 2026 tot en met 2030.
- Het voorstel schrapt toch: `voorstel.geschrapt`.
- Effect geschat als klein: ongeveer 0,33 megaton hoger, een eigen schatting, dicht bij die 334 duizend ton. De drie normale runs schatten het effect van de subsidie zelf (niet van het schrappen) op `uitstoot-huishoudens`, alle drie `aanname` true:
  - run 1: -0,3288 megaton, band -1,1507 tot -0,0164
  - run 2: -0,3288 megaton, band -1,110 tot -0,096
  - run 3: -0,3432 megaton, band -0,6679 tot -0,095
  Een negatief getal is minder uitstoot door de subsidie. Schrappen keert het teken om, dus ongeveer 0,33 megaton hoger. "Ongeveer 0,33" vat de drie middens. Er is geen gecombineerde band: de banden verschillen. 0,33 megaton is 330 duizend ton, dicht bij de ruimere 334 duizend ton van de evaluatie en boven de harde 95 duizend ton. "Klein" zet die 0,33 naast de 11,8 megaton van 2025. De tekst zegt niet dat de modelschatting kleiner is dan de evaluatie, en niet dat een stijging onder 12,6 geen punten kost.
- Naar schatting 177 miljoen euro per jaar lagere kosten telt mee: `kosten.waarde` 177, `kostenStatus` geschat. Dat is de besparing door schrappen in de pakketkeuze.

## Wie merkt iets

Pakketsom, teken omgekeerd bij schrappen. Bron: publicatie `groepen` en `laagsteInkomens`.

Eigenaar-bewoner: isolatie +1, huurkorting 0, batterijen +1, hybride -1 wordt +1, ISDE +1 wordt -1, SAH 0. Som +2. Daarom vooruit door isolatie, zonnestroom en het wegvallen van de aangekondigde warmtepompplicht, en achteruit door het inleveren van de subsidie voor isolatie en warmtepompen. Per saldo vooruit.

Huur met toeslag: isolatie +1, huurkorting +2, batterijen 0, hybride 0, ISDE 0, SAH +1 wordt -1. Som +2. "Even ver" is dezelfde stap als de eigenaar-bewoners. De achteruitgang is het niet uitbetalen van subsidies voor gasvrije huurwoningen. Die subsidie gaat naar verhuurders (`m-sah.instrument.doelgroep`), niet naar huurders. Huurders krijgen daardoor minder verbetering aan de woning.

Huur zonder toeslag: isolatie +1, huurkorting +1, batterijen 0, hybride 0, ISDE 0, SAH +1 wordt -1. Som +1. "Minder ver" omdat de huurkorting hier +1 is en bij huurders met toeslag +2.

Laagste inkomens: isolatie +1, huurkorting +1, batterijen 0, hybride -1 wordt +1, ISDE 0, SAH +1 wordt -1. Som +2. "Even ver" is weer +2.

Aantallen, afgerond:

- 11.341.200 eigenaar-bewoners: publicatie `groepen` `aantalPersonen`. Ongeveer 11,3 miljoen.
- 2.443.800 huurders met toeslag. Ongeveer 2,4 miljoen.
- 3.722.300 huurders zonder toeslag. Ongeveer 3,7 miljoen.
- 1.652.400 huishoudens: `kader.json` `inkomensindeling`, eerste kwintiel, de laagste 20 procent van de huishoudens. Ongeveer 1,7 miljoen huishoudens. Dat zijn huishoudens, geen personen.
- 375.890 particuliere verhuurders. Ongeveer 376 duizend. Zij wonen ook in een andere groep: de groepsnaam (eigenaar-bewoners inclusief verhuurders die zelf in een koopwoning wonen).
- Corporaties en andere verhuurders krijgen ook minder huur en vormen geen eigen groep: zie m-gl-huurkorting.
- 289.000 institutioneel. 33.000 dakloos. 113.642 overig, ongeveer 114 duizend, particuliere huishoudens zonder waargenomen inkomen. Netto 0: `breedte.perGroep` (2, 2, 1, 0, 0, 0). "Geen effect vastgesteld" is "?" of 0 in de runs, niet "de maatregelen gaan niet over opvang". "Dat betekent niet dat zij niets merken" is de leeswaarschuwing bij een groepsgemiddelde van nul.

Directe effecten. Belasting omhoog raakt hogere inkomens. Uitgaven omlaag kunnen lage inkomens en huurders met toeslag raken. De drie toevoegingen hebben `dekking.eigen` false. De runs schrijven dat het groepscijfer het directe effect is en dat de dekking dat cijfer kan verschuiven. Standaarddekking a is een lastenverzwaring naar draagkracht. Standaarddekking b is een generieke uitgavenverlaging. Methodiek 5.3 noemt groepseffecten inclusief de lasten van de dekking. De tekst volgt de runs: de getoonde groepsrichting is het directe effect, en noemt de dekking er apart bij.

## Kosten

- Samen 465 miljoen euro per jaar, deels geschat, zonder eigen dekking: 257 (`m-sp-isolatie`, geschat) plus 8 (`m-gl-huurkorting`, geschat, uitvoering) plus 200 (`m-d66-batterijen`, status bron). 257 + 8 + 200 = 465. "Deels geschat" omdat 257 en 8 geschat zijn en 200 een bron is.
- Belasting omhoog en uitgaven omlaag wegen even zwaar: `dekking.omschrijving` van die drie, methodiek 4.4. Het model kiest niet tussen de twee.
- De bedragen bij de maatregelen zijn gemiddelden over 2030 en 2035 (H11.53). Na 2030 staat bij de subsidies geen budget, daarom liggen ze lager dan in 2027: ISDE 499 in 2027 tegen horizon 177, batterijen 0,4 miljard in 2030 en daarna geen budget, SAH 22,8 in 2027 tegen horizon 5,1. De geschrapte bedragen 244, 177 en 5,1 staan bij de maatregelen, niet nog eens in deze alinea. Alle drie zijn geschat.
- De tekst telt deze miljoenen niet op bij het bedrag per huishouden. Dat bedrag toont de pagina uit `kostenPerHuishouden`.

## Zekerheid

- Een warmtepomp of warmtenet verlaagt het gas, ook als uitstoot naar stroom of warmte verschuift. Dat telt eenmaal, niet nogmaals bij het thema klimaat en energie. De grootte staat niet als megaton in de raming van de planbureaus: `kader.json` `toerekenregel`. "Raming van de planbureaus" is de KEV, geen klimaatplan.
- Zonder het cijfer over warm wonen verandert het pakket: `resultaat.json` `gevoeligheid`, variant "zonder subdoel warm-wonen-lage-inkomens", vergeleken met `voorstel.maatregelIds`. Afwezig: `m-gl-huurkorting`, `m-saldering-einde`, `m-warmtefonds`, `m-nip-rest`, `m-svoh`. Extra: `m-pvdd-huur-na-isolatie`.
- "Kleine restregel van het isolatieprogramma" is `m-nip-rest`, niet de ISDE. "Subsidie voor verhuurders (SVOH)" is `m-svoh`. "De huur mag pas omhoog na verplichte isolatie" is het instrument van `m-pvdd-huur-na-isolatie`.
- Onbekende kosten blijven op het huidige beleid: `m-epbd-tranches` (adviesorgaan, Europese gebouwregels) en `m-warmtenet-overname` (kabinet, koopprijs boven de geboekte storting). Beide hebben `kostenStatus` onbekend en blijven in het voorstel.
- Ook 19 andere voorstellen doen niet mee, omdat hun kosten onbekend zijn. `dossier.json` telt 21 maatregelen met `kostenStatus` onbekend. Twee daarvan zijn huidig beleid (de twee hierboven). De andere 19 staan in `resultaat.json` `waarschuwingen` en doen niet mee. Daar zit één buitenlands voorstel bij (`m-de-gmodg`). De tekst noemt ze niet allemaal partijen of adviesraden.
- De vergelijking met planbureaus is van 2 november 2026 en nog een concept: `ijkpunt.json` `status` concept, `peildatum` "2026-11-02".

## Totstandkoming

- Peildatum 31 oktober 2026: `inventaris.json` `peildatum`.
- Drie beoordelaars scoorden apart, zonder de naam van de indiener. Een omgekeerde vierde ronde telt niet mee: `dossier.json` `scoringen`, drie keer `run.soort` normaal en één keer spiegel. De spiegel telt niet mee.
- "Het model koos met 1.000 trekkingen": het rekenmodel koos het pakket. `resultaat.json` `iteraties` 1000. "1.000" is 1000.
- Kader, maatregelenlijst en dossier zijn goedgekeurd: `kader.json` subthema `status` goedgekeurd, `inventaris.json` `status` goedgekeurd, `dossier.json` `status` goedgekeurd. "Maatregelenlijst" is de inventaris.
- De berekening is van 3 november 2026: `resultaat.json` `berekend` "2026-11-03T08:23:46.667Z".

## Bewust niet in de korte tekst

- P-27 en elk ander partijstandpunt.
- De zin dat een stijging van de uitstoot onder 12,6 megaton geen punten kost.
- Een gecombineerde band om de drie schattingen van 0,33 megaton.
- Dat de stroomrekening van batterijen zwaarder weegt dan 200 miljoen, of dat het stroomnet niet meetelt.
- Euro per ton, 37 procent, circa 790 miljoen en de bovenkant 26,35 miljoen.
- Het bedrag per huishouden en de beleidsscore. Die toont de pagina.
