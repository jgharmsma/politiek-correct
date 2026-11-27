# Inventaristoets kosten eigen risico

Datum: 27 november 2026

## Reikwijdte

Toets van `inventaris.json`, `inventaris.md` en `bronnen-inventaris.json` voor subthema kosten eigen risico. Invoer gecontroleerd: het goedgekeurde zorgkader, de verkenning en het ideeënregister. Voorcheck en bronscript zijn vooraf uitgevoerd. De inventaris is getoetst op volledigheid, bronintegriteit, de vaste relaties, boeking van kosten en budget, pakketten, kwadranten en stromingen volgens methodiek 1.17 en H11.47. De kostencontrole is steekproefsgewijs; de volledige controle van beslissende maatregelen hoort bij de dossiertoets (H11.49).

## Oordeel

**Afgekeurd.** Er is één blokkerend punt volgens H11.47.

## Blokkerend punt

1. `inventaris.json`, maatregel `m-er-plus60`, veld `budgettair`: het bedrag is -610 mln per jaar, gebaseerd op circa 622,5 mln lagere Zvw-uitgaven. Dezelfde begrotingsbron raamt daarnaast 412,5 mln extra ontvangsten uit het eigen risico in 2030 (ZRG-INV-ER-002, Tabel 68 en Tabel 69). Die twee posten staan afzonderlijk en zijn niet dubbel geboekt; samen geven ze circa -1.035 mln budgettair effect. Het huidige bedrag mist dus circa 425 mln, ruim meer dan 25% en 10 mln per jaar, en kan de pakketkeuze veranderen. **Route: onderzoeker**, herstel de budgetboeking op dezelfde basis en controleer de betreffende variantvelden.

## Herstelpunten, niet blokkerend

- `m-er-0`, `m-er-220`, `m-er-285`, `m-er-485` en `m-er-huisarts-onder`: `kostenStatus` is `bron`, terwijl de toegelichte centrale kosten ook een geschatte uitvoeringspost van 80 mln bevatten. De toelichting maakt die schatting zichtbaar, dus dit is geen bronintegriteitsblokkade; classificeer de samengestelde kosten als geschat of splits de herkomst volgens het bestaande formaat.
- `m-er-plus60`, veld `kosten.toelichting`: de tekst rekent 0,6 maal 700 mln eerst uit op 420 mln, maar komt daarna op -360 mln door indexatie die al in `m-er-verplicht` zou zitten. Leg de incrementele basis uit of herstel de afleiding. Het verschil is niet meer dan 25% van de bronafleiding en blokkeert daarom niet op de kostenmaterialiteitsregel.
- `inventaris.md`, huidig beleid: de status van wetsvoorstel 36943 staat als onzeker. De Tweede Kamer-pagina vermeldt op de peildatum dat debat en stemming nog niet zijn afgerond en dat het voorstel voor plenair debat is geagendeerd. Benoem dit als voorstel in behandeling. De inventaris maakt het voorstel al apart van het vastgestelde bedrag van 400 euro in 2027, dus dit verandert de beschreven wettelijke stand niet.

## Volledigheid en structuur

- Alle 12 oplossingen uit `onderzoek/zorg/verkenning.json` voor kosten eigen risico staan als kandidaatmaatregel in de inventaris. De twee AI-ideeën staan erbij. In het ideeënregister staat geen nieuw idee voor dit subthema; IDEE-0007 hoort volgens de beschreven reikwijdte bij ggz.
- Er zijn 29 maatregelen en 8 beleidsscenario's. Er is geen `p-expert` toegevoegd: de inventaris licht toe dat ZiK losse fiches rapporteert en geen door de bron als samenhangend voorstel benoemd pakket voor dit subthema.
- Alle zes stromingen hebben een steelman. De vier markt/overheid x behoudend/vernieuwend kwadranten zijn gedekt; ook middenvarianten zijn opgenomen.
- De velden `vervangt`, `conflicteertMet`, `dekking.vereist`, `verplichtDoor` en `kostenAfhankelijkVan` zijn aanwezig. `verplichtDoor` is overal `null`; `dekking.vereist` is expliciet leeg waar geen verplichte dekking is. Vervangingen en conflicten zijn op de relevante varianten vastgelegd.
- De inventaris zet de premie niet als maatschappelijke kostenpost neer. Bij afschaffen staat het extra zorggebruik in `kosten`, terwijl de wegvallende ontvangsten en de collectieve last in `budgettair` staan. Er is geen tweede nominale-premiepost gevonden. Tranchering en de verhoging van 60 euro zijn afzonderlijk geboekt.

## Claims gecontroleerd

