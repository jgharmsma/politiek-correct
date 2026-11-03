# Herkomst publiekstekst koopmarkt-starters

Elk getal en elke feitelijke uitspraak in `publiek.json` wijst naar een veld. Afrondingen staan als ongeveer in de publiekstekst. Partijnamen uit de bronbestanden zijn weggelaten. Ids kunnen een herkomstcode bevatten. Die code staat niet in de publiekstekst.

## vraag, situatie, kernzin

- Vraag: onderwerp uit `onderzoek/wonen/kader.json`, subthema `koopmarkt-starters`, veld `naam`, plus de vervanging van de renteaftrek in `lib/data/publicatie/wonen-koopmarkt-starters.json`, `wijzigingen` id `m-hra-4-volt`, veld `vervangt` = `m-hra-huidig`.
- 61,0 procent, 2025, leeftijd 20 tot 29, onder 60 procent van het doorsnee inkomen: `kader.json` subdoel `overbelasting-jong-laag`, velden `huidig.waarde` 61.0, `huidig.jaar` 2025, `eenheid`. Doorsnee is daar de mediaan.
- Boven 40 procent: `kader.json`, hetzelfde subdoel, `toelichting` ("de staart boven 40%").
- Richting lager is de gunstige kant: hetzelfde subdoel, `richting` = `lager-beter`. Geen streefgetal: `politiekDoel` null.
- Index 135,28, jaar 2024, 2015 = 100: subdoel `prijs-inkomen`, `huidig.waarde` 135.28, `huidig.jaar` 2024, `eenheid`. Richting `lager-beter`. `politiekDoel` null.
- Inkomen 2024 voorlopig: `huidig.aanvullend` citaat bij bron `WON-1119` in hetzelfde subdoel.
- Wie vooruitgaat en wie inlevert: `lib/data/publicatie/wonen-koopmarkt-starters.json`, `breedte.perGroep`. `huur-met-huurtoeslag` netto 2, `eigenaar-bewoner` netto -2, overige hoofdgroepen 0. Dezelfde waarden in `onderzoek/wonen/koopmarkt-starters/resultaat.json`, `breedte.perGroep`.

## watWeMeten

