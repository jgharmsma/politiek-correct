# Toetsrapport inventaris Wonen: betaalbaarheid huur

Ronde: **2**. Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `inventaris.json`, `inventaris.md` en `bronnen-inventaris.json`.
Toetskader: `docs/methodiek.md` v1.4, inclusief hoofdstuk 11 punten 1 tot en met 39, `docs/bronarchitectuur.md`, `onderzoek/README.md` en de lessen in `.claude/agents/pc-onderzoeker.md`.
Uitkomst bronscript (aangeleverd): 152 van 153 controles ok; URL-fout bij WON-525 (`bundesverfassungsgericht.de`, fetch failed).

## Oordeel: **afgekeurd**

| Subthema | Status | Reden |
|---|---|---|
| `betaalbaarheid-huur` | **afgekeurd** | Twee scorebare beleidslijnen mengen varianten en ramingen die niet bij dezelfde maatregel horen. Daarnaast is een onderdeel van het huidige beleid zonder omvang in het scorebare kabinetspakket opgenomen. |

De herstelpunten uit ronde 1 zijn voor het grootste deel opgelost. De maatschappelijke kosten zijn nu consequent als overdracht, bekende resourcekosten of `null` behandeld, de drie conflicterende pakketten zijn hersteld en de toen genoemde onbepaalde maatregelen zijn geconcretiseerd of buiten de score geplaatst. De dekking blijft breed: 42 maatregelen, alle vier hoekkwadranten, tien pakketten, zes steelmans en alle 17 Kamerfracties.

## Blokkerende punten

1. **`inventaris.json`, `m-huurtoeslag-normhuur.omschrijving`, `kosten`, `budgettair` en pakket `p-marktconform-normhuur`: de maatregel en raming komen uit verschillende varianten.**
   - WON-511, maatregel H12 van CPB/PBL, gebruikt geen lokale gemiddelde huur per woningtype en regio. H12 bepaalt een standaardhuur en inkomensafhankelijke eigen bijdrage op basis van huishoudenssamenstelling en inkomen. De vorm lijkt volgens de bron op de zorgtoeslag.
   - Het lokale gemiddelde komt uit de buitenlandse beschrijving van Duitsland en Finland in dezelfde bron. Dat is een andere vormgeving.
   - De budgetneutraliteit van 0 miljoen euro hoort bij de Nederlandse H12-variant, niet bij de samengestelde lokale variant in de inventaris. Ook de maatschappelijke kosten kunnen daarom niet zonder verdere bron op exact nul worden gezet.
   - Dit schendt de bronregels en maakt de blinde scoring niet reproduceerbaar. Kies één concrete variant en gebruik alleen de bijbehorende raming, of zet de financiële velden op `null`.

2. **`inventaris.json`, `m-marktconforme-huren.omschrijving`, `budgettair` en pakket `p-marktconform-normhuur`: de centrale raming hoort niet bij de vastgelegde uitvoering.**
   - WON-511, maatregel H1, rekent met maximaal 3% reële huurstijging per jaar, een overgang van dertig jaar en een verhoogde verhuurderheffing die volledig wordt doorberekend. Daaruit komt de saldoverbetering van 0,8 miljard euro.
   - De inventaris legt die uitvoering niet vast en combineert de maatregel in hetzelfde pakket met `m-huurverhoging-systematiek-gelijk`, maximaal driejaarsinflatie plus 0,5 procentpunt. Dat is een wezenlijk ander transitiepad. Bovendien bestaat de verhuurderheffing niet meer, zoals de inventaris zelf vermeldt.
   - De centrale waarde van -800 miljoen euro kan daardoor niet aan het beschreven pakket worden toegerekend. Dit kan de marktgerichte beleidslijn ten onrechte budgettair gunstig laten lijken. Leg een concrete, samenhangende variant vast en raam die variant, of gebruik `null`.

3. **`inventaris.json`, `m-vermogenstoets-sociale-huur.omschrijving` en pakket `p-huidig-kabinet`: de omvang van scorebaar huidig beleid ontbreekt.**
   - WON-504 bevestigt alleen dat vermogen bij toewijzing wordt getoetst en dat toewijzing kan worden geweigerd of tegen een hogere huur kan plaatsvinden. Vermogensgrenzen, huurverhoging en getroffen aantallen zijn nog niet vastgesteld.
   - De maatregel staat toch in het scorebare kabinetspakket. Zonder grens of omvang kunnen scoringsruns verschillende maatregelen beoordelen, in strijd met methodiek 5.2.
   - Laat het voornemen zichtbaar in de beschrijving van huidig beleid, maar buiten het scorebare pakket totdat een concrete variant bestaat, of leg met een bron één concrete variant vast.

Dit is toetsronde 2 na herstelronde 1 en nog niet de laatste toegestane herstelronde. Daarom is de status `afgekeurd`, niet `niet-gepubliceerd`.

## Verbeterpunten, niet blokkerend

