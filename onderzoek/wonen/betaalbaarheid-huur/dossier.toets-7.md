# Dossiertoets betaalbaarheid-huur, ronde 7 (hertoets met beperkte reikwijdte, H11.48)

Datum: 2026-11-18. Rol: onafhankelijke pc-toetser. Reikwijdte: alleen het blokkerende punt en de herstelpunten 1 tot en met 6 van `dossier.toets-6.md`, de nieuwe `SCR-*-H3-*`-bronnen (steekproef van twee) en de vraag of `resultaat.json` alleen uit deze herscoring volgt. Vergeleken met `git show HEAD:<pad>`. Geen brede rondgang. Alleen dit rapport is geschreven.

## Oordeel: **goedgekeurd met herstelpunten**

Het blokkerende punt is opgelost, de herstelpunten 1 tot en met 6 zijn verwerkt, de twee gecontroleerde nieuwe bronnen zeggen wat de toelichting beweert en `resultaat.json` volgt exact uit de herscoring.

## Status blokkerend punt van ronde 6

1. **Verrekening van de lagere aanvangshuur in de D4-neveneffecten: opgelost.** Alle acht D4-toelichtingen (S10 en S32, runs 1, 2, 3 en spiegel) openen nu met het deel dat geen subdoel al meet (toegang: aanbod, nieuwbouw, uitponden, doorstroming, wachtlijsten) en zeggen uitdrukkelijk dat de lagere huur, ook de aanvangshuur, niet meetelt ("de lagere huur telt hier niet mee", "meten de subdoelen al"). Geen enkele toelichting zet het huurvoordeel nog tegenover het nadeel. De scores zijn blind opnieuw gegeven (S10: -1,5 / -1 / -1 / -1,5; S32: -1 / -1 / -1 / -1). Ze liggen binnen H11.56 (klein tot tussen klein en groot) en geen enkele is 2. Dat de score bij enkele runs minder negatief is geworden terwijl de offset wegviel, is een uitkomst van de onafhankelijke herscoring (H11.57) en geen fout; de toelichting legt per run uit waarom het nadeel de orde van een klein effect heeft.

## Status herstelpunten van ronde 6

1. Spiegel S32, 67 procent: opgelost ("dat percentage geldt alleen voor de studies naar tweedegeneratieregels, in een overzicht van 34 studies in totaal").
2. Run 3 S10, SEO-basispad en DNB: opgelost (SEO 30 procent is nu uitdrukkelijk het basispad bij gelijkblijvend beleid; "bij een huurdaling van 20 procent" is weg).
3. Run 3 S10, grondwaarde 30 tot 70 procent: opgelost ("een rekenvoorbeeld voor een fictieve casus").
4. Run 3 S32, Berlijnse bevriezing: opgelost ("een veel hardere ingreep en alleen een bovengrens"; het getal 7 tot 11 procent is weg).
5. Run 2 S32, aanbodeffect: opgelost ("volgt hier daarom vooral uit het mechanisme", San Francisco als bovenkant van een hardere vorm).
6. Run 2 S32, 10 procent: grotendeels opgelost. De toelichting zegt nu dat de opslag van 10 procent "niet in dit instrument staat", maar het veld `aanname` is niet gezet. Zie herstelpunt a.

## Nieuwe bronnen (steekproef van twee, plus een derde)

- `SCR-1-H3-01` (Stec Groep voor BZK, 2021, open.overheid.nl): geopend. "zullen uitponden", "Bij een regulering op basis van 250 WWS-punten zal de ... effect in het gehele vrijesectorhuursegment zichtbaar worden", "In geval van de maximale puntengrens van 250 punten is dit veel lastiger", tabel met 529.200 woningen bij 250 punten tegen 430.000 bij 187 punten en de zin over 430.000 middenhuurwoningen kloppen. De afgeleide "extra band van ongeveer 100 duizend woningen" is een verschil tussen twee tabelwaarden (potentieel effect op het aantal vrijesectorhuurwoningen, niet een gemeten krimp); de toelichting presenteert het als band die geraakt kan worden en gebruikt het niet als effectgrootte.
- `SCR-S-H3-01` (DIW dp2182, Mietpreisbremse): geopend. "construction of 3.8% to 12.8%" en "(26.9% to 39.5% reduction)" staan in de buurgemeenten-specificatie, zoals de toelichting zegt. `SCR-2-H3-01` (dezelfde bron): "total completions declining by 4% to 13%" klopt met de samenvatting; de toelichting zet er terecht bij dat de rem een opslag van 10 procent heeft die in dit instrument niet staat.

## Herstelpunten (H11.48, zonder nieuwe toetsronde)

a. Run 2 S32: zet de Duitse 10 procent als `aanname: true` of laat het getal weg; nu staat het alleen als tekstuele kanttekening.
b. `publiek.json` en `publiek.md` (toets 7 van de publiekstekst) horen bij de berekening van vóór ronde 6. Het voorstel is nu weer 12 toegevoegde maatregelen (inclusief `m-wws-uitbreiden-250`, `m-referentiehuur`, `m-btw-sociale-middenhuur`), achterstand P50 87,4 en AI-voorstel P50 57,2 bij HEAD, nu AI-voorstel P50 60,1 en achterstand P50 91,2 (de waarden van ronde 5). Controleer dat de publiekstekst weer overeenkomt met `resultaat.json` voordat gepubliceerd wordt.

## Resultaat.json

`dossier.json` verschilt van HEAD (versie 6) alleen in versie 7, de toelichting en de D4-neveneffecten van S10 en S32 in de vier runs; alle gelijk aan de scoringsbestanden. Op een kopie in de scratchpad heb ik `reken.ts wonen betaalbaarheid-huur --concept` opnieuw gedraaid: alle velden zijn gelijk aan het ingeleverde `resultaat.json` (alleen `berekend` verschilt). De wijziging ten opzichte van HEAD (voorstel terug op 12 maatregelen, AI-voorstel P50 57,2 naar 60,1, achterstand P50 87,4 naar 91,2, kostenPerHuishouden P50 -2,04 naar -1,18, duiding "veel" ongewijzigd) volgt daarmee uit het minder negatieve D4 van S10 en S32. Er is geen andere wijziging.

## Niet gecontroleerd

Overige nieuwe H3-bronnen (alleen de twee hierboven geopend, plus de DIW-quote van `SCR-2-H3-01`). De herscoorde bronnen uit ronde 6 die ik toen niet opende (DNB, Hahn, NBER/AER, IBO, CPB en andere) heb ik hier niet opnieuw geopend; de H3-herscoring verwijst voor die punten niet meer naar DNB. De orde van grootte van de scores heb ik niet opnieuw berekend.

---

Oordeel: goedgekeurd met herstelpunten. Blokkerend punt van ronde 6 opgelost, herstelpunten 1 tot en met 5 verwerkt en 6 grotendeels, nieuwe bronnen kloppen, `resultaat.json` volgt exact uit de herscoring.
