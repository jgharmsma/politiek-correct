# Dossiertoets betaalbaarheid-huur, ronde 6 (gerichte toets van de D4-herscoring, methodiek v1.15)

Datum: 2026-11-18. Rol: onafhankelijke pc-toetser. Reikwijdte: alleen de herscoring van het neveneffect op uitkomstdoel D4 (toegang tot een huurwoning voor woningzoekenden) bij `m-wws-uitbreiden-250` (S10) en `m-referentiehuur` (S32) in `scoring-1/2/3/spiegel.json`, de nieuwe bronnen `SCR-<run>-H2-*`, de doorvoer naar `dossier.json` (versie 6) en `resultaat.json` (concept). Geen brede rondgang. Vergeleken met `git show HEAD~2:<pad>`.

Gedraaid: `python3 scripts/voorcheck.py onderzoek/wonen/betaalbaarheid-huur` (0 fouten, 15 signalen: de bekende `kostenAfhankelijkVan`-signalen, overlap 0,7 in run 3 tussen twee maatregelen buiten het voorstel, `verplichtDoor` bij `m-borging-middenhuur-corporaties` (zie toets 5, niet van toepassing) en een nieuw signaal dat de inventaris op 1.14 staat terwijl de methodiek op 1.15 staat). Verder `reken.ts` opnieuw gedraaid op een kopie in de scratchpad (zie punt 4). Alleen dit rapport is geschreven in de projectmap.

## Oordeel: **afgekeurd** (een blokkerend punt, H11.47a: dubbele telling)

De nieuwe bronnen zijn echt geopend en zeggen vrijwel overal wat de toelichtingen beweren, de scores liggen binnen de orde van H11.56, er is geen herkomst of sturende taal doorgelekt en `resultaat.json` is exact reproduceerbaar uit de herscoring. De afkeuring komt door een systematische netting in de D4-toelichtingen die onder H11.6 valt. De reparatie is smal (zie blokkerend punt 1).

## Blokkerende punten

1. **Alle acht herscoorde D4-neveneffecten (S10 en S32, runs 1, 2, 3 en spiegel) verrekenen de lagere aanvangshuur tegen het toegangsnadeel, terwijl de meetellende subdoelen dat voordeel al meten (H11.6, dubbele telling).**
   - Bewijs: run 1 S10 "de lagere aanvangshuur telt de andere kant op"; run 2 S10 "de lagere aanvangshuur telt mee voor wie een woning houdt; per saldo ..."; run 2 S32 "weegt het kleinere aanbod ... zwaarder dan die lagere aanvangshuur"; run 3 S10 "daar staan een lagere aanvangshuur en ... doorstroming tegenover. Netto ..."; run 3 S32 "de lagere aanvangshuur weegt beperkt mee ... netto"; spiegel S10 "verlaagt de aanvangshuur ... Netto -1,5" en spiegel S32 "deels gecompenseerd door de lagere aanvangshuur"; run 1 S32 "netto-nadeel". Tegelijk scoren dezelfde runs dat huurverlagende effect (inclusief de aanvangshuur) positief op `overbelasting-lage-inkomens` en `overbelasting-huur-marktprijs`, bijvoorbeeld run 1 S32 "De opslag voor de aanvangshuur is niet gespecificeerd. Berekend 2030 -0.6 ..." en spiegel S32 "De aanvangshuur en de stijging worden aan een lokale referentiehuur gebonden".
   - Waarom het telt: H11.6 laat de scorer op D4 alleen het deel scoren dat niet al via een subdoel is gemeten. Het huurvoordeel komt nu in het subdoel en nog eens als aftrek van het D4-nadeel in het pakket terecht. Dat is een dubbele telling in de gunstige richting; het D4-nadeel is daardoor te klein.
   - Waarom het blokkeert: H11.47a noemt een dubbele telling integriteit, ongeacht de grootte. Ik verwacht dat de grootte hier beperkt is (de offset is waarschijnlijk een halve stap en beide maatregelen zitten niet in het voorstel; een zwaarder D4-nadeel duwt ze nog verder weg), maar dat is mijn inschatting, geen berekening.
   - Herstel (H11.57): blind herscoren van alleen het D4-neveneffect van S10 en S32 in alle vier runs, met de instructie dat de lagere aanvangshuur niet als tegenwicht meetelt omdat de subdoelen die meten, en dat het toelichtingsveld opschrijft welk deel van D4 wel en niet door een subdoel wordt gemeten (H11.6). Daarna dossier en resultaat opnieuw bouwen.

## Herstelpunten (verwerken zonder nieuwe toetsronde, H11.48)

