# Inventaris koopmarkt-starters, ronde 4 (hertoets na herstel, H11.48)

Datum: 2026-11-10. Toetser: pc-toetser. Getoetst: commit 9717eed (`inventaris.json`, `inventaris.md` met de sectie "Herstel na inventaris.toets-3.md", `bronnen-inventaris.json`) tegen de afgekeurde versie 3a92e9d en de goedgekeurde versie eb7857f. Toetskader: methodiek v1.12 (4.4, 5.1, 5.2, 6.1, H11.47-49, H11.52, H11.54, H11.55, H11.57) en les 31 en 32. Reikwijdte volgens H11.48: de blokkerende punten van `inventaris.toets-3.md`, de herstelpunten daaruit, en de wijzigingen sinds 3a92e9d. Bronscript (door de opdrachtgever gemeld): 264 van 264 ok.

## Oordeel: **goedgekeurd**

Beide blokkerende punten uit toets-3 zijn werkelijk en juist verwerkt. Er is geen nieuwe integriteitsfout en geen materiele fout gevonden. Er blijven herstelpunten over (hieronder), die zonder nieuwe toetsronde worden verwerkt (H11.48). `inventaris.json.status` staat nog op `concept`; ik heb hem niet gewijzigd omdat deze opdracht alleen dit rapport toestaat. De hoofdagent zet hem op `goedgekeurd` voor de volgende stap.

## Blokkerende punten

Geen.

## Herstelpunten (naar invloed op de uitkomst, de grootste eerst)

1. **Het pakket C van het IBO Vermogensverdeling ontbreekt, en de reden in `inventaris.md` houdt geen stand.** Pakket C (rapport, Pakket C, tabel bij fiche 12 tot en met 15, pagina 103) is wel een samenhangend voorstel van een IBO in de zin van 5.1: fiche 12 (eigenwoningforfait van 0,45 naar 2,45 procent in stappen van 0,10 procentpunt, hypotheekrenteaftrek van 37,05 naar 31 procent in twee jaar, vrijstelling 50.000 euro per fiscale partner; structureel circa 22 miljard vanaf 2043, voetnoot 206), fiche 13 (waardeontwikkeling belasten bij verkoop), fiche 14 en 15 (pensioen) en een terugsluis via de inkomstenbelasting. De maker haalt `p-expert-4` weg omdat "fiche 12 andere tarieven gebruikt dan de maatregelen in deze inventaris". Dat is geen reden tegen het pakket maar een reden om de maatregel van fiche 12 toe te voegen: 5.1 zegt dat de maatregelen van een voorgesteld pakket in de inventaris komen en de set als pakket in het dossier. Een maatregel "forfait stapsgewijs naar 2,45 procent, aftrek naar 31 procent, vrijstelling" staat niet in de inventaris (`m-ewf-verhoging` is alleen het forfait naar 0,7 procent, de aftrekmaatregelen zijn volledige of versnelde uitfasering). Dat de fiches 13 tot en met 15 buiten het subthema vallen (H11.54, pensioenen) rechtvaardigt wel dat het pakket als geheel niet in te vullen is, maar niet dat de kernmaatregel ontbreekt. Waarom geen blokkerend punt: de combinatie van de twee instrumenten (forfait omhoog, aftrek omlaag) komt als variant in tarief al in de inventaris voor, het gaat niet om een nieuw instrument, en een nieuwe bevinding elders blokkeert in een hertoets alleen bij integriteit (H11.48). Herstel: voeg fiche 12 als maatregel toe (CPB-stijl, met `vervangt` bij `m-hra-huidig` en `m-ewf-huidig`, kosten geschat, budgettair uit de pakkettabel en voetnoot 206), en beslis daarna of een pakket van fiche 12 en 13 zonder de pensioenfiches een geldig `p-expert` is of dat de afwijking van pakket C in `inventaris.md` wordt vastgelegd. De raming van 22 miljard blijft in `inventaris.md`.
2. **`m-ozb-verdubbelen.kosten.kostenStatus: "bron"` klopt niet.** `inventaris.json`, `kosten`. De 0 is een eigen redenering (overdracht, geen uitvoeringspost), niet een bronraming; alleen het budgettaire bedrag (2,7 miljard) komt uit de bron. Het voorbeeld `m-nfbk` heeft wel een bronbedrag bij de kosten. Zet `kostenStatus` op `geschat` met `aanname: true` bij de 0, of leg in de toelichting vast dat de bron de uitvoering niet noemt. De band laag gelijk aan hoog bij het budgettaire bedrag (2,7 miljard) past bij een puntraming, maar het CPB noemt zelf huizenprijsdaling en doelmatigheidswinst; een smalle band is dan een keuze, geen bronwaarde. Niet materieel.
3. **`WON-V112-KOOP-005` (Raad van State) staat niet meer in `inventaris.json`.** Het citaat blijft als context in `inventaris.md`. Prima, maar de bron staat nog in `bronnen-inventaris.json` en wordt nergens gebruikt in de JSON. Zeg in `inventaris.md` dat het een contextbron is, of haal de bron weg.
4. **`sjabloon-sleutel.json` en `sjabloon.json` bevatten de vier nieuwe maatregelen nog niet** (`m-aflossing-half`, `m-ewf-verhoging`, `m-ovb-woningen-af`, `m-ozb-verdubbelen`). Dat valt buiten deze ronde, maar de hoofdagent moet het doen voordat gescoord wordt, zonder "CPB" en "IBO" in de omschrijving van het sjabloon (8.3).

