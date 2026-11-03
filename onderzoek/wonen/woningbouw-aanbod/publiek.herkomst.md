# Herkomst publiekstekst woningbouw-aanbod

Elk getal en elke feitelijke uitspraak in `publiek.json` komt uit de bestanden hieronder. Afgeronde formuleringen staan bij het brongetal. Partijen staan niet in de publiekstekst. De tekstvelden samen tellen 9.492 tekens (grens 9.500). Per maatregel hoogstens vier zinnen.

De pagina toont zelf de beleidsscore, de marge, het bewijslabel, het percentage bewijs, het aantal maatregelen en combinaties, het aandeel inwoners dat vooruit of achteruit gaat, het aantal afgevallen combinaties, de kosten per huishouden, de uitsplitsing van de achterstand, of het voorstel robuust is en of het geen toevalstreffer is. De tekst herhaalt de uitsplitsingsgetallen niet. Wel legt zij uit welke bijeffecten het zwaarst wegen.

## vraag, situatie, kernzin

- Vraag: `onderzoek/wonen/kader.json`, subthema `woningbouw-aanbod`, subdoel `woningtekort.omschrijving`.
- 4,6 procent en 2026: `kader.json` `woningtekort.huidig`. Zelfde waarde in `lib/data/publicatie/wonen-woningbouw-aanbod.json`.
- 384.000 woningen: `kader.json` `kennislacunes[KL-WON-601]`, citaat "384.000, ofwel 4,6% van de woningvoorraad".
- "hoog": `onderzoek/wonen/signalering.json` `P-02`, citaat "Het tekort blijft echter hoog".
- 3,6 procent in 2031 en 2 procent in de loop van 2039: `kader.json` `woningtekort.basislijn`. Broncitaat "3,6% van de" (2031) en "daalt het tekort in de loop van 2039 tot 2%". De waarden 3,8 en 2,9 zijn lineair geïnterpoleerd en staan niet in de publiekstekst.
- Eigenaar-bewoners en particuliere verhuurders licht vooruit, dakloze mensen licht achteruit, als de reeks wegvalt: `publicatie` `breedte.perGroep` (eigenaar-bewoner +1, dak-en-thuisloos -1). Licht = 1 op de schaal -2 tot +2. De verhuurders staan in `wijzigingen[m-envelop-7mld].groepen` op -1 bij de reeks zelf. Actie `schrappen` keert het teken om. `m-wet-regie` staat op 0 en verandert die richting niet. "In de berekening" omdat dit het netto van de runs is, geen meting.

## watWeMeten

- Drie cijfers, richting lager: `kader.json` rol `doel` of `verdeling` en `richting` `lager-beter` bij `woningtekort`, `overbewoning-lage-inkomens` en `overbewoning-jongvolwassenen`.
- Woningtekort is huishoudens zonder zelfstandige woning die er een zoeken: `woningtekort.omschrijving` en `.toelichting`.
- Te krap is te weinig kamers voor de bewoners: `overbewoning-lage-inkomens.richtingOnderbouwing`, Eurostat-citaat over een studio zonder gescheiden slaapkamer. De publiekstekst vat dat samen als te weinig kamers.
- 13,4 procent in 2025, onder 60 procent van het middelste inkomen: `overbewoning-lage-inkomens.huidig`.
- 9,3 procent in 2025, alle mensen van 20 tot 29 jaar, ongeacht inkomen: `overbewoning-jongvolwassenen.huidig`, vindplaats `rskpovth=TOTAL`.
- 60 procent is niet de 20 procent met het laagste inkomen: `kennislacunes[KL-WON-606]`.
- 12,6 en 8,6, laagste tien procent van de EU-landen: schaal `p10` is 12,6 (`overbewoning-lage-inkomens`) en 8,58 (`overbewoning-jongvolwassenen`). 8,58 is afgerond op 8,6. Bij lager-beter is p10 de grens van de laagste tien procent.
- Kabinetsdoel 2 procent, landelijk in de loop van 2034 bij 100.000 per jaar, en per regio in de afspraak met het Rijk. Het landelijke percentage telt: `woningtekort.politiekDoel`.
- Schaal 0 tot 4,9. Score 100 hoort bij 0, niet bij 2 procent: `woningtekort.schaal` p10 0 en p90 4,9, basis anker. Bij lager-beter is 0 het optimum.
- 2 procent is een politieke keuze: `woningtekort.richtingOnderbouwing.toelichting`.
- 213.000 per direct: `signalering.json` `P-02`.
- Geen doel in een percentage voor krap wonen: `politiekDoel` null bij beide overbewoningssubdoelen.
- Productie, plannen, doorlooptijd en regioverschillen tellen niet mee: rol `context` bij `woningproductie`, `plancapaciteit`, `doorlooptijd-woningbouw` en `woningtekort-regio`.
- Administratieve lasten onbekend: `administratieve-lasten-woningbouw.huidig` null en `KL-WON-608`.
- Wie bij zijn ouders woont: `overbewoning-jongvolwassenen.richtingOnderbouwing.toelichting`.

