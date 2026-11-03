# Herkomst publiekstekst koopmarkt-starters

Elk getal en elke feitelijke uitspraak in `publiek.json` wijst naar een veld. Bedragen in miljarden en percentages met één decimaal zijn afrondingen van het brongetal. Die afronding staat hier bij het getal. Partijnamen uit de bronbestanden staan niet in de publiekstekst. Ids kunnen een herkomstcode bevatten. Die code staat niet in de publiekstekst.

Bronnen, tenzij een regel een ander bestand noemt: `onderzoek/wonen/kader.json` (subthema `koopmarkt-starters`), `onderzoek/wonen/koopmarkt-starters/dossier.json`, `inventaris.json` en `ijkpunt.json`, `onderzoek/wonen/signalering.json`, en `lib/data/publicatie/wonen-koopmarkt-starters.json` (hierna `publicatie`).

Miljoen en miljard in de publiekstekst zijn euro. Het woord euro staat bij de grenzen in duizenden, niet bij elk miljardbedrag. "In 2027:" is het bedrag in de rijksbegroting voor 2027. "555 duizend euro" is 555.000 euro. "470 duizend euro" is 470.000 euro. "500 duizend euro" is 500.000 euro.

## vraag, situatie, kernzin

- Vraag: onderwerp uit `kader.json`, subthema `koopmarkt-starters`, veld `naam`, plus de vervanging van de renteaftrek in `publicatie`, `wijzigingen` id `m-hra-4-volt`, veld `vervangt` = `m-hra-huidig`.
- 61,0 procent, 2025, jongeren van 20 tot 29 jaar, inkomen onder 60 procent van het doorsnee inkomen, woonlasten boven 40 procent: subdoel `overbelasting-jong-laag`, velden `huidig.waarde` 61.0, `huidig.jaar` 2025, `eenheid` en `indicator`. Doorsnee is daar de mediaan. Boven 40 procent: `toelichting` ("de staart boven 40%").
- Alle woonvormen, niet alleen koop, ook huurders en thuiswonenden: dezelfde `toelichting` ("Alle woonvormen, niet alleen koop" en "ook thuiswonenden"). De vraag gaat over de koopmarkt: `kader.json`, subthema `naam` "Koopmarkt en starters". Het cijfer meet dus een andere groep dan alleen kopers.
- Bij de EU-landen waar dit aandeel het hoogst is, en 59,68 procent: hetzelfde subdoel, `richting` = `lager-beter`, `schaal.p90` 59.68, `schaal.basis` eu27, en `toelichting` (Nederland 61,0 ligt boven P90 59,68). 59,68 is het schaalgetal, geen afgerond percentage, en staat daarom met twee decimalen in de tekst. "De tien procent EU-landen met het hoogste aandeel" is dat P90: tien procent van de landen zit daarboven, en Nederland (61,0) zit in die groep. Het woord percentiel staat niet in de publiekstekst. Zelfde stand in `publicatie`, subdoel `overbelasting-jong-laag`, veld `nu` = 0. De score 0 staat niet in de publiekstekst. De eerste meetalinea noemt het cijfer niet nog eens als "twee cijfers"; "Het tweede cijfer" in de volgende alinea is dit prijscijfer.
- Wie vooruitgaat en wie inlevert, zonder dat huurders met huurtoeslag geld krijgen: `publicatie`, `breedte.perGroep`. `huur-met-huurtoeslag` netto 2, `eigenaar-bewoner` netto -2. De zin "zonder dat zij geld krijgen" volgt uit de groepsscore van de scoringsruns, niet uit een uitbetaling. Zie `wieMerktIets`.

## watWeMeten

