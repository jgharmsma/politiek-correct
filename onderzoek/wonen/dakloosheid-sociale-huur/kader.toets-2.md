# Subthema dakloosheid-sociale-huur, nieuwe versie, ronde 2

Toetser: pc-toetser (Finn). Datum: 2026-11-02.
Getoetst: `kader-subthema.json`, `kader-subthema.md` en `bronnen-kader.json` in deze map. Herstelcommit: `d8193b0a10c7d350f844b3f835b89acfc059ab76`; de diff met de oudercommit is gelezen en deze drie bestanden zijn sindsdien niet veranderd.
Toetskader: `.claude/agents/pc-toetser.md`, `docs/methodiek.md` v1.6 (H11.1-46), `docs/bronarchitectuur.md` en `onderzoek/README.md`. Ronde 1: `kader.toets.md` in deze map.
Bronscript volgens de opdracht: alle verwijzingen ok. Onderstaande inhoudelijke steekproef is zelfstandig opgehaald.

## Oordeel: **afgekeurd**

De tien jaarwaarden zijn correct overgenomen en de rekenkundige uitwerking klopt. De onjuiste registereis is verwijderd. Het herstel maakt echter een nieuwe methodiekfout bij het verwerken van het vergelijkbaarheidsvoorbehoud: de beslisregel van H11.36 wordt vervangen door de eis dat de bron de vergelijking uitdrukkelijk moet intrekken of een breukjaar moet aanwijzen. Daardoor kan de nieuwe meetellende schaal nog niet worden goedgekeurd. Dit is geen afkeuring van schattingen als zodanig.

Alleen `status` in `kader-subthema.json` is op `afgekeurd` gezet. Het themakader `onderzoek/wonen/kader.json` blijft ongewijzigd, inclusief de afzonderlijke status van de oude subthemaversie. Dit rapport beslist niet over publicatie of een volgende herstelronde.

## Hercontrole van het blokkerende punt uit ronde 1

Ronde 1 had één blokkerend punt, met drie onderdelen:

| Onderdeel | Bevinding ronde 2 | Opgelost? |
| --- | --- | --- |
| De tekstlaag zou geen volledige reeks jaarwaarden bevatten | De reeks is nu opgenomen en draagt de berekende percentielen | Ja |
| Een registerreeks werd verlangd | KL-WON-1310 erkent dat sectorramingen zijn toegestaan | Ja |
| Het bronvoorbehoud moest volgens H11.36 worden beoordeeld | Het voorbehoud is geciteerd, maar de toegepaste beslisregel wijkt af van H11.36 | Nee, zie punt 1 |

De eerder opgeloste punten blijven opgelost: de vrijheid-indicator staat naast het gebod, de zoektijd heeft een concrete definitie, twee deprivatie-indicatoren blijven meetellen en de dakloosheidsrichting wordt niet meer aan een parlementair besluit toegeschreven. De derde meetellende indicator is de toevoeging van deze herstelcommit.

## Blokkerende punten

