# Publiekstoets arbeidsongeschiktheid

Datum: 2026-11-27
Getoetst: `publiek.json` en `publiek.herkomst.md` tegenover de publicatiedata, `resultaat.json`, `dossier.json`, `inventaris.json` en `kader.json`. Methodiek: H10, H11.47-48 en H11.63-64.

## Oordeel

**Afgekeurd.** De getallencheck meldt 0 getallen buiten de data en ik vond geen partijnamen. De tekst geeft de uitkomst, varianten en marges overwegend juist weer, maar maakt niet duidelijk dat bestaande IVA-rechten behouden blijven.

## Blokkerende punten

1. **Bestand:** `publiek.json`; **velden:** `kernzin`, `maatregelen.m-wia-iva.tekst`, `kosten`. De tekst zegt dat het voorstel de IVA schrapt en in tien jaar afbouwt, maar vermeldt niet dat mensen met een al toegekende IVA hun recht houden. Dat staat wel in `inventaris.json` bij `m-wia-iva` en bij het blijvende beleid `m-iva-afschaffen-nieuw`. Daardoor kan de lezer ten onrechte denken dat bestaande uitkeringen stoppen; dit geeft de gevolgen voor arbeidsongeschikten materieel misleidend weer (H11.47). **Route: redactie**, met nieuwe publiekstoets omdat de huidige formulering misleidt. Vervang de IVA-zinnen in de kernzin en maatregeltekst door: “Vanaf 2030 komen er geen nieuwe IVA-uitkeringen. Mensen die al een IVA-uitkering hebben, houden die. Het voorstel laat de regeling voor nieuwe gevallen in tien jaar verdwijnen.” Vervang in `kosten` “Daartegenover valt de IVA weg (ongeveer 8.466 miljoen), in tien jaar” door: “De IVA-uitgaven bedragen in 2030 ongeveer 8.466 miljoen euro. Bestaande uitkeringen blijven doorlopen; de besparing door het stoppen van nieuwe IVA-uitkeringen loopt geleidelijk op.”

## Herstelpunten

Geen.

## Verbeterpunten

Geen aanvullende verbeterpunten.

## Gecontroleerde claims

- **Situatie en meetlatten:** 4,8 procent armoede in 2025, 48,3 procent werk onder gedeeltelijke WGA-gerechtigden in 2024, de schaalankers en de tekst dat de WIA-poort niet is gemeten komen overeen met `kader.json` en de publicatiedata. De voorlopige status van het 2025-cijfer staat vermeld.
- **Maatregelen en vervanging:** de tekst noemt de ene toegevoegde en zes geschrapte maatregelen uit `resultaat.json`. De `vervangt`-velden zijn leeg; er wordt geen vervanging geclaimd. De IVA-afbouw en uitzondering voor bestaande rechten zijn gecontroleerd tegen `inventaris.json`.
- **Groepen:** werknemer +1, zelfstandige -1 en arbeidsongeschikte 0 komen overeen met `resultaat.json` en de publicatiedata. De tekst laat ook de negatieve gevolgen van het schrappen van maatregelen voor arbeidsongeschikten zien.
- **Uitkomst en onzekerheid:** “aantoonbaar”, “klein”, niet robuust, de begrensde variant, overlapwaarden en de vier maatregelen op het randje komen overeen met `resultaat.json` en de publicatiedata (H11.63-64). De zwakke bewijskracht en het ontbreken van een Nederlands ijkpunt voor de wijzigingen zijn vermeld.
- **Kosten:** maatregelbedragen, bandbreedtes, incidentele tegemoetkoming, kosten per huishouden en uitsplitsing van meetcijfers, bijeffecten en kosten zijn terug te vinden in de publicatiedata. De IVA-formulering hierboven is de uitzondering.
- **Mechanische controle:** `python3 scripts/getallencheck.py bestaanszekerheid arbeidsongeschiktheid` gaf `0 getallen niet in de data`.
