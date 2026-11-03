# Herkomst publiekstekst koopmarkt-starters

Elk getal en elke feitelijke uitspraak in `publiek.json` wijst naar een veld. Bedragen in miljarden en percentages met één decimaal zijn afrondingen van het brongetal. Die afronding staat hier bij het getal. Partijnamen uit de bronbestanden staan niet in de publiekstekst. Ids kunnen een herkomstcode bevatten. Die code staat niet in de publiekstekst.

Bronnen, tenzij een regel een ander bestand noemt: `onderzoek/wonen/kader.json` (subthema `koopmarkt-starters`), `onderzoek/wonen/koopmarkt-starters/dossier.json`, `inventaris.json` en `ijkpunt.json`, `onderzoek/wonen/signalering.json`, en `lib/data/publicatie/wonen-koopmarkt-starters.json` (hierna `publicatie`).

## vraag, situatie, kernzin

- Vraag: onderwerp uit `kader.json`, subthema `koopmarkt-starters`, veld `naam`, plus de vervanging van de renteaftrek in `publicatie`, `wijzigingen` id `m-hra-4-volt`, veld `vervangt` = `m-hra-huidig`.
- 61,0 procent, 2025, 20 tot 29 jaar, onder 60 procent van het doorsnee inkomen, woonlasten boven 40 procent: subdoel `overbelasting-jong-laag`, velden `huidig.waarde` 61.0, `huidig.jaar` 2025, `eenheid` en `indicator`. Doorsnee is daar de mediaan. Boven 40 procent: `toelichting` ("de staart boven 40%").
- Ongunstige kant: hetzelfde subdoel, `richting` = `lager-beter`, en `toelichting` (Nederland 61,0 ligt boven `schaal.p90` 59.68, de getoonde score is daardoor 0). Zelfde stand in `publicatie`, subdoel `overbelasting-jong-laag`, veld `nu` = 0. Het getal 59,68 en de score 0 staan niet in de publiekstekst.
- Wie vooruitgaat en wie inlevert: `publicatie`, `breedte.perGroep`. `huur-met-huurtoeslag` netto 2, `eigenaar-bewoner` netto -2.

## watWeMeten

- Twee cijfers tellen mee: `overbelasting-jong-laag` met `rol` verdeling, en `prijs-inkomen` met `rol` doel. Overige subdoelen in dit subthema hebben `rol` context, vrijheid of kosten.
- 61,0 procent, 2025, leeftijd, inkomensgrens en 40 procent: dezelfde velden als bij situatie.
- Lager is de gunstige kant, geen streefgetal: `richting` = `lager-beter`, `politiekDoel` null, bij beide meetellende subdoelen.
- Index 135,28, jaar 2024, 2015 = 100: subdoel `prijs-inkomen`, `huidig.waarde` 135.28, `huidig.jaar` 2024, `eenheid` "index, 2015=100". 135,28 is de index, geen percentage en geen bedrag, en is daarom niet afgerond op één decimaal.
- Inkomen 2024 voorlopig: `huidig.aanvullend`, citaat bij bron `WON-1119` in hetzelfde subdoel.
- Geen landelijk cijfer voor het aandeel verkochte woningen dat iemand met alleen een hypotheek kan betalen: subdoel `toegang-koopstarter`, `huidig.waarde` null, `rol` context, `schaal` null, `toelichting` (geen landelijk totaal, H11.22). Daardoor wegen maatregelen die vooral die toegang raken minder volledig mee: het subdoel telt niet mee (`rol` context) terwijl `prijs-inkomen` wel meetelt.

## watMensenErvaren

Alleen problemen waarvan `koppeling.subthema` gelijk is aan `koopmarkt-starters`. Dat is alleen P-07.

- P-07, woningonderzoek 2024, hoge prijzen als belangrijkste belemmering: `signalering.json`, `omschrijving`. Geen aantal mensen: `omvang` null.
- De prijsindex telt mee en dekt alleen koop, terwijl de zin over huur en koop gaat en wie nog geen woning heeft er niet volledig in zit: `koppeling.toelichting` bij P-07, subdoel `prijs-inkomen`.

