# Herkomst publiekstekst dakloosheid-sociale-huur

Bijgewerkt op 2026-11-10 bij de berekening `resultaat.json` (`berekend` 2026-11-10T20:53:55Z, methodiek 1.14), `dossier.json` versie 5 en `dossier.toets-4.md`. De tekst van 3 november is bijgewerkt, niet van nul herschreven. Afkortingen: R = `resultaat.json`, D = `dossier.json`, I = `inventaris.json`, IJ = `ijkpunt.json`, K = `../kader.json`, T4 = `dossier.toets-4.md`, P = `lib/data/publicatie/wonen-dakloosheid-sociale-huur.json`. Partijnamen staan niet in de tekst. De sleutels `m-voorrang-daklozen-sp`, `m-briefadres-volt` en `m-terugkeer-cda` zijn maatregel-id's uit de data.

## Ongewijzigd uit de versie van 3 november

`vraag`, `situatie`, `watWeMeten[1]`, `watMensenErvaren` (P-14, P-06, P-16, P-26, P-28), `m-briefadres-volt`, `m-terugkeer-cda`, `m-bw-integratie` en de eerste zes zinnen van `watHetKabinetDoet[0]` zijn gelijk gebleven. Herkomst zoals in de eerdere versie: K (`dakloze-mensen`, `zware-woondeprivatie-*`, `KL-WON-1301`, `KL-WON-1306`), `signalering.json`, D `m-dumo-opvang` (385,057 miljoen), `m-nad-55`, `m-eu-opvang-13`, `m-taakstelling` (-396, 12.105 maal 33.400 min 8, I toelichting) en I `huidigBeleid.omschrijving` (geen algeheel verbod op uitzettingen, 20 miljoen vroegsignalering).

## Het getal 639 (herstelpunt 5)

Herleidbaar. IJ `m-fi-huurcontract.bronnen` WON-IJK4-009 (Trimbos, Housing First onderzoek, par. 2.10.1): "Van 639 deelnemers woont bijna driekwart (73%) nog in dezelfde eerste HF woning" en "Een meerderheid (83%) ... niet meer dakloos geweest". Bron staat in `bronnen-ijkpunt.json`. Het blijft in `zekerheid[2]`, nu als bewijs voor Housing First als uitgangspunt van de voorrang (D `m-voorrang-daklozen-sp.instrument`). De tekst zegt dat het deelnemers aan projecten zijn en geen landelijke doorrekening. De ijkpunt-regel zelf hoort bij `m-fi-huurcontract`, dat niet meer in het voorstel zit.

## Wat is gewijzigd en waarom

- **kernzin.** Voorstel: R `voorstel.toegevoegd` (voorrang, briefadres, hospita, ambulant, terugkeer), `geschrapt` (dumo, urgentie-wet, vroegsignalering), `afgebouwd` (dumo, 10 jaar). Groepen: R `breedte.perGroep`. Zwak bewijs: R `bewijs`. Niet stevig: R `robuust` false.
- **watWeMeten[0], toegevoegd.** Gemiddeld ongeveer 46 duizend: P `subdoelen[dakloze-mensen].waardeHuidigBeleid` 45,68 (de pagina toont dit als midden van de berekening; "gemiddeld over 2030 en 2035" is de horizon uit methodiek H9.7). Basislijn geen verandering, drie metingen, band tot 61,8 en 85,8: K `dakloze-mensen.basislijn`.
- **watWeMeten[2].** CBS telt nachtopvang als dakloos: D scoring `m-dumo-opvang` toelichting (run 1 tot 3 en S, "Noodopvang telt het CBS mee", "Nachtopvang en korte crisisopvang blijven in de CBS-telling"). Langdurig verblijf in de opvang telt niet: K `KL-WON-1301`. "Uitzettingen, zoektijd en papierwerk tellen niet mee": K subdoelen `huisuitzettingen-corporaties`, `zoektijd-corporatie`, `administratieve-lasten-urgentie`, schaal null en geen waarde (`KL-WON-1302`, `KL-WON-1310`, `KL-WON-1304`). Corporatievoorraad, urgentieregeling, geluid: rol context.
- **watHetKabinetDoet[0].** Tien regio's, ongeveer 2 miljoen: D `m-wlz-pilots.kosten` 2, geschat.
- **watHetKabinetDoet[1].** Beheer 7 miljoen, 12.000 woningen: D `m-voorrang-tot-flex.kosten` 7 (geschat) en I toelichting (12.000 maal 600 euro). De oude zin "kosten onbekend, regel blijft" is vervallen: de kosten zijn nu geschat. De zin "Dit voorstel haalt die plicht weg" staat bij `maatregelen`.

## maatregelen

Alle bedragen: D `kosten` (waarde, laag, hoog), afgerond. Effecten op het aantal dakloze mensen: D scoring runs 1 tot 3, subdoel `dakloze-mensen`, `2030` en `2035` (duizend personen); bereik is de laagste tot hoogste waarde over de zes cijfers, afgerond.

