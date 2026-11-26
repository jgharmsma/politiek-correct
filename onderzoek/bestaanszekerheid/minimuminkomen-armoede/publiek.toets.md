# Publiekstoets minimuminkomen en armoede

Datum: 2026-11-26

## Oordeel: goedgekeurd

## Blokkerende punten

Geen. De ontbrekende expliciete vervangingen in de kernzin zijn een herstelpunt: de maatregelbeschrijvingen maken de vervangingen duidelijk, waardoor de tekst als geheel niet misleidend is.

## Herstelpunten

1. **Bestand:** `publiek.json`, veld `kernzin`. De eerste zin noemt extra kindgebonden budget en een hoger minimumloon, maar vermeldt niet dat de hogere kindgebonden-budgetvariant de huidige wet vervangt en de loonvariant de wettelijke indexatie vervangt. Dat onderscheid staat wel in `wijzigingen[].vervangt` en bij de maatregelbeschrijvingen. **Route: redactie.** Voorstel voor de eerste drie zinnen:

   > Het voorstel voegt extra huurtoeslag, een hogere variant van het kindgebonden budget, een hoger minimumloon met meekoppelende uitkeringen, bijstand zonder aanvraag en bijstand zonder partnertoets toe. De hogere variant vervangt de huidige wet op het kindgebonden budget; de loonvariant vervangt de gewone wettelijke indexatie. Het schrapt de kinderbijslag, de aangekondigde samenvoeging van kindregelingen en de proactieve bijstand.

## Gecontroleerde claims

- Situatie, twee Europese meetlatten, cijfers en de afbakening van wat niet wordt gemeten komen overeen met `kader.json` en de publicatiedata.
- De zes toevoegingen en zeven geschrapte maatregelen komen overeen met `resultaat.json`. De teksten bij de huidige kindgebonden-budgetwet en minimumloonindexatie benoemen de vervangingen correct; de samenvoeging van kindregelingen is een geschrapt plan, niet een vervanging.
- De netto groepsrichtingen en genoemde in- en uitstromers komen overeen met `breedte.perGroep` en de maatregelgroepeffecten. Schoolkinderen en studenten staan op -1; de genoemde groepen die vooruitgaan staan op +2.
- De duiding beperkt, de begrensde variant klein, zwak bewijs, kleine marges en onzekerheid door overlap komen overeen met `resultaat.json`, de publicatiedata en `overlap-gevoeligheid.md`. De tekst beschrijft beide overlapvarianten en noemt de doelgroeptabel een bovengrens.
- Kosten, budgettaire posten, de proactieve bijstand als enige maatregel met eigen dekking en het buiten beoordeling laten van het tijdelijke Noodfonds komen overeen met de aangehaalde velden. Ik vond geen partijnamen of sturende taal.
- Mechanische controle: `python3 scripts/getallencheck.py bestaanszekerheid minimuminkomen-armoede` meldde `0 getallen niet in de data`.

