# Voorstel methodiek v1.13: de maat van de beleidsscore

Status: **voorstel** van de hoofdagent, 2026-11-09, herzien na review door Arlo (sectie 7). De hoofdagent beslist over de methodiek; de eigenaar discussieert mee. Er is nog niets veranderd aan rekenmodel of site.

## 1. Waarom

Onder methodiek 1.12 is woningbouw eerlijk geschat: het beste alternatief verkleint het woningtekort aantoonbaar, van score 23 naar 34 op de meetlat (ongeveer 3,8 naar 3,2 procent van de woningvoorraad, rond 44.000 woningen), en bespaart ongeveer 200 euro per huishouden per jaar. Toch komt de beleidsscore op **90** (concept, nog niet getoetst). Een lezer leest dat als een 9: het huidige beleid is bijna optimaal. Dat is niet wat de berekening zegt.

## 2. Waar het misgaat

De beleidsscore is `100 - achterstand`, en de achterstand is het verschil in **pakketwaarde**: het **gemiddelde** van de onderdelen (meetellende subdoelen plus kostensubdoel), plus bijeffecten (4.3, 6.1).

- Door het middelen telt een verbetering op één doel maar voor 1/n mee. Bij woningbouw zijn er vier onderdelen; op twee daarvan (te krap wonen) verandert het alternatief vrijwel niets. De 11 punten op het woningtekort worden zo 2,5 punt.
- Daardoor komt een beleidsscore bij 3 tot 4 onderdelen zelden onder de 80: voor 20 punten achterstand is 60 tot 80 punten winst op de meetlat nodig. Zelfs als het beste alternatief het woningtekort volledig zou oplossen (van 23 naar 100), scoorde het huidige beleid op de meetcijfers nog ongeveer 81.
- Het getal hangt zo af van iets dat met het beleid niets te maken heeft: hoeveel andere doelen in het kader staan waarop het alternatief weinig verandert.

De keuze van het pakket verandert hier niet door: binnen een subthema is het aantal onderdelen vast, dus middelen of optellen geeft dezelfde volgorde van pakketten. Het gaat alleen om hoe de afstand wordt uitgedrukt.

## 3. Opties

| Optie | Wat | Voor | Tegen |
|---|---|---|---|
| **A. Zo laten** | 100 min gemiddelde achterstand | Geen werk | Bijna altijd 80+; leest als een rapportcijfer |
| **S. Achterstand als som (aanbevolen)** | 100 min de achterstand opgeteld over de onderdelen, begrensd op 0. Eén punt achterstand is één punt op de meetlat van één doel | Zelfde eenheid als een effect op een subdoel en als een bijeffect (H11.56); geen verdunning door doelen waar Nederland al top is; pakketkeuze verandert niet | Een kader met meer onderdelen kan een grotere achterstand hebben; getal kan op 0 uitkomen |
| R. Relatief tot de ruimte | Achterstand gedeeld door de ruimte tot 100 op alle onderdelen | Begrensd tussen 0 en 100 | Hangt af van hoe ver Nederland nu van de top staat, en de ruimte op het kostensubdoel is willekeurig |
| P. Alleen presentatie | Score blijft, de site toont vooral de winst in eigen eenheden | Geen methodiekwijziging | Het getal blijft misleidend staan |

## 4. Wat het oplevert (bestaande resultaten)

Woningbouw is onder 1.12 berekend (concept); de andere vier zijn nog onder 1.11 berekend en worden herzien, dus hun getallen zijn alleen ter illustratie.

| Subthema | Onderdelen | Achterstand (gemiddelde) | Nu (A) | Som (S), band | Herkomst onder S: meetcijfers / kosten / bijeffecten |
|---|---|---|---|---|---|
| Woningbouw (1.12, concept) | 4 | 10,1 | 90 | **59** (49-69) | 10 / 21 / 10 |
| Huur (1.11) | 3 | 21,8 | 78 | 35 (12-57) | 13 / -2 / 54 |
| Koopmarkt (1.11) | 3 | 26,5 | 73 | 20 (0-43) | 36 / 0 / 44 |
| Verduurzaming (1.11) | 3 | 13,1 | 87 | 61 (45-77) | 5 / 2 / 32 |
| Dakloosheid (1.11) | 4 | 10,1 | 90 | 60 (41-79) | 0 / 0 / 40 |

Onder S zegt woningbouw: het huidige beleid laat het equivalent van ongeveer 40 punten op één meetlat liggen, waarvan 10 op het woningtekort, 21 doordat het duurder is dan nodig en 10 door bijeffecten. Bij de 1.11-subthema's is goed te zien waarom die herzien moeten worden: daar komt het grootste deel uit de oude, ongeijkte bijeffecten.

## 5. Voorgestelde regel (S)

4.3, beleidsscore:

```
achterstand   = som over de onderdelen (meetellende subdoelen en kostensubdoel) van het verschil
                tussen voorstel en huidig beleid, plus de bijeffecten, in punten op de meetlat van één doel
beleidsscore  = 100 - achterstand, begrensd op 0
```

Daarbij een vaste duiding in woorden, gekoppeld aan de klassen van 5.3 (een klein effect is 2 punten, groot 10):

