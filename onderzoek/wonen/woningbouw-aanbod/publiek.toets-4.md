# Toets publiekstekst woningbouw en aanbod, ronde 4 (hertoets met beperkte reikwijdte)

Deze toets is gedaan door Claude Sonnet (onafhankelijke pc-toetser, hertoets volgens H11.48).

Datum: 2026-11-09. Getoetst: de wijziging in `publiek.json` ten opzichte van ronde 3 (`git diff HEAD`), met alleen de blokkerende punten en herstelpunten uit `publiek.toets-3.md` en de nieuwe of gewijzigde zinnen. Bronnen: `proef-woningbouw.json` (publicatiedata van de berekening van 9 november 2026), `inventaris.json`, `dossier.json` (drie normale runs en de spiegelrun) en `resultaat.json`. Er is geen berekening gedraaid en geen externe bron geopend. De overige velden zijn niet getoetst (eerder goedgekeurd).

## Oordeel: **goedgekeurd**

Beide blokkerende punten uit ronde 3 zijn in alle genoemde velden verwerkt. De gewijzigde zinnen bevatten geen nieuwe feitelijke fout. Wat overblijft zijn herstelpunten zonder nieuwe ronde.

## Blokkerende punten

Geen.

## Controle 1: blokkerende punten van ronde 3

1. **Doel bij `m-grondwaardebelasting`: verwerkt.** De zin "Het idee is dat stilliggende bouwgrond duurder wordt om aan te houden" is weg. Nieuw: "Het Centraal Planbureau (CPB) schrijft dat een belasting op grond de grondprijs kan verlagen. Of bouwen daardoor aantrekkelijker wordt, is niet gemeten; het effect op het tekort is klein en een aanname." Dat klopt met run 2 (CPB, par. 3.4: grondbelasting kan de prijs van grond en onrendabele toppen verminderen; klasse klein, indicatief) en met run 1 (effect op de nieuwbouw niet doorgerekend) en run 3 (aanname). Er staat geen oogmerk meer dat de bron niet noemt.
2. **"verplichte mix" en "de eis": verwerkt in alle velden.** `kernzin` ("het streven naar twee derde betaalbaar in nieuwe regioafspraken"), naam en tekst van `m-betaalmix` ("Geen streven naar twee derde betaalbaar in nieuwe regioafspraken", "vervalt het streven"), `wieMerktIets[0]`, `kosten[0]`, `totstandkoming` en `watHetKabinetDoet[1]` ("het streven naar twee derde betaalbaar eruit"). De zin "Gemeenten en bouwers kiezen de mix zelf" is weg. Er staat nergens meer "verplichte mix" of "de eis" bij de mix; "verplicht" staat nog bij natuurinclusief bouwen, en dat draagt het dossier (incidentie: verplichte natuurinclusieve maatregelen).

## Controle 2: herstelpunten van ronde 3

1. Woningtekort in `kosten[2]`: verwerkt. "Per saldo iets meer dan het huidige beleid, maar niet aantoonbaar" klopt met `aiVoorstel` tegen `huidigBeleid` (p50 29,0 tegen 23,2) en `verschilAantoonbaar` false. De zin "heffen elkaar op" is weg.
2. Het miljard in `kosten[2]`: verwerkt. "0,33 procentpunt (ongeveer 27.000 woningen)" klopt met run 1 (0,33 in 2035, 0,33 maal 83.450 is 27.500). Runs 2 en 3 geven "klasse klein" zonder aantal in het effect; "niet in een aantal uitgedrukt" klopt voor die twee. De spiegelrun geeft 0,18 (zie herstelpunt 1 hieronder).
3. Eigenaar-bewoners in `wieMerktIets[0]`: grotendeels verwerkt. De grondbelasting wordt nu beperkt tot "eigenaren van grond met een waarde vanaf 1 miljoen euro", zodat 11,3 miljoen mensen niet lijken te betalen. Klopt met runs 2 en 3 ("eigenaren van dure percelen betalen") en met natuurinclusief (meerkosten bij de koper van nieuwbouw).
4. Begrotingseffect en reserve in `kosten[0]` en `kosten[1]`: verwerkt. 183 euro per huishouden (band 129 tot 237) en 1,5 miljard (1.000 + 501 + 74 min 25 min 15 = 1.535) kloppen. "Ongeveer 1 miljard per jaar uit de grondbelasting, telt niet als besparing" klopt met `budgettair` -975 en kosten 25. "Het miljard komt uit een reserve bij Financiën" klopt met `dossier.json` (overboeking van de Aanvullende Post, Ontwerpbegroting 2027) en "keuze van de methode" met de beleidsscore.
5. Afkortingen en periode in `m-hef-stikstof-1mol`, `m-grondwaardebelasting` en `afwijking`: verwerkt. EIB, CPB en IBO zijn uitgeschreven (CPB staat in `m-grondwaardebelasting` voluit met afkorting; `afwijking` schrijft "interdepartementaal beleidsonderzoek" uit). "23.000 extra vergunningen in 2025 tot en met 2030" klopt met tabel 4.1.
6. Meetlat in `zekerheid[0]`: niet volledig verwerkt (zie herstelpunt 2 hieronder). De uitleg is wel verbeterd en klopt: overlap 0,4 bij de variant P25-P75, dus "meer dan de helft andere wijzigingen".