- Twee cijfers tellen mee: `overbelasting-jong-laag` met `rol` verdeling, en `prijs-inkomen` met `rol` doel. Overige subdoelen in dit subthema hebben `rol` context, vrijheid of kosten.
- 61,0 procent, inkomensgrens, alle woonvormen en 59,68 procent: dezelfde velden als bij situatie. De leeftijd 20 tot 29 jaar staat in de situatiezin. `watWeMeten` herhaalt het cijfer en de inkomensgrens, niet nog eens de leeftijd.
- Lager is de gunstige kant, geen streefgetal: `richting` = `lager-beter`, `politiekDoel` null, bij beide meetellende subdoelen.
- 135,28, jaar 2024, 2015 staat op 100: subdoel `prijs-inkomen`, `huidig.waarde` 135.28, `huidig.jaar` 2024, `eenheid` "index, 2015=100". 135,28 is het brongetal, geen percentage en geen bedrag, en is daarom niet afgerond. Het woord index staat niet in de publiekstekst.
- Inkomen 2024 voorlopig: `huidig.aanvullend`, citaat bij bron `WON-1119` in hetzelfde subdoel.
- Geen landelijk cijfer voor het aandeel verkochte woningen dat iemand met alleen een hypotheek kan betalen: subdoel `toegang-koopstarter`, `huidig.waarde` null, `rol` context, `schaal` null, `toelichting` (geen landelijk totaal, H11.22). Daardoor wegen maatregelen die vooral die toegang raken minder volledig mee: het subdoel telt niet mee (`rol` context) terwijl `prijs-inkomen` wel meetelt.

## watMensenErvaren

Alleen problemen waarvan `koppeling.subthema` gelijk is aan `koopmarkt-starters`. Dat is alleen P-07.

- P-07, woningonderzoek 2024, hoge prijzen als belangrijkste belemmering om een woning te vinden: `signalering.json`, `omschrijving`. Geen aantal mensen: `omvang` null.
- De prijs tegenover het inkomen telt mee en dekt alleen koop, terwijl de zin over huur en koop gaat en wie nog geen woning heeft er niet volledig in zit: `koppeling.toelichting` bij P-07, subdoel `prijs-inkomen`.

## watHetKabinetDoet

Bron, tenzij anders genoemd: `inventaris.json`, `huidigBeleid.omschrijving`, peildatum `2026-10-31`. Dezelfde bedragen staan in `dossier.json`, veld `instrument`. Geen partijnamen uit die omschrijving overgenomen.