1. **Spiegel S32, bron `SCR-S-H2-05`:** de toelichting zegt "67% van de studies in een overzicht van 34 studies". In Wirtschaftsdienst (p. 690) zijn 34 studies de hele set; 88% geldt voor eerstegeneratiecontroles en 67% voor tweedegeneratiemaatregelen. Maak er "67% van de studies naar tweedegeneratieregels" van.
2. **Run 3 S10, `SCR-3-H2-03` (SEO):** de krimp van ongeveer 30 procent in tien jaar is het basispad bij gelijkblijvend beleid (inclusief rente, box 3 en bestaande regulering), niet het effect van de stap naar 250 punten. Zeg dat in de toelichting. In dezelfde toelichting staat "bij een huurdaling van 20 procent" bij het DNB-bedrag; die 20 procent staat niet in het aangehaalde citaat (en zie "Niet gecontroleerd"). Haal het weg of citeer het.
3. **Run 3 S10, `SCR-3-H2-01`:** het rekenvoorbeeld van 30 tot 70 procent lagere grondwaarde hoort bij een fictieve casus en bij reguleringsvarianten in het algemeen, niet specifiek bij de stap tot 250 punten. De toelichting zegt wel "in een rekenvoorbeeld"; noem de casus erbij.
4. **Run 3 S32, `SCR-3-H2-08` (Berlijnse huurbevriezing):** het getal van 7 tot 11 procent lagere aangeboden huren komt uit een veel hardere ingreep dan een referentieplafond. De toelichting legt de vertaling niet uit. Zeg dat het een bovengrens is of laat het weg.
5. **Run 2 S32, `SCR-2-H2-07`:** het aangehaalde Duitse onderzoek vindt op korte termijn geen aanbodeffect en de toelichting leunt voor -1,5 op de 15 procent uit San Francisco als "bovenkant". Beschrijf dat het aanbodeffect van het referentieplafond dus voornamelijk uit het mechanisme komt, niet uit de Duitse meting. De score (-1,5, tussen klein en groot) blijft verdedigbaar, de spreiding over de runs (-0,5 tot -1,5) is eerlijk.
6. **Run 2 S32, 10 procent:** de toelichting neemt de Duitse 10 procent bovenop de lokale huur over, terwijl de opslag in het instrument niet is gespecificeerd. Markeer dat als aanname (`aanname`) of laat het getal weg.
7. **Publiekstekst en publicatiedata:** `publiek.json` en `publiek.md` (toets 7 goedgekeurd) zijn gebaseerd op de vorige berekening. Het voorstel heeft nu 9 in plaats van 12 toegevoegde maatregelen (zonder `m-wws-uitbreiden-250`, `m-referentiehuur` en `m-btw-sociale-middenhuur`), de achterstand is P50 87,4 (was 91,2), AI-voorstel P50 57,2 (was 60,1), kostenPerHuishouden P50 -2,04 (was -1,18) en het subdoel overbelasting-lage-inkomens onbegrensd P50 125 (was 128). Na het herstel van punt 1 moeten de publiekstekst en de publicatiedata opnieuw uit `resultaat.json` komen en door de publiekstoets.

## Verbeterpunten (niet blokkerend)

- Run 1 S10 "na de vergelijkbare uitbreiding van 2024": CBS en Kadaster koppelen de krimp niet aan de uitbreiding (Kadaster noemt regels en belastingen, CBS verkoop naar koop). De toelichting hedged dat al; het woord "na" mag zachter.
- Het nieuwe voorcheck-signaal over methodiekVersie 1.14 versus 1.15 in de inventaris hoort bij een latere versiestap, niet bij deze herscoring.

## Gecontroleerd

