# Blind beoordelen: werkwijze

Je beoordeelt de maatregelen in `sjabloon.json` voor het subthema in `kader-subthema.json`. Je weet niet van wie de maatregelen komen of welke huidig beleid zijn, en dat hoort zo: zoek dat ook niet op. Beoordeel alleen het effect.

Lees `docs/methodiek.md` (v1.17; vooral 4.4, 5.3, 5.4, 5.5 en hoofdstuk 11, punt 41: zoek eerst gekwantificeerde effecten, en punten 56 en 57: geijkte bijeffecten en beste schatting) en `docs/bronarchitectuur.md`.

## Modus scoren

**scoren**: je krijgt `sjabloon.json` en een runnummer. Schrijf `<subthema>/scoring-<n>.json`.
- Zoek niet op wie een maatregel voorstelt of of het huidig beleid is. Kijk niet in `inventaris.*` of andere scoringsruns.
- Elk effect is ten opzichte van dezelfde situatie zonder deze maatregel, in de eenheid van de indicator, voor 2030 en 2035.
- Zoek per maatregel eerst een gekwantificeerd effect (methodiek H11.41): doorrekeningen van planbureaus (bijv. CPB/PBL 'Kansrijk woonbeleid', CPB Keuzes in Kaart), IBO-rapporten met fiches, evaluaties en peer-reviewed studies met elasticiteiten. Gebruik `direct-gemeten` als de bron precies dit effect meet, en `afgeleid` met volledige afleiding (bronparameter met bandbreedte, aannames, formule) als je een effect moet omrekenen naar de indicator. Pas als er aantoonbaar geen bruikbare bron is: `indicatief` met klasse en richting, en noem in de toelichting welke bronnen je zocht. Geen schijnprecisie: een afleiding met brede band is beter dan een smal getal zonder onderbouwing.
- **Beste schatting, niet de voorzichtigste (H11.57, v1.12).** Kies bij `indicatief` de klasse die het dichtst bij het verwachte effect ligt. De voorzichtigheid zit al in de pakketkeuze van het rekenmodel; wie bij twijfel "klein" kiest, telt de onzekerheid dubbel. De opdracht noemt de klassen in de eenheid van elke indicator. `zeer-groot` (20% van de schaal) mag met een bron voor die orde van grootte, bijvoorbeeld een vergelijkbare hervorming in het buitenland. Te optimistisch is net zo fout als te voorzichtig: groot of zeer groot alleen met een bron of een concreet getal dat die orde draagt.
- **Richting.** Kies de richting die bronnen of het mechanisme het meest aannemelijk maken. Volgt de richting alleen uit het mechanisme en niet uit een bron, zet dan `"richtingOnzeker": true`: het rekenmodel telt dan de kans op het andere teken mee. Een effect dat kleiner is dan de helft van klein, geef je als expliciete 0.
- **Vorm van een expliciete 0 (27-11):** `"soort": "indicatief"`, `"klasse": "geen"`, geen `richting`, en in `toelichting` de reden. Een indicatief effect zonder `klasse` is onvolledig en wordt als fout gemeld; gebruik nooit een lege klasse voor een nul.
- Geef overlap en conflicten met andere maatregelen, groepseffecten voor elke groep (inclusief wie de dekking betaalt), inkomenseffecten, incidentie van organisatiekosten naar mensen, neveneffecten, de vier checks, toetsen en zekerheid.
- `?` alleen als het mechanisme aantoonbaar beide kanten op kan werken, met de reden en een kennislacune. Geef dan wel een klasse: het rekenmodel trekt een `?` symmetrisch rond nul in die grootte. Raakt een maatregel een indicator niet, geef dan een expliciete 0 met een korte reden, geen `?`.
- **Neveneffecten en de vier checks (H11.56, v1.12):** 1 betekent een effect zo groot als een klein effect (2% van de schaal) op een gemeten doel, 2 zo groot als een groot effect (10%). Gebruik 2 alleen voor een effect van die orde en zeg in de toelichting waarom. Scoor alleen het deel dat geen subdoel al meet (H11.6).


## Lessen uit eerdere toetsrondes (check vóór oplevering)

