# Herkomst publiekstekst dakloosheid-sociale-huur

Elk getal en elke feitelijke uitspraak in `publiek.json` staat hieronder met bestand en veld. Afgeronde getallen hebben in de publiekstekst het woord ongeveer, behalve 33 duizend: dat is 33000 personen. Partijnamen staan niet in de tekst. De sleutels `m-briefadres-volt`, `m-uitzetting-financieel-pvdd` en `m-terugkeer-cda` zijn de maatregel-id's uit de data. De zichtbare naam en tekst noemen de partij niet.

Niet herhaald, omdat de pagina ze zelf toont: beleidsscore, marge, bewijslabel, aandeel bewijs, aantal maatregelen en pakketten, breedtepercentages, aantal afgevallen combinaties, kosten per huishouden, robuustheid, toevalstreffer, en de vaste zin dat een maatregel buiten de beoordeling blijft staan.

`watMensenErvaren` bevat vijf problemen met `koppeling.subthema` dakloosheid-sociale-huur. Dat zijn de drie brede (P-14, P-06, P-26) en twee signalen met een telling (P-16, P-28). De signalen P-15, P-18 en P-21 horen ook bij dit subthema, maar vallen buiten de limiet van vijf.

`afwijking` heeft alleen `m-urgentie-wet`. De sleutel `m-bw-integratie` is verwijderd: de pagina toont `afwijking` alleen bij `wijzigingen`, en deze maatregel staat in `buitenBeoordeling`. `ijkpunt.json` zet haar nog op geschrapt en `overeenstemming` nee. Dat bestand is in deze herstelronde niet gewijzigd.

`resultaat.json` (berekend 2026-11-03T08:24:56) heeft nog geen veld `uitsplitsing`. De verdeling is nagelopen met de functie `uitsplitsing` in `lib/rekenmodel/subthema.ts`, op `resultaat.json` `voorstel.maatregelIds`. Dat is dezelfde functie als `scripts/reken.ts`. Uitkomst: totaal 10,075072763380476, gelijk aan `achterstand.p50`; meetcijfers 0; kosten 0; bijeffecten gelijk aan het totaal. Het midden van de achterstand komt dus geheel uit bijeffecten. `kostenPerHuishouden.p50` is positief: de kosten per huishouden zijn hoger. De tekst noemt die getallen niet, omdat de pagina ze toont zodra het veld in de publicatie staat.

De gewichten hieronder zijn medianen over de drie normale runs in `dossier.json`. Ontbreekt een score in een run, dan telt die als 0. Een controle overschrijft een neveneffect op hetzelfde doel: vrijheid en regeldruk op D5, klimaat op D7, houdbaarheid op D8. Toegevoegde maatregelen tellen mee zoals gescoord. Bij de geschrapte voorrangsregeling keren de tekens om.

Alle tekstvelden samen zijn 9.500 tekens. Een paar eerder goedgekeurde zinnen zijn daarvoor korter, zonder een getal weg te laten. De som "ongeveer een derde" bij geluid staat niet meer als zin; 7 en 26 procent staan er nog.

## vraag, situatie, kernzin

- Wachten op een sociale huurwoning, dakloosheid, slechte woning, vooruitgang en inleveren: `onderzoek/wonen/kader.json`, subthema `dakloosheid-sociale-huur`, en de subdoelen zoektijd, voorrang, huisuitzettingen, dakloze mensen en zware woondeprivatie. De vraag legt geen beleidsdoel in de zin.
- 33 duizend, 18 tot 65 jaar, begin 2024, naar schatting: `kader.json` `dakloze-mensen.huidig` (waarde 33.0, jaar 2024, eenheid x 1.000 personen) en de indicator "registers plus bijschatting". Zelfde aantal: `lib/data/publicatie/wonen-dakloosheid-sociale-huur.json` groep `dak-en-thuisloos.aantalPersonen` 33000.
- Meer dan 26,6 duizend in 2022: `kader.json` `dakloze-mensen.basislijn` (WON-1303). Geen oordeel "slecht": de bron geeft alleen het aantal.
- Terugbrengen tot nul: `dakloze-mensen.politiekDoel.waarde` 0.
- Dakloze mensen en huurders met huurtoeslag het meest vooruit (netto 2): `publicatie.breedte.perGroep`, groepen `dak-en-thuisloos` en `huur-met-huurtoeslag`.
- Dakloze gezinnen met kinderen verliezen hun voorrang: `publicatie.wijzigingen[id=m-urgentie-wet]`, actie schrappen. Op de regeling zelf staat `dak-en-thuisloos` op plus. Schrappen haalt die plus weg. `dossier.json` groepseffect: ouders in gezinnen zonder verblijfplaats kunnen in de dakloze groep vallen.
- Particuliere verhuurders leveren in op het uitzettingsverbod om geldproblemen (netto -1): `publicatie.wijzigingen[id=m-uitzetting-financieel-pvdd].groepen`, groep `particuliere-verhuurders`. Zij zitten niet in `breedte.perGroep` (`publicatie.extraGroepen`).

