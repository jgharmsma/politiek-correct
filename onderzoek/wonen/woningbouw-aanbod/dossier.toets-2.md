# Dossiertoets woningbouw en aanbod, ronde 2

Datum: 2026-11-02. Dossier versie 2, themakader versie 6, methodiek v1.10. Rol: onafhankelijke pc-toetser.

Oordeel: **afgekeurd**.

Deze hertoets volgt H11.48: uitsluitend de zes blokkerende punten uit `dossier.toets.md` en hun herstelwijzigingen zijn beoordeeld. De beslissende wijzigingen zijn nu het schrappen van `m-envelop-7mld` (S46) en `m-wet-regie` (S18). De vier gevoeligheidsvarianten kiezen dezelfde wijzigingen. Eerlijk gemarkeerde aannames en onzekerheid zijn geen zelfstandige afkeurgrond.

## Resterend blokkerend punt

1. **Punt 2 uit ronde 1 is gedeeltelijk hersteld: kosten en effecten van de grondfaciliteit volgen verschillende afbakeningen tegenover de envelop.** Bestanden en velden: `scoring-1.json`, S24, `effecten[subdoel=woningtekort].afleiding.variabelen.budgetCumul2035`; dezelfde afleiding bij `dossier.json.scoringen[run.nummer=1].maatregelen[id=m-grondfaciliteit-huidig]`; daarnaast de kostenafleidingen van S24 in run 1, run 3 en de spiegelrun. Inventaris en dossier boeken de middelen voor 2030-2031 uitsluitend bij S46 en zetten de eigen horizonlast van S24 terecht op nul. Run 1 berekent het voorraadeffect van S24 in 2035 echter nog met 480 miljoen euro: 300 miljoen uit 2027-2029 plus de 180 miljoen uit de envelop. Het gekozen pakket schrapt S46 maar behoudt S24, inclusief dit effect van geschrapte middelen. De [VRO-begroting, artikel 1 en mutatie 56](https://www.rijksfinancien.nl/memorie-van-toelichting/2027/OWB/XXII) ondersteunt de scheiding tussen de oude reeks en de latere coalitiemiddelen. Met dezelfde formule en overige parameters geeft 480 miljoen een tekorteffect van -0,01918786 procentpunt in 2035; uitsluitend de oude 300 miljoen geeft -0,01199241. Dit is een fout in de toedeling van het instrument, niet een bezwaar tegen de aangenomen additionaliteit. Bovendien rekenen drie kostenafleidingen van S24 nog met 90 miljoen in 2030, terwijl het dossier dat bedrag aan S46 toerekent. Het model gebruikt deze kostenafleidingen niet voor zijn kostensubdoel, maar de onderbouwing beschrijft daardoor nog twee verschillende instrumenten onder dezelfde ID. **Blokkeert volgens H11.47a en H5.3: het voorstel behoudt een effect van middelen die het zelf schrapt, doordat dezelfde envelopmiddelen ook aan een zelfstandig behouden instrument zijn toegeschreven.**

Herstel de afbakening consequent in het neutrale instrument en de betrokken runs, met behoud van de effecten van de oude uitgaven vóór 2030. Een algemene overlapfactor vervangt deze scheiding niet: zonder S46 verdwijnt ook de onderlinge overlapaftrek, terwijl de verkeerde 480 miljoen in S24 blijft staan. Voeg niet automatisch een afhankelijkheid van de volledige envelop toe aan de oude regeling. Bouw daarna het dossier opnieuw op en herbereken voorstel en gevoeligheid.

## Beoordeling van de zes oorspronkelijke punten

| Punt ronde 1 | Uitkomst hertoets | Controle |
|---|---|---|
| 1. Herhaalde overlapaftrek | Opgelost volgens H11.52a | `subthema.ts` houdt per effect een restbedrag bij en trekt per paar hoogstens het nog aanwezige bedrag af. Dit geldt zowel voor indicatoren als voor gedeelde neveneffecten. De betreffende regressietest en de tests voor neveneffecten slagen. |
| 2. Kosten op de horizon | Gedeeltelijk opgelost | De modelinvoer bevat de horizonbedragen; de effectafbakening van S24 is nog onjuist, zie het blokkerende punt. |
| 3. Onjuiste conflicten | Opgelost | Conflicten tellen alleen bij een meerderheid van normale runs. De afzonderlijke VVD-instrumenten en D66-instrumenten worden niet meer als onderling conflict uitgesloten. S10/S46 en S10/S45 vormen evenmin een conflict. De expliciete vervanging S11/S46 blijft bij meerderheid aanwezig. |
| 4. Dekking en heffingseffecten S10 | Opgelost | `dekking.vereist` bevat `m-planbatenheffing`. Een modelaanroep met S10 zonder S45 wordt met die reden uitgesloten. De heffingslast, heffingsregeldruk en heffingsprikkel zijn bij de besteding verwijderd. Beide instrumenten samen worden niet door een conflict geweerd. S10 wordt nu niet toegevoegd. |
| 5. Onbewezen nuleffecten | Opgelost voor de aangewezen cellen | De vier overbewoningscellen van S24/S53 in run 1 zijn nu indicatief, klein positief, met een band vanaf nul. De drie effecten van S10 in run 2 zijn als aanname gemarkeerd en hebben in 2035 een niet-triviale band. De nul in 2030 is daar gekoppeld aan het ontbreken van de uitgave. |
| 6. Dubbele D4-effecten na de ankerschaal | Opgelost | S46 en S10 in run 1 en S18 in run 2 hebben D4 nul. Ook de overige gewijzigde D4-velden zijn nagegaan. Resterende niet-nulle D4-velden in run 1 beschrijven afzonderlijk de samenstelling/toegang tot sociale of middenhuur, niet opnieuw het totale woningaanbod. In de overige runs staat geen niet-nul D4-neveneffect. |

Voor de conflictcontrole zijn groeps- en juridische bezwaren uitsluitend in diagnostische kopieën geneutraliseerd, zodat een andere uitsluitingsgrond een resterend conflict niet kon verbergen. De originele uitsluitingen van de VVD- en D66-pakketten betreffen nu groepsbescherming, geen conflict. Er zijn geen onderzoeksbestanden aangepast voor deze controles.

## Kosten en effecten van de beslissende maatregelen

De jaarlijkse kosten en budgetlasten van S46 zijn beide 1.000 miljoen euro; die van S18 beide 74 miljoen. De [begroting, beleidsagenda en mutatie 38](https://www.rijksfinancien.nl/memorie-van-toelichting/2027/OWB/XXII) bevestigt de reeks en de structurele uitvoering. Dit zijn horizonbedragen, geen onzekerheidsbanden over verschillende jaren. De besparing bij beide schrappingen is samen 1.074 miljoen per jaar, overeenkomend met de berekende 126,73054 euro per huishouden.

S46 heeft in alle runs gunstige maar onzekere aanbodeffecten. De kwantitatieve afleidingen gebruiken aannames over additionaliteit, oplevering en doorwerking; zij zijn herkenbaar als aanname. S18 heeft een onbekend tot klein gunstig volume-effect. De uitvoeringsmiddelen worden niet als bouwsubsidie behandeld. Productie en plancapaciteit zijn context; doorlooptijd en administratieve lasten hebben geen schaal. De drie meetellende indicatoren zijn woningtekort en de twee overbewoningsindicatoren.

De normale medianen voor S46 zijn D1 -1 en houdbaarheid -1; voor S18 vrijheid/regeldruk -1. De andere verplichte checks hebben mediaan nul. Deze neveneffecten zijn onderscheiden van het gemeten woningtekort. Volgens H11.19 mag het kostensubdoel naast D1/D8 blijven meetellen. Het schrappen levert dus vooral kosten- en neveneffectwinst op; de invoer bewijst geen zekere verbetering van de woningbeschikbaarheid.

De modeluitkomst beschermt de kwetsbare groepen en de laagste inkomensgroep tegen netto -2. Dak- en thuisloze mensen komen op -1, eigenaar-bewoners op +1 en de andere hoofdgroepen op nul. Ook de extra groepsindeling is in de harde regel betrokken. Deze uitkomst moet later als verlies en winst zichtbaar blijven.

## Herberekening en gevoeligheid

De zelfstandige aanroep van `berekenSubthema(kader, dossier)` met 1.000 trekkingen en standaardseed 20261030 reproduceert **alle 23 resultaatvelden exact**. De drie extra opslagvelden (`berekend`, `kaderVersie`, `concept`) zijn geen modeluitvoer.

- Voorstel: geen toevoegingen, alleen S46 en S18 geschrapt.
- Beleidsscore: 92,88674, met 80%-band 89,66762 tot 95,29711.
- Pakketverbetering: mediaan 7,11326; P20 van het gekozen pakket 5,45419. Onafhankelijke controle met nieuwe trekkingen: P20 5,45130 en mediaan 7,17346.
- Verschil op de drie inhoudelijke subdoelen: mediaan 0,01511, band -0,59135 tot 0,46883. `verschilAantoonbaar: false` blijft terecht onderscheiden van de positieve pakketwaarde.
- Bewijslabel: zwak, aandeel 29,1667%. Dit is geen goedkeuring van de ontbrekende effectafbakening.
- Alternatieve schaal en elk van de drie subdoelen weggelaten: steeds hetzelfde pakket, overlap 1 en `beter: true`. Een aparte numerieke dekkingsvariant vervalt in v1 volgens H11.7. `robuust: true` is reproduceerbaar voor de ingediende invoer, geen bevestiging dat die invoer correct is.

Diagnostische berekeningen met het ingediende pakket als vast alternatief geven bij alleen S46 schrappen een P20-winst van 3,79393 en bij alleen S18 schrappen 0,70338. Bij uitsluitend `budgetCumul2035` van S24 op 300 miljoen blijft het ingediende vaste alternatief beter dan huidig beleid. De mediane pakketwinst blijft 7,11326; de bovengrens van het subdoelverschil verandert van 0,46882745 naar 0,46803254. Dit is geen volledige heroptimalisatie na herstel. Het blokkerende punt berust op onjuiste effecttoedeling, onafhankelijk van de kleine invloed in deze diagnostiek.

## Gecontroleerde claims en bronnen

De primaire bronnen hieronder zijn tijdens deze toets zelf geopend. CPB-PDF's gaven in de webtool een ophaalfout; rechtstreeks ophalen gaf HTTP 200 en leesbare tekst via `pdftotext` op standaardinvoer.

| Claim of herstelwijziging | Controle en resultaat |
|---|---|
| S46, omvang en periode | Begroting beleidsagenda: bevestigd. |
| S18, structurele uitvoering | Begroting mutatie 38: bevestigd; geen woningbouwsubsidie. |
| S53, oude regeling tegenover voortzetting | Begroting artikel 1/mutatie 54: oude regeling eindigt vóór de horizon; voortzetting hoort bij S46. Horizonboeking nul bevestigd. |
| S24, oude regeling tegenover coalitiemiddelen | Begroting artikel 1/mutatie 56: kostenscheiding bevestigd, afleiding run 1 sluit niet aan. |
| S05, restant buiten de envelop | Begroting tabel 11/mutatie 47: omzetting naar het gemiddelde van beide horizonjaren bevestigd. |
| S10, besteding tegenover heffing | [CPB KiK, CDA_128_a/b](https://www.cpb.nl/system/files/cpbmedia/CPB_Keuzes-in-Kaart-2027-2030.pdf): afzonderlijke instrumenten; koppeling via dekking bevestigd. |
| S10, bedrag in 2035 | KiK noemt 2037; de interpolatie naar 2035 is expliciet een schatting, geen bronwaarde. |
| Afzonderlijke VVD-instrumenten | KiK VVD_145/336: verschillende instrumenten, geen onderlinge uitsluiting vereist. |
| Afzonderlijke D66-instrumenten | KiK D66_224/229: idem. |
| Additionaliteit en soort subsidie | [CPB subsidies 2025, samenvatting en lessen 5/9](https://www.cpb.nl/sites/default/files/omnidownload/CPB-Publicatie-De-effecten-van-subsidies-op-woningbouw.pdf): voorwaardelijke werking bevestigd; geen universeel additionaliteitspercentage. |
| Wbi-volume en betaalbaarheid | [Rekenkamer 2025](https://www.rekenkamer.nl/documenten/2025/09/30/woningbouwimpuls): volume onzeker, behoud betaalbaar segment ondersteund; geen bewezen landelijke nul. |
| Omrekening woningtekort | [Primos 2026](https://zoek.officielebekendmakingen.nl/blg-1261338.pdf): referentiecijfers bevestigd; lineaire marginale toepassing blijft aanname. |
| Publieke onrendabele top | [IPO 2025, samenvatting en hoofdstuk 3.3](https://www.ipo.nl/wp-content/uploads/sites/5/2025/10/231328-nationaal-document-woningbouw-2025pdf.pdf): kostenknelpunt bevestigd; additionaliteit volgt er niet uit. |
| Huishoudensnoemer | Gefilterde CBS-API uit SCR-1-007: HTTP 200, 8.474.674 huishoudens. |

Dezelfde bewijsstandaard is toegepast op uitgaven, regulering en heffing. De herstelde bronnen maken geen gemeten volumeeffect van de veronderstelde parameters. Er is geen herkomstterm aangetroffen in de vier blinde scoringsbestanden; de instrumenten blijven vanzelfsprekend herkenbaar.

## Herstelpunten en verbeterpunten, niet blokkerend

1. S10 heeft kostenstatus `geschat`, midden 71,429 en band 0 tot 100 miljoen. De bovengrens voldoet niet aan de half-dubbelregel van H4.4; de toelichting erkent de afwijking. Breng de band in overeenstemming met de methodiek. De eerlijk gemarkeerde onzekerheid is hier geen zelfstandige blokkade volgens H11.47.
2. Sorteer de twee nog omgekeerde horizonbanden van S24/woningtekort in run 2. De sampler normaliseert de grenzen en de formule-intervallen kloppen; dit blijft een formaatpunt uit ronde 1.
3. Vervang bij de incidentie van S18 in run 1 en run 3 de huishoudensverwijzing door de relevante begrotingspassage. De noemer onderbouwt uitsluitend de omrekening per huishouden.
4. Toon bij eventuele publicatie het zwakke bewijs, de ankerschaal, de onbekende kosten die maatregelen vastzetten en de achteruitgang voor dak- en thuisloze mensen. Presenteer de berekende pakketwinst niet als bewezen vermindering van de woningnood.

## Verificatie en vastlegging

- `npm test`: 25 tests geslaagd, 0 mislukt, inclusief de drie nieuwe hersteltests.
- Herberekening via `node --import tsx` en `berekenSubthema`: alle 23 modelvelden gelijk aan `resultaat.json`, inclusief gevoeligheid en controle met onafhankelijke trekkingen.
- Zes betrokken maatregelen, vier runs: 220 horizonformules centraal en op intervalgrenzen gecontroleerd met `rekenFormule`; geen rekenafwijking buiten afrondingstolerantie. De twee omgekeerde labels staan hierboven.
- Alle 60 inventarisboekingen voor kosten, budget en dekking sluiten exact aan op het dossier. De vier runs zijn exact overgenomen na sleutelomzetting.
- Aangeleverde bronscriptuitslag: 6.603 verwijzingen ok. Aanvullende lokale controle bevestigt 6.603 verwijzingsobjecten met bestaande bron-ID's; dit vervangt geen nieuwe URL- en citaatcontrole.
- Alleen dit rapport en `dossier.json.status` zijn gewijzigd. Geen modelcode, scores, resultaatbestanden of git-metadata zijn gewijzigd. De runner legt de wijzigingen vast.

Aan de hoofdagent: herstel het resterende deel van punt 2 en voer daarna de volgende hertoets uitsluitend op dit punt en de bijbehorende wijzigingen uit volgens H11.48.

Oordeel: afgekeurd, woningbouw-aanbod, dossiertoets ronde 2.
Blokkerende punten: kosten en effecten van S24 volgen nog verschillende afbakeningen tegenover de geschrapte envelop S46.
