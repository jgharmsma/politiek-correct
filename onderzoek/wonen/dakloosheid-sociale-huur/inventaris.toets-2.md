# Inventaris dakloosheid-sociale-huur, ronde 2

Datum: 2026-11-02. Toetser: pc-toetser. Peildatum inventaris: 2026-10-31. Toetskader: methodiek v1.9, H7 stap 5 en H11.47-49, bronarchitectuur, onderzoek/README.md en pc-toetser Reikwijdte v1.7.

Getoetst: `inventaris.json`, `inventaris.md` en `bronnen-inventaris.json`. Gelezen: ronde 1 (`inventaris.toets.md`) en de volledige hersteldiff van commit `178db2e71d774f79fe58ffd4dbd2149ab92f88ca` ten opzichte van zijn ouder. Dit is een hertoets volgens H11.48: alleen de vijf eerdere blokkades en het herstel daarvoor, geen nieuwe volledige inventaristoets of kadertoets. De verwijzingen naar woningbouw-aanbod zijn gericht vergeleken met de daar genoemde maatregelen.

Meegegeven bronscriptresultaat: alle verwijzingen ok. De URL- en citaatcontrole is niet integraal herhaald. Onderstaande inhoudelijke steekproef is zelfstandig uit de bronnen opgehaald.

## Oordeel: **goedgekeurd**

Alle vijf blokkerende punten van ronde 1 zijn opgelost. Het herstel levert geen aangetoonde nieuwe integriteitsfout of andere blokkerende fout op. De onbekende totalen blijven toegestaan waar het volume niet bepaalbaar is; expliciete schattingen worden niet afgekeurd om hun onzekerheid. De twee herstelpunten hieronder leiden volgens H11.48 niet tot een nieuwe toetsronde.

`inventaris.json.status` is op `goedgekeurd` gezet. De inhoudelijke inventaris en het bronregister zijn niet door de toetser herschreven.

## Blokkerende punten

Geen.

## Afhandeling van de vijf eerdere blokkades

1. **Actueel preventiebeleid en Wlz-aanpak: opgelost.** `huidigBeleid` en `m-vroegsignalering` bevatten nu de impuls van 20 miljoen, de doorgeleiding van 19,7 miljoen en de verbetermaatregelen. De reeds bestaande uitvoering wordt uitdrukkelijk onderscheiden van de impuls; 20 miljoen wordt niet als gemeten totaal van alle vroegsignalering gepresenteerd. De oude 15 miljoen wordt niet zonder onderbouwing erbij opgeteld. De gemeentefondsregel IBO Problematische schulden is dezelfde doorgeleiding en staat niet als tweede maatregel. Het verschil tussen de structurele begrotingslijn en de voorwaardelijke afspraken tot eind 2029 is zichtbaar. `m-wlz-pilots` bevat de tien pilotregio's en toolkits, staat in de huidige vlaggen, `huidigBeleid.maatregelIds` en `p-huidig`, en boekt geen tweede Wmo-zorgbudget. Een totaal zonder landelijk aantal plaatsen blijft onbekend. **Waarom dit eerder blokkeerde:** het ontbreken van een beleidsimpuls boven 10 miljoen per jaar en van een afzonderlijk woonzorginstrument kon de vergelijking met huidig beleid en de betrokken groepseffecten veranderen.

2. **SP-, PVV- en Volt-alternatieven: opgelost.** `m-uitzetting-alternatief-sp` bewaart het verbod zonder alternatief, `m-taak-af-pvv` de afschaffing zonder gekoppelde flexbouw, en `m-rha-volt` de afzonderlijke RHA-intensivering van 200 miljoen in 2030. Herkomst en partijbeschrijvingen zijn bijgewerkt. De SP- en PVV-uitvoeringsbedragen zijn expliciete schattingen met dezelfde ruime bewijsstandaard als de andere varianten. Het RHA-fiche wordt onderscheiden van Volt_271 en niet geheel aan dakloze mensen toegerekend. De inventaris vermeldt dat deze alternatieven nog niet in een voorgedefinieerd pakket zitten; er wordt hier nog geen pakketuitkomst goedgekeurd. **Waarom dit eerder blokkeerde:** het weglaten van zelfstandige instrumenten uit verschillende politieke richtingen kon de keuzeruimte en de uiteindelijke pakketkeuze veranderen.

