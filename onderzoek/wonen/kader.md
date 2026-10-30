# Kader Wonen (versie 1, concept)

Peildatum: 2026-10-30. Bronnen gecontroleerd: 2026-10-31. Status: concept, nog niet getoetst.
Methode: `docs/methodiek.md` v1.1, hoofdstuk 4 en 5.4, met de besluiten in H11 punten 11-14 (v1.2-concept). Formaat: `onderzoek/README.md`. Bron-ID's: `bronnen.json` (WON-001 t/m WON-018).

Alle 56 bronverwijzingen in `kader.json` zijn in deze run tegen de bron gecontroleerd: het citaat komt letterlijk (na samenvoegen van witruimte) voor in de tekst van de opgegeven URL. Bij datasets is het citaat de waarde zoals die in de API-respons staat; rij en kolom staan in `vindplaats`.

## 1. Opbouw

| Subthema | Status | Subdoelen (rol) |
|---|---|---|
| `betaalbaarheid-huur` (pilot) | uitgewerkt | overbelasting-lage-inkomens (verdeling), overbelasting-huur-marktprijs (doel), overbelasting-huur-gereduceerd (doel), netto-budgettaire-last (kosten), regulering-huurprijs (context, lacune); geen vrijheid-indicator (KL-WON-016) |
| `woningbouw-aanbod` | grotendeels | woningtekort (doel), overbewoning-lage-inkomens (verdeling), netto-budgettaire-last (kosten), doorlooptijd-woningbouw (vrijheid) |
| `koopmarkt-starters` | voorlopig | overbelasting-eigenaren-hypotheek (doel), toegang-starters (verdeling, lacune), eigenwoningbezit (context), netto-budgettaire-last (kosten), leennormen (context, lacune) |
| `verduurzaming-woningvoorraad` | voorlopig | warm-wonen-lage-inkomens (verdeling), efg-labels (doel, lacune), co2-woningen (doel, lacune), netto-budgettaire-last (kosten), administratieve-lasten-verduurzaming (vrijheid, lacune) |
| `dakloosheid-sociale-huur` | voorlopig | dakloze-mensen (verdeling), zoektijd-sociale-huur (doel, lacune), netto-budgettaire-last (kosten) |

Keuzes in de indeling:

- "Grond en ruimte" uit de startlijst (methodiek 3) is samengevoegd met woningbouw, omdat de indicatoren (tekort, doorlooptijd) dezelfde zijn. Grondbeleid komt terug als maatregel in de inventaris.
- "Dakloosheid" en "sociale huur" vormen samen één subthema, zoals in de startlijst.
- `dakloosheid-sociale-huur` heeft nog geen vrijheidsindicator. Methodiek 4.1 vraagt die zodra een kandidaatmaatregel een gebod, verbod, vergunningplicht of prijsregulering bevat. De verplichte urgentieregeling uit de Wet versterking regie volkshuisvesting (WON-012) is zo'n gebod; na de inventaris moet hier een vrijheidsindicator bij.

## 2. Schaal, percentielen en basislijn: rekenregels

**Schaal.** P10, P25, P75 en P90 zijn berekend over de 27 lidstaten in het meest recente jaar (2025) met lineaire interpolatie tussen rangposities (positie = (n-1) x p, zoals Excel PERCENTILE.INC). In `kader.json` staan `p10` en `p90` als statistische percentielen van de waarden. Bij `lager-beter` hoort 100 dus bij `p10` en 0 bij `p90`; dat omkeren doet het rekenmodel (methodiek 4.3). De waarden per land staan in paragraaf 7, zodat iedereen het na kan rekenen.

**Basislijn (standaardtrend, methodiek 4.3).** Er is geen planbureauprognose voor de Eurostat-indicatoren. Toegepast:

- helling = kleinste-kwadratenhelling over de laatste 10 meetjaren (2016-2025);
- waarde in jaar t = laatste meting + helling x (t - laatste meetjaar);
- band = van "geen verandering" (laatste meting) tot laatste meting + 1,5 x helling x (t - laatste meetjaar);
- begrensd op 0 en 100.

Startpunt (methodiek H11.11): de trend loopt vanaf de laatste meting, met de helling van een lineaire fit over de laatste 10 meetjaren. Alle standaardtrends in `kader.json` zijn zo berekend en nagerekend. De vlag `b` die Eurostat bij 2016 zet, valt op het begin van het venster 2016-2025; daarna zijn er 10 meetjaren zonder breuk, dus de gewone regel geldt.

