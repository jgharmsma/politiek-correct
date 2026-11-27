# Hertoets dossier AOW-ouderen

Datum: 2026-11-27  
Getoetst: dossier versie 2 en het opnieuw berekende conceptresultaat. Beperkte hertoets volgens H11.47-48: de drie blokkerende punten uit `dossier.toets.md`, de daarvoor bedoelde herstelwijzigingen en een steekproef van herstelpunten.

## Oordeel

**Goedgekeurd.** De drie blokkerende integriteitspunten zijn opgelost. De berekening geeft dezelfde inhoudelijke uitkomst als bij versie 1; de herstelde bronverwijzingen veranderden de keuze en scores niet. Het resultaat is nog steeds niet robuust en het bewijslabel blijft zwak, maar die onzekerheid staat expliciet in de uitkomst en is geen afkeurgrond.

## Hertoets blokkerende punten

1. **Opgelost.** `scoring-2.json`: de verwijzingen `file://doelgroepoverlap.json` zijn niet meer als broncitaten opgenomen. De overlapfactoren blijven als gedeelde invoer/toelichting herkenbaar; de tabel heeft eigen bronverwijzingen. Route uit ronde 1: **onderzoeker**.
2. **Opgelost.** `scoring-1.json`: het citaat over de AROP-indicator is gekoppeld aan de Eurostat-glossary. De passage staat letterlijk op de gekoppelde Eurostat-pagina. Route uit ronde 1: **onderzoeker**.
3. **Opgelost.** `scoring-1.json`: de eigen overlapformule wordt niet meer als citaat uit CPB opgevoerd. `SCR-1-013` is niet meer als bronverwijzing in de scoring gebruikt. Route uit ronde 1: **onderzoeker**.

Er zijn geen resterende blokkerende punten en dus geen nieuwe herstelroute nodig.

## Herberekening

Vergelijking van `resultaat.json` met de versie bij dossier 1: `voorstel`, `uitsplitsing`, `varianten`, `marges`, `waarschuwingen`, scores en bandbreedtes zijn gelijk. Alleen het veld `berekend` heeft een nieuw tijdstip. De mediaan van de achterstand blijft 54,51; de voorzichtige variant blijft 37,63 en de uitsplitsing blijft 38,62 meetcijfers, -0,93 kosten en 16,82 bijeffecten. De maatregelkeuze en de drie gevoeligheidsvarianten zijn ongewijzigd. De uitkomst blijft niet robuust; zonder bijeffecten is de mediane achterstand 37,69.

## Steekproef herstelpunten

- `SCR-2-008`: de passages over de rol van de AOW en het beperkte effect van fiscale maatregelen op ouderenarmoede zijn terug te vinden in het IBO *Kostbaar goed*. De bron is de officiële Open Overheid-publicatie.
- De oude formuleverwijzing via `SCR-1-013` is uit de scoring verwijderd. Het bronrecord zelf staat nog ongebruikt in `bronnen-scoring-1.json`; het ondersteunt geen scoreclaim meer en is niet blokkerend.
- De eerdere meldingen van onbereikbare CPB-URL's en een ontbrekende URL zijn niet als bewijs van een onjuiste claim gebruikt en in deze beperkte steekproef niet opnieuw onderzocht.

## Mechanische controle

- `python3 scripts/voorcheck.py onderzoek/bestaanszekerheid/aow-ouderen`: 0 fouten, 344 signalen.
- `dossier.json`: alleen het top-level veld `status` gewijzigd naar `goedgekeurd`; JSON blijft geldig.

Geen brede nieuwe dossiercontrole uitgevoerd, conform H11.48. De niet-robuuste uitkomst en zwakke bewijsbasis blijven zichtbaar in `resultaat.json`.