1. `m-er-verplicht`: 385 euro in 2026 en 400 euro vanaf 2027, bron ZRG-INV-ER-001. De regeling stelt 400 euro vast en licht de indexering toe. **Klopt.**
2. `m-er-verplicht`: 400 euro is zonder de extra 60 euro, bron ZRG-INV-ER-002. De begroting noemt uitstel van CA 35 naar 2028. **Klopt.**
3. `m-er-plus60`: de verhoging van 60 euro is uitgesteld naar 2028, bron ZRG-INV-ER-002. **Klopt als kabinetsvoornemen; het is geen reeds vastgestelde wetswijziging.**
4. `m-er-tranche150`: maximaal 150 euro per medisch-specialistische behandelprestatie vanaf 2028, bron ZRG-INV-ER-005. De officiële toelichting draagt bedrag, reikwijdte en ingangsjaar. **Klopt.**
5. `m-er-verplicht`: eigen risico geldt vanaf 18 jaar; huisartsenzorg, wijkverpleging, verloskunde en kraamzorg zijn uitgezonderd, bron ZRG-INV-ER-006. **Klopt met de aangehaalde overheidsuitleg.**
6. `m-er-verplicht`: ontvangsten 3.648 mln in 2027 en 4.269 mln in 2030, bron ZRG-INV-ER-002, Tabel 69. **Klopt.**
7. `m-er-plus60`: de uitgavenraming voor CA 35 is circa 622,5 mln lager in 2030, bron ZRG-INV-ER-002, Tabel 68. **Bronclaim klopt; de ontvangstenpost ontbreekt vervolgens in het berekende budgettaire totaal, zie blokkerend punt.**
8. `m-er-tranche150`: de begrotingsmutatie van 318 mln lagere uitgaven en 118 mln lagere ontvangsten leidt tot circa 200 mln voordeel, bron ZRG-INV-ER-002. **Klopt rekenkundig en de twee componenten zijn hier samengenomen.**
9. `m-er-0`: ZiK-raming 5,3 mld collectief en 2,1 mld extra zorggebruik, bron ZRG-INV-ER-010. **Klopt met de aangehaalde variant; premie-effect is als overdracht geboekt.**
10. `m-er-220`: ZiK-variant 220 euro met 2,3 mld collectief effect en 1,2 mld remgeldeffect, bron ZRG-INV-ER-010. **Klopt met de fiche.**
11. `m-er-huisarts-onder`: ZiK-fiche raamt -810 mln, bron ZRG-INV-ER-010. **Citaat en fiche stemmen overeen; de inventaris beschrijft het als lagere zorguitgaven.**
12. `m-er-maandelijks`: de IZA-studie ondersteunt dat het eigen risico aan het begin van het kalenderjaar opnieuw geldt en dat prikkels het gebruikspatroon beïnvloeden, bron ZRG-INV-ER-027. **Mechanisme past bij de hypothese; het is geen directe raming van het maandelijkse ontwerp en wordt als AI-idee met geschatte kosten gepresenteerd.**
13. `m-er-oregon`: de Oregon-experimentbron ondersteunt de aangehaalde toename van SEH-bezoeken met circa 40%, bron ZRG-INV-ER-028. **Klopt als uitkomst van het verzekeringsdekkings-experiment; de inventaris maakt er geen directe Nederlandse ER-raming van.**
14. Partijvarianten bij afschaffen en behouden/verhogen: aangehaalde verkiezingsprogramma's en partijstandpunten zijn politieke-posities bronnen, geen effectbewijs. **De gecontroleerde citaten dragen de toegeschreven standpunten; effecten zijn afzonderlijk aan ZiK of andere bronnen gekoppeld.**

De peildatumclaims zijn daarnaast vergeleken met de [officiële publicatie van de regeling 2027](https://zoek.officielebekendmakingen.nl/stcrt-2026-34372.html) en de [Tweede Kamer-statuspagina voor wetsvoorstel 36943](https://www.tweedekamer.nl/kamerstukken/wetsvoorstellen/detail?cfg=wetsvoorsteldetails&qry=wetsvoorstel%3A36943). De regeling bevestigt 400 euro en uitstel van de verhoging; de Kamerpagina toont dat debat en stemming op 27 november 2026 nog niet zijn afgerond.

## Wat niet is gecontroleerd

Geen volledige inhoudelijke controle van alle broncitaten, partijprogramma's, kostenramingen en groepseffecten. De steekproef vervangt de volledige kostencontrole van de beslissende maatregelen bij de dossiertoets niet. Ik heb de scores, de pakketberekening en alle mogelijke beleidsopties buiten de aangeleverde verkenning niet doorgerekend.
