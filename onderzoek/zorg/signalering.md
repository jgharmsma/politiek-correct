# Signaleringscheck Zorg

Status: concept. Peildatum: 2026-11-27. Methodiek v1.17, paragraaf 8.9 en H11.51. Bronnen: `bronnen-signalering.json` (ZRG-SIG-001 tot en met ZRG-SIG-022). Het rekenmodel leest dit bestand niet. Signalen zijn geen bewijs voor het effect van een maatregel en bepalen geen schaal of richting.

Kaderverwijzing: `kader.json` versie 2 (concept). Subthema's uitgewerkt met waarden of een terugval, status concept. Groepen: leeftijd, plus institutioneel en overig. `genoemdDoor` is leeg als de bron geen uitsplitsing naar die groepen geeft; dat staat in `genoemdDoorToelichting`.

De algemene SearXNG-index gaf in deze run geen resultaten (engines CAPTCHA of limiet). Gezocht via Exa en directe URL's van SCP, Nivel, Eurostat, NZa, ZN, SKGZ, partijen, MIND, Patiëntenfederatie, ANBO-PCOB, CBS en petities.nl. Alleen geopende bronnen staan in het register.

## Conclusie

Van de 20 records zijn er 7 breed en 13 een signaal. P-07 hangt aan `ernstige-mantelzorgbelasting`. P-05 hangt aan `wachtenden-ggz`. P-10 is gesplitst: huisarts (P-10, KL-ZRG-014), tandzorg (P-19, KL-ZRG-015), medicijnen (P-20, KL-ZRG-016). Geen breed probleem met koppeling `geen`.

## Brede problemen

| Id | Probleem | Koppeling | Telt mee |
|---|---|---|---|
| P-01 | 16% noemt gezondheids- en ouderenzorg als probleem | `onvervuld-totaal` (context) | nee, open vraag |
| P-02 | 8% ziet af van zorg vanwege kosten (Nivel 2024); delen 5 / 4 / 2 | KL-ZRG-012 | nee, andere grootheid dan Eurostat TXP |
| P-03 | 15% van recente specialistbezoekers wacht 2 maanden of langer | `onvervuld-wachttijd` | nee, andere populatie dan 16+ met gemiste zorg |
| P-04 | Eurostat 0,5% onvervuld (1,3% eerste kwintiel; 0,2% wachtlijst; 0,5% te duur QU1) | `onvervuld-laag-inkomen` en de bijbehorende redenen | ja, dezelfde indicator als het kader |
| P-05 | Ruim 100.000 ggz-wachtlijst / meer dan 62.500 boven de norm | `wachtenden-ggz` | ja, zelfde orde als 108.878 wachtplekken |
| P-07 | 11% van mantelzorgers ernstig belast (600.000) | `ernstige-mantelzorgbelasting` | ja, dezelfde SCP-grootheid |
| P-11 | 50% overgewicht, 18% rookt; kloof naar opleiding | `leefstijl-laag-inkomen` | deels: EHIS-kwintiel is een andere cel dan CBS-opleiding |

P-01 komt uit SCP Burgerperspectieven 2026 bericht 3 (NIB, 18+). De 16 procent is het cluster; zorg algemeen 5, ouderenzorg 2, overig 9. Niet optellen met P-04.

P-02 noemt alle drie Nivel-vormen en de som. Niet optellen met Eurostat 0,3 of 0,5 procent: andere vraag, andere leeftijd (18+ versus 16+), andere zorgvormen.

P-03 somt 46 / 31 / 15. Alleen onder wie al een specialist zag.

### Voorstel kaderaanvulling

1. **Zorgmijding breder dan Eurostat-reden te duur (P-02, KL-ZRG-012).** Nivel heeft een jaarlijkse reeks 2016-2024. Dat is nog geen tien meetjaren in dezelfde publicatie als volledige tabellen per jaar in deze run, maar de infographic toont de reeks. Concrete aanvulling: contextindicator of uitwerking van KL-ZRG-012 met de Nivel-drievoud (arts, behandeling, medicijn) naar inkomen, niet als tweede meetellende score naast `onvervuld-te-duur-laag-inkomen`.

2. **Ernstige mantelzorgbelasting (P-07).** Verwerkt als subdoel `ernstige-mantelzorgbelasting` (ankerschaal, KL-ZRG-013 voor de korte reeks).

3. **Huisarts, tandarts en medicijntekorten.** Uit P-10 gehaald: P-10 huisarts (KL-ZRG-014), P-19 tandzorg (KL-ZRG-015), P-20 medicijnen (KL-ZRG-016). Geen meetellend subdoel tot een primaire reeks er is.

## Signalen

Dertien signalen (P-10, P-19 en P-20 apart). Wlz-wachtlijst 18.175 (P-06) hangt aan `wacht-wlz`; 95 procent krijgt overbrugging, 12 personen in de meest kritieke cel. SKGZ-klachten (P-09) bij toegang en vergoeding. MIND over verhoging van het eigen risico in de ggz (P-08) bij KL-ZRG-011. Partijteksten P-12 tot P-17: eigen risico afschaffen versus behouden of verhogen, plus ggz-wachtlijsten; lege brontypen omdat een programma buiten de vijf typen van 8.9 valt. Petitie eigen risico (P-18) is van 2018.

Evenwicht over stromingen: afschaffen (GL-PvdA, PVV, PvdD) tegenover behouden of terugdraaien van een verlaging (VVD, CDA, D66). D66 en VVD noemen tranchering per behandeling.

## Dunne opbrengst

- **leeftijd-0-15.** Geen geopende representatieve peiling van kinderen over zorgtoegang. NIB en Nivel starten bij 18, Eurostat bij 16. Opgenomen als KL-ZRG-019.
- **institutioneel.** Geen enquête onder bewoners van verpleeghuis, opvang of detentie. ZN telt Wlz-wachtenden, niet de beleving van wie al in een instelling woont. KL-ZRG-019.
- **overig.** Geen bron waarin de restgroep zelf spreekt. KL-ZRG-019.
- **Nationale ombudsman.** Jaarverslag 2025 geopend; geen bruikbare passage waarin burgers zorgwachtlijsten of eigen risico als klacht bij de ombudsman tellen (dat loopt via SKGZ).
- **VNO-NCW / werkgeverskant van zorgkosten.** Geen geopende primaire tekst in deze run.
- **Actuele petitie eigen risico.** Alleen de gesloten petitie van 2018 geopend.

## Wat de zoektocht verder liet zien

Eurostat-onvervulde zorg in Nederland blijft laag (0,5 procent). Nivel-zorgmijding om kosten is een orde groter (8 procent). Dat is geen tegenstrijdigheid van hetzelfde cijfer: de vragen verschillen. Ggz-wachtlijsten zijn groot in NZa- en MIND-tellingen, terwijl Eurostat-reden wachtlijst 0,2 procent van 16+ is; ggz zit niet in die SILC-vraag over medisch onderzoek.

Partijteksten blijven standpunten. De PVV-pdf komt van een blob-URL, niet van pvv.nl; de tekst is geopend. Het CDA-pdf komt uit de Groninger programma-repository.
