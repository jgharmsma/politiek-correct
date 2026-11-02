# Inventaris woningbouw-aanbod, ronde 2

Datum: 2026-11-02. Toetser: pc-toetser. Peildatum inventaris: 2026-10-31. Toetskader: methodiek v1.6, inclusief H11.1-46, bronarchitectuur en onderzoek/README.md.

Getoetst: `inventaris.json`, `inventaris.md` en `bronnen-inventaris.json`. Gelezen: `inventaris.toets.md` en de herstelwijzigingen van commit `de6646243f926d801e0009da86ec07f4ff59806e` ten opzichte van zijn ouder. Werkboom bij aanvang: `fe4c3e1`, schoon. Meegegeven bronscriptresultaat: alle verwijzingen ok. De inhoudelijke bronsteekproef hieronder is zelfstandig opgehaald; de volledige URL- en citaatcontrole is niet herhaald.

## Oordeel: **afgekeurd**

De ontbrekende instrumenten zijn toegevoegd, de grondwaarderegistratie heeft een toegestane schatting en heffing en besteding van planbaten zijn gescheiden. Er blijven vier concrete boekhoudkundige fouten over. De afkeuring betreft geen eis van exacte kostenramingen of smallere onzekerheidsbanden.

`inventaris.json.status` is op `afgekeurd` gezet. Verder is alleen dit rapport toegevoegd. Herstel van de inhoud blijft bij de maker.

## Hercontrole van de vijf eerdere blokkades

| Punt ronde 1 | Uitkomst ronde 2 |
|---|---|
| 1. Bestaand beleid en bedragen ontbreken | Grotendeels hersteld: realisatiestimulans, woningbouwimpuls, flexregeling en grondfaciliteit zijn afzonderlijk opgenomen. Het resterende bestaande realisatiebudget in 2030 valt echter weg in de beschrijving van het kaspad. Zie blokkade 1. |
| 2. Groene alternatieven ontbreken | Opgelost: één-op-éénvervanging, materialenpaspoort en natuurinclusieve nieuwbouw staan als drie instrumenten in de inventaris, de groene steelman en de partijpositie. Het verkoopregime is als tegenhanger benoemd. |
| 3. Uitvoeringspost buiten zekere kostennul | Voor de grondwaardebelasting opgelost: 25 miljoen, band 10-50, is expliciet geschat. Het herstel introduceert hetzelfde probleem bij de Duitse variant en verwerkt de uitvoering niet in het budgettaire saldo. Zie blokkades 3 en 4. |
| 4. Planbatenafroming en besteding verwisseld | De oorspronkelijke verwisseling is opgelost: D66-afroming is geen terugsluis meer en de CDA-besteding staat apart. Brutoheffing en uitvoeringsuitgaven zijn budgettair nog niet volledig samengebracht. Zie blokkade 4. |
| 5. JA21-kostenzoekstap overgeslagen | De zoekstap en omrekening zijn opgelost: CBS, CPB en de begroting zijn gebruikt, de afbakening is een benoemde aanname en de band voldoet. De verwerking als vervanging trekt bestaande steun echter twee keer af. Zie blokkade 2. |

## Blokkerende punten