Reeksbreuken (methodiek H11.12): telt een reeks binnen de laatste 10 jaar een breuk, dan geldt alleen de periode erna. Zijn dat minder dan 5 meetjaren, dan is de basislijn "geen verandering" (laatste waarde), met als band de laatste waarde tot de trend sinds de breuk (helling x 1, vanaf de laatste meting). In `kader.json` staat dit onder `basislijn.reeksbreuk`.

- RENT_MKT en RENT_FR: breuk 2021 (paragraaf 3). Op de grens van de regel: 2021-2025 zijn 5 meetjaren. Op aanwijzing van de hoofdagent is toch "geen verandering" toegepast, met band tot de trend sinds 2021.
- Dakloosheid: breuk 2022 (nieuwe CBS-methode), 3 meetjaren. Basislijn 33.000 voor 2030 en 2035, band tot 52.200 (2030) en 68.200 (2035).
- Woningtekort: prognose ABF Primos 2026 (geen standaardtrend).

## 3. Pilot: betaalbaarheid huur

### Indicatorkeuze

Er zijn drie Eurostat-indicatoren van de housing cost overburden rate gekozen: het aandeel personen van wie de woonlasten (inclusief energie, na aftrek van huurtoeslag) meer dan 40% van het besteedbaar inkomen zijn (WON-003). Eurostat gebruikt deze indicator in het Social Scoreboard van de Europese pijler van sociale rechten (WON-003). Zo zijn de schalen Europees en vergelijkbaar.

1. **overbelasting-lage-inkomens** (verdeling): personen onder 60% van het mediane inkomen, alle woonvormen. NL 2025: 29,9%. EU-27: P10 16,30, P90 44,76. NL zit ongeveer in het midden (EU-27-gemiddelde 29,0). De indicator omvat ook eigenaren, maar 68,6% van de Nederlanders onder 60% mediaan is huurder (WON-017). Standaardtrend: daling van 1,4 punt per jaar (2016: 42,9). Basislijn 2030 22,8 (19,3 tot 29,9), 2035 15,8 (8,7 tot 29,9).
2. **overbelasting-huur-marktprijs** (doel): huurders tegen marktprijs. NL 2025: 39,5%, boven de EU-P90 (37,56). Alleen Roemenië scoort hoger. Na de herindeling gaat het in NL vooral om de vrije sector (5,5% van de bevolking).
3. **overbelasting-huur-gereduceerd** (doel): huurders met een gereduceerde huur of zonder huur. NL 2025: 12,9%. EU-P10 2,95, P90 13,10. In NL gaat het vooral om de sociale huur (25,7% van de bevolking).
4. **netto-budgettaire-last** (kosten): volgt uit het rekenmodel. Noemer: 8.474.674 particuliere huishoudens (1 januari 2026, WON-009).
5. **regulering-huurprijs** (context, H11.14): aandeel huurwoningen met een wettelijke maximale huurprijs. Telt niet mee in de score. Er is geen waarde gevonden (KL-WON-001).

### Herindeling huurstatus in 2021 (belangrijk)

In de Eurostat-cijfers voor NL is de verdeling over de huurstatussen in 2021 plotseling veranderd. Eurostat markeert dat niet als breuk (WON-017):

| Jaar | Tenant, rent at market price | Tenant, reduced price or free |
|---|---|---|
| 2020 | 30,1% van de bevolking | 0,8% |
| 2021 | 4,0% | 25,9% |
| 2025 | 5,5% | 25,7% |

Tot en met 2020 telde vrijwel elke Nederlandse huurder als "marktprijs". Vanaf 2021 telt de meerderheid (vermoedelijk de gereguleerde en sociale huur) als "gereduceerd". Daarom springt de overbelasting bij RENT_MKT van 22,8% (2020) naar 40,7% (2021). Gevolgen:

- Volgens H11.12 telt alleen de periode na 2021. Basislijn RENT_MKT: 39,5 in 2030 en 2035, band 39,5 tot 39,55 (2030) en 39,6 (2035).
- Basislijn RENT_FR: 12,9 in 2030 en 2035, band 0 tot 12,9. De trend sinds de breuk (-2,84 per jaar) komt al voor 2030 op 0. De breuk staat ook in de `toelichting` van beide subdoelen.
- Hoe Eurostat de Nederlandse huurders indeelt, wijkt mogelijk af van andere landen (Zweden: 0,0% bij RENT_FR). De vergelijkbaarheid van indicator 2 en 3 is daardoor kleiner dan die van indicator 1.

