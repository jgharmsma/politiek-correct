# Toets signalering Bestaanszekerheid, ronde 1

Datum: 2026-11-26. Oordeel: **afgekeurd**.

## Reikwijdte en uitgangspunten

Eerste inhoudelijke toets van `signalering.json`, `signalering.md` en `bronnen-signalering.json`, volgens pc-toetser punt 11, methodiek v1.16 (8.9, H11.47, H11.48, H11.51). Referentie voor wat meetelt is het goedgekeurde `kader.json`, versie 1. De meegegeven bronscriptuitkomst is: 123 verwijzingen over beide JSON-bestanden, alle ok. Daarnaast zijn bronnen opnieuw opgehaald en op betekenis gelezen (zie onderaan). Mechanisch gecontroleerd: alle 22 koppelingen verwijzen naar een bestaand subdoel, kennislacune of groep in `kader.json`, en de gekoppelde subdoelen horen bij het genoemde subthema. De zoektocht dekt alle tien groepen en alle zes stromingen. Een koppeling aan context of een kennislacune is volgens 8.9 toegestaan.

## Blokkerende punten, grootste invloed eerst

1. **Een breed gemeten probleem ontbreekt: moeite met rondkomen, financiele zorgen en problematische schulden.** Bestand `signalering.json`, `problemen[P-04]` (klasse, omvang, koppeling `geen`) en het ontbreken van een record voor de cijfers hieronder; tevens `signalering.md`, Conclusie ("Drie signalen hebben koppeling geen"). P-04 neemt uit Eurostat `ilc_mdes09` (BES-SIG-017) alleen de kleinste cel, "grote moeite" (1,7 procent), noemt dat "geen groot aandeel" en laat het bij `geen`, terwijl de toelichting zelf zegt dat de cel "SOME" niet is geopend. Ik heb de volledige respons voor NL 2025 opgehaald (zelfde dataset, zelfde filters, alleen `lev_diff` weggelaten): grote moeite 1,7, moeite (DIF) 5,6, enige moeite (SOME) 12,5 procent van de huishoudens. Dat is samen circa 20 procent met minstens enige moeite en 7,3 procent met moeite of grote moeite. Daarnaast staat in de al geregistreerde en geopende CBS-pagina SDG 1 (BES-SIG-010, 20-5-2026): 28,1 procent van de bevolking van 18+ maakt zich in 2025 veel zorgen over de financiele toekomst, en 8,6 procent van alle huishoudens heeft op 1 januari 2025 geregistreerde problematische schulden. Geen van deze drie cijfers staat als probleem in `signalering.json`; P-05 (schulden) rust alleen op een ombudsmanzin en NVVK-aanmeldingen en is `signaal`. Bron 1 uit 8.9 (representatieve meting bij een substantieel deel van de bevolking) is hier ruim gehaald; het kader meet wel `betalingsachterstand` en `armoederisico`, maar geen beleving van rondkomen, geen financiele zorgen en geen geregistreerde problematische schulden. Herstel: registreer deze problemen als `breed` met een koppeling (bijvoorbeeld `betalingsachterstand` met een kennislacune voor de definitieverschillen, of een nieuwe contextindicator), verwijder de redenering "1,7 procent is klein" uit P-04, en pas de telling in `signalering.md` aan. **Dit blokkeert volgens 8.9 en H11.47b omdat een zelf gemist, breed gemeten probleem het kader aantoonbaar onvolledig maakt en de beoordeling van het schuldenthema en de armoedekloof kan veranderen.** Route: **onderzoeker**.

## Evenwicht van de zoektocht

Alle tien groepen uit `kader.json` en alle zes stromingen staan in `zoektocht`; de stromingen zijn bereikt via partijprogramma's (GL-PvdA, D66, CDA, VVD, PVV) en voor de marktkant via VNO-NCW en ZZP Nederland, voor de arbeidskant via FNV, ANBO-PCOB en NVVK. Dat is voldoende evenwichtig voor een eerste signalering; de klachten van werkgevers en zelfstandigen zijn dun maar aanwezig. Drie groepen (overig-zonder-inkomen, institutioneel, overig-buiten-statistiek) zijn eerlijk als `gevonden: false` gemeld en geven geen reden voor een blokkade. Partijposities worden als positie beschreven ("wil", "noemt"), niet als feit; de brontypelijst is bij partijpunten terecht leeg gelaten.

## Klasse en koppeling per record met klasse breed

- P-01 (23 procent noemt inkomen, armoede of verschillen): klopt met BES-SIG-001, tabel 2, kolom voorjaar 2026 (23; cluster 35). Open trefwoordvraag, correct beschreven, koppeling `armoederisico` met uitleg dat de vraag geen armoede meet. Goed.
- P-02 (3,1 procent CBS-armoede): klopt met BES-SIG-012 (551 duizend, 3,1 procent, 2024). Koppeling KL-BES-003 klopt.
- P-03 (13,4 procent): klopt met BES-SIG-010. Koppeling `armoederisico` klopt.
- Er is geen brede klacht met koppeling `geen`, behalve de ontbrekende hierboven. De drie signalen met `geen` (P-04, P-17, P-19) zijn voor P-17 en P-19 terecht signaal; P-04 hoort na punt 1 anders.

## Herstelpunten

