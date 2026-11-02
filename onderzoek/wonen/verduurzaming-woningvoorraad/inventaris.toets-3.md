# Inventaris verduurzaming-woningvoorraad, ronde 3

Datum: 2026-11-02. Toetser: pc-toetser. Peildatum inventaris: 2026-10-31. Toetskader: pc-toetser v1.7, methodiek v1.9 (4.2, 4.4 en H11.47-50, inclusief de verduidelijking over de natuurlijke ondergrens), bronarchitectuur en onderzoek/README.md.

Getoetst: `inventaris.json`, `inventaris.md` en `bronnen-inventaris.json`. Dit is de laatste, beperkte hertoets volgens H11.48: uitsluitend het blokkerende punt uit `inventaris.toets-2.md` en de wijzigingen van herstelcommit `efaa2f6c68c8551b54ef859203f7d362384805a6`. De drie bestanden zijn na die commit inhoudelijk niet meer gewijzigd. Meegegeven bronscriptresultaat: alle verwijzingen ok. De volledige URL- en citaatcontrole is niet herhaald; de relevante bronnen hieronder zijn zelfstandig geopend.

## Oordeel: **goedgekeurd**

Het blokkerende punt is opgelost: het aan de verplichte extra hybride pompen toegerekende ISDE-deel van 106 miljoen euro staat eenmaal in `m-isde`. `m-hybride-norm` bevat de private rest plus afzonderlijk 5 miljoen uitvoering. De aftrek vervalt volgens de toelichting als ISDE wordt geschrapt. De toedeling is expliciet een aanname met een ruime kostenband, geen beweerde begrotingsuitsplitsing voor 2030. Dat is toegestaan onder 4.4 en H11.47.

Het herstel introduceert geen aangetoonde nieuwe integriteits- of materiële fout. De vorige beoordeling van overige inventarisonderdelen wordt niet heropend. De ankerschaalregels raken dit herstel van kostenboekingen niet; er zijn geen kaderschalen gewijzigd. `inventaris.json.status` is op `goedgekeurd` gezet; andere inhoud is door deze toets niet aangepast.

## Blokkerende punten

Geen.

## Afhandeling van het punt uit ronde 2

1. **Dubbele telling hybride norm en ISDE: opgelost.** `m-hybride-norm.kosten` is gewijzigd van 1.350 (675 tot 2.700) naar 1.244 (622 tot 2.488) miljoen per jaar. De bijbehorende toelichtingen in `m-isde`, de norm, `p-huidig` en de leesbare inventaris beschrijven dezelfde boeking. Subsidie blijft in ISDE, normuitvoering blijft apart en verplichte private aanschaf wordt na de toegerekende bijdrage geboekt. De labelnorm wordt voor haar subsidieaftrek aan SVOH toegerekend en claimt geen deel van dezelfde ISDE-toedeling. Alle vooraf samengestelde pakketten met de hybride norm behouden ISDE; alle pakketten met de labelnorm behouden SVOH. De hersteltekst legt ook vast dat de betreffende aftrek vervalt als de subsidiepost vervalt.

## Zelf gecontroleerde claims en berekeningen

Bronnen geopend op 2026-11-02. Bedragen in miljoen euro, behalve waar euro per pomp staat. Bronwaarden en veronderstellingen zijn afzonderlijk beoordeeld. De steekproef blijft binnen het herstel.

