# Dossiertoets AOW-ouderen

Datum: 2026-11-27  
Getoetst: dossier versie 1, blinde runs 1-3, spiegelrun, gedeelde doelgroepoverlap en conceptresultaat. Volledige kostentoets van de beslissende maatregelen volgens H11.49.

## Oordeel

**Afgekeurd.** De bronverwijzingen in de scoring zijn op integriteit niet op orde. De uitkomst is zwak onderbouwd en niet robuust, maar dat is op zichzelf geen afkeurgrond: de onzekerheid staat zichtbaar in resultaat.json.

## Blokkerende punten

1. **Bestand:** `scoring-2.json`, velden `maatregelen[].groepseffecten[].bronnen); `bronnen-scoring-2.json`, bron `SCR-2-013`. De 376 verwijzingen gebruiken `file://doelgroepoverlap.json` als bron voor groepseffecten. Een lokale bestandsverwijzing is geen geldige bron en de overlapformule onderbouwt die groepseffecten niet. **Dit blokkeert omdat een volledige scoringsrun met bronverwijzingen die niet als bewijs kunnen dienen de integriteit van het dossier aantast (H11.47a).** Route: **onderzoeker**.
2. **Bestand:** `scoring-1.json`, maatregel `S27` (`m-aio-ambtshalve`), effect `armoederisico-65plus`, bron `SCR-1-012`. Het Engelstalige citaat over de betekenis van de AROP-indicator staat niet op de gekoppelde Nederlandstalige CBS-pagina. **Dit blokkeert omdat een niet-gevonden citaat als bron voor een scoreclaim wordt gepresenteerd (H11.47a).** Route: **onderzoeker**.
3. **Bestand:** `scoring-1.json`, maatregel `S29`, effectbron `SCR-1-013`. Het citaat `overlapfactor ≈ aandeel_beide / min(bereikA, bereikB)` staat niet in de gekoppelde CPB-publicatie en is een eigen formule, geen citaat uit die bron. **Dit blokkeert omdat de scorer een eigen afleiding als letterlijk bronbewijs opvoert (H11.47a).** Route: **onderzoeker**.

## Herstelpunten

- `SCR-2-008` citeert in scoring-2 passages over de rol van de AOW die de bronscriptcheck niet in het gekoppelde IBO-bestand vond. De claim kan elders voorkomen; vervang of bevestig de bron bij de volgende verwerking. De automatische melding alleen bewijst niet dat de inhoud onjuist is.
- De 13 verwijzingen met CPB-404 en de ene verwijzing met `null` zijn niet controleerbaar via het bronscript. Vervang de kapotte of ontbrekende URL's waar ze de onderbouwing dragen. De CPB-403-responses tel ik niet als bewijs dat citaten onjuist zijn.
- De overlapwaarden zijn in de gedeelde tabel te herleiden tot bronwaarden en benoemde aannames. De runverwijzing naar die lokale tabel moet worden vervangen door controleerbare bronverwijzingen bij de onderliggende waarden.

## Uitkomst, kosten en effecten

Het conceptresultaat rapporteert een mediane achterstand van 54,5 punten, met P10/P90 26,1/71,9, en noemt de uitkomst niet robuust. Het bewijslabel is zwak: 1,7% gekwantificeerd. De gevoeligheidsanalyse houdt de conclusie “beter” overeind, maar zonder het subdoel niet-gebruik-AIO kiest het model een ander pakket. Dat subdoel beïnvloedt de pakketkeuze dus zichtbaar. De scoreringsruns geven uiteenlopende effecten voor AIO verhogen en niet-gebruik: sommige ramen een kleine, onzekere verbetering, andere nul. De onzekerheid is in de runs benoemd en is daarom niet zelfstandig blokkerend.

De kosten dragen de uitslag niet: de uitsplitsing geeft -0,93 punt voor kosten tegenover 38,62 voor meetcijfers en 16,82 voor bijeffecten. Ook zonder bijeffecten blijft de uitkomst beter volgens de opgenomen modelvariant. De beslissende kosten en budgetten hebben een redenering en ruime band; in de gecontroleerde bronstukken vond ik geen aantoonbare afwijking die zowel meer dan 25% als meer dan 10 miljoen euro per jaar bedraagt. De AOW-uitkering is als overdracht terecht niet als maatschappelijke kosten geboekt; de budgettaire post blijft afzonderlijk zichtbaar.

De gedeelde overlap is consequent als dezelfde invoer in de vier runs gebruikt. In steekproef van acht paren zijn de factoren te herleiden tot de overlapregels in de tabel; onzekerheden over huishoudens/personen en ontbrekende kruistabellen zijn benoemd. De voorcheck geeft geen fouten, wel 344 signalen, vooral voor ontbrekende overlap tussen kandidaatparen. De signalen zijn niet op zichzelf een blokkerende fout, maar de lokale bronverwijzingen hierboven verhinderen onafhankelijke controle van run 2.

## Steekproef citaten en bronverschillen

Ik heb tien verwijzingen uit de 35 “citaat niet gevonden”-meldingen steekproefsgewijs gecontroleerd. De Rekenkamer-verwijzing `SCR-1-005` ondersteunt inhoudelijk de band van 48-56% AIO-niet-gebruik; de melding lijkt op een verschil in tekstextractie/spatiëring rond het percentage en blokkeert niet. Bij `SCR-1-012` en `SCR-1-013` staat het opgegeven citaat niet in de gekoppelde bron, zoals hierboven geblokkeerd. De herhaalde `SCR-2-008`-verwijzingen en de Kansrijk-tabelverwijzingen leveren zonder aanvullende controle geen bewijs dat de inhoud onjuist is; ze staan als herstelpunt. Geen URL-fout wegens HTTP 403 is als citaatbewijs gebruikt.

## Mechanische controle

- `python3 scripts/voorcheck.py onderzoek/bestaanszekerheid/aow-ouderen`: 0 fouten, 344 signalen.
- `npm run -s bronnencheck -- bestaanszekerheid onderzoek/bestaanszekerheid/aow-ouderen/scoring-1.json onderzoek/bestaanszekerheid/aow-ouderen/scoring-2.json onderzoek/bestaanszekerheid/aow-ouderen/scoring-3.json onderzoek/bestaanszekerheid/aow-ouderen/scoring-spiegel.json`: 1.307 verwijzingen; 689 ok, 35 citaat niet gevonden, 578 URL-fout, 5 niet leesbaar; overige foutcategorieën 0.
- JSON-structuur en dossierstatus na wijziging gecontroleerd.
