# Hertoets dossier minimuminkomen en armoede

Datum: 2026-11-26  
Getoetst: `dossier.json` versie 2 en `resultaat.json` concept. Beperkte reikwijdte volgens H11.48: de overlapwijzigingen na het blokkerende punt uit de vorige toets, de relevante herstelpunten en vier nieuwe bronnen met `H1` in het ID. Geen brede hercontrole.

## Oordeel

**Afgekeurd.** De nieuwe overlapregistratie vermindert de eerdere uitschieter, maar de samenloop op armoederisico en armoedekloof is nog niet voldoende onderbouwd om dubbeltelling uit te sluiten.

## Blokkerende punten

1. **Samenloop blijft onvoldoende verantwoord vastgelegd. Route: onderzoeker.** In `dossier.json` (`scoringen[].maatregelen[].overlapMet`) zijn voor beide armoede-indicatoren factoren toegevoegd, maar de waarden hebben geen paargerichte onderbouwing en lopen bij dezelfde paren uiteen tussen runs. De CPB-bron waarschuwt expliciet dat afzonderlijke armoede-effecten niet optelbaar zijn zodra maatregelen worden gecombineerd; die bron kwantificeert de overlapfactoren echter niet. `resultaat.json` (`waarschuwingen`) meldt nog steeds een onbegrensde score van 115 voor armoedekloof, tegenover 100 als bovengrens van die meetlat. De correctie van de eerdere 148 naar 115 is dus onvoldoende om de dubbeltelling op deze indicator uit te sluiten. Dit blokkeert wegens mogelijke dubbeltelling en een effect op de score en pakketkeuze (H11.45 en H11.47a-b). Onderbouw de overlapfactoren voor de gedeelde overdrachtsmaatregelen en herscore de geraakte maatregelen blind in alle runs als de correctie de effectinschatting raakt.

## Resultaat en herstelpunten

De velden `voorstel`, `marges` en `varianten` zijn aanwezig en sluiten aan op een herberekening van 2026-11-26. De bestaande waarschuwing voor de armoedekloof bevestigt dat de overlapwijziging de uitkomst raakt, maar ook dat de blokkade niet volledig is opgelost. Ik heb het rekenmodel niet opnieuw gedraaid. `resultaat.json` vermeldt `methodiek: 1.14` en `dossierMethodiek: 1.17`; dit eerder gemelde metadataherstelpunt blijft staan en heeft in deze hertoets geen aangetoond effect op de berekening.

Het eerdere herstelpunt over AKW en WKB, waarvan de kostentoelichtingen nog jaren 2030 en 2031 noemen in plaats van de H11.53-horizon 2030 en 2035, is niet verwerkt. De vorige toets wees dit expliciet toe aan de volgende inhoudelijke stap; daarom blokkeert het deze beperkte overlap-hertoets niet. Neem het mee in die stap.

## Steekproef nieuwe bronnen

- `SCR-1-H1-01`, CPB, *Doorrekening beleidsopties voor terugdringen armoede*: de tekst zegt dat interacties ontstaan bij combinaties en dat effecten per maatregel niet kunnen worden opgeteld. Dit draagt de waarschuwing voor dubbeltelling, maar onderbouwt geen specifieke factor per paar.
- `SCR-1-H1-02`, CBS, *Leven in Armoede 2025*: beschrijft dat eenoudergezinnen met bijstand meestal huurtoeslag en kindgebonden budget ontvangen en daarmee net boven de armoedegrens kunnen komen. Dit ondersteunt gedeelde doelgroepen en interactie, niet de exacte factoren.
- `SCR-1-H1-04`, CBS Jeugdmonitor 2024: de passage over bijstandsgezinnen met minderjarige kinderen ondersteunt de relevantie van de doelgroep, maar kwantificeert geen samenloop tussen de gescoorde overdrachten.
- `SCR-1-H1-06`, Inspectie SZW, *Niet-gebruik van de algemene bijstand*: de bron ondersteunt dat niet-gebruik substantieel is en dat gemeenten niet-gebruikers vaak niet proactief benaderen. Dit onderbouwt de context van niet-gebruik, niet de overlapfactoren voor inkomensmaatregelen.

In deze steekproef vond ik geen citaat dat de toegeschreven inhoud tegenspreekt. De bronnen ondersteunen het bestaan van samenloop, maar niet de gekozen numerieke factoren.

## Mechanische controle

- `python3 scripts/voorcheck.py onderzoek/bestaanszekerheid/minimuminkomen-armoede`: 0 fouten, 65 signalen. De signalen over overlap zijn beoordeeld in samenhang met het blokkerende punt hierboven.
- `npm run -s bronnencheck -- bestaanszekerheid onderzoek/bestaanszekerheid/minimuminkomen-armoede/dossier.json`: 3.384 verwijzingen, 3.121 ok, 262 citaten niet gevonden en 1 URL-fout. Dit is een controle over het hele dossier; de foutmeldingen zijn niet opnieuw inhoudelijk doorgelicht buiten de vier bronnen in de steekproef.

## Niet opnieuw gecontroleerd

Geen volledige kostencontrole, brede bronnenronde of herberekening. Niet-beslissende maatregelen en de niet-geselecteerde bronnen zijn buiten deze beperkte hertoets gebleven.
