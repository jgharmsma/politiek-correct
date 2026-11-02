# Dossiertoets dakloosheid-sociale-huur, ronde 2 (hertoets, H11.48)

Datum: 2026-11-02. Toetser: pc-toetser. Toetskader: methodiek v1.10 (4.4, 5.3, H7 stap 5, H11.34, H11.47-53), pc-toetser Reikwijdte v1.7. Getoetst: `dossier.json` versie 3, `bronnen-scoring-*.json`, `inventaris.json` en `resultaat.json` (git HEAD, gelijk aan de werkmap).

## Oordeel: **goedgekeurd**

De drie blokkerende punten van ronde 1 zijn opgelost en het herstel maakt geen nieuwe integriteitsfout of materiele fout. Het voorstel (toevoegen `m-briefadres-volt`, `m-uitzetting-financieel-pvdd`, `m-fi-huurcontract`, `m-terugkeer-cda`; schrappen `m-bw-integratie` en `m-urgentie-wet`) is rekenkundig herleidbaar; het verschil is niet aantoonbaar en het bewijs zwak, en dat wordt zo getoond.

Herberekening: `berekenSubthema` met seed 20261030 en 1.000 trekkingen reproduceert beleidsscore (82,5), achterstand, kosten per huishouden (-230), bewijs (4,0%, zwak), voorstel en breedte exact.

## Blokkerende punten

Geen.

## Ronde 1, punt voor punt

1. **Dubbeltelling taakstelling: opgelost.** `m-taak-af-pvv` staat niet meer in `maatregelen` (35 in plaats van 36), niet in de vier runs en niet in de pakketten; de enige verwijzing is `samengevoegd` met `zelfdeAlsSchrappen: m-taakstelling` (H11.52d). Het voorstel behoudt `m-taakstelling`. Controle: huidig beleid zonder taakstelling scoort nu -0,94 (voorzichtig), dus schrappen loopt niet meer mee op een dubbel effect.
2. **Bewijslabel op nullen: opgelost.** `telAlsBewijs` telt een effect zonder variabele met bron niet meer mee. Wat nog meetelt (4,0%) zijn uitsluitend sjabloon-kostenrijen (`maatschappelijke-kosten`, noemer huishoudens met bron) bij 6 maatregelen; geen enkel effect op een subdoel telt als bewijs. Label zwak is daarmee eerlijk. De nullen zijn als aanname of zonder bronvariabele vastgelegd.
3. **Opvangkosten taakstelling: opgelost.** `m-taakstelling` kosten en budgettair -396 (band -804 tot -186). Primaire bron Kamerstuk 19637 nr. 3383 geopend: "17.460 statushouders in de COA-opvang ... achterstand ... 12.105 (peildatum 1 januari 2025)" en "30.000 euro" staan er letterlijk. Naberekening: 12.105 x 33.400 = 404,3 mln; 8 - 404 = -396; band 4 - 808 = -804 en 16 - 202 = -186. Klopt. **Beperking:** de COA-pdf's (WON-1631, WON-1632) gaven mij HTTP 403; 33.400 (regulier), 65.100 (nood) en 49.400 (gemiddeld) heb ik alleen via Binnenlands Bestuur (zoekresultaat) bevestigd, niet in het COA-document. Een afwijking tot een factor 2 blijft binnen de band en verandert het pakket niet.

## Nieuwe fouten door het herstel? Maatregelen die het voorstel verandert

