# Dossiertoets dakloosheid-sociale-huur, ronde 4 (gerichte hertoets)

Datum: 2026-11-10. Toetser: pc-toetser. Kader: methodiek v1.14 (H11.60 kostenAfhankelijkVan, 6.2 regel 2 verplichtDoor), pc-toetser Reikwijdte voor hertoetsen (H11.48). Getoetst: `dossier.json` (versie 5), `resultaat.json` (berekend 2026-11-10, methodiek 1.14, geen mengvorm), `inventaris.json`, `scoring-*.json`, `dossier.toets-3.md`. Voorcheck (`scripts/voorcheck.py`): 0 fouten, 3 signalen (beoordeeld onder "Voorcheck").

## Oordeel: **goedgekeurd met herstelpunten**

Beide blokkerende punten uit ronde 3 zijn opgelost. De opvangbesparing wordt nu alleen geteld naar rato van de aanwezigheid van `m-dumo-opvang` in het pakket, en de voorrangs- en quotummaatregelen dragen hun begeleidingskosten. Er zijn geen nieuwe blokkerende bevindingen. Wel moet de publieke tekst de gevoeligheid melden (zie herstelpunt 1).

## Oude blokkerende punten

1. **Dubbele telling opvangbesparing: OPGELOST.** `dossier.json` zet bij `m-fr-chez-soi` (-40,2), `m-housing-first` (-40,2), `m-fi-huurcontract`, `m-delen-hospita` (-20,1), `m-skaev-ja21` (-10,05), `m-no-ambulant`, `m-tijdelijk-volt`, `m-uitstroom-garantie`, `m-quotum-daklozen` (-86,43) en `m-voorrang-daklozen-sp` (-164,82) een `kostenAfhankelijkVan: m-dumo-opvang` met reden. `lib/rekenmodel/subthema.ts` (`totaalKosten`, r. 384 tot 394) telt die post terug naar rato van `1 - aanwezigheid(m-dumo-opvang)`, bij afbouw dus naar het deel dat nog niet is afgebouwd. Bij het schrappen van de uitkering valt de afhankelijke besparing weg, zodat dezelfde opvangplaatsen niet tweemaal tellen. Ik heb de rekenkundige koppeling gecontroleerd: voorrang-sp -49,2 = 8.200 x 14,1 min 164,82; quotum -12,12 = 4.300 x 14,1 + 13,68 uitvoering min 86,43. Skaeve Huse boekt alleen de 20.100 euro die aan de opvanguitkering hangt (rest is ggz, beschermd wonen, detentie), zoals ik in ronde 3 vroeg. Gevolg in `resultaat.json`: kostenPerHuishouden P50 -18 (was -33), achterstand P50 14,1, `m-skaev-ja21` niet meer in het voorstel.
2. **Voorrang en quotum met effect zonder kosten: OPGELOST.** `m-voorrang-daklozen-sp` (kosten -49,2, band -437,9 tot 462,5) en `m-quotum-daklozen` (-12,1, band -226,2 tot 297,2) boeken nu begeleiding op het volume uit de blinde scoringsruns (8.200 en 4.300 personen, 14.100 euro per persoon uit de MKBA, WON-V112-DAK-003) en de opvangbesparing als afhankelijke post. Zonder `m-dumo-opvang` in het pakket kost voorrang-sp netto circa +116 miljoen. De gelijke behandeling met `m-fr-chez-soi` is hersteld. Het volume komt uit de scoring zelf; dat is gedocumenteerd in de `reden` en niet circulair genoeg om te blokkeren (band door nul).

## Herstelpunten van ronde 3 (steekproef)

- Vaste conflicten (ronde 3 herstelpunt 2): verwerkt. `m-urgentie-volt`, `m-urgentie-pvdd` en `m-voorrang-daklozen-sp` staan op `conflicteertMet` met `m-urgentie-wet` (in plaats van `vervangt`, bewust, want voorrang is een verbreding); `m-fr-chez-soi`, `m-housing-first` en `m-fi-huurcontract` sluiten elkaar uit. Het voorstel bevat geen conflictpaar.
- Nieuw ten opzichte van ronde 3 en niet gecontroleerd op volledigheid: `m-housing-first` en `m-meldplicht-uitzetting` (RVS-route). Beide zijn consistent geboekt (meldplicht 0,92 miljoen, band 0,23 tot 3,68; geen afhankelijkheid nodig). Niet in het voorstel.
- Nog open uit ronde 3 (herstelpunt 4, nulwaarde preventie): zie herstelpunt 3 hieronder.