3. **Kostenzoekstap Skaeve Huse en capaciteitsvoorstellen: opgelost.** `m-skaev-ja21.kosten` gebruikt de geopende Valente-analyse als vergelijkbare eenheidsprijs, met de beperkingen van de bron en de ontbrekende locatiekosten. Het ontbreken van een landelijk extra volume is nu de reden voor het onbekende totaal. De potentiële besparingen zijn niet als bewezen landelijk bedrag afgetrokken. Bij de andere gewijzigde capaciteitsvoorstellen zijn zoekingangen, bestaande posten en ontbrekende volumes beschreven; bestaande opvanguitgaven worden niet als nieuwe capaciteit geboekt. **Waarom dit eerder relevant was:** het overslaan van de zoekstap kon een prijsbaar alternatief ten onrechte op onbekend zetten en zo via H11.46 uitsluiten; een zoekloggebrek op zichzelf zou onder H11.47 nu slechts een herstelpunt zijn.

4. **Budgettair totaal briefadresloketten: opgelost.** `m-briefadres-volt.budgettair` erkent extra toeslagen en uitkeringen als begrotingsuitgaven en laat het totaal eerlijk onbekend. De 8 miljoen, band 4-16, blijft herkenbaar als uitvoeringsschatting en als maatschappelijke kosten. Het onderzochte CBS-registerbestand meet bestaande registraties, geen extra uitkeringsgebruik door de voorgestelde loketten. Daaruit is terecht geen nieuwe landelijke instroom afgeleid. De dekking benoemt het ongeraamde extra beroep en de standaarddekkingen. **Waarom dit eerder blokkeerde:** overdrachten principieel buiten het begrotingstotaal laten kon de budgettaire last en benodigde dekking onderschatten, ook wanneer zij geen maatschappelijke kosten zijn.

5. **Volt-bouwpost tegenover woningbouw-aanbod: opgelost.** `m-tijdelijk-volt` beperkt zich nu tot aanvullende begeleiding, voor zover die niet in de bouwpost zit. Het verwijst concreet naar `m-volt-tijdelijk` in woningbouw-aanbod: Volt_271, 300 miljoen in 2030 en cumulatief 2 miljard tot en met 2034. Die bouwmiddelen en woningen worden hier niet opnieuw geboekt. De bron geeft geen uitsplitsing naar uitsluitend dakloze mensen; de inventaris verzint die niet. Het afzonderlijke RHA-fiche is expliciet onderscheiden. **Waarom dit eerder blokkeerde:** twee onbegrensde beschrijvingen van dezelfde tijdelijke woningen konden later tot dubbele kosten of effecten en een andere pakketuitkomst leiden.

## Zelf opgehaalde bronsteekproef

Controle op betekenis, periode, populatie en eenheid, uitgevoerd op 2026-11-02. Geen beleidsscores berekend.

