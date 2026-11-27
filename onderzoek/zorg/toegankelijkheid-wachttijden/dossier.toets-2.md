# Dossiertoets 2 toegankelijkheid en wachttijden

Datum: 2026-11-27  
Getoetst: dossier versie 3, resultaat concept, kader versie 4, doelgroepoverlap en vier scoringsruns.

## Reikwijdte

Hertoets volgens H11.48. Het vorige blokkerende punt was de ontbrekende meetlat voor duur en omvang van wachttijden. Ik heb de nieuwe effecten op `treeknorm-polikliniek`, samenloop, het conceptresultaat, de beslissende kosten en budgetten, `doelBuitenSubthema`, de runs en spiegelrun, en een steekproef van citaatfouten gecontroleerd. De aangeleverde voorcheck meldt 0 fouten. Mijn bronnencheck over de vier scoringsbestanden telde 3.939 verwijzingen: 3.643 ok, 239 citaten niet gevonden, 52 URL-fouten en 5 niet-leesbare pagina's.

## Oordeel

**Afgekeurd.** De nieuwe meetlat verhelpt de kern van het vorige punt: het kader meet nu ook het aandeel gerapporteerde poliklinische wachttijden boven vier weken. De modeluitkomst maakt echter gebruik van onvolledige effectscores op deze meetlat, waaronder een effect bij een toegevoegd voorstel; daardoor is de pakketkeuze niet controleerbaar.

## Blokkerende punten

1. **`onderzoek/zorg/toegankelijkheid-wachttijden/scoring-2.json`, `maatregelen[S42/m-fvd-huisarts-tijd].effecten[subdoel=treeknorm-polikliniek].klasse` (en 34 andere effecten op dit subdoel in dezelfde run): ontbrekende grootteklasse. Route: onderzoeker, nieuwe blinde scoring van de geraakte effecten in alle runs.** In run 2 zijn 35 van de 47 indicatieve effecten op `treeknorm-polikliniek` zonder klasse ingevuld, terwijl de richting wel is ingevuld en `2030` en `2035` op nul staan; het rekenmodel behandelt een ontbrekende klasse als nul. Dit raakt onder meer `m-fvd-huisarts-tijd`, dat in het gekozen voorstel zit en een marge van 0,72 heeft. De gevoeligheidsvariant zonder `treeknorm-polikliniek` kiest bovendien een andere combinatie: `m-azwa-c3` valt weg en `m-zorgplicht-bemiddeling` komt terug; ook `m-huisarts-huisvesting` valt weg wanneer een bestaand onvervuldheidsdoel wordt weggelaten. Omdat ontbrekende grootten dus als nuleffect worden doorgerekend op een meetlat die de pakketcombinatie verandert, kan dit de score en de keuze zichtbaar veranderen (H11.47, H11.49, H11.57). Herstel via de onderzoeker; de toetser mag de ontbrekende klassen niet zelf invullen.

## Controle van de meetlat, effecten en samenloop