- Eurostat en de definitie van het jongerencijfer: `kader.json`, `overbelasting-jong-laag`, `indicator` en `huidig.bron`.
- Vergelijking nu op 0: `publicatie`, `subdoelen` id `overbelasting-jong-laag`, veld `nu` = 0.
- 59,68 procent als hoge kant van de EU-cijfers 2025: `kader.json`, hetzelfde subdoel, `schaal.p90` 59.68, `schaal.jaar` 2025, `schaal.basis` eu27.
- Prijsindex nu ongeveer 0,58: `publicatie`, subdoel `prijs-inkomen`, `nu` 0.5805916505391425, afgerond.
- Reeks 2011-2024 en 135,49: `kader.json`, `prijs-inkomen`, `schaal.bron.vindplaats` ("Schaal over 14 jaar, 2011-2024") en `schaal.p90` 135.49. Geen EU-schaal: dezelfde vindplaats, `KL-WON-1103` in die tekst, en `toelichting`.
- Basislijn jongeren: `kader.json`, `overbelasting-jong-laag`, `basislijn`. 2030 en 2035 waarde 61.0. Laag 54.5 en 48.1. Hoog 61.0.
- Basislijn prijsindex: `prijs-inkomen`, `basislijn`. Midden 146.23 in 2030 en 2035. Laag 135.28. Hoog 177.71 in 2030 en 213.06 in 2035. Het midden stopt op het hoogste punt in het venster: `basislijn.bron.vindplaats`.
- Geen nieuw percentage of nieuwe index voor het voorstel: `publicatie` en `resultaat.json` geven voor deze subdoelen alleen schaalpunten (`nu`, `huidigBeleid`, `aiVoorstel`), geen nieuwe waarde in de eenheid van de indicator.
- Jongeren, midden ongeveer 4,2 en 2,7: `publicatie`, `subdoelen` id `overbelasting-jong-laag`, `huidigBeleid.p50` 4.2392254870360775 en `aiVoorstel.p50` 2.673517694411811.
- Banden ongeveer 0,3 tot 9,7 en 0 tot ongeveer 8,3: dezelfde records, `huidigBeleid.p10` 0.3479097405314475, `p90` 9.73468852072002, `aiVoorstel.p10` 0, `p90` 8.340977140263531.
- Prijsindex midden 0 en gunstige kant ongeveer 13,8: subdoel `prijs-inkomen`, `huidigBeleid` p10/p50/p90 alle 0, `aiVoorstel.p50` 0, `aiVoorstel.p90` 13.766358529252395.
- Totaaluitkomst boven huidig beleid, zonder het getal te herhalen: `resultaat.json`, `verschilAantoonbaar` true. De beleidsscore zelf staat niet in de publiekstekst.
- Geen landelijk cijfer toegang: `kader.json`, subdoel `toegang-koopstarter`, `huidig.waarde` null, `huidig.bron.vindplaats`.
- 60.000 euro, ongeveer 1,5 keer modaal, 38 naar 10 procent, G40 56 naar 13, elders 51 naar 9, 2020 en 2025, eerste halfjaar: `kader.json`, `toegang-koopstarter`, `richtingOnderbouwing.aanvullend` citaten en `toelichting`.
- Die aandelen tellen niet mee: `rol` context, `schaal` null, `toelichting` (H11.22, H11.30).
- Bijna 42 procent en 27 procent, eerste halfjaar, geen exact slotpercentage: subdoel `aandeel-starters`, `richtingOnderbouwing.aanvullend` en `huidig.bron.vindplaats`. `huidig.waarde` null. `richting` null. `toelichting`: hoger aandeel is niet vastgesteld als beter en kan door minder aankopen van doorstromers komen.
- Geen aparte startersgroep: `publicatie`, `groepen`. Geen id voor starters. Thuiswonenden in het huishouden: `kader.json`, `overbelasting-jong-laag`, `toelichting`.
- 1,1 procent in 2025, eigen woning met hypotheek: subdoel `overbelasting-eigenaren-hypotheek`, `huidig.waarde` 1.1, `huidig.jaar` 2025. Telt niet mee: `rol` context.
- 1,02 procent lage kant EU 2025: hetzelfde subdoel, `schaal.p10` 1.02, `schaal.jaar` 2025.
- Rente na belastingvoordeel, aflossing niet genoemd: `richtingOnderbouwing.toelichting` en `aanvullend`. Minder aftrek verhoogt de rate: `toelichting`.
- Administratieve lasten onbekend: subdoel `administratieve-lasten-hypotheek`, `huidig.waarde` null, `huidig.toelichting`. `rol` vrijheid. Geen schaal.
- 37,56 procent in 2026 en grens 78.426 euro: subdoel `hypotheekrenteaftrek`, `huidig.waarde` 37.56, `huidig.jaar` 2026, `huidig.bron.vindplaats`. `richting` null, `rol` context.
- 13.900 en 265.800 euro, verhouding 0,052, 1 januari 2024, 25 tot 35 tegen 65-plus: subdoel `vermogensverhouding-leeftijd`, `huidig.waarde` 0.052, `huidig.jaar` 2024, `huidig.bron` citaten 13.9 en 265.8 in eenheid 1.000 euro. `richting` null, `rol` context.

## watMensenErvaren

Alleen klasse `breed` uit `onderzoek/wonen/signalering.json`, veld `problemen`. Koppeling en de zin waarom iets hier niet meetelt: veld `koppeling`.

