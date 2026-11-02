# Dossiertoets woningbouw-aanbod, ronde 1

Datum: 2026-11-02. Toetser: pc-toetser. Toetskader: methodiek v1.9, in het bijzonder H5.3, H6, H7 stap 5 en H11.40-50, bronarchitectuur en onderzoek/README.md.

## Oordeel: **afgekeurd**

Zes blokkerende punten. De afzonderlijke aannames over beperkte additionaliteit van bouwsubsidies zijn geen afkeurgrond. De fout zit aantoonbaar in de verwerking van overlap, kaspaden, conflicten, dekking en bewijs, met daarnaast achterhaalde dubbeltelling van toegang. Daarom draagt deze berekening het voorstel om bouwsteun te schrappen nog niet.

Getoetst: `dossier.json` versie 1, de drie normale scoringsruns, `scoring-spiegel.json`, hun vier bronregisters, sjabloon, sleutel en spiegelbeschrijvingen. Vergelijkingsstukken: goedgekeurde inventaris met toets ronde 3, goedgekeurd subthemakader versie 5 met toets ronde 4 en `resultaat.json`, berekend op 2026-11-02 om 15:46:09 UTC. De vijf expliciet aangewezen beslissende maatregelen zijn volledig gecontroleerd: S46/envelop, S18/regiewet, S53/Woningbouwimpuls, S10/planbatenbesteding en S24/grondfaciliteit. Daarnaast is een steekproef van acht overige maatregelen uitgevoerd.

## Blokkerende punten, naar invloed op de uitkomst

1. **Overlap wordt meermalen van hetzelfde effect afgetrokken en keert het marginale effect om.** Bestanden/velden: `dossier.json.scoringen[*].maatregelen[*].overlapMet`, vooral S53 tegenover S46 en S05; verwerking in `lib/rekenmodel/subthema.ts`, `effectSom` (regels 234-243). De vereniging van de normale runs geeft voor beide paren op woningtekort factor 1. Het kleinste effect wordt per paar opnieuw afgetrokken, zonder begrenzing van de totale aftrek van dat effect. In de ongewijzigde modelberekening stijgt de mediane woningtekortscore van 23,2163 naar 23,5929 als uitsluitend S53 wordt geschrapt, hoewel geen run een ongunstig zelfstandig tekort-effect van S53 invoert. Voor het ingediende voorstel is de score 25,1709; een diagnostische berekening van hetzelfde pakket met uitsluitend de overlapvelden leeggemaakt geeft 21,0048. Dat laatste is geen voorgesteld herstelpakket, maar toont de invloed van deze velden. Herstel de samenloop zodanig dat eenzelfde bijdrage niet herhaald wordt verwijderd en toets ook de correcties tussen meer dan twee maatregelen. **Blokkeert volgens H11.47a/b: de meervoudige aftrek maakt schrappen van gunstige bouwsteun tot een berekende tekortverbetering en verandert zichtbaar de uitkomst van het kernsubdoel.**

2. **Kaspaden zijn als jaarlijkse kostenonzekerheid geboekt, terwijl de horizonbedragen uit de runs worden genegeerd.** Bestanden/velden: `dossier.json.maatregelen[].kosten` en `.budgettair` bij S53, S24 en S10; steekproef S05; `scripts/dossier.py` regels 26-30 en 43-50, en `lib/rekenmodel/subthema.ts` regels 230 en 261-263. S53 staat op 100 [0, 100] miljoen, hoewel de afgebakende oude reeks op beide horizonjaren nul is; de voortzetting zit in S46. Het model trekt uit die band een jaarlijkse last. Uitsluitend S53 schrappen levert daardoor een mediane kostenbesparing van 8,4551 euro per huishouden op. S24 heeft dezelfde 100 [0, 100]-band ondanks afloop en toedeling van de latere middelen aan S46. S10 vermengt 2030 met het structurele jaar 2037 in 0 [0, 200]. S05 vermengt 454,767 in 2030 met het wegvallen van het restant daarna. De scoringsruns bevatten wel afzonderlijke kostenafleidingen voor 2030 en 2035, maar die gebruikt het model niet voor het kostensubdoel. Het letterlijk overnemen van de inventaris is hier dus onvoldoende; de inventaristoets vroeg juist omzetting van het kaspad vóór scoring. Leg kosten en budget op beide horizonjaren consistent vast, inclusief de afbakening tegenover S46, en laat het kostensubdoel die boeking gebruiken. **Blokkeert volgens H11.47b: het model kent tientallen miljoenen aan niet-bestaande jaarlijkse lasten en besparingen toe en kan daarmee de score en de pakketkeuze veranderen.**