## Verbeterpunten (niet blokkerend)

- Herkomstbalans van de vier nieuwe maatregelen: alle vier CPB of IBO Huursector en kwadrant vernieuwend. De maker zegt terecht dat er geen aanwijsbare serieuze maatregel met eigen instrument ontbreekt; blijf bij het volgende onderzoek letten op behoudende voorstellen.
- `m-ewf-verhoging.dekking.eigen: true` met de nieuwe tekst is nu eerlijk en consistent, maar de fiche is budgetneutraal. Het rekenmodel boekt een lastenverzwaring van 3,5 miljard zonder terugsluis; dat is benoemd en past bij de eerder goedgekeurde keuze.
- `m-doorstroomhypotheek`: de eenheidsprijs blijft een vergelijking met de NHG-exploitatie en niet een bronraming; staat er eerlijk bij.
- Een eerste pagina in `inventaris.md` die de sectie Herstel koppelt aan de teller "9 partijpakketten, geen expertpakket" zou het voor de dossiertoets makkelijker maken.

## Controle per punt uit toets-3

**Blokkerend 1, `p-expert-6` (Raad van State): verwerkt.** Pakket weg (`pakketten` 15 naar 9). `m-startersvrijstelling.herkomst` en de drie RvS-citaten: teruggezet, identiek aan eb7857f (python3, veld voor veld). Het advies stelt inderdaad geen set maatregelen voor (zelf geopend in toets-3). Terecht.

**Blokkerend 2, `p-expert-5` (AFM en DNB): verwerkt.** Pakket weg. De monitor zegt "Een verruiming van de leennormen is ... ook onwenselijk" en noemt geen LTV 90 en geen pakket. De citaten blijven context in `inventaris.md`. Terecht.

**Herstel 1, afbouw `m-ewf-huidig` en `m-nhg`: verwerkt en juist.** Beide `afbouw`-velden zijn weg; de vier eerdere afbouwvelden (`m-hra-huidig`, `m-hillen-rest`, `m-erfpacht-aftrek`, `m-restschuld-renteaftrek`) zijn identiek aan eb7857f. Het forfait is een bijtelling, schrappen is een lastenverlichting zonder lopende verplichting; NHG werkt per transactie en lopende garanties lopen ook zonder afbouw door (H11.55). De sectie "Afbouw (H11.55)" in `inventaris.md` zegt dat. De teruggedraaide wijzigingen kloppen: `m-nhg.dekking` is `eigen: false` met de standaardtekst, identiek aan eb7857f.