- P-01: `omschrijving` en `omvang.waarde` 30. `koppeling.subthema` woningbouw-aanbod. Telt daar niet als scorecijfer: `koppeling.toelichting`.
- P-02: 4,6 procent, 213.000, 2 procent, 100.000 per jaar, 89.400, 2034, uit `omschrijving`. `omvang.waarde` 4.6. Koppeling woningtekort bij woningbouw-aanbod.
- P-06: 28 maanden in de lopende tekst, 29 in de figuurkop, negen maanden private huur, uit `omschrijving`. `omvang.waarde` 28. Koppeling dakloosheid-sociale-huur. Telt niet mee: `koppeling.toelichting`.
- P-07: `omschrijving`. `omvang` null, daarom geen aantal mensen. Koppeling `prijs-inkomen` bij koopmarkt-starters. De zin dekt huur en koop, en één koopindex dekt het niet: `koppeling.toelichting`. Markthuur telt mee bij betaalbaarheid-huur: dezelfde toelichting.
- P-10: 29,9 procent, 2025, onder 60 procent van het doorsnee inkomen, boven 40 procent: `omschrijving` en `omvang.waarde` 29.9. Koppeling betaalbaarheid-huur. Niet het jongerencijfer van 61,0: dat staat bij het kader, subdoel `overbelasting-jong-laag`.
- P-11: 39,5 procent, 2025: `omschrijving` en `omvang.waarde` 39.5. Segment niet vastgelegd: `omschrijving`. Koppeling betaalbaarheid-huur.
- P-12: 21,3 procent, 503 duizend, 6 procent, 967 en 1.295 euro, 2025: `omschrijving`. `omvang.waarde` 21.3. Niet optellen: `koppeling.toelichting`. Subthema verduurzaming.
- P-13: een kwart en bijna de helft: `omschrijving`. `omvang` null. Citaat over koop niet aaneengesloten: `omschrijving`. Telt niet mee: `koppeling.toelichting`.
- P-14: 33 duizend, 1 januari 2024, 18 tot 65 jaar: `omschrijving` en `omvang.waarde` 33000. Subthema dakloosheid. In de koopuitkomst op nul: `publicatie`, `breedte.perGroep`, groep `dak-en-thuisloos` netto 0.
- P-19: 2,4 procent Maastricht, 6,4 procent Den Haag, 19 van 31 regio's boven 4 procent, krimp tot 2041: `omschrijving`. Telt niet apart mee: `koppeling.toelichting`.
- P-24: één op de vijf, 15 procent in 2021, 14, 29 en 31 procent: `omschrijving`. `omvang.waarde` 20. Telt niet mee: `koppeling.toelichting`.
- P-26: 7, 26 en 66 procent, som 99, ongeveer een derde: `omschrijving`. `omvang.waarde` 7. Niet alleen kopers, telt niet mee: `koppeling.toelichting`.

## watHetKabinetDoet

Bron, tenzij anders genoemd: `onderzoek/wonen/koopmarkt-starters/inventaris.json`, `huidigBeleid.omschrijving`, peildatum `2026-10-31`. Dezelfde bedragen staan in `dossier.json`, veld `instrument` van de genoemde maatregel.

- Coalitieakkoord laat de fiscale behandeling ongewijzigd. Geen partijnaam overgenomen uit die zin.
- Renteaftrek, 37,56 procent in 2026, 38,16 procent in 2027, 12.123 miljoen in 2027: ook `dossier.json` maatregel `m-hra-huidig`, `instrument`.
- 769, 39 en 3 miljoen zitten niet in dat bedrag: dezelfde omschrijving en de instrumenten van `m-financieringskosten-aftrek`, `m-erfpacht-aftrek` en `m-restschuld-renteaftrek`.
- Bijtelling 0,35 procent, opbrengst 3.412 miljoen in 2027: `m-ewf-huidig`, `instrument`.
- Aflopende aftrek 297 miljoen in 2027, tot 2048: `m-hillen-rest`, `instrument` en `afbouw.reden`.
- Startersvrijstelling 18 tot 35 jaar, 555.000 euro, 804 miljoen: `m-startersvrijstelling`, `instrument`. Voorwaarden ook in `kader.json`, subdoel `startersvrijstelling`, `omschrijving`.
- 2 procent, 5.279 miljoen, derving tegenover het algemene tarief: `m-ovb-2`, `instrument.omvang`.
- 8 procent op de peildatum, 7 procent per 1 januari 2027 voor wie niet zelf gaat wonen: `inventaris.json`, `huidigBeleid.omschrijving`, en `m-ovb-naar-7`, `instrument`.
- Terugkoop 41 miljoen, voorwaarden niet beschreven, niet de startersvrijstelling: `m-ovb-terugkoop`, `instrument`.
- Fonds, koopstarters met middeninkomen, nieuwbouw onder de marktprijs: `m-nfbk`, `instrument`.
- 100 miljoen over 2028-2034, 25 miljoen in 2029 en 2030, daarna 20, 15, 10 en 5, verschuiving 12,5 miljoen van 2029 naar 2028: `m-nfbk`, `instrument.omvang` (daar heet de verschuiving kasschuif).
- 164 miljoen, ongeveer 3.900 woningen, 64 miljoen resteert, niet bij de 25 opgeteld, 100 miljoen is dezelfde reeks: dezelfde `omvang`.
- Revolverend, terugvloeiing 2030-2032: `instrument.omvang` en `looptijd`.
- Leennormen 2026 laten iets meer lenen. Zonder loonstijging daalt de leenruimte: `m-leennormen`, `instrument.omvang`.
- NHG 470.000 in 2026, 500.000 in 2027, premie 0,4 procent, 20.000 euro extra bij label E, F of G vanaf 2027, niet verplicht: `m-nhg`, `instrument`.
- Opkoopbescherming sinds 2022, ongeveer 70 gemeenten: `m-opkoop-lokaal`, `instrument`.
- Aangekondigde beperking tot leefbaarheid, onderbouwing per wijk, verkende WOZ-grens op het gemeentelijk gemiddelde, consultatie eind 2026: `m-opkoop-leefbaarheid`, `instrument`.
- Doorstroomproduct zonder vorm, premie of budget: `m-doorstroomhypotheek`, `instrument`. Kosten onbekend: `kostenStatus` onbekend. Blijft staan: `resultaat.json`, `voorstel.maatregelIds` bevat `m-doorstroomhypotheek`, en `waarschuwingen` noemt kosten onbekend. Hetzelfde voor `m-nhg`.

