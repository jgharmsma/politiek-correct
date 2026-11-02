# Voorstel methodiek v1.7: toetsen naar wat de uitkomst bepaalt

Status: **vastgesteld** door de eigenaar op 2026-11-02, zonder voorafgaande architectuurreview, als methodiek v1.7 (H11.47-49 en 4.4 stap 3). Opgesteld door de hoofdagent. De voorstellen gaan over het werkproces, niet over doelen, groepen of waardekeuzes; de politieke neutraliteit verandert niet.

## 1. Waarom

De eigenaar ziet vooral afkeuringen en vraagt of we onszelf te strenge regels hebben opgelegd. Het risico: weken werk en honderden euro's aan tokens zonder bruikbaar resultaat.

**Wat we proberen te doen** (H0): per subthema laten zien wat het best verdedigbare beleid is en hoe dat zich verhoudt tot het huidige beleid, zo dat een lezer de uitkomst kan vertrouwen en narekenen. Volledigheid en precisie zijn daarvoor middelen, geen doel. Een inventaris hoeft geen encyclopedie te zijn; hij moet volledig genoeg zijn dat het voorstel niet verandert als je iets toevoegt.

## 2. Wat de toetsrapporten laten zien

Alle toetsrapporten tot nu toe: 21 keer afgekeurd, 13 keer goedgekeurd. Bij Wonen is wel alles wat werd ingediend binnen drie rondes goedgekeurd; er is niets vastgelopen. Het probleem is dus niet dat er nooit een uitkomst komt, maar dat elk onderdeel gemiddeld twee rondes kost.

Indeling van de 48 blokkerende punten bij Wonen (eigen indeling van de hoofdagent, per punt nagelezen):

| Fase | Punten | Aard | Oordeel |
|---|---|---|---|
| Kader | 6 | dubbeltelling met Klimaat, verkeerde definitie, onjuiste reeksbreuk | echte fouten, bijna allemaal materieel |
| Dossier en rekenmodel | 9 | onbekende kosten als nul, kwetsbare groep overgeslagen, overlap verkeerd, percentage verkeerd omgekeerd | echte fouten in code en rekenwerk, materieel |
| Publiekstekst | 9 | onjuiste uitspraak over CPB en Raad van State, jargon, te brede beschrijving | echt, en belangrijk voor de geloofwaardigheid |
| Inventaris | 24 | zie hieronder | gemengd |

Bij de inventarissen vallen de punten in twee soorten:

- **Materieel** (ruwweg de helft): een serieus alternatief ontbreekt dat in het voorstel zou kunnen komen (groene varianten bij woningbouw, CU-renovatienorm), een bedrag verkeerd gebruikt (afroming en terugbesteding verwisseld, Volt-bedragen als vervangers, labelnorm met verkeerde populatie).
- **Niet materieel** (ruwweg de andere helft): kleine uitvoeringsposten die ontbreken (bijv. 2,35 miljoen Renovatieversneller, 5 miljoen uitvoering Groningen), een kostenzoekstap die niet is gedocumenteerd terwijl de maatregel toch al `onbekend` of `geschat` was, een budgettaire boeking die anders moet. Elk punt klopt, maar geen ervan verandert de score of het voorstel.

**Kern:** de toets in de kader-, dossier- en publieksfase werkt goed en vangt echte fouten. Bij de inventaris blokkeert de toetser ook op punten die de uitkomst niet kunnen veranderen. Dat komt door H7 stap 5: "een ontbrekende maatregel, groep, dekking of kostenpost" is blokkerend, zonder ondergrens. Bij 30 tot 60 maatregelen en alle partijprogramma's vindt een toetser die "ervan uitgaat dat er iets mis is" altijd zo'n post. Elke hertoets leest bovendien het hele bestand opnieuw en vindt dan nieuwe punten.

Een tweede, los punt: bij woningbouw hebben 27 van de 60 maatregelen kosten `onbekend`. Volgens H11.46 kan het voorstel die niet toevoegen of schrappen. De strengheid op kosten kost dus rondes én beperkt wat het voorstel kan worden.

## 3. Voorstellen

### A. Materialiteit als drempel voor blokkerend (H7 stap 5, nieuw H11.47)

Blokkerend is een fout van een van deze twee soorten:

1. **Integriteit, altijd blokkerend**, ongeacht de grootte: een bron die iets anders zegt dan beweerd, een aanname als bronwaarde, een verzonnen of niet geopende bron, sturende taal, herkomst die doorlekt naar het blinde scoren, een overtreden harde regel (6.2), een dubbele telling.
2. **Materieel**: een fout die de uitkomst zichtbaar kan veranderen. Dat is het geval als:
   - een kosten- of budgetbedrag van een maatregel er meer dan 25% en meer dan 10 miljoen euro per jaar naast zit;
   - een serieuze maatregel ontbreekt die een **eigen instrument** is (geen variant in bedrag of ingangsjaar van een maatregel die er al staat), of een kwadrant of stroming (5.1, 8.2) niet gedekt is;
   - een post van huidig beleid ontbreekt van meer dan 10 miljoen euro per jaar of met een eigen effect op een subdoel;
   - een groep of dekking ontbreekt.

