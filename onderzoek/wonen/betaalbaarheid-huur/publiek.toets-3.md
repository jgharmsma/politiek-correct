# Hersteltoets publiekstekst betaalbaarheid huur, ronde 3

Datum: 2026-11-02. Rol: onafhankelijke pc-toetser, controle 9. Norm: methodiek v1.6, met name 4.3, H7 stap 5, 8.6, H10 en H11.1-46.

Gelezen: `.claude/agents/pc-toetser.md` volledig, `docs/methodiek.md`, `docs/bronarchitectuur.md`, `onderzoek/README.md`, de lessen in `.claude/agents/pc-onderzoeker.md` en `publiek.toets-2.md`.

Getoetst: `app/proef/wonen-betaalbaarheid-huur/page.tsx` in werkboom `44fb6f5c56`, inclusief de laatste wijziging van deze pagina in commit `f3f2b64bb76cac379962cba7901001da952695e5`. Vergelijkingsbasis: `dossier.json` (veld `maatregelen[].instrument` en normale scoringen), `ijkpunt.json` en de gebruikte publicatie-export `lib/data/publicatie/wonen-betaalbaarheid-huur.json`. Dit is de laatste hersteltoets van de publiekstekst, geen nieuwe dossiertoets of publicatiebesluit.

## Oordeel: **goedgekeurd**

De drie blokkerende punten uit ronde 2 zijn opgelost. De gewijzigde teksten veranderen de doelgroep of begrenzing van de vastgelegde instrumenten niet. De aanvullingen over 2024, 2028 en de nadelige woonlasteffecten sluiten aan op dossier en ijkpunt. Er is geen nieuwe blokkerende fout gevonden. Eerlijk benoemde onzekerheid blijft overeenkomstig H7 stap 5 niet blokkerend.

## Blokkerende punten

Geen.

## Hercontrole per blokkerend punt

| Punt uit ronde 2 | Uitkomst en bewijs |
|---|---|
| 1. Ontbrekende doelgroepuitbreiding normhuur | **Opgelost.** `page.tsx:29`, `PUBLIEK["m-huurtoeslag-normhuur"].tekst`, noemt nu ook huurders boven de grens voor de vrije sector en verschillende bedragen per soort huishouden. Dat volgt `instrument.doelgroep`. De vaste standaardhuur, inkomensafhankelijke eigen bijdrage en het zelf betalen van de extra huur blijven herkenbaar. Er wordt geen algemeen recht ongeacht inkomen beloofd. |
| 2. Te brede vermogenstoets zonder huurplafonds | **Opgelost.** `page.tsx:64-65`, `PUBLIEK["m-vermogenstoets-sociale-huur"]`, beperkt naam en tekst tot nieuwe toewijzing door een corporatie aan huishoudens onder de inkomensgrens. Beide huurplafonds staan erin. Ook de weigering boven de hoge grens is tot de corporatietoewijzing beperkt. De slotzin gaat over dezelfde vermogensgrenzen voor alle huishoudens binnen deze doelgroep, niet over alle huurders. Zij sluit aan op `instrument.doelgroep` en `instrument.omvang`. |
| 3. Onjuiste afbakening opslag en monumenten | **Opgelost.** `page.tsx:69`, `PUBLIEK["m-wbh-optimalisatie"].tekst`, beperkt de opslag tot woningen waarvan de invloed van de woningwaarde op de huurpunten is begrensd. De woning blijft onder de huurprijsregels vallen. Kleine monumenten zijn expliciet door het Rijk beschermd. Het huurvoorbeeld blijft een mogelijke verhoging van de maximale huur, geen gemiddelde feitelijke huur. Dit volgt `instrument` en de toelichting in `ijkpunt.json`. |

De voorgestelde herstelteksten uit ronde 2 zijn inhoudelijk overgenomen. Bij de vermogenstoets is alleen de toevoeging "in de variant" weggelaten. Dat verruimt de maatregel niet: de kaart beschrijft duidelijk de afgebakende maatregel met het label Schrappen.

## Gecontroleerde claims en opnieuw opgehaalde cijfers

De onderstaande primaire bronnen zijn in deze run zelf geopend. Bedragen en populaties zijn naast de bronpassages gelegd, niet alleen naast het vorige toetsrapport. Bronverwijzingen staan direct bij de betreffende claims.