- Belastingregels voor de eigen woning blijven ongewijzigd: dezelfde omschrijving, "De fiscale behandeling van de eigen woning blijft volgens het coalitieakkoord ongewijzigd."
- Renteaftrek, 37,56 procent in 2026 en 38,16 procent in 2027, afgerond tot ongeveer 37,6 en 38,2 procent: `dossier.json` maatregel `m-hra-huidig`, `instrument`. "Hoogste percentage" is het maximum in de hoogste schijf uit dat instrument. Het woord schijf staat niet in de publiekstekst. Doelgroep eigenaar-bewoners met een hypotheek.
- Ongeveer 12,1 miljard in 2027, kost de overheid: dezelfde `omvang`, 12.123 miljoen euro, afgerond op één decimaal in miljarden. Het woord euro staat daar niet bij.
- Extra bedrag over de waarde van de woning, ongeveer 3,4 miljard in 2027: `m-ewf-huidig`, `instrument`. Brongetal 3.412 miljoen euro. Dat is de bijtelling over de woningwaarde. Het tarief 0,35 procent heeft twee decimalen en staat daarom niet in de publiekstekst. Het woord euro staat niet bij dit miljardbedrag.
- Aflopende aftrek 297 miljoen euro in 2027, wettelijk tot 2048: `m-hillen-rest`, `instrument.omvang` en `looptijd`.
- Startersvrijstelling 18 tot 35 jaar, woning tot 555.000 euro, 804 miljoen euro in 2027: `m-startersvrijstelling`, `instrument`. "In 2027: 804 miljoen" is dat bedrag in de rijksbegroting. "Belasting bij de aankoop" is de overdrachtsbelasting uit dat instrument.
- 2 procent voor andere kopers die zelf gaan wonen, ongeveer 5,3 miljard in 2027, kost de overheid tegenover het algemene tarief: `m-ovb-2`, `instrument.omvang`. Brongetal 5.279 miljoen euro. "Derving" staat niet in de publiekstekst. Het woord euro staat niet bij dit miljardbedrag.
- 8 procent nu en 7 procent per 2027, voor wie niet zelf gaat wonen: `inventaris.json`, `huidigBeleid.omschrijving`, en `dossier.json` maatregel `m-ovb-naar-7`, `instrument`. Het dossier van `m-ovb-2` noemt het percentage voor bewoners niet zelf. De tekst legt vast dat dit het algemene tarief is waar bewoners onder vallen als het tarief van 2 procent stopt (`ijkpunt.json`, `m-ovb-2`, `toelichting`: "hen onder het algemene tarief te brengen", "inclusief de stap van 8 naar 7 procent").
- Fonds, nieuwbouw onder de marktprijs, koopstarters met een middeninkomen, 100 miljoen euro extra van 2028 tot en met 2034: `m-nfbk`, `instrument`. De jaarspreiding staat niet in de publiekstekst.
- Ongeveer 70 gemeenten, verhuur in de eerste jaren na aankoop: `m-opkoop-leefbaarheid`, `instrument.omvang`, en `m-opkoop-lokaal`, `instrument`.
- Het kabinet heeft de beperking aangekondigd voor wijken waar de leefbaarheid onder druk staat, en verkent een grens op de gemiddelde woningwaarde in de gemeente: `m-opkoop-leefbaarheid`, `instrument`, en `inventaris.json`, `huidigBeleid.bronnen` id `WON-1454`. "Gemiddelde woningwaarde" is de verkende WOZ-grens op het gemeentelijk gemiddelde. Het woord WOZ staat niet in de publiekstekst. "Heeft aangekondigd" volgt de bron, niet een al ingevoerd besluit.
- Overige maatregelen van het huidige beleid blijven: `inventaris.json`, `huidigBeleid.maatregelIds`. De drie die de tekst noemt en die niet in `publicatie`, `wijzigingen` staan, zijn `m-ovb-naar-7`, `m-leennormen` en `m-nhg`.
- Leennormen laten huishoudens in 2026 iets meer lenen: `m-leennormen`, `instrument` in `inventaris.json` ("De leennormen voor 2026 laten huishoudens iets meer lenen").
- Garantie van de overheid bij een hypotheek, grens 470.000 euro in 2026 en 500.000 euro in 2027: `m-nhg`, `instrument`. "De grens bij een hypotheek met overheidsgarantie" is die grens. Dat is de Nationale Hypotheek Garantie. Die naam staat niet in de publiekstekst. De extra grens met energiebesparende voorzieningen staat niet in de publiekstekst.

## maatregelen

Instrument, doelgroep en omvang: `dossier.json`, veld `instrument`, gelijk aan `publicatie`, `wijzigingen`. Afbouw van tien jaar alleen waar `publicatie` veld `afbouwJaren` gelijk is aan 10. Geen overgangstermijn waar `afbouwJaren` null is, behalve de vervanging hieronder. Vervanging: `vervangt`. "In 2027:" is `instrument.omvang` of `budgettair` in de rijksbegroting van 2027. "Begrotingsbedrag", "begroting 2027", "derving", "schatkist", "structureel", "partijprogramma", "raming", "doorrekening" en "gedragsreacties" staan niet in de publiekstekst.