**Herstel 2, `p-expert-1` tot en met `-4`: verwerkt, voor 1, 2 en 3 terecht, voor 4 onvolledig.** Zie de beoordeling hieronder en herstelpunt 1. De maatregelen zelf zijn niet gewijzigd; de negen bestaande pakketten zijn identiek aan eb7857f.

**Herstel 3, pakkettotalen uit de JSON: verwerkt.** In de pakketten van `inventaris.json` staat geen bedrag, geen "CPB", "IBO" of "expert" meer (python3 over alle 9 pakketten). De 22 miljard, 221 en 804 miljoen staan alleen nog in `inventaris.md`.

**Herstel 4, buiten de opdracht gewijzigd: verwerkt** (zie blokkerend 1 en herstel 1).

**Herstel 5, `m-ozb-verdubbelen`: verwerkt, met een nieuw herstelpunt (nr. 2).** Het CPB (zelf geopend, Beleidsoptie W2) zegt letterlijk "De maatregel levert in 2025 en structureel ex-ante 2,7 mld euro op." en "(2,5 mld euro in 2020)". De 2,5 miljard is de korting op het gemeentefonds, de 2,7 is het bedrag van de maatregel. Teken klopt: een plus bij het CPB is een verbetering van de overheidsfinancien, dus een ontvangst (min 2.700). De maker noemt ook dat de terugsluis niet in het bedrag zit: het citaat "Bij de maatregelen is geen rekening gehouden met een terugsluis van de budgettaire effecten." staat letterlijk in de bron.

**Herstel 6, verouderde omschrijvingen: verwerkt.** `m-doorstroomhypotheek` zegt nu "centrale scenario ... 2 miljoen euro per jaar, band 0,5 tot 10" en niet meer dat de kosten onbekend blijven. `m-ltv-90` noemt het jaarveld uit de update van 2020.

**Herstel 7, uurprijs `m-studieschuld-niet`: verwerkt en juist.** 4 fte maal 80.000 euro (gedeeld door 1.600 uur is 50 euro per uur) is 0,32 miljoen; samen met het verlies van 1,8 miljoen is 2,12 (band 0,53 tot 8,48, dus een kwart en vier keer). Budgettair 0,32 (0,08 tot 1,28). `m-studieschuld-maatwerk-gl`: een kwart van het volume, dubbele toezichtprijs: budgettair 0,25 maal 0,32 maal 2 is 0,16, kosten 0,25 maal 2,12 is 0,53. Alle bedragen met python3 nagerekend. `inventaris.md` toont dezelfde getallen.

**Herstel 8, `m-ewf-verhoging.dekking`: verwerkt.** De tekst zegt nu dat het bedrag de bruto opbrengst is, dat die geen uitgave dekt en dat de terugsluis niet in het bedrag zit.

**Herstel 9, buitenland: verwerkt.** Vier pagina's geopend (WON-V112-KOOP-H01 tot en met -H04), zoektermen en citaten staan in `inventaris.md`. Ik heb alle vier zelf geopend: de zes citaten staan letterlijk in de pagina (de Vlaamse pagina schrijft "3 procent"; GOV.UK noemt "Published: 15 September 2026"; de Vlaamse pagina vermeldt de intentie voor 2027). De claim "zelfde soort instrument als de bestaande maatregel, geen eigen instrument" klopt: Help to Buy is een publieke lening voor kopers (startersfonds), de Vlaamse woonbonus en de Finse afschaffing zijn uitfasering van renteaftrek (aanwezig), het Vlaamse verkooprecht is een overdrachtstarief (aanwezig). Geen nieuwe maatregel is hier terecht.

**Verbetering K7-pad `m-ltv-90`: verwerkt en juist.** Start 2027, 1 procentpunt per jaar, 90 procent bereikt in 2036: 2030 is 4 van 10 punten (80 miljoen), 2035 is 9 van 10 (180 miljoen), gemiddelde 130. Band 520 tot 32,5 (vier keer en een kwart). Past bij het CPB ("vanaf 2022 met 1%-punt tot 90% in 2031", "structurele lastenverzwaring van 0,2 mld euro").

## Beoordeling: is het wegnemen van alle expertpakketten terecht (5.1, les 32)?

