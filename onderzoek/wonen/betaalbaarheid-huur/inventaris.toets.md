# Toetsrapport inventaris Wonen: betaalbaarheid huur

Toetser: pc-toetser. Datum: 2026-10-31.
Getoetst: `inventaris.json`, `inventaris.md` en `bronnen-inventaris.json`.
Toetskader: `docs/methodiek.md` v1.4, inclusief hoofdstuk 11 punten 1 tot en met 37, `docs/bronarchitectuur.md`, `onderzoek/README.md` en de lessen in `.claude/agents/pc-onderzoeker.md`.
Uitkomst bronscript (aangeleverd): alle citaten letterlijk teruggevonden, geen dubbelzinnige getallen en geen URL-fouten.

## Oordeel: **afgekeurd**

| Subthema | Status | Reden |
|---|---|---|
| `betaalbaarheid-huur` | **afgekeurd** | Maatschappelijke kosten zijn niet volgens methodiek 4.4 ingevuld, drie pakketten bevatten conflicterende maatregelen en enkele maatregelen zijn niet concreet genoeg voor neutraal sjabloon en blinde scoring. |

De inventaris is breed: alle vier hoekkwadranten zijn ruim gedekt, alle zes stromingen hebben een herkenbare steelman en alle 17 Kamerfracties zijn opgenomen of gemotiveerd als zonder eigen programma of gevonden standpunt. Belastingen, huurverschuivingen en huurtoeslagen zijn in het algemeen terecht als overdracht behandeld. De blokkerende punten zitten in de uitzonderingen en in de pakketsamenstelling.

## Blokkerende punten

1. **`inventaris.json`, meerdere maatregelen, veld `kosten`: nul wordt gebruikt waar maatschappelijke kosten positief of onbekend zijn.**
   - Methodiek 4.4 en H11.37 rekenen extra overheidsuitgaven, verplichte private kosten, nalevingskosten en administratieve lasten tot de maatschappelijke kosten. Alleen belastingen, premies en toeslagen zijn expliciet overdrachten.
   - `m-objectsubsidie-middenhuur.kosten` staat op 0 omdat de objectsubsidie als overdracht wordt behandeld. De bron bevestigt echter een extra overheidsuitgave van 100 miljoen euro per jaar. Dit is volgens de vastgestelde definitie maatschappelijke kosten en moet ook in `kosten` staan, naast `budgettair`.
   - Bij onder meer `m-wbh-optimalisatie`, `m-wws-uitbreiden-250`, `m-wws-alle-woningen`, `m-huursubsidie-t2` en `m-referentiehuur` erkent de toelichting niet geraamde uitvoerings-, invoerings- of nalevingskosten, maar zet zij toch een exact nulpunt met nulband. Onbekend is niet nul. Dezelfde inventaris gebruikt bij `m-huurregister`, `m-huurtoeslag-via-corporaties` en `m-handhaving-huurprijzen` terecht `null`.
   - Dit maakt de vergelijking eenzijdig: regulering en stelselwijzigingen met niet geraamde lasten krijgen vaak kosten 0, terwijl maatregelen waarvan de uitvoering expliciet als hoofdpost is herkend onbekende kosten krijgen. Zet onbekende maatschappelijke kosten op `null`, of onderbouw een nul met een bron die ook invoering, uitvoering en naleving dekt.

2. **`inventaris.json`, veld `pakketten`: drie van de negen pakketten zijn niet samenhangend en bevatten maatregelen die de inventaris zelf als alternatief of conflict benoemt.**
   - `p-huurders-beschermen-regulering` bevat zowel `m-huurbevriezing` als `m-huurverhoging-loon-inflatie`. Beide regelen dezelfde jaarlijkse huurverhoging en kunnen in dezelfde periode niet tegelijk gelden.
   - `p-markt-deregulering` bevat zowel `m-wbh-afschaffen` als `m-woz-cap-loslaten`. `inventaris.md` noemt die combinatie zelf uitgesloten.
   - `p-marktconform-met-toeslag` bevat zowel `m-huurtoeslag-normhuur` als `m-woontoeslag`, terwijl `inventaris.md` deze als alternatieve vormgevingen van hetzelfde instrument aanmerkt.
   - Bij 42 maatregelen rekent het model volgens H11.8 alleen de vooraf samengestelde pakketten plus huidig beleid door. Conflicterende pakketten schenden methodiek 6.1 en de harde regel 6.2.4 en kunnen dus niet naar de scoring.

3. **`inventaris.json`, meerdere velden `omschrijving`: enkele maatregelen missen de omvang of zelfs de gekozen instrumentvariant die methodiek 5.2 voor het neutrale sjabloon vereist.**
   - `m-huurtoeslag-zorgkostenaftrek` vermeldt alleen een besparing van 65 miljoen euro en zegt dat de precieze vormgeving niet bekend is.
   - `m-huurverhoging-systematiek-gelijk` kiest geen formule voor de drie segmenten.
   - `m-passend-toewijzen-grens-verhogen` en `m-inkomensgrens-sociale-huur-hoger` noemen geen nieuwe grens.
   - Zonder instrument, doelgroep, omvang en looptijd kan de hoofdagent geen neutraal sjabloon maken zonder zelf beleid in te vullen. Verschillende scoringsruns zouden dan verschillende maatregelen beoordelen. Leg een concrete variant vast of laat de maatregel buiten de score als kennislacune.

