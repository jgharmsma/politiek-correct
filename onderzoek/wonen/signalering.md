# Signaleringscheck Wonen

Status: concept. Peildatum: 2026-11-02. Methodiek v1.9, paragraaf 8.9 en H11.51. Bronnen: `bronnen-signalering.json` (WON-SIG-001 tot en met WON-SIG-022). Het rekenmodel leest dit bestand niet. Signalen zijn geen bewijs voor het effect van een maatregel en bepalen geen schaal of richting.

## Conclusie

Van de 27 problemen zijn er 17 breed en 10 een signaal. Vier brede problemen vallen samen met een subdoel dat meetelt: de woonlasten van mensen onder 60% van de mediaan (29,9%), de woonlasten van huurders tegen marktprijs (39,5%), het niet warm kunnen houden van de woning in die lage-inkomensgroep (21,3%, naast een andere TNO-meting van 6% energiearmoede), en de hoge woningprijs als belangrijkste belemmering om een woning te vinden (gekoppeld aan de prijs-inkomenindex). Acht andere brede problemen staan wel in het kader, maar tellen niet mee omdat de schaal leeg is of de rol context of kennislacune is: het tekort van 4,6%, de productie onder 100.000, de doorlooptijd, de zoektijd naar een corporatiewoning, thuiswonende jongeren, dakloosheid, de regionale spreiding en stikstof en netcongestie. Vijf brede problemen hebben koppeling `geen`: ervaren achterstelling bij wonen (30%), lagere tevredenheid onder huurders, koelte in de woning, passende woningen voor ouderen, en geluidsoverlast. Die vijf vragen een kaderaanvulling of een kennislacune. De startpunten van de eigenaar over productie, tekort en de onrendabele top kloppen in de geopende bronnen, met één nuance: 2% in de loop van 2034 is het scenario van 100.000 woningen per jaar, niet de centrale Primos-prognose.

## Startpunten van de eigenaar

De lijst uit de algemene zoekopdracht is geen bron. Dit is wat de geopende stukken zeggen.

- Nieuwbouw 2025: CBS telt 69.189 nieuwbouwwoningen, 18.343 overige toevoegingen (splitsing, verbouw, functiewijziging) en een woningbouwsaldo van 79.910 (WON-SIG-001, WON-SIG-002). Primos noemt voor 2025 79.979 woningen in de eigen definitie, die nieuwbouw en productie anderszins samenneemt (WON-SIG-003). Beide liggen onder 100.000. De circa 69.000 is de CBS-nieuwbouw, niet de Primos-definitie waarmee het doel van 100.000 is geformuleerd.
- Tekort: 4,6% in 2026, 213.000 woningen om op 2% te komen (WON-SIG-003, WON-SIG-004).
- Evenwicht rond 2%: bij een gemiddelde productie van 100.000 per jaar in de loop van 2034 (WON-SIG-003, WON-SIG-004). De centrale prognose rekent met gemiddeld 89.400 woningen per jaar in de periode tot en met 2034. Die brengt het tekort niet in 2034 naar 2%.
- Onrendabele top: het IPO noemt meer dan 50% van de woningen, veelal 10.000 tot 35.000 euro per woning, en meer dan 1,6 miljard euro per jaar (WON-SIG-006). Dat is een signaal (P-04), gekoppeld aan KL-WON-609. Het telt niet mee.
- Raad van State: de nieuwspagina van 26 oktober 2026 is in deze run gelezen. De Afdeling advisering schrijft dat de complexe betaalbaarheidseisen in het ontwerpbesluit de uitvoerbaarheid niet ten goede komen, en adviseert het besluit niet te nemen tenzij het is aangepast. De site geeft het bronscript HTTP 403 (Cloudflare). Daarom staat er geen bron-id. De doorlooptijd en de ambtelijke capaciteit staan wel in het register (P-05) en tellen niet mee.
- Schaarste sociale huur: 28 maanden actieve zoektijd naar een corporatiewoning in de lopende tekst, 29 maanden in de figuurkop, 9 maanden naar een private huurwoning (WON-SIG-007, P-06). Het subdoel telt niet mee. Een schone zin over het aandeel middenhuur is in de tweekolomslayout niet als citaat gehaald.

## Brede problemen die meetellen

| Id | Probleem | Koppeling | Telt mee |
|---|---|---|---|
| P-07 | Hoge prijs als belangrijkste belemmering om een woning te vinden | `prijs-inkomen` | ja |
| P-10 | 29,9% woonlastenoverbelasting onder 60% mediaan | `overbelasting-lage-inkomens` | ja |
| P-11 | 39,5% bij huur tegen marktprijs | `overbelasting-huur-marktprijs` | ja |
| P-12 | 21,3% kan de woning niet warm houden; TNO: 6% energiearmoede | `warm-wonen-lage-inkomens` | ja, alleen de Eurostat-cel |

P-11 is niet vastgesteld als de vrije sector (KL-WON-003). P-10 is niet het eerste kwintiel (KL-WON-020). P-12: de TNO-definitie van 6% van alle huishoudens, met de grootste tekorten in slechte woningen en koopwoningen, zit niet in het subdoel. TNO noemt de cijfers voor 2025 voorlopig.

## Brede problemen die het kader noemt en die niet meetellen