## watWeMeten

- Reeks 26,6 (2022), 30,6 (2023), 33,0 (2024), naar schatting: `kader.json` `dakloze-mensen.basislijn` (WON-1303, WON-1302, WON-1301).
- Fors en structureel terugdringen, gekoppeld aan beëindigen in 2030, en de kamerbrief noemt nul: `dakloze-mensen.politiekDoel.waarde` 0, soort kabinet, en kennislacune `KL-WON-1301` (citaat "fors en structureel terug te dringen"; de zin erna noemt beëindigen in 2030; de brief vertaalt dat als nul).
- Ernstig ontoereikend wonen: indicator van `zware-woondeprivatie-laag` en `zware-woondeprivatie-kinderen`. "Te volle woning" is overbewoning. "Geen bad of douche en geen toilet in de woning" is de indicatorzin "geen bad of douche en geen binnentoilet". "Of te donker" en lekkage staan in dezelfde indicator.
- 5,4 procent, 2023, onder 60 procent van het mediaaninkomen: `zware-woondeprivatie-laag.huidig`. "Middelste inkomen" is het mediaaninkomen. "Naar schatting": statusvlag e.
- 2,2 procent, kinderen, 2023: `zware-woondeprivatie-kinderen.huidig`. Kinderen zijn personen jonger dan 18 jaar. Status geschat: statusvlag e.
- Beide tellen mee: rol verdeling en rol doel, schaal niet null. Geen apart streefgetal: `politiekDoel` null bij beide subdoelen.
- Die grens (60 procent van de mediaan) is niet de 20 procent huishoudens met het laagste inkomen: `KL-WON-1306`. "20 procent met het laagste inkomen" is het eerste kwintiel (methodiek H11.18).
- Kinderen, 65-plussers en mensen buiten de registers vallen buiten de telling: `KL-WON-1301`.
- Vertrek kan het aantal laten dalen: `dossier.json` effect `m-terugkeer-cda` op `dakloze-mensen` (het aantal daalt alleen als zij in de schatting zitten en vertrekken).
- Een briefadres kan het aantal laten stijgen zonder woning: `dossier.json` effect `m-briefadres-volt` op `dakloze-mensen` ("Versoepelen kan de registratie verhogen zonder dat iemand een woning krijgt").
- Een lager aantal hoeft niet te betekenen dat iemands situatie beter is: dezelfde twee effecten plus `KL-WON-1301` (de telling laat groepen weg).
- Wel mee: `dakloze-mensen`, `zware-woondeprivatie-laag`, `zware-woondeprivatie-kinderen` en `maatschappelijke-kosten`.
- Uitzettingen, zoektijd, corporatiewoningen, voorrang, papierwerk en geluid zijn alleen context: die subdoelen hebben schaal null of rol context. "Geen doel of vergelijkbare reeks" is die schaal null of het ontbreken van een politiek doel (`KL-WON-1302` voor zoektijd).

## watMensenErvaren

Klasse, omschrijving en koppeling: `onderzoek/wonen/signalering.json`.

