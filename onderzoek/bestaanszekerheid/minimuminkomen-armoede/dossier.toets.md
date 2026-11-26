# Dossiertoets minimuminkomen en armoede

Datum: 26 november 2026. Dossiertoets v1, methodiek 1.17.

## Reikwijdte en oordeel

**Oordeel: afgekeurd.** Getoetst zijn `dossier.json`, `resultaat.json`, `inventaris.json`, `inventaris.md`, `sjabloon.json`, `sjabloon-sleutel.json`, `spiegel.json`, de drie blinde scoringsruns, de spiegelrun en de bijbehorende bronbestanden. De toets omvat de beslissende maatregelen: het voorstel, geschrapt huidig beleid en de maatregelen die in de vaste gevoeligheidsvarianten wisselen. Status in `dossier.json` is op `afgekeurd` gezet.

Mechanische uitkomsten: voorcheck 0 fouten en 3 signalen; bronscript 3.304 verwijzingen, 3.042 ok en 262 citaten niet gevonden uit 13 broncitaten. Het rekenmodel rapporteert de waarschuwingen dat armoederisico onbegrensd 118 en armoedekloof 148 wordt. Ik heb de vaste varianten en marges uit `resultaat.json` gebruikt en geen variant zelf doorgerekend.

## Blokkerende punten

1. **Onverantwoorde optelling van effecten op dezelfde armoede-indicatoren. Route: onderzoeker.** Bestanden `scoring-1.json`, `scoring-2.json`, `scoring-3.json`, `scoring-spiegel.json` (velden `maatregelen[].effecten` en `overlapMet`), en `resultaat.json` (velden `voorstel`, `waarschuwingen`, `marges`). In het gekozen pakket verbeteren onder meer de verhoging van huurtoeslag, kindgebonden budget, verzilverbare algemene heffingskorting en bijstand dezelfde twee armoede-indicatoren. De runs leggen voor deze grote overdrachten onderling geen overlap vast; de opgegeven overlap betreft hoofdzakelijk verrekening, proactieve toekenning en ambtshalve uitvoering. De gebruikte CPB-ramingen zijn per maatregel berekend en onderbouwen niet dat hun effecten op dezelfde huishoudens boven op elkaar kunnen worden geteld. Dat is niet verantwoord bij een armoederisico-indicator met een vaste inkomensgrens: een huishouden dat door de ene overdracht boven die grens komt, kan niet nogmaals als gewonnen huishouden meetellen door een volgende maatregel. De modelwaarschuwing boven 110 bevestigt dat deze samenloop onderzocht moet worden. De marges voor onder meer verrekenservice (2,49), vaste en variabele verrekening (3,01) en kostendelersnorm (3,94) laten zien dat een beperkte correctie de pakketkeuze kan raken. Dit blokkeert wegens dubbeltelling en een fout die de score en pakketkeuze zichtbaar kan veranderen (H11.47a en b, H11.45). Verwerk de overlap in nieuwe blinde scoring van de geraakte maatregelen in alle runs; de herkomst blijft daarbij afgeschermd.

## Herstelpunten en verbeterpunten

- In de vaste gevoeligheid zonder armoederisico verandert het pakket. Dat is zichtbaar in `resultaat.json`; de variant is niet opnieuw berekend. De conclusie dat het voorstel robuust is, volgt de vastgelegde overlapmaat, maar de overlapblokkade hierboven maakt de onderliggende effectenset nog niet geschikt voor goedkeuring.
- De inventaristoets ronde 2 liet als herstelpunt staan dat AKW en WKB zijn begroot met bronjaren 2030 en 2031, terwijl H11.53 vraagt om de horizon 2030 en 2035. De huidige toelichtingen noemen nog steeds die jaren. Controleer de horizon in de volgende inhoudelijke stap. Een afwijking boven de H11.47-materialiteitsgrens is hier niet vastgesteld.
- Het resultaat noemt `methodiek: 1.14`, terwijl `dossierMethodiek` 1.17 vermeldt. De vaste varianten en maatregelmarges zijn wel aanwezig. Dit lijkt een verouderd versielabel zonder aangetoond effect op de berekening; herstel de metadata bij een volgende codecontrole.
- De drie voorcheck-signalen zijn nagezien. De hoge overlap van de twee basiskortingsmaatregelen en van de koppeling met minimumloon is niet relevant voor het hoofdvoorstel of de vaste varianten waarin de koppeling wordt gekozen. Het signaal over niet-gebruik en proactieve bijstand betreft een minderheidsrun en de effecten op niet-gebruik hebben geen schaal in het kader; de inventaris legt geen expliciet besluit over dit signaal vast. Leg die afweging vast als dit paar in een volgende pakketkeuze terugkomt.

## Kosten, budget en effecten

Voor de 24 maatregelen in de unie van huidig beleid, voorstel en vaste varianten zijn de kosten- en budgetvelden, hun bandbreedtes, dekkingsstatus en bronverwijzingen nagelopen. Maatschappelijke kosten onderscheiden overdrachten van uitvoeringslasten; geschatte uitvoering is als schatting met band gemarkeerd. De bronramingen en uitsplitsingen van de twee commissiepakketten zijn als zodanig herkenbaar. De voorgestelde huurtoeslag en WKB tellen samen op tot circa 6,0 miljard, overeenkomend met het bronpakket; de splitsing per instrument is een schatting. De verhoging van de bijstand is 1,7 miljard plus geschatte uitvoering. De verzilverbare AHK is 4,8 miljard plus geschatte uitvoering. De budgetraming voor ambtshalve bijstand is zichtbaar een schatting uit niet-gebruik en de bijstandspost, geen bronraming. Voor maatregelen zonder eigen dekking zijn de standaarddekkingen vermeld. Ik vond geen aantoonbare kosten- of budgetafwijking boven beide grenzen van H11.47 in de gecontroleerde bronbedragen. De overige uitvoeringsbedragen blijven onzeker maar zijn als schatting benoemd en vormen op zichzelf geen afkeurgrond.

