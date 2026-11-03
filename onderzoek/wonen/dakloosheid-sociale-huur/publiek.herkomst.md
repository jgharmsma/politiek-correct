# Herkomst publiekstekst dakloosheid-sociale-huur

Elk getal en elke feitelijke uitspraak in `publiek.json` staat hieronder met bestand en veld. Afgeronde getallen hebben in de publiekstekst het woord ongeveer, behalve 33 duizend: dat is 33000 personen. Partijnamen staan niet in de tekst. De sleutels `m-briefadres-volt`, `m-uitzetting-financieel-pvdd` en `m-terugkeer-cda` zijn de maatregel-id's uit de data. De zichtbare naam en tekst noemen de partij niet.

Niet herhaald, omdat de pagina ze zelf toont: beleidsscore, marge, bewijslabel, aandeel bewijs, aantal maatregelen en pakketten, breedtepercentages, aantal afgevallen combinaties, kosten per huishouden, robuustheid, toevalstreffer, en de vaste zin dat een maatregel buiten de beoordeling blijft staan.

`watMensenErvaren` bevat vijf problemen met `koppeling.subthema` dakloosheid-sociale-huur. Dat zijn de drie brede (P-14, P-06, P-26) en twee signalen met een telling (P-16, P-28). De signalen P-15, P-18 en P-21 horen ook bij dit subthema, maar vallen buiten de limiet van vijf.

## vraag, situatie, kernzin

- Onderwerp dakloosheid, slechte woning, vooruitgang en inleveren: `onderzoek/wonen/kader.json`, `subthemas[id=dakloosheid-sociale-huur].naam` en de subdoelen daar.
- "Slecht" is geen citaat. Het volgt uit `dakloze-mensen.richting` lager-beter, de stijging van 26,6 naar 33 duizend, en `politiekDoel.waarde` 0.
- 33 duizend, 18 tot 65 jaar, begin 2024, naar schatting: `kader.json` `dakloze-mensen.huidig` (waarde 33.0, jaar 2024, eenheid x 1.000 personen) en de indicator "registers plus bijschatting". Zelfde aantal: `lib/data/publicatie/wonen-dakloosheid-sociale-huur.json` groep `dak-en-thuisloos.aantalPersonen` 33000.
- 26,6 duizend in 2022: `kader.json` `dakloze-mensen.basislijn.bron` (WON-1303).
- Dakloze mensen en huurders met huurtoeslag het meest vooruit (netto 2): `publicatie.breedte.perGroep`, groepen `dak-en-thuisloos` en `huur-met-huurtoeslag`.
- Particuliere verhuurders leveren in op het uitzettingsverbod (netto -1): `publicatie.wijzigingen[id=m-uitzetting-financieel-pvdd].groepen`, groep `particuliere-verhuurders`. Zij zitten niet in `breedte.perGroep` (`publicatie.extraGroepen`).

## watWeMeten

- Reeks 26,6 (2022), 30,6 (2023), 33,0 (2024): `kader.json` `dakloze-mensen.basislijn` (WON-1303, WON-1302, WON-1301).
- Politiek doel nul, fors en structureel terugdringen, gekoppeld aan beëindigen in 2030: `dakloze-mensen.politiekDoel.waarde` 0, soort kabinet, en kennislacune `KL-WON-1301`.
- Ernstig ontoereikend wonen: indicator van `zware-woondeprivatie-laag` en `zware-woondeprivatie-kinderen`. "Te volle woning" is overbewoning. "Geen douche en geen toilet" is de verkorte vorm van "geen bad of douche en geen binnentoilet".
- 5,4 procent, 2023, onder 60 procent van het mediaaninkomen: `zware-woondeprivatie-laag.huidig`. "Middelste inkomen" is het mediaaninkomen. "Naar schatting": statusvlag e in de vindplaats.
- 2,2 procent, kinderen, 2023: `zware-woondeprivatie-kinderen.huidig`. Kinderen zijn personen jonger dan 18 jaar. Status geschat: statusvlag e.
- Beide tellen mee: rol verdeling en rol doel, schaal niet null. Geen apart streefgetal: `politiekDoel` null bij beide subdoelen.
- 60 procent van de mediaan is niet de laagste 20 procent: `KL-WON-1306`. "Laagste 20 procent" is de gewone formulering van het eerste kwintiel (methodiek H11.18).
- Kinderen, 65-plussers en mensen buiten de registers vallen buiten de daklozentelling. Een lager aantal kan daardoor komen zonder dat de situatie beter wordt: `KL-WON-1301`.
- Huisuitzettingen, zoektijd, corporatievoorraad, voorrangsregeling, papierwerk (administratieve lasten) en geluid veranderen de uitkomst niet: die subdoelen hebben schaal null of rol context. Meetellend zijn `dakloze-mensen`, `zware-woondeprivatie-laag` en `zware-woondeprivatie-kinderen`.