- P-14. 33 duizend op 1 januari 2024, 18 tot 65 jaar. "Bijna 27 duizend" in de omschrijving is hier 26,6 duizend, uit `kader.json` `dakloze-mensen.basislijn` (2022). Kinderen en 65-plussers: omschrijving. Telt mee tegen nul, niet tegen andere landen: koppelingstoelichting (schaal anker, geen Europese vergelijking) en `politiekDoel` 0.
- P-06. 28 maanden in 2024, alleen wie in de afgelopen twee jaar naar een corporatiewoning verhuisde: `kader.json` `zoektijd-corporatie.huidig` en `signalering.json` P-06. Kop noemt 29 maanden: dezelfde toelichting in het kader. Private huur negen maanden: omschrijving P-06. Telt niet mee: schaal null, twee metingen (27 en 28 maanden), alleen geslaagde verhuizers (`KL-WON-1302`). "Weinig metingen" is die twee metingen.
- P-16. Stijging van 10 procent tot ongeveer 1300 in 2024. Bronzin "zo'n 1.300"; in de tekst zonder duizendtalpunt. Enquête, doorgerekend naar de sector: omschrijving P-16. Telt niet mee omdat niet elk jaar dezelfde corporaties meedoen: `kader.json` basislijn `huisuitzettingen-corporaties` en schaal null.
- P-26. 7, 26 en 66 procent, jaar 2024: `kader.json` `geluidsoverlast-woning.huidig`. 7 plus 26 is ongeveer een derde, zoals de omschrijving van P-26. Die som staat niet apart in de tekst. Alle bewoners. Telt niet mee: rol context, geen richting uit de enquête.
- P-28. 31 van de 79 en 46 van de 87: omschrijving. Geen jaartal bij het vragenlijstvenster, daarom ook niet in de tekst. Geen meting van alle bewoners van instellingen: koppelingstoelichting (`KL-WON-1316`).

## watHetKabinetDoet

Bron, tenzij anders genoemd: `onderzoek/wonen/dakloosheid-sociale-huur/dossier.json` `maatregelen` en `inventaris.json` `huidigBeleid` of de maatregeltoelichting.

- Ongeveer 385 miljoen per jaar, gemeenten die voor een regio de opvang regelen: `m-dumo-opvang` (385,057 miljoen, afgerond 385). "Centrumgemeenten" in het instrument is die omschrijving.
- 55 miljoen euro per jaar, gemeenten, van opvang naar een woning met begeleiding: `m-nad-55`. Doelgroep in het dossier is "Gemeenten", niet alleen centrumgemeenten. Instrumentzin over Wonen Eerst en preventie.
- 13 miljoen euro per jaar, 2026 tot en met 2028, dakloze EU-burgers zonder recht op voorzieningen: `m-eu-opvang-13.instrument`. "Zonder recht op voorzieningen" is "niet-rechthebbende".
- Tien regio's, woonzorgproef: `m-wlz-pilots` (omvang "Tien regio's", pilots passende woonzorg).
- Statushouders zijn mensen met een verblijfsvergunning: het dossier gebruikt bij de taak "vergunninghouders" en bij de voorrang "statushouders" voor dezelfde huisvestingsgroep. Eén woord in de tekst, met die uitleg.
- Huisvestingstaak blijft: `m-taakstelling` staat in `resultaat.json` `voorstel.maatregelIds` en niet in `geschrapt`.
- Ongeveer 396 miljoen euro lagere kosten per jaar is een aanname: `m-taakstelling.kosten.waarde` -396, `kostenStatus` geschat. `inventaris.json` toelichting: 12.105 personen maal 33.400 euro is 404 miljoen, min 8 miljoen uitvoering is -396. "Opvang voor asielzoekers" is de COA-opvang in die toelichting. De band staat bij zekerheid.
- Voorrangsregeling vanaf 1 januari 2028, ook dakloze gezinnen: `kader.json` `urgentieregeling` en `inventaris.json` `huidigBeleid.omschrijving`. "Zou" markeert dat de datum verwacht is.
- Dit voorstel haalt die plicht weg: `resultaat.json` `voorstel.geschrapt` bevat alleen `m-urgentie-wet`.
- Voorrang voor statushouders tot er een alternatief is, en daarna wettelijk niet meer mogelijk volgens het coalitieakkoord: `dossier` `m-voorrang-tot-flex.instrument` ("daarna is die voorrang wettelijk niet meer mogelijk") en herkomst coalitieakkoord. Kosten onbekend, regel blijft: `kostenStatus` onbekend en `resultaat.json` `waarschuwingen` ("Kosten onbekend, stand vast op huidig beleid").
- Eerder benaderen bij schulden, 20 miljoen euro per jaar: `m-vroegsignalering`. De tekst noemt de overboeking van 19,7 miljoen niet.
- Geen verbod op alle huisuitzettingen als huidig beleid: `inventaris.json` `huidigBeleid.omschrijving` ("Een algeheel verbod op huisuitzettingen wijst het kabinet af").