- `m-hra-4-volt`: `actie` toevoegen, `vervangt` `m-hra-huidig`, `afbouwJaren` null. Instrument: afschaffen in vier jaar. Doelgroep eigenaar-bewoners met een hypotheek. Sneller dan tien jaar: de andere aftrekposten hebben `afbouwJaren` 10 (`m-erfpacht-aftrek`, `m-hillen-rest`, `m-restschuld-renteaftrek`). Omvang 16,0 miljard euro in 2030 en 14,0 miljard euro structureel. "Blijvend" is dat structurele bedrag. Het woord euro staat niet bij dit 16,0 miljard. "Schatting", "politiek programma" en "voordat mensen hun gedrag aanpassen": `ijkpunt.json`, `m-hra-4-volt`, `toelichting` (ex-ante boeking van het fiche, geen gedragsreactie). Geen partijnaam. De aftrek groeit eerst: `m-hra-huidig`, `instrument.omvang`, 9.408 miljoen in 2025 (9,4 miljard), 10.698 miljoen in 2026 (10,7 miljard) en 12.123 miljoen in 2027 (ongeveer 12,1 miljard). Extra bedrag over de woningwaarde blijft: `m-ewf-huidig` zit in `inventaris.json`, `huidigBeleid.maatregelIds`, en niet in `publicatie`, `wijzigingen`.
- `m-erfpacht-aftrek`: schrappen, `afbouwJaren` 10. "Grond die de eigenaar huurt van een ander" is erfpacht, opstal en beklemming uit `instrument`. Die drie woorden staan niet in de publiekstekst. "Stap voor stap afgebouwd tot nul" is de lineaire afbouw van tien jaar. "In 2027: 39 miljoen" is 39 miljoen euro in de rijksbegroting.
- `m-financieringskosten-aftrek`: schrappen, `afbouwJaren` null. Daarom geen overgangstermijn. "Eenmalige kosten van die lening" zijn de eenmalige financieringskosten uit `instrument`. "In 2027: 769 miljoen" is 769 miljoen euro in de rijksbegroting. Doelgroep eigenaar-bewoners met een hypotheek.
- `m-hillen-rest`: schrappen, `afbouwJaren` 10. Wettelijk pad tot 2048: `instrument.looptijd` en `afbouw.reden`. "De 297 miljoen in 2027" is `instrument.omvang`, de omvang van de regeling in dat jaar in de rijksbegroting. De besparing is kleiner omdat de aftrek al wettelijk afloopt: dezelfde `afbouw.reden` en `inventaris.json`, `budgettair.toelichting` (het niveau is 0 in 2048, de daling zit in het basispad). Er staat geen apart besparingsgetal in de publiekstekst. Het horizonbedrag 219,214 miljoen is het gemiddelde van het wettelijke pad, niet als besparing gebruikt. Extra bedrag over de woningwaarde blijft: zie `m-ewf-huidig` hierboven.
- `m-hra-huidig`: schrappen, `afbouwJaren` null. Tarieven en "In 2027: ongeveer 12,1 miljard": dezelfde afronding als bij het kabinet, het bedrag in de rijksbegroting. Geen eigen overgangstermijn, vervangen door het einde in vier jaar: `m-hra-4-volt`, veld `vervangt`. De vier jaar horen bij de vervanger, niet bij een afbouw van deze vorm.
- `m-opkoop-leefbaarheid`: schrappen, `afbouwJaren` null. Daarom geen overgangstermijn. Ongeveer 70, aangekondigde beperking tot leefbaarheid, verkende grens op de gemiddelde woningwaarde: `instrument`. Gemeentelijke regeling blijft: `m-opkoop-lokaal` zit in `huidigBeleid.maatregelIds` en niet in `publicatie`, `wijzigingen`.
- `m-ovb-2`: schrappen, `afbouwJaren` null. Daarom geen overgangstermijn. 2 procent, doelgroep, ongeveer 5,3 miljard als bedrag dat de overheid minder ontvangt tegenover het algemene tarief: `instrument.omvang`, brongetal 5.279 miljoen. Jonge kopers zijn de vrijstelling van `m-startersvrijstelling`. "8 procent nu en 7 procent per 2027, het tarief voor wie niet zelf woont": zie het kabinet hierboven. Het dossier van deze maatregel noemt die twee percentages niet zelf. Het woord "algemene tarief" staat in deze maatregeltekst niet; de percentages zijn dat tarief.
- `m-ovb-terugkoop`: schrappen, `afbouwJaren` null. Daarom geen overgangstermijn. "In 2027: 41 miljoen" is 41 miljoen euro in de rijksbegroting. Voorwaarden niet nader beschreven en niet de vrijstelling voor starters: `instrument.omvang`.
- `m-restschuld-renteaftrek`: schrappen, `afbouwJaren` 10. "Rest van de lening na verkoop" is de restschuld uit `instrument`. Dat woord staat niet in de publiekstekst. Doelgroep voormalige eigenaar-bewoners met een restschuld. "In 2027: 3 miljoen" is 3 miljoen euro in de rijksbegroting.
- `m-startersvrijstelling`: schrappen, `afbouwJaren` null. Daarom geen overgangstermijn. 18 tot 35 jaar, 555.000 euro, niet eerder gebruikt, zelf wonen. "In 2027: 804 miljoen" is 804 miljoen euro in de rijksbegroting: `instrument`. "Ook het algemene tarief" is hetzelfde tarief als bij `m-ovb-2`, vastgelegd zoals daar.

