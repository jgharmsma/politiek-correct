# Inventaristoets toeslagenstelsel

Datum: 2026-11-26.

## Reikwijdte

Getoetst zijn `inventaris.json`, `inventaris.md` en `bronnen-inventaris.json` voor volledigheid en integriteit volgens methodiek 5.1 tot en met 5.4, 6.2, 8.2 en H11.47 tot en met H11.49 en H11.66. Invoer: goedgekeurd kader, verkenning, verkenningstoets 2 en ideeënregister. De opgegeven mechanische voorcheck had 0 fouten en 0 signalen; de bronscriptuitkomst was dat alle verwijzingen in orde zijn.

## Oordeel

**Afgekeurd.** Er is één blokkerend punt volgens H11.47.

## Punten

### Blokkerende punten

1. **ChristenUnie KiK-kortingen ontbreken als eigen kandidaten.** Bestand `inventaris.json`, `maatregelen` en `pakketten`; ook `inventaris.md`, paragrafen 2 en 4. KiK noemt CU_102_a/b, een verzilverbare basiskorting (8,5 mld euro in 2030), en CU_103_a/b, een verzilverbare kinderkorting (2,5 mld euro). Deze concrete instrumenten ontbreken; `m-jaarlijkse-belastingkorting` beschrijft een algemene jaarlijkse credit op gerealiseerd inkomen en legt deze aparte basis- en kindbedragen niet vast. **Dit blokkeert omdat twee serieuze instrumenten met miljardenbedragen ontbreken en daardoor de pakketkeuze en groepseffecten zichtbaar kunnen veranderen.** Route: **onderzoeker**.

### Herstelpunten

Geen overige herstelpunten.

### Verbeterpunten

- De IBO noemt voor optie 20 geen doorrekening van kosten of inkomenseffecten. De inventaris vermeldt dat en markeert de uitvoeringskosten als schatting; houd die onzekerheid bij het dossier zichtbaar.
- De kostencontrole is hier beperkt tot bronintegriteit, expliciete schatting en materialiteit. Volledige controle van kosten, budget en effecten hoort bij de dossiertoets volgens H11.49.

## Volledigheid en integriteit

- De inventaris koppelt alle dertien oplossingen uit de toeslagenverkenning aan kandidaatmaatregelen of aan onderdelen van pakketten. Het idee IDEE-0003 is verwerkt in `m-esb-zorg-premie-algemeen` en `m-esb-een-toelage`, beide met status `in-inventaris`.
- De eerder in `verkenning.toets-2.md` genoemde C1-route voor huurtoeslag is opgenomen als `m-c1-huur-corporaties`. De omschrijving behoudt huurtoeslag voor private huurders; `p-expert-c1` bevat optie 13, optie 11 en optie 20. De inventaris meldt terecht dat optie 20 niet is doorgerekend.
- De vier markt/overheid en behoudend/vernieuwend kwadranten zijn gedekt. Alle zes stromingen uit methodiek 8.2 hebben een steelman; geen is als stroming zonder standpunt gemarkeerd.
- De maatregel over kinderopvangtoeslag en de variant directe financiering zijn expliciet buiten dit subthema geplaatst, met reden, bron en verwijzing naar jeugd en gezin. De huidige maatregelen en de expertpakketten zijn gescheiden en herkenbaar.

## Gecontroleerde claims

De volgende claims zijn inhoudelijk vergeleken met de geopende primaire PDF's in `/tmp`:

| Claim | Bron en uitkomst |
|---|---|
| Zorgtoeslag 8.560,8 mln in 2030 | Begroting VWS 2027, tabel 46: klopt. |
| Huurtoeslag 7.330,7 mln in 2030 en circa 1,6 miljoen huishoudens | Begroting VRO 2027, begrotingstabel en toelichting: bedragen en populatie kloppen. |
| Kindgebonden budget 4.575,0 mln in 2030 | Begroting SZW 2027, tabel 101: klopt. |
| Kinderopvangtoeslag 8.743,2 mln in 2030 | Begroting SZW 2027, tabel 77: klopt. |
| Uitvoering Dienst Toeslagen circa 427 mln in 2030 | Begroting Financiën 2027, tabel 50: apparaatsuitgaven 215,940 plus toerekening 211,427 is afgerond 427 mln. |
| C1 optie 13 12,2 mld en optie 11 2,2 mld | IBO Toeslagen deel 2, paragraaf 3.4.5: bedragen kloppen; het rapport vermeldt budgettaire neutraliteit na dekking via de inkomstenbelasting. |
| C1 optie 20 behoudt huurtoeslag voor circa 15% of 250.000 huishoudens | IBO Toeslagen deel 2, samenvatting en optie 20: klopt. De tekst zegt ook dat de route nader moet worden uitgewerkt. |
| ChristenUnie verzilverbare basiskorting 5.000 euro voor een alleenstaande en 8,5 mld intensivering | Keuzes in Kaart 2027-2030, CU_102_a/b: klopt; deze maatregel ontbreekt in de inventaris. |
| ChristenUnie verzilverbare kinderkorting 4.500 euro per kind en 2,5 mld intensivering | Keuzes in Kaart 2027-2030, CU_103_a/b: klopt; deze maatregel ontbreekt in de inventaris. |
| D66 kindregeling maximaal 4.710 euro en intensivering 7,2 mld | Keuzes in Kaart 2027-2030, D66_101: klopt. |
| D66 huurtoeslag onzelfstandige woonruimte 1,3 mld | Keuzes in Kaart 2027-2030, D66_263: klopt. |
| VVD verlaagt huurtoeslaggrenzen met 50 euro, ombuiging 0,5 mld | Keuzes in Kaart 2027-2030, VVD_119: klopt. |
| VVD verlaagt maximaal kindbedrag met 400 euro en boekt 0,4 mld om | Keuzes in Kaart 2027-2030, VVD_114: klopt. |
| NSC kindregeling 4.519 euro per kind en intensivering 9,5 mld | Keuzes in Kaart 2027-2030, NSC_143: klopt. |
| Volt huishoudtoelage intensivering 59,9 mld | Keuzes in Kaart 2027-2030, Volt_205: klopt. |

De aangehaalde bedragen zijn de bedragen of beleidsvarianten die de inventaris eraan toeschrijft. De eigen uitvoeringskostenramingen zijn herkenbaar als schatting en hebben onzekerheidsbanden; ze worden hier niet als bronbedragen behandeld.

## Wat ik niet controleerde

Geen volledige herhaling van de bron-URL- en citaatcontrole, omdat het bronscript volgens de meegegeven uitkomst alle verwijzingen goedkeurde. Geen volledige kosten-, budget-, effect-, juridische of groepscontrole van de maatregelen; die horen bij het dossier en het goedgekeurde kader. De toets zegt niets over scoringsruns, pakketkeuze of uitvoerbaarheid.
