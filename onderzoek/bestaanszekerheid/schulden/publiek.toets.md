# Publiekstoets Schulden

Datum: 27 november 2026

## Oordeel: goedgekeurd

## Blokkerende punten

Geen. De uitspraken over de uitkomst, onzekerheid en groepen stemmen overeen met de publicatiedata. De tekst noemt ook wie erop achteruitgaat en maakt duidelijk dat het verschil niet aantoonbaar en de uitkomst niet robuust is.

## Herstelpunten

1. **Route: redactie.** `publiek.json`, veld `wieMerktIets[2]`: de zin dat kortere verjaring en het afschaffen van de overheidsvoorrang de genoemde groepen optillen, staat direct na de mededeling dat die groepen met het hele voorstel netto achteruitgaan. De maatregelregels geven inderdaad een positief effect voor die groepen, maar zonder expliciet onderscheid kan dit als een tegenspraak lezen. Voorstel: "De twee nieuwe maatregelen tellen voor deze groepen positief mee. Per saldo gaan zij met het hele voorstel toch achteruit, omdat ook het schrappen van het schuldenoverzicht, de wet kwaliteit incasso en de wettelijke schuldsanering meetelt."

2. **Route: redactie.** `publiek.json`, velden `kernzin` en `zekerheid[0]`: "het deel voorbij de beste stand op de schaal" is abstracte rekentaal en maakt de begrensde variant lastig te begrijpen. De variant blijft volgens `resultaat.json` en de publicatie inderdaad `klein`. Voorstel: "Ook als we alleen verbeteringen binnen de meetlat meetellen, blijft de ruimte voor beter beleid klein."

## Gecontroleerde claims

- `situatie`, `watWeMeten` en `watMensenErvaren`: 11,2%, 10,64%, 31,98%, 8,6%, 3,5%, 4,22%, 19,8% met onderdelen 1,7%, 5,6% en 12,5%, 28,1%, en de niet gemeten toegang en voorwaarden. Waarden, populaties, jaren en rollen komen overeen met `kader.json`, de publicatiedata en signalering; de tekst waarschuwt terecht dat de verschillende metingen niet optelbaar zijn.
- `watHetKabinetDoet`: de gemeentelijke hulp, vroegsignalering, huidige regels, aangekondigde wet en bedragen voor het schuldenoverzicht komen overeen met `inventaris.json` en de huidige beleidsbeschrijving.
- `maatregelen`, `kernzin` en `watHetKabinetDoet`: de twee toevoegingen en vier schrappingen komen overeen met `resultaat.json`. De afschaffing van de overheidsvoorrang vervangt de huidige publieke voorrang (`vervangt`); die wordt dus terecht niet als een afzonderlijke, losstaande schrapping voorgesteld. De wettelijke schuldsanering loopt volgens het dossier in tien jaar af.
- `wieMerktIets`: alle tien groepen zijn meegenomen. De netto groepsscores zijn nul of -1; geen groep heeft een positieve nettoscore. De vier genoemde groepen met score -1 en de uitsplitsing per maatregel komen overeen met `breedte.perGroep` en `wijzigingen[].groepen`.
- `kosten`: de uitvoeringskosten, bandbreedtes, begrotingsposten en circa 8,6 euro lagere maatschappelijke kosten per huishouden stemmen overeen met de publicatiedata en de beslissende maatregelvelden in dossier en inventaris. De tekst waarschuwt dat begrotingsposten niet zonder meer op te tellen zijn.
- `zekerheid`: duiding klein, begrensde variant klein, `verschilAantoonbaar: false`, `robuust: false`, zwak bewijs met aandeel 0 en de vier keuzes dicht bij omslaan volgen uit publicatiedata en `resultaat.json`. De lage bewijssterkte en wisselende pakketten bij gevoeligheidsvarianten zijn zichtbaar gemaakt.
- `totstandkoming`: peildata, versies en drie blinde scoringsrondes met aparte dossiertoets stemmen overeen met de dossierbestanden.
- `publiek.herkomst.md`: verwijzingen naar velden en brondata zijn aanwezig voor de gecontroleerde claims. Er staan geen partijnamen in de publiekstekst.

## Mechanische controle

`python3 scripts/getallencheck.py bestaanszekerheid schulden`: 0 getallen niet in de data.