1. **Bestaande realisatiesteun in 2030 ontbreekt in het beschreven kaspad.** Bestand: `inventaris.json`, `m-realisatiestimulans.omschrijving`, `.kosten.toelichting`, `.budgettair` en `huidigBeleid`; `inventaris.md`, §1 en §6 punt 8. De [begroting WON-1002, artikel 1, uitgavenregel Realisatiestimulans en mutatie 47](https://www.rijksfinancien.nl/memorie-van-toelichting/2027/OWB/XXII) boekt 459,767 miljoen in 2030, waarvan slechts 5 miljoen nieuwe middelen. Er resteert dus 454,767 miljoen buiten de envelop. De toelichting zet de lopende lijn op nul zodra de voortzetting in de envelop zit. Die envelop dekt dit restant niet. `m-ja21-bbp.kosten.toelichting` herkent hetzelfde restant juist wel als circa 455 miljoen. **Herstel:** neem het resterende bestaande bedrag op in het jaarpad en gebruik één consistente basis. Niet alle uitgaven vanaf 2030 zijn nieuwe voortzettingsmiddelen. Regels: H4.4, H5.1 en bronarchitectuur H1. Dit betreft een ontbrekende kostenpost en een interne tegenspraak, niet alleen een wens voor een gedetailleerder jaarpad.

2. **JA21-meerkosten worden als vervangingsbedrag gebruikt.** Bestand: `inventaris.json`, `m-ja21-bbp.kosten`, `.budgettair` en `p-crisis-pvv.maatregelIds`/`.toelichting`; `inventaris.md`, §3 en §6 punt 6. De gekozen schatting berekent 7.156 miljoen gewenst niveau minus 1.455 miljoen bestaande steun = 5.701 miljoen extra. Het pakket bevat vervolgens alleen die 5.701 miljoen en verwijdert de bestaande steun: envelop, realisatiestimulans, woningbouwimpuls en grondfaciliteit ontbreken. De maatregeltekst schrijft eveneens voor deze posten niet samen op te nemen. Daarmee wordt de bestaande steun eerst afgetrokken bij het bepalen van de meerkosten en daarna nogmaals verwijderd uit het pakket. **Herstel:** kies een consistente boeking: een aanvulling naast de behouden basis, of het volledige vervangende niveau met de oude posten eruit. Laat kosten, budget, omschrijving en pakket dezelfde keuze volgen. Het bedrag van 0,5% en de mandafbakening mogen geschat blijven. Regels: H4.3-4.4 en H5.3, dezelfde vergelijkingsbasis en geen dubbele aftrek.

3. **De Duitse variant verplaatst noodzakelijke uitvoering naar een alternatief en krijgt daardoor onterecht totale kosten nul.** Bestand: `inventaris.json`, `m-de-grundsteuer-c.kosten`; `inventaris.md`, tabel §2 en §6 punt 11. De eigen toelichting zegt dat een Nederlandse toepassing de WOZ-splitsing van `m-grondwaardebelasting` gebruikt en daarom hier geen kosten krijgt. Tegelijk noemt de omschrijving die maatregelen alternatieven die niet opgeteld mogen worden. Dan verdwijnt de registratiepost juist wanneer de Duitse variant afzonderlijk wordt gekozen. De [Duitse FAQ WON-1056, §1.4](https://www.bundesfinanzministerium.de/Content/DE/FAQ/faq-die-neue-grundsteuer.html) bevestigt het tariefinstrument, geen kosteloze Nederlandse invoering. **Herstel:** geef een zelfstandige totale kostenraming of motiveer een andere uitvoeringsroute. Bij gedeelde uitvoering kan de gezamenlijke post één keer tellen, maar zij moet ook gedekt zijn als slechts één variant wordt gekozen. Regels: H4.4 en H11.37,45-46. De fout is de weggevallen eigen uitvoeringspost, niet het ontbreken van een exacte Duitse raming.

4. **De nieuwe uitvoeringsuitgaven ontbreken in de budgettaire effecten van beide grondheffingen.** Bestand: `inventaris.json`, `m-grondwaardebelasting.budgettair` en `m-planbatenheffing.budgettair`; overeenkomstige tabelrijen en §6 punten 4-5 in `inventaris.md`. Beide maatregelen ramen de extra overheidsregistratie op 25 miljoen per jaar, band 10-50, maar sluiten die post expliciet uit het budgettaire veld omdat het CPB de brutoheffing boekt. Het budgettaire effect volgens H4.4 omvat zowel belastingontvangsten als extra overheidsuitgaven. De brutoboeking in KiK is geen reden om een eigen aanvullende uitvoeringsraming weg te laten. Bij de nu gekozen volledige publieke registratie zijn de centrale netto-effecten afzonderlijk -975 en -1.275 miljoen, met dezelfde uitvoeringsonzekerheid. Bij samenloop telt de gedeelde uitvoering één keer. **Herstel:** verwerk de uitvoering in het budgettaire totaal, behoud de bruto-opbrengst herkenbaar in de toelichting en beschrijf eventuele andere incidentie expliciet. Regels: H4.4 en H11.37. De geschatte 25 miljoen wordt als aanname geaccepteerd; het probleem is de onvolledige begrotingsboeking.

## Zelf opgehaalde claims en rekencontroles

Opgehaald op 2026-11-02. Bedragen hieronder zijn geen beleidsscores. Eigen rekencontroles zijn met Python uitgevoerd.

| # | Claim en bron | Resultaat |
|---|---|---|
| 1 | [WON-1002, realisatiestimulans](https://www.rijksfinancien.nl/memorie-van-toelichting/2027/OWB/XXII): 7.000 euro per start, 378,5 miljoen in 2027 | Bevestigd; restant 2030 ontbreekt, zie blokkade 1. |
| 2 | WON-1002: woningbouwimpuls circa 100 miljoen tot en met 2029; nieuwe voortzetting 650 miljoen | Bevestigd. Jaarreeks 3 × 125 + 2 × 100 + 75 = 650. |
| 3 | WON-1002: flexregeling 179 miljoen; kasreeks 37,19 in 2027 en 89 in 2028 | Bevestigd; onderscheid tussen tekstbudget en kasreeks is eerlijk benoemd. |
| 4 | WON-1002: grondfaciliteit 100 miljoen in 2027-2029, 90 in 2030-2031, totaal 480 | Bevestigd: 3 × 100 + 2 × 90 = 480. Nieuwe middelen worden als overlap benoemd. |
| 5 | WON-1002: nieuwe realisatiemutatie 5 miljoen in 2030 tegenover totale regel 459,767 | Bevestigd; verschil 454,767 is bestaande steun. |
| 6 | [WON-1018, p. 114](https://dnpprepo.ub.rug.nl/88761/1/PvdD%20Ontwerpverkiezingsprogramma%20TK%202025.pdf): sociale verkoop met minstens één-op-éénvervanging binnen gemeente | Bevestigd; zelfstandige tegenhanger toegevoegd. |
| 7 | WON-1018, p. 115: materialenpaspoort voor alle gebouwen | Bevestigd; andere verplichting dan een biobased-aandeel. |
| 8 | WON-1018, p. 117: natuurinclusieve nieuwbouw | Bevestigd; niet voorgesteld als berekend effect of subsidie. |
| 9 | [WON-1051, WOZ-kosten 2024](https://www.waarderingskamer.nl/over-ons/woz-in-cijfers/kosten-van-de-woz-uitvoering): circa 225 miljoen | Bevestigd als totaal van het bestaande stelsel. De extra 25 miljoen is herkenbaar een eigen aanname, geen bronwaarde. |
| 10 | [WON-1054, aanvullende CEP-kerngegevens, p. 2](https://www.cpb.nl/system/files/cpbmedia/CPB-CEP-2026-MLT-kerngegevens.pdf): bbp 2030 1.431,2 miljard | Bevestigd: kolom 2027/2030, niveaus in eindjaar. 0,005 × 1.431,2 × 1.000 = 7.156 miljoen. |
| 11 | [WON-1052, gefilterde CBS-cel 2025](https://opendata.cbs.nl/ODataApi/odata/85865NED/TypedDataSet?$filter=Perioden%20eq%20%272025JJ00%27&$select=Perioden,BrutoBinnenlandsProduct_21) en [WON-1053, eenheid](https://opendata.cbs.nl/ODataApi/odata/85865NED/DataProperties?$filter=Key%20eq%20%27BrutoBinnenlandsProduct_21%27): 1.170.579 miljoen euro | Bevestigd; 0,5% = 5.852,895 miljoen. Terecht alleen een ordecontrole voor 2025. |
| 12 | [WON-1015, p. 32](https://ja21.nl/fileadmin/user_upload/04_Documenten/Verkiezingsprogramma_TK_25_A4_v15.pdf): woningbouwsteun op 0,5% bbp handhaven | Bevestigd; de gekozen mand en euro-omrekening zijn aannames. Rekensom 7.156 - 1.455 = 5.701 klopt, de vervangingsboeking niet. |
| 13 | [WON-1005, D66_278 en GL-PvdA_255](https://www.cpb.nl/system/files/cpbmedia/CPB_Keuzes-in-Kaart-2027-2030.pdf): brutoheffing en uitvoering | D66 1,3 miljard en afroming bevestigd. GL-PvdA vereist aanvullende grondwaarderegistratie. Geen uitvoeringsbedrag in die fiches. |
| 14 | WON-1005, CDA_128_a/b, GL-PvdA_254, CU_211, Volt_138 | Scheiding heffing/besteding bevestigd. CDA-besteding beperkt in 2030, structureel 200 miljoen in 2037. Andere genoemde structurele opbrengsten bevestigd; 2037 is geen horizonjaar 2035. |
| 15 | [WON-1055, Friesland en Utrecht](https://dnpprepo.ub.rug.nl/88739/7/BBB%20Verkiezingsprogramma%20TK2025.pdf): dorpsbouw en Rijnenburg | Bevestigd; programma-opties, geen doorrekening. |
| 16 | [WON-1056, Duitse FAQ, §1.4](https://www.bundesfinanzministerium.de/Content/DE/FAQ/faq-die-neue-grundsteuer.html): hoger tarief voor bouwrijpe onbebouwde grond vanaf 2025 | Bevestigd als Duitse gemeentelijke mogelijkheid. Geen Nederlandse kostennul of opbrengstraming aangetoond. |

De webtool kon beide CPB-PDF's niet ophalen en weigerde het BBB-PDF wegens omvang. Rechtstreekse downloads van exact de geregistreerde URL's gaven HTTP 200; tekst is in het geheugen uitgelezen met `pdftotext -layout`. CBS is rechtstreeks via de twee geregistreerde OData-URL's gecontroleerd. De Duitse FAQ gaf in de webtool een fout, rechtstreeks HTTP 200. Toegangsverschillen zijn niet als inhoudelijke fouten gerekend.

## Structuur, neutraliteit en fasegrenzen

De gerichte Python-controle slaagt: 60 unieke maatregelen, 22 huidige maatregelen, tien pakketten, zes steelmans, 24 lokale bronnen en 282 bronobjecten met bestaande ID, citaat en vindplaats. De huidige vlaggen, `huidigBeleid.maatregelIds` en het huidige pakket komen exact overeen. Pakketverwijzingen bestaan en hebben geen dubbele IDs. Alle maatregelen hebben kosten, budgettair en dekking; numerieke banden zijn geordend. Alle vier geschatte kostenbanden voldoen aan half-dubbel. De 27 onbekende kosten hebben drie null-velden; 29 maatregelen hebben kostenstatus `bron`. Alle vier hoekkwadranten zijn vertegenwoordigd.

Vergelijking op gelijke bewijsstandaard: de SP-fondsschatting en de JA21-bbp-schatting zijn beide toegestaan met expliciete aannames en ruime banden. De JA21-afkeuring betreft uitsluitend de boeking naast de verwijderde basis. Bij belastingvarianten worden overdrachten evenmin als maatschappelijke opbrengst geteld; hun eigen uitvoeringsposten moeten wel volledig blijven. PvdD- en BBB-voorstellen zijn zichtbaar zonder gefingeerde effecten of bedragen.

De groepsindeling en het bevroren kader zijn niet gewijzigd. Groepsincidentie, inkomenseffecten, vier checks, effectafleidingen en spiegeluitkomsten horen bij de nog uit te voeren scoring en dossiervorming. Er is nu geen effectdubbeltelling berekend. De overlap met de huurinventaris voor btw en middenhuurbouw is expliciet verbeterd. Deze inventarisgoedkeuring zou geen goedkeuring van een gescoord dossier zijn.

## Verbeterpunten, niet blokkerend

1. Zet de tekstuele kaspaden vóór scoring om in expliciete waarden voor 2030 en 2035. Een kaspad of verschil tussen beleidsvarianten mag niet als willekeurige onzekerheidsband worden getrokken. Kies daarbij per heffingsvariant een eigen omvang: de D66-opbrengst in 2030 is niet de GL-PvdA- of CDA-opbrengst. Maak ook helder dat de CDA-besteding een eigen uitgave is en niet zonder meer andere CDA-subsidies vervangt.
2. Leg gedeelde registratiekosten, alternatiefkeuzes en effectoverlap in het neutrale sjabloon uitvoerbaar vast. Alleen tekst over één keer tellen kan bij latere pakketberekening verloren gaan. Voor de twee samen opgenomen grondheffingen is dit nu een expliciete aanwijzing, geen reeds uitgevoerde dubbele kostenberekening.
3. De beschreven kostenzoektochten voor de nieuwe groene instrumenten geven geen bruikbare landelijke eenheidsprijs. Resterende onbekenden zijn niet als extra afkeurgrond geteld. Bewaar concrete kandidaatdocumenten en afwijzingsredenen en breid de zoektocht uit waar die een orde kan opleveren. H11.46 bevriest deze maatregelen bij scoring in hun huidige stand; standaarddekking alleen maakt ze niet selecteerbaar.
4. De Duitse FAQ vermeldt een paginadatum van 3 juli 2026. WON-1056 gebruikt nu de ingangsdatum van het beleid als datum en zegt dat een paginadatum ontbreekt. Corrigeer dit bij bronregisteronderhoud. Laat de hoofdagent ook het lokale register samenvoegen en de statusregel in de leesbare inventaris synchroniseren met deze toets.

## Verslag aan de hoofdagent

Oordeel: afgekeurd, inventaris woningbouw-aanbod, ronde 2.
Blokkerende punten: vier, resterende realisatiesteun 2030 ontbreekt, JA21-basis dubbel afgetrokken, Duitse variant mist eigen uitvoering en grondheffingen missen uitvoering in het budgettaire saldo.
