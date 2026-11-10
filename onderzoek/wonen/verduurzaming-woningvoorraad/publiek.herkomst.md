# Herkomst publiekstekst verduurzaming-woningvoorraad (herzien 10 november 2026, methodiek 1.14)

Bijgewerkt op de berekening van 2026-11-10 (`resultaat.json` `berekend`). Pad hieronder: PUB = `lib/data/publicatie/wonen-verduurzaming-woningvoorraad.json`, DOS = `dossier.json`, RES = `resultaat.json`, KAD = `onderzoek/wonen/kader.json` subthema `verduurzaming-woningvoorraad`. Groepssommen: som van PUB `wijzigingen[].groepen` en `laagsteInkomens`, teken omgekeerd bij `actie: schrappen`; gelijk aan RES `breedte.perGroep` (huur met toeslag +1, rest 0). Niet herhaald omdat de pagina ze toont: beleidsscore, marge, bewijslabel, aantal maatregelen en pakketten, breedte, kosten per huishouden.

## Ongewijzigd uit de vorige tekst (herkomst zoals eerder)
`vraag`, `situatie` (eerste twee zinnen), `watWeMeten[0]` (21,3 procent, EU p10 8,14 en p90 32,2 in KAD), `watWeMeten[3]` (niet gemeten), `watMensenErvaren` (P-12, P-13, P-24 in `signalering.json`), `watHetKabinetDoet[0..3]` (ISDE 499/523/347, Warmtefonds 96/48/24, hybride norm en labelnorm als ontwerp, saldering 819/847/684: DOS `instrument.omvang`, `kosten`, `budgettair`), `totstandkoming` peildatum en drie beoordelaars.

## Nieuw of gewijzigd

### Situatie, kernzin
- "11,8 megaton in 2025, onder de laagste tien procent van 25 jaar": KAD `uitstoot-huishoudens.huidig.waarde` 11.8, `schaal.p10` 12.56.
- Dertien andere maatregelen geschrapt, twee toegevoegd, Warmtefonds in tien jaar afgebouwd: RES `voorstel.toegevoegd`, `geschrapt` (13), `afgebouwd` `m-warmtefonds` 10.
- Huurders met toeslag +1 meest vooruit, particuliere verhuurders -1: groepssom (zie kop). Eigenaar-bewoners, huur zonder toeslag, laagste inkomens 0.
- "Grens van beperkt en duidelijk, bewijs zwak": RES `controle.voorzichtig` 24,90; methodiek H9/6 duiding (grens 25); RES `bewijs.label` zwak, `aandeelGekwantificeerd` 0.

### Wat we meten (herstelpunt 1 en 3 dossiertoets 5)
- 13,2 megaton in 2030 voor de gebouwde omgeving, kans ongeveer 25 procent: KAD `uitstoot-gebouwde-omgeving.politiekDoel` en `aanvullend` (WON-1215). Telt niet mee: `rol` context.
- 22,1 en 12,6 (12,56 afgerond): KAD `uitstoot-huishoudens.schaal.p90` en `p10`. 11,8 onder p10, score 100: RES `subdoelen[uitstoot-huishoudens].nu` 100.
- Een megaton is ongeveer 10,5 punten: 100 / (22,1 - 12,56) = 10,48. Afgeleid.
- 11,1 megaton in 2030 geeft ongeveer 115 punten: KAD `basislijn.2030.waarde` 11.1; (22,1 - 11,1) / 9,54 x 100 = 115,3. Afgeleid, onbegrensd.
- Voorstel ongeveer 129: RES `waarschuwingen` "komt in het voorstel onbegrensd op 129". Onbegrensd rekenen: methodiek H11.15; beslissing in `inventaris.md` onderaan; `dossier.toets-5.md`.
- "Getoonde score verandert niet": RES `subdoelen[uitstoot-huishoudens]` huidigBeleid en aiVoorstel p50 beide 100.