## Beoordeling 2(a): schrapt het voorstel `m-dumo-opvang`, `m-urgentie-wet` en `m-vroegsignalering` terecht?

- **`m-dumo-opvang`: kostengedreven, geen rekenartefact, maar zwak gedragen op de meetlat.** Ik heb herberekend (zelfde seed, zelfde model) met `m-dumo-opvang` op kosten 0: de uitkering blijft dan staan, achterstand 14,7 (was 14,1), kostenPerHuishouden P50 -4,9 (was -18,1), duiding blijft "beperkt" en `robuust` wordt true. Het schrappen levert dus circa 0,6 punt en circa 13 euro per huishouden per jaar, bijna volledig via kosten (250 miljoen over de afbouw). De drie scoringsruns geven de uitkering een effect "klein" tot "middel" (run 1, 3 en S klein, run 2 middel), omdat het CBS nachtopvang als dakloos telt, met `richtingOnzeker: true`. De meetlat ziet dus nauwelijks wat opvanggebruikers verliezen. Dat is geen dubbele telling meer, en met afbouw over 10 jaar (H11.55) is het methodisch gedragen. Het is wel een keuze die op een ene post hangt en daar moet de tekst eerlijk over zijn.
- **`m-urgentie-wet`: inhoudelijk gedragen, geen artefact.** Het schrappen volgt uit `conflicteertMet` met `m-voorrang-daklozen-sp` (de bredere voorrang vervangt de wettelijke categorie, gezinnen inbegrepen). Het effect van de wet (-1,1 tot -1,4 duizend dakloze mensen) zit in de bredere maatregel.
- **`m-vroegsignalering`: kostenpost, geen effect.** Alle runs geven effect 0 op de meetlat (onder de halve klasse "klein"), terwijl de bron het aanbeveelt. Het schrappen bespaart 20 miljoen zonder meetbaar verlies. Dat volgt H11.57 en is niet blokkerend, maar de tekst moet zeggen dat het is geschrapt omdat het op de meetlat niets oplevert, niet omdat het niet werkt.

## Beoordeling 2(b): `robuust: false`

`resultaat.json` gevoeligheid: vier varianten, alle `beter: true` (de richting "beter dan huidig beleid" houdt overal stand). `robuust` valt alleen om op de variant "zonder subdoel dakloze-mensen" (overlap 0,45; grens 0,5, H11.43). In die variant verdwijnt het hoofdsubdoel en dus ook het schrappen van de uitkering; de variant "schaal P25-P75" houdt `m-dumo-opvang` juist wel (overlap 0,70). Geen enkele variant draait de richting om. De uitkomst is dus niet "onzeker of het beter is" maar "welk pakket precies wint hangt van de meetlat en schaal af". **Ja, de publieke tekst moet dit melden.** Methodiek 6.3 zegt bij een wisselende winnaar: geen winnaar publiceren maar "de keuze hangt af van ..." met opties. De site toont automatisch "Gevoelig voor keuzes" (`app/thema/wonen/[subthema]/page.tsx` r. 359), maar `publiek.json` is van 2026-11-03 (ouder dan inventaris, dossier en resultaat) en moet voor publicatie opnieuw worden opgebouwd en getoetst. Daar hoort ook bij: bewijslabel "zwak" (aandeel gekwantificeerd 0), duiding "beperkt", en de afhankelijkheid van het schrappen van de opvanguitkering.

## Beoordeling 2(c): `m-eu-opvang-13` zonder `verplichtDoor`