## watMensenErvaren

Alleen `klasse` `breed` en `koppeling.subthema` `woningbouw-aanbod`: P-01, P-02 en P-19.

- P-01: 30 procent, hoogste van vijf, rijke mensen en statushouders, beleving. Telt niet mee: koppeling `ervaren-achterstelling-wonen`, rol context. Het landelijke tekort telt wel via P-02.
- P-02: 4,6 procent, 213.000, 100.000, 89.400, in de loop van 2034. Telt mee: koppeling `woningtekort`. Geen EU-vergelijking: `KL-WON-601`. 2 procent is het kabinetsdoel.
- P-19: overal boven 2 procent, 2,4 Maastricht, 6,4 Den Haag, 19 van 31, krimp tot 2041. De slotzin volgt `P-19.omschrijving`: "Een laag tekort en krimp zijn niet hetzelfde als het ontbreken van een woning voor wie wil blijven." Telt niet apart mee: koppeling `woningtekort-regio`, rol context. De ontbrekende koppeling aan woongroepen (`KL-WON-614`) staat niet nog eens in de zin, wel in het kader.

## watHetKabinetDoet

Huidig beleid: `dossier.json` `maatregelen` met `onderdeelHuidigBeleid` true. Alleen de hoofdlijn.

- 100.000 per jaar: `m-doel-100000`.
- Twee derde betaalbaar, 30 procent sociale huur, 25 procent koop onder een prijsgrens: `m-betaalmix`. "Koop onder een prijsgrens" is de gewone formulering van betaalbare koop.
- Bedrag per gestarte goedkopere woning: `m-realisatiestimulans`. Bijdrage waar de bouw zonder geld niet rondkomt: `m-woningbouwimpuls.instrument` (locaties met een financieel tekort).
- 1 miljard per jaar, 2029 tot en met 2035: `m-envelop-7mld`. Het totaal van 7 miljard staat in de maatregeltekst.
- Wet, sturen op hoeveel, waar en voor wie: `m-wet-regie`.
- Kortere procedures: `m-procedures-versnellen`. Eenvoudigere bouwregels: `m-eisen-standaardiseren`. In 2030 de helft uit een fabriek: `m-industrieel-bouwen`. Grote locaties: `m-ngw-locaties`. Bestaande gebouwen: `m-beter-benutten`. Stroomnet: `m-netcongestie`. Ouderen: `m-ouderenwoonvormen`.
- Werkgevers en arbeidsmigranten: `m-werkgever-huisvesting`. Onderwijsinstellingen en internationale studenten: `m-onderwijs-huisvesting`.
- Blijven staan, in deze volgorde: `m-atad-corporaties` (renteaftrekvrijstelling), `m-flex-transformatie`, `m-grip-migratie`, `m-grondbeleid-kabinet` (voorkeursrecht en kostenverhaal), `m-grondfaciliteit-huidig`, `m-recreatie-permanent`, `m-verkoop-corporaties`. Alle zeven hebben `onderdeelHuidigBeleid` true en staan niet in `publicatie` `wijzigingen`.
- Het miljard en de uitvoering gaan eruit: `wijzigingen` bevat alleen `m-envelop-7mld` en `m-wet-regie`, actie schrappen. Niets toegevoegd.

## maatregelen