## maatregelen

Instrument, doelgroep en omvang: `dossier.json`, veld `instrument`, gelijk aan `publicatie`, `wijzigingen`. Groepsrichting: `publicatie`, `wijzigingen[].groepen` en `laagsteInkomens`. Bij `actie` schrappen draait de publiekstekst het teken om, omdat de score de maatregel zelf waardeert en het voorstel haar stopt. Vervanging en tien jaar: `vervangt` en `afbouwJaren` in `publicatie`, en `resultaat.json`, `voorstel.afgebouwd` en `voorstel.toegevoegd`.

- `m-hra-4-volt`: `actie` toevoegen, `vervangt` `m-hra-huidig`, `afbouwJaren` null. Instrument: afschaffen in vier jaar. Doelgroep eigenaar-bewoners met hypotheek. Omvang 16,0 miljard in 2030 en 14,0 miljard structureel, eigen post, niet salderen met forfait of woningwaarde. `looptijd` vier jaar tot nul. Groep `eigenaar-bewoner` netto -2, overige groepen 0, `laagsteInkomens` 0. Kosten 1, laag 0,5, hoog 3, `kostenStatus` geschat. `ijkpunt` null. Dekking: compensatie via lagere inkomstenbelasting en een basisinkomen, basisinkomen niet in deze inventaris: `dossier.json`, `dekking.omschrijving`.
- `m-erfpacht-aftrek`: schrappen, `afbouwJaren` 10. Reden: `dossier.json`, `afbouw.reden`. Budget 39 miljoen in 2027. Kosten 0, geschat. Alle groepen 0. IJkpunt `overeenstemming` onbekend, `toelichting`: geen apart oordeel over deze post alleen.
- `m-financieringskosten-aftrek`: schrappen, `afbouwJaren` null. Budget 769 miljoen in 2027. Kosten 0, geschat. `eigenaar-bewoner` netto 1, `laagsteInkomens` -1. IJkpunt onbekend. Circa 2 miljard gaat over de bredere stimulans: `ijkpunt.toelichting` van deze maatregel in `publicatie`.
- `m-hillen-rest`: schrappen, `afbouwJaren` 10. Wettelijk pad tot 2048 en sneller afbouwen: `afbouw.reden`. Bedragen 297, 339 en 382 miljoen: `instrument.omvang`. Kosten 0, geschat. `eigenaar-bewoner` netto 1. Groepsuitkomst is de eindstand: methodiek H11.55, en de scores in `publicatie` zijn niet met de afbouw gewogen. Bijtelling blijft: `resultaat.json`, `voorstel.maatregelIds` bevat `m-ewf-huidig`. 1,8 procent lagere prijzen in 2021 en aanzienlijk stijgende netto woonlasten: `ijkpunt.toelichting`. Die tekst gaat over een pad van vier jaar vanaf 2018, niet over deze tien jaar. Overeenstemming gemengd. Geen bron voor precies deze combinatie: dezelfde toelichting.
- `m-hra-huidig`: schrappen, `vervangt` null, `afbouwJaren` null, terwijl `dossier.json` wel `afbouw.reden` heeft. De variant telt als de verandering en de huidige maatregel geldt als geschrapt: `dossier.json` veld `vervangt` bij `m-hra-4-volt`, en `resultaat.json` `voorstel.toegevoegd` en `geschrapt`. Tarieven en 12.123 miljoen: `instrument`. Groepen: eigenaar-bewoner 2, beide huurgroepen -1, `laagsteInkomens` -1. Kosten 10, laag 5, hoog 25, geschat. IJkpunt gemengd. De toelichting zegt nog dat er geen afbouwpad is en dat niets is toegevoegd. Dat wijkt af van `resultaat.json`. Kleinere steun en een geleidelijker tempo, vaak samen met het forfait: dezelfde `ijkpunt.toelichting`, alleen de richting, niet de verouderde zin over het ontbrekende pad.
- `m-opkoop-leefbaarheid`: schrappen, `afbouwJaren` null. Ongeveer 70, leefbaarheid, WOZ-grens, consultatie eind 2026: `instrument`. Gemeentelijke regeling blijft: `m-opkoop-lokaal` zit in `voorstel.maatregelIds`. Kosten 1, laag 0,5, hoog 4, geschat. Zelfde band bij `budgettair`. Dekking niet volledig, `dekking.eigen` false. Groepen: eigenaar-bewoner -1, particuliere-verhuurders 1. IJkpunt onbekend, en de toelichting zegt dat bronnen de versmalling zelf niet beoordelen.
- `m-ovb-2`: schrappen, `afbouwJaren` null. 2 procent, doelgroep, 5.279 miljoen als derving: `instrument`. Kosten 2, laag 1, hoog 6, geschat. Groepen: eigenaar-bewoner 2, huur-met-huurtoeslag -1, `laagsteInkomens` -1. Geen percentage voor bewoners na het schrappen: niet in `instrument` of `ijkpunt`. Algemeen tarief en blijven van 8 naar 7: `ijkpunt.toelichting`.
- `m-ovb-terugkoop`: schrappen, `afbouwJaren` null. 41 miljoen, voorwaarden niet beschreven: `instrument`. Kosten 0, geschat. Alle groepen 0. IJkpunt onbekend.
- `m-restschuld-renteaftrek`: schrappen, `afbouwJaren` 10. Reden lopende lening: `afbouw.reden`. 3 miljoen in 2027. Kosten 0, geschat. Alle groepen 0. Geen bron voor prijzen of starters, en restschuld in een ouder rapport is een ander begrip: `ijkpunt.toelichting`.
- `m-startersvrijstelling`: schrappen, `afbouwJaren` null. 18 tot 35, 555.000, 804 miljoen: `instrument`. Kosten 0, geschat. Groepen: eigenaar-bewoner 1, huur-met-huurtoeslag -1, `laagsteInkomens` -1. Evaluatie, doeltreffendheid van de hele scheiding, indicatieve aanwijzing, hoger inkomen, 2 procent extra betalingsruimte, geen bewijs in de eigen prijsanalyse, geen bron voor schrappen in één keer, overeenstemming gemengd: `ijkpunt.toelichting`. Fiscale doelgroep ongelijk aan eerste koop: `kader.json`, subdoel `startersvrijstelling`, `omschrijving`.

