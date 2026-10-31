# Kaderversie 2, ronde 2

Ronde 2, laatste toetsronde. Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `onderzoek/wonen/kader.json`, `kader.md` en `bronnen.json`, uitsluitend voor `betaalbaarheid-huur` en de bijbehorende groepsindeling.
Toetskader: `docs/methodiek.md` v1.4, inclusief hoofdstuk 11 punten 1 tot en met 39, `docs/bronarchitectuur.md`, `onderzoek/README.md` en de lessen in `.claude/agents/pc-onderzoeker.md`.
Uitkomst bronscript: alle citaten gevonden en geen URL-fouten.

## Oordeel: **goedgekeurd**

| Subthema | Oordeel | Reden |
|---|---|---|
| `betaalbaarheid-huur` | **goedgekeurd** | De vier blokkades uit ronde 1 zijn opgelost. Ik vond geen nieuwe schending die de uitkomst eenzijdig maakt. |
| `woningbouw-aanbod` | **niet getoetst, niet-gepubliceerd** | Buiten de opdracht; status ongewijzigd. |
| `koopmarkt-starters` | **niet getoetst, niet-gepubliceerd** | Buiten de opdracht; status ongewijzigd. |
| `verduurzaming-woningvoorraad` | **niet getoetst, niet-gepubliceerd** | Buiten de opdracht; status ongewijzigd. |
| `dakloosheid-sociale-huur` | **niet getoetst, niet-gepubliceerd** | Buiten de opdracht; status ongewijzigd. |
| Top-level | **goedgekeurd** | Er is één goedgekeurd subthema. Alleen dat subthema ligt vast en gaat door (H11.17). |

De top-level status en de status van `betaalbaarheid-huur` zijn in `kader.json` op `goedgekeurd` gezet. De vier andere subthema's blijven `niet-gepubliceerd`.

## Punten uit ronde 1

| # | Punt ronde 1 | Status | Toelichting |
|---|---|---|---|
| 1 | Overlap boven 50% tussen lage inkomens en `RENT_FR` (H11.33) | **Opgelost** | `overbelasting-huur-gereduceerd` is nu `context`. De verplichte verdelingsindicator blijft meetellen. |
| 2 | Kostensubdoel gebruikte de oude budgettaire definitie | **Opgelost** | Omschrijving en indicator volgen methodiek 4.4 en H11.39: maatschappelijke kosten, zonder belastingen, premies en toeslagen als kosten of opbrengst. |
| 3 | Particuliere verhuurders waren niet als groep zichtbaar (H11.29) | **Opgelost** | De 375.890 natuurlijke personen staan in de extra indeling van H11.34, tellen mee voor de harde regel en zijn bij ontbrekende armoededata voorzichtig als kwetsbaar gemarkeerd. |
| 4 | Zes subdoelen zouden de bovengrens overschrijden | **Opgelost door H11.38** | Alleen twee subdoelen tellen mee. Het kostensubdoel, context-indicatoren en het subdoel zonder schaal tellen niet mee voor de grens van twee tot vijf. |

## Blokkerende punten

Geen.

De meetellende set bevat een verdelingsindicator en een indicator voor huur tegen marktprijs. Toegang heeft geen bruikbare schaal, maar de aantoonbare zoektocht, KL-WON-018 en het niet-meetellen voldoen aan H11.21 en H11.22. Vrijheid en regeldruk blijven via de verplichte maatregelcheck zichtbaar. De overlap met `RENT_FR` is volgens H11.33 verwijderd uit de score. Daarmee ontbreekt geen bekende kant van de gebruikelijke afweging zonder dat die als kennislacune of neveneffect is vastgelegd.

## Verbeterpunten, niet blokkerend

