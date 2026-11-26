# Inventaristoets minimuminkomen en armoede, ronde 2

Datum: 26 november 2026. Hertoets met beperkte reikwijdte, methodiek 1.17.

## Reikwijdte en oordeel

**Oordeel: goedgekeurd.** Getoetst zijn `inventaris.json`, `inventaris.md` en `bronnen-inventaris.json`. Deze ronde controleert uitsluitend de negen blokkerende punten van de eerste inventaristoets, een steekproef van de herstelpunten en zes gewijzigde of nieuwe bedragen tegen de genoemde bronnen. Een nieuwe brede rondgang is niet uitgevoerd. De mechanische controles zijn vooraf uitgevoerd: voorcheck 0 fouten en 0 signalen; bronscript 174 verwijzingen, alle ok.

## Eerdere blokkerende punten

1. **Basiskorting, route onderzoeker: opgelost.** Uitkeringsdeel en verrekenbaar belastingdeel staan als afzonderlijke, gekoppelde instrumenten met hun eigen horizonbedragen.
2. **Bestaande AKW en WKB, route onderzoeker: opgelost.** Beide regelingen staan als huidige maatregelen en in het huidige pakket; de vervangende kindregeling noemt ze expliciet.
3. **Expertpakketten, route onderzoeker: opgelost.** De pakketten zijn uitgesplitst in afzonderlijke instrumenten en als exacte samenstellingen opgenomen. De verdeling van de gezamenlijke pakketramingen over instrumenten is herkenbaar als schatting.
4. **Negatieve inkomstenbelasting, route onderzoeker: opgelost.** De inventaris beschrijft de bronvariant met hogere box-1-tarieven als dekking en gebruikt de AHK-raming van 4,8 miljard niet meer als ramingsbron voor alle kortingen.
5. **Instrumenten voor werken naast de bijstand, route onderzoeker: opgelost.** De gemeentelijke verrekenservice en verrekening met vaste en variabele bedragen zijn opgenomen en aan een pakket gekoppeld.
6. **Vast WKB-conflict, route onderzoeker: opgelost.** Het conflict tussen K3 en de WKB-afbouw is verwijderd; de inventaris vermeldt dat beide combineerbaar zijn en behoudt de vereiste dekking in het pakket.
7. **Vervanging en afhankelijke besparing, route onderzoeker: opgelost.** Het basisinkomen vervangt de huidige bijstandsmaatregel, niet de kandidaat-AHK; de handhavingsbesparing bij minder sancties is afhankelijk gemaakt van de bijstandsuitvoering.
8. **Uitvoeringskosten op nul als bronwaarde, route onderzoeker: opgelost in de gecontroleerde voorbeelden.** De genoemde nulramingen zijn als schattingen verwerkt, waaronder NIB, verzilverbare AHK en de partnertoets; geen maatregel heeft nog `kostenStatus: bron` met een nulbedrag.
9. **Incidentele WKB-post als jaarlijks bedrag, route onderzoeker: opgelost.** De WKB-verzachting van 150 miljoen is beperkt tot 2027 en heeft op de horizon 2030/2035 een budgettair bedrag van nul. De tijdelijke noodfondspost staat eveneens op nul op die horizon.

Geen van deze punten blijft blokkerend.

## Steekproef herstelpunten

- De basisinkomenomschrijving noemt ook afschaffing van hypotheekrenteaftrek, eigenwoningforfait en studiefinanciering.
- De K3-maatregel heet nu naar het derde kind en alleenstaande ouders; de leeftijdsvariant is uit de omschrijving verwijderd.
- Niet-gebruik is gekoppeld aan de meting van 1 januari 2018 en de publicatiedatum van het rapport uit 2021.
- De 2060-raming staat niet langer als onzekerheidsgrens voor het bedrag op de 2030/2035-horizon.
- De inventaris motiveert waarom `verplichtDoor` overal null is en benoemt de resterende onzekerheid over de voorgestelde kindregeling.

Deze steekproef geeft geen reden om de inventaris af te keuren.

## Bronsteekproef: zes gewijzigde of nieuwe bedragen

1. **AKW en WKB, BES-INV-002, tabel 101.** De begroting vermeldt voor AKW 5.049,130 miljoen in 2030 en 5.049,333 miljoen in 2031, en voor WKB 4.575,031 en 4.541,147 miljoen. De opgenomen basisbedragen volgen deze bronbedragen, met uitvoering als afzonderlijke schatting. Herstelpunt: de velden berekenen het gemiddelde van 2030 en 2031, terwijl H11.53 voor de kosten- en begrotingshorizon 2030 en 2035 voorschrijft. De afwijkende jaren staan openlijk in de toelichting en zijn geen bronverwisseling; corrigeer de horizon vóór het dossier.
2. **WKB-verzachting, BES-INV-002, tabel 6.** De bron boekt 150 miljoen in 2027; de inventaris beperkt dit tot dat jaar en boekt nul op de latere horizon. Correct.
3. **K3, BES-INV-006, tabel 0.1.** De bronvariant K3 heeft 0,3 miljard budgettair effect en 3,5 procentpunt daling van armoede onder personen. De inventaris neemt 300 miljoen plus een afzonderlijk geschatte 10 miljoen uitvoering op. Correct als bronbedrag en schatting herkenbaar gescheiden.
4. **Basiskorting uitkeringsdeel, BES-INV-005, GL-PvdA_234_b.** De bron noemt 4,0 miljard in 2030 en 2,0 miljard structureel. De inventaris neemt het gemiddelde van 3,0 miljard plus geschatte uitvoering op. Correct.
5. **Basiskorting belastingdeel, BES-INV-005, GL-PvdA_234_a.** De bron noemt 31,4 miljard in 2030 en 33,8 miljard structureel. De inventaris neemt het gemiddelde van 32,6 miljard op. Correct.
6. **Commissiepakketten, BES-INV-007, kaders 4.1 en 4.5.** De bron vermeldt voor pakket 1 ongeveer 6,2 miljard, met 1,5 miljard voor minimumloon en 1,7 miljard voor bijstand; pakket 2 is ongeveer 6,0 miljard. De twee pakkettotalen en deze afzonderlijke bronbedragen kloppen. De verdeling van de resterende pakketbedragen over kind- en huurtoeslaginstrumenten is in de inventaris als schatting gemarkeerd, niet als bronbedrag.

## Conclusie en begrenzing

De negen eerdere blokkades zijn opgelost en de steekproef toont geen nieuwe integriteitsfout. Status in `inventaris.json` is op `goedgekeurd` gezet. De inventaris is hiermee goedgekeurd voor de volgende stap, onder de herstelnotitie over de AKW/WKB-horizon; de volledige kosten- en effectentoets blijft bij de dossiertoets volgens H11.49.