## watMensenErvaren

Klasse, omschrijving en koppeling: `onderzoek/wonen/signalering.json`.

- P-14. 33 duizend op 1 januari 2024, 18 tot 65 jaar. "Bijna 27 duizend" in de omschrijving is hier 26,6 duizend, uit `kader.json` `dakloze-mensen.basislijn` (2022). Kinderen en 65-plussers: omschrijving. Telt mee tegen nul, niet tegen andere landen: koppelingstoelichting (schaal anker, geen Europese vergelijking) en `politiekDoel` 0.
- P-06. 28 maanden in 2024, alleen wie in de afgelopen twee jaar naar een corporatiewoning verhuisde: `kader.json` `zoektijd-corporatie.huidig` en `signalering.json` P-06. Kop noemt 29 maanden: dezelfde toelichting in het kader. Private huur negen maanden: omschrijving P-06. Telt niet mee: schaal null, twee metingen (27 en 28 maanden), alleen geslaagde verhuizers (`KL-WON-1302`). "Weinig metingen" is die twee metingen.
- P-16. Stijging van 10 procent tot ongeveer 1300 in 2024. Bronzin "zo'n 1.300"; in de tekst zonder duizendtalpunt. Enquête, doorgerekend naar de sector: omschrijving P-16. Telt niet mee omdat niet elk jaar dezelfde corporaties meedoen: `kader.json` basislijn `huisuitzettingen-corporaties` en schaal null.
- P-26. 7, 26 en 66 procent, jaar 2024: `kader.json` `geluidsoverlast-woning.huidig`. Ongeveer een derde is 7 plus 26, zoals de omschrijving van P-26. Alle bewoners. Telt niet mee: rol context, geen richting uit de enquête.
- P-28. 31 van de 79 en 46 van de 87: omschrijving. Geen jaartal bij het vragenlijstvenster, daarom ook niet in de tekst. Geen meting van alle bewoners van instellingen: koppelingstoelichting (`KL-WON-1316`).

## watHetKabinetDoet

Bron, tenzij anders genoemd: `onderzoek/wonen/dakloosheid-sociale-huur/dossier.json` `maatregelen` en `inventaris.json` `huidigBeleid.omschrijving`.

- Ongeveer 385 miljoen per jaar, centrumgemeenten, maatschappelijke opvang: `m-dumo-opvang` (385,057 miljoen, afgerond 385).
- 55 miljoen euro per jaar, landelijke aanpak: `m-nad-55.instrument`. "Van opvang naar een woning met begeleiding" en voorkomen: instrumentzin over Wonen Eerst en preventie. "Wil" is die preventiedoelzin, geen extra oordeel.
- Huisvestingstaak vergunninghouders blijft staan: `m-taakstelling` staat in `resultaat.json` `voorstel.maatregelIds` en niet in `geschrapt`.
- Ongeveer 396 miljoen euro lagere maatschappelijke kosten per jaar: `m-taakstelling.kosten.waarde` -396, status geschat. De band staat bij zekerheid.
- Voorrangsregeling voor elke gemeente, ook dakloze gezinnen met kinderen, verwacht 1 januari 2028: `kader.json` `urgentieregeling` en `inventaris.json` `huidigBeleid.omschrijving`. "Zou" markeert dat de datum verwacht is en nog niet vaststaat.
- Dit voorstel haalt die plicht weg: `resultaat.json` `voorstel.geschrapt` bevat alleen `m-urgentie-wet`.
- Voorrang statushouders zolang er geen goed alternatief is: `dossier` `m-voorrang-tot-flex.instrument`. Kosten onbekend, voorstel wijzigt de regel niet: `kostenStatus` onbekend en `resultaat.json` `waarschuwingen` ("Kosten onbekend, stand vast op huidig beleid", inclusief dit id).
- Vroegsignalering, 20 miljoen euro per jaar: `m-vroegsignalering.instrument` en `kosten.waarde` 20. De tekst noemt de overboeking van 19,7 miljoen niet.
- Geen verbod op alle huisuitzettingen als huidig beleid: `inventaris.json` `huidigBeleid.omschrijving` ("Een algeheel verbod op huisuitzettingen wijst het kabinet af").

