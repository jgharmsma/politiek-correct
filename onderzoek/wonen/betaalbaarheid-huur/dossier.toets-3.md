# Dossiertoets pilotronde 3, laatste hersteltoets rekenmodel

Datum: 2026-10-31. Rol: onafhankelijke pc-toetser. Norm: methodiek v1.6, met name 6.2, H7 stap 5, H11.13, H11.34, H11.40 en H11.45; daarnaast bronarchitectuur en onderzoek/README.md.

Getoetst: de twee blokkerende modelpunten uit `dossier.toets-2.md`, de wijzigingen in `lib/rekenmodel/subthema.ts`, `types.ts` en de twee nieuwe regressietests in commit `b57a686f57cf95b93e1b8f72d09d0404f6753e80`, en het opnieuw berekende `resultaat.json`. Invoer: `onderzoek/wonen/kader.json` versie 3 en `dossier.json` versie 3, inclusief de drie normale scoringsruns en de spiegelrun. Een gerichte `git diff HEAD^ HEAD` bevestigt dat kader, dossier en de vier losse scoringsruns bij dit modelherstel niet zijn gewijzigd. De inhoudelijke bronbeoordeling en de geaccepteerde bronnencontrole uit toets 2 blijven daarom van toepassing; er is geen nieuwe externe bronnencontrole geclaimd.

## Oordeel: **goedgekeurd**

Beide blokkerende punten zijn hersteld. De extra kwetsbare groep wordt beschermd zonder dubbele bevolking in de breedte. De overlapcorrectie rekent per gedeeld uitkomstdoel, zodat verschillende doelen niet onterecht worden gekort en tegengestelde doelen een gedeeld effect niet meer verbergen. Het resultaat is exact reproduceerbaar. In de onderzochte wijzigingen en het nieuwe voorstel is geen nieuwe blokkerende fout vastgesteld.

## Blokkerende punten

Geen.

## 1. Bescherming extra groepsindeling, H11.34

`beschermd` bevat nu de hoofdgroepen plus de groepen uit `groepsindeling.extraIndeling`. Voor deze groepen berekent het model de mediane groepseffecten over uitsluitend de normale runs. `redenVan` toetst hun netto pakketverandering, inclusief het omgekeerde effect van geschrapte maatregelen. Het actuele kader heeft `teltMeeVoorHardeRegel: true`; `particuliere-verhuurders` heeft `kwetsbaar: true` volgens de voorzorgsregel van het kader. De extra indeling wordt niet gebruikt voor `breedte.perGroep`, de bevolkingsnoemer of de aandelen positief/negatief/neutraal.

Het voorstel uit toets 2 is apart als `vastPakket` aan het huidige model aangeboden. Het wordt nu daadwerkelijk uitgesloten met reden `kwetsbare groep particuliere-verhuurders gaat er sterk op achteruit`. Dit bevestigt herstel van het concrete pilotprobleem, naast de nieuwe regressietest.

Aanvullende geheugenfixtures slagen voor: netto -1 toegestaan, netto -2 uitgesloten, twee minnen samen uitgesloten, schrappen van een bestaande ++ uitgesloten, een herstellend vangnet, een niet-kwetsbare extra groep, de mediaan van drie normale runs zonder invloed van de spiegel op de harde regel, en onafhankelijkheid van de breedte van de omvang van de extra groep. Ook zonder het optionele veld `teltMeeVoorHardeRegel` wordt de extra groep beschermd.

## 2. Overlap per uitkomstdoel, H11.45

`neven` bewaart de mediane scores nu per maatregel en uitkomstdoel. `nevenSom` past de hoogste geregistreerde paarfactor alleen toe wanneer beide maatregelen hetzelfde uitkomstdoel raken met hetzelfde teken. De kleinste getrokken bijdrage wordt dan naar rato verminderd. Pas daarna worden de bijdragen samengevoegd. De bestaande checks blijven via D7, D5 en D8 meetellen.

