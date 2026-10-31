# Toetsrapport kader Klimaat en energie, Ronde 3

Ronde 3, de laatste toetsronde na herstelronde 2. Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/klimaat-energie/kader.json` (versie 3), `kader.md` en `bronnen.json`.
Toetskader: `docs/methodiek.md` v1.4, in het bijzonder hoofdstuk 11 punten 1 tot en met 39, `docs/bronarchitectuur.md`, `onderzoek/README.md` en de lessen in `.claude/agents/pc-onderzoeker.md`.
Uitkomst bronscript, opnieuw gedraaid: 78 verwijzingen, alle 78 citaten gevonden, geen dubbelzinnige getallen, geen ontbrekende citaten, geen onbekende bron-ID's en geen URL-fouten.

## Oordeel: afgekeurd

| Subthema | Status | Reden |
|---|---|---|
| `co2-reductie` | **niet-gepubliceerd** | De terugvalregel is correct toegepast, maar er blijft slechts één meetellend subdoel over. H11.38 vereist twee tot vijf. |
| `energietransitie` | **niet-gepubliceerd** | De terugvalregel is correct toegepast, maar er blijft slechts één meetellend subdoel over. H11.38 vereist twee tot vijf. |
| `energierekening` | **niet-gepubliceerd** | Alleen `achterstand-lage-inkomens` telt mee. Het kosten- en de contextsubdoelen tellen volgens H11.38 niet mee voor het vereiste aantal. |
| `netcongestie` | **niet-gepubliceerd** | Geen vastgesteld meetellend subdoel naast kosten. |
| `klimaatadaptatie` | **niet-gepubliceerd** | Geen vastgesteld meetellend subdoel naast kosten. |
| Top-level | **afgekeurd** | Geen subthema voldoet in deze laatste ronde aan alle publicatie-eisen. |

De statussen en redenen zijn overeenkomstig de regel voor de laatste ronde in `kader.json` gezet.

## Terugvalregel bij verdeling

Voor `co2-reductie` en `energietransitie` voldoet het kader aan methodiek 4.1:

1. `kader.md` noemt per kandidaatbron waarom die niet bruikbaar is, waaronder de CBS-voetafdruk, Monitor Energiearmoede, Eurostat HBS, warmte en nutsachterstanden.
2. KL-KLE-004 en KL-KLE-005 registreren de kennislacune.
3. Beide subthema's bevatten `verdelingNaarInkomen: "niet-gemeten"` en schrijven de verplichte melding voor de site voor.

De ontbrekende verdelingsreeks is daarom op zichzelf geen afkeuringsgrond. De terugvalregel maakt van het lege verdelingssubdoel echter geen meetellend subdoel en heft H11.38 niet op.

## Blokkerende punten

1. **`kader.json`, `co2-reductie.subdoelen`: één meetellend subdoel, in strijd met H11.38.** Alleen `broeikasgas-index` telt mee. `uitstoot-lage-inkomens` heeft geen waarde, schaal of basislijn, het kostensubdoel is door H11.38 uitgesloten van de telling en `ets-dekking` is context. De terugvalregel voor verdeling is correct, maar verlaagt de ondergrens van twee niet.
2. **`kader.json`, `energietransitie.subdoelen`: één meetellend subdoel, in strijd met H11.38.** Alleen `energieafhankelijkheid` telt mee. `verdeling-inkomen` heeft geen waarde, schaal of basislijn, het kostensubdoel telt niet voor de grens en de overige twee indicatoren zijn context.
3. **`kader.json`, `energierekening.subdoelen`: één meetellend subdoel, in strijd met H11.38.** Alleen `achterstand-lage-inkomens` telt mee. `achterstand-totaal` is terecht context wegens overlap, het kostensubdoel telt niet voor de grens en `prijsregulering-energie` is context. De eerdere goedkeuring vond plaats voor de expliciete verduidelijking in H11.38; kaderversie 3 wordt aan v1.4 punten 1 tot en met 39 getoetst.
4. **`kader.json`, `netcongestie.subdoelen`: nul meetellende subdoelen.** `transportschaarste` en `wachtrij-lage-inkomens` hebben geen vastgestelde indicator, waarde of schaal. Kosten telt niet voor H11.38 en congestiemanagement is context.
5. **`kader.json`, `klimaatadaptatie.subdoelen`: nul meetellende subdoelen.** `klimaatschade` en `blootstelling-lage-inkomens` hebben geen vastgestelde indicator, waarde of schaal. Kosten telt niet voor H11.38 en de adaptatieplicht is context.

Deze punten zijn blokkerend omdat een pakket met minder dan twee meetellende uitkomstsubdoelen niet voldoet aan de vastgestelde minimumset. Het probleem is niet de juistheid van de cijfers.

## Overige methodiekcontrole

- De CO2-indicator meet een uitkomst en draagt alleen D7. De richting en het politieke doel volgen uit dezelfde grootheid in de Klimaatwet. H11.20 en H11.24 zijn correct toegepast.
- `energieafhankelijkheid` is technologie-neutraal in de score. De bekende definitie-asymmetrie voor kernenergie en ingevoerde splijtstof is zichtbaar gemaakt. Het hernieuwbare aandeel is terecht context.
- H11.35 is correct toegepast: bij de afwijkende KEV-definitie voor energieafhankelijkheid is alleen de voorspelde verandering op de Eurostatmeting gezet. De officiële uitstootprognose mag buiten het historische gemeten bereik liggen.
- De groepsindeling heeft geen groep boven 80%. Onbekende armoede bij institutionele huishoudens en de restgroep leidt terecht tot `kwetsbaar: true`. De overlap rond dakloze mensen blijft als kennislacune zichtbaar.
- De kostenomschrijving in `kader.json` volgt de door de hoofdagent aangebrachte tekst van H11.39 en is geen fout van de maker.

## Verbeterpunten, niet blokkerend

1. `kader.md` zegt bovenaan nog dat de oude kostendefinitie niet is vervangen, terwijl `kader.json` inmiddels de tekst van methodiek 4.4 en H11.39 bevat. Dit is een documentatiesynchronisatiepunt voor de hoofdagent, geen fout van de maker en geen reden voor de afkeuring.
2. In `kader.md` staat eenmaal `Energie-invoarafhankelijkheid`; dit moet `energie-invoerafhankelijkheid` zijn.
3. KL-KLE-006 blijft terecht open: de precieze reikwijdte van `utility bills` is niet onafhankelijk vastgesteld. Bij eventuele latere publicatie moet de tekst daarom over nutsvoorzieningen blijven spreken en niet alleen over energie.

## Gecontroleerde claims

De cijfers hieronder zijn op 2026-10-31 opnieuw rechtstreeks opgehaald bij Eurostat en CBS. Voor percentielen is een expliciete lijst van de 27 EU-lidstaten gebruikt, zodat EU-totalen en niet-lidstaten niet in de berekening komen.

| # | Claim | Resultaat |
|---|---|---|
| 1 | Broeikasgasindex NL 2024: 63,7 | Klopt, Eurostat `sdg_13_10`, `TOTXMEMO`, `I90`. |
| 2 | EU-27-percentielen broeikasgasindex: 31,18 / 48,15 / 83,20 / 97,02 | Klopt, 27 landen, `PERCENTILE.INC`. |
| 3 | Broeikasgasindex NL 2015-2024 en helling -3,058181818 per jaar | Klopt; de tien waarden komen overeen met `kader.md`. |
| 4 | Energie-invoerafhankelijkheid NL 2024: 70,564 en EU-27-percentielen 29,9176 / 40,496 / 72,224 / 82,8022 | Klopt, Eurostat `nrg_ind_id`, 27 landen. |
| 5 | Energie-invoerafhankelijkheid NL 2015-2024 en helling +3,119533333 per jaar | Klopt; ook maximum 80,242 in 2022 klopt. |
| 6 | Hernieuwbaar aandeel NL 2024: 20,18 en EU-27-percentielen 16,7516 / 18,7375 / 35,8635 / 45,9054 | Klopt, Eurostat `nrg_ind_ren`, 27 landen. |
| 7 | Nutsachterstand onder 60% mediaan, NL 2025: 7,6 en EU-27-percentielen 7,78 / 9,30 / 18,70 / 27,20 | Klopt, Eurostat `ilc_mdes07`, 27 landen. |
| 8 | Reeks nutsachterstand lage inkomens 2016-2025 en helling +0,056969697 | Klopt; de reeks 6,1 / 6,6 / 5,0 / 5,6 / 5,8 / 4,6 / 5,0 / 4,5 / 6,8 / 7,6 klopt. |
| 9 | Nutsachterstand totale bevolking, NL 2025: 2,2 en EU-27-percentielen 2,72 / 4,25 / 7,80 / 12,40 | Klopt, Eurostat `ilc_mdes07`, 27 landen. |
| 10 | Particuliere huishoudens op 1 januari 2026: 8.474.674 | Klopt, CBS 71486NED. |
| 11 | Bevolking op 1 januari 2024: 17.942.942; institutionele huishoudens: 289.000 personen | Klopt, CBS 85496NED; de bronwaarde voor institutioneel is 289 x 1.000. |
| 12 | Eigenaar-bewoners 11.341.200 en 0,6% arm; huur met toeslag 2.443.800 en 9,4% arm; huur zonder toeslag 3.722.300 en 6,9% arm | Klopt, CBS 86127NED; aantallen zijn x 1.000. |
| 13 | Restgroep 113.642 personen | Klopt rekenkundig: 17.942.942 min 17.507.300 min 289.000 min 33.000. De mogelijke overlap met dakloze mensen blijft terecht KL-KLE-010. |

Niet van toepassing in de kaderfase: maatregelenkwadranten, steelmans, kosten per maatregel, blind scoren en spiegelrun.

## Verslag aan de hoofdagent

Ronde 3 is de laatste ronde. De terugvalregel voor de ontbrekende inkomensverdeling is correct toegepast en de gecontroleerde cijfers kloppen, maar alle vijf subthema's blijven onder de minimumgrens van twee meetellende subdoelen uit H11.38. Daarom zijn zij op `niet-gepubliceerd` gezet met een reden en is de top-level status `afgekeurd`.