- **Opgeloste blokkade:** kader versie 4 is in `kader.toets-4.md` goedgekeurd. De indicator kijkt naar gerapporteerde poliklinische wachttijden boven vier weken. De [VZinfo-bron](https://www.vzinfo.nl/prestatie-indicatoren/uitvoering-van-zorg-en-preventie/toegankelijkheid/wachttijden) bevestigt 50,6% in 2025 en de afbakening tot de derde afspraakmogelijkheid. De bron waarschuwt ook dat wachttijden per afdeling niet naar capaciteit worden gewogen en dat een wachttijd van vijf en tien weken allebei alleen als "boven de norm" meetellen. De maat ziet dus veranderingen die slots over de vierwekengrens verplaatsen, maar niet de totale aantallen wachtenden of het verschil in duur boven die grens. Dat is in het kader en de bron toegelicht en is op zichzelf geen nieuw blokkerend punt.
- **Wachtlijstbemiddeling:** `m-azwa-c3` heeft in de drie normale runs een middelgroot positief effect, in run 1 afgeleid als 4,3 procentpunt met een brede band en expliciete aanname. Menzis onderbouwt kortere wachttijden voor geholpen verzekerden, maar niet rechtstreeks een nationale daling van het aandeel gerapporteerde aanbieder-slots boven vier weken. De omzetting is als aanname en onzekerheid gemarkeerd; daarom behandel ik dit als onzekerheid en niet als een bron die meer zegt dan zij zegt.
- **Wachtnormen:** voor `m-azwa-c4` en `m-treeknormen` staan nul-effecten op de nieuwe indicator. Dat is verdedigbaar voor een maat die de vaste vierwekengrens meet: een aanpassing van de norm of registratie zelf verandert de feitelijke wachttijd niet automatisch. Het effect van een norm die de wachttijd daadwerkelijk verlaagt kan de maat wel oppikken.
- **Capaciteit:** effecten lopen uiteen. `m-fvd-huisarts-tijd` heeft in de normale runs meestal een klein positief effect, maar de klasse ontbreekt in run 2. `m-huisarts-huisvesting` heeft een klein negatief effect in run 1 en geen bruikbare grootte in de overige runs. Dit maakt een ondubbelzinnige conclusie over capaciteit onmogelijk.
- **Samenloop:** de toegevoegde populaties voor `treeknorm-polikliniek` staan in `doelgroepoverlap.json`. De runs gebruiken factoren uit de tabel, onder meer factor 1 tussen wachtlijstbemiddeling en de boven-normgroep; onzekerheden tussen inkomensgroepen en wachtlijstpopulaties zijn als aannames met band vastgelegd. Ik vond geen afwijkende factor in de beslissende bemiddelingsparen. De samenloop is hiermee inzichtelijk, maar herstelt de ontbrekende effectklassen niet.
- **Runs en spiegelrun:** het nieuwe subdoel staat in alle vier de runs. Run 1 bevat zowel positieve als negatieve kleine effecten en enkele grotere effecten; run 2 zet veel indicatieve effecten zonder klasse op nul; run 3 en de spiegelrun kennen veel expliciete nuleffecten. Bij de vier omgekeerd gecodeerde maatregelen is geen brede, uniforme tekenvoorkeur zichtbaar: `m-bmh-concurrentie` is in twee normale runs positief en in de spiegelrun nul, `m-sp-huisarts` is eenmaal klein negatief en verder nul of onbepaald, en de twee andere zijn overwegend nul. Het eerste verschil is een onzekerheid, geen zelfstandige blokkade omdat die kandidaat niet in het gekozen voorstel zit. Voor `m-azwa-c3` verschillen de normale runs en de spiegelrun ook, maar deze maatregel is niet een van de omgekeerd gecodeerde maatregelen; dat verschil bewijst dus geen politiek spiegel-effect.

## Resultaat, kosten en budget

- Het resultaat meldt `verschilAantoonbaar: false`, bewijslabel `zwak` en 0% gekwantificeerd. De verschilband is P10 -0,77, P50 0,00 en P90 +0,58. De uitkomst toont geen aantoonbare verbetering ten opzichte van huidig beleid.
- Het veld `uitsplitsing` geeft 0 voor meetcijfers, 3,87 voor kosten en 1,06 voor bijeffecten (totaal 4,93). De modeluitkomst wordt dus vooral door het kostensubdoel gedragen, niet door een gemeten winst op wachttijden. Dat is zichtbaar gemaakt en op zichzelf geen methodiekfout; de berekende uitkomst claimt ook geen aantoonbare verbetering.
- De kosten en budgetten van de beslissende toevoegingen en verwijderingen zijn consistent als schatting of bronbedrag en hebben onzekerheidsbanden. De twee toevoegingen zijn `m-wrr-prioritering` (-€200 mln kosten en budget per jaar, band -€800 mln tot +€200 mln) en `m-fvd-huisarts-tijd` (€45 mln, band €15 mln tot €90 mln). De vier verwijderde huidige maatregelen zijn `m-azwa-c4` (€10 mln kosten, budget €0), `m-eerstelijn-subsidie` (€8 mln kosten en budget), `m-treeknormen` (€15 mln kosten, budget €0) en `m-zorgplicht-bemiddeling` (€80 mln kosten, budget €0). De geschatte bedragen en brede banden maken geen afwijking boven de H11.47-grens aannemelijk.
- De huidige `m-azwa-c3`, die in de vorige uitkomst nog als te schrappen werd getoetst, blijft nu staan met €250 mln kosten en €200 mln budgettair effect per jaar, beide geschat met een brede band. Deze raming was al volledig onderdeel van de vorige gerichte kostencontrole; de dossierwijziging raakt alleen de effectscore.
- De beslissende GGZ-posten die buiten dit subthema vallen staan als `doelBuitenSubthema` gemarkeerd en blijven buiten de beoordeling. Het eerder genoteerde herstelpunt `m-iza-transformatiemiddelen` blijft ongemarkeerd. De post staat op nul voor de horizonkosten en -begroting en is niet toegevoegd of geschrapt; dit herstelpunt verandert de uitkomst hier niet en blokkeert deze hertoets niet.

## Steekproef citaten

- **SCR-1-006, niet gevonden door het bronscript:** het citaat over 108.878 GGZ-wachtplekken is terug te vinden bij vraag 108 van [Kamerstuk 36800-XVI nr. 16](https://zoek.officielebekendmakingen.nl/kst-36800-XVI-16.html). Dezelfde alinea noemt 62.598 plekken buiten de Treeknorm en zegt dat plekken geen unieke personen zijn. De bron ondersteunt de claim; de automatische tekstvergelijking mist hier de vorm van de officiële publicatie.
- **SCR-S-029, citaat niet gevonden:** de [VZinfo-pagina](https://www.vzinfo.nl/prestatie-indicatoren/uitvoering-van-zorg-en-preventie/toegankelijkheid/wachttijden) toont de 50,6% voor polikliniek in 2025 en vermeldt de noemer, de derde vrije plek en de beperkingen van de indicator. De broninhoud klopt; de fout komt door de opmaak van de tabel.
- **SCR-1-017, Menzis:** de [pagina](https://www.menzis.nl/over-menzis/nieuws-en-blogs/wachtlijsten/meer-dan-122-dagen-wachttijdwinst-per-verzekerde) bevestigt dat 94% van ruim 7.500 leden die bemiddeling vroegen een kortere wachttijd kreeg, met gemiddeld 122 dagen winst. Dit betreft geholpen verzekerden en is geen directe nationale effectmeting van alle gerapporteerde wachttijdslots.
- Ik vond in de geraadpleegde bronnen van de vier scoringsbestanden geen verwijzing naar een lokaal bestand als bron. Een HTTP 403, 500 of een pagina die niet leesbaar is voor het script heb ik niet als bewijs tegen of voor de inhoud gebruikt.

## Herstelpunten en verbeterpunten

1. Herstel de ontbrekende klassen en motiveer nuleffecten expliciet waar het verwachte effect onder de drempel valt. Laat de correctie blind en in alle runs uitvoeren; laat daarna het bestaande rekenmodel het resultaat opnieuw berekenen.
2. Houd bij de uitkomst zichtbaar dat de Treeknormmaat niet naar wachtvolume weegt en geen duurverschil boven vier weken meet.
3. Verwerk bij een volgende wijziging het eerdere herstelpunt over `m-iza-transformatiemiddelen` door de buiten-subthema-markering opnieuw te beoordelen en de horizonwerking te motiveren.

## Niet gecontroleerd

Geen nieuwe toets van de kaderkeuzes buiten de toegevoegde maat, geen herinventarisatie van het aanbod en geen herberekening van varianten. De varianten, gevoeligheid, uitsplitsing en marges in `resultaat.json` zijn gevolgd.
