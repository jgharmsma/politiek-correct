# Publiekstoets toeslagenstelsel

Datum: 2026-11-27  
Oordeel: **goedgekeurd**

## Blokkerende punten

Geen. De uitkomst, de wijzigingen en hun gevolgen zijn in lijn met de publicatiedata. Ik vond geen misleidende, sturende of anderszins integriteitsgevoelige uitspraak en geen materiële fout volgens H11.47.

## Herstelpunten

1. **Bestand:** `publiek.json`; **veld:** `zekerheid[0].tekst`. `Robuust` is jargon. **Route: redactie.** Voorstel: "Bij alle gevoeligheidscontroles blijft het voorstel beter dan het huidige beleid. Zonder de huurtoeslagindicator kiest de berekening wel een ander pakket."
2. **Bestand:** `publiek.json`; **veld:** `zekerheid[3].tekst`. `Vrije marge` is jargon en zegt niet zelf wat de marge betekent. **Route: redactie.** Voorstel: vervang de zin die begint met "Bij het vaste bedrag" door: "Voor deze drie wijzigingen is niet berekend hoeveel extra nadeel nodig is voordat de berekening een ander pakket kiest."
3. **Bestand:** `publiek.json`; **veld:** `zekerheid[2].tekst`. `Globale klassen` en `ijkpunt` zijn jargon. **Route: redactie.** Voorstel: "De effecten op niet-gebruik van zorg- en huurtoeslag zijn aannames of brede schattingen. Deze wijzigingen zijn niet vergeleken met een berekening of advies van een planbureau."

## Claims gecontroleerd

- **Uitkomst:** `duiding` is beperkt, `verschilAantoonbaar` en `robuust` zijn waar; de begrensde variant heeft ook de duiding beperkt. De tekst geeft dit juist en niet stelliger weer. Alle drie gevoeligheidsvarianten blijven beter dan huidig beleid. Zonder de huurtoeslagindicator kiest het model een ander pakket, met 69,2% overlap met het hoofdvoorstel.
- **Wijzigingen en `vervangt`:** het vaste bedrag is de ene toevoeging en vervangt zorgtoeslag, huurtoeslag en kindgebonden budget. De negen genoemde geschrapte wijzigingen komen overeen met `resultaat.json` en `wijzigingen` in de publicatiedata. Kinderopvangtoeslag blijft buiten de berekening doordat het wordt vervangen door rechtstreekse betaling aan de opvang; de tekst vermeldt dat onderscheid.
- **Meetcijfers en onzekerheid:** niet-gebruik van zorgtoeslag (12,4%) en huurtoeslag (12,0%) in 2021, alternatieve tellingen (11,8% en 11,0%), schalen (19,4% en 22%), de uitkomsten op de horizon en de overlappercentages sluiten aan op kader en publicatiedata. Aannames, zwak bewijs, ontbrekende planbureauvergelijking en gevoeligheid voor de huurtoeslagindicator zijn zichtbaar genoemd.
- **Groepen:** de beschreven vooruitgang voor mensen met een sociale voorziening en pensioenontvangers (+2), werknemers en zelfstandigen (+1), en het nadeel voor schoolkinderen en studenten (-1) volgt de berekende groepsuitkomst. De tekst toont wie inlevert naast wie erop vooruitgaat en benoemt kwetsbare restgroepen als onzeker, niet als vastgesteld nadeel.
- **Kosten, begroting en marges:** maatschappelijke kosten zijn onderscheiden van overdrachten en begrotingsposten. De genoemde bedragen en bandbreedtes, circa 34 euro lagere maatschappelijke kosten per huishouden, uitsplitsing van de achterstand, en de twee wijzigingen op het randje kloppen. Lege marges worden niet voorgesteld als ruime zekerheid.
- **Herkomst en taal:** de verwijzingen in `publiek.herkomst.md` leiden naar kader, inventaris, dossier, resultaat of publicatiedata. Ik vond geen partijnamen of sturende formulering. De genoemde herstelpunten zijn begrijpelijkheidsverbeteringen en blokkeren niet onder H11.47.

## Verbeterpunten

- Vervang `Bijeffecten` door bijvoorbeeld `Andere gevolgen` en gebruik dat woord ook in de tekst. Dit maakt de uitleg toegankelijker.

## Mechanische controle

`python3 scripts/getallencheck.py bestaanszekerheid toeslagenstelsel`: 0 getallen buiten de data.

Aanvullende controle: de ene toevoeging en negen geschrapte maatregelen in `resultaat.json` komen exact overeen met de wijzigingen in de publicatiedata; de uitkomstlabels en gevoeligheidsvarianten komen overeen.
