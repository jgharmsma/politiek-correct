# Toetsrapport kader Landbouw, stikstof en natuur, Ronde 1

Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/landbouw-natuur/kader.json`, `kader.md`, `bronnen.json`.
Toetskader: `docs/methodiek.md` v1.1 met hoofdstuk 11 (v1.2-concept, punten 1 tot en met 23), de lessen in `.claude/agents/pc-onderzoeker.md`, `onderzoek/README.md`. Voorbeeld van opzet: `onderzoek/wonen/kader.toets.md`.
Uitkomst bronscript (aangeleverd): 28 verwijzingen, alle citaten letterlijk gevonden, geen URL-fouten.

## Oordeel: **afgekeurd**

| Subthema | Status | Reden |
|---|---|---|
| `stikstof-vergunningen` | **afgekeurd** | Blokkerende punten 1 en 2 (basislijn ammoniak tegen H11.16/H11.23, uitkomstdoel D4 op het verdelingssubdoel tegen H11.20) |
| `toekomst-van-boeren` | concept | Voorlopige definities en geen subdoel dat meetelt (H11.17) |
| `natuurherstel` | concept | Voorlopige definities en geen subdoel dat meetelt (H11.17) |
| `water-en-bodem` | concept | Voorlopige definities en geen subdoel dat meetelt (H11.17) |
| Top-level | **afgekeurd** | Geen enkel subthema is goedgekeurd |

De cijfers zijn goed. Ik heb de Eurostat-reeks en alle 27 landwaarden opnieuw opgehaald en P10, P25, P75, P90, de OLS-helling en de basislijnwaarden nagerekend: alles klopt. De fouten zitten in de toepassing van de nieuwste regels (H11.20 en H11.23) en in de opzet van de indeling. Het maken van dit kader is gedaan met "H11 punten 11 tot en met 19" (kop van `kader.md`), dus de punten 20 tot en met 23 zijn niet toegepast.

## Blokkerende punten

1. **`kader.json`, `stikstof-vergunningen` > `ammoniak-per-hectare`, veld `basislijn` (midden 46,99 en 41,47) en `kader.md` §"Basislijn, geen breuk": het midden is niet begrensd, terwijl H11.23 en H11.16 dat voor alle trends eisen.**
   - H11.16: "Een trend wordt in het middenscenario niet verder doorgetrokken dan de laagste of hoogste waarde die in de gebruikte periode is gemeten". H11.23 maakt expliciet dat dit "voor alle trends, met of zonder reeksbreuk" geldt. `basislijn.bron.vindplaats` zegt het tegenovergestelde: "Geen reeksbreuk, dus het midden is niet begrensd op het gemeten bereik".
   - De laagste waarde in 2015 tot en met 2024 is 53,6, en dat is de laatste meting (2024). De trend daalt. Het middenscenario blijft dus 53,6 voor 2030 en 2035.
   - Gevolg als het niet wordt hersteld: het kader zou een daling van 6,6 kg/ha (2030) en 12,1 kg/ha (2035) aan het huidige beleid toekennen. Dat is 18% (2030) en 34% (2035) van de schaalbreedte (36,0) en maakt het huidige beleid in de vergelijking met het AI-voorstel vanzelf sterker. Dit is het enige subdoel dat meetelt in het subthema.
   - Herstel: `2030.waarde` en `2035.waarde` op 53,6; `hoog` blijft 53,6. De band naar beneden blijft de onbegrensde trend (zoals bij Wonen: helling x 1,5 uit 4.3, dus 43,68 en 35,41). Pas `vindplaats` en `kader.md` aan, en noem de begrenzing. Controleer ook H11.23 tweede zin: de getrokken waarden blijven binnen het fysieke bereik. 35,41 is groter dan 0, dus dat is hier geen probleem, maar zet `bereik: {min: 0, max: ...}` of laat het weg met een opmerking, want voor kg/ha is er geen standaardbereik in de code (`binnenBereik`).

2. **`kader.json`, `stikstof-vergunningen` > `lasten-lage-inkomens`, veld `uitkomstdoelen` (["D1","D4"]): D4 is een uitkomstdoel dat dit subdoel niet direct meet (H11.20).**
   - H11.20: "een subdoel krijgt alleen de uitkomstdoelen die het direct meet". De bedoelde indicator is de lastenverdeling van depositiemaatregelen over inkomens. Dat is D1. "Gelijke kansen: toegang tot onderwijs, zorg, wonen en werk" (D4) meet het niet.
   - Het is dezelfde fout als blokkerend punt 1 van het kader Wonen. Zodra dit subdoel een waarde en schaal krijgt, sluit het D4 uit als neveneffect. Dat treft hier precies het effect waar de vergunningentak over gaat: wie door stikstofregels geen vergunning krijgt, bijvoorbeeld voor woningbouw of een bedrijf, verliest toegang. Dat telt dan nergens meer mee. Subdoelen liggen bij goedkeuring vast (4.2), dus dit moet nu goed.
   - Herstel: haal D4 weg (`["D1"]`). Controleer hetzelfde bij `toekomst-van-boeren` > `armoede-agrarische-huishoudens` (D1 en D4); daar is het niet blokkerend omdat het subthema concept blijft (zie verbeterpunt 2).

Na herstel van deze twee punten blijft `stikstof-vergunningen` waarschijnlijk toch concept: de verdelings- en regeldrukindicator hebben alleen een lege omschrijving en `areaal-onder-kdw` heeft geen schaal (zie verbeterpunt 1 en 5). Goedkeuring vraagt een tweede subdoel dat meetelt naast ammoniak.

## Verbeterpunten (niet blokkerend)

1. **Eenzijdigheid binnen `stikstof-vergunningen` (controle 3, H11.21).** Het enige subdoel dat meetelt is ammoniak per hectare, met uitkomstdoel D7. De verdelingsindicator (`lasten-lage-inkomens`) en de regeldruk-indicator (`vergunningplicht-stikstof`) zijn leeg of context. De kosten tellen alleen via de budgettaire last. Het gevolg is dat het sterkste argument tegen strengere depositie-eisen (inkomen en bestaan van veehouders, regionale economie, woningbouw en infrastructuur die op vergunningen wachten) alleen telt als neveneffect, maximaal twee stappen van 2% van de schaal (ongeveer 1,4 kg/ha). Een ammoniakdaling van 5 kg/ha weegt ruim 13 schaalpunten. Het subthema heet "vergunningen", maar geen enkel subdoel meet vergunningverlening. Zoek in een volgende ronde een indicator die meetelt voor de andere kant: bijvoorbeeld agrarisch inkomen of aantal vergunde bouwprojecten bij stikstofbeperking, met breed gedragen richting of anders `context`. Dat dit nu niet kan, staat in KL-LAN-003 en KL-LAN-005; het is goed dat het er staat, maar de lacune moet voor goedkeuring dicht of door de eigenaar in H9 als waardekeuze worden vastgelegd.
2. **D4 bij `armoede-agrarische-huishoudens`.** Armoede van agrarische huishoudens meet D1, geen toegang. Haal D4 weg vóór dit subthema ter goedkeuring komt (H11.20). Ook `boerenlandvogels` en `nitraat-grondwater` dragen D7 zonder richting of waarde: zolang ze leeg zijn dekken ze D7 feitelijk niet, wat het kader al zelf zegt.
3. **Groepsindeling is formeel correct, maar zegt niets.** "Personen in particuliere huishoudens" (17,8 miljoen, 98%) en "institutionele huishoudens" (335 duizend) tellen op tot de bevolking, maar scheiden boeren, plattelands- en natuurgebiedbewoners niet af. Een scoringsrun heeft zo voor dit thema twee groepen, waarvan de eerste vrijwel iedereen is. De breedte-uitkomst (H5.4: "voor x% positief, voor y% negatief") en de harde regel voor kwetsbare groepen zeggen dan niets over de groep waar dit thema over gaat. Voor agrarische huishoudens bestaat een CBS-telling (LAN-011, 56 duizend, afgerond); een persoonsindeling met een eigen groep "agrarische huishoudens" is mogelijk als huishoudensindeling met een lacune voor de persoonsaantallen. Overweeg een indeling op huishoudensniveau in drie groepen. De kwetsbaarheidsclaim `kwetsbaar: false` is niet "een keuze bij ontbrekende data": LAN-011 geeft 4,0% van alle huishoudens als arm (2022), wat ruim onder de helft is. Gebruik dat getal als onderbouwing en schrijf niet dat het een keuze is (5.4: geen eigen oordeel).
4. **LAN-011 bevat wel een reeks.** `kader.json` en `kader.md` zeggen "geen jaarreeks met waarden". Het CBS-bericht bevat een tabel met 0,8% (2020), 0,7% (2021) en 0,7% (2022) voor agrarische huishoudens. Dat zijn drie jaar en dus te weinig voor een standaardtrend of een Nederlandse schaal (H11.22), maar de zin klopt niet. Het percentage is ook berekend met "de nieuwe armoedemethode" van CBS, Nibud en SCP: dat is een meetwijziging (H11.16). Noem beide.
5. **`areaal-onder-kdw`: de herberekening is een reeksbreuk of juist niet.** RIVM zegt dat "de stikstofcijfers vanaf 2005 opnieuw zijn berekend". Dat betekent dat er een consistente nieuwe reeks 2005 tot en met 2024 bestaat in de Monitor 2026 (het rapport zelf, niet het nieuwsbericht). Dan zit er geen breuk in de nieuwe reeks, en zijn er meer dan 10 meetjaren. Het kader telt `meetjarenNaBreuk: 1` omdat alleen het nieuwsbericht is geopend. Open het monitorrapport of de dataset; daarmee zou een basislijn en een Nederlandse schaal (H11.22: minstens 10 meetjaren met dezelfde definitie) mogelijk zijn en telt het subdoel dan mee. Dat is nu de grootste winst voor dit subthema.
6. **Definitie-asymmetrie ammoniak per hectare (les 7).** De noemer is cultuurgrond. NL: de totale uitstoot daalde 29,7% (2005 tot 2024), de indicator per hectare 24,7% (71,2 naar 53,6). Een kleinere cultuurgrond verhoogt dus de waarde. Het kader noemt dit in `toelichting`. Voeg toe dat de NEC-richtlijn (`richtingOnderbouwing.soort: wet`) een verplichting op de totale emissie is en dat de richting per hectare daar niet letterlijk uit volgt (alleen indirect), zodat een maatregel die cultuurgrond schrapt op deze indicator anders uitpakt dan op de wettelijke grootheid.
7. **URL niet exact (les 8).** De URL van LAN-001 heeft geen filter `unit=KG_HA&geo=NL`. De dataset bevat twee eenheden (T en KG_HA). Het citaat `"53.6"` staat in de ongefilterde JSON twee keer (twee verschillende cellen), en `"62"` zes keer. Het bronscript kan dus niet aantonen dat de waarde de juiste cel is. Ik heb de cel zelf gecontroleerd (NL, 2024, KG_HA = 53,6; de reeks 2015 tot en met 2024 klopt). Zet de filter in de URL en gebruik een citaat met context, bijvoorbeeld `"geo":"NL"` met `"unit":"KG_HA"`.
8. **`kader.md` kop noemt "H11 punten 11 tot en met 19".** Werk bij naar 1 tot en met 23 nadat de herstelronde is gedaan.
9. **`nitraat-grondwater`: schaal is mogelijk.** De dataset bevat 23 van de 27 lidstaten (BE, BG, CZ, DK, DE, EE, IE, ES, FR, HR, IT, CY, LV, LT, NL, AT, PL, PT, RO, SI, SK, FI, SE), met 2007 tot en met 2023 voor NL. KL-LAN-011 zegt dat de dataset "niet alle lidstaten" bevat en laat het daarbij. P10 en P90 over 22 of 23 landen kan, met de afwezige landen in het schaallabel (zoals RENT_FR bij Wonen), zodra de richting uit de nitraatrichtlijn is vastgelegd. De NL-reeks heeft 17 jaar. Controleer eerst of de metingen van de lidstaten vergelijkbaar zijn (meetnetten verschillen); dat is hier niet gedaan.
10. **`LAN-002` heeft als datum 2026-10-31** (de datum van de run) in plaats van de publicatiedatum van de metadata. Controleer.

## Gecontroleerde claims

Opnieuw opgehaald op 2026-10-31: Eurostat sdg_02_60 (alle eenheden), sdg_15_60, sdg_06_40, CBS 85496NED, 83932NED, de RIVM-pagina, de CLO-pagina, het CBS-bericht, de Eurostat-metadata. De wettekst (LAN-003, wetten.overheid.nl) kon ik niet zelf ophalen (de server gaf geen antwoord op een gewone aanvraag). De drie waarden 40%, 50% en 74% staan wel in de geopende RIVM-tekst als "doelen uit de Omgevingswet", en het bronscript heeft het citaat in de wettekst gevonden. Dat is voor deze run voldoende, maar de toetser heeft dus niet zelf het artikel gelezen.

| # | Claim | Resultaat |
|---|---|---|
| 1 | NL ammoniak 2024: 53,6 kg/ha; reeks 2015-2024: 62, 64, 65,4, 63,4, 60,2, 60, 59,1, 58,1, 55,9, 53,6 | Klopt. Geen statusvlag op NL |
| 2 | EU-27 2024 (27 landen, EL geschat, CY voorlopig) en P10 9,90, P25 13,05, P75 25,80, P90 45,92 | Klopt (nagerekend, PERCENTILE.INC) |
| 3 | OLS-helling -1,102424; 2030 46,99 en 2035 41,47; band 43,68 en 35,41 | Rekenkundig juist. Het midden is fout volgens H11.23: blokkerend punt 1 |
| 4 | Totale emissie 136.964 ton (2005) en 96.274 ton (2024), daling 40.690 ton, 29,7% | Klopt |
| 5 | LAN-002: NEC-richtlijn stelt reductieverplichtingen voor ammoniak | Draagt de claim "er is een wettelijke richting". Draagt de richting per hectare niet letterlijk: verbeterpunt 6 |
| 6 | LAN-004: 31% in 2024; herberekening vanaf 2005; doelen 40/50/74% | Klopt. Zie verbeterpunt 5 over de nieuwe reeks |
| 7 | LAN-005: CLO 21% (2005), circa 30% (2023), voorlopig 29% (2024) | Klopt; de keuze voor 31 (nieuwere monitor) is verdedigbaar en staat in KL-LAN-001 |
| 8 | LAN-011: 0,7% arm in 2022, 400 van 56 duizend, 6% en 56% in laagste en hoogste 20%, 3,1 gezinsleden, 4,0% alle huishoudens | Klopt. "Geen reeks" klopt niet (verbeterpunt 4) |
| 9 | LAN-006: 8.474.674 particuliere huishoudens; LAN-007: bevolking 18.130.208 | Klopt |
| 10 | Institutioneel 335 (x 1.000) en particulier 17.795.208 | Klopt. 8475 duizend huishoudens maal 2,1 is 17,8 miljoen, wat de duizendtal-lezing bevestigt |
| 11 | Inkomen 83932NED 2024: 10 x 826,2 duizend; laag 1.652.400, midden 4.957.200, hoog 1.652.400; totaal 8.262.200 | Klopt; volgt H11.18 |
| 12 | LAN-012: sdg_15_60 alleen EU-aggregaat (EU27_2020), geen lidstaten | Klopt. Het EU-totaal heeft ook CO_FARM (boerenlandvogels) |
| 13 | LAN-013: sdg_06_40 mist EL, HU, LU, MT | Klopt; er blijven 23 lidstaten en 3 niet-EU-landen: verbeterpunt 9 |
| 14 | `politiekDoel` KDW 50 (2030), en 74 (2035) in de toelichting | Klopt met de RIVM-tekst |
| 15 | Kosten-subdoelen leeg (H11.1), uitkomstdoelen D8 en D1 (H11.19) | Klopt, gelijk aan Wonen |
| 16 | Context-subdoelen (aantal bedrijven, vergunningplicht, herstelverplichting, regeldruk, mest en water) zonder D5 | Klopt volgens H11.14 en H11.6 |
| 17 | Elk subthema 2 tot 5 subdoelen met een kosten-subdoel (les 10) | Klopt: 5, 3, 3, 3 |

Niet van toepassing in de kaderfase: kwadranten, steelman, spiegelrun, blind scoren, publiekstekst. Eenzijdigheid is getoetst op indicatorniveau (verbeterpunt 1).

## Verslag aan de hoofdagent

Kader afgekeurd in ronde 1, met twee herstelrondes over. Alleen `stikstof-vergunningen` is afgekeurd; de drie andere subthema's blijven concept (H11.17). De cijfers kloppen na eigen controle.

- Blokkerend 1: de basislijn ammoniak mist de begrenzing van H11.16/H11.23. Het midden moet 53,6 zijn in 2030 en 2035.
- Blokkerend 2: uitkomstdoel D4 op `lasten-lage-inkomens` (H11.20).
- Voor een volgende ronde: open het RIVM-monitorrapport voor de herberekende KDW-reeks 2005 tot en met 2024. Dat kan het subdoel laten meetellen en is de grootste winst. Zonder tweede subdoel dat meetelt blijft het subthema eenzijdig op D7.
