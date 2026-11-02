# Subthema verduurzaming-woningvoorraad, nieuwe versie, ronde 3

Toetser: pc-toetser (Finn). Datum: 2026-11-02.
Getoetst: `kader-subthema.json`, `kader-subthema.md` en `bronnen-kader.json`, het rapport `kader.toets-2.md` en de volledige laatste herstelcommit `83227e87184e3ed3efdb7293091edd9ffd5aca37` ten opzichte van zijn oudercommit.
Toetskader: `.claude/agents/pc-toetser.md`, `docs/methodiek.md` v1.6, inclusief H11.1-46, `docs/bronarchitectuur.md` en `onderzoek/README.md`. Voor de verwerking van de klimaatcheck en de genoemde bestemming zijn ook het bestaande rekenmodel en `onderzoek/klimaat-energie/kader.json` gelezen.

## Oordeel: **goedgekeurd**

Het enige blokkerende punt van ronde 2 is opgelost. Het productiedeel van verschoven uitstoot telt nu bij dezelfde woningmaatregel mee via de klimaatcheck, als neveneffect op D7. Die verwerking bestaat in het rekenmodel en beïnvloedt de pakketafweging in Wonen. De verwijzing naar een ontbrekende productiesectorindicator is als boekingsbestemming vervallen. Dezelfde veroorzaakte effecten zijn elders expliciet uitgesloten van een tweede beoordeling. In het herstel is geen nieuwe blokkerende fout gevonden.

## Blokkerende punten

Geen.

## Hercontrole van het blokkerende punt uit ronde 2

| Onderdeel van punt 1 | Controle | Resultaat |
|---|---|---|
| Productiedeel ontbreekt in de woningafweging | `toerekenregel.dossiers.wonen`, `bindend[2]`, `bindend[4]` en `KL-WON-1213` schrijven voor dat dit deel via de klimaatcheck van dezelfde woningmaatregel meetelt. §1 van de toelichting zegt hetzelfde | Opgelost |
| Bestemming is een ontbrekende sectorindicator | `dossiers.klimaatEnEnergie` erkent dat de nationale index geen afzonderlijke productiesectorindicator is en verwijst het productiedeel daar niet langer heen | Opgelost |
| Registratie bij een sector wordt verward met beleidsafweging | De nieuwe tekst onderscheidt de KEV-registratie van de afweging van de veroorzakende maatregel. De KEV ondersteunt de afbakening van de directe reeks; methodiek 5.5 en H11.6 dragen de verwerking via de check | Opgelost |
| Dubbeltelling van direct deel, productiedeel of nationale som | `bindend[0]` boekt directe tonnen alleen op `uitstoot-huishoudens`. `bindend[3]` sluit beide delen elders uit. `bindend[4]` sluit herhaling van directe tonnen in de check en een aparte tweede boeking van het productiedeel als D7-neveneffect uit. De sector blijft context | Sluitende regel voor de latere scoring |
| Ontbrekende kwantitatieve omvang | `nietIngevuld` en `KL-WON-1213` vereisen eerst zoeken naar direct gemeten of afgeleid bewijs en daarna een onderbouwde indicatieve check, met gezochte bronnen en toelichting | Toegestaan volgens 5.3 en H11.41; geen ontbrekend effect meer |

In `lib/rekenmodel/subthema.ts` koppelt `CHECK_DOEL` de klimaatcheck aan D7. De checkscore wordt opgenomen in de neveneffecten, ook wanneer een subdoel D7 als label heeft. `pakketwaarde` neemt die neveneffecten mee ten opzichte van huidig beleid. Een nieuwe koppeling met een ander dossier is voor deze route dus niet nodig. De scorer moet het resterende productiedeel invullen, zonder de directe emissiereductie daarin te herhalen. Dit rapport stelt geen effectgrootte of beleidsscore vast.

Het klimaatbestand is niet gewijzigd en zijn subthema's hebben status `niet-gepubliceerd`. De expliciete uitsluitingsregel blijft bij toekomstige scoring leidend. De nog aanwezige passage over overlapfactor 1 is geen automatische correctie tussen dossiers: het huidige model verwerkt overlap binnen een dossier. Dat was in ronde 2 al benoemd. De zelfstandige uitsluiting van een tweede effect maakt de herstelde boeking daarvan niet afhankelijk.

## Onafhankelijke bron- en cijfersteekproef