### Megaton per geschrapte maatregel (herstelpunt 2)
Bron: DOS `scoringen[run 1..3, soort normaal].maatregelen[id].effecten[subdoel uitstoot-huishoudens]` velden `2030.waarde` en `2035.waarde`; mediaan van de drie runs, teken omgekeerd bij schrappen (zoals `scripts/publicatie.py`/rekenmodel de runs samenvatten). Gelijk aan `scoring-1/2/3.json`.
- `m-hybride-norm`: 2030 -0,1019 / 0 / -0,116, mediaan 0,10; 2035 -0,28 / -0,2441 / -0,509, mediaan 0,28. Punten: 0,10 x 10,48 = 1,1 en 0,28 x 10,48 = 2,9, "1 tot 3".
- `m-label-efg`: 2030 en 2035 -0,1957 / -0,1957 / -0,149, mediaan 0,20 (2,1 punten). Runs 0,15 tot 0,20.
- Alle elf andere geschrapte maatregelen: waarde 0 in alle drie runs en beide jaren. Reden (toelichting in de runs): onder de helft van "klein" (1 procent van de schaal = 0,0954 megaton), methodiek H11.57: "kleiner dan de helft van klein krijgt geen effect".
- Samen 0,10 + 0,20 = 0,30 (2030) en 0,28 + 0,20 = 0,48 (2035): "ongeveer 0,3 en 0,5", 3,1 en 5,0 punten, "3 tot 5". Eenvoudige som, zonder overlapfactoren (`overlapMet`).
- Isolatieprogramma `m-sp-isolatie`: -1,3342 / -1,3342 / -1,334, mediaan 1,33 (14,0 punten). Warm wonen -3,3508 / -4,9922 / -2,922, mediaan -3,35 procentpunt, "3,4". Alle `aanname` (PUB `wijzigingen[].effecten.soorten`) en ijkpunt: geen bron rekent 1,5 miljoen woningen door.
- `m-nplv` warm wonen 2035 mediaan -0,489, "ongeveer 0,5 procentpunt".
- Waarom toch schrappen: kosten (DOS `kosten.waarde`: hybride 267, band 5 tot 1.225), bijeffecten (mediaan per uitkomstdoel met nul bij een ontbrekende run, rekenmodel `subthema.ts` regel 262-272): hybride D1 -1, D5 -1, D7 -1 (dus schrappen +1 op koopkracht, vrijheid en regeldruk, klimaat via de stroomproductie); label D4 -1 en D5 -1 (toegang en regeldruk); NPLV D6 +1 en D8 -1. `dossier.toets-5.md` "Waarom het voorstel de klimaatmaatregelen toch schrapt".
- Kosten label -2 (-36 tot 81.3): DOS `kosten`. "Geen kostenvoordeel": afgeleid.
- Overige bedragen: DOS `kosten.waarde` en `instrument.omvang` per maatregel (nip-rest 0,49 en 0,98; nplv 135; nplw 5,5115 met 9 en 2,023; ontzorgen 2,4595 en 4,919; renovatieversneller 1,175 en 2,35; sah 5,1 en 10,2; sah-warmteprojecten 19,25 en 38,5, 77; svve 12,302 en 24,604; overname 1,2; staat 2 en 4; warmtefonds 24,015 en 48,03).
- "Overige geschrapte samen ongeveer 207 miljoen": som van de kosten zonder hybride: 135 + 24,0 + 12,3 + 19,25 + 5,1 + 5,5 + 2,5 + 1,2 + 0,5 + 2 + 1,2 - 2 = 206,5 (208,5 zonder label -2), tekst "ongeveer 207". Afgeleid, optelling van losse schattingen, niet het totaal van de pagina (`kostenPerHuishouden` p50 -16 euro, ongeveer 136 miljoen).
- Afbouw Warmtefonds tien jaar: DOS `afbouw.reden`, RES `voorstel.afgebouwd`.
- Planbureau bij hybride (`afwijking`): `ijkpunt.json` `m-hybride-norm` citaten WON-IJK5-001 (p. 50, p. 112, p. 115): grootste effect aanvullend beleid 2040, meer dan 1 megaton, 2030 circa 0,3 megaton, bandbreedte houdt rekening met geen extra pompen. Overeenstemming "gemengd".
- D5 hybride per run -2, -1, -1: DOS `checks.vrijheidRegeldruk.score`. `dossier.toets-5.md` herstelpunt 4.

### Maatregelen toegevoegd
- `m-sp-isolatie`: DOS `instrument`, `kosten` 257 (40 tot 825), `budgettair` 412 (103 tot 1.650, aanname), 15 procent en 1 procent: `ijkpunt.json` WON-IJK5-006.
- `m-gl-huurkorting`: DOS `instrument` (percentages), `kosten` 8 (4 tot 16), `ijkpunt.json` toelichting (geen bron raamt het effect, overeenstemming onbekend).

### Europese regels (herstelpunt 4)
`m-epbd-tranches`: DOS `verplichtDoor` (reden en bron WON-V114-VERD-001, omzettingstermijn 29 mei 2026), `instrument.looptijd` "vanaf 29 mei 2026, stapsgewijs tot 2033", doel emissievrij 2050, `kosten` 3,6. RES `waarschuwingen`: "Verplicht door hoger recht, stand vast op huidig beleid". Het voorstel (`voorstel.maatregelIds`) bevat de post.

### Buiten de beoordeling
`m-bbb-fonds` (54 miljoen 2030), `m-ja21-fonds` (269), `m-pvv-klimaatfonds` (208, 4,6 procent): PUB `buitenBeoordeling[].reden`. Namen zonder partij.