**1. Bronnen (10 nieuwe bronnen geopend, verspreid over de vier runs).** Citaat en interpretatie klopen, met de bovenstaande punten:
- `SCR-1-H2-01`, `SCR-2-H2-01`, `SCR-S-H2-03` (CBS 3 november 2026): 22 duizend minder in 2025, 3 duizend een jaar eerder, 14 duizend corporatiewoningen erbij, 57 duizend per saldo van particulieren naar koop in twee jaar, "vooral door overgangen naar de koopsector". Klopt, en de toelichtingen schrijven de krimp niet aan 250 punten toe.
- `SCR-1-H2-02` (Kadaster): bijna 8.200 woningen minder bij investeerders in twee jaar en "strengere regels voor verhuur en belastingveranderingen". Klopt.
- `SCR-1-H2-05` (Monras en Montalvo): "overall supply ... declines by around 15%". Klopt, het is Catalonië.
- `SCR-2-H2-03` en `SCR-3-H2-03` (SEO): 30 procent in tien jaar, "ongeschikt om te gebruiken als exacte prognose", rente, middenhuurregulering en box 3 als oorzaken, Duitse 20 procent daarbuiten. Klopt, met herstelpunt 2.
- `SCR-2-H2-04` en `SCR-3-H2-01` (Kamerstuk 27926, nr. 347): bijna 72 procent onder het maximum, "sterker negatief effect" bij verdergaande variant, 30 tot 70 procent lagere grondwaarde, doorstroming volgens Stec, varianten 187 en 250 punten. Klopt, met herstelpunt 3.
- `SCR-S-H2-01` en `SCR-3-H2-09` (Kamerstuk 36496, nr. 3): "steeds sterker negatief effect ... naarmate de gekozen reguleringsvariant verder gaat", 1.350 euro (250 punten), Duitsland "geen verbetering van de betaalbaarheid" bij hoog prijsniveau. Klopt.
- `SCR-2-H2-07` (Mense, Michelsen, Kholodilin): 10 procent boven de lokale huur, ongeveer 0,025 logpunt, aanbod op korte termijn niet beïnvloed. Klopt, met herstelpunten 5 en 6.
- `SCR-S-H2-05` (Wirtschaftsdienst): 67 procent bij tweede generatie, geen significant effect bij Duitse meergezinswoningen, 34 studies. Klopt, met herstelpunt 1.

**2. Omvang en H11.56.** S10: -1,5 / -1,5 / -1 / -1,5; S32: -1 / -1,5 / -1,5 / -0,5. Elke toelichting legt uit waarom de score tussen klein (1) en groot (2) ligt en geeft geen 2 zonder onderbouwing. De indirecte bewijsbasis (CBS-krimp niet toe te schrijven aan 250 punten) is eerlijk benoemd. Run 3 S32 D5 -2 is ongewijzigd en valt buiten deze toets. Wat niet klopt is de netting met de aanvangshuur (blokkerend punt 1). Overlap met het kostensubdoel of de andere neveneffecten is niet aan de orde.

**3. Herkomst en sturende taal.** In de acht D4-toelichtingen staat geen partij, programma, inventarisherkomst of waardeoordeel. De genoemde Duitse, Catalaanse, Berlijnse en San Franciscaanse onderzoeken zijn empirische bewijsstukken die de scorers zelf zochten en die niet in de sjablooninstrumenten S10 en S32 staan. Geen em dash gevonden.

**4. `resultaat.json`.** `dossier.json` verschilt van HEAD~2 alleen in de versie (5 naar 6), de status (concept) en de D4-neveneffecten van S10 en S32 in de vier runs; alle zijn identiek aan de scoringsbestanden. Op een kopie in de scratchpad heb ik `reken.ts wonen betaalbaarheid-huur --concept` opnieuw gedraaid: alle velden van `resultaat.json` zijn gelijk aan het ingeleverde bestand (alleen `berekend` verschilt). De wijzigingen (voorstel zonder `m-wws-uitbreiden-250`, `m-referentiehuur` en `m-btw-sociale-middenhuur`; achterstand P50 87,4; AI-voorstel P50 57,2; kostenPerHuishouden P50 -2,04; duiding blijft "veel") zijn daarmee een deterministisch gevolg van de herscoring. Dat `m-btw-sociale-middenhuur` ook verdwijnt, heb ik niet verder herleid; het model kiest het voorstel zelf, en de ongewijzigde scores van die maatregel maken een externe oorzaak onwaarschijnlijk.

## Niet gecontroleerd

- DNB-analyse (`SCR-3-H2-02`): download geweigerd (Access Denied), citaat en context niet zelf geopend.
- Hahn e.a. Berlijn (`SCR-3-H2-08`), NBER/AER Diamond e.a. (`SCR-1-H2-03`, `SCR-2-H2-06`, `SCR-S-H2-02`), Barcelona-preprint (`SCR-1-H2-04`), DIW Kholodilin (`SCR-1-H2-06`), CPB (`SCR-3-H2-06`), DIW Evaluierung Mietpreisbremse (`SCR-3-H2-07`), IBO (`SCR-S-H2-04`), CBS 2025/41 (`SCR-2-H2-02`, `SCR-3-H2-04`): niet zelf geopend; het bronscript meldt ze als ok.
- Oudere bronnen (cpb.nl 503, SCR-2-H03): buiten reikwijdte.
- Geen berekening van de effecten van punt 1 op score of voorstel (inschatting, geen meting).

---

Oordeel: afgekeurd, een blokkerend punt (dubbele telling van de lagere aanvangshuur in de D4-neveneffecten van S10 en S32, H11.6 en H11.47a). Bronnen kloppen, scoreomvang past bij H11.56, geen herkomst doorgelekt, `resultaat.json` volgt exact uit de herscoring. Zeven herstelpunten, waarvan de herberekening van publiekstekst en publicatiedata na herstel.