- `m-envelop-7mld`: 1 miljard per jaar, 2029 tot en met 2035, samen 7 miljard, reserve bij Financiën, gemeenten, provincies en bouwers: `dossier.json` `instrument`. Ongeveer 2,3 miljard en 650 miljoen: `instrument.omvang` ("circa"). Locaties die zonder bijdrage niet rondkomen: `m-woningbouwimpuls.instrument`.
- Kasritme 5 miljoen euro in 2030 en daarna 380 miljoen per jaar tot en met 2035, niet gelijk aan 2,3 miljard: `inventaris.json` `m-envelop-7mld.omschrijving` en `dossier.json` herkomstcitaat "€ 5 mln. in 2030, € 380 mln. per jaar voor de jaren 2031-2035".
- De rest is niet verder uitgesplitst. Genoemd in `inventaris.json` `m-envelop-7mld.omschrijving`: grootschalige locaties, het Nationaal Programma Leefbaarheid en Veiligheid, een objectsubsidie middenhuur, uitvoeringskosten, en woonvormen voor ouderen (`m-ouderenwoonvormen`). De grondregeling van 90 miljoen in 2030 en 2031 zit in dezelfde pot (`m-grondfaciliteit-huidig`). De tekst noemt die posten zonder de 90 miljoen, omdat het bedrag niet de hele rest dekt.
- Bijdragen tot en met 2029 lopen door, daarna stoppen ze: `m-realisatiestimulans.looptijd` "Bouwstarts 2025 tot en met 2029" en `m-woningbouwimpuls.looptijd` "Tot en met 2029". De voortzetting zit in de reeks (`m-envelop-7mld`).
- `m-wet-regie`: de maatregel is de uitvoering, niet het intrekken van de wet. `instrument` begint met "Uitvoering van een wet". `ijkpunt.json` `toelichting`: "schrapt de uitvoering". Inwerkingtreding 1 juli 2026: herkomstcitaat "is op 1 juli 2026 in werking getreden". 56,2 miljoen, 17,8 miljoen, samen 74 miljoen per jaar: `instrument.omvang`. Dat geld vervalt met de uitvoering.

## afwijking

- `m-envelop-7mld` staat erbij omdat `ijkpunt.json` `overeenstemming` `gemengd` is en de toelichting zegt dat het voorstel afwijkt. De pagina toont een sleutel in `afwijking` ook bij "gemengd".
- Afwijken van een langjarig zekere bijdrage, en van gerichte subsidies die onrendabele bouw en de samenstelling wel kunnen sturen: dezelfde toelichting, slotzin "Het wijkt af van de aanbeveling om de realisatiestimulans langjarig zeker te stellen en van de conclusie dat gerichte subsidies onrendabele bouw en de samenstelling wel kunnen sturen."
- Aansluiten bij beperkt aanbod en hogere grondprijzen: dezelfde toelichting, CPB-citaten in `bronnen`.
- Geen bron rekent deze reeks zelf door: slot van dezelfde toelichting.
- De weging van aanname, besparing en bijeffecten is een keuze van de methode: `dossier.json` `scoringen` run 1 tot en met 3, `m-envelop-7mld`, effect `woningtekort`, `aanname` true. De besparing is `kosten.waarde` 1000, `kostenStatus` bron. De bijeffecten staan hieronder bij kosten. Methodiek 4.3: de publicatie noemt de waardekeuze. De tekst noemt geen partijnamen.

- `m-wet-regie`, alleen omdat `overeenstemming` `nee` is.
- Adviesraden, meer grip ook bij weinig ingrijpen: `ijkpunt.json` toelichting (Rli: de mogelijkheid van ingrijpen stuurt al).
- Een onderzoek van de overheid, meer wetgeving niet altijd wenselijk, en toch meer grip: dezelfde toelichting over het IBO. Het IBO is geen adviesraad. "Niet altijd wenselijk" is de formulering van die bron, geen oordeel van deze tekst.
- Raad van State vroeg aanpassing, niet schrappen. Het zwaarste punt is de snellere beroepsprocedure, een andere maatregel: dezelfde toelichting.
- In twee van de drie beoordelingen is het effect op het aantal woningen niet in cijfers te vangen: normale runs, `m-wet-regie`, effect `woningtekort`. Run 1 en run 3 `soort` indicatief. Run 2 is `afgeleid` met een getal. Kosten 74 miljoen en extra regels (`checks.vrijheidRegeldruk.score` -1 in run 1, 2, 3 en de spiegelrun) tellen wel. Daarom schrappen van de uitvoeringsmiddelen. Dat extra sturing als extra regels telt, is de check van de methode, niet een meting van regeluren.

## wieMerktIets

Richting van het pakket: teken van de reeks omkeren, de wet telt 0. Brongetallen tussen haakjes.