Zeven aanvullende geheugenfixtures vergelijken zowel P20 als P50 met een onafhankelijk opgestelde som per trekking, tolerantie `1e-10`: verschillende doelen, gedeeld positief doel, gedeeld negatief doel, tegengestelde tekens op hetzelfde doel, factor nul, een gedeeld doel naast unieke doelen, en het tegenvoorbeeld uit toets 2 met S31 en S10. Alle zeven slagen. Bij dat laatste geval blijft het gedeelde negatieve D5-effect zichtbaar ondanks het positieve D8-effect van S31. D4 en D7 zonder gedeeld doel blijven exact ongekort. De bestaande en nieuwe regressietests slagen eveneens.

## 3. Nieuwe pakketkeuze en harde regels

Het nieuwe voorstel voegt S04, S05, S34, S03, S09, S24 en S23 toe en schrapt S21, S30, S39 en S11. De overige huidige maatregelen blijven staan. Hieronder staan alle elf gecontroleerde mutatieclaims, teruggelezen uit de drie normale `dossier.scoringen[]` en gekoppeld via `sjabloon-sleutel.json`. De getallen zijn bijdragen aan de verandering ten opzichte van huidig beleid, dus bij schrappen is het teken omgekeerd.

| Mutatie | Particuliere verhuurders | Laagste inkomens |
|---|---:|---:|
| Toevoegen S04, normhuurtoeslag | 0 | 0 |
| Toevoegen S05, grens passend toewijzen hoger | 0 | -1 |
| Toevoegen S34, sociale huur inflatievolgend | 0 | +1 |
| Toevoegen S03, toeslag voor kamers | +1 | +1 |
| Toevoegen S09, WOZ-cap loslaten | +1 | -1 |
| Toevoegen S24, geen huurverhoging tot isolatie | -1 | +1 |
| Toevoegen S23, inkomensgrens sociale huur hoger | 0 | -1 |
| Schrappen S21, verplichte inkomensafhankelijke huurverhoging | 0 | 0 |
| Schrappen S30, overdrachtsbelasting naar 7% | -1 | 0 |
| Schrappen S39, vermogenstoets bij toewijzing | 0 | 0 |
| Schrappen S11, WWS-optimalisatie | -1 | +1 |
| **Som en begrensd netto** | **-1** | **+1** |

Dit is een controle van de rekenkundige vertaling van de bestaande claims, geen nieuwe meting van beleidseffecten. De onderliggende bron- en aannamebeoordeling staat in toets 2. Zo is de mediaan voor S03 bij verhuurders +1 uit -1/+1/+1; voor S39 bij lage inkomens is die 0 uit +1/0/0. Er ontbreekt bij geen van de 42 maatregelen in de drie normale runs een score voor een van de vier kwetsbare kadergroepen.

Alle beschermde groepen zijn opnieuw doorgerekend voor het hoofdvoorstel en de drie gevoeligheidsvarianten. Hieronder staan de begrensde nettoscores.

| Groep | Hoofdvoorstel | P25-P75 | Zonder lage-inkomensindicator | Zonder marktprijsindicator |
|---|---:|---:|---:|---:|
| Institutioneel | 0 | 0 | 0 | 0 |
| Dak- en thuisloos | 0 | 0 | -1 | +1 |
| Overig particulier | 0 | 0 | 0 | 0 |
| Particuliere verhuurders | -1 | -1 | -1 | -1 |
| Laagste inkomens | +1 | +2 | -1 | +2 |

Geen beschermde groep bereikt -2. Ook de afzonderlijke geheugenfixture voor de laagste inkomens laat -1 toe en sluit -2 uit. Voor het hoofdvoorstel en alle drie varianten zijn daarnaast de conflicten en de juridische meerderheidsregel gecontroleerd: geen conflict en geen nieuw toegevoegde maatregel die volgens die regel strijdig is met hoger recht.