## afwijking

Alleen `m-ovb-2`, omdat alleen daar `ijkpunt.overeenstemming` gelijk is aan `nee`.

- Planbureaus rekenen afschaffen of verlagen door, zij bevelen het niet aan: `ijkpunt.json`, `m-ovb-2`, `toelichting` ("rekenen het afschaffen of verlagen van de belasting"). Kansrijk 2016 en Kansrijk 2020 schaffen de belasting af.
- Een adviesraad en een bouwsteen willen het: dezelfde toelichting. De VROM-raad wil de belasting in een aantal jaren afschaffen (`WON-IJK3-008`). De bouwsteen wil haar afschaffen zodat starters niet meer 2 procent extra spaargeld meebrengen (`WON-IJK3-006`).
- "Rapport uit 2020 over belasting op vermogen": `bronnen-ijkpunt.json`, id `WON-IJK3-006`, titel "Belasten van vermogen. Bouwstenen voor een beter belastingstelsel", datum 2020-05-01, uitgever Ministerie van Financiën. Het woord bouwsteen blijft staan en wordt daar uitgelegd. De naam van het ministerie staat niet in de publiekstekst.
- Dit voorstel doet het omgekeerde: het tarief van 2 procent voor bewoners stopt. `dossier.json`, `m-ovb-2`, `instrument`, en `publicatie`, `wijzigingen`, `actie` schrappen.
- Tarief voor beleggers, 8 procent nu en 7 procent per 2027: dezelfde vastlegging als bij het kabinet. "Beleggers" is het hogere tarief voor wie de woning niet zelf bewoont, `inventaris.json` (`m-ovb-naar-7` en de opkoopbescherming noemen beleggers). De zin zegt niet dat bewoners dat tarief krijgen "voor wie niet zelf woont".
- De bronnen noemen minder belasting en minder spaargeld voor starters: dezelfde toelichting en het citaat van `WON-IJK3-006`.
- Lagere prijzen tegenover het inkomen tellen als beter: `kader.json`, subdoel `prijs-inkomen`, `richting` = `lager-beter`. "Tegenover inkomen" is die indicator. Het woord index staat niet in de publiekstekst.
- Aanname dat het lage tarief de prijzen ongeveer 1,5 tot 3 procent hoger houdt: de centrale aannames in `dossier.json`, scoring van `m-ovb-2`, effect op `prijs-inkomen`, alle `aanname` true. Run 1: ongeveer 2 procent, band 1 tot 3,5. Run 2: 3,0 procent in 2030 en 2,4 procent structureel, band tot 5. Run 3: 2,5 procent kort en 1,5 procent structureel. Spiegelrun: 1,5 procent, band 0,5 tot 3,2. "1,5 tot 3" is de band van die centrale waarden, geen enkele bronwaarde. De banden zelf staan niet in de publiekstekst.
- Berekening 2020: belasting op woningen afgeschaft, huizenprijzen in 2025 2,4 procent hoger. `ijkpunt.json`, bron `WON-IJK3-002`, citaat "waardoor de huizenprijzen stijgen met 2,4% in 2025". "Doorrekening" staat niet in de publiekstekst.
- Van vóór het onderscheid tussen starters en andere kopers: dezelfde `toelichting`, noot 30, "Dat is 2020, vóór de invoering van de differentiatie."
- Geen bron beveelt aan het lage tarief voor bewoners te schrappen: dezelfde `toelichting`, slotzin. "Geraadpleegde" staat niet in de publiekstekst.

## wieMerktIets