## Verbeterpunten, niet blokkerend

1. **Gelijke strengheid in de steelmans.** De sociaaldemocratische inleiding dat woonlasten jarenlang sneller stegen dan inkomens en de nationaal-conservatieve formulering over voorrang voor statushouders worden niet gedragen door de citaten die bij die steelmans staan. Markeer dit als argument van de stroming of voeg een letterlijk dragende bron toe.
2. **Afgeleide raming overdrachtsbelasting.** De 140 miljoen euro voor één procentpunt volgt rekenkundig uit 302 miljoen bij 2,4 procentpunt en 490 miljoen bij 3,4 procentpunt, maar vergelijkt twee jaren en veronderstelt dat alleen het tariefverschil het bedrag verklaart. De band is ruim, maar de toelichting moet deze jaar- en grondslagaanname expliciet als onzekerheid behandelen.
3. **Pakketdekking na herstel.** Behoud bij het splitsen van de drie conflicterende pakketten alle politieke lijnen. De huidige inventaris dekt markt en overheid, behoudend en vernieuwend, plus alle zes stromingen voldoende.
4. **Peildatum.** De bron voor het huurregister zegt dat uiterlijk november 2026 een besluit volgt. Controleer vóór de scoringsruns of het op de peildatum van het dossier nog kandidaatbeleid is.

## Gecontroleerde claims

Zelf opnieuw opgehaald op 2026-10-31: Rijksoverheid, CBS, Rijksfinanciën, CPB `Keuzes in Kaart 2027-2030`, de IBO-fichebundel, CPB/PBL `Kansrijk woonbeleid` en het artikel in de American Economic Review.

| # | Claim | Resultaat |
|---|---|---|
| 1 | Maximale huurverhoging 2026: sociaal 4,1%, middenhuur 6,1%, vrije sector 4,4% | Klopt in WON-506, inclusief de drie verschillende formules. |
| 2 | Gerealiseerde huurstijging juli 2026: totaal 4,4%, sociaal 4,3%, vrije sector 4,5% | Klopt in WON-507. |
| 3 | Inkomensafhankelijke verhoging: 50 of 100 euro per maand, circa 8% en 177.000 sociale huurders | Klopt in WON-504. Populatie en jaar 2024 zijn juist vermeld. |
| 4 | Objectsubsidie middenhuur: 100 miljoen euro per jaar in 2029-2033 | Klopt in WON-503. De budgettaire waarde klopt, de classificatie als maatschappelijke kosten 0 niet. |
| 5 | Aftrek specifieke zorgkosten huurtoeslag: 65 miljoen euro besparing per jaar vanaf 2028 | Klopt in tabel 2 van WON-503. De inhoud van de maatregel blijft daar ongespecificeerd. |
| 6 | Huurtoeslag afschaffen: 7,0 miljard euro ombuiging | Klopt voor JA21 en Volt in WON-510. |
| 7 | Huurtoeslaggrenzen 50 euro lager: 0,5 miljard euro ombuiging | Klopt voor VVD in WON-510. |
| 8 | Huurtoeslag voor onzelfstandige woonruimte: 1,3 miljard euro intensivering | Klopt voor D66 in WON-510. |
| 9 | Eigen bijdrage huurtoeslag 13 euro lager: 0,3 miljard euro intensivering | Klopt voor CDA in WON-510. |
| 10 | Btw op nieuwbouw sociale en middenhuur naar 9%: 1,4 miljard euro lastenverlichting | Klopt voor D66 in WON-510. Als belasting is dit terecht geen maatschappelijke kostenpost. |
| 11 | Twee jaar huurbevriezing: structureel 412 miljoen euro minder huurtoeslag | Klopt in WON-509. Compensatie van corporaties is niet in dat bedrag opgenomen, zoals de inventaris meldt. |
| 12 | Hogere basishuur: circa 1,2 miljard euro besparing in beide IBO-varianten | Klopt in WON-509. |
| 13 | Huurharmonisatie: circa 76 miljoen euro extra huurinkomsten en 21 miljoen euro extra huurtoeslag | Klopt in WON-509. De inventaris gebruikt alleen het budgettaire toeslageffect, terecht naast de huurverschuiving. |
| 14 | Maximale huursomstijging: circa 45 miljoen euro extra huurinkomsten en 12 miljoen euro extra huurtoeslag in het eerste jaar | Klopt in WON-509. |
| 15 | San Francisco: 15% minder huuraanbod bij getroffen verhuurders en 20% minder mobiliteit van huurders | Klopt in WON-524. De bron noemt zowel bescherming tegen verdringing als het lagere aanbod, dus draagt beide kanten. |
| 16 | Marktconforme huren: saldoverbetering 0,8 miljard euro en 1,5 procentpunt meer betaalrisico's | Klopt in WON-511 voor de raming uit 2016. De inventaris markeert terecht dat deze raming verouderd is en nog de verhuurderheffing bevat. |

## Verslag aan de hoofdagent

`betaalbaarheid-huur`: afgekeurd. De bronnensteekproef bevestigt de cijfers en de inventaris dekt de kwadranten, partijen en stromingen breed, maar maatschappelijke kosten zijn niet consequent volgens v1.4 behandeld, drie pakketten bevatten conflicten en vier maatregelen zijn onvoldoende bepaald voor blinde scoring.
