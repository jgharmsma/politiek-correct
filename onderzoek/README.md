# Onderzoek

Hier staan alle onderzoeksresultaten. De website leest zijn data uit deze map; niets op de site wordt met de hand ingevuld. Methode: `../docs/methodiek.md` (leidend). Bronregels: `../docs/bronarchitectuur.md`.

## Mappen

```
onderzoek/
  <thema-slug>/
    bronnen.json          bronregister van het thema (ID's <AFK>-nnn)
    kader.json            subthema's, subdoelen, schalen, richting, groepsindeling
    kader.md              leesbare toelichting en redenering
    kader.toets.md        toetsrapport
    signalering.json      problemen die mensen zelf noemen en koppeling aan het kader (methodiek 8.9)
    signalering.md
    bronnen-signalering.json
    <subthema-slug>/
      inventaris.json     huidig beleid, kandidaatmaatregelen met herkomst, kosten, steelman
      inventaris.md
      sjabloon.json       maatregelen in neutraal sjabloon, zonder herkomst (door hoofdagent)
      scoring-<n>.json    blinde scoringsrun n (1-3) en scoring-spiegel.json
      dossier.json        samengevoegd: sjabloon + scoringen + herkomst (door hoofdagent)
      dossier.md          leesbare redenering, kennislacunes
      dossier.toets.md    toetsrapport
      publiek.md          tekst laag 1 en 2 (door hoofdagent)
      publiek.toets.md
```

| Thema-slug | Afkorting bron-ID |
|---|---|
| `wonen` | WON |
| `bestaanszekerheid` | BES |
| `economie` | ECO |
| `zorg` | ZRG |
| `onderwijs` | OND |
| `jeugd-gezin` | JGD |
| `klimaat-energie` | KLE |
| `landbouw-natuur` | LAN |
| `mobiliteit` | MOB |
| `veiligheid` | VEI |
| `migratie` | MIG |
| `europa-defensie` | EUD |
| `digitalisering` | DIG |
| `democratie` | DEM |

## Status

Elk JSON-bestand heeft een veld `status`: `concept`, `afgekeurd` of `goedgekeurd`. Alleen de toetser zet `goedgekeurd`. Alleen `goedgekeurd` gaat naar het rekenmodel en de website. Na twee afgekeurde herstelrondes zet de hoofdagent `status: "niet-gepubliceerd"` met een `reden`.

## Bronverwijzing

Overal waar een bron wordt aangehaald, gebruik je dit object en niet alleen een ID:

```json
{ "id": "WON-001", "citaat": "letterlijke passage uit de bron", "vindplaats": "tabel 3 / p. 12 / StatLine-tabel 85036NED" }
```

Het bronscript controleert of `citaat` in de bron voorkomt. Bij datasets is `citaat` de exacte waarde met rij en kolom in `vindplaats`.

## bronnen.json

```json
{
  "thema": "wonen",
  "bronnen": [
    {
      "id": "WON-001",
      "titel": "",
      "url": "https://...",
      "uitgever": "CBS",
      "datum": "2025-06-01",
      "categorie": "statistiek | prognose | beleid | financieel | juridisch | wetenschap | regionaal | politieke-positie",
      "type": "dataset | rapport | wet | kamerstuk | paper | programma",
      "betrouwbaarheid": "hoog | midden | laag",
      "dekking": "nationaal | regionaal | lokaal | europees",
      "gecontroleerd": "2026-10-30"
    }
  ]
}
```

`politieke-positie` is een bron voor wat een partij of kabinet wil, nooit voor een feitelijke claim.

## kader.json

