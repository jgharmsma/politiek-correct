# Toets signalering Wonen en kaderaanvullingen, ronde 2

Datum: 2026-11-02. Toetser: Finn (Codex), onafhankelijk van de maker.

Oordeel signalering: **goedgekeurd**.
Oordeel woningbouw-aanbod, kaderversie 6: **goedgekeurd**.
Oordeel verduurzaming-woningvoorraad, kaderversie 2: **goedgekeurd**.
Oordeel dakloosheid-sociale-huur, kaderversie 3: **goedgekeurd**.
Blokkerende punten: **geen**.

## Reikwijdte en bewijs

Hertoets volgens pc-toetser v1.7, controle 11, methodiek v1.10 (4.2, 8.9, H11.20-28 en H11.47-51), bronarchitectuur en onderzoek/README. Alleen de drie blokkades uit `signalering.toets.md` en de wijzigingen daarvoor zijn inhoudelijk hertoetst. Nieuwe bevindingen elders zouden alleen bij integriteit blokkeren (H11.47a, H11.48). Inventarissen, scoringen, dossiers en pakketkeuzes zijn niet opnieuw beoordeeld.

De herstelwijzigingen zijn afgebakend met commit `fee09c4` tegen zijn ouder. De goedgekeurde voorgangers van de drie subthemakaders zijn daarmee vergeleken. Voor de kernankers zijn de afzonderlijke goedkeuringen in `woningbouw-aanbod/kader.toets-4.md` en `dakloosheid-sociale-huur/kader.toets-4.md` en de daadwerkelijke overname in `kader.json` versie 5 gecontroleerd. De ankerafweging zelf wordt niet opnieuw geopend.

Meegegeven bronscriptuitkomst: verwijzingen in orde, met netwerkfouten bij WON-1206, WON-1217, WON-1308, WON-1322, WON-1352 en WON-627 en een niet leesbare CBS-respons bij WON-1354. Alle zeven bronrecords bestonden al voor het signaleringherstel en zijn ongewijzigd. Het betreft dus geen nieuwe bronnen die volgens de opdracht nog handmatig moeten worden gecontroleerd. De vorige dakloosheidstoets bevestigt bovendien voor WON-1354 een lege rijselectie, geen nulmeting. De fouten bewijzen geen integriteitsschending; deze goedkeuring vervangt de bereikbaarheidseis bij publicatie niet.

De nieuwe kaderbronnen WON-628 en WON-1222 zijn tijdens deze toets zelf geopend. WON-1323 is een bestaande kaderverwijzing naar dezelfde WoON-publicatie. Ook Primos en de vier nieuw toegevoegde signaleringsbronnen WON-SIG-023 tot en met WON-SIG-026 zijn heropend. De webophaling van WoON mislukte door de bestandsgrootte; dezelfde geregistreerde URL is daarna rechtstreeks opgehaald met HTTP 200 en met `pdftotext -layout` in geheugen gelezen. Er zijn geen bronbestanden opgeslagen.

## Afhandeling van de drie eerdere blokkades

1. **Vocht en schimmel: opgelost.** P-24 heeft nu klasse `breed`, een representatieve WoON-meting en een bestaande koppeling naar `vocht-schimmel-klachten` in verduurzaming versie 2. Zelfgerapporteerde klachten worden onderscheiden van bouwkundige gebreken en gezondheidsschade. De Woonbond-meldingen zijn ondersteunend, geen bevolkingsprevalentie. De indicator dekt het bredere probleem; zware woondeprivatie met overbewoning en een inkomensgrens wordt er niet aan gelijkgesteld. Dat de aanvulling bij verduurzaming staat in plaats van bij dakloosheid is aanvaardbaar: de populatie en klacht zijn volledig benoemd en de koppeling bestaat.
2. **Ontbrekende koppelingen P-01, P-13 en P-26: opgelost.** De contextindicatoren `ervaren-achterstelling-wonen`, `niet-aangenaam-koel` en `geluidsoverlast-woning` bestaan in de genoemde subthemakaders. Hun richting en schaal zijn null; hun uitkomstdoelenlijst is leeg. De ontbrekende richtingbron, schaal en basislijn voor koelte en geluid zijn als kennislacune geregistreerd. Een enquête wordt nergens gebruikt om een scoringsrichting vast te stellen. Goedkeuring van de aanvullingen maakt deze koppelingen vastgesteld; voorafgaande samenvoeging in het themakader is geen extra eis voor deze gezamenlijke toets.
3. **Onvoltooide kernankers: opgelost.** De afzonderlijke ankertoetsen zijn goedgekeurd en `kader.json` versie 5 bevat beide goedgekeurde subthema's met `basis: anker`: woningtekort 0 tot 4,9 en dakloze mensen 0 tot 85,8 duizend. P-02 en P-14 beschrijven nu dat deze doelen meetellen, met het ankerlabel. De 2% bij woningtekort blijft een politieke markering. De eerdere uitsluiting wegens null-schalen is daarmee daadwerkelijk vervallen.