### Nederlandse controlereeks

De CBS-woonquote (85949NED, WON-011) is een Nederlandse controlereeks. Het is geen subdoel. Gemiddelde woonquote in 2024 (voorlopig): corporatiehuurders 25,4%, huurders van een niet-corporatie 34,2%, huurders in het eerste inkomenskwintiel 33,0%, eigenaren 18,7%. Ook in deze reeks ligt de last bij particuliere huurders duidelijk hoger dan bij corporatiehuurders, net als bij Eurostat. Let op de definitie: de CBS-woonquote is een gemiddelde lastenquote, geen aandeel boven 40%.

### Richting

De richting "lager is beter" steunt op brede consensus:

- de Europese Commissie wil betaalbaar wonen bevorderen en kwetsbare groepen ondersteunen (WON-004);
- de indicator staat in het Social Scoreboard (WON-003);
- in de Nationale Prestatieafspraken hebben Rijk, corporaties, gemeenten en huurders afgesproken de huren gematigd te laten stijgen (WON-005).

Er is geen wettelijke of kabinetsnorm voor een maximaal aandeel overbelaste huishoudens gevonden, dus `politiekDoel` blijft leeg.

### Vrijheid

Volgens methodiek H11.14 meet "aandeel gereguleerde huurwoningen" regulering, en heeft die dus een politiek omstreden richting: het is een context-indicator. D5 telt mee via de verplichte vrijheidscheck per maatregel. Een vervangende vrijheid-indicator met breed gedragen richting zou administratieve lasten van huurregels bij gelijk doelbereik zijn. Daar is geen meting van gevonden (KL-WON-016), dus betaalbaarheid-huur heeft voorlopig geen vrijheid-indicator.

## 4. Overige subthema's (voorlopig)

**woningbouw-aanbod.**

- *Woningtekort*: 4,6% in 2026 (WON-013). Kabinetsdoel: 2% per woondealregio (WON-014). Basislijn volgens de Primos-trendprognose: 3,6% in 2031 en 1,9% in 2041. Daartussen lineair geïnterpoleerd: 3,8% in 2030 en 2,9% in 2035. Primos publiceert geen band, dus `laag` en `hoog` zijn leeg. Er is geen Europese vergelijking. De Nederlandse reeks in de huidige methode loopt pas vanaf 2018, dus de schaal (P10 3,48, P90 4,82) beslaat 9 jaar in plaats van 25 en is smal. Het kabinetsdoel van 2% ligt ver buiten die schaal. De Kamerbrief zegt dat bij een tekort onder 2% risico's op leegstand ontstaan; "lager is beter" geldt dus tot 2%.
- *Overbewoning lage inkomens* (Eurostat): 13,4%, dicht bij de EU-P10 (12,60), en vlak sinds 2016.
- *Doorlooptijd*: gemiddeld tien jaar van initiatief tot realisatie (WON-012). Eén puntschatting, zonder schaal.

**koopmarkt-starters.**

- *Overbelasting van eigenaren met hypotheek*: 1,1%, vrijwel gelijk aan de EU-P10 (1,02). Volgens de trend daalt de basislijn naar 0.
- *Eigenwoningbezit*: 68,8%. Dit is een context-indicator, omdat de richting omstreden is.
- *Toegang voor starters*: kennislacune. *Leennormen*: context-indicator volgens H11.14 (meet regulering), waarde nog niet uitgewerkt. Een vrijheid-indicator met breed gedragen richting is nog niet gevonden (KL-WON-011).

**verduurzaming-woningvoorraad.**

- *Woning niet warm kunnen houden, lage inkomens*: 21,3% in 2025, tegen 7,9% in 2016. De stijging begint in 2022, dus de trend komt vooral door de energieprijzen (KL-WON-015).
- *EFG-labels*: het politieke doel komt uit de NPA (corporaties uiterlijk 2028 zonder E-, F- en G-labels). De huidige waarde ontbreekt.
- *CO2-uitstoot woningen*: kennislacune. *Vrijheid*: administratieve lasten van verduurzamingsregels bij gelijk doelbereik (H11.14), waarde en bron nog niet gevonden (KL-WON-011).

