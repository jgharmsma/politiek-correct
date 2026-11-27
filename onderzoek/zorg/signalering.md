# Signaleringscheck Zorg

Status: concept. Peildatum: 2026-11-27. Methodiek v1.17, paragraaf 8.9 en H11.51. Bronnen: `bronnen-signalering.json` (ZRG-SIG-001 tot en met ZRG-SIG-022). Het rekenmodel leest dit bestand niet. Signalen zijn geen bewijs voor het effect van een maatregel en bepalen geen schaal of richting.

Kaderverwijzing: `kader.json` versie 1. Uitgewerkt en eerder goedgekeurd: `toegankelijkheid-wachttijden` en `kosten-eigen-risico`. Voorlopig: `ggz`, `ouderenzorg`, `preventie` (KL-ZRG-001 tot KL-ZRG-003). Groepen: leeftijd, plus institutioneel en overig.

De algemene SearXNG-index gaf in deze run geen resultaten (engines CAPTCHA of limiet). Gezocht via Exa en directe URL's van SCP, Nivel, Eurostat, NZa, ZN, SKGZ, partijen, MIND, Patiëntenfederatie, ANBO-PCOB, CBS en petities.nl. Alleen geopende bronnen staan in het register.

## Conclusie

Van de 18 records zijn er 7 breed en 11 een signaal. Drie brede problemen vallen samen met een kaderreeks of een benoemde lacune: Eurostat onvervulde zorg (P-04), Nivel-zorgmijding versus de smalle Eurostat-reden te duur (P-02 bij KL-ZRG-012), en leefstijl naar opleiding (P-11 bij KL-ZRG-003). Het brede trefwoord-probleem van 16 procent (P-01) is beleving en telt niet mee. Ggz-wachtlijsten (P-05) en ernstige mantelzorgbelasting (P-07) zijn breed; ggz hangt aan een lege voorlopige indicator, mantelzorg heeft koppeling `geen`.

Een breed probleem met koppeling `geen`: P-07 (ernstige mantelzorgbelasting). Concrete kaderaanvulling hieronder. Signaal met koppeling `geen`: P-10 (geen huisarts, tandartskosten, medicijntekorten).

## Brede problemen

| Id | Probleem | Koppeling | Telt mee |
|---|---|---|---|
| P-01 | 16% noemt gezondheids- en ouderenzorg als probleem | `onvervuld-totaal` (context) | nee, open vraag |
| P-02 | 8% ziet af van zorg vanwege kosten (Nivel 2024); delen 5 / 4 / 2 | KL-ZRG-012 | nee, andere grootheid dan Eurostat TXP |
| P-03 | 15% van recente specialistbezoekers wacht 2 maanden of langer | `onvervuld-wachttijd` | nee, andere populatie dan 16+ met gemiste zorg |
| P-04 | Eurostat 0,5% onvervuld (1,3% eerste kwintiel; 0,2% wachtlijst; 0,5% te duur QU1) | `onvervuld-laag-inkomen` en de bijbehorende redenen | ja, dezelfde indicator als het kader |
| P-05 | Ruim 100.000 ggz-wachtlijst / meer dan 62.500 boven de norm | KL-ZRG-001 | nee, ggz zonder waarde |
| P-07 | 11% van mantelzorgers ernstig belast (600.000) | `geen` | nee, geen indicator |
| P-11 | 50% overgewicht, 18% rookt; kloof naar opleiding | KL-ZRG-003 | nee, preventie zonder waarde |

P-01 komt uit SCP Burgerperspectieven 2026 bericht 3 (NIB, 18+). De 16 procent is het cluster; zorg algemeen 5, ouderenzorg 2, overig 9. Niet optellen met P-04.

P-02 noemt alle drie Nivel-vormen en de som. Niet optellen met Eurostat 0,3 of 0,5 procent: andere vraag, andere leeftijd (18+ versus 16+), andere zorgvormen.