## afwijking

Alleen `m-ovb-2`, omdat alleen daar `ijkpunt.overeenstemming` gelijk is aan `nee`. Tekst uit `publicatie`, `wijzigingen` id `m-ovb-2`, `ijkpunt.toelichting`, en hetzelfde veld in `onderzoek/wonen/koopmarkt-starters/ijkpunt.json`.

- Planbureaus rekenen afschaffen of verlagen, niet een hoger tarief voor bewoners.
- 2016: belasting op bestaande woningen in één keer af.
- 2020: prijzen in 2025 2,4 procent hoger. Doelmatigheid daalt 0,1 procent bbp zolang andere subsidies blijven. Zonder die subsidies zou afschaffen doelmatiger zijn.
- Dit voorstel schrapt de renteaftrek wel en zet de overdrachtsbelasting niet op nul.
- Geen bron beveelt het schrappen van het lage tarief aan.
- Positie van doorstromers ongewijzigd.

## wieMerktIets

- Aantallen: `publicatie`, `groepen`, `aantalPersonen`. Eigenaar-bewoner 11341200, huur-met-huurtoeslag 2443800, huur-zonder-huurtoeslag 3722300, institutioneel 289000, dak-en-thuisloos 33000, overig-particulier 113642, particuliere-verhuurders 375890.
- Richting per hoofdgroep: `breedte.perGroep`, hierboven. Zwaarste stap: netto -2 is de laagste waarde in die lijst. De tekst zegt niet dat de losse maatregelen tot een getal onder -2 zijn opgeteld. Dat totaal staat niet in de bestanden.
- Huurders zonder toeslag en de vervanging: `m-hra-4-volt` heeft voor `huur-zonder-huurtoeslag` netto 0. `m-hra-huidig` blijft in de berekening naast de variant, zie `resultaat.json`: de variant staat in `toegevoegd` en de huidige aftrek in `geschrapt`, met `afbouwJaren` null.
- Wie welke regeling verliest: doelgroepen in de instrumenten, gecombineerd met `afbouwJaren` 10 of null, zoals bij de maatregelen.
- Eindstand versus afbouw van het budget: `afbouwJaren` en de bedragen in `instrument.omvang`. Een gewogen eurobedrag voor 2030 en 2035 van alleen die drie posten staat niet apart in `resultaat.json`.
- Particuliere verhuurders apart: `publicatie`, `extraGroepen`. Overlap met eigenaar-bewoners: `groepen` naam van `eigenaar-bewoner` noemt particuliere verhuurders die zelf in een koopwoning wonen. `kwetsbaar` true. Richting: alleen `m-opkoop-leefbaarheid` wijkt af van 0, netto 1 voor hen en -1 voor eigenaar-bewoners. Schrappen draait dat om. `m-opkoop-lokaal` blijft in het voorstel.
- Geen apart totaal voor de laagste inkomens: `resultaat.json` heeft geen veld met een opgetelde inkomensscore. Per maatregel: `laagsteInkomens` -1 bij `m-financieringskosten-aftrek`, `m-ovb-2` en `m-startersvrijstelling`, en 0 bij `m-hra-4-volt`.
- Geen startersgroep: `groepen`, zie boven.
- Compensatie niet doorgerekend: `dossier.json`, `m-hra-4-volt`, `dekking.omschrijving`.

