# Toetsrapport kader Zorg, versie 2

Datum: 2026-11-27. Toetser: pc-toetser.

## Reikwijdte

Getoetst zijn `onderzoek/zorg/kader.json` versie 2, `kader.md`, `bronnen.json` en de goedgekeurde `verkenning.json`. Toetskader: methodiek 4.1, 4.2, hoofdstuk 9, 8.9 en H11.17, H11.20-34, H11.47, H11.48, H11.50 en H11.51, plus lessen 1 tot en met 33 uit `.claude/agents/pc-onderzoeker.md`. De aangeleverde bronscriptuitkomst meldt 143 verwijzingen in kader.json en signalering.json in orde.

Ik controleerde per subthema doel, verdeling, context, richting, schaal, basislijn, kennislacunes en klaarheid voor inventaris. Ik opende handmatig bronnen voor de Eurostat-reeksen ZRG-001, ZRG-005, ZRG-035, ZRG-036 en ZRG-044, de CBS-tabel ZRG-012, het Eurostat-product over vermijdbare sterfte, de RIVM-telling ZRG-039, het ZN-rapport ZRG-041, het SCP-rapport ZRG-040, de WHO-pagina ZRG-043, de Rijksoverheidspagina ZRG-009 en het kerncijfer ZRG-038. De claims over 2025-toegang, roken in het eerste inkomenskwintiel, sterfte, ggz-wachtplekken, mantelzorgbelasting, Wlz-wachtenden, eigen risico en onverzekerden worden gedragen; de populaties en beperkingen zijn in de toelichting grotendeels benoemd.

## Oordeel

**Gedeeltelijk goedgekeurd.** Vier subthema's kunnen door naar een inventaris. `ggz` en `preventie` blijven afgekeurd tot de twee blokkerende punten zijn hersteld. Het kader zelf krijgt `status: goedgekeurd`, omdat minstens één subthema is goedgekeurd.

| Subthema | Oordeel | Klaar voor inventaris | Reden |
|---|---|---|---|
| `toegankelijkheid-wachttijden` | **goedgekeurd** | ja | Uitkomstdoelen zijn toegang, niet gezondheid; totale populatie staat als context naast de verdelingsindicatoren. `verzekeringsplicht` meet de uitkomst onverzekerd zijn, maar de richting van de plicht is omstreden en het item blijft daarom context. |
| `kosten-eigen-risico` | **goedgekeurd** | ja | De hoogte van het eigen risico is een beleidsinstrument; de uitkomst zorg niet krijgen omdat die te duur is, wordt afzonderlijk gemeten. De totale TXP-cel blijft context en voorkomt dubbeltelling met de laagste inkomensgroep. |
| `ggz` | **afgekeurd** | nee | De ankerschaal houdt geen rekening met de bovenkant van de 2035-band. Zie blocker 1. |
| `ouderenzorg` | **goedgekeurd** | ja | Wlz-wachten en ernstige mantelzorgbelasting zijn uitkomsten; de leveringsvorm is een beleidskeuze met omstreden richting en staat terecht als context. De meetbeperkingen en ontbrekende inkomensreeks zijn benoemd. |
| `preventie` | **afgekeurd** | nee | Voor vermijdbare sterfte is de gekozen richting niet onderbouwd met de vereiste bron voor die richting. Zie blocker 2. |

## Blokkerende punten

1. **`kader.json`, `subthemas[ggz].subdoelen[wachtenden-ggz].schaal.p90`; route: onderzoeker.** De schaal heeft p90 206.816, maar de bovenkant van de basislijnband voor 2035 is 288.328. H11.50 verlangt dat de slechte ankerwaarde rekening houdt met de historische uiterste waarde en de bovenkant van de basislijn in 2030 en 2035; de huidige schaal ondervangt dus niet de vastgelegde onzekerheidsband en kan de 2035-score en pakketkeuze zichtbaar veranderen.

2. **`kader.json`, `subthemas[preventie].subdoelen[vermijdbare-sterfte].richtingOnderbouwing`; route: onderzoeker.** De richting `lager-beter` verwijst naar ZRG-032 met alleen het Eurostat-datasetlabel, niet naar een bronpassage die de richting zelf draagt. H11.25 sluit een definitie of datasetnaam als richtingsonderbouwing uit; markering als context of een passende, vastgelegde consensusbron kan de meegetelde uitkomst en dus de pakketkeuze veranderen.

## Niet-blokkerende herstelpunten

1. `kader.md`, ouderenzorg: de ZN-wachtlijst bevat grotendeels voorkeurssituaties. De rapportage meldt dat 95% overbruggingszorg heeft en 93% op een voorkeursaanbieder wacht. Dat is al als beperking vermeld; houd bij de inventaris en scoring scherp onderscheid tussen een wachtregistratie en onvervulde zorgbehoefte.
2. `kader.md`, preventie en `signalering.json` P-11: het brede CBS-signaal noemt zowel overgewicht als roken en alcoholgebruik, terwijl de directe kaderkoppeling alleen dagelijkse rokers meet. Maak in de volgende stap expliciet dat overgewicht en alcohol alleen indirect via vermijdbare sterfte worden afgedekt, of leg voor de overige aspecten een kennislacune vast. Dit punt blokkeert niet zelfstandig binnen deze toets.
3. De bron voor ernstige mantelzorgbelasting meet de schaal en de richting is inhoudelijk verdedigbaar; de toelichting kan de SCP-passage over ondersteuning om overbelasting te voorkomen explicieter aan de richtingskeuze koppelen.

## Groepssom

De negen leeftijdsgroepen tellen op tot 17.511.700. Met 289.000 institutionele bewoners en de restgroep van 142.242 is de som 17.942.942, gelijk aan `totaalPersonen`. De restgroep is 0,79% van de bevolking en blijft onder de 5%-grens. De groepen zijn onderling sluitend in de aangeleverde indeling.

## Interpretatie van instrumenten en uitkomsten

- `hoogte-eigen-risico` meet het bedrag van een beleidsinstrument, niet het effect ervan. De uitkomst financiële zorgmijding staat als `onvervuld-te-duur-laag-inkomen`; het premie- en remgeldaspect is als kennislacune/context en via maatschappelijke kosten en effecten vermeld. Deze keuze is overtuigend onderbouwd.
- `verzekeringsplicht` is de naam van de beleidsregel, maar de indicator telt onverzekerde personen. Dat is een uitkomstmaat, niet de plicht zelf. De gekozen contextrol is verdedigbaar omdat de normatieve vraag of de plicht moet bestaan omstreden is en de teller onverzekerden onderschat.
- `leveringsvorm` meet waar zorg wordt geleverd (instelling of thuis), dus de gekozen vorm van het middel. De uitkomsten staan apart in Wlz-wachten en mantelzorgbelasting. Omdat geen van beide leveringsvormen als algemeen beter is vastgesteld, is `context` passend.

## Wat niet is gecontroleerd

Geen inventarissen, scoringsruns, maatregelen, kosten, kwadranten, pakketten of berekende effecten getoetst. Geen onafhankelijke herberekening van alle EU-percentielen of van de CBS-armoedecijfers per leeftijdsgroep. Het bronscript is niet opnieuw gedraaid; de aangeleverde uitkomst is gebruikt.