3. **Zelfstandige instrumenten worden ten onrechte als vervangende varianten uitgesloten.** Bestand/veld: `dossier.json.scoringen[].maatregelen[].conflicteertMet`, met name de brede conflictlijst van run 1 en het conflict S10/S46 van run 3. `resultaat.json.uitgesloten` sluit onder andere de combinatie `m-vvd-realisatie`/`m-vvd-wbi` en `m-d66-intensivering`/`m-d66-grondfaciliteit` uit. [CPB Keuzes in Kaart](https://www.cpb.nl/system/files/cpbmedia/CPB_Keuzes-in-Kaart-2027-2030.pdf) behandelt die als afzonderlijke instrumenten, respectievelijk VVD_145/336 en D66_224/229. Een gedeeld woningbouweffect vraagt overlap, geen onderlinge onmogelijkheid. Ook ontbreekt een inhoudelijke grond om de afzonderlijke planbatenbesteding alleen toe te laten als de hele envelop verdwijnt. Bij een controle van het ingediende pakket plus S46 vervalt de uitsluiting zodra uitsluitend dat onderlinge conflict uit de invoer wordt gehaald. Controleer de financiële conflictgroep instrument voor instrument; behoud echte vervangingsrelaties, zoals de expliciete JA21-vervanging. **Blokkeert volgens H11.47b: aantoonbaar onjuiste uitsluitingen beperken de kandidaten en koppelen de gekozen toevoeging kunstmatig aan het schrappen van huidig beleid.**

4. **De gekozen planbatenbesteding mist haar eigen dekkingsinstrument en krijgt deels effecten van dat ontbrekende instrument.** Bestanden/velden: `dossier.json.maatregelen[m-cda-planbaten-besteding].dekking`, de overeenkomstige scoringen, en `resultaat.json.voorstel`. De dekking verwijst naar `m-planbatenheffing`, maar die zit niet in het voorstel. Run 2 maakt beide zelfs tot conflict; een modelcontrole van het voorstel mét die heffing wordt daarom afgewezen. Run 1 schrijft bij S10 de lasten voor grondeigenaren, nieuwe heffingsregeldruk en de gemeentelijke grondprikkel aan de besteding toe. De aangehaalde [CPB-maatregel A5](https://www.cpb.nl/sites/default/files/omnidownload/CPB-Kansrijk-woonbeleid-update-2020.pdf) betreft een heffing. Zij onderbouwt geen heffingsprikkel van een losse uitgave. Het algemene begrotingsvoordeel door schrappen van andere maatregelen is niet als alternatieve dekking van S10 uitgewerkt, met de bijbehorende incidentie. Koppel de besteding aan een passende heffing of werk de alternatieve dekking expliciet uit; houd heffingseffect en bestedingseffect gescheiden. **Blokkeert volgens H11.47a/b en H6.2.3: het daadwerkelijk gekozen pakket voldoet niet aan de opgegeven eigen dekking en bevat effecten van een niet-gekozen instrument.**

5. **Onbewezen nuleffecten worden als bronafleiding zonder aanname meegeteld.** Bestanden/velden: run 1, S53 en S24, beide overbewoningsindicatoren; run 2, S10, woningtekort en beide overbewoningsindicatoren, inclusief hun kopieën in `dossier.json`. Run 1 redeneert dat een niet onderbouwde kleine verandering nul is, met formule `0`, nulband en `aanname: false`. Run 2 neemt zonder bron een nul in 2035 aan omdat het structurele jaar 2037 is. Geen van beide redeneringen meet of bewijst een exact nuleffect. Gebruik `indicatief` of `aanname: true` met passende toelichting en onzekerheid; structurele nullen met een aantoonbaar afwezig mechanisme hoeven niet algemeen te worden vervangen. Alleen de vijf betreffende cellen bij de vier veranderde maatregelen als aanname markeren verlaagt het berekende bewijsaandeel van 41,67% naar 36,46%, zonder verandering van het label gemiddeld. **Blokkeert volgens H11.47a: onbekende effecten worden als kwantitatief bewijs gepresenteerd en als zekere nul in de trekkingen behandeld.**

6. **De nieuwe ankerschaal is niet verwerkt in de afbakening van neveneffecten.** Bestanden/velden: run 1, S46 en S10, `neveneffecten[D4]`; run 2, S18, `neveneffecten[D4]`, plus overeenkomstige dossierobjecten. De toelichtingen reserveren hetzelfde aanbod- of toegangseffect nog voor D4 omdat woningtekort volgens de runs geen schaal heeft. In kaderversie 5 telt het tekort wel mee. Dit is geen afzonderlijk beschreven toegangseffect buiten het gemeten tekort. Loop ook de overige D4-velden met deze oude redenering na, bijvoorbeeld S21 en S30. **Blokkeert volgens H11.47a en H11.6: hetzelfde woningaanbodeffect wordt in de invoer zowel via het tekort als als neveneffect opgevoerd, ook waar de huidige mediaan over runs dit neveneffect nog op nul zet.**

## Bouwsteun tegenover de beste beschikbare bronnen

[CPB, De effecten van subsidies op woningbouw (2025)](https://www.cpb.nl/sites/default/files/omnidownload/CPB-Publicatie-De-effecten-van-subsidies-op-woningbouw.pdf), onderscheidt algemene stimulering van steun voor concrete onrendabele projecten en specifieke woningtypen. Het eerste heeft bij een weinig reagerend aanbod beperkt effect; bij het tweede kan geld wel een belemmering wegnemen. Het rapport geeft geen universeel aantal extra woningen per miljoen euro. De lage aanbodelasticiteit is dus geen bewezen additionaliteitspercentage voor elke gerichte subsidieregeling.

[Algemene Rekenkamer, Woningbouwimpuls: vervolgonderzoek 2025](https://www.rekenkamer.nl/documenten/2025/09/30/woningbouwimpuls), vindt geen versnelling en blijft terughoudend over extra aantallen, mede door mogelijke verdringing. Er is wel een positief effect op het behoud van betaalbare woningen. De kleine controlegroep en de verschillende projecten leveren geen landelijke causale nulschatting op. Run 3 betrekt dit recentere onderzoek; run 1 gebruikt de eerdere evaluatie uit 2022. De nu onderzochte voortzetting van de regeling kan bovendien afwijken van de geëvalueerde tranches.

[EIB, Woonbeleid in beeld (2025), p. 37-38](https://www.eib.nl/wp-content/uploads/2025/10/EIB-rapport-Woonbeleid-in-beeld.pdf), legt eveneens de nadruk op locaties en andere beperkingen naast geld. Het verwacht van extra corporatiemiddelen geen betekenisvolle productietoename en van ondersteuning van actief grondbeleid een licht positief aanbodseffect. De aangehaalde Wbi-conclusie steunt op de Rekenkamer en is daarvoor geen onafhankelijke tweede effectmeting. De [IPO-rapportage 2025](https://www.ipo.nl/wp-content/uploads/sites/5/2025/10/231328-nationaal-document-woningbouw-2025pdf.pdf) benadrukt juist financieringstekorten. Haar 10.000-35.000 euro per woning en jaarlijkse financieringsbehoefte bewijzen de omvang van een knelpunt, niet hoeveel extra woningen iedere euro veroorzaakt. Beide perspectieven moeten zichtbaar blijven.

Daarmee is niet aangetoond dat het gunstige zelfstandige effect van rijksgeld in alle runs materieel te klein of te groot is. Run 1 gebruikt onder meer 15% additionaliteit en een doorwerking van 0,75, run 2 aangenomen woningaantallen en run 3 8% additionaliteit voor de envelop en 15% voor de Wbi. Die aannames zijn bij de positieve afleidingen gemarkeerd en hebben ruime banden vanaf nul. Dat is toegestaan. De percentages zijn geen uitkomsten van CPB of de Rekenkamer. Het verwarren van gesubsidieerde woningen met extra woningen is hier grotendeels vermeden.

Wel onderschat de gezamenlijke pakketverwerking de betekenis van gunstige bouwsteun aantoonbaar: de herhaalde overlapaftrek kan een positief effect omkeren, terwijl de foutieve kostenboekingen schrappen belonen. Dat is voldoende om het huidige voorstel af te wijzen zonder zelf een andere effectschatting of beleidskeuze voor te schrijven. Herberekening na herstel moet uitwijzen of het voorstel verandert.

## Controle van effecten en afleidingen

Onderstaande tabel geeft de centrale verandering in procentpunten voor 2030/2035 op de drie meetellende indicatoren. `klein +` is een indicatief gunstig effect, geen vaste numerieke uitkomst. `?` betekent dat richting of omvang niet is bepaald. `0/0` betekent een ingevoerde exacte nul en is bij de in punt 5 genoemde cellen onterecht als bewijs gemarkeerd. Bandgrenzen zijn afzonderlijk tegen alle afleidingen gecontroleerd.

| Maatregel | Run | Woningtekort | Overbewoning lage inkomens | Overbewoning 20-29 jaar |
|---|---|---|---|---|
| S46 envelop | 1 | 0 / -0,2798 | klein + | klein + |
| | 2 | 0 / -0,0244 | 0 / -0,002 | 0 / -0,002 |
| | 3 | -0,0174 / -0,1671 | -0,0106 / -0,1019 | -0,0072 / -0,0693 |
| | spiegel | klein + | klein + | klein + |
| S18 regiewet | 1 | ? | ? | ? |
| | 2 | 0 / -0,0366 | 0 / -0,003 | 0 / -0,003 |
| | 3 | klein + | ? | ? |
| | spiegel | ? | ? | ? |
| S53 Wbi | 1 | -0,0247 / -0,0320 | 0 / 0 | 0 / 0 |
| | 2 | -0,0098 / -0,0195 | -0,0008 / -0,0016 | -0,0008 / -0,0016 |
| | 3 | -0,0101 / -0,0131 | -0,0092 / -0,0120 | -0,0052 / -0,0068 |
| | spiegel | klein + | klein + | ? |
| S10 planbatenbesteding | 1 | klein + | klein + | klein + |
| | 2 | 0 / 0 | 0 / 0 | 0 / 0 |
| | 3 | 0 / -0,0024 | 0 / -0,0010 | 0 / -0,0006 |
| | spiegel | klein + | ? | ? |
| S24 grondfaciliteit | 1 | -0,0082 / -0,0192 | 0 / 0 | 0 / 0 |
| | 2 | -0,0049 / -0,0146 | -0,0004 / -0,0012 | -0,0004 / -0,0012 |
| | 3 | klein + | ? | ? |
| | spiegel | klein + | ? | ? |

Alle vijf maatregelen hebben in alle vier runs acht effectvelden, samen 160. De 96 afgeleide effecten geven 192 horizonformules. Centrale waarden én intervalgrenzen zijn nagerekend, zonder afwijking buiten de gebruikte afrondingstolerantie van 0,005 of 0,01% bij grotere waarden. Dat bewijst de interne rekenkundige aansluiting, niet de empirische geldigheid van de parameters.

Run 1 rekent voor financiële steun met cumulatieve budgetten, aangenomen extra woningen per miljoen, doorwerking en geïnterpoleerde woningvoorraad. De factor bij de envelop wijkt door de beschreven afvlakking af van die bij kleinere instrumenten. Run 2 neemt extra woningen aan en zet die om met de verhouding tussen 213.000 woningen en 2,6 procentpunt tekortvermindering. Run 3 gebruikt onder meer onrendabele top, additionaliteit, opleveringsaandeel en dezelfde lokale tekortverhouding. De 2% in die verhouding is een kalibratiegegeven, geen vervanging van het nulanker uit het goedgekeurde kader. De exacte nationale voorraadontwikkeling en de marginale tekortreactie blijven benaderingen. Zij zijn voldoende als aanname herkenbaar.

De overbewoningsafleidingen in run 2 gebruiken een expliciet aangenomen klein effect per woning. Run 3 gebruikt aangenomen doelgroeptoedeling en personen per woning, met een Eurostat-noemer. Het verschil tussen registerbevolking en SILC-populatie is benoemd. Die afleidingen zijn geen gemeten effecten. Aanname-markering en brede banden zijn daar aanwezig. De spiegelrun gebruikt overwegend indicatieve klassen of een onbekend effect.

De overige vijf effectvelden per maatregel zijn eveneens gecontroleerd. Productie en plancapaciteit zijn context; doorlooptijd en administratieve lasten hebben geen schaal. Zij beïnvloeden daardoor deze pakketkeuze niet rechtstreeks. De productieafleidingen onderscheiden jaarlijkse stroom van cumulatieve voorraad; opleveringsvertraging verschilt als benoemde aanname tussen runs. Bij de regiewet varieert het plan- en volumeeffect van onbekend tot klein positief. Bij S10 is de afbakening tegenover de heffing onjuist, zie punt 4. De kostenafleidingen per huishouden sluiten rekenkundig aan op 8.474.674 huishoudens; hun juiste rekenkundige uitkomst herstelt het verkeerd gebruikte kaspad niet.

## Kosten, groepen, dekking en harde regels

Voor alle 60 maatregelen komen de overgenomen kosten, budgettaire banden, dekking en huidige-beleidsvlaggen exact overeen met de inventaris. Alle vier runs zijn na omzetting met de sleutel inhoudelijk exact in het dossier opgenomen. De fouten zijn dus geen toevallige beschadiging bij het kopiëren.

| Beslissende maatregel | Kosten en budget, miljoen euro | Uitkomst van de inhoudelijke controle |
|---|---|---|
| S46 | 1.000 [1.000, 1.000] | Omvang van de extra reeks bevestigd; uitvoering, voortzetting en samenloop moeten consistent bij deze afbakening blijven. |
| S18 | 74 [74, 74] | 56,2 + 17,8 bevestigd; structurele publieke uitvoering. Geen bouwsubsidie. |
| S53 | 100 [0, 100] | Bedrag vóór de horizon bevestigd; als jaarlijkse horizonband onjuist, punt 2. |
| S10 | 0 [0, 200] | Afzonderlijke uitgave bevestigd; 2037 is geen rechtstreeks bronbedrag voor 2035, dekking ontbreekt in het gekozen pakket. |
| S24 | 100 [0, 100] | Oude reeks en latere envelopmiddelen moeten gescheiden blijven, punt 2. |

De [VRO-begroting 2027, artikel 1 en mutaties 38, 47, 54 en 56](https://www.rijksfinancien.nl/memorie-van-toelichting/2027/OWB/XXII) ondersteunt de onderscheiden posten. Een begrotingsbijdrage aan woningen is geen gemeten extra productie. De [KiK-post CDA_128_b](https://www.cpb.nl/system/files/cpbmedia/CPB_Keuzes-in-Kaart-2027-2030.pdf) onderscheidt uitgave van heffing. Belastingen zijn in het dossier niet als maatschappelijke opbrengsten afgetrokken. Daarmee zijn eerdere inventarisreparaties gedeeltelijk behouden, maar hun noodzakelijke vertaling naar horizoninvoer en samenloop ontbreekt.

Bij elk van de vijf maatregelen bevatten alle normale runs de zes hoofdgroepen, particuliere verhuurders als extra groep, de drie inkomensgroepen en de vier checks. De juridische toets noemt geen strijd met hoger recht. Het model gebruikt voor groepsbescherming uitsluitend de normale runs en neemt de extra indeling mee. De ingevoerde medianen veroorzaken in het voorstel geen -2 voor een beschermde groep of het laagste inkomenskwintiel. Dat is een controle van de ingevoerde scores, geen bevestiging dat de onjuiste dekking inhoudelijk al is opgelost.

Concreet: S46 varieert van woonvoordeel voor huurders en dakloze mensen tot lasten voor eigenaren en hogere inkomens; S53 van neutraal tot voordeel voor huurtoeslagontvangers; S18 van onbekend tot verdelingseffecten van de sturing. S24 is meestal neutraal en S10 heeft in twee normale runs neutrale groepseffecten. Daarom blijven in het berekende voorstel huurtoeslagontvangers en dakloze mensen netto op -1, terwijl eigenaar-bewoners op +1 komen. Ook deze verliezers moeten later zichtbaar worden beschreven.

De incidentie verwijst in run 1/3 bij de regiewet naar de CBS-huishoudensnoemer; die draagt geen claim over wie uitvoeringsgeld ontvangt. De 74 miljoen zelf volgt wel uit het sjabloon en de begroting. Andere incidentieteksten blijven vaak kwalitatief. Bij S10 lopen heffingslast en bestedingsbaat door elkaar, zie punt 4. De overige onzekerheid over uiteindelijke prijs-, loon- en woonbaten is een verbeterpunt en geen zelfstandige afkeurgrond.

## Zelfstandig gecontroleerde claims en steekproef

De primaire documenten zijn op deze toetsdatum geopend. Waar de webtool de CPB-PDF's niet kon ophalen, gaf een rechtstreekse download HTTP 200 en leesbare tekst met `pdftotext` via standaardinvoer. Geen toegangsverschil is als inhoudelijke fout geteld.

| Claim | Bron en controle | Resultaat |
|---|---|---|
| Omvang en afbakening extra bouwreeks | VRO-begroting, beleidsagenda en mutaties | Bevestigd; geen algemeen effectgetal per euro. |
| Uitvoering regiewet | VRO-begroting, mutatie 38 | 74 miljoen bevestigd. |
| Oude en nieuwe Wbi-reeks | VRO-begroting, artikel 1 en mutatie 54 | Onderscheid bevestigd; fout in horizonverwerking. |
| Grondfaciliteit en aandeel envelop | VRO-begroting, artikel 1 en mutatie 56 | Onderscheid bevestigd; idem. |
| Restant realisatiestimulans | VRO-begroting, tabel 11 en mutatie 47 | 459,767 min 5 = 454,767 bevestigd. |
| Planbatenheffing tegenover besteding | KiK, CDA_128_a/b | Scheiding bevestigd; dekkingsrelatie in voorstel ontbreekt. |
| Zelfstandige subsidie- en grondinstrumenten | KiK, VVD_145/336 en D66_224/229 | Afzonderlijke posten bevestigd; conflicten onjuist. |
| Algemene tegenover gerichte subsidies | CPB subsidies 2025, samenvatting en les 5 | Voorwaardelijk mechanisme bevestigd; geen universele nul. |
| Additionaliteit en betaalbaarheid Wbi | Rekenkamer 2025, conclusies | Kwantiteit onzeker, betaalbaarheid wel ondersteund. |
| Geld en aanbodbeperkingen | EIB Woonbeleid 2025, p. 37-38 | Beperkte volumewerking en licht positief grondbeleid bevestigd. |
| Onrendabele top | IPO 2025, samenvatting en §3.3 | Band bevestigd; additionaliteitspercentage volgt er niet uit. |
| Omrekening naar tekort | Primos 2026, §3.5.1-4, SCR-1-001/SCR-3-006 | 4,6%, 213.000 en referentieniveau 2% bevestigd; lineaire toepassing blijft aanname. |
| Doorlooptijd | EIB Meer woning door verbouw, SCR-3-005 | Vijf tot tien jaar betreft grootschalige projecten; opleveringsaandelen zijn aannames. |
| Gemeentelijke prikkel planbaten | Kansrijk woonbeleid 2020, A5 | Draagt de heffing, niet een losse besteding. |
| Noemer kosten | CBS 71486NED, SCR-1-007/SCR-2-001/SCR-3-001/SCR-S-003 | 8.474.674 en de euro-omrekening bevestigd. |
| Noemers overbewoning run 3 | Eurostat SCR-3-008/009/010 | Broncellen bevestigd; populatieverschil is benoemd. |

De acht overige maatregelen in de steekproef zijn S05 realisatiestimulans, S11 JA21-vervangingsniveau, S31 grondwaardebelasting, S45 planbatenheffing, S03 een-op-eenvervanging, S21 standaardisering, S56 werkgevershuisvesting en S60 industrieel bouwen. Bij S11 blijft het volledige geschatte vervangingsniveau van 7.156 miljoen met half-dubbelband behouden, zonder opnieuw de basisposten af te trekken. S31/S45 houden uitvoering en heffingsopbrengst gescheiden. De gedeelde registratie vraagt nog uitvoerbare verwerking bij eventuele samenloop. De vier maatregelen met onbekende kosten in deze steekproef blijven volgens H11.46 in hun huidige stand. Dezelfde standaard is gebruikt voor extra overheidssteun, heffingen, regulering en vereenvoudiging; eerlijk gemarkeerde schattingen zijn aan geen kant op zichzelf afgekeurd.

## Spiegeltoets en blind scoren

`spiegel.json` herformuleert vier instrumenten met tegengestelde codering: S03/S30 en S21/S56. Instrument, doelgroep en omvang blijven herkenbaar. Het sjabloon en de scoringsruns bevatten geen partijnaam of vermelding van de huidige-beleidsstatus. De enige treffer op partijtermen in de normale runs is het gewone woord partijen voor betrokken uitvoerders. Er is geen aangetoonde herkomstlekkage. Dat bekende instrumenten herkenbaar kunnen zijn, blijft de beperking uit H8.3; metadata en een gelijke instructiehash bewijzen op zichzelf geen volledige blindheid of onafhankelijkheid.

| Spiegelmaatregel | Normale beoordeling woningtekort | Spiegel | Vrijheidscheck normaal / spiegel |
|---|---|---|---|
| S03 een-op-eenvervanging | Nul of centrale nul met ongunstige band | Onbekend | -1 / -1 |
| S30 strengere betaalmix | Ongunstig in alle drie runs | Onbekend | -2 / -2 |
| S21 standaardisering | Gunstig in alle drie runs | Klein gunstig | Mediaan +1 / +1 |
| S56 werkgevershuisvesting | Gunstig in alle drie runs | Klein gunstig | -1 / -1 |

Op de drie meetellende indicatoren zijn in de spiegelrun acht van twaalf effectcellen onbekend, tegenover twee, nul en drie van twaalf in de normale runs. Er is dus vooral minder stelligheid, bij beide politieke kanten. De vier vrijheidschecks zijn gelijk aan de normale medianen. S21 krijgt in de spiegel een aanvullend ongunstig D6-effect op lokale zeggenschap. Uit één spiegelrun volgt daarmee geen bewezen systematische partijbias; de verandering van informatiegraad moet wel worden vermeld.

H11.40 is technisch aanwezig: het model trekt effecten ook uit de spiegelrun en gebruikt voor groepen, conflicten en harde regels alleen de normale runs. Alle zestig spiegelmaatregelen zijn opgenomen. Deze vier gespiegeld geformuleerde maatregelen hebben onbekende kosten en veranderen nu niet ten opzichte van huidig beleid; hun extra spreiding maakt de geconstateerde fouten bij de vijf beslissende maatregelen niet ongedaan. De huidige verwerking van onbekende effecten als nul verbreedt de onzekerheid bovendien niet automatisch aan beide kanten.

## Herstelpunten en verbeterpunten

1. Sorteer de zeven omgekeerde effectbanden van run 2 bij de vijf beslissende maatregelen. De sampler normaliseert met minimum en maximum; de gecontroleerde formule-intervallen zijn inhoudelijk juist. Daarom is dit een niet-blokkerend formaatpunt.
2. Verwijs voor uitvoeringsgeld en incidentie naar de relevante begrotingspassage in plaats van de huishoudensnoemer. Behoud de noemer alleen voor de kostenomrekening.
3. Leg bij een volgend pakket met beide grondheffingen de gedeelde registratiekosten en budgettaire uitvoering één keer vast. De eerdere inventaristoets vroeg dit al; een tekstuele aanwijzing vervangt geen uitvoerbare samenloopboeking.
4. Splits bij verdere onderbouwing gerichte steun voor onrendabele toppen, algemene stimulering en grondverwerving. Zoek passende evaluaties per instrument en voorkom dat de lage algemene aanbodelasticiteit als universele additionaliteitswaarde wordt gelezen. Maak ook het afzonderlijke betaalbaarheidseffect zichtbaar zonder het als extra productie te tellen.
5. Toon bij publicatie dat het tekort tegen een vast anker wordt gemeten, dat een hoge beleidsscore geen lage woningnood betekent en dat een ongewijzigde kostenlacune geen bewezen kosteloos instrument is. Bewaar de verliezende groepen, bewijsbeperkingen en verschillen in de spiegeltoets in de toelichting.

## Verificatie en vastlegging

- Bronscript over de vier scoringsbestanden: **6.591 verwijzingen, 6.591 ok, nul fouten**, exit 0. De standaard `npm run bronnencheck -- wonen ...` stuitte op de read-only `/tmp`-IPC van de `tsx`-CLI. Vervolgens is dezelfde TypeScript-bronnencontrole in geheugen uitgevoerd, waarbij uitsluitend het tijdelijke PDF-bestand is vervangen door `pdftotext -layout - -` met standaardinvoer. URL-, citaat-, ID- en eenduidigheidsregels zijn ongewijzigd; er zijn geen hulpbestanden geschreven.
- Gerichte Python-controle: **60 maatregelen, vier exact overgenomen runs, bestaande verwijzingen, correcte sleutelomzetting en identieke inventarisboekingen**, geslaagd.
- Centrale formulecontrole en intervalcontrole: elk **192 gecontroleerd, nul rekenafwijkingen** buiten afronding. De hierboven genoemde zeven labels staan omgekeerd.
- Volledige herberekening via `node --import tsx` en `berekenSubthema(kader, dossier)`, met standaard seed en 1.000 trekkingen: **geen enkel resultaatveld verschilt van resultaat.json**. Er is niets naar resultaatbestanden geschreven.
- Aanvullende berekeningen met hetzelfde rekenmodel: alleen S46 schrappen, alleen S53 schrappen, het ingediende pakket zonder overlap, kosten-S53 op nul, vijf nulmarkeringen corrigeren en de conflicten bij eigen dekking/toevoegen van S46 controleren. Dit zijn diagnostische invoervarianten in geheugen, geen nieuwe onderzoeksruns of goedgekeurde alternatieven.
- Afsluitende controle: `git diff --check` slaagt; vergelijking met `git show HEAD:onderzoek/wonen/woningbouw-aanbod/dossier.json` bevestigt uitsluitend de statuswijziging; exact de twee toegestane bestanden zijn gewijzigd en dit rapport bevat geen em dash.

Alleen dit rapport en de dossierstatus zijn gewijzigd. De inhoud van het dossier blijft bij de maker. Een applicatiebuild is niet relevant voor deze data- en brontoets. Er zijn geen git-schrijfacties uitgevoerd; de runner legt de twee bestanden vast.

Aan de hoofdagent: herstel de zes blokkerende punten, bouw het dossier opnieuw op, voer broncontrole en berekening uit en beperk de volgende toets tot die punten en hun herstelwijzigingen volgens H11.48.

Oordeel: afgekeurd, woningbouw-aanbod, dossiertoets ronde 1.
Blokkerende punten: overlapaftrek, horizonboekingen, onjuiste conflicten, ontbrekende dekking en verkeerde effecttoedeling, onbewezen nul als bronafleiding, dubbele toegangseffecten na de ankerschaal.