De breedte gebruikt exact de zes hoofdgroepen met samen 17.942.942 personen: 34,3650% positief, 0% negatief en 65,6350% neutraal. De 375.890 particuliere verhuurders worden niet nogmaals meegeteld. Hun negatieve netto-effect van -1 blijft hierboven expliciet zichtbaar, ook al bevat de hoofdindeling geen negatieve nettogroep.

## 4. Reproductie en resultaat

`berekenSubthema(kader, dossier)` is rechtstreeks in het geheugen uitgevoerd, zonder bestanden te herschrijven. `node:assert/strict.deepEqual` bevestigt gelijkheid van het volledige modelresultaat met `resultaat.json`, inclusief voorstel, kandidaten, uitsluitingen, banden en gevoeligheid. Alleen de drie opslagvelden `berekend`, `kaderVersie` en `concept` zijn buiten de vergelijking gehouden. Instellingen: 1.000 iteraties, seed 20261030; 267 pakketten beoordeeld in de hoofdberekening.

- Beleidsscore: P50 80,4446, 80%-band 74,3060 tot 87,6631.
- Achterstand huidig beleid in pakketwaarde: P50 19,5554, band 12,3369 tot 25,6940.
- Onafhankelijke herhaling met seed 20268949: voorzichtige verbetering 14,8378, verwachte verbetering 19,1197. De toevalstreffercontrole blijft positief.
- Robuust volgens H11.43: alle drie varianten hebben `beter: true`; overlap 0,5, 0,5833 en 0,7692.
- Bewijskwaliteit: zwak, aandeel 0,191919. Volgens v1.6 hoort hierbij een voorlopige score met bewijslabel en uitleg; dit is geen grond voor afkeuring.

## Verbeterpunten, niet blokkerend

De verbeterpunten uit toets 2 blijven verbeterpunten en worden niet opnieuw als blokkade gebruikt. Het opgeslagen resultaat heeft nog `concept: true`, passend bij de afgekeurde dossierstatus tijdens die berekening. Na deze goedkeuring hoort de normale rekenstap de opslagmetadata te verversen. De numerieke berekening is hierboven exact gecontroleerd; `resultaat.json` wijzigen valt buiten deze toetsopdracht. Publiekstekst en publicatie zijn afzonderlijke vervolgstappen volgens H7.

## Uitgevoerde controles en afbakening

1. Gerichte lezing van de volledige toetsinstructie, methodiek v1.6, bronarchitectuur, onderzoeksformaat, toets 2, betrokken modelcode, tests en rekenscript. `git log` en `git show b57a686 -- lib/rekenmodel/subthema.ts lib/rekenmodel/types.ts lib/rekenmodel/rekenmodel.test.ts` gebruikt om de herstelwijziging af te bakenen.
2. `npm test`: **21 tests, 21 geslaagd, 0 mislukt**, inclusief de twee toegevoegde regressietests.
3. `node --import tsx -` met uitsluitend geheugenfixtures: **15 aanvullende gevallen, 15 geslaagd, 0 mislukt**. Acht gevallen rond groepsbescherming/inkomen en zeven rond overlap, zoals hierboven beschreven. Geen testbestand of modelcode gewijzigd.
4. `node --import tsx -` met het oude pakket uit `git show HEAD^:onderzoek/wonen/betaalbaarheid-huur/resultaat.json`: oude overtreding wordt door het huidige model uitgesloten.
5. `node --import tsx -` voor de volledige herberekening en onafhankelijke assertions op groepssommen, bevolkingsnoemer, breedte, kwetsbaarheidsregels, conflicten en juridische toelating in hoofdvoorstel en gevoeligheidsvarianten: geslaagd.

Alleen dit verslag en de bovenste status van `dossier.json` zijn gewijzigd. Geen build uitgevoerd voor deze verslag- en statuswijziging. Geen git-schrijfacties uitgevoerd conform de omgevingsinstructie; de runner legt de wijzigingen vast.

Oordeel: goedgekeurd.
Blokkerende punten: geen.