## watHetKabinetDoet

Bron, tenzij anders genoemd: `inventaris.json`, `huidigBeleid.omschrijving`, peildatum `2026-10-31`. Dezelfde bedragen staan in `dossier.json`, veld `instrument`.

- Fiscale behandeling blijft ongewijzigd. Geen partijnaam overgenomen uit die zin.
- Renteaftrek, 37,56 procent in 2026 en 38,16 procent in 2027, afgerond tot ongeveer 37,6 en 38,2 procent: `dossier.json` maatregel `m-hra-huidig`, `instrument`. Doelgroep eigenaar-bewoners met een hypotheek.
- Ongeveer 12,1 miljard euro in 2027: dezelfde `omvang`, 12.123 miljoen euro, afgerond op één decimaal in miljarden.
- Bijtelling over de woningwaarde, ongeveer 3,4 miljard euro in 2027: `m-ewf-huidig`, `instrument`. Brongetal 3.412 miljoen euro. Het tarief 0,35 procent heeft twee decimalen en staat daarom niet in de publiekstekst.
- Aflopende aftrek 297 miljoen euro in 2027, wettelijk tot 2048: `m-hillen-rest`, `instrument.omvang` en `looptijd`.
- Startersvrijstelling 18 tot 35 jaar, woning tot 555.000 euro, 804 miljoen euro in 2027: `m-startersvrijstelling`, `instrument`.
- 2 procent voor andere kopers die zelf gaan wonen, ongeveer 5,3 miljard euro in 2027, derving tegenover het algemene tarief: `m-ovb-2`, `instrument.omvang`. Brongetal 5.279 miljoen euro.
- Fonds, nieuwbouw onder de marktprijs, koopstarters met een middeninkomen, 100 miljoen euro extra van 2028 tot en met 2034: `m-nfbk`, `instrument`. De jaarspreiding staat niet in de publiekstekst.
- Ongeveer 70 gemeenten, verhuur in de eerste jaren na aankoop: `m-opkoop-leefbaarheid`, `instrument.omvang`, en `m-opkoop-lokaal`, `instrument`.
- Versmalling tot leefbaarheid en wijken: `m-opkoop-leefbaarheid`, `instrument`, en `inventaris.json`, `huidigBeleid.bronnen` citaat over gebieden waar de leefbaarheid onder druk staat.

## maatregelen

Instrument, doelgroep en omvang: `dossier.json`, veld `instrument`, gelijk aan `publicatie`, `wijzigingen`. Afbouw van tien jaar alleen waar `publicatie` veld `afbouwJaren` gelijk is aan 10. Vervanging: `vervangt`.