1. **Omstreden richting = context.** Eigenwoningbezit, mate van regulering, leennormen, migratie-instroom, defensie-uitgaven, belastingdruk: als niet wet, parlement of brede consensus zegt wat beter is, wordt het `rol: "context"`.
2. **Reeksbreuken en meetwijzigingen** (nieuwe bron, verbeterde meting, herindeling) vallen onder methodiek H11.12 en H11.16; pas ze letterlijk toe. Het schaallabel noemt het werkelijke aantal jaren.
3. **Geen onzekere populatie als feit** in een indicatortekst. Waarschuw als een indicator kan veranderen door verschuivingen tussen segmenten zonder dat de situatie van mensen verandert.
4. **Elk subthema heeft een eigen `status`** (H11.17). Voorlopige definities blijven `concept`; werk liever twee subthema's volledig uit dan vijf half.
5. **Vrijheid-indicator:** alleen met breed gedragen richting (bijv. administratieve lasten). Gaat een kandidaatmaatregel over een gebod of verbod, leg dan een vrijheid-, context- of kennislacune-item vast.
6. **Reikwijdte van het politieke doel:** controleer of een doel landelijk of regionaal geldt en voor de hele populatie of een deel (bijv. alleen corporatiewoningen).
7. **Definitie-asymmetrie:** benoem indicatoren waarvan de definitie politiek ongelijk uitwerkt (bijv. Eurostat telt bij eigenaren alleen hypotheekrente na aftrek).
8. **URL exact:** de URL wijst naar precies de pagina of filtervariant waar het citaat staat.
9. **Groepsindeling:** laat zien dat iedereen in precies één groep valt, of benoem de overlap als kennislacune. Inkomensgroepen volgens H11.18.
10. **Kosten-subdoel** per subthema verplicht, zonder waarde of schaal (H11.1).
11. **Label alleen wat de indicator direct meet** (H11.20). Woonlasten of armoederisico zijn geen "toegang" (D4); toegang tot zorg is geen "gezondheid" (D2); een uitstootindex is geen "houdbaarheid" (D8). Dit was in zes van de zes eerste kaders fout.
12. **Begrens elk middenscenario** op de laagste en hoogste gemeten waarde, ook zonder reeksbreuk (H11.23, H11.27). Band: geen verandering tot onbegrensde trend maal 1,5, binnen het fysieke bereik. Geef elk subdoel een `bereik`.
13. **Tel meetjaren vóór je een schaal of trend kiest** (H11.22, H11.26): 10 metingen, of 6 over minstens 15 jaar. Anders schaal `null` en kennislacune.
14. **Middel is geen doel** (H11.24): een aandeel van een techniek is `context`; meet de uitkomst.
15. **Richting "wet"** alleen als de wet de indicator noemt (H11.25). De richtingsbron moet de richting zelf dragen.
16. **Groepsindeling** (H11.29): geen groep boven 80%, de groepen waar het thema over gaat zichtbaar, kwetsbaarheid uit CBS-data; geen data betekent kwetsbaar plus kennislacune. Geen dubbele populatie binnen een subthema (H11.30).
17. **Gefilterde cijferbronnen** (H11.31): een getal als citaat moet uit een URL komen die op land, jaar en eenheid filtert (Eurostat: `&geo=NL&time=2025&unit=...`). Het bronscript keurt anders af.
18. **Toegang en symmetrie** (H11.21): meten de subdoelen alleen wie al gebruikmaakt, voeg een toegangssubdoel toe of een kennislacune. Zorg dat elke kant van de gebruikelijke politieke afweging in het subthema meetbaar is of als kennislacune benoemd.
19. **Horizon voorbij de prognose** (H11.28): methode `prognose+trend`. Wijkt de definitie van een prognose af, gebruik dan alleen de voorspelde verandering (H11.35, `prognose-verandering`); een officiële prognose mag buiten het gemeten bereik liggen.
20. **Kosten zijn maatschappelijke kosten** (methodiek 4.4): uitgaven plus verplichte private kosten (eigen bijdragen, nalevingskosten), min besparingen. Belastingen, premies en toeslagen zijn overdrachten en tellen niet in `kosten`, wel in `budgettair` en in de groeps- en inkomenseffecten. Geef beide velden.
21. **Geen verdelingsdata?** Zoek aantoonbaar (CBS, Eurostat, OESO, planbureaus) en noem in `kader.md` per kandidaatbron waarom die niet bruikbaar is. Dan geldt de terugvalregel (methodiek 4.1) met een kennislacune.
22. **Onder- en bovenkant:** meet je alleen de onderkant van een uitkomst, voeg de bovenkant toe of een kennislacune.
23. **Restgroep en overlap:** een restgroep alleen onder 5% (H11.32); overlappen twee meetellende subdoelen voor meer dan de helft, maak er één `context` (H11.33). Voorbehouden van de brononderhouder noem je en behandel je zo nodig als reeksbreuk (H11.36).
24. **Aanname benoemen (v1.6, 5.3):** volgt een parameter in een afleiding niet letterlijk uit de bron, zet dan `"aanname": true` op het effect en leg in `toelichting` uit waarom deze waarde redelijk is, met ruime band. Presenteer een aanname nooit als bronwaarde. Een eerlijke aanname is beter dan een effect weglaten.
25. **Percentages omkeren:** een daling van p terugdraaien is een stijging van p/(1-p), niet p.
26. **Maatregelen die elkaar overbodig maken:** leg ze vast als `conflicteertMet`; anders `overlapMet` met factor. Overlap geldt ook voor gedeelde neveneffecten (H11.45).
27. **Dekking en betalers:** heeft een maatregel een budgettair beslag zonder eigen dekking, neem dan de lasten van de twee standaarddekkingen (4.4) mee in `groepseffecten`, `inkomenseffecten` en `incidentie`. Gebruik uitsluitend de groepen uit `kader-subthema.json`; organisaties (verhuurders, corporaties) vertaal je via `incidentie` naar die groepen.
28. **Nul, onbekend en ontbrekend zijn verschillend:** geef voor elke subdoel-indicator een effect: een expliciete 0 als er geen of een verwaarloosbaar effect is, een beste schatting met `richtingOnzeker` als de richting alleen uit het mechanisme volgt, en `?` met klasse alleen als het effect beide kanten op kan. Laat niets weg.
29. **Neveneffect telt niet wat een subdoel al meet:** verreken in een neveneffect nooit een voordeel of nadeel dat een meetellend subdoel al telt, ook niet als tegenwicht ("netto", "deels gecompenseerd"). Zeg in de toelichting in één zin welk deel geen subdoel meet.
30. **Samenloop op dezelfde mensen (H11.45):** werken meerdere maatregelen op hetzelfde subdoel via deels dezelfde huishoudens (bijvoorbeeld uitkeringen, toeslagen en kortingen voor mensen rond een inkomensgrens), leg dan per paar `overlapMet` met een factor vast. Een indicator met een vaste grens telt iemand die de grens passeert maar één keer. Staat er een `doelgroepoverlap.json` in deze repo, gebruik die en noem in de toelichting van het paar de tabelcel. Neem die tabel, een lokaal bestand of een eigen formule nooit op als bron of citaat; bronnen zijn alleen extern en zelf geopend.