## kosten

- Overdrachten tellen niet als maatschappelijke kosten: de bedragen staan in `budgettair`, de maatschappelijke kosten in `kosten`. Bij de meeste fiscale posten is `kosten.waarde` 0 en `kostenStatus` geschat.
- 1 miljoen (0,5 tot 3): `m-hra-4-volt`, `kosten`.
- 10 miljoen (5 tot 25): `m-hra-huidig`, `kosten`.
- 2 miljoen (1 tot 6): `m-ovb-2`, `kosten`.
- 1 miljoen (0,5 tot 4): `m-opkoop-leefbaarheid`, `kosten`.
- Overige geschrapte maatregelen: `kosten.waarde` 0, `kostenStatus` geschat.
- Kosten per huishouden niet herhaald: `resultaat.json`, `kostenPerHuishouden`. De tekst noemt het veld niet met een getal.
- 16,0 en 14,0 miljard: `m-hra-4-volt`, `instrument.omvang`.
- Jaargemiddelde 14.999 miljoen: `budgettair.waarde` -14999. Het minteken is de opbrengst voor de schatkist, in lijn met de omvang die een opbrengst noemt.
- 12.123 miljoen niet optellen of aftrekken: `m-hra-huidig`, `instrument.omvang`, ander jaar en andere boeking dan 16,0 en 14,0.
- Niet wegstreept tegen bijtelling of woningwaarde: `m-hra-4-volt`, `instrument.omvang`. Bijtelling blijft in `voorstel.maatregelIds`.
- 39, 769, 297, 3, 804, 5.279 en 41 miljoen, en wel of geen `afbouwJaren`: de instrumenten en `publicatie`, zoals bij de maatregelen. 2048: `m-hillen-rest`, `afbouw.reden`.
- Geen apart eurobedrag voor het restant in 2030 en 2035: niet aanwezig in `resultaat.json` naast `afgebouwd` (alleen id en jaren 10).
- Basisinkomen niet in de maatregelen: `dekking` van `m-hra-4-volt`.
- Geschrapte posten staan al op de begroting, geen nieuwe dekking: `dekking.omschrijving` van die maatregelen, `eigen` true, behalve de opkoopversmalling.
- Opkoopversmalling: `dekking.eigen` false, omschrijving noemt de twee standaardroutes, hogere lasten naar draagkracht of lagere uitgaven. Het voorstel schrapt de maatregel: `actie` schrappen.