- **Runs (groepseffect particuliere verhuurders):** alle vier de runs hebben 35 maatregelen, elk met een groep particuliere-verhuurders. Geen ontbrekende rijen. Geen herkomst in de runs.
- **`m-bw-integratie` schrappen:** besparing 2.010 mln (237 euro per huishouden), groepseffect institutioneel ++ in alle runs (schrappen = -2), dakloze mensen -0,2 duizend [-1,5; +0,3] (run 1 indicatief groot, run 3 indicatief klein). Kosten kloppen met begroting Gemeentefonds (WON-1601). Gevoeligheid: met kosten 0 voor deze maatregel blijft het voorstel hetzelfde; met kosten en houdbaarheidscheck beide 0 blijft alleen `m-urgentie-wet` geschrapt. Het schrappen wordt dus gedreven door de kostenbesparing en de D8-check (-2 in alle runs, toegestaan door H11.19), niet door een effect op de subdoelen: die worden slechter (dakloze mensen 46,6 naar 45,2; kinderen 88,0 naar 87,0). Dat is consistent met effecten, kosten en groepen zoals gescoord; er is geen dubbele telling (H11.19) en geen bronfout. Het hard-regelcriterium (kwetsbare groep institutioneel <= -2) wordt net vermeden: netto -1 doordat `m-fi-huurcontract` institutioneel + krijgt (run 1 en 3, niet run 2). Zonder die maatregel is het pakket uitgesloten. Regelconform (6.2), maar zie herstelpunt 1.
- **`m-urgentie-wet` schrappen:** kosten 6 mln (aanname, onder de materialiteitsgrens), subdoeleffect klein negatief bij schrappen (dakloze mensen +0,3 duizend), groep dak-en-thuisloos verliest +1 (onzichtbaar achter de begrenzing +2). Winst komt uit neveneffecten D4/D5 (regeldruk -1 in alle runs, D4 -1 in run 1 en 2). Zonder die neveneffecten blijft de wet staan. Neveneffecten zijn conform H11.6 gescoord omdat het subdoel zoektijd en administratieve lasten niet meetellen. Geen integriteitsfout.
- **Toegevoegde maatregelen:** kosten 8, 10, 30, 8 mln `geschat` met band, gelijk aan de inventaris; `m-briefadres-volt.budgettair` is expliciet `onbekend` met toelichting (herstelpunt ronde 1 verwerkt). Uitzettingsvarianten: uitvoering eenmaal geboekt op `m-uitzetting-financieel-pvdd` (10 mln), `-cu` en `-alternatief-sp` 0. Overlap in runs vastgelegd.
- Conclusie: geen nieuwe integriteitsfout, geen kostenafwijking boven 25% en 10 mln, geen ontbrekende groep.

## Herstelpunten (niet blokkerend, geen nieuwe ronde)

1. Het voorstel is sterk kosten- en neveneffect-gedreven en verslechtert alle drie de subdoelen licht; het zorgt voor een negatief netto effect voor de kwetsbare groep institutioneel (-1, 289.000 mensen) dat alleen blijft binnen de harde regel door het positieve effect van `m-fi-huurcontract` voor andere mensen in die groep. Benoem dit op de site naast "verschil niet aantoonbaar".
2. De scorers zagen in het blinde sjabloon nog 8 mln voor `m-taakstelling` (en 4 mln voor de afschaffing). De D8-check en de kostenrij in de runs zijn niet bijgewerkt voor -396; dit versterkt alleen het behoud van de taakstelling en verandert het voorstel niet. Werk bij de volgende scoringsronde bij.
3. `m-taak-af-vvd` (afschaffen taakstelling plus flexwoningen) staat op kosten onbekend (0) terwijl het opvangeffect (+404 mln) nu bekend is; boek dat of leg vast waarom niet. Geen effect op het voorstel omdat de maatregel vaststaat in de stand van huidig beleid.
4. Bewijslabel telt sjabloon-kostenrijen mee als bewijs; tel alleen effecten op meetellende subdoelen (verbeterpunt uit ronde 1 blijft).
5. COA-kosten per bewoner (WON-1632) en de eind-2025-cijfers (WON-1631): bij een volgende bronnencheck met een lezer die het COA-domein bereikt, handmatig bevestigen.

## Gecontroleerde claims

Kamerstuk 19637 nr. 3383 (17.460, 12.105, 30.000, bijstand na uitstroom; letterlijk geopend), COA 33.400/65.100/49.400 (secundair), Begroting Gemeentefonds 2.010.058 (inventaris), herberekening saldo -396, scoringsruns voor 7 maatregelen (effecten, groepen, neveneffecten, checks), kandidaatpakketten en uitgesloten pakketten, 35 maatregelen in alle runs. Bronscript: verwijzingen ok (2 PubMed-bronnen eerder handmatig bevestigd).