- **m-voorrang-daklozen-sp.** Instrument, doelgroep, Housing First: D `instrument`. Effect 6,6 tot 13,1 duizend, afgerond 7 tot 13. Andere zoekenden wachten langer: D groepseffecten huur-met-huurtoeslag en huur-zonder-huurtoeslag min in alle runs, neveneffect D4. Vervangt de verplichte regeling, samen niet in een pakket: D `conflicteertMet` (urgentie-wet, urgentie-volt, urgentie-pvdd) en I "Besluit hoofdagent na het herstel". Kosten -49,2 (-437,88 tot 462,48): D `kosten`. 8.200 personen: D `kostenAfhankelijkVan.reden` en I toelichting. Alleen geschat.
- **m-delen-hospita.** Instrument en 2 uur per week: D `instrument.omvang`. Effect 0,96 tot 1,7 duizend, afgerond 1 tot 2. Kosten -9,7 (-124,6 tot 41,6), 2.000 kamers: D `kosten`, I toelichting.
- **m-no-ambulant.** Instrument: D `instrument`. Effect 1,15 tot 4,8 duizend, afgerond 1 tot 5. Andere woningzoekenden: D groepseffect huur-met-huurtoeslag min in run 2 en 3. Kosten +12,15 (-160,2 tot 169,2), 3.000 personen: D `kosten`, I toelichting.
- **m-dumo-opvang.** 385 miljoen, gemeenten en opvanggebruikers: D `instrument`. Afbouw tien jaar en reden (gebouwen, personeel, meerjarige contracten): D `afbouw.reden`, R `voorstel.afgebouwd`. Klein tot middel, richting onzeker: D scoring dakloze-mensen (run 1, 3, S klein; run 2 middel; `richtingOnzeker` true). "Ongeveer 2 tot 4 duizend": klein is 2 procent en middel 5 procent van de schaal 85,8 (1,72 en 4,29 duizend; zie scoringstoelichting urgentie run 1 en I toelichting voorrang). Winst vooral uit lagere kosten: T4 beoordeling 2(a). Geen getal uit die herberekening in de tekst.
- **m-urgentie-wet.** Instrument en 1 januari 2028: D `instrument`. Vervangen door bredere voorrang: zie hierboven. 6 miljoen (3 tot 12) alleen extra beoordeling, wet zelf bij woningbouw (`m-wet-regie`): D `kosten`, I toelichting.
- **m-vroegsignalering.** Instrument en 20 miljoen: D `instrument`, `kosten` (bron). Effect onder drempel 0,858 duizend: D scoring dakloze-mensen, waarde 0 in run 1 tot 3. Kostengedreven, niet "werkt niet": T4 beoordeling 2(a). Helpt huurders: D groepseffect huur-met en huur-zonder toeslag plus in run 1 tot 3.
- **m-bw-integratie** en **m-wlz-pilots:** D `instrument`, R `buitenBeoordeling`. Wlz: D `doelBuitenSubthema.reden`.

## afwijking

- **m-urgentie-wet:** IJ `m-urgentie-wet` (nee): 16 procent, een systeem met meer aanvragen, IBO beleidsvrijheid, geen bron beveelt intrekken aan, advies meet effect op dakloosheid of wachttijd niet. De oude uitleg dat alleen gezinnen telden is vervallen: D scoring runs 1 tot 3 noemen nu het volle effect tegenover geen wettelijke voorrang.
- **m-terugkeer-cda (gemengd):** IJ `m-terugkeer-cda.toelichting`: plan van aanpak EU-burgers september 2022, 4.500 terugkeerders sinds 2012, Aanjaagteam 30 oktober 2020, geen effectraming. Nieuw ten opzichte van 3 november, op aanbeveling van publiek.toets-2 verbeterpunt 2.
- Voor de andere maatregelen is geen `afwijking`-regel gemaakt: de pagina zet die onder "Waar we anders uitkomen", en "nog niet vergeleken" past daar niet. De totstandkoming en `zekerheid[0]` zeggen dat het ijkpunt (R peildatum 2026-11-02, status concept) de nieuwe maatregelen niet bevat. IJ covert voorrang, hospita, ambulant, dumo en vroegsignalering niet.

## wieMerktIets

Aantallen: P `groepen`. Richting: R `breedte.perGroep`: dak +2, huur met toeslag -2, huur zonder -2, institutioneel -1, eigenaar 0, overig 0. Verhuurders (extraGroepen) netto 0 bij alle wijzigingen. Redenen per groep zijn nagerekend als mediaan per maatregel over de drie normale runs, met omgekeerd teken bij schrappen:
- Huur met toeslag -2: voorrang -1, ambulant -1, vroegsignalering geschrapt -1 (plus in alle runs), urgentie-wet geschrapt +1, hospita 0.
- Huur zonder toeslag -2: voorrang -1, vroegsignalering geschrapt -1.
- Institutioneel -1: dumo geschrapt -1, urgentie-wet geschrapt -1, voorrang +1.
- Dak: voorrang ++, briefadres, hospita, ambulant, terugkeer elk +1, dumo en urgentie geschrapt elk -1, som 4 begrensd op 2. Bewoners van instellingen en dakloze mensen zijn kwetsbaar (P `groepen.kwetsbaar` true), huurders niet.
- Beschrijving "wachten langer": D groepseffecttoelichting voorrang en ambulant.
- Geen eigen dekking: D `dekking.eigen` false bij voorrang, briefadres, hospita, ambulant, terugkeer.