- `m-hra-4-volt`: `actie` toevoegen, `vervangt` `m-hra-huidig`, `afbouwJaren` null. Instrument: afschaffen in vier jaar. Doelgroep eigenaar-bewoners met een hypotheek. Omvang 16,0 miljard euro in 2030 en 14,0 miljard euro structureel. Bijtelling blijft: `m-ewf-huidig` zit in `inventaris.json`, `huidigBeleid.maatregelIds`, en niet in `publicatie`, `wijzigingen`.
- `m-erfpacht-aftrek`: schrappen, `afbouwJaren` 10. Doelgroep en instrument zoals in de tekst. Begrotingsbedrag 39 miljoen euro in 2027.
- `m-financieringskosten-aftrek`: schrappen, `afbouwJaren` null. De tekst noemt daarom geen afbouw. Begrotingsbedrag 769 miljoen euro in 2027. Doelgroep eigenaar-bewoners met een hypotheek.
- `m-hillen-rest`: schrappen, `afbouwJaren` 10. Wettelijk pad tot 2048: `instrument.looptijd` en `afbouw.reden`. Begrotingsbedrag 297 miljoen euro in 2027. Bijtelling blijft: zie `m-ewf-huidig` hierboven.
- `m-hra-huidig`: schrappen, `afbouwJaren` null. Tarieven en ongeveer 12,1 miljard euro: dezelfde afronding als bij het kabinet. Vervanging door het einde in vier jaar: `m-hra-4-volt`, veld `vervangt`.
- `m-opkoop-leefbaarheid`: schrappen, `afbouwJaren` null. Ongeveer 70, leefbaarheid, onderbouwing per wijk: `instrument`. Gemeentelijke regeling blijft: `m-opkoop-lokaal` zit in `huidigBeleid.maatregelIds` en niet in `publicatie`, `wijzigingen`.
- `m-ovb-2`: schrappen, `afbouwJaren` null. 2 procent, doelgroep, ongeveer 5,3 miljard euro als derving: `instrument.omvang`, brongetal 5.279 miljoen. Jonge kopers zijn de vrijstelling van `m-startersvrijstelling`.
- `m-ovb-terugkoop`: schrappen, `afbouwJaren` null. 41 miljoen euro in 2027. Voorwaarden niet nader beschreven en niet de vrijstelling voor starters: `instrument.omvang`.
- `m-restschuld-renteaftrek`: schrappen, `afbouwJaren` 10. Doelgroep voormalige eigenaar-bewoners met een restschuld. Begrotingsbedrag 3 miljoen euro in 2027.
- `m-startersvrijstelling`: schrappen, `afbouwJaren` null. 18 tot 35 jaar, 555.000 euro, niet eerder gebruikt, zelf wonen, 804 miljoen euro in 2027: `instrument`.

## afwijking

Alleen `m-ovb-2`, omdat alleen daar `ijkpunt.overeenstemming` gelijk is aan `nee`. Tekst uit `publicatie`, `wijzigingen` id `m-ovb-2`, `ijkpunt.toelichting`, en hetzelfde veld in `ijkpunt.json`.

- Planbureaus rekenen afschaffen of verlagen van de overdrachtsbelasting.
- In dit voorstel stopt het tarief van 2 procent voor bewoners.
- Doorrekening 2020: belasting op woningen afgeschaft, huizenprijzen in 2025 2,4 procent hoger.
- Geen geraadpleegde bron beveelt aan het lage tarief voor bewoners te schrappen.

## wieMerktIets

- Richting per hoofdgroep: `publicatie`, `breedte.perGroep`, zoals bij de kernzin. Overige hoofdgroepen netto 0.
- Aantallen, afgerond: `publicatie`, `groepen`, `aantalPersonen`. Huur met huurtoeslag 2.443.800, ongeveer 2,4 miljoen. Eigenaar-bewoners 11.341.200, ongeveer 11,3 miljoen. Huur zonder huurtoeslag 3.722.300, ongeveer 3,7 miljoen. Instellingen 289.000, ongeveer 290 duizend. Dakloos 33.000, ongeveer 33 duizend. Overig 113.642, ongeveer 110 duizend.
- Geen aparte groep starters: `publicatie`, `groepen`, geen id voor starters. Wie koopt valt onder `eigenaar-bewoner` en levert dus mee in (netto -2).
- Renteaftrek in vier jaar en vrijstelling tot 555.000 euro: instrumenten van `m-hra-4-volt` en `m-startersvrijstelling`.
- Tien jaar bij weinig schuld, erfpacht en restschuld: `afbouwJaren` 10 bij `m-hillen-rest`, `m-erfpacht-aftrek` en `m-restschuld-renteaftrek`.
- Verhuurders ongeveer 380 duizend: `publicatie`, groep `particuliere-verhuurders`, `aantalPersonen` 375.890. Zij kunnen ook bij de eigenaren horen: de naam van `eigenaar-bewoner` noemt particuliere verhuurders die zelf in een koopwoning wonen, en `extraGroepen` bevat hen. Achteruit bij het schrappen van de versmalling: `wijzigingen` id `m-opkoop-leefbaarheid`, `actie` schrappen, groep `particuliere-verhuurders` netto 1. Schrappen draait dat teken om.