## Alle brede problemen hebben een echte koppeling

De telling is opnieuw uit JSON afgeleid: 28 records, 12 breed en 16 signaal. Alle onderstaande doelen bestaan. Context is een toegestane kaderkoppeling volgens 8.9; niet meetellen is geen ontbrekende koppeling.

| Probleem | Subthema en bestaand doel | Verwerking |
|---|---|---|
| P-01 | woningbouw-aanbod, `ervaren-achterstelling-wonen` | Nieuwe context, geen score. |
| P-02 | woningbouw-aanbod, `woningtekort` | Bestaand doel, goedgekeurde ankerschaal. |
| P-06 | dakloosheid-sociale-huur, `zoektijd-corporatie` | Bestaand doel zonder schaal; KL-WON-1302 en KL-WON-018 benoemen de toegangslacune. |
| P-07 | koopmarkt-starters, `prijs-inkomen` | Bestaand meetellend koopdoel; toelichting verwijst voor huur ook naar `overbelasting-huur-marktprijs` en KL-WON-018. Geen claim dat koop de hele vraag dekt. |
| P-10 | betaalbaarheid-huur, `overbelasting-lage-inkomens` | Bestaande meetellende verdelingsindicator. |
| P-11 | betaalbaarheid-huur, `overbelasting-huur-marktprijs` | Bestaand meetellend doel; huurtoeslagstatus wordt niet uit RENT_MKT afgeleid. |
| P-12 | verduurzaming-woningvoorraad, `warm-wonen-lage-inkomens` | Bestaande meetellende verdelingsindicator; de andere TNO-definitie blijft afzonderlijk. |
| P-13 | verduurzaming-woningvoorraad, `niet-aangenaam-koel` | Nieuwe context, KL-WON-1216. |
| P-14 | dakloosheid-sociale-huur, `dakloze-mensen` | Bestaand doel, goedgekeurde ankerschaal; populatiegrenzen blijven zichtbaar. |
| P-19 | woningbouw-aanbod, `woningtekort-regio` | Nieuwe regionale context, KL-WON-614; geen extra regioscore. |
| P-24 | verduurzaming-woningvoorraad, `vocht-schimmel-klachten` | Nieuwe context, KL-WON-1217. |
| P-26 | dakloosheid-sociale-huur, `geluidsoverlast-woning` | Nieuwe context voor alle WoON-bewoners, KL-WON-1315. |

De vier records met koppeling `geen` zijn P-09, P-17, P-23 en P-25, alle klasse `signaal`. Ze worden niet gebruikt als bewezen brede problemen. De zoektocht bevat de zes hoofdgroepen, de aanvullende verhuurdersgroep en zes stromingen. De aanvullingen voor huurders, verhuurders en institutionele bewoners maken de eerdere zoekbeperkingen concreter; een panel of inkomensbron wordt niet als representatieve woonmeting van een hele groep gepresenteerd.

## Kaderaanvullingen per subthema

**Woningbouw-aanbod versie 6.** Twee nieuwe contextindicatoren en twee nieuwe lacunes (KL-WON-613 en KL-WON-614). KL-WON-604 is alleen verduidelijkt: de kamerbrief is geen onafhankelijke tweede meting en geraakt bouwvolume is geen gemeten productie-uitval. De acht bestaande subdoelen zijn volledig identiek aan de goedgekeurde versie 5, inclusief schalen, richting en basislijn. Regionale tekorten krijgen geen extra gewicht. Een verhuiswens wordt niet gelijkgesteld aan onvrijwillig thuiswonen.