- 11,3 miljoen eigenaar-bewoners: `publicatie` `groepen[eigenaar-bewoner].aantalPersonen` 11341200, afgerond op 11,3 miljoen. Netto +1.
- 33.000 dakloze mensen, 18 tot 65 jaar, kwetsbaar: `groepen[dak-en-thuisloos]` (33000, `kwetsbaar` true). Netto -1.
- 376.000 particuliere verhuurders: 375890, afgerond op duizendtallen. Netto +1 na omkeren. `extraGroepen`: zij zitten al in een woongroep en komen niet nog eens bij de bevolking.
- Waarom. De runs behandelen de reeks als uitgave zonder eigen dekking en rekenen twee standaarddekkingen: lastenverzwaring en lagere uitgaven. Run 1, groepstoelichting: "Lastenverzwaring naar draagkracht drukt vooral op hoge inkomens en eigenaar-bewoners" en "Particuliere verhuurders leveren schaarstewinst in als het aanbod duidelijk stijgt" en "Extra woningen komen het eerst terecht bij wie geen zelfstandige woning heeft." Run 3: "De twee standaarddekkingen wegen even zwaar." Spiegelrun: "Overboeking vanuit de algemene reserve is geen externe dekking." Het dossier zet bij `m-envelop-7mld.dekking.eigen` true (overboeking van de Aanvullende Post). De tekst zegt daarom dat de begroting een reserve noemt en dat de berekening die toch als last telt. Scores bij het bestaan van de reeks, normale runs: eigenaar-bewoner 0, -- en - (midden -). Dak-en-thuisloos +, + en 0 (midden +). Particuliere verhuurders -, 0 en - (midden -). Schrappen keert het midden om. Dit zijn aannames van de rekenmethode, geen metingen.
- 2,4 miljoen met huurtoeslag: 2443800. 3,7 miljoen zonder: 3722300. 289.000 in instellingen: 289000. 114.000 overigen: 113642, afgerond. Geen verschil: `breedte.perGroep` netto 0. Laagste inkomens 0: `wijzigingen[].laagsteInkomens`.
- Armoedecijfer ontbreekt, dus kwetsbaar, en geen kwetsbare groep mag sterk achteruit: `groepen[particuliere-verhuurders].kwetsbaar` true en de toelichting bij de kwetsbaarheidscheck in run 1. De pagina noemt de harde regel al bij afgevallen combinaties. De zin hier noemt dezelfde regel.
- Geen eigen groep voor mensen die een woning zoeken: run 3, groepstoelichting "niet in een aparte zoekersgroep". Zelfde punt in `kader.json` `KL-WON-611`.

## kosten