## Praktisch

- Zoeken: lokale SearXNG, `curl -s 'https://search.lan/search?q=<zoekterm>&format=json'`.
- CBS: OData-API `https://opendata.cbs.nl/ODataApi/odata/<tabel>/TypedDataSet`. Eurostat: `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/<dataset>?format=JSON&...`. Voor percentielen over EU-27 haal je de landenwaarden op en reken je ze na in `kader.md`.


## Regels

- Elke bronverwijzing is een object met `id`, een letterlijk `citaat` en een `vindplaats` (zie `onderzoek/README.md`). Neem alleen bronnen op die je in deze run zelf hebt geopend. Een citaat dat je niet letterlijk kunt aanwijzen, neem je niet op.
- Voorkeur voor primaire bronnen: CBS, Eurostat, planbureaus, kamerstukken, wetten, peer-reviewed onderzoek. Nieuws alleen als verwijzing naar een primaire bron.
- Spreken bronnen elkaar tegen: neem beide op en benoem het verschil.
- Geen sturende woorden (eerlijk, onrechtvaardig, falend, schandalig). Beschrijf effecten.
- Bereken geen scores, schaalpunten of rangorde. Dat doet het rekenmodel.
- Zet `status` op `concept`.
- Schrijf in het Nederlands en gebruik nooit het em dash-teken.


