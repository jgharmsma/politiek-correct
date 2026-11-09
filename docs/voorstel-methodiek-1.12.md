# Voorstel methodiek v1.12: gewicht van bijeffecten

Status: **voorstel**, opgesteld door de hoofdagent op 2026-11-09 en herzien na een architectuurreview (Arlo) op dezelfde dag. Dit is een waardekeuze en de eigenaar beslist. Er is nog niets aan het rekenmodel of de site veranderd.

## 1. Waarom

Bij woningbouw komt het hele verschil tussen huidig beleid en het voorstel uit kosten (ongeveer 6 punten) en bijeffecten (ongeveer 12 punten), en niets uit de meetcijfers. Bij verduurzaming en dakloosheid komt vrijwel het hele verschil uit bijeffecten. Een lezer ziet dan een score over woningbouw die eigenlijk over iets anders gaat.

## 2. Hoe het nu werkt

- Een **effect op een subdoel** (bijvoorbeeld het woningtekort) verandert de score van dat ene subdoel. De pakketwaarde is het gemiddelde van de meetellende subdoelen plus het kostensubdoel. Bij Wonen zijn dat 3 onderdelen (huur, koopmarkt, verduurzaming) of 4 (woningbouw, dakloosheid). Een klein indicatief effect (2% van de schaal, 2 punten op dat subdoel) levert daardoor 0,5 tot 0,67 punt pakketwaarde op.
- Een **bijeffect** (neveneffect of check, schaal -2 tot +2) telt per stap 2 punten (band 0 tot 4) en gaat direct bij de pakketwaarde op. Eén stap op één uitkomstdoel weegt dus **3 tot 4 keer** zoveel als een klein effect op een gemeten doel, ongeveer tweederde van een groot effect.
- Bijeffecten tellen op over alle uitkomstdoelen, met per maatregel één gedeelde trekking. Een maatregel met -1 op vier uitkomstdoelen kost gemiddeld 8 punten.

Dit is een correcte uitvoering van de huidige tekst van 6.1: daar worden neveneffecten bij de subthemascore opgeteld, na het middelen. Het is dus geen fout in de code, maar een waardekeuze die bij het vaststellen (v1.2) niet zo zichtbaar was.

**Het eigenlijke gat:** de schaal -2..+2 is voor de scorer niet geijkt. Nergens staat wat "-1 op klimaat" betekent ten opzichte van een effect op een subdoel. Daardoor is elk gewicht, ook het huidige, een keuze zonder anker.

## 3. Opties

| Optie | Wat | Voor | Tegen |
|---|---|---|---|
| **A. Zo laten** | 2 punten per stap, direct opgeteld | Gewicht van een bijeffect is in elk kader gelijk; checks wegen stevig mee | Bijeffecten bepalen in drie van de vijf subthema's vrijwel de hele uitkomst; tekst 6.1 moet dan uitleggen dat een stap 3 tot 4 keer een klein effect is |
| **B. Delen door het aantal onderdelen** | Een stap weegt als een klein effect op één onderdeel | Verschil gaat weer over het subthema zelf | Gewicht hangt af van hoeveel subdoelen een kader toevallig heeft; checks (H9.9) wegen bijna niets meer (-2 op klimaat is 1 tot 1,3 punt) |
| **C. Halveren** | 1 punt per stap | Eenvoudig | Geen onderbouwing voor de factor |
| **E. Bijeffecten als één extra onderdeel** | Alle bijeffecten samen vormen één onderdeel van het gemiddelde, zoals het kostensubdoel, met een vastgelegde betekenis per stap | Uitlegbaar ("bijeffecten tellen samen als één doel"); past bij hoe kosten al werken | Gewicht per bijeffect hangt nog steeds af van het aantal subdoelen; vraagt een keuze voor de grootte van een stap |
| **F. De schaal ijken** | In de scorer-instructie vastleggen wat -1 en -2 betekenen, bijvoorbeeld in dezelfde klassen als subdoelen (klein, middel, groot) | Gewicht en scoring passen bij elkaar; dit dicht het eigenlijke gat | Vraagt waarschijnlijk een herscoring van de bijeffecten |
| D. Weglaten (alleen ter vergelijking) | Bijeffecten tellen niet | | Niet verdedigbaar: klimaat, vrijheid en houdbaarheid zijn verplichte checks |

## 4. Wat het oplevert bij Wonen

Doorgerekend op de vijf goedgekeurde Wonen-dossiers, met dezelfde seed als de publicatie. Variant A geeft precies de gepubliceerde scores. "Herkomst" is het verschil tussen huidig beleid en voorstel, uitgesplitst in meetcijfers / kosten / bijeffecten (punten). E is niet apart doorgerekend; numeriek ligt E dicht bij B.

