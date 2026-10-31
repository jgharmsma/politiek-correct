# Kaderversie 2, ronde 1

Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/wonen/kader.json`, `kader.md` en `bronnen.json`, uitsluitend voor `betaalbaarheid-huur` en de bijbehorende groepsindeling.
Toetskader: `docs/methodiek.md` v1.4, inclusief hoofdstuk 11 punten 1 tot en met 37, `docs/bronarchitectuur.md` en `onderzoek/README.md`.
Uitkomst bronscript (aangeleverd): alle citaten letterlijk teruggevonden, geen dubbelzinnige getallen en geen URL-fouten.

## Oordeel: afgekeurd

| Subthema | Oordeel | Reden |
|---|---|---|
| `betaalbaarheid-huur` | **afgekeurd** | Vier blokkerende methodiekpunten: overlap boven 50%, oude kostendefinitie, particuliere verhuurders niet als groep zichtbaar en meer dan vijf subdoelen. |
| `woningbouw-aanbod` | **niet getoetst, niet-gepubliceerd** | Buiten de opdracht; status ongewijzigd. |
| `koopmarkt-starters` | **niet getoetst, niet-gepubliceerd** | Buiten de opdracht; status ongewijzigd. |
| `verduurzaming-woningvoorraad` | **niet getoetst, niet-gepubliceerd** | Buiten de opdracht; status ongewijzigd. |
| `dakloosheid-sociale-huur` | **niet getoetst, niet-gepubliceerd** | Buiten de opdracht; status ongewijzigd. |

De top-level status en de status van `betaalbaarheid-huur` zijn in `kader.json` op `afgekeurd` gezet. De vier andere subthema's blijven `niet-gepubliceerd`.

## Blokkerende punten

1. **`kader.json`, `betaalbaarheid-huur` > `overbelasting-lage-inkomens` en `overbelasting-huur-gereduceerd`: H11.33 wordt geschonden.**
   - Het kader stelt vast dat 61,0% van de personen onder 60% van de mediaan in `RENT_FR` valt. De live Eurostat-steekproef geeft voor 2025 13,4% onder 60% van het mediane equivalente inkomen en 25,7% van de bevolking in `RENT_FR`. De lage-inkomenspopulatie is dus de kleinste van de twee en overlapt voor meer dan de helft.
   - H11.33 schrijft dan voor dat één van de twee meetellende subdoelen `context` wordt. Het kader houdt beide meetellend en verwijst de overlap naar de latere scoring. Dat dubbeltelt effecten op huurders met een laag inkomen en kan regulerende maatregelen bevoordelen.

2. **`kader.json`, `betaalbaarheid-huur` > `netto-budgettaire-last`: het kostensubdoel gebruikt de vervallen definitie uit v1.2.**
   - Omschrijving, indicator en toelichting meten de netto budgettaire last, uitgaven min ontvangsten van de overheid. Methodiek 4.4 en H11.37 van v1.4 eisen maatschappelijke kosten: extra overheidsuitgaven plus verplichte private kosten min besparingen. Belastingen, premies en toeslagen zijn overdrachten en tellen niet als kosten of opbrengst.
   - Hierdoor kunnen een belastingopbrengst en regulering met private nalevingskosten ten onrechte gunstig scoren. Dat schendt de methodiek en maakt de vergelijking eenzijdig.

3. **`kader.json`, `groepsindeling.particuliereVerhuurders`: de groep waar het subthema mede over gaat is niet zichtbaar, in strijd met H11.29.**
   - Het nieuwe CBS-cijfer van 375.890 natuurlijke personen is correct opgenomen, maar `opgenomenAlsGroep` staat op `false`. De personen verdwijnen in `eigenaar-bewoner` of een andere woongroep en kunnen daardoor niet als particuliere verhuurders een groepseffect krijgen.
   - H11.29 verlangt dat groepen waar het thema over gaat zichtbaar zijn. Ontbrekende armoededata leidt tot `kwetsbaar: true` plus een kennislacune, niet tot het weglaten van de groep. Particuliere verhuurders zijn bovendien natuurlijke personen, geen organisatie waarvan het effect alleen via incidentie mag lopen. Bij huurprijsregulering blijven hun lasten en eigendomspositie zo structureel minder zichtbaar dan de baten voor huurders.
   - De onzekerheid over woonland en overlap is terecht vastgelegd, maar lost de zichtbaarheidseis niet op. Een aangepaste hoofdindeling of een toegestane extra indeling volgens H11.34 is nodig.

4. **`kader.json`, `betaalbaarheid-huur.subdoelen`: zes subdoelen overschrijden de grens van methodiek 4.1.**
   - De lijst bevat drie overbelastingsindicatoren, `toegang-huurwoning`, het kostensubdoel en `regulering-huurprijs`. Methodiek 4.1 staat 2 tot 5 subdoelen toe.
   - H11.21 staat toe dat ontbrekende toegang als kennislacune wordt opgenomen. H11.14 kan de ontbrekende vrijheid- of regeldrukmeting eveneens als kennislacune vastleggen. Geen van beide regels heft de bovengrens op.

## Verbeterpunten, niet blokkerend

1. `toegang-huurwoning.richtingOnderbouwing.soort` is `parlement`, terwijl de bron een memorie van toelichting van het kabinet is. Gebruik een passende soort als het veld wordt behouden.
2. De toegangzoektocht is voldoende breed en eerlijk beschreven. WoON meet alleen geslaagde verhuizers, en de onderzochte jongerenindicatoren meten geen toegang tot een huurwoning. KL-WON-018 voldoet daarom als kennislacune aan H11.21. Bij latere publicatie moet expliciet staan dat toegang niet is gemeten.
3. De richtingbronnen van de twee huursegmentindicatoren dragen betaalbaarheid in algemene zin, maar niet letterlijk de gewenste richting van precies de overbelastingsindicator. Voeg bij herstel een bron toe die die richting rechtstreeks draagt.
4. `kader.md` noemt methodiek v1.2 en H11.1-31. Werk dit bij naar v1.4 en H11.1-37 wanneer de blokkerende punten worden hersteld.

## Gecontroleerde claims

Op 2026-10-31 zijn de volgende cijfers rechtstreeks opnieuw opgehaald bij Eurostat en CBS:

| # | Claim | Resultaat |
|---|---|---|
| 1 | Overbelasting onder 60% mediaan, NL 2025: 29,9% | Klopt, Eurostat `ilc_lvho07a`. |
| 2 | Overbelasting `RENT_MKT`, NL 2025: 39,5% | Klopt, Eurostat `ilc_lvho07c`. |
| 3 | Overbelasting `RENT_FR`, NL 2025: 12,9% | Klopt, Eurostat `ilc_lvho07c`. |
| 4 | Aandeel huurders onder 60% mediaan: 68,6% | Klopt, Eurostat `ilc_lvho02`. |
| 5 | Aandeel `RENT_FR` onder 60% mediaan: 61,0% | Klopt, Eurostat `ilc_lvho02`. |
| 6 | Aandeel `RENT_FR` in de totale bevolking: 25,7% | Klopt, Eurostat `ilc_lvho02`. |
| 7 | Aandeel onder 60% van het mediane equivalente inkomen: 13,4% | Klopt, Eurostat `ilc_li02`, waarde bij `MED_EI`. Dit bevestigt dat deze populatie kleiner is dan `RENT_FR`. |
| 8 | 18- tot 34-jarigen in of financieel verbonden aan het ouderlijk huishouden: 34,9% | Klopt, Eurostat `ilc_lvps08`; het label bevestigt dat dit niet uitsluitend inwonenden zijn. |
| 9 | Leeftijd waarop 50% niet meer bij de ouders woont: 23,4 jaar | Klopt, Eurostat `yth_demo_030`; de definitie noemt geen huurwoning. |
| 10 | Natuurlijke personen met huurwoningen in eigendom, 1 januari 2024: 375.890 | Klopt, CBS 86288NED. |
| 11 | Particuliere huishoudens, 1 januari 2026: 8.474.674 | Klopt, CBS 71486NED. |
| 12 | Bevolking en institutionele huishoudens, 1 januari 2024: 17.942.942 en 289.000 | Klopt, CBS 85496NED. |

De cijfers uit de steekproef zijn consistent met het kader. De afkeuring volgt niet uit cijferfouten, maar uit de vier methodiekpunten hierboven. Niet van toepassing in deze kaderfase: maatregelenkwadranten, steelmans, kosten per maatregel, blind scoren en spiegelrun.

## Verslag aan de hoofdagent

`betaalbaarheid-huur` is in kaderversie 2 afgekeurd. De toegangzoektocht en de nieuwe CBS-bronnen zijn bruikbaar, maar het kader past H11.33 en de kostendefinitie van v1.4 niet toe, maakt particuliere verhuurders niet als groep zichtbaar en bevat zes subdoelen. De vier niet-gepubliceerde subthema's zijn niet opnieuw beoordeeld en hun status is ongewijzigd.