- Richting per hoofdgroep: `publicatie`, `breedte.perGroep`, zoals bij de kernzin. Overige hoofdgroepen netto 0.
- Aantallen, afgerond: `publicatie`, `groepen`, `aantalPersonen`. Huur met huurtoeslag 2.443.800, ongeveer 2,4 miljoen. Eigenaar-bewoners 11.341.200, ongeveer 11,3 miljoen. Huur zonder huurtoeslag 3.722.300, ongeveer 3,7 miljoen. Instellingen 289.000, ongeveer 290 duizend. Dakloos 33.000, ongeveer 33 duizend. Overig 113.642, ongeveer 110 duizend.
- Geen geld erbij, en vooruit door een aanname. De scoringsruns in `dossier.json` zetten bij `m-hra-huidig`, `m-ovb-2` en `m-startersvrijstelling` de groep `huur-met-huurtoeslag` op "-". De toelichting daar is: "Zonder eigen dekking tellen twee standaarddekkingen even zwaar: lasten naar draagkracht en generieke uitgavenverlaging." Dat is methodiek 5.3, groepseffect inclusief de lasten van de dekking, en methodiek 9.6, ontbrekende dekking als lastenverzwaring en uitgavenverlaging. Stopt de post, dan valt die toegerekende last weg. De tekst noemt dat een aanname en geen meting. "Van de rekenmethode" staat niet in de publiekstekst; de zin ervoor noemt de berekening. Controle tegen het dossier: bij diezelfde posten staat `dekking.eigen` true en `dekking.omschrijving` "De post staat in de begroting 2027". De groepsscore gebruikt dus niet die eigen dekking, maar de twee standaarddekkingen uit de runs. De publiekstekst beschrijft de berekening die de netto +2 oplevert, en zegt niet dat het dossier de posten ongedekt noemt. "Op nul" zijn de hoofdgroepen met netto 0.
- Geen aparte groep starters: `publicatie`, `groepen`, geen id voor starters. Wie koopt valt onder `eigenaar-bewoner` en levert dus mee in (netto -2).
- Koper onder 35 van geen belasting naar het algemene tarief, en andere zelfbewoners van 2 procent naar dat tarief (8 procent nu, 7 procent per 2027 voor wie niet zelf woont): instrumenten van `m-startersvrijstelling` en `m-ovb-2`, plus het algemene tarief zoals bij het kabinet.
- Renteaftrek in vier jaar: `m-hra-4-volt`. Tien jaar bij weinig schuld, gehuurde grond en de rest van de lening na verkoop: `afbouwJaren` 10 bij `m-hillen-rest`, `m-erfpacht-aftrek` en `m-restschuld-renteaftrek`.
- Verhuurders ongeveer 380 duizend: `publicatie`, groep `particuliere-verhuurders`, `aantalPersonen` 375.890. Zij kunnen ook bij de eigenaren horen: de naam van `eigenaar-bewoner` noemt particuliere verhuurders die zelf in een koopwoning wonen, en `extraGroepen` bevat hen. Achteruit bij het schrappen van de versmalling: `wijzigingen` id `m-opkoop-leefbaarheid`, `actie` schrappen, groep `particuliere-verhuurders` netto 1. Schrappen draait dat teken om.
- Lagere huizenprijzen tegenover het inkomen tellen als beter: `kader.json`, `prijs-inkomen`, `richting` lager-beter.
- De berekening neemt aan dat afschaffing in vier jaar de prijs tegenover het inkomen lager maakt: `dossier.json`, scoring van `m-hra-4-volt`, effect op `prijs-inkomen`, `aanname` true, `richting` positief, centrale waarde negatief (lager op een lager-beter-maat). De indexpunten uit die scoring staan niet in de publiekstekst.
- Hogere woonlasten voor bestaande eigenaren met een hypotheek: `ijkpunt.json`, `m-hra-4-volt`, citaat "De woonlasten van bestaande woningbezitters stijgen", en bij `m-hra-huidig` het citaat "Door de afbouw van de hypotheekrenteaftrek zullen de woonlasten van woningbezitters met een hypotheek toenemen."
- Hypotheken kunnen groter worden dan de woning, en bouwprojecten kunnen stilvallen, bij een groter pakket dan deze maatregel: `ijkpunt.json`, `m-hra-4-volt`. Het citaat breekt op de pagina bij "onder" en de volgende pagina begint met "water". De toelichting zegt dat die zinnen over het pakket van het programma gaan, niet over alleen deze vier jaar. Geen partijnaam. "Groter dan de woning" is die pagina-breuk, niet een tweede brongetal. "Kunnen" is dat risico, geen vaststaande uitkomst.