- `p-expert-1` en `-2` (CPB Kansrijk, K2, K7, W1, W2 en dergelijke): terecht weg. Het CPB werkt de opties per maatregel uit en rekent er geen als samenhangend scenario voor; ik heb in het rapport gezocht naar "pakket", "scenario", "combinatie" en vond alleen een opmerking over de huurtoeslagopties, niet over koop. Bundelen is een eigen keuze van de maker.
- `p-expert-3` (B9 variant a): terecht weg. Een enkele maatregel, geen set; de fiche rekent variant a en b als alternatieven, met een terugsluis die budgetneutraal maakt.
- `p-expert-5` (AFM en DNB) en `-6` (Raad van State): terecht weg, zie blokkerende punten van toets-3.
- `p-expert-4` (IBO Vermogensverdeling, pakket C): de bron stelt dit wel als samenhangend pakket voor. Het wegnemen is te verdedigen omdat het pakket zonder de pensioenfiches en zonder fiche 13 onvolledig zou zijn, maar de motivering ("andere tarieven") is onjuist; zie herstelpunt 1. Geen integriteitsprobleem, want de inventaris schrijft het pakket niet ten onrechte aan de bron toe.
- Ik vond in de geopende bronnen (CPB-update, IBO Huursector-fichebundel, IBO Vermogensverdeling) geen ander samenhangend voorstel dat nog ontbreekt. De fichebundel van het IBO Huursector noemt geen pakketten.

## Diff op veldniveau (3a92e9d naar 9717eed)

Gemaakt met python3 op `git show` per commit, in `/tmp/claude-1001/-home-jgharmsma/5eff58d9-66de-42ff-95a9-9ccab227027d/scratchpad/koop-toets4`.

- Bovenste niveau: `methodiekVersie` en `status` ongewijzigd (`1.12`, `concept`). Maatregelen 52 naar 52, pakketten 15 naar 9. Geen maatregel verwijderd of toegevoegd.
- Gewijzigd: `m-ewf-huidig.afbouw` (weg), `m-nhg.afbouw` (weg), `m-nhg.dekking` (terug naar eb7857f), `m-startersvrijstelling.herkomst` (RvS-citaten weg, terug naar eb7857f), `m-doorstroomhypotheek.omschrijving`, `m-studieschuld-niet` en `m-studieschuld-maatwerk-gl` (kosten en budgettair), `m-ltv-90` (omschrijving en budgettair), `m-ewf-verhoging.dekking`, `m-ozb-verdubbelen` (kosten en budgettair).
- Alle andere velden, ook die van de overige 42 maatregelen, zijn gelijk. Vergeleken met eb7857f zijn de enige verschillen de 12 voormalige onbekenden (kosten en budgettair, plus twee omschrijvingen) en de vier nieuwe maatregelen. `onbekend`: 0 maatregelen. Elk `maatregelId` in een pakket bestaat. `methodiekVersie` 1.12.
- Nieuwe citaten in de JSON: 3 (alle WON-V112-KOOP-001, W2), alle 3 letterlijk in de bron. Nieuwe bronnen: H01 tot en met H04, alle 4 citaten letterlijk aanwezig.

## Steekproef

Naast de punten hierboven opnieuw gecontroleerd in de IBO Vermogensverdeling (pakket C, tabel en voetnoot 206 zelf gelezen), de CPB-update 2020 (W2, K7), de fichebundel IBO Huursector (B9, variant a en b) en de vier buitenlandse pagina's: 14 claims (W2 2,7 en 2,5, terugsluiscitaat, K7 pad, B9 variant a, pakket C fiche 12, H01 tot en met H04 in zes citaten, studieschuldrekenwerk, `m-ltv-90` pad). Resultaat: alle citaten letterlijk aanwezig, alle claims gedragen, geen verschil tussen bedrag en bron, op de bevindingen bij herstelpunt 1 en 2 na.

Bestanden: `/data/jgharmsma/projects/politiek-correct/onderzoek/wonen/koopmarkt-starters/inventaris.json`, `inventaris.md`, `bronnen-inventaris.json`. Geen andere bestanden gewijzigd, niets gecommit.