**dakloosheid-sociale-huur.**

- *Dakloze mensen van 18 tot 65 jaar*: 33.000 op 1 januari 2024 (WON-010, voorlopig), tegen 26.600 in 2022. Politiek doel: einde van dakloosheid in 2030 (WON-012). Er is geen schaal, omdat vergelijkbare EU-data ontbreken en de reeks maar 3 jaar lang is. Breuk 2022 met 3 meetjaren erna, dus volgens H11.12 is de basislijn 33.000 voor 2030 en 2035, met band tot 52.200 en 68.200.
- *Zoektijd sociale huur*: kennislacune.

## 5. Groepsindeling (methodiek 5.4)

Dimensie: woonsituatie. Peildatum 1 januari 2024. Totaal 17.942.942 inwoners (WON-008). De groepen tellen precies op tot dit totaal.

| Groep | Personen | Bron | Onder CBS-armoedegrens | Kwetsbaar |
|---|---|---|---|---|
| eigenaar-bewoner | 11.341.200 | 86127NED | 0,6% | nee |
| huur-met-huurtoeslag | 2.443.800 | 86127NED | 9,4% (tot 125%: 43,8%; tot 150%: 64,6%) | nee |
| huur-zonder-huurtoeslag | 3.722.300 | 86127NED | 6,9% | nee |
| institutioneel | 289.000 | 85496NED | onbekend | nee (niet toetsbaar) |
| dak-en-thuisloos | 33.000 | 85616NED | n.v.t. | ja, per definitie |
| overig-particulier (rest) | 113.642 | berekend | onbekend | nee (niet toetsbaar) |

Toelichting en twijfels:

- **Huurstatus.** CBS splitst personen en armoede niet uit naar corporatie- en particuliere huur, wel naar huurtoeslag ja/nee. Daarom is huurtoeslag de scheidslijn (KL-WON-005). Aantallen huishoudens per type verhuurder (2024, 85949NED): corporatie 2.098.100, niet-corporatie 844.900, eigenaar 4.476.900. Particuliere verhuurders zijn geen aparte groep: als persoon wonen ze meestal in een eigen woning en vallen ze onder eigenaar-bewoners. Hun positie als verhuurder loopt via incidentie (methodiek 5.3). Inwonende woningzoekenden vallen in de groep van het huishouden waar ze wonen; anders zou iemand in twee groepen vallen.
- **Kwetsbaarheidscriterium (methodiek H11.13).** Gebruikt wordt de CBS-armoedegrens (CBS/SCP/Nibud, WON-007); die vervangt "niet-veel-maar-toereikend". Een groep is kwetsbaar als meer dan de helft eronder valt, of als de groep per definitie zonder buffer is. Uitkomst: alleen dak-en-thuisloos is kwetsbaar. De laagste inkomensgroep wordt daarnaast altijd door harde regel 6.2.1 beschermd, via het inkomenseffect "laag" in het rekenmodel. Vastgelegd in `groepsindeling.kwetsbaarCriterium`.
- **Restgroep.** De restgroep is rekenkundig bepaald: personen in particuliere huishoudens zonder waargenomen inkomen. Daarbij is aangenomen dat de CBS-schatting van dakloze mensen niet overlapt met de populatie van 86127NED of met institutionele huishoudens. Die aanname is niet geverifieerd (KL-WON-014).
- **Dakloosheid.** De CBS-schatting telt alleen mensen van 18 tot 65 jaar. Volgens organisaties in de sector is het werkelijke aantal hoger; dat is in deze run niet uit een primaire bron gehaald.

## 6. Kennislacunes

De volledige lijst staat in `kader.json` (KL-WON-001 t/m KL-WON-016). De belangrijkste voor de pilot:

- **KL-WON-001**: aandeel gereguleerde huurwoningen (context-indicator);
- **KL-WON-003**: reeksbreuk in de huurstatus in 2021 (basislijn opgelost met H11.12; officiële bevestiging van de herindeling ontbreekt nog);
- **KL-WON-004**: geen armoedecijfer voor institutionele huishoudens en de restgroep;
- **KL-WON-005**: geen uitsplitsing van groepen naar corporatie- en particuliere huur;
- **KL-WON-016**: geen vrijheid-indicator met breed gedragen richting voor betaalbaarheid-huur.

## 7. EU-27-waarden 2025 (voor narekenen schaal)