- 1 miljard euro per jaar van 2029 tot en met 2035: `m-envelop-7mld.kosten.waarde` 1000, eenheid miljoen euro, `kostenStatus` bron, `looptijd` zeven jaar. Gelijk aan `budgettair`.
- 74 miljoen euro per jaar, structureel: `m-wet-regie.kosten.waarde` 74, `kostenStatus` bron, `looptijd` "Structureel". Geen schatting: beide `kostenStatus` zijn bron.
- Kosten voor de samenleving en uitgaven op de begroting: `kosten` en `budgettair` zijn gelijk.
- Reserve bij Financiën, toch als last omdat het belastinggeld is: `dekking` "overboeking van de Aanvullende Post" en `instrument` "algemene reserve". De runs gebruiken de standaarddekkingen, zie wieMerktIets. "Dat is een keuze van de methode" is die standaarddekking, niet een tweede begrotingsfeit.
- Het geld gaat nergens anders heen: het voorstel voegt geen maatregel toe (`wijzigingen`, alleen twee keer schrappen).
- De 74 miljoen is geld van het Rijk aan gemeenten en provincies voor hun taken: `m-wet-regie.dekking` (gemeente- en provinciefonds). Dat stopt met de uitvoering.
- Waarom de reeks eruit gaat. Effect op het tekort, midden 2035, `aanname` true, `soort` afgeleid: run 1 -0,2798, run 2 -0,0244, run 3 -0,1671 procentpunt. Afgerond 0,28, 0,024 en 0,17. In 2030 is het midden 0, 0 en -0,0174. Dat jaar staat niet in de tekst. De band van run 3 loopt tot -1,4953, afgerond 1,5 procentpunt, en de andere kant is 0. Die band staat bij zekerheid.
- Ongeveer 2.000 tot 23.000 woningen. Voorraad 2026: `kader.json` toelichting `woningproductie`, "8.345 duizend woningen", afgerond 8,3 miljoen. 0,0244 procent van 8,345 miljoen is 2.036, afgerond 2.000. 0,2798 procent is 23.349, afgerond 23.000. Tekort 384.000: `KL-WON-601`.
- Aanname, geen meting: `aanname` true in alle drie de normale runs.
- Algemene Rekenkamer en Centraal Planbureau, hogere grondprijzen of projecten die er toch kwamen: `ijkpunt.json` `m-envelop-7mld.bronnen` (WON-IJK2-001 en WON-IJK2-003).
- Keuzes in Kaart ziet eerst meer bouw: citaat "directe subsidies tot meer woningbouw, vooral in de eerste jaren" (WON-IJK2-002).
- Een onderzoek van de overheid wil een zekere bijdrage per woning: IBO-citaat "gemeenten zeker weten dat het geld voor de realisatiestimulans er in de toekomst ook is" (WON-IJK2-004). De toelichting zegt dat het IBO een beloning per gebouwde woning beschrijft.
- Ongeveer 127 euro per huishouden per jaar: `publicatie` `kostenPerHuishouden.p50` -126,73, afgerond 127. Het minteken is een besparing. De pagina toont het bedrag ook. "Telt mee" omdat het kostensubdoel in de pakketkeuze zit.
- Op de meetcijfers vrijwel gelijk: `resultaat.json` `subdoelen`. Tekort midden 23,9 tegen 24,0. Krap wonen 97,2 tegen 97,2 en 99,6 tegen 99,6. Die scores staan niet in de publiekstekst. `resultaat.json` `uitsplitsing`: meetcijfers 0, kosten 3,18, bijeffecten 3,93, totaal 7,11. De pagina toont die vier getallen. De tekst noemt ze niet.
- Bijeffecten zijn inschattingen. Het zwaarst, normale runs, midden per doel (`lib/rekenmodel/subthema.ts` neemt het midden, de check overschrijft een neveneffect op hetzelfde doel):
  - Reeks, houdbaarheid (D8): -1, -1 en -1. Druk op latere begrotingen.
  - Reeks, koopkracht (D1, neveneffect): +1, -1 en -1, midden -1. Run 1 staat op +1. De tekst bedoelt dat midden.
  - Reeks, klimaat (D7): -1, 0 en 0, midden 0. Weegt niet mee.
  - Reeks, regeldruk: 0.
  - Wet, regeldruk (D5): -1 in run 1, 2, 3 en de spiegelrun.
  - Wet, klimaat en houdbaarheid: 0 in de drie normale runs.
  Schrappen keert een min om in een plus. Vandaar het voordeel.
- Buiten de schaal telt mee bij de keuze, de getoonde score stopt bij 0 en 100: methodiek H11.15. Geen extra getal.

## zekerheid

- De middens lopen uiteen en zijn aannames: dezelfde drie middens als bij kosten. De tekst herhaalt de drie decimalen daar niet.
- Band tot ongeveer 1,5 procentpunt, andere kant geen effect: run 3, `woningtekort` 2035, laag -1,4953 en hoog 0. Run 1 en 2 hebben hoog 0.
- Eén beoordeling kon bij de wet niet zeggen wie er iets van merkt: `scoringen[0]`, `m-wet-regie`, alle `groepseffecten` op `?`.
- Primos (ABF), geen band, stikstof, stroomnet, personeel, vraag van thuiswonende jongvolwassenen te laag, stijging boven 4,6 telt niet mee: `kader.json` `KL-WON-604`. "Te gunstig" en "te laag" zijn de gewone formulering van "te optimistisch" en "onderschat".
- Meer dan 30 procent, Utrecht, Flevoland en Gelderland, geen gemeten uitval: `signalering.json` `P-22`.
- Onbekende kosten blijven buiten de besparing: `dossier.json` `kostenOnbekend` en `resultaat.json` `waarschuwingen`. De 1 miljard en 74 miljoen zijn alleen de twee geschrapte maatregelen.

## totstandkoming

- 3 november 2026: `publicatie` `peildatum` `2026-11-03T08:15:48.983Z`.
- Kader, inventaris, dossier en signalering goedgekeurd: `status` in die bestanden.
- Drie AI-beoordelingen, zonder wie een maatregel voorstelt: `dossier.json` `scoringen[0..2].run.soort` normaal.
- Vierde scoorde alle 60 opnieuw, vier in omgekeerde bewoordingen: `scoringen` spiegelrun telt 60 maatregelen. `spiegel.json` heeft S30, S03, S21 en S56. `publicatie` `aantalMaatregelen` is 60.
- Vergelijking met planbureaus nog niet goedgekeurd: `ijkpunt.json` `status` concept.