## zekerheid

- Geen direct gemeten of bronafgeleid effect zonder aanname op de twee meetellende cijfers: `resultaat.json`, `bewijs.aandeelGekwantificeerd` 0. Het label zelf staat niet in de publiekstekst. Per maatregel staan de soorten in `publicatie`, `wijzigingen[].effecten`. Voor `overbelasting-jong-laag` en `prijs-inkomen` bij `m-hra-4-volt` zijn de soorten aannames.
- Tweede doorrekening blijft boven huidig beleid: `resultaat.json`, `controle.voorzichtig` 21.91087946721509 en `controle.verwacht` 27.188758180558978, beide positief. De punten staan niet in de publiekstekst.
- Zonder het jongerencijfer hetzelfde voorstel: `gevoeligheid` variant `zonder subdoel overbelasting-jong-laag`, `overlap` 1, `beter` true. De lijst `voorstel` is gelijk aan `voorstel.maatregelIds`.
- Smallere vergelijking: `resultaat.json`, `gevoeligheid`, variant met de naam `schaal P25-P75`. `beter` true, `overlap` 0.75, dus driekwart. De lijst bevat `m-restschuld-renteaftrek` en `m-hra-4-volt`, en bevat niet `m-opkoop-lokaal` en niet `m-ovb-naar-7`.
- Zonder prijsindex: variant `zonder subdoel prijs-inkomen`, `overlap` 0.35714285714285715, afgerond tot ongeveer 36 procent, `beter` true. De lijst bevat geen `m-hra-4-volt` en geen `m-hra-huidig`. Wel `m-ewf-ja21`, `m-startersvrijstelling`, `m-financieringskosten-aftrek`, `m-erfpacht-aftrek` en `m-restschuld-renteaftrek`.
- Ander bijtellingstarief: `dossier.json`, `m-ewf-ja21`, `instrument`. 0 procent tot 500.000 euro, 1 procent daarboven, 47,5 procent, grens niet geïndexeerd. Opbrengst 0,1 miljard in 2030 en 5,4 miljard structureel, en ook budgetneutraal genoemd: `instrument.omvang`.
- Toegang, startersaandeel, 1,1 procent en onbekende administratieve lasten: dezelfde kader- en publicatievelden als in watWeMeten. Daardoor weegt het nadeel van minder aftrek op dat 1,1-procentcijfer niet mee: `rol` context.
- IJkpunt 2 november 2026, status concept: `ijkpunt.json`, `peildatum` en `status`. Berekening 3 november 2026: `resultaat.json`, `berekend` 2026-11-03T08:17:49.381Z. Verouderde zin zonder afbouwpad: `ijkpunt.json`, maatregel `m-hra-huidig`, `toelichting`. Geen record voor `m-hra-4-volt` in `ijkpunt.json`. Hillen-tempo: toelichting bij `m-hillen-rest`. Alleen `m-ovb-2` heeft `overeenstemming` nee.
- Onbekende kosten, blijven staan: `resultaat.json`, `waarschuwingen`, en `dossier.json`, `kostenStatus` onbekend bij `m-doorstroomhypotheek` en `m-nhg`. Beide zitten in `voorstel.maatregelIds`.

## totstandkoming

- Kader goedgekeurd: `kader.json`, subthema `koopmarkt-starters`, `status` goedgekeurd.
- Inventaris goedgekeurd, tweede ronde: `inventaris.json`, `status` goedgekeurd. Ronde 2: `inventaris.toets-2.md`, oordeel goedgekeurd. Ronde 1 keurde af: `inventaris.toets.md`.
- Dossier goedgekeurd, versie 2, derde ronde na twee afkeuringen: `dossier.json`, `status` goedgekeurd, `versie` 2. `dossier.toets-3.md` keurt goed. `dossier.toets.md` en `dossier.toets-2.md` keuren af.
- Drie gewone rondes en een spiegelronde: bestanden `scoring-1.json`, `scoring-2.json`, `scoring-3.json` en `scoring-spiegel.json`.
- Rekenmodel koos het pakket: `resultaat.json`, `voorstel`, `concept` false. Methodiek 1.11: `publicatie`, veld `methodiek`. Vervanging en afbouw: `voorstel.toegevoegd`, `geschrapt` en `afgebouwd`.
- IJkpunt ouder en concept: `ijkpunt.json`, `peildatum` 2026-11-02, `status` concept.