| # | Claim en bron | Resultaat |
|---|---|---|
| 1 | [WON-1623, SZW-begroting 2027](https://www.rijksfinancien.nl/memorie-van-toelichting/2027/OWB/XV), envelop armoede en schulden | Structurele impuls van 20 miljoen per jaar bevestigd; dit is geen meting van alle bestaande uitvoeringskosten. |
| 2 | Dezelfde begroting, overboekingen | 19,7 miljoen naar het gemeentefonds in 2027-2029 bevestigd; geen extra budget naast de impuls. |
| 3 | [WON-1601, gemeentefonds 2027](https://www.rijksfinancien.nl/memorie-van-toelichting/2027/OWB/B), tabel 11 | IBO Problematische schulden: 21.323 duizend in 2026 en 19.653 duizend per jaar in 2027-2031 bevestigd. |
| 4 | [WON-1624, primaire Kamerbrief 2026D45927](https://www.tweedekamer.nl/downloads/document?id=2026D45927) | Verdubbelen van het gemiddelde bereik, halveren van ongewenste signaaluitval en een centraal aanleverpunt bevestigd als beleidsinzet. |
| 5 | [WON-1625, bestuurlijke afspraken](https://www.tweedekamer.nl/downloads/document?id=2026D45928), p. 3 | Minimaal 20 miljoen per jaar tot en met 2029 onder financieel voorbehoud bevestigd, evenals verval per 31 december 2029 zonder structurele middelen. De inventaris benoemt het verschil met de begroting. |
| 6 | [WON-1626, primaire Kamerbrief 2026D50682](https://www.tweedekamer.nl/downloads/document?id=2026D50682) | Tien pilotregio's, gezamenlijke toeleiding naar Wlz-woonzorg en landelijke toolkits bevestigd; geen landelijk jaarbudget of totaal aantal nieuwe plaatsen aangetroffen. |
| 7 | [WON-1614, SP-programma](https://dnpprepo.ub.rug.nl/88738/7/SP-verkiezingsprogramma-TK2025.pdf), p. 10 | Verbod op huisuitzetting zonder alternatief bevestigd als voorstel; de kosten volgen niet uit het programma en zijn als aanname herkenbaar. |
| 8 | [WON-1615, PVV-programma](https://dnpprepo.ub.rug.nl/88766/1/PVV%20Verkiezingsprogramma%20TK%202025.pdf), p. 15 | Schrappen gemeentelijke huisvestingstaakstelling bevestigd, zonder gekoppelde verplichting tot sobere flexbouw. |
| 9 | [WON-1005, Keuzes in Kaart](https://www.cpb.nl/system/files/cpbmedia/CPB_Keuzes-in-Kaart-2027-2030.pdf), Volt_287 en tabel 13.9.1 | Afzonderlijke intensivering RHA van 0,2 miljard in 2030 bevestigd: 200 miljoen. |
| 10 | Dezelfde bron, Volt_287, p. 283 | Meerdere aandachtsgroepen bevestigd, waaronder statushouders, uitstromers, dakloze mensen en studenten; geen verdeling van het bedrag over deze groepen. |
| 11 | Dezelfde bron, Volt_271, p. 282 | 0,3 miljard in 2030 en cumulatief 2 miljard tot en met 2034 voor tijdelijke bouw bevestigd; afzonderlijk van Volt_287. |
| 12 | [WON-1627, Valente](https://www.tweedekamer.nl/downloads/document?id=2026D28091), p. 1-2 | Voorzieningskosten van 25.000-35.000 euro per persoon per jaar bevestigd; beheer, begeleiding en vastgoed zijn inbegrepen. Geen landelijke JA21-raming. |
| 13 | Dezelfde analyse, p. 1 | Locatieafhankelijke eenmalige realisatiekosten zijn niet opgenomen; deze beperking is correct vermeld. |
| 14 | [WON-1628, CBS-spreadsheet](https://www.cbs.nl/-/media/_excel/2025/10/briefadressen-dakloze-mensen.xlsx), Tabel 1, R6 en R10 | Voor 2024: 4.400 geregistreerde dakloze mensen in het bijstandregister en 86% met briefadres bevestigd. De populatie is 18 tot 65 jaar, peildatum 1 januari. |
| 15 | Dezelfde spreadsheet, Introductie en Tabel 1 | Het betreft bestaande opvang-, bijstands- en reclasseringsregisters. Die tellen niet de door nieuwe loketten veroorzaakte extra uitkeringsinstroom. De onbekende begrotingshoofdsom wordt dus niet door deze tabel ingevuld. |
| 16 | [WON-1630, RHA-pagina](https://www.volkshuisvestingnederland.nl/onderwerpen/huren-en-wonen/regeling-huisvesting-aandachtsgroepen), nieuws 4 december 2025 | Circa 150 miljoen voor ruim 16.500 woningen bevestigd als bestaande toekenningsronde; geen tweede boeking naast de Volt-intensivering. |
| 17 | [WON-1629, CBS verblijf en opvang](https://dashboards.cbs.nl/longreads/2026/landelijke-ontwikkelingen-in-de-Wet-maatschappelijke-ondersteuning-2017-2025/5_verblijf.html), §5.1 | De tekst noemt 1,6 miljard in 2025 en een eerdere verschuiving van Wmo naar Wlz. Het zijn bestaande uitgaven, geen volume van de nieuwe voorstellen; niet nogmaals opgeteld. |

De CPB-PDF gaf een fout in de webtool; een rechtstreekse download van dezelfde URL gaf HTTP 200. De tekst is in het geheugen gelezen met `pdftotext -layout`. De twee Kamerbrieven zijn rechtstreeks als DOCX opgehaald (HTTP 200) en via de XML-paragrafen uitgelezen. Voor WON-1624 en WON-1626 is daarmee de primaire bron gecontroleerd naast de HTML-verwijzing in het register. De CBS-XLSX is rechtstreeks opgehaald (HTTP 200) en via de werkblad-XML uitgelezen. Er zijn geen bronbestanden aan de repository toegevoegd.

## Herstelpunten, zonder nieuwe toetsronde

1. **Kleine aanvullende boeking Wet regie expliciet toedelen.** `m-urgentie-wet.kosten.toelichting` en `inventaris.md` verklaren terecht dat 59,172 miljoen mede een VWS-component van circa 3 miljoen bevat. Die component zit echter niet in de genoemde VRO-som van 56,2 plus 17,8 miljoen bij `m-wet-regie`. Leg bij samenvoeging vast waar die 3 miljoen meetelt of waarom deze binnen een andere bestaande post valt; dezelfde wet is op zichzelf geen bewijs van dubbele boeking. Dit is een kleine budgettaire afbakening onder de dubbele materialiteitsgrens, zonder aangetoonde afzonderlijke verandering van een subdoel, en geen reden voor afkeuring.

2. **Datasetverwijzing briefadressen preciezer maken.** `m-briefadres-volt.budgettair.bronnen` citeert alleen de omschrijving van de CBS-maatwerkpagina, terwijl de toelichting 4.400 en 86% gebruikt. Voeg de werkelijke tabelverwijzing toe met peiljaar, populatie 18 tot 65 jaar en de rij/kolom voor deze waarden (Tabel 1, R6/R10). De cijfers zijn zelfstandig bevestigd; dit is herstel van de vindplaats, geen onjuiste bronclaim.

## Verbeterpunten voor de volgende fase

- Zet de beschreven kaspaden om naar de horizonjaren voordat er wordt gerekend: EU-opvang eindigt zonder verlenging, RHA heeft hier een bronbedrag voor 2030 en geen afzonderlijk bedrag voor 2035. Een eventuele extrapolatie moet herkenbaar een scenarioaanname zijn.
- Maak in het sjabloon de afbakening van begeleiding tegenover Volt-bouw, de extra 40-procentmix tegenover `m-betaalmix` en de overlap tussen uitzettingsvarianten concreet. Een kruisverwijzing bewijst nog niet dat alle marginale uitvoeringskosten en effecten zijn afgedekt. De dossiertoets controleert dit volledig als de betrokken maatregelen beslissend blijken (H11.49).
- Synchroniseer bij redactie de conceptvermelding bovenaan `inventaris.md` met de JSON-status en voeg het lokale bronregister samen. Deze toets wijzigt volgens de rol alleen de JSON-status en schrijft het toetsrapport.

## Gerichte structuurcontrole

Python-asserties slagen voor JSON-parse, unieke maatregel-ID's, bestaande en unieke pakketverwijzingen, gelijke huidige vlaggen en huidige lijsten, volledige bronobjecten met bestaand bron-ID, geordende kosten- en budgetbanden en half-dubbel bij geschatte kosten. Uitkomst: 36 maatregelen, negen huidig, tien pakketten, 30 lokale bronnen en 148 bronobjecten. WON-1005 bestaat in het bronregister van woningbouw-aanbod. Kostenstatussen: zes bron, negentien geschat en elf onbekend. Alle zes stromingen en vier hoekkwadranten blijven aanwezig.

De politieke tegenpolen zijn gelijk behandeld: zowel het SP-verbod als de PVV-afschaffing heeft een herkenbare uitvoeringsaanname; geen van beide partijprogramma's is een bron voor gemeten effecten. Er zijn in deze fase geen effecten, scores of pakketkeuzes berekend. Andere kaderbestanden en andere subthema's zijn niet gewijzigd.

## Verslag aan de hoofdagent

Oordeel: goedgekeurd, inventaris dakloosheid-sociale-huur, ronde 2.
Blokkerende punten: geen; alle vijf punten van ronde 1 opgelost.