Bron: Eurostat API, geraadpleegd 2026-10-31.

- **ilc_lvho07a, onder 60% mediaan (overbelasting-lage-inkomens):** CY 7.6, HR 14.9, SK 15.4, RO 16.9, IE 17.1, SI 18.7, LT 20.2, FI 20.7, HU 21.2, IT 21.7, PL 21.9, LV 22.3, MT 23.0, PT 24.4, FR 25.4, BG 27.0, ES 28.3, NL 29.9, LU 30.4, BE 31.3, AT 32.1, EE 33.3, DE 35.0, CZ 43.4, SE 46.8, DK 59.8, EL 82.6.
- **ilc_lvho07c RENT_MKT:** FI 12.3, DE 13.2, CY 13.4, PL 14.4, AT 14.5, SK 16.8, LV 18.1, SE 18.4, FR 18.7, SI 19.7, HR 19.8, MT 21.5, IT 22.3, DK 23.0, LU 23.2, IE 24.0, BE 25.4, CZ 26.0, EL 26.0, ES 26.8, PT 27.2, LT 27.4, BG 31.7, EE 37.0, HU 38.4, NL 39.5, RO 56.0.
- **ilc_lvho07c RENT_FR** (26 landen, DK ontbreekt): SE 0.0, CY 1.7, PT 2.8, HR 3.1, MT 4.0, AT 4.2, PL 4.4, SI 4.4, IT 6.0, LV 6.3, SK 6.6, BE 7.4, CZ 7.7, BG 8.4, ES 8.4, FI 8.8, IE 9.1, DE 9.2, LT 9.5, LU 10.6, FR 10.7, RO 11.7, NL 12.9, HU 13.3, EE 14.1, EL 36.2.
- **ilc_lvho07c OWN_L:** CY 0.4, IE 0.8, BE 0.9, FR 1.1, NL 1.1, IT 1.3, HU 1.7, FI 1.8, MT 2.1, LU 2.2, SI 2.3, AT 2.4, HR 2.5, PT 3.0, ES 3.4, LT 3.8, CZ 4.3, RO 4.3, SE 4.6, LV 4.9, EE 5.6, PL 8.0, DK 8.9, SK 9.4, DE 13.0, BG 18.6, EL 22.2.
- **ilc_lvho05a, onder 60% mediaan:** CY 7.6, MT 7.7, IE 11.4, NL 13.4, SI 16.3, ES 17.9, PT 21.3, LU 22.6, BE 22.8, DK 25.7, LT 25.8, HR 26.9, EE 27.3, DE 27.4, FR 27.5, HU 28.7, FI 30.5, IT 35.2, EL 35.3, AT 37.5, PL 38.2, CZ 39.9, BG 40.3, SE 41.2, LV 42.2, SK 52.1, RO 52.6.
- **ilc_mdes01, onder 60% mediaan:** EE 5.7, FI 6.1, PL 7.3, LU 8.7, AT 9.0, SI 10.0, SE 10.1, IE 10.7, MT 10.9, DK 11.7, DE 12.6, CZ 12.8, LV 12.8, BE 13.2, HR 13.7, HU 16.8, IT 20.9, NL 21.3, RO 21.4, FR 23.5, SK 27.0, ES 28.3, PT 30.6, LT 31.6, BG 33.1, CY 34.6, EL 36.1.
- **ilc_lvho02 OWN (context):** DE 47.2, AT 54.2, DK 58.4, FR 61.4, LU 64.1, SE 64.6, FI 66.9, NL 68.8, CY 69.2, EL 69.4, BE 70.9, IE 70.9, MT 70.9, PT 71.2, ES 73.6, SI 74.2, CZ 75.1, IT 77.1, EE 79.7, LV 82.2, BG 86.1, LT 86.5, PL 87.2, HU 89.8, HR 91.4, RO 93.2, SK 93.8.

## 8. Hergebruik startlijst v0.1

Uit `docs/woningbeleid-bronnen-template.md` is alleen de Nationale Prestatieafspraken 2025-2035 (daar WON-012) hergebruikt. Die is in deze run geopend en heeft hier een nieuw nummer: WON-005. De overige bronnen uit de startlijst zijn portaal- of overzichtspagina's zonder citeerbare cijfers voor deze subdoelen, of koopkrachtmethodiek die pas in de inventaris of scoring nodig is. Ze zijn niet opgenomen.