De 13 broncitaten met scriptmeldingen zijn inhoudelijk steekproefsgewijs geopend. De niet-gevonden citaten uit CPB/SCP-rapporten 2020 en CPB 2023 betreffen tabelregels, kolomspaties en afgebroken zinnen; de genoemde bedragen en uitkomsten staan in de primaire PDF. Het citaat over een universeel basisinkomen staat in het CPB-overzicht over alternatieven voor het toeslagenstelsel. Het citaat over 170.000 niet-gebruikende huishoudens en 35 procent staat in de grafiek van het Inspectierapport uit 2021; tekstextractie zet de grafieklabels in een andere leesvolgorde. Het citaat van de Commissie sociaal minimum staat in de rapporttekst; de Rijksoverheid-link opent nu een landingspagina. Ik vond in deze steekproef geen bron die het geciteerde inhoudelijke punt tegenspreekt.

Tien gecontroleerde claims:
1. CPB 2023, tabel 1: 3 miljard euro huurtoeslag geeft -1,5 procentpunt personen in armoede, -1,3 punt kinderen en -0,2 procent arbeidsaanbod.
2. CPB 2023, tabel 1: 3 miljard euro kindgebonden budget geeft -0,8 punt personen, -2,3 punt kinderen en -0,4 procent arbeidsaanbod.
3. CPB 2023, tabel 1 en toelichting: bijstandsverhoging tot AOW-niveau is 1,7 miljard euro en geeft -0,7 punt personen, met -0,5 procent arbeidsaanbod.
4. CPB/SCP 2020, tabel 0.5 en A1a: de verzilverbare AHK is 4,8 miljard euro en de gemodelleerde armoedereductie is 16 procent onder de toen gebruikte SCP-definitie.
5. CPB/SCP 2020, huurtoeslag A3: verhogingen van 0,5 en 1,0 miljard verminderen personenarmoede met 5,2 en 11,2 procent; het citaat loopt door een pagina-einde.
6. CPB/SCP 2020, U1a/U1b: kostendelersnorm schrappen is als verslechtering voor het EMU-saldo en daling van armoede kwalitatief beschreven; de tabelrij is door kolomopmaak verdeeld.
7. CPB-overzicht toeslagen, paragraaf 2.3: het arbeidsaanbod daalt in de doorgerekende basisinkomenvarianten met meer dan 6 procent.
8. Commissie sociaal minimum I, advies: de commissie adviseert minimumuitkeringen te verhogen, maar doet geen precieze uitspraak over hoe het minimumloon moet meestijgen.
9. Inspectie SZW 2021, grafiek en p. 15: 170.000 huishoudens gebruiken de algemene bijstand niet, circa 35 procent van de rechthebbenden volgens de smalle definitie.
10. CPB/SCP 2020, tabel 0.5: het gerapporteerde effect van basisinkomenvariant 1 is -45,3 procent personenarmoede en -62,4 procent armoedetekort; dit is geen actuele meting en wordt hier alleen gebruikt als bronclaim voor de oudere variant.

## Runs, spiegel en dubbeltelling

De drie normale runs schatten meestal dezelfde richting, maar verschillen in grootte en in de keuze tussen indicatief en afgeleid. Dat verschil komt in de onzekerheidsbanden terecht. De spiegelrun gebruikt twee rechts-gecodeerde en twee links-gecodeerde maatregelen. Voor basisinkomen, uitsluiting wegens niet willen werken en de wachttijd voor immigranten blijft de richting gelijk; bij minder sancties verandert de richting voor beide armoede-indicatoren ten opzichte van de normale runs. Die maatregel zit niet in het voorstel of de vaste gevoeligheidsvarianten. De spiegelrun is volgens H11.40 onderdeel van de modelonzekerheid en ik vond geen patroon waarbij de spiegelrun de voorgestelde maatregelen systematisch bevoordeelt.

Neveneffecten zijn doorgaans beschreven als arbeidsaanbod of vrijheid, apart van het inkomensdeel dat de armoede-indicator meet. Ik vond in de beslissende maatregelen geen afzonderlijk aangetoonde dubbeltelling tussen die neveneffecten en de twee subdoelen. De blokkade betreft de optelling tussen maatregelen op dezelfde subdoelen, waarvoor de overlapfactoren ontbreken.

## Wat ik niet controleerde

Ik heb niet elk van de 3.304 bronverwijzingen opnieuw geopend en geen nieuwe berekening gemaakt. Niet-beslissende maatregelen zijn niet volledig inhoudelijk doorgelicht; voor de beslissende set heb ik de kosten- en budgetvelden nagelopen en representatieve primaire ramingen geopend. Ik heb geen juridische toets van elke maatregel uitgevoerd en geen pakket herrekend. De enige blokkade is de ontbrekende onderbouwing van overlap in de beslissende effectenset.
