# Hertoets publiekstekst arbeidsongeschiktheid

Datum: 2026-11-27
Reikwijdte: uitsluitend het blokkerende IVA-punt uit `publiek.toets.md` en de daarvoor gewijzigde passages in `publiek.json` en `publiek.herkomst.md`.

## Oordeel

**Goedgekeurd.**

De kernzin en IVA-maatregeltekst zeggen nu dat ook bestaande IVA-uitkeringen worden geraakt en dat dit geleidelijk over tien jaar gebeurt. Dit sluit aan bij `resultaat.json` (`voorstel.geschrapt` en `voorstel.afgebouwd`: 10 jaar) en `dossier.json` (`m-wia-iva.afbouw.reden`). De tekst zegt niet dat bestaande rechten behouden blijven en laat open wat betrokkenen na de afbouw ontvangen, omdat dat niet in de doorrekening staat. De verwijzing naar het huidige beleid, waarin bestaande IVA doorloopt en nieuwe instroom vanaf 2030 stopt, blijft daarvan duidelijk onderscheiden.

De kostenpassage noemt de IVA-uitgaven van circa 8.466 miljoen euro in 2030 en beschrijft de besparing als geleidelijk oplopend. Dit strookt met de genoemde begrotingspost en tienjarige afbouw; er wordt geen niet-onderbouwd besparingsbedrag per jaar gegeven. De laatste alinea van `publiek.herkomst.md` beschrijft correct waarom behoud van bestaande rechten niet als voorsteltekst is overgenomen.

## Blokkerende punten en herstelpunten

Geen.

## Gecontroleerde claims

- `resultaat.json`: IVA is geschrapt en de afbouw duurt tien jaar.
- `dossier.json`: reden voor afbouw is dat gerechtigden hun uitgaven baseren op een toegekende IVA; bedrag en bandbreedte van de IVA-begrotingspost.
- `inventaris.json`: onderscheid tussen huidig beleid voor bestaande IVA-gerechtigden en het stoppen van nieuwe instroom vanaf 2030.
- `publiek.json` en `publiek.herkomst.md`: de herziene kernzin, maatregeltekst, kostenpassage en toelichting op de niet-overgenomen zin over behoud van rechten.
- Mechanische controle: `python3 scripts/getallencheck.py bestaanszekerheid arbeidsongeschiktheid` meldde `0 getallen niet in de data`.
