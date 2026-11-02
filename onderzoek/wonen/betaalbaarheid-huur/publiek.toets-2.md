# Hersteltoets publiekstekst betaalbaarheid huur, ronde 2

Datum: 2026-10-31. Rol: onafhankelijke pc-toetser, controle 9. Norm: methodiek v1.6, 4.3, H7 stap 5, 8.6 en H10. Gelezen: `.claude/agents/pc-toetser.md`, methodiek, bronarchitectuur, onderzoek/README.md en `publiek.toets.md`.

Getoetst: `app/proef/wonen-betaalbaarheid-huur/page.tsx`, `scripts/publicatie.py` en `lib/data/publicatie/wonen-betaalbaarheid-huur.json` op commit `05ab2951ed`, tegen het actuele kader, dossier, resultaat en ijkpunt. De laatste commitdiff is gecontroleerd. De goedkeuring van het dossier blijft uitgangspunt; dit rapport beoordeelt de weergave ervan, zonder nieuw onderzoek naar de oorspronkelijke externe bronnen te claimen.

## Oordeel: **afgekeurd**

Alle zes blokkades uit ronde 1 zijn opgelost. De nieuwe publieksteksten bevatten echter drie wezenlijke omissies of verruimingen van het beschreven instrument. Die schenden controle 9 en H10: vereenvoudigen mag de doelgroep en beperkingen niet veranderen. Afkeuring betreft deze fouten, niet de eerlijk benoemde onzekerheid, geschatte kosten of ontbrekende toegangsmeting.

## Hercontrole blokkades 1 tot en met 6

| Punt ronde 1 | Uitkomst en bewijs |
|---|---|
| 1. Onjuiste CPB-conclusie | **Opgelost.** `AFWIJKING["m-woz-cap-loslaten"]`, regel 77, onderscheidt de CPB-beschrijving van een klein aantal geraakte woningen en iets meer huurtoeslag van het ontbreken van een berekende verbetering in de geraadpleegde bronnen. Dat volgt `ijkpunt.json`. |
| 2. Onjuist rekengewicht Raad van State | **Opgelost.** Regel 81 zegt: "Dat advies is geen effectstudie en wordt niet in het rekenmodel gebruikt." De verklaring verwijst vervolgens naar geschatte nadelige woonlasteffecten en extra regels. De normale vrijheid/regeldrukchecks zijn -1, 0 en -1, mediaan -1. |
| 3. Uitgesloten pakketten zouden beter scoren | **Opgelost.** De gerenderde zin is: "9 vooraf samengestelde pakketten vielen af omdat een kwetsbare groep er sterk op achteruit zou gaan." Alle negen redenen in `resultaat.uitgesloten` bevestigen dit. Geen claim over hun waardering meer. |
| 4. Werkelijke percentages en meetjaar ontbreken | **Opgelost.** De export neemt `huidig` over uit het kader. De render toont 29,9% en 39,5%, meetjaar 2025, en spreekt over mensen en huurders. De schaalpunten 52 en 0 staan daarnaast. Geen politiek doel verzonnen. |
| 5. Jargon op laag 2 | **Opgelost als taalblokkade.** Alle elf kaarten gebruiken `PUBLIEK`. In de render ontbreken "percentiel", "WOZ-cap", "WWS", "aftoppingsgrens", "liberalisatiegrens" en "budgetneutraal". De hoogste 25% is begrijpelijk omschreven. De inhoudelijke verliezen bij het vereenvoudigen staan hieronder afzonderlijk. |
| 6. Kosten bij schrappen verkeerd gelabeld | **Opgelost.** De drie kaarten tonen "Besparing door schrappen", met ongeveer 5, 12 en 2 miljoen euro per jaar, steeds "(geschat)". De vierde schrapping heeft nul kosten. De richting sluit aan bij het aftrekken van oorspronkelijke kosten in het model. |

## Blokkerende punten

1. **De normhuurkaart laat uitbreiding naar huurders boven de huurgrens weg.** Bestand: `page.tsx:29`, `PUBLIEK["m-huurtoeslag-normhuur"].tekst`.

   Exacte tekst: "De huurtoeslag hangt niet meer af van de huur die je echt betaalt, maar van een vaste standaardhuur min een eigen bijdrage die meegroeit met je inkomen. Wie goedkoper woont, houdt het verschil; wie duurder woont, betaalt het verschil zelf."

   `dossier.json`, `maatregelen[id=m-huurtoeslag-normhuur].instrument.doelgroep`, bevat uitdrukkelijk ook huurders met een huur boven de liberalisatiegrens. Dat onderdeel is nergens op de kaart zichtbaar. Alleen een andere berekeningswijze noemen laat een wezenlijke uitbreiding van de doelgroep weg. De afzonderlijke kaart over kamers dekt deze uitbreiding niet.

   Juiste versie: "De huurtoeslag hangt niet meer af van de huur die je echt betaalt, maar van een vaste standaardhuur min een eigen bijdrage die meegroeit met je inkomen. Ook huurders met een huur boven de grens voor de vrije sector kunnen in aanmerking komen. De bedragen verschillen per soort huishouden. Wie goedkoper woont, houdt het verschil; wie duurder woont, betaalt het verschil zelf."