### Wie merkt iets
Som per groep uit PUB `wijzigingen` (teken omgekeerd bij schrappen):
- Eigenaar-bewoner: isolatie +1, hybride schrappen +1, NPLV schrappen -1, Warmtefonds schrappen -1 = 0.
- Huur met toeslag: isolatie +1, huurkorting +2, labelnorm schrappen -1, NPLV schrappen -1 = +1.
- Huur zonder toeslag: +1 +1 -1 -1 = 0.
- Laagste inkomens (`laagsteInkomens`): isolatie +1, huurkorting +1, hybride schrappen +1, label schrappen -1, NPLV -1, Warmtefonds -1 = 0.
- Particuliere verhuurders: isolatie -1, huurkorting -2, hybride schrappen +1, label schrappen +1 = -1. Harde regel: grens -2 (methodiek 6.2.1). Aantal 375.890 en andere aantallen: PUB `groepen`.
- Schaal -2 tot +2: methodiek 4/H11 (groepsscore), README.

### Kosten en zekerheid
- 265 = 257 + 8. 38 procent: RES `uitsplitsing.bijeffecten` 12,04 / `totaal` 31,44 = 0,383.
- 24,9 en 25: RES `controle.voorzichtig` 24,903 en methodiek 4.3/H9 duiding. "Bewijs zwak": RES `bewijs`. Elke effectsoort is aanname of afgeleid met aanname (PUB `effecten.soorten`).
- Gevoeligheid: RES `gevoeligheid` drie varianten, alle `beter` true. `m-sp-isolatie` in alle drie; `m-hybride-norm` en `m-label-efg` geschrapt in alle drie (voorstel-lijst ontbreekt ze). Variant zonder warm wonen: huurkorting en Energiehuis ontbreken, `m-sp-huur-automatisch` erbij (DOS naam). Variant schaal P25-P75: meer maatregelen (overlap 0,5).
- Vergelijking planbureaus: `ijkpunt.json` `status` concept, `peildatum` 2026-11-02, 4 van 15 wijzigingen (sp-isolatie, gl-huurkorting, hybride-norm, sah).
- Berekening 10 november 2026: RES `berekend`. Dossier onder 1.14: RES `dossierMethodiek`.

## Bewust niet in de tekst
Partijnamen, ijkpunt-afwijkingen van batterijen en ISDE (die zitten niet meer in het voorstel), kostenstatus onbekend (nu 0), het bedrag per huishouden en de beleidsscore.

## Wijzigingen na `publiek.toets-3.md`
1. `m-hybride-norm`: getallen naast elkaar, geen oordeel. Effect 1 tot 3 punten (0,10 en 0,28 megaton x 10,48), kosten ongeveer 3 punten (267 miljoen / 8.474.674 huishoudens = 31 euro; 100 euro is 10 punten, H11.56 en README kostensubdoel). Het model weegt af, samen met de drie bijeffecten (D1, D5, D7 elk +1 bij schrappen).
2. Overige kosten 207 miljoen: zie hierboven (206,5).
3. Uitstoot samen 0,3 en 0,5 megaton is een ondergrens: elf maatregelen op 0 zijn elk onder 0,0954 megaton. De 1,3 megaton van isolatie is een aparte aanname, geen som.
4. `m-label-efg`: kosten -2 (-36 tot 81,3) uit DOS `kosten`. Schrappen kost naar verwachting ongeveer 2 miljoen per jaar meer (teken omgekeerd), breed: 36 miljoen besparing tot 81 miljoen extra kosten. "Geen aantoonbaar kostenvoordeel": afgeleid uit de marge.
5. Groepssommen zijn een optelling van de uitkomst per maatregel (PUB `wijzigingen[].groepen`, `laagsteInkomens`); huur zonder toeslag en laagste inkomens: winst en verlies heffen elkaar op (som 0, zie "Wie merkt iets").
6. Isolatie: "meer dan 1 procent van hun inkomen": `ijkpunt.json` `m-sp-isolatie` citaat WON-IJK5-006 (inkomenseffect).
7. Middenschatting ongeveer 31 punten: RES `achterstand.p50` 31,44; voorzichtig 24,90: RES `controle.voorzichtig`. 38 procent is het aandeel in de ruimte voor beter beleid: RES `uitsplitsing.bijeffecten` 12,04 / `totaal` 31,44.
8. Taal: tranche vervangen door stap, Energiehuis uitgelegd (DOS `m-energiehuis-scf.instrument`: lokale energiehulp aan huishoudens met laag inkomen), harde regel uitgelegd (methodiek 6.2.1), "andere" weg, totstandkoming vereenvoudigd.
9. Verbeterpunt: 25 procent is de kans dat het huidige beleid (basispad) het sectordoel haalt: KAD `uitstoot-gebouwde-omgeving.politiekDoel.toelichting`.