Al het andere is een **herstelpunt** (zie B). De toetser zet bij elk blokkerend punt in één zin waarom het materieel is (bijv. "post is 91 tegen 78 miljoen, 17%, en verandert de kosten van de labelnorm").

*Waarom deze grens:* het kostensubdoel rekent in euro's per huishouden; 10 miljoen per jaar is ongeveer 1 euro per huishouden, ver onder wat een score zichtbaar verschuift (50 punten per 500 euro, H11.1). 25% valt bijna altijd binnen de band die een geschatte post al heeft (laag de helft, hoog het dubbele, 4.4).

### B. Herstelpunten zonder nieuwe toetsronde

- Herstelpunten verwerkt de maker in de volgende stap, samen met de verbeterpunten. Het bronscript controleert de nieuwe bronnen. Ze leiden niet tot een nieuwe toetsronde.
- De toetser van de volgende fase (dossiertoets) controleert steekproefsgewijs of ze zijn verwerkt.
- Een hertoets (ronde 2 of 3) controleert **alleen** de blokkerende punten van de vorige ronde en de wijzigingen daarvoor. Nieuwe bevindingen elders in het bestand mogen alleen blokkeren als ze onder integriteit (A.1) vallen; de rest wordt herstelpunt. Zo verschuift het doel niet per ronde.

### C. Diepte waar de uitkomst wordt bepaald

De volledige controle van kosten en bedragen verschuift van de inventaristoets naar de dossiertoets, en richt zich daar op de **beslissende maatregelen**: alle maatregelen in het AI-voorstel, alle geschrapte maatregelen van huidig beleid, en de maatregelen die in de gevoeligheidsanalyse het voorstel van richting veranderen. Het rekenmodel levert die lijst al (resultaat.json). Van de overige maatregelen kan een fout per definitie de uitkomst niet veranderen.

De inventaristoets controleert dan: volledigheid volgens A.2, integriteit volgens A.1, en een steekproef van minstens 10 claims.

### D. Kosten onbekend alleen bij onbekend volume (4.4 stap 3)

`onbekend` mag alleen als het **volume** (aantal woningen, personen, gevallen) niet te bepalen is. Is het volume wel bekend, dan maakt de onderzoeker een schatting met een eenheidsprijs uit een vergelijkbare maatregel of evaluatie, als `geschat` met ruime band. Het rekenmodel neemt die onzekerheid mee via de voorzichtige schatting (20e percentiel, 6.1), dus een grove schatting wint niet onterecht.

Gevolg: minder maatregelen bevroren op huidig beleid (H11.46), en minder discussie in toetsrondes over de vraag of er genoeg gezocht is.

### E. Toon van de toetsopdracht

`pc-toetser.md` houdt "zoek fouten, bevestig niet": dat vindt echte fouten. Toegevoegd wordt: "Orden je punten naar invloed op de uitkomst. Blokkeer alleen volgens H11.47; al het andere is een herstelpunt of verbeterpunt."

## 4. Wat niet verandert

- Bronscript, blind scoren, spiegelrun, meerdere runs, gevoeligheidsanalyse en controle op toevalstreffer. Die wegen al zwaarder dan het oordeel van de toetser (8.8).
- Integriteitsfouten blijven altijd blokkerend.
- Maximaal twee herstelrondes; daarna niet publiceren.
- De toets van kader, dossier en publiekstekst; die vindt materiële fouten.

## 5. Verwacht effect (schatting)

- Inventaris: van gemiddeld twee tot drie rondes naar één, soms twee. Dat scheelt per subthema één tot twee onderzoekersruns en één tot twee toetsruns.
- Dossiertoets: iets zwaarder, omdat de kostencontrole daar komt, maar beperkt tot de beslissende maatregelen.
- Voor de 4 resterende Wonen-subthema's en 6 nog niet begonnen thema's (circa 30 subthema's) is dat de grootste besparing in het hele traject.
- Risico: een niet-materiële fout blijft in een inventaris staan. Gevolg is beperkt, omdat hij per definitie de uitkomst niet verandert en in laag 3 zichtbaar is.

Dit is een schatting op basis van de rondes tot nu toe, geen meting.

## 6. Invoering

Bij vaststelling:

1. `docs/methodiek.md` naar v1.7: H7 stap 5, 4.4 stap 3, nieuw H11.47 en H11.48 (herstelpunten en reikwijdte hertoets), versietabel.
2. `.claude/agents/pc-toetser.md` en `pc-onderzoeker.md` aanpassen; de kopie van de methodiek in de blinde repo bijwerken.
3. Lopend werk: de herstelrondes van verduurzaming en dakloosheid lopen al en worden afgemaakt. Hun hertoets (ronde 2) gebeurt volgens v1.7. De dossiertoets van woningbouw start daarna volgens v1.7.

Aanbevolen: laat een onafhankelijke architectuurreview (Arlo) dit voorstel lezen voordat het wordt vastgesteld, zoals bij v1.6.