| Id | Probleem | Koppeling | Waarom het niet meetelt |
|---|---|---|---|
| P-02 | Tekort 4,6%; 2% in 2034 alleen bij 100.000 per jaar | `woningtekort` | schaal null |
| P-03 | Productie onder 100.000 | `woningproductie` | context, middel, schaal null |
| P-05 | 10 jaar tot oplevering, 27 maanden na de vergunning, ambtelijke capaciteit | `doorlooptijd-woningbouw` | context, schaal null |
| P-06 | 28 maanden zoeken naar een corporatiewoning, 9 naar private huur | `zoektijd-corporatie` | schaal null |
| P-08 | 60% van de thuiswonende jongeren wil een zelfstandige woning | `KL-WON-019` | geen eigen groep; toegang-huurwoning telt niet mee |
| P-14 | 33 duizend dakloze mensen van 18 tot 65 jaar | `dakloze-mensen` | schaal null |
| P-19 | Tekort van 2,4% in Maastricht tot 6,4% in Den Haag; krimp alleen in Maastricht | `woningtekort` | het landelijke subdoel telt niet mee en verbergt de spreiding |
| P-22 | Stikstof en netcongestie, meer dan 30% van de bouw geraakt door het net | `woningproductie` | context, schaal null |

P-04, de onrendabele top, is een signaal bij dezelfde lacune (KL-WON-609) en telt evenmin mee. P-15 en P-21 hangen aan `urgentieregeling` (context). P-16 hangt aan `huisuitzettingen-corporaties` (schaal null). P-20 hangt aan de groep `particuliere-verhuurders`. P-27 hangt aan `administratieve-lasten-verduurzaming` (schaal null).

## Brede problemen met koppeling geen

Dit zijn materiële gaten als de toetser ze als breed gedragen erkent (H11.47b, 8.9). Voorstel per probleem, zonder de scores te wijzigen:

1. **P-01, ervaren achterstelling.** Voeg een context-indicator toe: aandeel dat zich bij wonen achtergesteld voelt, bron het SCP Continu Onderzoek Burgerperspectieven (30% in 2026). Geen rol doel. De vraag wie achtergesteld is, is politiek geladen. Het woningtekort dekt deze beleving niet.
2. **P-09, tevredenheid.** Kennislacune: WoON meet 84% (zeer) tevreden, 93% bij eigenaar-bewoners en ongeveer twee derde bij huurders, maar het kader heeft geen subdoel en geen reeks die een schaal haalt. Rol context zodra een reeks er is.
3. **P-13, koelen.** Kennislacune: bijna de helft van de huurders kan de woning volgens WoON niet aangenaam koelen. `warm-wonen-lage-inkomens` meet warmte, niet hitte.
4. **P-18, ouderen.** Kennislacune: aandeel oudere huishoudens zonder een woning die zij passend noemen. De 43% groei van 75-plussers en de opgave van 290.000 woningen zijn een demografische raming en een beleidsgetal, geen meting van dat aandeel.
5. **P-26, geluidsoverlast.** Kennislacune op basis van WoON-figuur 5.16 (rij geluid: 7% veel, 26% een beetje, 66% geen). Nog geen meetellend doel: de afweging met andere belangen is niet vastgelegd.

## Signalen

Tien signalen: onrendabele top (P-04), urgentie in één ombudsmancasus (P-15), ongeveer 1.300 huisuitzettingen (P-16), meer bouwkundige onderzoeken bij de Huurcommissie (P-17), rendement van verhuurders (P-20), voorrang van statushouders als wat partijen en sommige respondenten noemen (P-21, geen toewijzingscijfer), leegstand door speculatie (P-23), schimmel als programmapunt (P-24), niet-ingeschreven arbeidsmigranten (P-25), en geen nieuwe verduurzamingsplicht voor eigenaren (P-27). Een signaal zonder koppeling is een verbeterpunt, geen materiële fout. P-17, P-23, P-24 en P-25 hebben koppeling `geen`. Voor P-25 is een kennislacune redelijk zodra de CBS-Migrantenmonitor zelf is geopend: Primos noemt 273.400 niet-ingeschreven arbeidsmigranten en zegt tegelijk dat woningdelen het tekort kan overschatten.

## Dunne opbrengst

- **Institutioneel.** Geen enquête onder bewoners van instellingen. De ombudsmancasus gaat over een eigenaar die zijn huis dreigt te verliezen, niet over een instelling. Primos noemt uitstroom uit instellingen alleen als mogelijke onderschatting van de vraag.
- **Overig-particulier.** Geen meting van deze restgroep. P-25 raakt mensen die niet in de BRP staan en dus niet in deze groep vallen.
- **Particuliere verhuurders.** Alleen de VVD. Vastgoed Belang is niet geopend: na de eerste SearXNG-ronde gaven de zoekmachines geen treffers meer (DuckDuckGo-captcha, andere engines opgeschort).
- **Woonfraude.** Geen rapport van een toezichthouder of de Huurcommissie over fraude. De PVV noemt illegale onderverhuur. Dat is niet als apart probleem gezet, omdat er geen tweede brontype en geen meting is.
- **Christendemocratisch en sociaal-liberaal** leverden wel teksten (CDA over het dorp, D66 over jongeren en ouderen), maar geen aparte meting naast Primos en WoON.
- **Middenhuur als voorraadcijfer** is in WoON zichtbaar, maar de zin is in de tweekolomslayout niet als citaat gebruikt.

## Wat de zoektocht verder liet zien

De lokale SearXNG leverde de eerste officiële URL's (Primos, kamerbrief, SCP, Huurcommissie, WoON, TNO, Raad van State). Daarna blokkeerden de zoekmachines. Verdere stukken zijn rechtstreeks geopend: CBS, Eurostat, IPO, partijprogramma's via het documentatiecentrum van de Rijksuniversiteit Groningen, Aedes en de Nationale ombudsman. Elke bron in het register is in deze run geopend. Partijteksten zijn standpunten, geen feiten. Waar een pdf twee kolommen heeft, is alleen een aaneengesloten fragment geciteerd.