## maatregelen

Sleutels: vier toevoegingen en de schrapping uit `publicatie.wijzigingen`, plus `m-bw-integratie` uit `publicatie.buitenBeoordeling`. Instrument, kosten en dekking: `dossier.json`. De haakjes bij de bedragen zijn `kosten.laag` en `kosten.hoog`. Alle vijf bedragen 30, 8, 10, 8 en 6 hebben `kostenStatus` geschat. `inventaris.json` noemt ze een aanname omdat geen bron een bedrag geeft.

### m-fi-huurcontract

- Huurcontract met begeleiding, eerst een woning: `instrument`. "Het raakt dakloze mensen in opvang, gemeenten en organisaties die begeleiden" is de doelgroep, niet een zin dat zij de maatregel "uitvoeren".
- Het voorstel noemt niet waar de woningen vandaan komen, en geen Nederlands aantal: `instrument` en `omvang` noemen geen voorraad of nieuwbouw.
- In het buitenland meer dan 3000 appartementen: `instrument.omvang` ("meer dan 3.000"). In de tekst zonder duizendtalpunt.
- Geschat 30 (15 tot 60): `kosten`.

### m-briefadres-volt

- Briefadres is een adres voor post ook zonder woning. Loketten zijn balies. Nodig voor voorzieningen: `instrument` ("een briefadres nodig is voor voorzieningen"). De uitleg in gewone woorden volgt die instrumentzin.
- Doelgroep dakloze mensen, statushouders en gemeenten. Geen aantal: `instrument.omvang`.
- Geschat 8 (4 tot 16): `kosten`.

### m-uitzetting-financieel-pvdd

- Verbod op huisuitzetting en op het uit huis plaatsen van een kind om geldproblemen. Doelgroep huurders, gezinnen, verhuurders, gemeenten en jeugdzorg: `instrument`. "Uithuisplaatsing" is dat uit huis plaatsen, met jeugdzorg in de doelgroep.
- Verhuurder kan niet meer via de rechter laten uitzetten en houdt de onbetaalde huur als vordering: het instrument is het verbod. `inventaris.json` kosten-toelichting: huurderving is een overdracht en staat niet in de kosten. Netto -1 voor `particuliere-verhuurders` in de publicatie.
- Geschat 10 (5 tot 20): `kosten`.

### m-terugkeer-cda

- Extra steun bij vrijwillige terugkeer van werkloze arbeidsmigranten, samen met EU-landen van herkomst, om dakloosheid te voorkomen. Geen aantal personen: `instrument`.
- Geschat 8 (4 tot 16): `kosten`.

### m-urgentie-wet

- Plicht voor elke gemeente, inclusief gezinnen met minderjarige kinderen zonder vaste verblijfplaats, verwacht vanaf 1 januari 2028: `instrument`.
- Actie schrappen: `publicatie.wijzigingen` en `resultaat.json` `voorstel.geschrapt`.
- De berekening telt alleen wat die gezinnen erbij krijgen: `dossier.json` effecten op `dakloze-mensen` ("Alleen gezinnen zonder vaste verblijfplaats komen er als categorie bij" en "De extra categorie is gezinnen met minderjarige kinderen"). `inventaris.json`: de 6 miljoen is "alleen een aanname voor de extra toets van die gezinnencategorie".
- De kosten van de wet zelf staan bij woningbouw: `inventaris.json` toelichting, de uitvoering van de hele wet staat als `m-wet-regie` in woningbouw-aanbod en wordt hier niet opnieuw geboekt.
- Aangenomen 6 (3 tot 12) valt weg: `kosten` en schrappen. `afbouwJaren` is null. De tekst noemt geen afbouw.