| Achterstand | Duiding |
|---|---|
| minder dan 5 | geen of nauwelijks beter beleid gevonden |
| 5 tot 15 | beperkt beter beleid gevonden |
| 15 tot 30 | duidelijk beter beleid gevonden |
| 30 of meer | veel beter beleid gevonden |

De site toont naast het getal de winst in eigen eenheden (bijvoorbeeld "ongeveer 44.000 woningen minder tekort" en "200 euro per huishouden per jaar goedkoper"), en de herkomst van de punten.

H11.56 blijft inhoudelijk gelijk: een bijeffect weegt als een effect van dezelfde grootte op één onderdeel; onder S is dat zonder deling, dus stap 1 is 2 punten en stap 2 is 10 punten, net als een klein en groot effect op een subdoel. De themascore blijft het gemiddelde van de subthema's.

## 6. Wat dit niet oplost

- Het geld weegt zwaar: 200 euro besparing per huishouden is 20 punten (H9.10). Dat is een bestaande waardekeuze; deze wijziging maakt hem alleen zichtbaarder.
- Een kader met meer onderdelen kan een grotere achterstand opbouwen. Kaders hebben 2 tot 5 meetellende subdoelen (4.1); de toetser let al op dat een subdoel niet dubbel meet (H11.33).
- De 1.11-subthema's blijven tot hun herziening op de oude maat met de melding "wordt herzien".

## 7. Herziening na review (Arlo) en besluit

Arlo bevestigt dat de som de pakketkeuze, de gevoeligheid, de controle en de robuustheid niet verandert (alleen een vaste factor binnen een berekening), en dat de getallen in sectie 4 kloppen. Hij wijst op een nieuw risico: een "100 min de som" met ondergrens 0 leest net zo goed als rapportcijfer, nu als onvoldoende, en de ondergrens gooit informatie weg. Besluit van de hoofdagent, op zijn advies (optie **S'**):

1. **Hoofdgetal is de achterstand zelf**, in punten op de meetlat van één doel, met band en een duiding in woorden: bijvoorbeeld "het huidige beleid laat ongeveer 40 punten liggen (31 tot 51): duidelijk beter beleid gevonden". Geen "100 min" meer en geen ondergrens. Het woord "beleidsscore" vervalt op de site; het heet **ruimte voor beter beleid**.
2. **Rekenregel:** de pakketwaarde wordt de som van de onderdelen plus de bijeffecten (geen deling meer door het aantal onderdelen). Eén punt is één punt op de meetlat van één doel; een klein effect is 2 punten, een groot 10, een bijeffect van stap 1 of 2 net zo (H11.56), en 100 euro per huishouden per jaar is 10 punten (H9.10).
3. **Duiding, vastgelegd vóór de herziening van de andere vier subthema's** en daarna niet op hun uitkomst aan te passen. De grenzen volgen de meetlat, niet de huidige uitkomsten: 10 punten is één groot effect op één doel of 100 euro per huishouden per jaar, 25 een kwart en 50 de helft van de afstand tussen het zwakste en het beste tiende van Europa op één doel. De indeling gebeurt op de **voorzichtige** schatting (het 20e percentiel uit de controle met onafhankelijke trekkingen, 6.1):

| Voorzichtige achterstand | Duiding |
|---|---|
| controle niet geslaagd (0 of minder) | geen aantoonbaar beter beleid gevonden |
| minder dan 10 | klein verschil met het beste gevonden beleid |
| 10 tot 25 | beperkt beter beleid gevonden |
| 25 tot 50 | duidelijk beter beleid gevonden |
| 50 of meer | veel beter beleid gevonden |

4. **Naast het getal** staan altijd: het aantal onderdelen, de herkomst (meetcijfers, kosten, bijeffecten), of het verschil op de meetcijfers alleen aantoonbaar is, en de winst in eigen eenheden per subdoel (bijvoorbeeld het woningtekort van 3,8 naar 3,2 procent van de woningvoorraad).
5. **Themagetal:** het gemiddelde van de achterstanden van subthema's die met dezelfde maat zijn berekend. Zolang subthema's verschillende maten hebben, toont de themapagina geen themagetal.
6. **Waardekeuze H9, nieuw:** de achterstand telt op over de onderdelen; een kader met meer onderdelen kan dus meer ruimte voor beter beleid tonen. De toetser behandelt dubbel meten door twee samenhangende subdoelen (H11.33) daarom als materieel.

Gevolgen met de huidige resultaten (alleen woningbouw is onder 1.12 berekend; de andere vier worden herzien en krijgen de nieuwe weergave pas daarna): woningbouw laat ongeveer 40 punten liggen (P50; band 31 tot 51), voorzichtig 34, dus "duidelijk beter beleid gevonden". Daarvan ongeveer 10 op het woningtekort, 21 doordat het duurder is dan nodig en 10 door bijeffecten.

**Aanleiding eerlijk vermeld:** deze wijziging komt voort uit de zorg dat een 90 als "bijna optimaal" leest. De rekenregel verandert geen enkele keuze; de duidingsgrenzen zijn afgeleid uit de meetlat en vastgelegd voordat de andere subthema's opnieuw zijn berekend.
