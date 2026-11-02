# Toets woningbouw en aanbod, kaderversie 5

Datum: 2026-11-02. Toetser: Finn (Codex), onafhankelijk van de maker.

Oordeel: **goedgekeurd**.

Blokkerende punten: **geen**.

## Reikwijdte

Beperkte toets volgens methodiek v1.9, 4.2 en H11.47-50, en pc-toetser v1.7. Getoetst: `kader-subthema.json` en `kader-subthema.md`, uitsluitend de herziening van `woningtekort` naar een ankerschaal, KL-WON-601 en de gevolgen van die wijziging elders. De wijziging is afgebakend met `git log` en de diff van commit `354e790` tegen zijn ouder. De eerdere goedkeuring wordt buiten deze wijziging niet heropend. Inventaris, sjablonen, scoringen en dossier zijn niet getoetst of gewijzigd.

Het meegegeven bronscriptresultaat meldt alle verwijzingen in orde, behalve een time-out bij WON-619 (Grondwet artikel 22). Dat is een ongewijzigde bron uit de eerder goedgekeurde versie. De time-out is geen vastgestelde integriteitsfout en blokkeert deze beperkte toets niet. Dit rapport heft de broncontrole bij publicatie niet op.

## Afweging bij het nulanker

De natuurlijke ondergrens uit H11.50 kan hier worden toegepast. Het betreft het gemeten kwantitatieve tekort; prijs en kwaliteit blijven buiten die uitspraak. ABF beschrijft bij circa 0% theoretische beschikbaarheid voor iedere woningzoekende, met behoud van frictieleegstand. Dezelfde evaluatie behandelt 2% als politiek gekozen streefwaarde zonder wetenschappelijke onderbouwing. [WON-626, conclusies, p. 14](https://zoek.officielebekendmakingen.nl/blg-1152302.pdf).

Daarmee is niet aangetoond dat nul tekort maatschappelijk in alle opzichten optimaal is. Beide ABF-rapporten noemen mogelijke leegstand, verkoop- en verhuurproblemen en waardedaling bij complete ontspanning. Die waarschuwing is in kader en kennislacune zichtbaar. Ik lees dit als een voorwaardelijk risico op andere uitkomsten, niet als vaststelling dat het gemeten tekort rond nul zelf problematisch is. Daarom activeert deze passage de uitzondering van H11.50 niet. Dit is een toetsinterpretatie, geen extra conclusie van ABF. [WON-626, par. 3.5, p. 41-42](https://zoek.officielebekendmakingen.nl/blg-1152302.pdf), [WON-602, par. 3.5.2, p. 43-44](https://zoek.officielebekendmakingen.nl/blg-1261338.pdf).

## Gecontroleerde claims en regels

De drie primaire bronnen hieronder zijn tijdens deze toets zelf opgehaald. Paginanummers verwijzen naar de rapportpaginering.

| Nr. | Claim of controle | Bron of regel | Resultaat |
|---|---|---|---|
| 1 | Circa 0% betekent theoretisch direct een woning, afgezien van prijs en kwaliteit. | WON-626, p. 14 | Gedragen; het voorbehoud staat in de vindplaats van het anker. |
| 2 | Bij circa 0% blijft frictieleegstand beschikbaar; definitie: korter dan een jaar. | WON-626, p. 14 | Gedragen; nul tekort wordt niet verward met nul leegstand. |
| 3 | Beschikbare frictieleegstand: 150.000 woningen, 1,9%, per 1-1-2023. | WON-626, par. 3.3.2, p. 39 | Getal, populatie en datum kloppen. Dit is geen tekortanker. |
| 4 | De methode werkt niet expliciet met een benodigde woningreserve; de jaargrens volgt uit de beschikbare energiegegevens. | WON-626, aanbeveling 3, p. 16 | Gedragen. |
| 5 | Het streven naar 1,5% of 2% is politiek en niet wetenschappelijk onderbouwd. | WON-626, p. 14 | Gedragen; 2% wordt niet als wetenschappelijk optimum gebruikt. |
| 6 | Bij 2% wordt normale spanning verwacht. | WON-626, p. 14 en 42 | Gedragen; beschrijvend niveau blijft een markering. |
| 7 | Complete ontspanning kan negatieve gevolgen hebben. | WON-626, p. 41-42; WON-602, p. 43-44 | Risico correct vermeld; afweging over H11.50 hierboven. |
| 8 | Hoogste waarde in tabel 3.2 is 4,9% in 2024. | WON-602, p. 44 | Alle negen percentages nagegaan; maximum klopt. |
| 9 | De bron publiceert 2018-2026 naast elkaar, met meetwijzigingen in de voetnoot. | WON-602, tabel 3.2, p. 44 | H11.50 laat deze reeks toe als bron voor het slechtste anker. Het is geen Nederlandse percentielschaal. |
| 10 | Actuele waarde: 4,6% in 2026; basislijn-bovenkant: 4,6. | WON-602, p. 43-44; JSON-basislijn | Actuele waarde klopt; 4,9 is hoger dan beide ingevulde bovengrenzen. Die bovengrenzen zijn niet als gepubliceerde ABF-band aangemerkt. |
| 11 | Basislijn 2030 = 3,8 en 2035 = 2,9 volgt uit interpolatie. | WON-602, p. 44-45; toelichting | Uit 2026: 4,6, 2031: 3,6 en 2041: 1,9 volgt 3,8 en afgerond 2,9. Geen verwisseling met het 100.000-scenario. |
| 12 | 2% in 2034 vereist gemiddeld 100.000 woningen per jaar; het centrale pad bereikt 2% in 2039. | WON-602, par. 3.6, p. 51 | Beide paden correct onderscheiden. |
| 13 | Politieke markering blijft 2%; woondealregio en landelijk cijfer zijn onderscheiden. | [WON-601, Kamerstuk 32847 nr. 1493](https://zoek.officielebekendmakingen.nl/kst-32847-1493.html) | Gedragen; het voorwaardelijke landelijke scenario wordt niet als regionale meting gebruikt. |
| 14 | `basis: anker`, p10 = 0, p90 = 4,9; alternatief 1,225 en 3,675. | H11.50 en README | Juist: bij lager-beter hoort het optimum bij p10; een kwart van 4,9 is 1,225. De basislijn heeft bovendien een band. |
| 15 | KL-WON-601 en toelichting melden de beperkingen en het ankerlabel. | 4.2, H11.50 | Geen EU-vergelijking of statistische percentielen gesuggereerd; label aanwezig. Eén tekstueel herstelpunt hieronder. |
| 16 | De wijziging veroorzaakt elders geen nieuwe kaderfout. | Structurele JSON-diff en Markdown-diff | Andere subdoelen en hun schalen zijn ongewijzigd. KL-WON-611 en de toelichting tellen het tekort nu consequent mee. Drie meetellende subdoelen voldoen aan H11.38; tekort/toegang en overbewoning meten verschillende kenmerken. |

WON-602 is [Primos-prognose 2026](https://zoek.officielebekendmakingen.nl/blg-1261338.pdf); WON-626 is [Evaluatie woningtekort](https://zoek.officielebekendmakingen.nl/blg-1152302.pdf).

## Herstelpunten

1. `kader-subthema.json`, `kennislacunes[id=KL-WON-601].benodigdeData`: de tekst vraagt voor toepassing van de uitzondering zowel een bron die nul problematisch noemt als een vastgelegd laagste onproblematisch percentage. H11.50 stelt die tweede voorwaarde niet. Maak duidelijk dat een dragende bron over problemen nabij nul al aanleiding is om het nulanker te herzien, ook als een vervangend optimum nog ontbreekt. Dit blokkeert nu niet: in deze toets is die uitzondering niet vastgesteld, en de extra tekstvoorwaarde verandert de huidige ankers niet. De maker verwerkt dit volgens H11.48, zonder nieuwe toetsronde.

## Verbeterpunten, niet blokkerend

- Controleer bij de volgende scoring en dossiertoets dat toegangseffecten die nu via `woningtekort` meetellen niet daarnaast nogmaals als neveneffect worden geboekt (H11.6). De goedkeuring van dit kader is geen goedkeuring van bestaande scoringen of een nieuwe pakketuitkomst.
- Houd de genoemde risico's van marktontspanning zichtbaar bij maatregelen die het tekort sterk verlagen. Het nulanker zegt niets over het ontbreken van andere maatschappelijke nadelen.

## Vastlegging

Alleen `status` in `kader-subthema.json` is gewijzigd naar `goedgekeurd`; herstel van inhoud blijft bij de maker. Het voorliggende Markdown-bestand beschrijft nog de ingediende conceptstatus. JSON-structuur, bron-ID's, ankerberekening, wijzigingsscope en ongewijzigde overige kaderinhoud zijn gericht gecontroleerd. Geen applicatiecode gewijzigd; een applicatiebuild is voor deze toets niet relevant.

Aan de hoofdagent: kaderversie 5 is goedgekeurd, zonder blokkerende punten en met één herstelpunt voor de formulering van KL-WON-601.