### m-bw-integratie

- Rijksbijdrage voor begeleiding en wonen voor mensen die zorg nodig hebben, bij de stap naar wonen met begeleiding in een gewone woning: `doelBuitenSubthema.reden` en `instrument` ("beweging van beschermd wonen naar een beschermd thuis"). "Gewone woning" is die beweging in gewone woorden.
- Groep ruimer dan de dakloze mensen: `instrument.doelgroep`.
- Ongeveer 1,9 miljard euro in 2026 en 2,0 miljard per jaar vanaf 2027: `instrument.omvang` 1.915,147 miljoen en 2.010,058 miljoen, afgerond op één decimaal miljard.
- De pagina voegt zelf toe dat de maatregel blijft staan en bij een ander thema hoort. Die zin staat daarom niet in de tekst.

## afwijking

Alleen `m-urgentie-wet`, omdat `ijkpunt.json` `overeenstemming` daar "nee" is en de maatregel in `wijzigingen` staat.

- Geen bron beveelt intrekken aan. Directe hulp voor uitstromers uit beschermd wonen of jeugdzorg. 16 procent van de woningen naar mensen met voorrang: `ijkpunt.json` `m-urgentie-wet.toelichting` ("Landelijk gaat 16 procent van de woningen naar urgenten"). "Voorrang" is die urgentie in gewone woorden.
- In één systeem stegen aanvragen wegens dreigende dakloosheid na het schrappen van een groep met voorrang: dezelfde toelichting.
- Gelijke regels beperken de vrijheid van gemeenten flink, zonder voorstel om te schrappen: dezelfde toelichting ("Harmonisatie van voorrangsregels perkt de beleidsvrijheid van gemeenten flink in. Het IBO zet dat bij een aanvullende maatregel, niet als advies om de verplichte regeling te schrappen").
- Het voorstel haalt de plicht toch weg door de berekening, niet door een bron: `resultaat.json` `voorstel.geschrapt`, terwijl de toelichting zegt dat geen bron intrekken aanbeveelt.
- Alleen gezinnen met kinderen zonder vaste verblijfplaats, klein effect, ouders wel in de telling, kinderen niet, aantal gezinnen onbekend: `dossier.json` effecten `m-urgentie-wet` op `dakloze-mensen` (klasse klein, `aanname` true in een run, "het aantal gezinnen ontbreekt").
- 6 miljoen euro per jaar is een aanname van de AI, geen bronbedrag: `inventaris.json` `kostenStatus` geschat en de zin "alleen een aanname".
- Voorrang verdringt andere zoekenden, vooral huurders met huurtoeslag. Zij gaan vooruit als de regeling wegvalt, dakloze gezinnen achteruit: `dossier.json` groepseffect "Voorrang verdringt andere zoekenden in de sociale huur" (score min voor huurders met huurtoeslag, plus voor dakloze mensen). Bij schrappen keren die tekens om. Publicatie: `huur-met-huurtoeslag` netto -1 en `dak-en-thuisloos` netto 1 op de regeling zelf.
- Geen bron meet het effect op dakloosheid of de wachttijd: `ijkpunt.json` toelichting ("Het advies meet het effect op dakloosheid of op de wachttijd van andere zoekenden niet").

## wieMerktIets

Aantallen: `publicatie.groepen`. Richting van het pakket: `publicatie.breedte.perGroep`. Netto 2 is "het meest", netto 1 is vooruit, netto 0 is "veranderen niet".