## maatregelen

Sleutels: vier toevoegingen en de schrapping uit `publicatie.wijzigingen`, plus `m-bw-integratie` uit `publicatie.buitenBeoordeling`. Instrument, kosten, budget en dekking: `dossier.json`. Groepsscores: `publicatie.wijzigingen`.

### m-fi-huurcontract

- Huurcontract met begeleiding, eerst een woning: `instrument`. Doelgroep dakloze mensen, gemeenten en begeleidende organisaties. "Begeleiders" is die laatste groep.
- Geen Nederlands aantal; in het buitenland meer dan 3000 appartementen: `instrument.omvang` ("meer dan 3.000"). In de tekst zonder duizendtalpunt.
- Kosten 30, band 15 tot 60, geschat: `kosten` en `kostenStatus`.

### m-briefadres-volt

- Soepeler briefadres en loketten, nodig voor voorzieningen. Doelgroep dakloze mensen, statushouders en gemeenten. Geen aantal loketten of personen: `instrument`.
- Kosten 8, band 4 tot 16, geschat: `kosten`.

### m-uitzetting-financieel-pvdd

- Verbod op huisuitzetting en uithuisplaatsing om financiële redenen. Doelgroep huurders, gezinnen, verhuurders, gemeenten en jeugdzorg: `instrument`.
- Kosten 10, band 5 tot 20, geschat: `kosten`.
- Particuliere verhuurders achteruit: `publicatie` groep `particuliere-verhuurders` netto -1.

### m-terugkeer-cda

- Extra steun bij vrijwillige terugkeer van werkloze arbeidsmigranten, samen met EU-landen van herkomst, om dakloosheid te voorkomen. Geen aantal personen: `instrument`.
- Kosten 8, band 4 tot 16, geschat: `kosten`.

### m-urgentie-wet

- Plicht voor elke gemeente, inclusief gezinnen met minderjarige kinderen zonder vaste verblijfplaats, verwacht vanaf 1 januari 2028: `instrument`.
- Actie schrappen: `publicatie.wijzigingen` en `resultaat.json` `voorstel.geschrapt`.
- Kosten 6, band 3 tot 12, geschat: `kosten`. "Die post valt daarmee weg" is het gevolg van schrappen. `afbouwJaren` is null; de tekst noemt geen afbouw.

### m-bw-integratie

- Vaste rijksbijdrage voor beschermd wonen. Doelgroep met een begeleidings- of zorgvraag, ruimer dan de daklozentelling: `instrument`.
- Ongeveer 1,9 miljard euro in 2026: `instrument.omvang` 1.915,147 miljoen, afgerond op één decimaal miljard.
- Ongeveer 2,0 miljard euro per jaar vanaf 2027: 2.010,058 miljoen, afgerond op één decimaal miljard. `kosten.waarde` op de horizon is 2010.
- De pagina voegt zelf toe dat de maatregel blijft staan en bij een ander thema hoort. Die zin staat daarom niet in de tekst.

## afwijking

Alleen maatregelen met `ijkpunt.json` `overeenstemming` nee: `m-urgentie-wet` en `m-bw-integratie`.

- Urgentie. Geen bron beveelt intrekken aan. Directe hulp voor uitstromers uit beschermd wonen of de jeugdzorg, en 16 procent van de woningen naar mensen met urgentie: `ijkpunt.json` `m-urgentie-wet.toelichting`. In één systeem stegen aanvragen wegens dreigende dakloosheid na het schrappen van een urgente groep: dezelfde toelichting. Het voorstel haalt de plicht toch weg: `resultaat.json` `voorstel.geschrapt`.
- Beschermd wonen. `ijkpunt.json` zet `inVoorstel` op geschrapt en `overeenstemming` op nee. Onderzoek vergelijkt de verdeling van het geld, niet het stopzetten van 2.010 miljoen euro per jaar. Geen bron raamt het effect van schrappen op dakloosheid of opvangkosten: toelichting. De berekening van 3 november 2026 schrapt de bijdrage niet: `resultaat.json` `berekend` en `voorstel.geschrapt`. In de tekst is 2.010 miljoen "ongeveer 2,0 miljard".