## kosten

- Bedragen en banden: D `kosten`. Briefadres begrotingseffect 25 (6 tot 100), 1.000 extra rechthebbenden maal 16.818 euro: D `budgettair`, I `budgettair.toelichting`, overdracht telt niet in de kosten. 20 en 385 miljoen: D `kosten` bij vroegsignalering en dumo (bron).
- 20.100 euro is een aanname: I bron WON-V112-DAK-003 (MKBA Wonen eerst, prijspeil maart 2022, "ongeveer 20.100 euro") en de zin "baten minder hoog uitvallen wanneer de aanpak wordt toegepast bij een populatie met minder (complexe)". Volledig bij voorrang, de helft bij hospita en ambulant: D `kostenAfhankelijkVan.reden`. Alleen zolang dumo bestaat, naar rato bij afbouw: D `kostenAfhankelijkVan`, T4 punt 1. Ongeveer 115 miljoen is een optelling: D `m-voorrang-daklozen-sp.kosten.waarde` -49,2 plus `kostenAfhankelijkVan.mlnPerJaar` -164,82 weggelaten, dus -49,2 + 164,82 = 115,62, afgerond 115.
- 8,6, 1,9 en 3,5 punten: R `uitsplitsing`. 38 en 46 duizend: P `waardeVoorstel` 38,45 en `waardeHuidigBeleid` 45,68.
- Beschermd wonen en woonzorgproeven tellen niet mee: R `buitenBeoordeling`.

## zekerheid

- Voorlopig: K `KL-WON-1301`. Ijkpunt concept: IJ `status`.
- Stevige richting, wisselend pakket: R `gevoeligheid` (alle `beter` true; overlap 0,7, 0,45, 1 en 1; `robuust` false door overlap 0,45 onder 0,5, H11.43), T4 beoordeling 2(b). Variant schaal P25-P75 houdt dumo en voegt `m-skaev-ja21` toe.
- Zwak bewijs: R `bewijs` (aandeel 0, label zwak). 639, 83 en 73 procent: zie boven.
- Opvanguitkering: de tekst is kwalitatief (vooral lagere kosten, effect klein en onzeker, CBS telt nachtopvang als dakloos). Basis: D scoring `m-dumo-opvang` (klein of middel, `richtingOnzeker` true) en T4 beoordeling 2(a). Op besluit van de hoofdagent staan de getallen uit de herberekening in T4 (0,6 punt, 13 euro, 14,7 punten) niet in de publiekstekst. "Hangt vrijwel alleen aan de besparing van 385 miljoen": D `m-dumo-opvang.kosten` 385 (bron) en T4.
- Vroegsignalering en Skaeve Huse: D scoring dakloze-mensen (vroegsignalering 0, skaeve 0 of 0,935 duizend in 2035 in run 2), T4 herstelpunt 3. Bijna gelijk: R `kandidaten` (voorzichtig 10,857 met Skaeve Huse, 10,872 gekozen).
- Bedragen aangenomen: alle D `kostenStatus` geschat. 186 tot 804: D `m-taakstelling.kosten`.
- Bijeffecten: D `checks.vrijheidRegeldruk` (voorrang -1; urgentie-wet en vroegsignalering -1, dus plus bij schrappen; briefadres +1), `checks.houdbaarheid` (dumo -1 in run 1 en 2, plus bij schrappen), `neveneffecten` D2 gezondheid (voorrang, dumo plus; dumo schrappen dus min) en D4 wachttijd (voorrang min). De componenten van 3,5 zijn niet per post nagerekend.

## totstandkoming

Status: D, I en K `status` goedgekeurd. Herstelronde dubbele telling: T4 ("Oude blokkerende punten" 1). Drie normale runs en een spiegelrun: D `scoringen[].run.soort`. Ijkpunt niet getoetst: IJ `status` concept, peildatum 2026-11-02.

## Aanpassingen na publiek.toets-3

- `situatie`: kabinet wil dakloosheid in 2030 beëindigen, Kamerbrief noemt nul: K `KL-WON-1301`, `dakloze-mensen.politiekDoel`.
- `watWeMeten[0]`: basislijn in gewone woorden: K `dakloze-mensen.basislijn` (methode: midden is geen verandering, drie metingen).
- `kernzin`: bewoners van instellingen toegevoegd (R `breedte.perGroep` institutioneel -1) en de kostenreden bij de opvanguitkering.
- `kosten[3]`: punten uitgelegd en niet-optelbaarheid van maatregeleffecten: overlap in D (`overlapMet`) en dumo-schrapping die de andere kant op werkt (D `kostenAfhankelijkVan`, scoring dumo).
- `wieMerktIets` gesplitst; dekking: D `dekking.eigen` false, afhankelijkheid: D `kostenAfhankelijkVan`. "Iedereen valt in één groep": P `groepen` is een indeling.
- Zinnen ingekort; "rekenvarianten" in plaats van "gevoeligheidsvarianten".