```json
{
  "thema": "wonen",
  "versie": 1,
  "status": "concept",
  "peildatum": "2026-10-30",
  "huishoudens": { "aantal": 0, "jaar": 2025, "bron": {} },
  "groepsindeling": {
    "dimensie": "woonsituatie",
    "groepen": [
      { "id": "huur-sociaal", "naam": "Huurders sociale huur", "aantalPersonen": 0, "bron": {}, "kwetsbaar": false, "kwetsbaarOnderbouwing": "aandeel onder CBS-grens niet-veel-maar-toereikend: x%" }
    ]
  },
  "subthemas": [
    {
      "id": "betaalbaarheid-huur",
      "naam": "Betaalbaarheid huur",
      "status": "concept | afgekeurd | goedgekeurd",
      "subdoelen": [
        {
          "id": "woonquote-laag",
          "rol": "doel | verdeling | kosten | vrijheid | context",
          "omschrijving": "",
          "indicator": "",
          "eenheid": "%",
          "bereik": { "min": 0, "max": 100 },
          "richting": "hoger-beter | lager-beter",
          "richtingOnderbouwing": { "soort": "wet | parlement | consensus", "bron": {} },
          "huidig": { "waarde": 0, "jaar": 2024, "bron": {} },
          "schaal": { "p10": 0, "p90": 0, "basis": "eu27 | nl-25jaar", "jaar": 2024, "bron": {} },
          "schaalAlternatief": { "p25": 0, "p75": 0 },
          "politiekDoel": { "waarde": 0, "soort": "wet | kabinet | parlement", "bron": {} },
          "basislijn": {
            "2030": { "waarde": 0, "laag": 0, "hoog": 0 },
            "2035": { "waarde": 0, "laag": 0, "hoog": 0 },
            "methode": "prognose | standaardtrend",
            "bron": {}
          },
          "uitkomstdoelen": ["D1", "D4"]
        }
      ]
    }
  ],
  "kennislacunes": [{ "id": "KL-WON-001", "omschrijving": "", "benodigdeData": "" }]
}
```

`schaal.p10` en `schaal.p90` (en `p25`/`p75`) zijn percentielen van de ruwe waarden, dus `p10` is altijd het kleinste getal. Bij `lager-beter` geeft het rekenmodel 100 punten bij `p10` en 0 bij `p90`.

`rol: "context"` is een indicator met politiek omstreden richting: wordt getoond, telt niet mee. De rol `kosten` is verplicht per subthema; de waarde wordt door het rekenmodel uit de maatregelkosten afgeleid.

## signalering.json (methodiek 8.9, H11.51)

```json
{
  "thema": "wonen",
  "status": "concept",
  "peildatum": "2026-11-02",
  "zoektocht": [{ "groepOfStroming": "huur-sociaal", "gezocht": "SCP, Woonbond, Huurcommissie jaarverslag", "gevonden": true }],
  "problemen": [
    {
      "id": "P-01",
      "omschrijving": "Lange wachttijd voor een sociale huurwoning",
      "genoemdDoor": ["huur-sociaal", "inwonend"],
      "brontypen": ["gemeten", "instantie", "belangenorganisatie"],
      "klasse": "breed | signaal",
      "omvang": { "waarde": 0, "eenheid": "", "bron": {} },
      "bronnen": [{ "id": "WON-SIG-001", "citaat": "", "vindplaats": "" }],
      "koppeling": { "soort": "subdoel | groep | neveneffect | kennislacune | geen", "id": "", "subthema": "", "toelichting": "" }
    }
  ]
}
```

Brontypen: `gemeten` (representatief onderzoek), `instantie` (ombudsman, commissies, toezichthouders), `burger` (initiatieven, petities, protesten), `belangenorganisatie`, `media`. Het rekenmodel leest dit bestand niet.

## argumenten (methodiek 5.6, v1.15)

Interne registers staan in `onderzoek/argumenten/`. Het rekenmodel leest ze niet. Publieke aantallen en hypothesen komen uit `lib/data/argumenten/`, gevuld met `npx tsx scripts/argumenten.ts publiceer`. Formaat en grenzen: `docs/argumententoets.md`.

Een register bevat bijdragen, unieke argumenten, een klasse, een levensloop, eventueel een herziening en concepten voor terugkoppeling. De publieke export bevat geen afzender, geen ruwe tekst en geen score. `verkrijging: "scrape"` en `"api"` worden geweigerd.

## inventaris.json