| Claim | Controle en resultaat |
|---|---|
| Normhuur: standaardhuur min inkomensafhankelijke eigen bijdrage, los van feitelijke huur | **Juist.** Dossier en CPB/PBL beschrijven deze formule. Goedkoper wonen laat meer over; de extra huur bij duurder wonen komt voor eigen rekening. [Kansrijk woonbeleid 2016, H12, p. 92-94](https://www.pbl.nl/uploads/default/downloads/PBLCPB_2016_Kansrijk-woonbeleid_1837.pdf). |
| Normhuur: ook boven de grens voor de vrije sector | **Juist.** H12 omvat huurders boven de liberalisatiegrens, overeenkomstig `instrument.doelgroep`. [CPB/PBL, p. 93](https://www.pbl.nl/uploads/default/downloads/PBLCPB_2016_Kansrijk-woonbeleid_1837.pdf). |
| Normhuur: bedragen verschillen per huishouden | **Juist.** De technische tabel onderscheidt huishoudtypen, met standaardhuren van 5.600 en 7.000 euro per jaar. Dit zijn rekenbedragen voor 2021; de publiekstekst presenteert geen actuele bedragen. [CPB/PBL, p. 93](https://www.pbl.nl/uploads/default/downloads/PBLCPB_2016_Kansrijk-woonbeleid_1837.pdf). |
| Vermogenstoets: nieuwe corporatietoewijzing, inkomen onder de sociale huurgrens | **Juist.** Geen jaarlijkse toets voor zittende huurders toegevoegd. De afbakening volgt de Kamerbrief en het dossier. [Kamerbrief Kabinetsaanpak scheefhuren, 21 september 2026, p. 8](https://zoek.officielebekendmakingen.nl/kst-1273064.pdf). |
| Vermogenstoets: ongeveer 119.000 en 237.000 euro | **Juist afgerond.** De bron noemt 118.714 en 237.428 euro, waarbij de hoge grens tweemaal de lage is. [Kamerbrief, tabel p. 6 en p. 8-9](https://zoek.officielebekendmakingen.nl/kst-1273064.pdf). |
| Vermogenstoets: twee plafonds voor de hogere beginhuur | **Juist.** Het puntenstelsel begrenst de huur; daarnaast geldt de sociale huurprijsgrens. De bron geeft daarvoor 932,93 euro. [Kamerbrief, tabel p. 6](https://zoek.officielebekendmakingen.nl/kst-1273064.pdf). |
| Vermogenstoets: dezelfde vermogensgrenzen voor alle huishoudens, bedragen 2026 | **Juist binnen de genoemde doelgroep.** De brief maakt geen onderscheid naar huishoudgrootte en vermeldt prijspeil 2026. [Kamerbrief, p. 6 en 9](https://zoek.officielebekendmakingen.nl/kst-1273064.pdf). |
| Puntenstelsel: opslag alleen bij begrensde woningwaardepunten, woning blijft gereguleerd | **Juist.** De bron houdt 186 punten aan voor de regulering, ook bij een opslag gebaseerd op de huurprijs bij 200 punten. Het verschil met het geheel loslaten van de begrenzing blijft zichtbaar. [Kamerbrief Huurbeleid, 20 april 2026, p. 3](https://www.tweedekamer.nl/downloads/document?id=2026D18719). |
| Puntenstelsel: geen aftrek voor ontbrekende buitenruimte | **Juist.** De bron schrapt de vijf minpunten wanneer buitenruimte geheel ontbreekt. [Kamerbrief Huurbeleid, p. 3](https://www.tweedekamer.nl/downloads/document?id=2026D18719). |
| Puntenstelsel: kleine rijksmonumenten | **Juist.** De bron betreft rijksmonumenten tot 40 m²; de kaart verruimt dit niet tot alle monumenten. [Kamerbrief Huurbeleid, p. 3](https://www.tweedekamer.nl/downloads/document?id=2026D18719). |
| Puntenstelsel: voorbeeld ongeveer 95 euro meer maximale maandhuur | **In overeenstemming met het dossier.** De opnieuw geopende brief noemt circa 96 euro bij 200 tegenover 186 punten. Het verschil van één euro verandert dit als ongeveer gepresenteerde voorbeeld niet wezenlijk; zie verbeterpunt. [Kamerbrief Huurbeleid, p. 3](https://www.tweedekamer.nl/downloads/document?id=2026D18719). |
| Verplichte extra huurverhoging: 177.000 huishoudens, telling 2024 | **Juist.** De bron noemt voor 2024 circa 177.000 huishoudens, ongeveer 8% van de sociale corporatievoorraad. De tekst presenteert dit niet als telling uit 2026. [Rijksoverheid, 21 september 2026](https://www.rijksoverheid.nl/actueel/nieuws/2026/09/21/kabinet-wil-scheefhuur-in-sociale-huur-tegengaan). |
| Verplichte extra huurverhoging: jaarlijks 50 of 100 euro per maand tot de maximale huur | **Juist.** Bedragen, jaarlijkse toepassing, inkomensafhankelijkheid en bovengrens zijn bevestigd. Het gaat om een jaarlijkse verhoging van de maandhuur, geen jaarlijkse betaling van slechts 50 of 100 euro. [Rijksoverheid](https://www.rijksoverheid.nl/actueel/nieuws/2026/09/21/kabinet-wil-scheefhuur-in-sociale-huur-tegengaan). |
| Verplichte extra huurverhoging: beoogde ingang 2028 | **Juist geclausuleerd.** De begroting voorziet afronding van wetswijzigingen in 2027 en mogelijke werking vanaf 2028, afhankelijk van uitvoerbaarheid. "Beoogde" voorkomt een garantie. [Begroting VRO 2027, beleidsprioriteiten](https://www.rijksfinancien.nl/memorie-van-toelichting/2027/OWB/XXII). |
| WOZ-afwijking: klein nadelig woonlasteffect, minder regels | **Juist als weergave van de beoordelingen.** `dossier.scoringen` geeft in de drie normale runs voor lage inkomens klein/klein/klein negatief en voor marktprijshuur klein/klein/middel negatief. Vrijheid/regeldruk is +1/+1/+1. De tekst presenteert deze schatting niet als CPB-meting. De daaropvolgende CPB-beschrijving en het ontbreken van gevonden verbeteringsbewijs blijven in overeenstemming met `ijkpunt.json`. |

Ook de overige zes, ongewijzigde kaarten zijn naast hun volledige `instrument` gelegd: hogere grens bij passend toewijzen, inflatievolgende sociale huur, huurtoeslag voor kamers, geheel laten meetellen van woningwaarde, isolatie vóór huurverhoging en hogere inkomensgrens sociale huur. Hun beschrijvingen voegen geen nieuw bedrag, energielabel, gegarandeerde toewijzing of afschaffing van passend toewijzen toe. Het tarief van 8% naar 7% op de ongewijzigde belastingkaart is eveneens gelijk aan het dossier.

Alle elf geëxporteerde instrumenten zijn exact gelijk aan het dossier. De tien aanwezige ijkpuntweergaven zijn gelijk aan `overeenstemming` en `toelichting` in `ijkpunt.json`; de elfde is terecht `null` omdat die maatregel daar ontbreekt. De drie afwijkingsverklaringen blijven consistent: geen aan het CPB toegeschreven bewezen verbetering door het loslaten van de begrenzing, geen apart doorgerekend effect van 8% naar 7%, en geen effectstudie of rekengewicht toegekend aan het advies van de Raad van State.

## Verbeterpunten, niet blokkerend

1. Maak het huurvoorbeeld bij `m-wbh-optimalisatie` bij een volgende redactie gelijk aan circa 96 euro uit de Kamerbrief, of rond het op circa 100 euro. Ongeveer 95 euro volgt het dossier en is hier geen wezenlijke bronverdraaiing.
2. De eerdere punten over vindbare onderbouwing blijven relevant: rekenjaar 2021 bij normhuur, het onderscheid tussen de IBO-beschrijving van de eerdere verlaging naar 8% en de stap naar 7%, en bereikbaarheid van laag 3. Deze herstelwijziging introduceert daar geen nieuwe fout.

## Uitgevoerde controles en afbakening

- Laatste paginawijziging met git-leesopdrachten gecontroleerd; werkboom was bij aanvang schoon.
- `node --import tsx --input-type=module -`, met `react-dom/server.renderToStaticMarkup` en `node:assert/strict`: **geslaagd**. Twaalf herstelasserties, elf gerenderde kaarten, elf instrumentvergelijkingen, tien ijkpuntvergelijkingen plus één ontbrekend ijkpunt, precies drie afwijkingen en afwezigheid van drie oude foutzinnen gecontroleerd.
- De eerste twee pogingen van die tijdelijke controle veronderstelden ten onrechte volledige ijkpuntobjecten en een ijkpunt bij elke kaart. De controle is aangepast aan de bestaande exportvorm met twee velden en een toegestane `null`; daarvoor is geen productbestand gewijzigd.
- Primaire bronsteekproef opnieuw opgehaald via web en voor `kst-1273064.pdf` via Python `urllib.request` met `pdftotext -layout - -`, volledig in geheugen. De webtool kon deze laatste URL niet openen; rechtstreeks ophalen lukte. De CPB-URL voor Keuzes in Kaart gaf in de webtool 404 en is niet als opnieuw geverifieerde externe bron opgevoerd. De WOZ-uitleg is daartegen intern aan dossier en ijkpunt getoetst.
- Geen nieuwe scores berekend. Geen algemene build of brede testsuite nodig voor dit toetsrapport; de controle richt zich op de gewijzigde publiekstekst en bestaande render.

Alleen dit rapport toegevoegd. Geen code-, JSON-, status- of stappenplanwijzigingen. De opdracht beperkt deze toets tot het rapport; de algemene statusinstructie voor getoetste JSON is hier niet van toepassing. Geen git-schrijfacties conform de laatste omgevingsinstructie; de runner legt het resultaat vast.

Oordeel: goedgekeurd.
Blokkerende punten: geen.