| Subthema | A (nu live) | B | C | D |
|---|---|---|---|---|
| Huur | 78, aantoonbaar; 4 / -1 / 18 | 90, aantoonbaar; 9 / 0 / 1 | 88, aantoonbaar; 7 / 0 / 5 | 87, aantoonbaar; 13 / 0 / 0 |
| Woningbouw | 83, niet aantoonbaar; 0 / 6 / 12 | 87, aantoonbaar; 4 / 6 / 3 | 84, aantoonbaar; 4 / 6 / 6 | 88, aantoonbaar; 8 / 4 / 0 |
| Koopmarkt | 73, aantoonbaar; 12 / 0 / 15 | 83, aantoonbaar; 12 / 0 / 5 | 81, aantoonbaar; 12 / 0 / 8 | 87, aantoonbaar; 13 / 0 / 0 |
| Verduurzaming | 87, niet aantoonbaar; 2 / 1 / 11 | 94, niet aantoonbaar; 2 / 2 / 3 | 92, niet aantoonbaar; 2 / 1 / 5 | 97, aantoonbaar; 3 / 0 / 0 |
| Dakloosheid | 90, niet aantoonbaar; 0 / 0 / 10 | 97, aantoonbaar; 2 / 1 / 1 | 95, niet aantoonbaar; 0 / 0 / 5 | 96, aantoonbaar; 3 / 0 / 0 |
| **Wonen gemiddeld** | **82** | **90** | **88** | **91** |

Bij B verandert het voorstel in vier subthema's (bij koopmarkt alleen de score):

- **Woningbouw:** acht maatregelen erbij (stikstofgrens, grondbelasting, goedkope leningen aan corporaties, extra storting in het WSW, inbrengwaarde op gebruikswaarde, btw 9% op betaalbare nieuwbouw, leegstandsheffing, vrijstelling vennootschapsbelasting voor corporaties) en vier eruit (betaalmix, envelop, realisatiestimulans, Wet regie). Twee groepen gaan erop vooruit en twee achteruit, in plaats van vier achteruit. Acht van de elf toevoegingen in D zitten ook hierin.
- **Huur:** 11 wijzigingen in plaats van 13.
- **Dakloosheid:** evenveel wijzigingen, maar andere; het aantal groepen dat erop vooruitgaat daalt van 4 naar 1.
- **Verduurzaming:** de thuisbatterijen vallen uit het voorstel.

De gevoeligheidsanalyse (robuustheid) is voor B, C en D niet doorgerekend.

## 5. Wat de eigenaar moet weten voor het besluit

1. **Elke verlaging maakt de scores hoger, niet lager.** Wonen gaat van 82 naar 88 (C) of 90 (B). Het lage oordeel kwam voor een groot deel uit bijeffecten. Het gewicht hoort niet te worden gekozen op de uitkomst, maar op wat klopt.
2. **B en C zijn geen herstel van een fout, maar een nieuwe waardekeuze.** De huidige code doet wat 6.1 zegt.
3. **Onder B wegen de verplichte checks bijna niet meer.** De pakketten van B lijken meer op "bijeffecten weglaten" dan op het huidige model. Dat botst met H9.9 (checks met gelijk gewicht).
4. **Zonder ijking is elke factor willekeurig.** Pas als vastligt wat een stap op de bijeffectenschaal betekent (F), is er een goed antwoord op de vraag hoe zwaar hij moet wegen.
5. **De afstand tot "matig tot zwak" moet uit onderzoek komen, niet uit het gewicht.** Een lagere en geloofwaardige score komt uit beter gemeten effecten en minder bevroren maatregelen, zoals de analyse van 2026-11-08 liet zien.

## 6. Advies van de hoofdagent

- **Nu:** A laten staan op de site. Wisselen naar B of C vervangt een onderbouwd maar zwaar gewicht door een ander gewicht zonder anker, en kost vier herschreven en opnieuw getoetste publiekteksten.
- **Volgende stap:** F uitvoeren. Leg in de scorer-instructie vast dat een stap bijeffect dezelfde klassen gebruikt als een indicatief effect op een subdoel, en kies daarbij de vorm E (bijeffecten samen als één onderdeel naast subdoelen en kosten). Reken dat door met de gevoeligheidsanalyse aan en leg het daarna opnieuw voor.
- **Als je nu toch wilt kiezen tussen B en C:** C houdt de checks merkbaar mee laten wegen en verandert het voorstel minder; B is consequenter, maar laat de checks bijna wegvallen.

## 7. Uitvoering na een besluit

1. Rekenmodel: het gewicht als benoemde constante in `lib/rekenmodel/subthema.ts`, met een test, en A beschikbaar via configuratie zodat terugdraaien één regel is. De test op `lib/rekenmodel/rekenmodel.test.ts:381` (een sterk negatief neveneffect kan een keuze tegenhouden) moet dan opnieuw worden beoordeeld.
2. Methodiek 6.1, 9, H11.56 en de versietabel bijwerken.
3. Bij F: scorer-instructie aanpassen en de bijeffecten herscoren.
4. Vijf Wonen-subthema's opnieuw doorrekenen met de gevoeligheidsanalyse aan; publiekstekst herschrijven en toetsen waar het voorstel verandert; daarna publiceren. De vorige resultaten en teksten staan in git.