## kosten

- Geld tussen huishoudens en de overheid telt niet als kosten voor de samenleving: de begrotingsbedragen staan in `budgettair` of `instrument.omvang`, de kosten voor de samenleving in `kosten`. Bij de fiscale posten is `kosten.waarde` vaak 0. Het woord overdracht staat niet in de publiekstekst.
- 1 miljoen euro per jaar bij de vierjarige afschaffing, als schatting: `m-hra-4-volt`, `kosten.waarde` 1, `kostenStatus` geschat. "Ongeveer" staat bij deze uitvoeringsbedragen niet in de publiekstekst. "Geschat" wel.
- 10 miljoen bij de huidige renteaftrek: `m-hra-huidig`, `kosten.waarde` 10, geschat.
- 2 miljoen bij het tarief van 2 procent: `m-ovb-2`, `kosten.waarde` 2, geschat.
- 1 miljoen bij de opkoopversmalling: `m-opkoop-leefbaarheid`, `kosten.waarde` 1, geschat.
- "Nul bij de rest": `kosten.waarde` 0 en `kostenStatus` geschat bij `m-erfpacht-aftrek`, `m-financieringskosten-aftrek`, `m-hillen-rest`, `m-ovb-terugkoop`, `m-restschuld-renteaftrek` en `m-startersvrijstelling`. Niet de maatregelen die in het voorstel blijven staan.
- 16,0 miljard in 2030 en 14,0 miljard blijvend: `m-hra-4-volt`, `instrument.omvang`. Blijvend is het structurele bedrag. Het woord euro staat daar niet bij.
- Niet teruggegeven als lagere inkomstenbelasting of als een basisinkomen: `dossier.json`, `m-hra-4-volt`, `dekking.omschrijving`. Het basisinkomen is geen maatregel in deze inventaris. "Huurders met huurtoeslag krijgen er geen geld van" sluit daarop aan en op de aanname bij `wieMerktIets`. Het is geen tweede uitbetaling.
- De stoppende posten staan al in de rijksbegroting van 2027: `dekking.omschrijving` "De post staat in de begroting 2027" en `dekking.eigen` true bij die geschrapte fiscale maatregelen. De opkoopversmalling hoort daar niet bij (`dekking.eigen` false) en de zin noemt haar niet.
- De berekening telt ze toch mee als bedragen die gedekt moeten worden: de scoringsruns schrijven bij die posten "Zonder eigen dekking tellen twee standaarddekkingen even zwaar". Dat is de berekening achter `breedte.perGroep`, niet het veld `dekking.eigen`. De publiekstekst noemt beide, en zet `dekking.eigen` niet recht.

## zekerheid