```json
{
  "thema": "wonen",
  "subthema": "betaalbaarheid-huur",
  "status": "concept",
  "peildatum": "2026-10-30",
  "huidigBeleid": { "omschrijving": "", "maatregelIds": ["m-..."], "bronnen": [{}] },
  "maatregelen": [
    {
      "id": "m-...",
      "naam": "",
      "omschrijving": "",
      "herkomst": [{ "soort": "kabinet | partij | adviesorgaan | buitenland", "naam": "", "bron": {} }],
      "onderdeelHuidigBeleid": false,
      "kwadrant": { "markt-overheid": "markt | overheid | midden", "behoudend-vernieuwend": "behoudend | vernieuwend | midden" },
      "kosten": { "mlnPerJaar": 0, "laag": 0, "hoog": 0, "kostenStatus": "bron | geschat | onbekend", "toelichting": "", "bronnen": [{}] },
      "budgettair": { "mlnPerJaar": 0, "laag": 0, "hoog": 0, "bronnen": [{}] },
      "dekking": { "omschrijving": "", "eigen": true }
    }
  ],
  "pakketten": [{ "id": "p-...", "maatregelIds": [], "toelichting": "" }],
  "steelman": [{ "stroming": "sociaaldemocratisch | groen | sociaal-liberaal | christendemocratisch | conservatief-liberaal | nationaal-conservatief", "kernargument": "", "geenStandpunt": false, "bronnen": [{}] }],
  "betrokkenPartijen": [{ "naam": "", "positie": "" }]
}
```

`kosten` = maatschappelijke kosten (methodiek 4.4): extra overheidsuitgaven plus verplichte kosten voor huishoudens en bedrijven, min besparingen; belastingen, premies en toeslagen tellen niet (overdrachten). `budgettair` = effect op de overheidsbegroting (positief = kost de overheid geld), inclusief belastingopbrengsten; alleen voor dekking en begrotingsoverzicht.

`pakketten` alleen als er meer dan 20 maatregelen zijn (methodiek 6.1).

## sjabloon.json (hoofdagent)

```json
{ "maatregelen": [{ "id": "m-...", "instrument": "", "doelgroep": "", "omvang": "", "kosten": "", "looptijd": "" }] }
```

Geen herkomst, geen `onderdeelHuidigBeleid`, geen partijtaal.

## scoring-n.json (blinde scoringsrun)