1. **H11.36 onjuist toegepast op de nieuwe huisuitzettingsschaal.** Bestand en velden: `kader-subthema.json`, `subdoelen[id=huisuitzettingen-corporaties].schaal`, `.basislijn.aanvullend` bij het bronvoorbehoud en `kennislacunes[id=KL-WON-1310].omschrijving`; `kader-subthema.md`, paragraaf 4.6, in het bijzonder de alinea die begint met `H11.36`.

   Aedes waarschuwt dat wisselende deelnemers de doorgerekende jaaruitkomsten kunnen beïnvloeden. Dat raakt juist de vergelijkbaarheid tussen jaren. [Aedes-monitor 2025, pagina 1, voetnoot 1](https://aedes.nl/media/document/corporatiemonitor-huurschulden-en-huisuitzettingen-2025).

   H11.36 geldt uitdrukkelijk ook zonder breukvlag: een bronvoorbehoud telt als reeksbreuk als het de vergelijkbaarheid raakt. Het kader stelt daar tegenover dat de bron de vergelijkbaarheid niet intrekt, geen breukjaar noemt en zelf jaren vergelijkt. Die drie voorwaarden staan niet in de methodiek. De tekst erkent bovendien zelf dat verschillen tussen jaren deels door de samenstelling kunnen komen. Het noemen van die onzekerheid in een lacune heft de voorgeschreven verwerking niet op. De band 0-1.300 is uitsluitend de standaardtrendband, geen onderbouwde correctie voor dit voorbehoud.

   **Benodigd herstel:** pas H11.36 toe bij het vaststellen van het bruikbare meetvenster en de basislijn. Onderbouw met broninformatie welke metingen na verwerking van dit voorbehoud vergelijkbaar blijven. Kan geen reeks van tien vergelijkbare metingen worden onderbouwd, behoud dan de actuele schatting, maar maak de schaal null met een lacune (H11.22 en 26). Kies geen willekeurig breukjaar. Een register of exacte kwantificering van alle meetonzekerheid is niet vereist. De twee overige meetellende subdoelen voldoen dan nog steeds aan het minimum van H11.38.

## Onafhankelijke claim- en cijfersteekproef

Op 2026-11-02 zijn acht gefilterde API-responsen zelfstandig met Python opgehaald: WON-1301, 1311, 1313, 1314, 1316, 1326, 1329 en 1330. Daarnaast zijn de PDF's WON-1307, 1327, 1351 en 1352 via de webtool inhoudelijk geopend. Een aanvullende rechtstreekse PDF-download liep tegen HTTP 403 aan; daarvoor is de geslaagde webophaling gebruikt. Er is geen tweede volledige bronscriptcontrole geclaimd.

| Claim | Zelfstandige controle en resultaat |
| --- | --- |
| Aedes-jaarlabels 2015-2024 | PDF-tekst bevestigt 5.550 / 4.800 / 3.700 / 3.000 / 2.350 / 1.700 / 1.400 / 1.200 / 1.200 / 1.300; geen verwisseling met vonnissen. WON-1327. |
| Actuele schatting en definitie | 1.300 in 2024; daadwerkelijke uitzetting na rechterlijke uitspraak. WON-1327. |
| Enquêtedekking | Meer dan 120 corporaties, 50% van de woningen, extrapolatie naar de sector. WON-1327. |
| Jaarvergelijkbaarheid | Het deelnemersvoorbehoud staat in voetnoot 1. De verwerking is het blokkerende punt. WON-1327. |
| Nieuwe P10/P25/P75/P90 | Met code nagerekend: 1.200 / 1.325 / 3.525 / 4.875. Rekenkundig correct voor de opgegeven reeks; dit beslist niet over haar methodische bruikbaarheid. |
| Nieuwe standaardtrend | OLS-helling -493,333 per jaar; onbegrensd -1.660 in 2030 en -4.126,667 in 2035. Correct nagerekend. |
| Begrenzing nieuwe basislijn | Bij gebruik van die reeks: midden 1.200, laag 0, hoog 1.300 op beide horizons. H11.23 en 27 zijn rekenkundig correct uitgevoerd. |
| Richting uitzettingen | Lissabon, pagina 4, steunt preventie waar mogelijk. Geen wettelijk nuldoel. WON-1307. |
| WoON 2021: 27 maanden | Bevestigd op pagina 54 bij figuur 4.6. Populatie: huishoudens die de afgelopen twee jaar naar een corporatiewoning verhuisden. Geen meting onder alle zoekenden. WON-1351. |
| Regiewet grotendeels per 1 juli 2026 | Bevestigd in enig artikel en toelichting van het inwerkingtredingsbesluit. WON-1352. |
| Verplicht vaststellen verordening nog uitgezonderd | Artikel II, onderdeel B, tweede lid, is uitgezonderd; toelichting paragraaf 2.2 bevestigt de betekenis. WON-1352. |
| Urgentie per 1 januari 2028 | Toelichting noemt dit als verwachting, met afzonderlijk koninklijk besluit. Het kader presenteert deze datum terecht niet als vastgesteld. WON-1352. |
| Dakloosheid 33,0 duizend in 2024 | Bevestigd in CBS 85616NED, totaal 18 tot 65 jaar. WON-1301. |
| Deprivatie 5,4% en kinderen 2,2%, 2023 | Beide Eurostat-cellen bevestigd, inclusief vlag e. WON-1311 en 1314. |
| EU-percentielen lage inkomens | 26 lidstaten, Ierland ontbreekt; 3,7 / 5,1 / 14,65 / 15,95 opnieuw berekend. WON-1313. |
| EU-percentielen kinderen | Dezelfde 26 landen; 1,85 / 3,225 / 8,775 / 11,4 opnieuw berekend. WON-1316. |
| Nederlandse deprivatiereeksen | Na breukvlag 2016: jaren 2017/2018/2019/2020/2023, waarden 4,3/3,5/4,4/5,6/5,4 en 1,0/1,6/2,2/2,1/2,2. Bevestigd. WON-1329 en 1330. |
| Kostensubdoelnoemer | 8.474.674 particuliere huishoudens in 2026 bevestigd in CBS 71486NED. WON-1326. |

De twee nieuwe bronverwijzingen zijn inhoudelijk passend: [WoON 2021, pagina 54](https://www.volkshuisvestingnederland.nl/site/binaries/site-content/collections/documents/2022/06/08/kernpublicatie-van-het-woon2021-onderzoek/Kernpublicatie-WoON-2021.pdf) en [Stb. 2026, 157, pagina's 1-3 en 7](https://zoek.officielebekendmakingen.nl/stb-2026-157.pdf). De richtingbron is [Lissabon, pagina 4](https://ec.europa.eu/social/BlobServlet?docId=24120&langId=en). Exacte API-selecties staan onder de genoemde bron-ID's in `bronnen-kader.json`.

## Overige methodiekcontrole

- H4.1, H4.4 en H11.1, 14, 20-26, 30 en 38-39: verdeling, maatschappelijke kosten, vrijheid en bovenkant zijn aanwezig of met een lacune verantwoord. Kosten- en contextrollen worden niet meegeteld voor de grens van 2 tot 5. Dakloosheid en zoektijd blijven zonder verzonnen schaal zichtbaar. De zoektijd is nu terecht als twee metingen beschreven. Voorraad blijft een middel, urgentie een gebod met contextrol. D1/D4/D5 worden niet verruimd tot ongemeten effecten.
- H11.6, 19 en 45: huisuitzetting en woningdeprivatie meten verschillende kenmerken; deprivatie is geen toegangseffect. De toegang in het goedgekeurde huurkader heeft eveneens een null-schaal. Latere scoring moet het resterende toegangseffect en overlap tussen maatregelen expliciet houden. Deze kadertoets keurt geen toekomstige neveneffecten goed.
- H5.4 en H11.13, 18, 29, 32 en 34: de hoofdindeling, inkomensindeling en extra verhuurdersindeling zijn niet gewijzigd. Onbekende kwetsbaarheid blijft beschermd. De beperkingen voor sociale huurders en inwonende zoekenden zijn benoemd; er is geen nieuwe, schijnbaar sluitende indeling ingevoerd.
- H11.11-12, 16, 23 en 27-28, 35-36: de ongewijzigde deprivatiereeksen en hun breukvlag zijn bevestigd. Het nieuwe Aedes-voorbehoud is apart beoordeeld in punt 1. Er is geen nieuwe officiële prognose of verlenging van een prognose gebruikt.
- H11.2-10, 15, 37 en 40-46: pakketkeuze, maatregelkosten, dekking, incidentie, steelmans, blinde scoring, spiegelrun en robuustheid horen bij de vervolgfases. Daarover geeft dit kader geen goedkeuring. Er zijn geen beleidsscores berekend.

## Verbeterpunten, niet blokkerend

1. KL-WON-1304 bevat nog de oude mededeling dat de inwerkingtreding niet in de geopende bronnen is vastgesteld. Dat is achterhaald door de nieuwe WON-1352. De actuele bespreking bij `urgentieregeling` is wel correct; de vrijheid-indicator krijgt hierdoor geen verkeerde waarde of score. Trek de lacunetekst bij een herstel gelijk.
2. De vergelijking van 1.300 huishoudens met circa 130.567 personen in paragrafen 4.4 en 4.6 bewijst geen overlapgrens. Eenheden verschillen en H11.33 kijkt naar de kleinste populatie, niet de grootste. Het verschil tussen de gemeten kenmerken is de inhoudelijke reden dat hier geen identieke indicator is aangetoond; de verhouding van ongeveer 1% is daarvoor geen bewijs. De overlap blijft terecht onbekend in KL-WON-1310. Gebruik deze verhouding niet als overlapfactor in het sjabloon.
3. Houd bij publicatie de beperkte dekking prominent: een eventuele score meet niet de volledige dakloosheid, alle wachtenden of alle verhuurders. De toegevoegde samenvatting maakt dit al duidelijk. Het ontbreken van die gegevens is op zichzelf geen afkeurgrond.

## Technische controle

Gerichte Python-controle geslaagd: JSON leesbaar, 32 unieke bron-ID's, 67 volledige bronverwijzingen met bestaande ID, citaat en vindplaats; het kostensubdoel is inhoudelijk gelijk aan de versie vóór de herstelcommit. De vier nieuwe percentielen, regressie en beide horizonbanden zijn met assertions nagerekend. De twee EU-percentielsets zijn uit zelfstandig opgehaalde responsen opnieuw berekend. Een applicatiebuild is niet van toepassing op deze rapport- en statuswijziging.

## Verslag aan de hoofdagent

Oordeel: afgekeurd, subthema dakloosheid-sociale-huur, nieuwe versie, ronde 2.
Blokkerende punten: één, het vergelijkbaarheidsvoorbehoud bij de nieuwe Aedes-schaal is niet verwerkt volgens H11.36.