- 1,1 procent in 2025, eigenaren met een hypotheek, woonlasten boven 40 procent: subdoel `overbelasting-eigenaren-hypotheek`, `huidig.waarde` 1.1, `huidig.jaar` 2025. Telt niet mee: `rol` context.
- Minder renteaftrek verhoogt dat cijfer: dezelfde `toelichting` ("Minder hypotheekrenteaftrek verhoogt de rate").
- Administratieve lasten niet gemeten: subdoel `administratieve-lasten-hypotheek`, `huidig.waarde` null, `huidig.toelichting`.
- Vergelijking van 2 november 2026, status concept: `ijkpunt.json`, `peildatum` 2026-11-02, `status` concept.
- Berekening van 3 november 2026: `publicatie`, veld `peildatum` 2026-11-03.
- De vierjarige afschaffing is wel naast de planbureaus gelegd, uitkomst gemengd: `ijkpunt.json` heeft maatregel `m-hra-4-volt`, `inVoorstel` toegevoegd, `overeenstemming` gemengd. De eerdere zin dat dit bestand geen maatregel `m-hra-4-volt` heeft, klopt niet en is geschrapt.
- Afbouw dempt de prijsstijging: citaat bij `m-hra-4-volt`, "De afbouw van de hypotheekrenteaftrek dempt de huizenprijsstijging, de mate waarin hangt af van het tempo waarin dit gebeurt." "Huizen" staat in die zin van de publiekstekst niet; het subthema is de koopmarkt.
- Woonlasten van bestaande eigenaren met een hypotheek stijgen: dezelfde citaten als bij `wieMerktIets`.
- Een deel van de bronnen gaat over een groter pakket: `m-hra-4-volt`, `toelichting` (prijseffect en de zinnen over hypotheken en bouwprojecten gaan over het pakket, niet over alleen deze vier jaar). "Dan alleen deze maatregel" staat in de publiekstekst niet; de toelichting zegt dat wel.
- Alleen bij de huidige renteaftrek is de vergelijking nog niet bijgewerkt: `ijkpunt.json`, `m-hra-huidig`, `toelichting` zegt nog "Er komt geen afbouwpad bij: voorstel.toegevoegd is leeg." Dat bestand is niet in deze ronde gewijzigd.
- Ouderenproduct en de garantie van de overheid bij een hypotheek, onbekende kosten, blijven staan: `dossier.json`, `kostenStatus` onbekend en lijst `kostenOnbekend` bij `m-doorstroomhypotheek` en `m-nhg`. "Woning in geld omzetten" is `m-doorstroomhypotheek`, `instrument`. "Garantie van de overheid bij een hypotheek" is `m-nhg`. Beide zitten in `inventaris.json`, `huidigBeleid.maatregelIds`, en niet in `publicatie`, `wijzigingen`. Of een andere keuze beter was als de kosten bekend waren, staat nergens als uitkomst. Dat is de open zin in de publiekstekst.
- Meer dan de helft uit bijeffecten: `resultaat.json`, `uitsplitsing`. Totaal 26,53709441968757, meetcijfers 11,86611127524569, kosten -0,05432152173936089, bijeffecten 14,725304666181241. In de publiekstekst afgerond op één decimaal: 26,5, 11,9, 0,1 de andere kant op (het minteken), 14,7. 14,7 is groter dan 11,9.
- Zwaarst weegt de schatting over de begroting: de controles `houdbaarheid` in de normale scoringsruns in `dossier.json`. Die controle telt als neveneffect op uitkomstdoel D8 (overheidsfinanciën). Bij `m-hra-4-volt` is de score in alle drie de runs 2. Bij `m-ovb-2` is de mediaan -2 (run 1 en 3: -2, run 2: -1); schrappen haalt die min weg. Kleinere minnen bij `m-financieringskosten-aftrek`, `m-startersvrijstelling` en `m-hillen-rest`. De klimaatcontrole is overal 0. Uitstoot weegt hier dus niet.
- Kleiner, toegang tot een koopwoning: neveneffect D4 in dezelfde runs. De toelichtingen noemen het kunnen financieren van een koopwoning of toegang, omdat subdoel `toegang-koopstarter` niet meetelt. De mediaan per maatregel is 1 of -1, niet 2.
- Kleiner, regels bij de opkoopbeperking: controle `vrijheidRegeldruk` bij `m-opkoop-leefbaarheid`, mediaan -1 (run 1 en 3: -1, run 2: +1). Schrappen haalt die min weg. Andere maatregelen hebben daar mediaan 0.
- "Dat zijn inschattingen": de scores lopen van -2 tot +2 en zijn geen meting in de eenheid van een indicator. Het woord percentiel staat niet in de publiekstekst. De uitsplitsing zelf is de mediane achterstand, geen nieuwe meting.

## totstandkoming

- Kader goedgekeurd: `kader.json`, subthema `koopmarkt-starters`, `status` goedgekeurd.
- Inventaris goedgekeurd: `inventaris.json`, `status` goedgekeurd.
- Dossier goedgekeurd: `dossier.json`, `status` goedgekeurd.
- Drie rondes en een spiegelronde: `dossier.json`, `scoringen`, `run.nummer` 1, 2 en 3 met `soort` normaal, en `run.nummer` S met `soort` spiegel. "Gewone" staat niet in de publiekstekst.