1. `toegang-huurwoning.richtingOnderbouwing.soort` is `parlement`, terwijl de dragende tekst uit een memorie van toelichting van het kabinet komt. De richting zelf is voldoende gedragen, maar de typering kan bij een volgende kaderversie nauwkeuriger.
2. Het id `netto-budgettaire-last` en KL-WON-002 gebruiken nog de oude term "netto last". De inhoud volgt wel de maatschappelijke kostendefinitie van v1.4 en is daardoor niet fout.
3. De hoofdindeling gebruikt een restgroep van 0,6% en legt de mogelijke overlap met dakloze en institutionele inwoners vast in KL-WON-014. Dit is voorzichtig verwerkt, maar blijft afhankelijk van CBS-maatwerk.
4. Bij publicatie en scoring moet zichtbaar blijven dat toegang tot een huurwoning niet meetelt, dat `RENT_MKT` niet gelijk is gesteld aan de vrije sector en dat de inkomensgrens van 60% mediaan niet hetzelfde is als het eerste kwintiel.

## Gecontroleerde claims

Op 2026-10-31 zijn de volgende cijfers rechtstreeks opnieuw opgehaald bij Eurostat en CBS. De percentielen zijn daarnaast opnieuw berekend met lineaire interpolatie volgens PERCENTILE.INC.

| # | Claim | Resultaat |
|---|---|---|
| 1 | Overbelasting onder 60% mediaan, NL 2025: 29,9% | Klopt, Eurostat `ilc_lvho07a`. |
| 2 | Overbelasting `RENT_MKT`, NL 2025: 39,5% | Klopt, Eurostat `ilc_lvho07c`. |
| 3 | Overbelasting `RENT_FR`, NL 2025: 12,9% | Klopt, Eurostat `ilc_lvho07c`. |
| 4 | Aandeel huurders onder 60% mediaan: 68,6% | Klopt, Eurostat `ilc_lvho02`. |
| 5 | Aandeel `RENT_FR` onder 60% mediaan: 61,0% | Klopt, Eurostat `ilc_lvho02`. Dit bevestigt de overlap boven 50% en de contextrol volgens H11.33. |
| 6 | Aandeel `RENT_FR` in de totale bevolking: 25,7% | Klopt, Eurostat `ilc_lvho02`. |
| 7 | Aandeel `RENT_MKT` onder 60% mediaan: 7,6% | Klopt, Eurostat `ilc_lvho02`. |
| 8 | Aandeel `RENT_MKT` in de totale bevolking: 5,5% | Klopt, Eurostat `ilc_lvho02`. |
| 9 | Aandeel onder 60% van het mediane equivalente inkomen: 13,4% | Klopt, Eurostat `ilc_li02`. De afgeleide overlap van `RENT_MKT` is 18,5% van de kleinste populatie en blijft onder 50%. |
| 10 | Natuurlijke personen met huurwoningen in eigendom, 1 januari 2024: 375.890 | Klopt, CBS 86288NED. |
| 11 | Particuliere huishoudens, 1 januari 2026: 8.474.674 | Klopt, CBS 71486NED. |
| 12 | Totale bevolking, 1 januari 2024: 17.942.942 | Klopt, CBS 85496NED. |
| 13 | Personen in institutionele huishoudens, 1 januari 2024: 289.000 | Klopt, CBS 85496NED. |
| 14 | EU-percentielen lage inkomens: 16,30 / 20,45 / 31,70 / 44,76 | Klopt voor P10 / P25 / P75 / P90. |
| 15 | EU-percentielen `RENT_MKT`: 14,00 / 18,25 / 27,00 / 37,56 | Klopt voor P10 / P25 / P75 / P90. |
| 16 | EU-percentielen `RENT_FR`: 2,95 / 4,40 / 10,325 / 13,10 | Klopt voor 26 beschikbare lidstaten. |
| 17 | Eurostat beschrijft overbelasting als woonlasten boven 40% en als maat voor betaalbaarheid | Klopt. De bron draagt de gekozen richting voldoende. |

Niet van toepassing in deze kaderfase: maatregelenkwadranten, steelmans, kosten per maatregel, blind scoren en spiegelrun.

## Verslag aan de hoofdagent

`betaalbaarheid-huur` is in kaderversie 2, ronde 2 goedgekeurd. De vier blokkerende punten uit ronde 1 zijn opgelost en de onafhankelijke cijfersteekproef en percentielberekening kloppen. De vier andere subthema's zijn niet opnieuw beoordeeld en blijven niet-gepubliceerd.