## Controle 3: nieuwe zinnen, feitelijk gecontroleerd

- `kosten[0]`: 183 euro, 1,5 miljard, "ongeveer 500 miljoen, onzeker" (501, band 250 tot 1.600), 74 miljoen stikstof, kleine kosten voor registratie (25, band 10 tot 50) en natuurinclusief (15): juist.
- `kosten[2]`: stikstof 0,2 tot 0,5 procentpunt in 2035 (runs 0,20, 0,53, 0,395; spiegelrun 0,28) en 16.000 tot 44.000 woningen (0,2 maal 83.450 is 16.700; 0,53 maal 83.450 is 44.200): juist, "aanname" klopt (`aanname` true, vergunningen omgerekend naar woningen).
- `kosten[3]`: 6 punten kosten (5,6) en 12 punten bijeffecten (11,6), meetcijfers 0: juist. Richting (houdbaarheid begroting, regeldruk) klopt met de neveneffecten D8 en D5 in run 1.
- `m-grondwaardebelasting`: ongeveer 1 miljard per jaar (budgettair -975, band -990 tot -950), uitvoeringskosten 10 tot 50 miljoen door splitsing van grond en opstal in de WOZ-waarde (dossier): juist.
- `m-hef-stikstof-1mol`: voortoets tot 1 mol, 23.000 extra vergunningen, 74 miljoen in 2030 (110 min 36), Raad van State juridisch risico: juist.
- `m-betaalmix`: 30 procent sociale huur, 25 procent betaalbare koop, 500 miljoen bovenop wat het miljard en de locaties al dekken (band 250 miljoen tot 1,6 miljard): juist.
- `wieMerktIets`: geen groep vooruit (`breedte.positief` 0, negatief 0,98); eigenaar-bewoners -2, huurders -1 (samen 2.443.800 + 3.722.300, "ongeveer 6,2 miljoen"), dakloze mensen -1 (kwetsbaar, niet sterk achteruit), particuliere verhuurders -1 (grond, natuur), instellingen en overigen 0: juist. "Zij gaan er niet sterk op achteruit, en dat is de grens die de methode stelt": juist.
- `zekerheid`: 31 van 62 maatregelen met een aantal in run 1 en 6 tot 11 in de andere twee; geen aantal voor de mix in de drie runs; 11 van 62 maatregelen zonder schatbaar volume; "Niet robuust" (`robuust` false door de schaalvariant): juist.
- `totstandkoming`, `afwijking`, `watHetKabinetDoet[1]`: 62 maatregelen, 27 opnieuw onderzocht, twee toegevoegd, vier omgekeerd gecodeerde maatregelen in de spiegelrun, vier van de vijf wijzigingen nog zonder vergelijking met planbureaus (ijkpunt null): juist. De wet over regie blijft staan en `m-wet-regie` zit niet meer in de wijzigingen.
- Geen em dash, geen partijnaam, geen verwijzing naar tokens of crypto. `publiek.json` is geldig JSON.

## Herstelpunten (zonder nieuwe ronde, H11.48), naar invloed

1. `kosten[2]`, "Het miljard schrappen kost in één beoordeling 0,33 procentpunt ... in de andere is het effect klein": de spiegelrun geeft ook een getal (0,18) en run 2 noemt "klein" als ongeveer 0,1 procentpunt. Dat past binnen de zin, maar "ongeveer 0,2 tot 0,3 procentpunt in de beoordelingen die er een getal voor geven" is nauwkeuriger.
2. `zekerheid[0]`: "het middelste deel van de landen" is nog vaag; de variant is P25-P75 in plaats van P10-P90. Schrijf "de middelste helft in plaats van de middelste 80 procent".
3. `kosten[2]`, eerste zin: "daalt het tekort ... iets meer dan met het huidige beleid" noemt geen getal. Eventueel toevoegen: "ongeveer 0,3 procentpunt in de middens".
4. `m-betaalmix.tekst`: "vervalt ook het tekort aan geld voor de projecten" leest dubbelzinnig. Schrijf "vervalt ook het geld om projecten rond te krijgen die door die mix niet rondkomen".
5. `wieMerktIets[0]` zegt "hogere bouwkosten door natuurinclusief bouwen"; de bron is het dossier (meerkosten bij koper en bouwer, geen eigen meting). "Dit zijn inschattingen" staat in alinea 2 en dekt dat.

## Eindoordeel

**Goedgekeurd.** Geen blokkerende punten. De herstelpunten hierboven mogen zonder nieuwe ronde worden verwerkt.
