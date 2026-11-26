# Hertoets inventaris AOW en ouderen

Datum: 27 november 2026

## Reikwijdte

Beperkte hertoets volgens methodiek H11.47 en H11.48. Gecontroleerd zijn de twee blokkerende punten uit `inventaris.toets.md`, herstel van de bronlink en een steekproef van vier nieuwe of gewijzigde bedragen. De meegeleverde mechanische controles melden 0 fouten en 0 signalen; het bronscript meldt alle verwijzingen in orde.

## Oordeel

**Goedgekeurd.** Beide blokkerende punten zijn verwerkt. In de beperkte controle is geen nieuwe integriteitsfout gevonden.

## Blokkerende punten uit de vorige toets

1. `inventaris.json`, maatregel `m-aftrek-zorgkosten-ouderen`: toegevoegd als verhoging van de verhogingsfactor van de bestaande aftrek voor specifieke zorgkosten, met een eigen instrument en de herkomst Kansrijk O2. De bron beschrijft dit instrument afzonderlijk van de zorgtoeslag; de eerdere materiële weglating is hersteld.
2. `inventaris.json`, maatregel `m-aio-armoedegrens`: toegevoegd als verhoging van de AIO tot de armoedegrens, met `vervangt: m-aio`. Dit wijzigt de hoogte van het sociaal minimum en is onderscheiden van de eerder opgenomen ambtshalve toekenning; de eerdere materiële weglating is hersteld.

## Steekproef herstelpunten en bedragen

1. `bronnen-inventaris.json`, `BES-INV-AOW-008`: de eerdere kapotte KiK-link is vervangen door een Wayback-capture. De URL antwoordt met HTTP 200 en levert een PDF; de oorspronkelijke publicatie-URL is in de capture als bron vermeld.
2. Kansrijk O2, budget van €300 miljoen: de bron noemt expliciet een verhoging van het budget van de aftrek met 0,3 miljard euro. De omschrijving van het instrument en de onderbouwing van het armoede-effect sluiten aan op O2.
3. Kansrijk O4, verschil van €31 per maand voor een alleenstaande en €47 voor een paar: beide bedragen en de peildatum 2017 staan in de bron.
4. SZW-begroting 2027, raming van 59 duizend AIO-huishoudens: dit staat in tabel 39. De inventaris rekent met het midden van de O4-gaps (€39 per maand): 59.000 × €39 × 12 = €27,6 miljoen, afgerond op €30 miljoen. De bron noemt dit budget niet doorgerekend; de inventaris maakt de berekening en de ruime band €15 miljoen tot €60 miljoen zichtbaar.

De inventaris houdt de volledige kostencontrole voor de niet-beslissende maatregelen bij de dossiertoets, conform H11.49. De O4-begrotingsraming blijft indicatief: ze combineert een gap in euro's van 2017 met het geraamde gebruik in 2027. Die beperking is vermeld en de band is ruim; deze steekproef levert geen aantoonbare materiële afwijking op.

## Herstelpunten en verbeterpunten

- Geen openstaand blokkerend punt uit de vorige toets.
- Bij de dossiertoets de O4-raming opnieuw beoordelen met bedragen op de rekenhorizon 2030 en 2035, zodra daarvoor een onderbouwde basis beschikbaar is.

## Niet gecontroleerd

Geen brede nieuwe inventarisronde, volledige controle van alle kosten of controle van dossier-effecten uitgevoerd. Deze onderdelen vallen buiten de beperkte hertoets.