P-03 somt 46 / 31 / 15. Alleen onder wie al een specialist zag.

### Voorstel kaderaanvulling

1. **Zorgmijding breder dan Eurostat-reden te duur (P-02, KL-ZRG-012).** Nivel heeft een jaarlijkse reeks 2016-2024. Dat is nog geen tien meetjaren in dezelfde publicatie als volledige tabellen per jaar in deze run, maar de infographic toont de reeks. Concrete aanvulling: contextindicator of uitwerking van KL-ZRG-012 met de Nivel-drievoud (arts, behandeling, medicijn) naar inkomen, niet als tweede meetellende score naast `onvervuld-te-duur-laag-inkomen`.

2. **Ernstige mantelzorgbelasting (P-07).** SCP/CBS IHO 2024: 11 procent ernstig belast, 600.000 mensen; stijging vooral 18-34 jaar. Het kader meet Wlz-wachtenden, niet de last van helpers. Concrete aanvulling: kennislacune `KL-ZRG-013` of contextindicator aandeel ernstig belaste mantelzorgers (18+), met de vier belastingsklassen. Geen schaal of richting in deze signalering.

3. **Huisarts, tandarts en medicijntekorten (P-10, signaal).** Alleen NZa-schatting. Geen extra meetellend subdoel voorstellen tot een primaire reeks is geopend. Wel noemen als mogelijke lacune naast KL-ZRG-007 (onverzekerden) als de inventaris dit later tegenkomt.

## Signalen

Elf signalen. Wlz-wachtlijst 18.175 (P-06) hoort bij KL-ZRG-002; 95 procent krijgt overbrugging, 12 personen in de meest kritieke cel. SKGZ-klachten (P-09) bij toegang en vergoeding. MIND over verhoging van het eigen risico in de ggz (P-08) bij KL-ZRG-011. Partijteksten P-12 tot P-17: eigen risico afschaffen versus behouden of verhogen, plus ggz-wachtlijsten; lege brontypen omdat een programma buiten de vijf typen van 8.9 valt. Petitie eigen risico (P-18) is van 2018.

Evenwicht over stromingen: afschaffen (GL-PvdA, PVV, PvdD) tegenover behouden of terugdraaien van een verlaging (VVD, CDA, D66). D66 en VVD noemen tranchering per behandeling.

## Dunne opbrengst

- **leeftijd-0-15.** Geen geopende representatieve peiling van kinderen over zorgtoegang. NIB en Nivel starten bij 18, Eurostat bij 16.
- **institutioneel.** Geen enquête onder bewoners van verpleeghuis, opvang of detentie. ZN telt Wlz-wachtenden, niet de beleving van wie al in een instelling woont.
- **overig.** Geen bron waarin de restgroep zelf spreekt.
- **Nationale ombudsman.** Jaarverslag 2025 geopend; geen bruikbare passage waarin burgers zorgwachtlijsten of eigen risico als klacht bij de ombudsman tellen (dat loopt via SKGZ).
- **VNO-NCW / werkgeverskant van zorgkosten.** Geen geopende primaire tekst in deze run.
- **Actuele petitie eigen risico.** Alleen de gesloten petitie van 2018 geopend.

## Wat de zoektocht verder liet zien

Eurostat-onvervulde zorg in Nederland blijft laag (0,5 procent). Nivel-zorgmijding om kosten is een orde groter (8 procent). Dat is geen tegenstrijdigheid van hetzelfde cijfer: de vragen verschillen. Ggz-wachtlijsten zijn groot in NZa- en MIND-tellingen, terwijl Eurostat-reden wachtlijst 0,2 procent van 16+ is; ggz zit niet in die SILC-vraag over medisch onderzoek.

Partijteksten blijven standpunten. De PVV-pdf komt van een blob-URL, niet van pvv.nl; de tekst is geopend. Het CDA-pdf komt uit de Groninger programma-repository.