## wieMerktIets

Aantallen: `publicatie.groepen`. Richting van het pakket: `publicatie.breedte.perGroep`. Netto 2 is "het meest", netto 1 is "ook", netto 0 is "veranderen niet".

- dak-en-thuisloos: 33000, in de tekst 33 duizend, netto 2.
- huur-met-huurtoeslag: 2443800, ongeveer 2,4 miljoen, netto 2.
- huur-zonder-huurtoeslag: 3722300, ongeveer 3,7 miljoen, netto 1.
- institutioneel: 289000, ongeveer 290 duizend. In de tekst "bewoners van instellingen". Netto 1.
- eigenaar-bewoner: 11341200, ongeveer 11,3 miljoen, netto 0.
- overig-particulier: 113642, ongeveer 114 duizend. In de tekst "overige inwoners". Netto 0.
- particuliere-verhuurders: 375890, ongeveer 380 duizend (afgerond op tienduizenden). Niet in `breedte.perGroep`. Op het uitzettingsverbod netto -1.

- Schrappen haalt de plus voor dakloze mensen (netto 1) en de min voor huurders met huurtoeslag (netto -1) van de regeling zelf weg: `publicatie.wijzigingen[id=m-urgentie-wet]`, actie schrappen. Per saldo blijven beide groepen op netto 2: `breedte.perGroep`.
- Geen eigen dekking bij de vier toevoegingen: `dossier` `dekking.omschrijving` ("generieke lastenverzwaring naar draagkracht, en generieke uitgavenverlaging"). In de tekst: hogere belastingen naar draagkracht naast lagere uitgaven elders. Wie dat betaalt of van die uitgaven afhankelijk is, staat niet als aparte woongroep in `breedte.perGroep`.

## kosten

- 30 (15 tot 60), 8 (4 tot 16), 10 (5 tot 20) en 8 (4 tot 16): `dossier` `kosten` van `m-fi-huurcontract`, `m-briefadres-volt`, `m-uitzetting-financieel-pvdd` en `m-terugkeer-cda`. Alle vier `kostenStatus` geschat.
- Begrotingseffect briefadres niet ingevuld: `m-briefadres-volt.budgettair` null. De andere drie hebben een budget gelijk aan de kosten.
- Geen eigen dekking: `dekking` van die vier, zoals hierboven.
- Voorrangsregeling 6 (3 tot 12) valt weg: `m-urgentie-wet.kosten` en `resultaat.json` `voorstel.geschrapt`. Geen afbouwzin: `afbouwJaren` null en `voorstel.afgebouwd` leeg.
- Beschermd wonen ongeveer 2,0 miljard per jaar vanaf 2027: zie de maatregel. `kosten.waarde` 2010.

## zekerheid

- Cijfers voorlopig, en 2025 op 2 november 2026 nog geen rij: `kader.json` `KL-WON-1301`.
- Vergelijking met onderzoeken heeft status concept: `ijkpunt.json` veld `status`.
- Geen Nederlandse doorrekening. 83 procent niet opnieuw dakloos, en van 639 deelnemers woont 73 procent nog in de eerste woning. Dat gaat over deelnemers: `ijkpunt.json` `m-fi-huurcontract.toelichting`.
- Tien zorgpilots, kosten onbekend, daarom geen besparing in de keuze: `dossier` `m-wlz-pilots` (`kostenStatus` onbekend, omvang "Tien regio's") en `resultaat.json` `waarschuwingen` (stand vast op huidig beleid).
- Band van de huisvestingstaak: `m-taakstelling.kosten` laag -804 en hoog -186. In de tekst de lagere kosten van 186 tot 804 miljoen euro per jaar. Het midden -396 staat bij het kabinet.

## totstandkoming

- Kader, inventaris en dossier goedgekeurd: `kader.json` subthema `dakloosheid-sociale-huur.status`, `inventaris.json` `status`, `dossier.json` `status`.
- Drie beoordelingen en een vierde in andere woorden: `dossier.json` `scoringen[].run.soort` (drie keer normaal, een keer spiegel).
- De pagina noemt zelf dat het rekenmodel het voorstel koos en volgens welke methodiekversie. Die zinnen staan daarom niet in de tekst.