**Verduurzaming-woningvoorraad versie 2.** Twee nieuwe contextindicatoren en drie nieuwe lacunes (KL-WON-1216 tot en met KL-WON-1218). De zes bestaande subdoelen zijn volledig identiek aan de goedgekeurde voorganger. Warmte, koelte en vocht worden niet gelijkgesteld. Voor koelte ontbreekt terecht één landelijke huidige waarde; de bron geeft onderscheiden huur- en koopgroepen. Keuzebeperking bij een verduurzamingsplicht wordt onderscheiden van administratieve kosten.

**Dakloosheid-sociale-huur versie 3.** Eén nieuwe contextindicator en vier nieuwe lacunes (KL-WON-1313 tot en met KL-WON-1316). De negen bestaande subdoelen zijn volledig identiek aan de goedgekeurde versie 2. Geluid betreft alle bewoners in WoON, niet alleen sociale huurders of dakloze mensen. Ouderen, urgentieafwijzingen en toewijzingsaandelen en de ontbrekende representatieve meting voor institutionele bewoners zijn afzonderlijk als lacunes vastgelegd.

In alle drie kaders ontbreken wijzigingen aan bestaande groepen of andere topniveau-inhoud. De vijf toegevoegde indicatoren zijn uitsluitend `context`, met richting, schaal en alternatieve schaal null en zonder uitkomstdoellabels. De symmetrische set, bestaande toegang, richtingonderbouwingen, trends en horizonwaarden worden niet veranderd (4.2, H11.20-28). De contextaanvullingen geven geen extra score, bewijs voor maatregelwerking of dubbeltelling.

## Gecontroleerde claims en uitkomst