1. **P-04 en P-17: brontype en vraag.** P-17 (SCP etnografie, geen steekproef) staat met brontype `gemeten`; dat is geen gemeten beleving in de zin van 8.9. Gebruik `instantie` of laat het veld leeg met de toelichting dat het kwalitatief is.
2. **Dunne opbrengst herstellen.** WW-ontvangers, de drie restgroepen, burgerinitiatieven (Iederin, LSVb, Armoedecoalitie, Voedselbank-signalen) en PvdD zijn niet bereikt. De beperkingen zijn eerlijk vermeld; trek er geen afwezigheid uit af. Open bij herstel de PvdD-tekst gericht (de stroming `groen` loopt nu alleen via GL-PvdA).
3. **Nibud.** Het Nibud meldt in juni 2026 dat 38 procent van de huishoudens moeilijk rondkomt (zoekresultaat, zelf niet geopend en dus niet als bron gebruikt). Open het primaire rapport en neem het, als het representatief blijkt, op bij punt 1.
4. **P-08 (ANBO-PCOB, 46 procent van 3,7 miljoen).** Terecht `signaal`, want panel (6.786 senioren, Nationaal Seniorenpanel). Zet in `omvang` expliciet dat het een panel is en geen steekproef van alle 65-plussers; de bron zegt dat zelf, de eenheidstekst niet.
5. **Aantallen en telling.** `signalering.md` noemt 22 records, 3 breed en drie met `geen`; werk die getallen bij na punt 1.
6. **P-14 en P-12.** Beide verwijzen naar `wia-toegang` en `voorwaarden-bijstand`, beide contextindicatoren zonder schaal. Dat is toegestaan; vermeld dat de koppeling een context is en geen meetellend subdoel, zoals bij P-01 al gebeurt.

## Verbeterpunten, niet blokkerend

- Geef bij `omvang` altijd de bronpopulatie (huishoudens, personen, 18+) naast het getal; P-04 en P-16 doen dat al, P-18 en P-22 niet volledig.
- Neem bij elke partijpositie het paginanummer of de paragraaf op waar het fragment staat, zodat het citaat bij tweekolomsteksten terug te vinden is.

## Gecontroleerde claims en uitkomst

Eigen heropening op 2026-11-26 (bronnen opnieuw opgehaald, pdf met pdftotext, Eurostat via API).

| Claim | Bron en vindplaats | Uitkomst |
|---|---|---|
| P-01, 23 procent, cluster 35 | BES-SIG-001, tabel 2, voorjaar 2026 | Klopt; open vraag, geen armoedemeting. |
| P-02, 3,1 procent, 551 duizend | BES-SIG-012, samenvatting | Klopt. |
| P-03, 13,4 procent | BES-SIG-010, SDG 1 | Klopt. |
| P-04, 1,7 procent | BES-SIG-017, ilc_mdes09 | Getal klopt; framing "klein" onvolledig. Volledige respons: GRT 1,7, SOME 12,5, DIF 5,6, FEASY 23,8, EASY 36,1, VEASY 20,3. |
| P-05, ombudsman en NVVK, 13 dagen | BES-SIG-003, hoofdstuk Armoede; BES-SIG-013 | Citaten kloppen; het is institutioneel signaal, geen prevalentie. |
| P-08, 46 procent en 13 procent | BES-SIG-015, ANBO-PCOB | Klopt; panel met 6.786 deelnemers. |
| P-06, 16.385 mensen te lage WIA | BES-SIG-004, samenvatting | Klopt (minimaal 16.385, bandbreedte tot 20.645). |
| P-16, 1 op 28 kinderen | BES-SIG-003, hoofdstuk Armoede | Klopt (CBS, geciteerd door de Kinderombudsman). |
| P-18, 0,2 procent bijstandskoopkracht | BES-SIG-011 | Klopt; de bron zegt dat de energietoeslag wegviel, niet dat de koopkracht daalde. De toelichting in het record is daarmee consistent. |
| P-12, kostendelersnorm CDA en GL-PvdA | BES-SIG-009 en BES-SIG-005 | Citaten staan er; positie, geen feit. |
| P-20, 19 procent inkomenstekort | BES-SIG-012 | Klopt, Nederlandse methode, niet optellen met 16,0 uit SDG 1. |
| Ontbrekend: 28,1 procent zorgen, 8,6 procent problematische schulden | BES-SIG-010, SDG 1 | Staan in de al geregistreerde bron. |

## Wat ik niet controleerde

De overige partijprogrammafragmenten (P-07, P-10, P-11, P-13, P-14, P-19, P-21) heb ik op de groene bronscriptuitkomst beoordeeld, niet opnieuw in de volledige programma's gelezen. BES-SIG-002 (SCP etnografie), BES-SIG-016 (VNO-NCW) en BES-SIG-018 (ZZP Nederland) zijn niet inhoudelijk heropend. Het Nibud-cijfer (38 procent) is alleen als zoekresultaat gezien. Ik heb niet beoordeeld of de voorgestelde koppelingen na punt 1 het kader laten veranderen; dat is aan de onderzoeker.

## Verslag aan de hoofdagent

Oordeel: afgekeurd. Blokkerend (route onderzoeker): een breed gemeten probleem ontbreekt, namelijk moeite met rondkomen (Eurostat NL 2025: circa 20 procent minstens enige moeite, 7,3 procent moeite of grote moeite), financiele zorgen (28,1 procent) en geregistreerde problematische schulden (8,6 procent van de huishoudens), terwijl P-04 alleen de kleinste cel (1,7 procent) gebruikt en `geen` koppelt. Overige bevindingen zijn herstelpunten. Bronnen, klassen van P-01 tot en met P-03 en de overige gecontroleerde cijfers kloppen.