1. **`m-woontoeslag` concreter afbakenen.** De beschrijving combineert de budgetneutrale IBO-variant met een optionele WOZ-grondslag uit CPB/PBL H15. Kies vóór het sjabloon één variant en de daarbij horende omvang.
2. **Kabinetdatum onderbouwen.** De aantreeddatum 23 februari 2026 staat als feit in `inventaris.md`, terwijl de tekst zelf meldt dat hiervoor geen geopende primaire bron is gevonden. Voeg een bron toe of laat de datum weg.
3. **Huurregister opnieuw peilen.** WON-503 noemt een besluit uiterlijk november 2026. Controleer vóór de scoringsruns of de kwalificatie als kandidaatbeleid op de dossierpeildatum nog klopt.

## Gecontroleerde claims

Zelf opnieuw opgehaald op 2026-10-31: Rijksoverheid, CBS, Rijksfinanciën, Parlement.com, Tweede Kamer, Bundesverfassungsgericht, CPB/PBL en de American Economic Review.

| # | Claim | Resultaat |
|---|---|---|
| 1 | Maximale huurverhoging 2026: sociaal 4,1%, middenhuur 6,1%, vrije sector 4,4% | Klopt in WON-506. Narekening klopt: 3,6 + 0,5 = 4,1; 5,1 + 1 = 6,1; min(3,4, 5,1) + 1 = 4,4. |
| 2 | Gerealiseerde huurstijging juli 2026: totaal 4,4%, sociaal 4,3%, vrije sector 4,5% | Klopt in WON-507. |
| 3 | Inkomensafhankelijke verhoging: 50 of 100 euro per maand, circa 8% en 177.000 huishoudens | Klopt in WON-504, met 2024 als populatiejaar. |
| 4 | Vermogenstoets bij toewijzing, met mogelijke weigering of hogere huur | Klopt in WON-504, maar grenzen, bedragen en aantallen ontbreken. |
| 5 | Objectsubsidie middenhuur: 100 miljoen euro per jaar in 2029-2033 | Klopt in WON-503 en is terecht ook als maatschappelijke kosten opgenomen. |
| 6 | Overdrachtsbelasting investeerders van 8% naar 7% per 2027 | Klopt in WON-503. De afgeleide 140 miljoen euro is rekenkundig plausibel: 302 / 2,4 = 126 en 490 / 3,4 = 144 miljoen per procentpunt, maar blijft onzeker door verschillende jaren en grondslagen. |
| 7 | Aftrek specifieke zorgkosten huurtoeslag: 65 miljoen euro besparing per jaar vanaf 2028 | Klopt in tabel 2 van WON-503. De instrumentvorm blijft ongespecificeerd en staat terecht buiten de score. |
| 8 | Circa 1,6 miljoen huishoudens ontvangen huurtoeslag | Klopt in WON-503. |
| 9 | Huurregister: besluit uiterlijk november 2026, implementatie 2027-2030 | Klopt in WON-503. |
| 10 | Borging middenhuur voor corporaties mogelijk vanaf 2028 | Klopt in WON-503. |
| 11 | De Tweede Kamer heeft 17 fracties en de vermelde zetelaantallen | Klopt in WON-512. |
| 12 | San Francisco: 15% minder huuraanbod bij getroffen verhuurders en 20% minder mobiliteit | Klopt in WON-524. De bron noemt ook minder verdringing van zittende huurders. |
| 13 | WON-525: Berlijn kende een huurstop op de huur van 18 juni 2019 | Klopt. De opgegeven URL opende bij de handmatige controle en bevat het citaat letterlijk. De bron meldt ook dat het Bundesverfassungsgericht de regeling wegens ontbrekende deelstaatbevoegdheid nietig verklaarde. De bronscriptfout lijkt daarom een tijdelijke fetchfout. |
| 14 | CPB/PBL H12 is budgetneutraal | Klopt voor de in WON-511 beschreven standaardhuurvariant, niet voor de lokale variant in de inventaris. |
| 15 | CPB/PBL H1 levert 0,8 miljard euro saldoverbetering op | Klopt voor de doorrekening uit 2016 met 3% reële huurstijging, dertig jaar en verhuurderheffing, niet voor het huidige beschreven pakket. |
| 16 | SEO noemt middenhuurregulering de overheidsmaatregel met de sterkste negatieve invloed op het investeringsklimaat | Klopt in WON-526. De bron vermeldt tegelijk dat minder regulering de betaalbaarheid voor gereguleerde huurders verslechtert. |

## Verslag aan de hoofdagent

`betaalbaarheid-huur`: afgekeurd in ronde 2. De ronde-1-herstelpunten zijn grotendeels opgelost en WON-525 is handmatig bevestigd, maar de normhuur- en marktconforme-hurenvarianten gebruiken ramingen van anders vormgegeven maatregelen. Ook is de onbepaalde vermogenstoets nog scorebaar huidig beleid; deze drie punten kunnen de pakketvergelijking materieel beïnvloeden.