Onderstaande inhoudelijke steekproef betreft de herstelwijzigingen. S = [SCP Burgerperspectieven 2026 bericht 3](https://www.scp.nl/site/binaries/site-content/collections/documents/2026/10/27/burgerperspectieven-2026-bericht-3-ervaren-achterstelling-in-verschillende-maatschappelijke-domeinen/cob-burgerperspectieven-2026-bericht-3-thema-ervaren-achterstelling-in-verschillende-maatschappelijke-domeinen.pdf), WON-SIG-005/WON-628. W = [WoON 2024](https://www.rijksoverheid.nl/site/binaries/site-content/collections/documents/2025/04/10/kernpublicatie-woon-24/Tussen+wensen+en+wonen+Resultaten+van+het+WoonONderzoek+Nederland+2024.pdf), WON-SIG-007/WON-1222/WON-1323. A = [Primos 2026](https://zoek.officielebekendmakingen.nl/blg-1261338.pdf), WON-SIG-003/WON-602. Paginanummers zijn de rapportpaginering.

| Nr. | Claim | Vindplaats | Uitkomst |
|---|---|---|---|
| 1 | Ervaren achterstelling wonen: 30%. | S, p. 4 | Bevestigd; beleving, geen toewijzingscijfer. |
| 2 | Ervaren voordeel wonen: 20%. | S, p. 4 | Bevestigd; geen tweede score ingevoerd. |
| 3 | Meetmoment april 2026. | S, figuur 1 en verantwoording | Bevestigd; COB-LISS, bevolking 18+. |
| 4 | Regionaal tekort 2,4% Maastricht tot 6,4% Den Haag. | A, par. 3.5.3, p. 44 | Bevestigd; dezelfde tekortdefinitie. |
| 5 | Geen regio onder 2%; 19 van 31 boven 4%. | A, par. 3.5.3, p. 44 | Beide bevestigd. |
| 6 | Centraal productiepad versus 100.000-scenario. | A, par. 3.6.2, p. 51 | P-02 onderscheidt de paden correct. |
| 7 | Niet koel: kwart koop, bijna helft huur. | W, samenvatting p. 9 | Bevestigd; geen landelijk totaal afgeleid. |
| 8 | Bij huurders betreft dit circa 40-50%. | W, p. 65 en tabel figuur 5.5, p. 116 | Bevestigd; uitsplitsing naar woningtype blijft nodig. |
| 9 | Vocht/schimmel totaal 20%, eerder 15%. | W, figuur 5.6, p. 116 | Bevestigd voor 2024 en 2021. |
| 10 | Vocht/schimmel koop 14%, corporatiehuur 29%, private huur 31%. | W, p. 65 en 116 | Alle drie bevestigd; zelfrapportage. |
| 11 | Geluid: 7% veel, 26% een beetje, 66% geen. | W, tabel figuur 5.16, p. 119 | Bevestigd, bewoners; som 99 door afronding. |
| 12 | Gezondheid en zorg vaker verhuismotief bij ouderen. | W, p. 52 | Bevestigd; geen meting van onvervulde passende woonwensen. |
| 13 | Woonbond: kwart meldingen over schimmel, tweede helft 2024. | WON-SIG-023, [nieuwsbericht](https://www.woonbond.nl/nieuws/schimmel-blijkt-meest-gemelde-woonprobleem/) | Bevestigd; meldpunten en prevalentie onderscheiden. |
| 14 | Vastgoed Belang: hogere box-3-druk. | WON-SIG-024, [bericht 30 september 2026](https://www.vastgoedbelang.nl/actueel/nieuws/artikel.aspx?item=343) | 31,2% staat er; correct toegeschreven positie, geen rendementmeting. |
| 15 | MIND: 31/79 cliënten en 46/87 naasten vonden geen passende plek. | WON-SIG-025, [panelrapport](https://wijzijnmind.nl/media/8163/download/20241129%20Rapport%20toegang%20beschermd%20wonen.pdf?v=1), p. 3-4 | Bevestigd; ledenpanel, geen representatieve institutionele populatie. |
| 16 | CBS-longread gaat over particuliere huishoudens met inkomen. | WON-SIG-026, [eerste alinea](https://longreads.cbs.nl/dearbeidsmarktincijfers-2025/inkomen/) | Bevestigd; niet gebruikt als woonmeting van de restgroep. |

## Herstelpunten en verbeterpunten

Geen resterend herstelpunt binnen de drie blokkades en de kaderaanvullingen. De bestaande beperkingen van gegevens en eerder vastgelegde herstelpunten buiten deze wijziging blijven staan; dit rapport verklaart die niet opgelost.

Bij het samenvoegen door de hoofdagent moeten de goedgekeurde contextaanvullingen en lacunes in het themakader worden overgenomen en de conceptvermeldingen in de toelichtingen en Markdown worden bijgewerkt. Die vermeldingen beschrijven de toestand vóór deze toets. Dit is afhandeling van de goedkeuring, geen nieuwe toetsvoorwaarde. Deze opdracht staat alleen wijziging van dit verslag en de vier JSON-statusvelden toe.

Verbeterpunt: vermeld bij een latere presentatie van de SCP-indicator expliciet de populatie 18+ naast het meetmoment. Houd bij alle contextindicatoren zichtbaar dat zij niet meetellen en geen bewijs van maatregelwerking zijn.

## Technische controle en oplevering

Gerichte Python-controles: vier JSON-bestanden leesbaar; respectievelijk 107, 85, 63 en 86 complete bronverwijzingen, alle naar bestaande unieke bron-ID's in hun eigen register. Alle twaalf brede koppelingen opgelost naar een bestaand doel. De inhoudelijke vergelijking met `fee09c4^` bevestigt 23 volledig ongewijzigde bestaande subdoelen, vijf uitsluitend beschrijvende contextaanvullingen en negen nieuwe lacunes; alleen KL-WON-604 is tekstueel verduidelijkt. Bestaande bronrecords zijn ongewijzigd.

De eindvergelijking met HEAD is geslaagd: uitsluitend de vier topniveau-statusvelden en dit nieuwe rapport verschillen. De controles op JSON, schrijfbereik en het verboden leesteken slagen; `git diff --check` geeft geen fouten. Een applicatiebuild is niet van toepassing op deze toetsdocumentatie en statusvelden. Volgens de omgevingsnotitie worden geen git-schrijfacties uitgevoerd; de runner legt de vijf bestanden vast.

## Verslag aan de hoofdagent

Oordeel signalering: goedgekeurd; blokkerende punten: geen.
Oordeel woningbouw-aanbod versie 6: goedgekeurd; blokkerende punten: geen.
Oordeel verduurzaming-woningvoorraad versie 2: goedgekeurd; blokkerende punten: geen.
Oordeel dakloosheid-sociale-huur versie 3: goedgekeurd; blokkerende punten: geen.