| # | Claim en vindplaats | Resultaat |
|---|---|---|
| 1 | [WON-1524, Milieu Centraal, kostentabel](https://www.milieucentraal.nl/energie-besparen/duurzaam-verwarmen-en-koelen/hybride-warmtepomp/): 6.200 euro bruto | Bevestigd, inclusief plaatsing en btw; subsidie gaat daar nog van af. |
| 2 | WON-1524: 8.300 euro met nieuwe ketel en 2.125 euro subsidie | Bevestigd. Het gebruik van 6.200 als meerkosten bij ketelvervanging blijft een benoemde aanname. |
| 3 | [WON-1525, Installatie.nl, 30 januari 2025](https://www.installatie.nl/nieuws/markt-cv-ketels-weer-op-ouderwets-niveau/): 434.000 ketels en 110.000 warmtepompen | Bevestigd als leveringen in 2024. Het zijn geen gemeten additionele woningvervangingen in 2030; die extrapolatie is als aanname beschreven. |
| 4 | `m-hybride-norm`: helft van de ketelstroom, bruto aanschaf en onbegrensde subsidie | 0,5 × 434.000 = 217.000; × 6.200 euro = 1.345,4. Subsidie op alle pompen zou 461,125 zijn, meer dan 347. Die onbegrensde aftrek wordt terecht niet gebruikt. |
| 5 | [WON-1503, KGG-begroting, ISDE-regeling, 2030](https://www.rijksfinancien.nl/memorie-van-toelichting/2027/OWB/XXIII) | 346.991 × 1.000 euro = 346,991, afgerond 347 subsidie. De geraamde 7 uitvoering is afzonderlijk herkenbaar. |
| 6 | [WON-1504, RVO, stand van zaken 2025](https://www.rvo.nl/subsidies-financiering/isde/budget): particuliere warmtepompen | 181,1 bevestigd. |
| 7 | WON-1504: zakelijke warmtepompen | 35,0 bevestigd; samen met particulier 216,1. |
| 8 | WON-1504: totale claim 2025 | 469,1 bevestigd, peildatum 05-01-2026. Het gaat om een deels geschatte aanvraagclaim, niet uitsluitend uitbetaalde subsidie. |
| 9 | `m-hybride-norm`: verdeling budget 2030 naar warmtepompen | 216,1 / 469,1 × 347 = 159,8523, afgerond 160. De toepassing van het aandeel uit 2025 op 2030 is expliciet een aanname. |
| 10 | `m-hybride-norm`: toerekening aan extra normstroom | 217 / (217 + 110) × 160 = 106,1774, afgerond 106. Zonder tussenafronding: 106,0793, eveneens 106. Het bedrag blijft binnen 347. |
| 11 | `m-hybride-norm`: private rest, totaal en band | Geboekt: 1.345 - 106 = 1.239 private rest; + 5 uitvoering = 1.244. Zonder tussenafronding is het totaal 1.244,3207, eveneens afgerond 1.244. De band 622 tot 2.488 is half tot dubbel. Budgettair blijft bij de norm alleen 5 uitvoering, band 2 tot 10. |
| 12 | [WON-1508, ontwerpbesluit, §5.1.4, p. 18](https://zoek.officielebekendmakingen.nl/blg-1262698.pdf), in samenhang met [WON-1502, VRO-begroting, artikel 2](https://www.rijksfinancien.nl/memorie-van-toelichting/2027/OWB/XXII): labelsubsidie en SVOH | Private investering 1.798,186233 en gemiddeld 25% bevestigd. Bij de aangenomen twintigjarige uitsmering is het subsidiedeel 22,4773. SVOH 2030 is 25,761, afgerond 26; de toedeling past daarin, zonder tweede claim op ISDE. Dit bewijst ruimte voor de boeking, geen gemeten verdeling van subsidieontvangers. |
| 13 | `m-label-efg.kosten`: ongewijzigde raming na gewijzigde subsidietoedeling | (0,75 × 1.798,186233 + 77,718814) / 20 + 20 = 91,3179, afgerond 91. Het herstel verandert de financieringstoedeling en niet het bedrag of de populatie. |
| 14 | [WON-1523, Techniek Nederland, p. 3](https://www.tweedekamer.nl/downloads/document?id=2025D15017), gewijzigde basiszin in `m-gl-waterzijdig` | De ongeveer 10% betreft de slagingskans van de offertepost. De tekst noemt dit nu terecht geen landelijke nulmeting en benoemt het additionele aandeel als aanname. De raming blijft 0,8 × 434.000 × 500 euro = 173,6, afgerond 174. |
| 15 | WON-1504, opsomming subsidiabele ingrepen; `m-gl-waterzijdig` | Geen afzonderlijke subsidiepost voor waterzijdig inregelen aangetroffen in deze opsomming. Het herstel trekt hier geen fictief ISDE-deel af. |

Screenshots van de twee PDF's gaven een cachefout. De beschikbare tekstlagen zijn gelezen; tabelkolommen en populaties zijn daarin herkenbaar. De broncontrole is daardoor niet als visuele PDF-controle gerapporteerd.

De dubbelboeking is ook als identiteit gecontroleerd: private normkosten plus het toegerekende publieke subsidiedeel geven samen weer de bruto aanschaf. Met de geboekte bedragen: 1.239 + 106 = 1.345. De 106 is een deel van de ISDE-post, geen extra post boven op 347. De andere ISDE-uitgaven en de uitvoering blijven afzonderlijk bestaan. Dit is een controle van kosteninvoer, geen berekening van beleidsscores.

## Herstelpunten en verbeterpunten, niet blokkerend

Er zijn geen nieuwe herstelpunten vastgesteld die deze inventarisronde verlengen. Het herstel heeft de eerdere basiszin over waterzijdig inregelen verduidelijkt. De aandachtspunten uit ronde 2 voor de volgende fase blijven gelden:

1. Leg in het neutrale sjabloon de subsidieafhankelijkheden voor zowel ISDE als SVOH vast, ook voor varianten die lokaal zoeken later toevoegt. De verdeling naar warmtepompen, de normstroom en het gebruik van SVOH voor de labelnorm zijn rekenaannames. De begrotingsruimte bevestigt geen feitelijke verdeling naar die ingrepen. Controleer bij beslissende maatregelen opnieuw de toedeling, de jaarbasis en gedeelde woningen volgens H11.49. Maak daarbij ook de verschillende investeringsbases van SP en de labelnorm vergelijkbaar.
2. Synchroniseer de leesbare status bij de volgende inhoudelijke bewerking door de maker. `inventaris.md` vermeldt nog concept; de toetser wijzigt volgens de opleverregel alleen de JSON-status en het toetsrapport.

Deze aandachtspunten vragen geen vierde inventaristoets. De volledige kosten-, budget- en effectentoets van beslissende maatregelen blijft onderdeel van de dossiertoets.

## Gerichte technische controle

Een Python-controle in het geheugen slaagt voor geldige JSON, unieke maatregel- en bron-ID's, volledige bronobjecten met bestaande bron-ID's, bestaande pakketverwijzingen zonder doublures, overeenkomst tussen huidige vlaggen, `huidigBeleid` en `p-huidig`, geordende bedragen en banden, half-dubbelbanden bij geschatte kosten en behoud van de benodigde subsidieposten in de vooraf samengestelde pakketten. Resultaat: 55 maatregelen, 23 huidig, negen pakketten, 26 bronnen en 226 bronobjecten. De bovenstaande bedragen zijn onafhankelijk met `decimal.Decimal` nagerekend.

De oplevercontrole vergelijkt de JSON met de versie vóór deze toets: uitsluitend de hoofdstatus mag verschillen. Alleen `inventaris.json` en dit rapport behoren tot deze oplevering. Er is geen applicatiecode gewijzigd; een build is voor deze toets niet van toepassing.

## Verslag aan de hoofdagent

Oordeel: goedgekeurd, inventaris verduurzaming-woningvoorraad, ronde 3.
Blokkerende punten: geen; de dubbele telling tussen hybride norm en ISDE is opgelost.