**Terecht. Voorchecksignaal is een vals alarm.** De enige bron (WON-1602, Kamerbrief) noemt een uitbreiding van 7 naar 13 miljoen voor 2026 tot en met 2028 en geen richtlijn, verordening of verdrag. `inventaris.md` (r. 309) legt dit al vast. Bovendien is de maatregel op de horizon (2030 en 2035) 0 euro en 0 effect en zit hij in het voorstel (niet geschrapt); de kandidaat zonder deze maatregel scoort exact gelijk (14,0857), dus een `verplichtDoor` zou het resultaat niet veranderen. Alleen als een bron aantoont dat opvang van niet-rechthebbende EU-burgers uit hoger recht volgt (bijvoorbeeld het EVRM of een uitspraak), hoort `verplichtDoor` erbij. Dat is hier niet gevonden en mag als "niet gevonden" in de inventaris blijven.

## Voorcheck: de drie signalen

- `m-voorrang-fvd` en `m-voorrang-pvv` (overlap 0,8, alleen run S): beide staan al op `conflicteertMet` met andere voorrangsmaatregelen, maar niet met elkaar. Niet in het voorstel. Herstelpunt 2.
- `m-taakstelling` (besparing op een andere regeling): vals alarm voor dit subthema. De besparing (12.105 x 33.400 euro) gaat over COA-opvang van statushouders, een uitgave waarvoor in deze inventaris geen schrapbare maatregel bestaat (geen COA-maatregel aanwezig). `kostenAfhankelijkVan` is niet nodig.
- `m-eu-opvang-13`: zie 2(c).

## Herstelpunten (niet blokkerend, geen nieuwe ronde, naar invloed)

1. **Publiek.json opnieuw opbouwen en toetsen** voordat het subthema publiek gaat: oude tekst (3 november) past niet bij dossier versie 5. Meld `robuust: false` met reden (variant zonder dakloze-mensen, overlap 0,45), bewijslabel zwak, en dat de score voor ongeveer 0,6 punt en 13 euro per huishouden aan het schrappen van de opvanguitkering hangt, met `richtingOnzeker` en de beperking van de meetlat voor opvanggebruikers. Noem dat institutioneel netto -1 houdt. (Zelfde herstelpunt als ronde 3 herstelpunt 1.)
2. **Conflict `m-voorrang-fvd` met `m-voorrang-pvv`** (run S overlap 0,8) in de inventaris vastleggen of beargumenteren dat het geen conflict is (H11.45).
3. **Preventie en Skaeve Huse met nuleffect** (ronde 3 herstelpunt 4): vermeld bij `m-vroegsignalering` en `m-skaev-ja21` in `resultaat` en publiek dat de keuze op kosten is gemaakt zonder effect op de meetlat.
4. **Expertpakketten** (ronde 3 herstelpunt 3): `p-expert-2` mist route 3 uit de RVS (niet ontruimen bij huurachterstand); `m-meldplicht-uitzetting` is nu beschikbaar en kan erbij. Niet opnieuw gecontroleerd in deze hertoets.
5. **Eén opvangbesparing per persoon, andere doelgroepen** (ronde 3 punt 5c): `m-no-ambulant`, `m-tijdelijk-volt` en `m-uitstroom-garantie` hebben nu wel `kostenAfhankelijkVan`; controleer in de publiekstekst dat de 20.100 euro als centrale waarde voor complexe doelgroepen een aanname is.
6. **Methodische opmerking H11.60:** de afhankelijke besparing telt volledig mee zolang de uitkering blijft staan, ook al is de uitgave vast. Dat is de keuze van v1.14; vermeld het in de toelichting van het resultaat.

## Nieuwe blokkerende bevindingen

Geen.

## Gecontroleerd

`kostenAfhankelijkVan` op tien maatregelen (id, bedrag, reden), de rekenregel in `subthema.ts`, de kostenreconstructie voor voorrang-sp en quotum, `conflicteertMet` voor urgentie, Housing First en voorrang, `m-eu-opvang-13` (bron, kosten, vier scoringsruns), `m-taakstelling` (kostentoelichting), de drie dumo-scoringen in de vier runs, drie herberekeningen met `berekenSubthema` (basis, dumo kosten 0 met en zonder afhankelijkheden), en `resultaat.json` (voorstel, kandidaten, gevoeligheid, robuust-regel in `subthema.ts`). Bronnen uit ronde 3 zijn niet opnieuw geopend; geen wijziging in de bronnenbestanden.
