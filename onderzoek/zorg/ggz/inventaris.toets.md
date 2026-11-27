# Inventaristoets Zorg: ggz

Datum: 27 november 2026

## Reikwijdte

Onafhankelijke toets van `onderzoek/zorg/ggz/inventaris.json`, `inventaris.md` en `bronnen-inventaris.json` tegen H11.47, met steekproeven van beleidsclaims, huidig beleid per 27 november, IBO-opties en pakketten, partijvarianten, kwadranten, stromingen, de markering `doelBuitenSubthema`, overdrachten en les 36. Invoer: goedgekeurd ggz-kader, zorgverkenning en ideeënregister.

## Oordeel

**Afgekeurd.** Twee blokkerende punten kunnen de inventaris en pakketkeuze veranderen.

## Blokkerende punten

1. **`onderzoek/zorg/ggz/inventaris.json`, `maatregelen[*].doelBuitenSubthema` en `pakketten[*].maatregelIds`:** niet-huidige kandidaatopties met hoofddoel buiten ggz-toegang zijn gemarkeerd als buiten het subthema, maar worden wel als ggz-maatregelen en onderdelen van IBO-pakketten opgenomen. Voorbeelden zijn `m-ibo-01` tot en met `m-ibo-08` (kennis, preventie, alcohol, sociale media en onderwijs) en `m-ibo-33` (woonplekken). H11.54 zegt dat zulke kandidaatmaatregelen hier niet worden toegevoegd; de huidige-beleidsuitzondering geldt alleen voor huidig beleid. De opties hebben eigen kosten en zitten in de IBO-pakketten, zodat opname de uitkomst kan beïnvloeden. **Route: onderzoeker**, verwerk de afbakening en behoud bronpakketten alleen voor zover ze volgens H11.54 bij dit subthema horen.
2. **`onderzoek/zorg/ggz/inventaris.json`, `maatregelen[m-iza-mgn]`:** deze maatregel bundelt mentale gezondheidsnetwerken, transfertafels, overlegtafels voor hoogcomplexe zorg en een werkwijze voor meer dan 50.000 patiënten. Dat zijn onderscheiden instrumenten met verschillende doelgroepen en werkingsmechanismen. Dit botst met les 36 en maakt de maatregel gevoelig voor uiteenlopende interpretaties bij scoring, waardoor effect en pakketkeuze niet controleerbaar zijn. **Route: onderzoeker**, splits in maatregelen met één instrument per maatregel en eigen kosten.

## Herstelpunten

- In `p-expert-ibo-neutraal` ontbreekt de afzonderlijke regel uit IBO Tabel 7.1 om de hervorming van inkoop voor mensen met ernstige psychische problemen uit te werken (0 mln). De keuze om die niet als maatregel op te nemen omdat er nog geen instrument is, is verdedigbaar, maar benoem die als weggelaten pakketonderdeel en niet als exacte reproductie van Tabel 7.1.
- Het bronscript meldt 7 URL-fouten op CDA-programmabron `ZRG-INV-GGZ-013` (meerdere verwijzingen naar dezelfde URL). Dit is niet blokkerend: de CDA-programmatekst was via een andere bereikbare kopie te openen en ondersteunt de twee gecontroleerde CDA-claims.

## Verbeterpunten

- Maak in de korte omschrijving van `m-iza-mgn` duidelijk welke broninstrumenten erin zitten, ook als de maatregel na splitsing wordt hernoemd.
- De inventaris bevat zes stromingen en alle vier kwadranten waar voorstellen bestaan. Partijen zonder concrete ggz-maatregel zijn in `inventaris.md` als niet gevonden vermeld.

## Steekproef claims

De volgende claims zijn geopend of aan de primaire bron getoetst en kwamen inhoudelijk overeen:

1. Toekomstbrief van 2 oktober 2026: de aangekondigde wijzigingen in groeps- en hybride zorg, vergoeding niet-gecontracteerde zorg, HIC/IHT, praktijktoetsen, richtlijn en expertisecentrum.
2. AZWA C6: verschuiving van capaciteit naar complexe ggz en de toegankelijkheidsafspraken.
3. AZWA: groeps- en hybride zorg als aparte behandelvormen.
4. IZA: afspraken over de wachttijdenaanpak en transfertafels.
5. IBO-optie 27: impuls van 22,5 procent voor kwaliteit/beschikbaarheid HIC/IHT.
6. IBO-opties 28a en 28b: overdrachtsgesprek en uitbreiding verkennend gesprek.
7. IBO-optie 28c: strippenkaart/waakvlamcontact, opgenomen in het investeringspakket.
8. IBO-optie 28d: versnelde instroom als aparte optie.
9. IBO-optie 28e: consultatie door ggz voor huisarts en sociaal domein.
10. IBO-denkrichtingen A tot en met E: elk als afzonderlijke stelselvariant opgenomen.
11. IBO-pakket Tabel 7.1: gecontroleerde selectie en samenhang van de opgenomen opties; tabel 7.3 en 7.5 gecontroleerd op de beschreven aanvullingen/besparingen.
12. CDA-programma: wachtlijstbemiddeling, gemengde patiëntenpopulatie en meer intramurale capaciteit.
13. Volt-programma: gratis ggz tot 25 jaar.
14. Huidige Treeknorm en zorgplicht: overheidsinformatie bevestigt 4 weken tot intake, 10 weken tot behandeling en zorgbemiddeling.

Overdracht/eigen betalingen: de velden van IBO 10a en 10b scheiden opbrengst eigen betalingen (budgettair) van gedragseffect en uitvoering (kosten), overeenkomstig les 34.

## Mechanische controles

- `python3 scripts/voorcheck.py onderzoek/zorg/ggz`: 0 fouten, 0 signalen.
- `python3 scripts/injectie.py onderzoek/zorg/ggz/inventaris.json`: 0 treffers.
- `npm run -s bronnencheck -- zorg onderzoek/zorg/ggz/inventaris.json onderzoek/zorg/ggz/bronnen-inventaris.json`: 313 verwijzingen, 306 ok, 7 URL-fouten op CDA-bron; 0 citaat niet gevonden, 0 niet eenduidig, 0 geen citaat, 0 onbekende ID, 0 niet leesbaar.

## Niet gecontroleerd

Geen volledige controle van alle 93 fiches, alle partijprogramma's of alle kostenramingen; volgens H11.49 hoort volledige toets van beslissende maatregel-effecten bij de dossiertoets. Geen toets van blinde scoring of rekenuitkomst: er is nog geen dossier. De doelgroepindeling is op interne consistentie bekeken, niet opnieuw met CBS-data opgebouwd.