- dak-en-thuisloos: 33000, in de tekst 33 duizend, netto 2. Reden in de tekst: huurcontract (publicatie netto 2), briefadres (netto 1), uitzettingsverbod (netto 1) en terugkeer (netto 1). Het schrappen van voorrang haalt een plus weg. De scores zijn begrensd op 2.
- huur-met-huurtoeslag: 2443800, ongeveer 2,4 miljoen, netto 2. De zin is volledig: zij gaan ook vooruit. Niet iedereen: het verbod helpt alleen wie dreigt te worden uitgezet. Ongeveer 1300 in 2024 bij corporaties: `kader.json` `huisuitzettingen-corporaties.huidig` 1300 (WON-1327). Minder verdringing: schrappen van `m-urgentie-wet` keert de min voor deze groep om (`dossier.json`: "Voorrang verdringt andere zoekenden in de sociale huur").
- huur-zonder-huurtoeslag: 3722300, ongeveer 3,7 miljoen, netto 1. Die plus staat op het uitzettingsverbod.
- institutioneel: 289000, ongeveer 290 duizend, netto 1. "Ook opvang en detentie" is de groepsnaam "zorginstellingen, opvang, detentie e.d.". "Volgens de berekening" en "een deel van de opvang een gewone huurwoning wordt": het netto 1 is de mediaan. Run 1: "De opvangplaats verdwijnt als institutioneel verblijf." Run 2: score 0, geen materieel effect. Run 3: "De tijdelijke voorziening verliest bewoners aan zelfstandige huur." Alle drie bij `m-fi-huurcontract`, groep `institutioneel`.
- eigenaar-bewoner: 11341200, ongeveer 11,3 miljoen, netto 0.
- overig-particulier: 113642, ongeveer 114 duizend. In de tekst "mensen zonder waargenomen inkomen", de groepsnaam "zonder waargenomen inkomen of buiten de armoedestatistiek". Netto 0.
- particuliere-verhuurders: 375890, ongeveer 380 duizend. Niet in `breedte.perGroep`. Op het uitzettingsverbod netto -1. "De percentages hierboven tellen hen niet mee" volgt uit `extraGroepen` en uit de groepsnaam van eigenaar-bewoners (particuliere verhuurders die zelf in een koopwoning wonen zitten daar al).

- Twee kanten van schrappen: dakloze gezinnen achteruit, andere zoekenden en vooral huurtoeslag vooruit. Per saldo beide netto 2: `breedte.perGroep`.
- Geen eigen dekking bij de vier toevoegingen: `dossier` `dekking.omschrijving` ("generieke lastenverzwaring naar draagkracht, en generieke uitgavenverlaging"). In de tekst: wie meer belasting betaalt of van een uitgave elders afhankelijk is, levert in. Die personen staan niet als aparte woongroep in `breedte.perGroep`. De kostenalinea herhaalt die dekking niet.

## kosten

- 30 (15 tot 60), 8 (4 tot 16), 10 (5 tot 20) en 8 (4 tot 16): `dossier` `kosten` van `m-fi-huurcontract`, `m-briefadres-volt`, `m-uitzetting-financieel-pvdd` en `m-terugkeer-cda`. "Geschat, geen bronbedrag": alle vier `kostenStatus` geschat. `inventaris.json` noemt een aanname omdat het programma of de bron geen bedrag geeft.
- De haakjes zijn `laag` en `hoog`. `zekerheid` legt uit dat die ruimte de onzekerheid is.
- Begrotingseffect briefadres leeg: `m-briefadres-volt.budgettair` null. Reden: `dekking` ("Het extra beroep op toeslagen en uitkeringen is niet geraamd").
- Geen eigen dekking staat bij wie merkt iets, niet nog eens in deze alinea: `dekking` van die vier, zoals hierboven.
- Voorrang, aangenomen 6 (3 tot 12), valt weg: `m-urgentie-wet.kosten` en `resultaat.json` `voorstel.geschrapt`.
- Beschermd wonen ongeveer 2,0 miljard per jaar vanaf 2027 telt niet mee in de kosten van het voorstel: `m-bw-integratie` staat in `publicatie.buitenBeoordeling`, niet in `wijzigingen`. De pagina toont de kosten per huishouden zonder deze post.

## zekerheid

