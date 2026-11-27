# Dossiertoets 3 toegankelijkheid-wachttijden

Datum: 2026-11-27  
Getoetst: dossier versie 4, resultaat concept. Beperkte hertoets volgens H11.48 van het blokkerende punt uit dossiertoets 2.

## Reikwijdte

De vorige blokkade betrof indicatieve effecten zonder klasse in `scoring-2.json`. Alle 60 hebben nu een klasse of expliciet `"klasse": "geen"` zonder richting, met een reden. Vergelijking met de vorige versie laat alleen wijzigingen zien in klasse, richting, `richtingOnzeker` en toelichting van deze 60 effecten; de overige rungegevens zijn ongewijzigd. De voorcheck meldt 0 fouten en 398 signalen. De bronnencheck over `scoring-2.json` telt 1.593 verwijzingen: 1.551 ok, 26 citaten niet gevonden, 0 niet eenduidig, 0 zonder citaat, 0 onbekende ID's, 13 URL-fouten en 3 niet-leesbare pagina's.

## Oordeel

**Afgekeurd.** De ontbrekende klasse is formeel ingevuld, maar een expliciete nul in run 2 onderschat een effect op een maatregel die het resultaat daadwerkelijk kiest. Daardoor is de pakketkeuze nog niet controleerbaar volgens H11.57.

## Blokkerend punt

1. **`onderzoek/zorg/toegankelijkheid-wachttijden/scoring-2.json`, maatregel `S42` (`m-fvd-huisarts-tijd` in `dossier.json`), effect `treeknorm-polikliniek`, veld `klasse`: de keuze `geen` is onvoldoende onderbouwd. Route: onderzoeker, blinde herscoring van deze maatregel in alle runs.** De reden in run 2 beoordeelt alleen de kleinere investering in huisartsconsulttijd en laat het heropenen van regionale ziekenhuizen uit de maatregel buiten beschouwing. Run 1, run 3 en de spiegelrun kennen voor hetzelfde effect een klein positief effect toe, juist omdat heropening polikliniekslots toevoegt. Het gekozen AI-pakket bevat `m-fvd-huisarts-tijd` met een marge van 0,72; de expliciete nul is daarmee materieel, omdat een juiste beste schatting de pakketkeuze kan veranderen (H11.47b, H11.49, H11.57). Een ontbrekende bron voor een effect van minstens 0,86 procentpunt toont op zichzelf niet aan dat de verwachte werking onder die drempel ligt.

## Resultaat en overige controles

Het conceptresultaat kiest nog steeds `m-fvd-huisarts-tijd`; dezelfde pakketkeuze stond ook in het vorige resultaat. De klassewijzigingen hebben de rekenuitkomst niet veranderd, omdat de ontbrekende klassen eerder al als nul werden behandeld. De keuze voor dit voorstel blijft wel afhankelijk van effecten die in de runs uiteenlopen, waaronder het hierboven genoemde effect. De overige 59 effecten zijn binnen deze beperkte hertoets niet als nieuw blokkerend punt aangemerkt.

De voorchecksignalen zijn niet inhoudelijk opnieuw getoetst. De bronnencheckmeldingen zijn niet opnieuw per bron beoordeeld, omdat deze hertoets alleen het eerdere blokkerende punt en de daarvoor aangebrachte runwijzigingen bestrijkt; de aangeleverde totalen wijken niet af van de gedraaide controle.

## Niet gecontroleerd

Geen volledige nieuwe controle van dossier, kosten, bronclaims buiten `scoring-2.json`, kader of inventaris. De overige runs en het resultaat zijn niet opnieuw doorgerekend.
