# Hertoets dossier arbeidsongeschiktheid 3

Datum: 2026-11-27  
Getoetst: `dossier.json` versie 3 en `resultaat.json` (concept). Beperkte hertoets van het blokkerende punt uit `dossier.toets-2.md`, volgens methodiek H11.47, H11.48, H11.57, H11.60 en 4.4.

## Oordeel

**Goedgekeurd.** De eerdere blokkade is opgelost. De inventaris verantwoordt de vijf relaties afzonderlijk aan de hand van H11.60 en maakt duidelijk waarom alleen `m-ao-einduitkering` bij de vorige versie een onjuiste afhankelijkheid had: de 3.000 mln betreft uitkeringsoverdracht in `budgettair`, niet maatschappelijke kosten. De koppeling met `m-reintegratie-eerst` staat nu onder `dekking.vereist`.

De vier andere relaties zijn ook afzonderlijk beoordeeld. `m-iva-afschaffen-nieuw` betreft 602 mln aan overdracht en heeft 25 mln uitvoeringskosten; `m-taakherschikking` bevat eigen uitvoeringskosten van 40 mln; `m-voorschot-geen-terugvordering` betreft 400 mln overdracht met 25 mln kosten; `m-terugvaloptie` betreft 80 mln overdracht met 20 mln kosten. De inventaris onderbouwt per relatie waarom er geen maatschappelijke besparing in `kosten` zit die uitsluitend bestaat zolang de genoemde regeling in het pakket staat. Dat voldoet aan H11.60 en kostenbegrip 4.4.

## Blokkerende punten

Geen.

## Controle van het eerdere blokkerende punt

De verklaringen per relatie staan in `inventaris.md` en zijn verwerkt in de toelichtingen van de betrokken dossiermaatregelen. De verwijderde velden worden niet stilzwijgend weggelaten: hun afwezigheid volgt uit het onderscheid tussen maatschappelijke kosten en budgettaire overdrachten, of uit het feit dat het om eigen uitvoeringskosten gaat. De einduitkering is bovendien afhankelijk gemaakt van re-integratie via de bestaande dekkingsvoorwaarde, niet via een kostenrelatie.

## Controle resultaat.json

Vergelijking met de berekening bij dossier versie 2: alle inhoudelijke resultaatvelden zijn gelijk, waaronder voorstel, kosten per huishouden, achterstand, beleidsscore, uitsplitsing, varianten, marges, robuustheid en waarschuwingen. Alleen `berekend` is bijgewerkt naar de tijd van de nieuwe berekening. De actuele resultaatwijziging bestaat dus uitsluitend uit de nieuwe berekentijdstempel; de uitkomst is niet door andere dossierwijzigingen verschoven.

## Reikwijdte

Geen nieuwe brede rondgang uitgevoerd. De mechanische voorcheck was voor deze ronde al gemeld met 0 fouten en 179 signalen; die is niet opnieuw gedraaid.