```json
{
  "run": { "nummer": 1, "soort": "normaal | spiegel", "model": "", "datum": "", "instructieHash": "" },
  "maatregelen": [
    {
      "id": "m-...",
      "effecten": [
        {
          "subdoel": "woonquote-laag",
          "basis": "zonder-deze-maatregel",
          "soort": "direct-gemeten | afgeleid | indicatief",
          "2030": { "waarde": 0, "laag": 0, "hoog": 0 },
          "2035": { "waarde": 0, "laag": 0, "hoog": 0 },
          "klasse": "klein | middel | groot | zeer-groot",
          "richting": "positief | negatief",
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
      "overlapMet": [{ "maatregel": "m-...", "subdoel": "woonquote-laag", "factor": 0.5 }],
      "conflicteertMet": ["m-..."],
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

Bij `direct-gemeten` en `afgeleid` zijn `2030` en `2035` ingevuld in de eenheid van de indicator; bij `afgeleid` ook `afleiding`. Formules mogen alleen getallen, namen uit `variabelen`, `+ - * /` en haakjes bevatten; het rekenmodel rekent ze uit en gebruikt `laag`/`hoog` van de variabelen voor de bandbreedte. De ingevulde `2030`/`2035`-waarden zijn dan alleen ter controle. Bij `indicatief` alleen `klasse` (klein, middel, groot, zeer-groot), `richting` (positief, negatief of `?`) en sinds v1.12 eventueel `"richtingOnzeker": true` als de richting op het mechanisme is gekozen en niet uit een bron volgt (methodiek H11.57). Checks en neveneffecten gebruiken de schaal -2 tot +2, geijkt volgens H11.56 (1 = klein, 2 = groot). Volgt een parameter niet letterlijk uit de bron, zet dan `"aanname": true` op het effect (methodiek 5.3, v1.6). Kosten: `kostenStatus` volgens methodiek 4.4; bij `geschat` een redenering en een band van hoogstens de helft tot minstens het dubbele, en bij onbekend volume van hoogstens een kwart tot minstens vier keer (v1.12). `onbekend` alleen in inventarissen van vóór v1.12. Een inventaris onder v1.12 heeft bovenaan `"methodiekVersie": "1.12"`; `scripts/dossier.py` neemt dat over en stopt bij ontbrekende of onbekende kosten.

## dossier.json (hoofdagent)

Samenvoeging van `sjabloon.json`, alle `scoring-*.json` en de herkomst uit `inventaris.json`, met `status` en `versie`. Scores (schaalpunten, banden, pakketkeuze, gevoeligheid, breedte) staan hier niet in: die berekent `lib/rekenmodel/`.

## publiek.json (methodiek 8.6 en H10, laag 1 en 2)

Publiekstaal per subthema. `scripts/publicatie.py` neemt het bestand ongewijzigd op als veld `publiek` in `lib/data/publicatie/<thema>-<subthema>.json`; de subthemapagina toont het naast de berekende getallen. Getallen die de pagina zelf uit de publicatiedata haalt (beleidsscore, marge, bewijslabel, aantal maatregelen en pakketten, breedte, kosten per huishouden), herhaalt de tekst niet.

```json
{
  "subthema": "betaalbaarheid-huur",
  "naam": "Betaalbaarheid van de huur",
  "vraag": "Eén of twee zinnen: waar gaat dit subthema over, als vraag aan de lezer.",
  "situatie": "Laag 1: één zin over de huidige situatie van de kernindicatoren (H10, situatie en beleid niet verwarren).",
  "kernzin": "Laag 1: één zin wie er het meest op vooruitgaat en wie inlevert.",
  "watWeMeten": ["Alinea's: de echte cijfers in hun eigen eenheid, het politieke doel, en wat niet gemeten wordt en wat dat betekent."],
  "watMensenErvaren": [{ "probleem": "Breed gedragen probleem uit signalering.json (P-nummer in `id`)", "id": "P-01", "inBerekening": "Waar het in de berekening zit, of dat het niet meetelt en waarom." }],
  "watHetKabinetDoet": ["Alinea: het huidige beleid in gewone taal."],
  "maatregelen": { "m-id": { "naam": "Korte naam zonder jargon", "tekst": "Wat de maatregel doet, voor wie en hoeveel; trouw aan instrument, doelgroep en omvang in dossier.json." } },
  "afwijking": { "m-id": "Bij elke maatregel met ijkpunt 'nee': waarom het voorstel anders uitkomt dan de planbureaus (methodiek 4.3)." },
  "wieMerktIets": ["Alinea's: wie gaat erop vooruit en wie levert in, even zichtbaar."],
  "kosten": ["Alinea: maatschappelijke kosten en het effect op de overheidsbegroting, en hoe dat gedekt wordt."],
  "zekerheid": [{ "titel": "Kort", "tekst": "Kanttekening: bewijs, robuustheid, wat niet gemeten is." }],
  "totstandkoming": "Alinea: hoe dit subthema is onderzocht, gescoord en getoetst."
}
```

- `maatregelen` bevat elke toegevoegde, geschrapte en bevroren maatregel (`wijzigingen` en `buitenBeoordeling` in de publicatiedata). Partijnamen staan er niet in (6.4: geen stemhulp).
- Afbouw (H11.55) en vervanging (H11.52e) toont de pagina zelf bij de maatregel; de tekst mag ze uitleggen.
- Elk getal komt uit de publicatiedata, `dossier.json`, `inventaris.json`, `ijkpunt.json`, `kader.json` of `signalering.json`. `publiek.herkomst.md` noemt per getal en per feitelijke uitspraak het bestand en veld, zodat de toetser (controle 9) het kan naleggen.
- Taal: gewone woorden (B1), geen oordelende woorden (8.6), geen em dash.