De laatste herstelcommit wijzigt geen cijferwaarden of bronregister, alleen de toerekening en toelichting. Als hercontrole van de eerdere cijferreparatie zijn de basislijnen en hun bronparameters opnieuw opgehaald. Op 2026-11-02 zijn WON-1202/1205/1207/1210/1211/1212/1213/1215/1251 rechtstreeks via HTTP geopend. Daarnaast is de CBS-reeks met dezelfde filters als WON-1210 opgehaald voor sector `A050127`. De webtool kon de aangevraagde URL's niet ophalen; rechtstreekse HTTP-ophaal slaagde. De pdf's zijn in geheugen met `pdftotext -layout` uitgelezen. Hellingen en percentielen zijn onafhankelijk in Python berekend.

| Nr. | Gecontroleerde claim | Bron en resultaat |
|---|---|---|
| 1 | Warm wonen, NL 2025: 21,3% | [Eurostat, WON-1202](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_mdes01?format=JSON&lang=EN&hhcomp=TOTAL&rskpovth=B_60&time=2025&unit=PC): Nederlandse waarde, personenpopulatie onder 60% mediaan, jaar en eenheid bevestigd |
| 2 | EU-27-schaal | Zelfde bron, uitsluitend de 27 lidstaten: P10/P25/P75/P90 opnieuw 8,14 / 10,40 / 25,25 / 32,20 |
| 3 | Warmtetrend en banden | [Eurostat, WON-1205](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_mdes01?format=JSON&lang=EN&hhcomp=TOTAL&rskpovth=B_60&geo=NL&unit=PC): tien waarden 2016-2025 bevestigd. Helling +1,7490909; begrensd midden 21,6 en bovengrenzen 34,4/47,5 kloppen |
| 4 | Beperkingen van de verdelingsindicator | [EPAH, WON-1207](https://energy-poverty.ec.europa.eu/sites/default/files/indicator-leaflets/Inability_to_keep_home_adequately_warm_EPAH_indicators_June24.pdf): subjectieve warmtebehoefte, ontbreken van oorzaken en ontbreken van intensiteit/frequentie bevestigd. Het kader noemt deze beperkingen |
| 5 | Huishouduitstoot en historische schaal | [CBS 85669NED](https://opendata.cbs.nl/statline/#/CBS/nl/dataset/85669NED), WON-1210, sector `1050010`, totaal broeikasgassen: 2025 = 11,8. Alle 25 waarden 2001-2025 bevestigd; P10/P25/P75/P90 opnieuw 12,56 / 16,5 / 20,9 / 22,1 |
| 6 | Huishoudelijke helling en herstel 2035 | Zelfde CBS-reeks: helling 2016-2025 = -0,7484848. Anker 11,077551 plus vijf jaar trend = 7,335127; met factor 1,5 op de helling = 5,463915. Midden begrensd op 11,8, band 5,5-11,8, bevestigd |
| 7 | Gebouwde omgeving en herstel 2035 | Zelfde CBS-tabel, sector `A050127`: 2025 = 16,3, helling -1,1157576. Vanaf anker 14,3: onbegrensd 8,721212, ondergrens 5,931818. Midden 16,3 en band 5,9-16,3 bevestigd |
| 8 | Emissie-eenheid | [CBS DataProperties, WON-1251](https://opendata.cbs.nl/ODataApi/odata/85669NED/DataProperties?$format=json): eenheid miljard kg CO2-equivalent, dus megaton. Het kader benoemt de afwijkende afrondingstekst in TableInfos |
| 9 | Voorlopige cijfers en herberekende reeks | [CBS TableInfos, WON-1211](https://opendata.cbs.nl/ODataApi/odata/85669NED/TableInfos?$format=json): 2025 voorlopig, t/m 2024 definitief; jaarlijkse herberekening van de hele reeks bevestigd |
| 10 | Populatie en overlap sectorcontext | [CBS Klimaatsectoren, WON-1212](https://opendata.cbs.nl/ODataApi/odata/85669NED/Klimaatsectoren?$format=json): gebouwde omgeving omvat huishoudens en diensten, exclusief vervoer. De context voorkomt dat huishoudtonnen intern tweemaal als subdoeleffect tellen |
| 11 | Gasafleiding huishoudens 2030 | [KEV 2026, WON-1215, §4.3, pdf-p. 107](https://www.pbl.nl/system/files/document/2026-09/pbl-2026-klimaat-en-energieverkenning-2026-6050.pdf): 196 PJ feitelijk, 217 na weercorrectie, 184 met band 152-218 in 2030. Vermenigvuldiging met 11,8/196 geeft 11,1 en 9,2-13,1. Evenredigheid blijft een benoemde aanname |
| 12 | Sectorprognose 2030 | Zelfde KEV, §4.3, pdf-p. 107: 14,3 met band 11,7-16,6, sectordoel 13,2 en kans circa 25% bevestigd; deze waarden gelden voor de hele sector |
| 13 | Informatie na 2030 | Zelfde KEV, §4.3, pdf-p. 114: huishoudelijk gas 104-181 PJ en sectoruitstoot 8-13 megaton in 2040. §1.4 bevestigt dat geen centrale rekenwaarde voor 2040 wordt gegeven. Geen officiële 2035-puntwaarde verzonnen |
| 14 | Registratie stroom en stadswarmte | Zelfde KEV, §4.3, pdf-p. 106: de emissies staan bij de producerende sector. Dat ondersteunt de directe indicatorafbakening. Het nieuwe meetellen via de woningcheck is herkenbaar een methodiekkeuze, geen vermeende KEV-effectraming |

De 2035-banden bevatten hun midden, het onbegrensde punt en het 2030-anker. Ze zijn breder dan de bijbehorende 2030-banden. De begrensde middens blijven expliciet onderscheiden van een PBL-verwachting. Geen nieuwe cijferfout gevonden.

## Overige controles en verbeterpunten

H11.1-46 is op toepasselijkheid nagelopen. De reparatie verandert geen schaal, richting, groepsindeling, kostenregel of aantallen subdoelen. De twee meetellende uitkomsten blijven warm wonen en directe huishouduitstoot; kosten en context tellen niet mee voor de grens van H11.38. De vrijheid-, toegangs- en bovenkantlacunes blijven benoemd. Het onderscheid tussen de populatie onder 60% mediaan en het eerste inkomenskwintiel blijft behouden. De groepscontrole uit ronde 2 wordt door dit herstel niet geraakt.

Een subsidie voor isolatie en een verplichte labelverbetering worden met dezelfde warmte- en uitstootindicatoren en dezelfde maatschappelijke kostendefinitie beoordeeld. De nieuwe klimaatcheck geldt ook voor verschuiving door een warmtepomp of warmtenet, ongeacht de herkomst van de maatregel. Geen voorkeursroute of gunstig effectteken is vooraf vastgelegd. Concrete kosten, incidentie, kwadranten, zes steelmans, blinde runs en spiegelrun worden pas in inventaris en scoring getoetst; deze kaderreparatie levert die niet op.

Niet blokkerend:

1. Schrijf de ondergrensformule bij gelegenheid expliciet als `anker2030 + 5 * 1,5 * helling`. De bestaande woorden over verlenging maal 1,5 zijn dubbelzinnig; de cijfers 5,5 en 5,9 kloppen.
2. Neem de uitsluiting van een tweede beoordeling letterlijk over in toekomstige sjablonen. Overlapfactor 1 vervangt geen uitsluiting tussen dossiers.
3. Houd de beperkingen van warm wonen, de Nederlandse historische uitstootmeetlat, de evenredigheidsaanname en de ontbrekende metingen zichtbaar. Eerlijk benoemde onzekerheid en toegestane indicatieve effecten zijn volgens H7 stap 5 geen afkeurgrond.

## Technische controle en afbakening

- Bronscript: `env TMPDIR="$PWD/onderzoek/wonen/verduurzaming-woningvoorraad" TSX_DISABLE_CACHE=1 node --import tsx scripts/bronnencheck.ts wonen onderzoek/wonen/verduurzaming-woningvoorraad/kader-subthema.json`. Resultaat: **53 verwijzingen, 53 ok, 0 fouten, 0 niet leesbaar**, exit 0.
- Gerichte bestaande rekenmodeltests: `env TMPDIR="$PWD/onderzoek/wonen/verduurzaming-woningvoorraad" TSX_DISABLE_CACHE=1 node --import tsx --test --test-name-pattern='neveneffecten tellen ook mee|v1.6: overlap geldt ook voor neveneffecten|H11.45: overlap' lib/rekenmodel/rekenmodel.test.ts`. Resultaat: **3 pass, 0 fail**, exit 0. Deze tests controleren meetellen naast een gelijk uitkomstlabel en overlap op neveneffecten. De specifieke koppeling van klimaatcheck aan D7 is aanvullend in de code gelezen.
- JSON, bron-ID's, bandvolgorde, fysieke bereiken en wijzigingsscope gecontroleerd. Alleen de bovenste status in `kader-subthema.json` is gewijzigd en dit rapport is toegevoegd. Geen applicatiecode gewijzigd; een applicatiebuild is niet van toepassing.
- Volgens de expliciete omgevingsnotitie geen git-schrijfacties uitgevoerd. De runner legt deze werkmapwijzigingen vast.

## Verslag aan de hoofdagent

Oordeel: goedgekeurd, nieuwe versie, ronde 3.
Blokkerende punten: geen.
