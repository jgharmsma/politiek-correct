# Inventaris Bestaanszekerheid: schulden

Status in `inventaris.json`: concept. Methodiekversie 1.17. Peildatum: 26 november 2026. Machineleesbare versie: `inventaris.json`. Bronnen: `bronnen-inventaris.json` (ID's BES-INV-SCH-001 tot en met BES-INV-SCH-028, zonder 015, 020 en 021).

Afbakening: ontstaan, oploop en oplossing van problematische schulden van huishoudens: schuldhulp (Wgs/Wsnp), vroegsignalering, overheidsincasso, civiele invordering, krediet- en BNPL-regels, preferentie, beslagvrije voet. Toereikend minimuminkomen als schuldenpreventie (verkenning o-sch-04) hoort bij subthema minimuminkomen-armoede (H11.54): het hoofddoel is het sociaal minimum, niet de schuldenketen. Dat instrument is hier niet als kandidaat opgenomen.

Kosten volgens methodiek 4.4: kwijtschelding, lagere boetes en lagere publieke inning zijn overdrachten (`budgettair`), uitvoering wel in `kosten`. Een post die vóór 2030 afloopt heeft op de horizon 0 (H11.53). Het SP-pardon van 3 mld is zo'n voorraadoperatie.

## 1. Huidig beleid op de peildatum

Op 26 november 2026 regeert het minderheidskabinet-Jetten (D66, VVD, CDA), minister SZW J.A. Vijlbrief. De Tweede Kamer telt 17 fracties (D66 26, VVD 22, PRO 20, PVV 19, CDA 18, JA21 9, FvD 7, Groep-Markuszower 7, BBB 3, CU 3, DENK 3, PvdD 3, SGP 3, SP 3, 50PLUS 2, Groep-Keijzer 1, Volt 1). Wettelijk kader: Wet gemeentelijke schuldhulpverlening (minnelijk spoor en vroegsignalering), Wsnp in de Faillissementswet, beslagvrije voet, Wet kwaliteit incassodienstverlening (1 april 2024). Aangekondigd of in uitvoering: Clustering Rijksincasso en Betalingsregeling Rijk (volledig in 2027 bij CRI-partijen), basisdienstverlening met VNG/Divosa, landelijke pauzeknop in 2027, vast betaalmoment, financiële educatie, integraal schuldenoverzicht, wetsvoorstel Schuldregelen, extra 20 mln structureel voor vroegsignalering. Publieke schuldeisers blijven preferent.

Scorebare huidige maatregelen: `m-wgs-schuldhulp`, `m-wsnp`, `m-vroegsignalering`, `m-clustering-rijksincasso`, `m-basisdienstverlening`, `m-pauzeknop-landelijk`, `m-betaalmomenten`, `m-financiele-educatie`, `m-beslagvrije-voet`, `m-wet-schuldregelen`, `m-integraal-schuldenoverzicht`, `m-preferentie-publiek`, `m-wki`.

**VerplichtDoor.** Bij alle maatregelen `null`. Wgs en Wsnp zijn nationale wet, geen onveranderlijke EU-vorm. CCD2 beperkt extra BNPL-beleid; dat raakt de ruimte voor een verbod, niet de plicht om de huidige Wgs te houden. Een volledige juridische beoordeling volgt bij het dossier.

**Wat ik niet zeker weet.**
- Of Wet schuldregelen vóór 2030 in werking is; de begroting noemt het wetsvoorstel, geen datum.
- Aansluiting Belastingdienst/Toeslagen op de Betalingsregeling Rijk (bronnen buiten deze run noemen 2030; hier niet als citaat gebruikt).
- Het aandeel vroegsignalering binnen de 199 mln gemeentelijke minnelijke uitgaven (Divosa 2022). Extra 20 mln vanaf 2027 staat apart bij `m-vroegsignalering`.
- Keuzes in Kaart 2027-2030 bevat in de geopende PDF geen aparte schuldhulpfiches; partijvarianten komen uit de programma's.
- NSC heeft geen zetels; Groep-Markuszower en Groep-Keijzer hebben geen eigen programma.

**Herstel inventaristoets (26-11, blokkerend).**
1. `m-wgs-schuldhulp` en `m-financiele-educatie`: 12,3 mln is de hele SZW-envelop Geldzorgen, Armoede en Schulden in 2027, niet Wgs en niet educatie, en de reeks is 1,524 mln in 2030 en 0 vanaf 2031 (tabel 24 en tabel 143). Die envelop is nergens dubbel als horizonbedrag geboekt. Wgs: 199 mln gemeentelijke uitvoering (IBO-achtergrondrapport, Divosa-benchmark 2022). Financiële educatie: horizon 0 (H11.53), hoog 1,5 als bovengrens van het restant 2030.
2. `m-integraal-schuldenoverzicht`: IBO Ov1 30-50 mln in 2030 en 10-20 mln structureel. Horizongemiddelde 27,5 mln (laag 20, hoog 35).

## 2. Kandidaatmaatregelen

49 maatregelen (13 huidig, 36 kandidaat).

Herkomst (een maatregel kan meerdere herkomsten hebben): kabinet 13 als huidig plus enkele kandidaten met kabinetsinzet; partij: PRO/GL-PvdA, SP, D66, CDA, CU, VVD, PvdD, DENK, Volt, SGP, 50PLUS; adviesorgaan: IBO; buitenland: IJsland, Zweden, VK/België; ai: twee verkenningsideeën.

Kwadranten: alle negen combinaties van markt/midden/overheid en behoudend/midden/vernieuwend zijn gevuld. Voorbeelden: BKR-ondergrens (markt/behoudend), Breathing Space en LTV-afschrijving (markt of overheid/vernieuwend), Wgs/Wsnp (overheid/behoudend), één traject en rijksuitvoerder (overheid/vernieuwend).

## 3. Verkenning en IBO-instrumenten

Alle veertien oplossingen o-sch-01 tot en met o-sch-14:

| Verkenning | Maatregel | Opmerking |
|---|---|---|
| o-sch-01 | `m-een-schuldentraject` | IBO VI |
| o-sch-02 | `m-vroegsignalering` / `m-ibo-vroegsignalering-25` | huidige 20 mln versus IBO 25 |
| o-sch-03 | `m-kwaliteitskader-wettelijk` | vervangt basisdienstverlening |
| o-sch-04 | niet opgenomen | H11.54, hoofddoel minimuminkomen |
| o-sch-05 | `m-een-overheidsincasso` | vervangt clustering |
| o-sch-06 | `m-zorgplicht-deurwaarders` | |
| o-sch-07 | `m-collectief-afbetalingsplan` plus `m-pauzeknop-landelijk` | I4 en I5 |
| o-sch-08 | `m-herijking-invorderingskosten` | I8 |
| o-sch-09 | `m-preferentie-variant2` | I10 variant 2 |
| o-sch-10 | `m-breathing-space` en `m-invorderingsregisters` | gesplitst |
| o-sch-11 | `m-hypotheek-ltv110` | systeemalternatief |
| o-sch-12 | `m-skuldsanering-besluit` | systeemalternatief |
| o-sch-13 | `m-rijksuitvoerder` | herkomst ai |
| o-sch-14 | `m-inkomensbodem-schone-lei` | herkomst ai |

Verplichte IBO-instrumenten uit `verkenning.toets-2.md` (tabel S.1): On1 `m-betaalmomenten` (huidig coalitie), On2 `m-bkr-ondergrens-50`, On3 `m-verificatiegrens-krediet`, On4 `m-bnpl-leeftijd`, On5 `m-ibo-educatie-23`, I7 `m-verbod-verdienen-doorverkoop`, S3 `m-wsnp-begeleiding`. Daarnaast de overige praktische fiches I2, I3, I5, I6, I8, I10 en structurele vroegsignalering.

Ideeënregister: geen record met subthema `schulden`. IDEE-0003 betreft toeslagenstelsel en blijft `nieuw`.

## 4. Expertpakketten

- `p-expert-ibo-essentieel`: precies de zes essentiële maatregelen uit IBO tabel S.1.
- `p-expert-ibo-basis`: het samenhangende basispakket (zes plus veertien praktische). Gezamenlijk gemiddeld 179 mln plus PM in 2030 hoort in het ijkpunt, niet als extra maatregelbudget.

Geen maatregelen toegevoegd die de bron niet noemt. Partijvarianten zitten in andere pakketten.

## 5. SIGNAAL van de voorcheck

Na de herstelronde: `python3 scripts/voorcheck.py onderzoek/bestaanszekerheid/schulden`: 0 fouten, 0 signalen. De bedragen zijn horizonbedragen 2030/2035; het SP-pardon en de huidige financiële educatie staan op 0.

## 6. Twijfel en niet gevonden

- Nederlandse raming van IJslandse LTV-afschrijving, Zweedse skuldsanering en Britse Breathing Space: niet gevonden (gratis bronnen).
- IBO-fiches I4, I7, I8, I9, I10: PM of leeg; uitvoering geschat.
- Aparte SZW-regel voor alleen Wgs of alleen financiële educatie op 2030/2035: niet gevonden. Wel de aflopende envelop Geldzorgen, Armoede en Schulden en de gemeentelijke 199 mln (2022).
- Concrete schuldhulpfiches in Keuzes in Kaart: niet gevonden in de geopende PDF.
- PVV, FvD, JA21, BBB: geen eigen schuldhulpinstrument in de geopende programma's; steelman nationaal-conservatief heeft `geenStandpunt`.
- Evaluatie vroegsignalering 2025 en Ombudsmanrapport: genoemd in het nieuwsbericht, in deze run niet als pdf geopend.