- Cijfers voorlopig, en 2025 op 2 november 2026 nog geen rij: `kader.json` `KL-WON-1301`.
- Vergelijking met onderzoeken heeft status concept: `ijkpunt.json` veld `status`.
- Geen landelijke doorrekening. 83 procent niet opnieuw dakloos, en van 639 deelnemers woont 73 procent nog in de eerste woning. Die cijfers komen uit Nederlandse projecten en zeggen niets over het hele land: `ijkpunt.json` `m-fi-huurcontract.toelichting` (Trimbos, deelnemers, geen Nederlandse doorrekening van de landelijke ombouw).
- De AI nam 30, 8, 10, 8 en 6 miljoen per jaar aan, omdat geen bron een bedrag noemt: `kostenStatus` geschat bij die vijf maatregelen, en de aanname-zinnen in `inventaris.json`. De ruimte tussen laag en hoog is `laag` tot `hoog`.
- Tien woonzorgproeven, kosten onbekend, daarom geen besparing: `dossier` `m-wlz-pilots` (`kostenStatus` onbekend) en `resultaat.json` `waarschuwingen` (stand vast op huidig beleid).
- Huisvestingstaak 186 tot 804 miljoen euro lagere kosten per jaar: `m-taakstelling.kosten` laag -804 en hoog -186. Het midden -396 staat bij het kabinet.

### Bijeffecten

- Het grootste deel van de voorsprong komt uit bijeffecten. Kosten per huishouden zijn hoger. Dat zijn inschattingen, geen metingen: de uitsplitsing hierboven (bijeffecten gelijk aan het totaal, meetcijfers 0, kosten 0) en `kostenPerHuishouden.p50` positief. De scores in de runs zijn richtingen op een schaal van min 2 tot plus 2, geen meting.
- Zwaarst, gezondheid, netto +2. Stabieler wonen: `m-fi-huurcontract` neveneffect D2, score 1 in alle drie de runs. Minder uithuisplaatsing: `m-uitzetting-financieel-pvdd` neveneffect D2, score 1 in run 2 en 3, afwezig in run 1, mediaan 1.
- Zwaarst, inkomen, netto +2. Woning houden: hetzelfde uitzettingsverbod, neveneffect D1, score 1 in alle drie de runs (het deel dat niet al in het aantal dakloze mensen zit). Toeslagen via briefadres: `m-briefadres-volt` neveneffect D1, score 1 in alle drie de runs.
- De controles wegen minder. Voorrang schrappen en een soepeler briefadres wegen positief, het uitzettingsverbod negatief voor verhuurders: controle vrijheid en regeldruk (D5). `m-urgentie-wet` score -1 in alle drie de runs, bij schrappen +1. `m-briefadres-volt` scores 1, -1 en 1, mediaan 1. `m-uitzetting-financieel-pvdd` scores -1, -1 en -2, mediaan -1. Netto van deze drie: +1.
- Huurcontract zonder dekking weegt negatief: controle houdbaarheid (D8, overheidsfinanciën later) bij `m-fi-huurcontract`, scores -1, -1 en 0, mediaan -1. Klimaat (D7) is 0 op de maatregelen die veranderen en weegt niet mee.
- Een langer wachten voor andere zoekenden (neveneffect D4 bij `m-urgentie-wet`, scores -1, -1 en 0, mediaan -1, bij schrappen +1) weegt minder dan gezondheid en inkomen. Dat staat bij wie merkt iets als minder verdringing, niet nog eens bij de zwaarste bijeffecten.

## totstandkoming

- Kader, inventaris en dossier goedgekeurd: `kader.json` subthema `dakloosheid-sociale-huur.status`, `inventaris.json` `status`, `dossier.json` `status`. De tekst herhaalt niet meer wat die bestanden bevatten. Wat het onderdeel meet, het politieke doel, het huidige beleid en de andere voorstellen staan daar wel.
- Drie beoordelingen en een vierde in andere woorden: `dossier.json` `scoringen[].run.soort` (drie keer normaal, een keer spiegel).
- De pagina noemt zelf dat het rekenmodel het voorstel koos en volgens welke methodiekversie. Die zinnen staan daarom niet in de tekst.
