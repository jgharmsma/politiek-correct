# Hertoets inventaris arbeidsongeschiktheid

Datum: 2026-11-27

## Reikwijdte

Beperkte hertoets van `onderzoek/bestaanszekerheid/arbeidsongeschiktheid/inventaris.json`, `inventaris.md` en `bronnen-inventaris.json), volgens H11.47 en H11.48. Mechanische uitkomsten aangeleverd: voorcheck 0 fouten en 0 signalen; bronscript alle verwijzingen ok. Geen brede nieuwe rondgang.

## Oordeel

**Afgekeurd.** De blokkade uit de vorige toets is hersteld, maar de nieuwe CA 58-maatregel boekt een begrotingsombuiging als maatschappelijke kosten.

## Blokkerende punten

1. `inventaris.json`, `maatregelen[m-reintegratie-korting].kosten`: de waarde -100 mln per jaar is als `kostenStatus: "bron"` geboekt met de coalitieakkoordraming voor de budgettaire ombuiging als bron. Die bron onderbouwt de verlaging van de overheidsuitgaven, maar niet dat de maatschappelijke kosten met hetzelfde bedrag dalen. Methodiek 4.4 houdt maatschappelijke kosten en het budgettaire effect uitdrukkelijk apart; deze verwisseling kan de kostenscore en pakketkeuze beïnvloeden en raakt daarom de integriteit. **Route: onderzoeker**, bepaal de maatschappelijke kosten volgens 4.4 met passende bron of schatting en houd het budgettaire bedrag apart; laat zo nodig opnieuw scoren.

## Vorige blokkade en herstelpunten

- De vorige blokkade is opgelost: `m-reintegratie-korting` staat in `huidigBeleid.maatregelIds`, is als huidige maatregel opgenomen en de maatregel en toelichting beschrijven de CA 58-korting van 100 mln vanaf 2028 en de nog oningevulde verdeling over regelingen.
- Het herstelpunt om CA 58 ook in `inventaris.md` uit te leggen is verwerkt, met verwijzing naar de begroting en de reikwijdte van UWV-re-integratiemiddelen.

## Bedragen gecontroleerd

Vier steekproefclaims uit de SZW-begroting 2027, bedragen x €1.000 in de bron en omgerekend naar mln in de inventaris:

1. `m-wia-iva`: IVA-uitgaven 2030 €7.375,291 mln, tabel 48, p. 87. Komt overeen.
2. `m-wia-wga`: WGA-uitgaven 2030 €7.494,900 mln, tabel 48, p. 87. Komt overeen.
3. `m-wajong`: Wajong-overdrachten 2030 €5.023,352 mln, tabel 55, p. 95. Komt overeen.
4. `m-wajong`: bijdrage aan ZBO's/RWT's voor re-integratie Wajong 2030 €77,024 mln, tabel 55, p. 95. Komt overeen.

Daarnaast gecontroleerd: CA 58 noemt een ombuiging van €100 mln op re-integratiemiddelen vanaf 2028; de begroting bevestigt €100 mln en zegt dat de invulling nog wordt uitgewerkt (BES-INV-ARB-002, artikel 3, pp. 84 en 90; BES-INV-ARB-010, punt 58 en budgettaire tabel). De inventaris meldt terecht dat de verdeling over WIA, WAO, WAZ, ZW en WW nog niet vaststaat. De fout zit in de boeking als maatschappelijke kosten, niet in het bedrag van de begrotingsombuiging.

## Beperkingen

Geen volledige controle van alle claims, maatregelen, kostenramingen of effecten; geen dossier, scoreberekening of blinde runs getoetst. De aangeleverde mechanische uitkomsten zijn niet opnieuw uitgevoerd.