## kosten

- Overdrachten tellen niet als kosten voor de samenleving: de begrotingsbedragen staan in `budgettair` of `instrument.omvang`, de kosten voor de samenleving in `kosten`. Bij de fiscale posten is `kosten.waarde` vaak 0.
- Ongeveer 1 miljoen euro per jaar bij de vierjarige afschaffing: `m-hra-4-volt`, `kosten.waarde` 1, `kostenStatus` geschat.
- Ongeveer 10 miljoen bij de huidige renteaftrek: `m-hra-huidig`, `kosten.waarde` 10, geschat.
- Ongeveer 2 miljoen bij het 2-procenttarief: `m-ovb-2`, `kosten.waarde` 2, geschat.
- Ongeveer 1 miljoen bij de opkoopversmalling: `m-opkoop-leefbaarheid`, `kosten.waarde` 1, geschat.
- Nul bij de andere geschrapte posten: `kosten.waarde` 0 en `kostenStatus` geschat bij `m-erfpacht-aftrek`, `m-financieringskosten-aftrek`, `m-hillen-rest`, `m-ovb-terugkoop`, `m-restschuld-renteaftrek` en `m-startersvrijstelling`.
- 16,0 miljard euro in 2030 en 14,0 miljard euro structureel: `m-hra-4-volt`, `instrument.omvang`.
- Niet teruggesluisd als lagere inkomstenbelasting of als een basisinkomen: `dossier.json`, `m-hra-4-volt`, `dekking.omschrijving`. Het basisinkomen is geen maatregel in deze inventaris.
- Fiscale posten die stoppen staan al op de begroting: `dekking.omschrijving` "De post staat in de begroting 2027" en `dekking.eigen` true bij die geschrapte fiscale maatregelen. De opkoopversmalling hoort daar niet bij (`dekking.eigen` false) en de zin noemt haar niet.

## zekerheid

- 1,1 procent in 2025, eigenaren met een hypotheek, woonlasten boven 40 procent: subdoel `overbelasting-eigenaren-hypotheek`, `huidig.waarde` 1.1, `huidig.jaar` 2025. Telt niet mee: `rol` context.
- Minder renteaftrek verhoogt dat cijfer: dezelfde `toelichting` ("Minder hypotheekrenteaftrek verhoogt de rate").
- Administratieve lasten niet gemeten: subdoel `administratieve-lasten-hypotheek`, `huidig.waarde` null, `huidig.toelichting`.
- Vergelijking van 2 november 2026, status concept: `ijkpunt.json`, `peildatum` 2026-11-02, `status` concept.
- Berekening van 3 november 2026: `publicatie`, veld `peildatum` 2026-11-03.
- Vierjarige variant nog niet meegenomen en zelf niet naast de planbureaus gelegd: `ijkpunt.json` heeft geen maatregel `m-hra-4-volt`. De toelichting bij `m-hra-huidig` beschrijft nog een voorstel waarin niets is toegevoegd.
- Ouderenproduct en Nationale Hypotheek Garantie, onbekende kosten, blijven staan: `dossier.json`, `kostenStatus` onbekend en lijst `kostenOnbekend` bij `m-doorstroomhypotheek` en `m-nhg`. Beide zitten in `inventaris.json`, `huidigBeleid.maatregelIds`, en niet in `publicatie`, `wijzigingen`. Of een andere keuze beter was als de kosten bekend waren, staat nergens als uitkomst. Dat is de open zin in de publiekstekst.

## totstandkoming

- Kader goedgekeurd: `kader.json`, subthema `koopmarkt-starters`, `status` goedgekeurd.
- Inventaris goedgekeurd: `inventaris.json`, `status` goedgekeurd.
- Dossier goedgekeurd: `dossier.json`, `status` goedgekeurd.
- Drie gewone rondes en een spiegelronde: `dossier.json`, `scoringen`, `run.nummer` 1, 2 en 3 met `soort` normaal, en `run.nummer` S met `soort` spiegel.