2. **De vermogenstoets wordt breder en zonder de vastgelegde huurplafonds beschreven.** Bestand: `page.tsx:64-65`, `PUBLIEK["m-vermogenstoets-sociale-huur"]`.

   Exacte naam: "Vermogenstoets bij toewijzen van sociale huur".

   Exacte tekst: "Wie meer spaargeld of vermogen heeft dan ongeveer 119.000 euro (de grens voor stellen in 2026), betaalt een hogere aanvangshuur. Boven het dubbele, ongeveer 237.000 euro, krijg je geen sociale huurwoning meer."

   `dossier.json`, `maatregelen[id=m-vermogenstoets-sociale-huur].instrument`, beperkt de toets tot nieuwe toewijzingen van sociale corporatiewoningen aan huishoudens onder de inkomensgrens. De tekst maakt daarvan geen sociale huurwoning meer in het algemeen. Bovendien ontbreken de twee plafonds voor de hogere aanvangshuur: zowel de maximale huur volgens het puntenstelsel als de sociale huurprijsgrens. Dat zijn wezenlijke grenzen aan het instrument dat wordt geschrapt. Het dossier gebruikt dezelfde vermogensgrenzen voor een- en meerpersoonshuishoudens.

   Juiste naam: "Vermogenstoets bij een nieuwe sociale huurwoning van een corporatie".

   Juiste tekst: "Bij een nieuwe toewijzing door een corporatie krijgen huishoudens onder de inkomensgrens voor sociale huur ook een vermogenstoets. Tussen ongeveer 119.000 en 237.000 euro vermogen geldt een hogere beginhuur. Die mag niet hoger zijn dan de maximale huur volgens het puntenstelsel en ook niet hoger dan de grens voor sociale huur. Boven ongeveer 237.000 euro volgt geen toewijzing door de corporatie. Deze vermogensgrenzen gelden in de variant voor alle huishoudens en zijn gebaseerd op bedragen uit 2026."

3. **Bij de aanpassingen van het puntenstelsel verdwijnen de afbakening van de opslag en de specifieke monumentengroep.** Bestand: `page.tsx:69`, `PUBLIEK["m-wbh-optimalisatie"].tekst`.

   Exacte tekst: "Drie aanpassingen: een opslag op de maximale huur van dure woningen, geen aftrek meer voor een woning zonder buitenruimte, en meer punten voor kleine monumenten. Een voorbeeld: ongeveer 95 euro per maand meer maximale huur."

   `dossier.json`, `maatregelen[id=m-wbh-optimalisatie].instrument`, geeft de opslag uitsluitend bij begrenzing van de punten voor de woningwaarde. Daarbij blijft de woning gereguleerd. "Dure woningen" is een ruimere doelgroep en laat het verschil met de afzonderlijk voorgestelde afschaffing van dat plafond verdwijnen. De derde aanpassing betreft kleine **rijksmonumenten**, niet alle kleine monumenten. Het bedrag van 95 euro is wel correct als voorbeeld van extra maximale huur, niet als gemiddelde feitelijke huur.

   Juiste versie: "Drie aanpassingen: een opslag op de maximale huur van woningen waar de invloed van de woningwaarde op de huurpunten nu is begrensd, geen aftrek meer voor ontbrekende buitenruimte, en meer punten voor kleine monumenten die door het Rijk zijn beschermd. Bij de opslag blijft de woning onder de wettelijke huurprijsregels vallen. Een voorbeeld: ongeveer 95 euro per maand meer maximale huur."

## Verbeterpunten, niet blokkerend

- Vermeld bij de verplichte extra huurverhoging dat circa 177.000 huishoudens een telling uit 2024 is en dat de beoogde ingang 2028 is. De bedragen van 50 of 100 euro per maand en de maximale huur zijn juist.
- Maak bij de normhuur in de onderbouwing vindbaar dat de rekenbedragen en het begrotingssaldo uit 2021 stammen en niet naar 2026 zijn geïndexeerd. De vereenvoudigde kaart verzint nu geen actuele bedragen; de precieze parameters kunnen op laag 3 blijven.
- Schrijf bij de WOZ-afwijking desgewenst "een klein nadelig effect op de woonlasten" in plaats van "weinig effect". Alle drie normale runs schatten een nadelige richting. De huidige kaart benoemt de hogere maximale huur al, zodat dit geen verzwegen verlies is.
- Benoem bij de belastingafwijking expliciet dat het IBO de eerdere verlaging naar 8% beschrijft. De huidige slotzin dat 8% naar 7% niet apart is doorgerekend, voorkomt al dat een effectstudie van die specifieke stap wordt gesuggereerd.
- Maak de dossiers, berekening en toetsrapporten bereikbaar als laag 3. Dit blijft een verbeterpunt voor de proefpagina, zoals in ronde 1; geen nieuwe blokkade voor deze hersteltoets.

## Overige gecontroleerde claims

Alle elf publieksteksten zijn naast het volledige veld `instrument` gelegd, inclusief doelgroep, omvang en looptijd:

| Maatregel | Resultaat |
|---|---|
| Vaste standaardhuur voor huurtoeslag | Kernformule en verschil tussen goedkope en dure huur juist; doelgroep onvolledig, blokkade 1. |
| Hogere grens bij passend toewijzen | Verhoging van de grens met behoud van toewijzingsregels en ontbrekende omvang herkenbaar. Geen nieuw bedrag of effect verzonnen. |
| Inflatievolgende sociale huur | Jaarlijks maximum gelijk aan inflatie zonder opslag juist. |
| Huurtoeslag voor kamers | Uitbreiding naar woonruimte met gedeelde voorzieningen juist. |
| Woningwaarde volledig laten meetellen | Vervallen van de grens van 33% juist weergegeven als ongeveer een derde. |
| Isolatie vóór huurverhoging | Verplichte isolatie met tijdelijk nul huurverhoging juist; geen automatische huurverlaging of specifiek energielabel toegevoegd. |
| Hogere inkomensgrens sociale huur | Hoogste 25% uitgesloten op grond van inkomen, conform dossier. Geen garantie op daadwerkelijke woningtoewijzing. |
| Verplichte extra huurverhoging | Corporaties, hogere inkomens, jaarlijks 50/100 euro per maand en maximum juist. |
| Lagere aankoopbelasting beleggers | Doelgroep en tarief 8% naar 7% juist. Het kaartlabel "Schrappen" maakt de richting van het voorstel duidelijk. |
| Vermogenstoets | Afgeronde vermogensbedragen juist; toepassingsbereik en huurplafonds onvolledig, blokkade 2. |
| Drie aanpassingen puntenstelsel | Drie onderdelen en voorbeeldbedrag herkenbaar; afbakening onjuist/onvolledig, blokkade 3. |

De drie verklaringen in `AFWIJKING` sluiten aan op `ijkpunt.json` en de normale medianen:

- Loslaten plafond woningwaarde: vrijheid/regeldruk +1 uit +1/+1/+1. De nieuwe uitleg houdt bronbevinding en ontbrekend bewijs uiteen. De invloed van het gewicht van regels is als mogelijke afhankelijkheid geformuleerd, niet als uitgevoerde gevoeligheidsvariant.
- Belastingverlaging beleggers: houdbaarheid -1 uit -1/-1/-1. Budgettaire last 140 miljoen euro per jaar volgens het dossier. D4 is +1/ontbrekend/0, dus mediaan 0 volgens de modelregel. Geen mediane extra toegangswinst weggelaten. Het specifieke verschil 8% naar 7% is niet doorgerekend volgens het ijkpunt.
- Aanpassingen puntenstelsel: vrijheid/regeldruk -1 uit -1/0/-1, naast kleine negatieve woonlasteffecten. Het advies van 2026 is correct weergegeven als geen opmerkingen en advies het besluit te nemen. Het wordt niet als invoer van het rekenmodel gepresenteerd. Geen vermenging met het advies over de oorspronkelijke wet uit 2023.

Verder: alle 88 groeps- en laagste-inkomensmedianen in de export kloppen. Verhuurdersverlies blijft zichtbaar naast de hoofdindeling met 34% positief en 0% negatief. De begrotingsmutatie is 1.140 miljoen euro per jaar. De hoofdvelden voor beleidsscore, bewijs, kosten per huishouden, breedte, gevoeligheid en onafhankelijke controle zijn gelijk aan `resultaat.json`. De ongebruikte, onjuist gemengde effectgroottes `mediaan2030` zijn uit de export verwijderd.

## Uitgevoerde controles en afbakening

- `npm test`: **21 geslaagd, 0 mislukt**.
- `node --import tsx -`, met `react-dom/server.renderToStaticMarkup`: alle elf kaarten gerenderd; nieuwe percentages, meetjaar, uitsluitingszin, betekenis van 100 en besparingslabels met assertions gecontroleerd. Oude foutieve zinnen en genoemde jargonwoorden ontbreken.
- `node --import tsx -`, met `mediaan` uit `lib/rekenmodel/kans.ts`: **88 van 88** groeps-/inkomensmedianen gelijk; alle elf geëxporteerde instrumenten gelijk aan het dossier; precies drie afwijkingen en hun normale checkmedianen bevestigd.
- `python3 -`, met `runpy.run_path`, onderschepte schrijfaanroep naar `io.StringIO` en uitgeschakelde `mkdir`: volledige export inhoudelijk gelijk aan de opgeslagen publicatie. Actuele waarden en meetjaren gelijk aan het kader; hoofdvelden gelijk aan het resultaat; alle negen uitsluitingsredenen gecontroleerd. Geen bron- of publicatiebestand geschreven.

Alleen dit rapport toegevoegd. Geen code-, JSON-, status- of stappenplanwijzigingen. Geen build of deployment nodig voor dit toetsrapport. Geen git-schrijfacties conform de laatste omgevingsinstructie; de runner legt het bestand vast.

Oordeel: afgekeurd.
Blokkerende punten: drie, ontbrekende doelgroepuitbreiding normhuur, te brede vermogenstoets zonder huurplafonds en onvolledige afbakening van de aanpassingen in het puntenstelsel.