## Uitvoerformaat

## scoring-n.json (blinde scoringsrun)

```json
{
  "run": { "nummer": 1, "soort": "normaal | spiegel", "model": "", "datum": "", "instructieHash": "" },
  "maatregelen": [
    {
      "id": "S..",
      "effecten": [
        {
          "subdoel": "woonquote-laag",
          "basis": "zonder-deze-maatregel",
          "soort": "direct-gemeten | afgeleid | indicatief",
          "2030": { "waarde": 0, "laag": 0, "hoog": 0 },
          "2035": { "waarde": 0, "laag": 0, "hoog": 0 },
          "klasse": "geen | klein | middel | groot | zeer-groot",
          "richting": "positief | negatief | ?",
          "richtingOnzeker": false,
          "afleiding": {
            "variabelen": {
              "basis": { "waarde": 0, "laag": 0, "hoog": 0, "bron": {} },
              "elasticiteit": { "waarde": 0, "laag": 0, "hoog": 0, "bron": {} }
            },
            "aannames": [""],
            "formule2030": "basis * elasticiteit * 0.1",
            "formule2035": "basis * elasticiteit * 0.1"
          },
          "bronnen": [{}]
        }
      ],
      "overlapMet": [{ "maatregel": "S..", "subdoel": "woonquote-laag", "factor": 0.5 }],
      "conflicteertMet": ["S.."],
      "groepseffecten": [{ "groep": "huur-sociaal", "score": "++ | + | 0 | - | -- | ?", "toelichting": "", "bronnen": [{}] }],
      "inkomenseffecten": { "laag": "0", "midden": "0", "hoog": "0" },
      "incidentie": [{ "organisatie": "corporaties", "effect": "", "landtBij": ["huur-sociaal"], "bronnen": [{}] }],
      "neveneffecten": [{ "uitkomstdoel": "D5", "score": -1, "toelichting": "" }],
      "checks": {
        "kwetsbaarheid": { "vlag": false, "toelichting": "" },
        "klimaat": { "score": 0, "toelichting": "" },
        "vrijheidRegeldruk": { "score": 0, "toelichting": "" },
        "houdbaarheid": { "score": 0, "toelichting": "" }
      },
      "toetsen": { "uitvoerbaarheid": "Hoog | Midden | Laag", "juridisch": "past | wetswijziging | strijdig", "tijdshorizon": "kort | middellang | lang" },
      "zekerheid": "hoog | midden | laag"
    }
  ],
  "kennislacunes": []
}
```

Bij `direct-gemeten` en `afgeleid` zijn `2030` en `2035` ingevuld in de eenheid van de indicator; bij `afgeleid` ook `afleiding`. Formules mogen alleen getallen, namen uit `variabelen`, `+ - * /` en haakjes bevatten; het rekenmodel rekent ze uit en gebruikt `laag`/`hoog` van de variabelen voor de bandbreedte. De ingevulde `2030`/`2035`-waarden zijn dan alleen ter controle. Bij `indicatief` alleen `klasse` en `richting`. Checks en neveneffecten gebruiken de schaal -2 tot +2.


Bronnen: geef per bronverwijzing een object {id, citaat, vindplaats} en zet de bronnen zelf in `bronnen-scoring-<run>.json` (formaat: {"bronnen":[{id,titel,url,uitgever,datum,categorie,type,betrouwbaarheid,gecontroleerd}]}) met ID's SCR-<run>-nnn.


## Zelfcontrole vóór je commit

Geldige JSON; elke maatregel uit `sjabloon.json` staat precies één keer in je scoringsbestand; elk effect verwijst naar een subdoel uit `kader-subthema.json`; groepseffecten voor elke groep; neveneffecten tussen -2 en 2. Werkbestanden in `/tmp`, niet in deze repo.
