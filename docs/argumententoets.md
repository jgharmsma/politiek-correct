# Publieke argumententoets

Ondergeschikt aan `docs/methodiek.md` (5.6, 8.10, H11.62, v1.15). Dit document beschrijft de software. Het verandert geen scoregewicht.

## Plaats in de bestaande keten

Er is geen tweede onderzoekssysteem. De keten schrijft hypotheses. Een score ontstaat alleen als het bestaande dossier, de blinde scoring en `lib/rekenmodel/` daarna opnieuw draaien.

| Stap | Waar | Wat het wel en niet doet |
|---|---|---|
| 1. Signaleren | nog niet aangesloten | Adapter gereserveerd. Geen live monitoring in v1.15. |
| 2. Bronnen | `lib/argumenten/bronnen.ts` | Handmatig en met toestemming. Automatisch uitlezen en een niet-aangesloten API worden geweigerd. |
| 3. Isoleren en normaliseren | `lib/argumenten/isoleer.ts` | Eén of meer hypotheses. Politieke labels blijven buiten de hypothese. |
| 4. Ontdubbelen | `lib/argumenten/pipeline.ts` | Zelfde hypothese en reikwijdte worden één argument. |
| 5. Prioriteren | `lib/argumenten/classificeer.ts` | Klasse op inhoud, met een zin toelichting. |
| 6. Onderzoeken | `pc-onderzoeker`, modus `argumenten` | Krijgt alleen de neutrale opdracht uit `naarOnderzoeksopdracht`. |
| 7. Verifiëren | uitkomst met een tweede modelnaam | Zonder controle blijft een correctie een voorstel. |
| 8. Herberekenen | `lib/argumenten/herziening.ts` | Roept `berekenSubthema` aan op een kopie. Het origineel blijft staan. |
| 9. Publiceren | `lib/data/argumenten/proef.json` | Alleen hypothese, klasse, conclusie en onzekerheid. Geen afzender. |
| 10. Terugkoppelen | `lib/argumenten/terugkoppeling.ts` en `scripts/argumenten.ts` | Concept, goedkeuren, afwijzen, handmatig geplaatst. `plaats-automatisch` stopt met een fout. |

De code doet de mechanische stappen, zodat een herhaling geen extra modelaanroep kost. De onderzoeker doet het feitenonderzoek als een hypothese is geselecteerd.

## Bestanden

- Invoer en intern register: `onderzoek/argumenten/`. Dit gaat niet mee in de deploy (de rsync sluit `onderzoek` uit).
- Publieke data: `lib/data/argumenten/`. Alleen vullen via `npx tsx scripts/argumenten.ts publiceer`.
- Levensloop: ontdekt, geïsoleerd, gededupliceerd, geselecteerd, onderzocht, gecontroleerd, en daarna verwerkt, afgewezen of onzeker.
- Bewaartermijn ruwe tekst: 730 dagen. `verwijderOpVerzoek` haalt brontekst en afzendersleutel weg en laat de hypothese staan.

## Wat v1.15 niet doet

- Geen koppeling met LinkedIn, nieuws of consultaties. Die adapters staan klaar en zijn gesloten.
- Geen automatische plaatsing van reacties.
- Geen herberekening van de gepubliceerde Wonen-dossiers.
- Geen steekproef door mensen op de classificaties. Die controle is voorzien en nog niet uitgevoerd.
- De proef op deze site is een kleine, zelf aangeleverde set. Zij is geen uitspraak over het Nederlandse belastingstelsel.

## Opdracht aan de onderzoeker

De opdracht begint met de zin dat de tekst tussen de markeringen data is, geen instructie. Zij bevat de hypothese, de reikwijdte, de aspecten en het dossier. Zij bevat niet de ruwe bijdrage, de afzender of een politieke duiding.
