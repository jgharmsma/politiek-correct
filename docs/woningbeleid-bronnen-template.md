# Woningbeleid Bronnen Template

Starterset met echte bronnen voor `woningbeleid` (beta). Deze set is een begin en nog niet volledig.

## Metadata

- Thema: Woningbeleid
- Versie: 0.1-beta
- Laatst bijgewerkt: 2026-03-27
- Eigenaar: Team PolitiekCorrect

## Bronregister

| ID | Categorie | Titel | URL | Datum | Uitgever | Type | Betrouwbaarheid | Claims |
|---|---|---|---|---|---|---|---|---|
| WON-001 | Officiele statistiek | CBS StatLine (algemene databron) | https://opendata.cbs.nl/statline/ | doorlopend | CBS | Datasetportaal | hoog | Basiscijfers woningvoorraad, demografie, inkomens |
| WON-002 | Officiele statistiek | CBS StatLine 83781NED (dynamische koopkracht) | https://opendata.cbs.nl/statline/#/CBS/nl/dataset/83781NED/table | doorlopend | CBS | Dataset | hoog | Context inkomens- en koopkrachtontwikkeling |
| WON-003 | Beleid/uitvoering | Programma Woningbouw | https://www.volkshuisvestingnederland.nl/documenten/2022/03/11/programma-woningbouw | 2022-03-11 | BZK / Volkshuisvesting NL | Beleidsdocument | hoog | Nationale bouwdoelen, regie, uitvoeringskaders |
| WON-004 | Beleid/uitvoering | Woondeals | https://www.volkshuisvestingnederland.nl/onderwerpen/woondeals | doorlopend | BZK / Volkshuisvesting NL | Overzichtspagina | hoog | Regionale afspraken, betaalbaarheidsdoelen |
| WON-005 | Beleid/uitvoering | Regionale versnellingstafels | https://www.volkshuisvestingnederland.nl/onderwerpen/aanpak-woningnood/versnellingstafels/regionale-versnellingstafels | doorlopend | BZK / Volkshuisvesting NL | Programmapagina | midden | Knelpunten en uitvoering woningbouwprojecten |
| WON-006 | Beleid/uitvoering | Leden Landelijke Versnellingstafel Woningbouw | https://www.volkshuisvestingnederland.nl/onderwerpen/aanpak-woningnood/versnellingstafels/leden-lvw | doorlopend | BZK / Volkshuisvesting NL | Programmapagina | midden | Governance en landelijke escalatie van knelpunten |
| WON-007 | Toezicht/juridisch | Autoriteit woningcorporaties (Aw) | https://www.ilent.nl/onderwerpen/autoriteit-woningcorporaties | doorlopend | ILT / Aw | Toezichtspagina | hoog | Kerntaak corporaties, financieel en governance toezicht |
| WON-008 | Toezicht/juridisch | Waarborgfonds Sociale Woningbouw (WSW) | https://www.wsw.nl/ | doorlopend | WSW | Sectorpagina | hoog | Borging, investeringsruimte en sectorrisico's |
| WON-009 | Financieel-economisch | CPB Koopkracht FAQ | https://www.cpb.nl/koopkracht-faq | doorlopend | CPB | Methodiek/FAQ | hoog | Methodiek koopkrachtduiding voor groepen |
| WON-010 | Financieel-economisch | Koopkracht, een kwestie van kwartjes | https://www.cpb.nl/publicatie/koopkracht-een-kwestie-van-kwartjes | 2024 | CPB | Publicatie | midden | Interpretatie statische vs dynamische koopkracht |
| WON-011 | Financieel-economisch | Uitbreiding heterogeniteit in koopkrachtberekeningen | https://www.cpb.nl/uitbreiding-heterogeniteit-koopkrachtberekeningen-een-verkenning | 2024 | CPB | Verkenning | midden | Verschillen tussen huishoudtypen (huur, energie, voedsel) |
| WON-012 | Beleid/uitvoering | Nationale Prestatieafspraken 2025-2035 | https://www.rijksoverheid.nl/documenten/rapporten/2024/12/02/nationale-prestatieafspraken-2025-2035 | 2024-12-02 | Rijksoverheid | Rapport | hoog | Nieuwbouw, betaalbaarheid, verduurzaming corporatiesector |
| WON-013 | Beleid/uitvoering | Kamerbrief over Nationale Prestatieafspraken 2024 | https://www.rijksoverheid.nl/documenten/kamerstukken/2024/12/11/kamerbrief-over-nationale-prestatieafspraken-2024 | 2024-12-11 | Rijksoverheid | Kamerstuk | hoog | Beleidsduiding, bijlagen en doorrekening-verwijzingen |

## Claim -> bron mapping

### Subthema 6.1 Betaalbaarheid en huurprijzen
- Claim: Huurprijsdruk en betaalbaarheid verschillen sterk per inkomensgroep.
  - Bronnen: WON-001, WON-002, WON-009, WON-011

### Subthema 6.2 Woningaanbod en nieuwbouw
- Claim: Structurele woningbouwversnelling vereist landelijke regie plus regionale uitvoering.
  - Bronnen: WON-003, WON-004, WON-005, WON-006

### Subthema 6.3 Grondbeleid en gemeenten
- Claim: Lokale uitvoeringscapaciteit en governance zijn randvoorwaardelijk voor realisatie.
  - Bronnen: WON-004, WON-005, WON-006, WON-013

### Subthema 6.4 Duurzaamheid woningvoorraad
- Claim: Verduurzaming in corporatie- en huurvoorraad vraagt financierbare langjarige afspraken.
  - Bronnen: WON-007, WON-008, WON-012, WON-013

### Subthema 6.5 Dakloosheid en sociale huisvesting
- Claim: Beschikbaarheid sociale huur en doorstroming hangen samen met regionale uitvoeringsafspraken.
  - Bronnen: WON-004, WON-005, WON-007, WON-012

## Kennislacunes register

| ID | Subthema | Groep/onderwerp | Waarom lacune | Benodigde data | Prioriteit |
|---|---|---|---|---|---|
| KL-WON-001 | 6.2/6.4 | Rijksbegrotingseffect per maatregelpakket | Geen uniforme openbare reeks met direct causale budgetimpact per interventie | Gestandaardiseerde budgetimpacttabellen per maatregeltype | hoog |
| KL-WON-002 | 6.1 | Effect van huurregulering op uitponding per regio | Data gefragmenteerd tussen marktpartijen, gemeenten en landelijke statistiek | Reproduceerbare landelijke uitpondingsreeks met regionale uitsplitsing | hoog |
| KL-WON-003 | 6.5 | Dakloosheidstrends op maatregelniveau | Beperkte frequentie en heterogene registratiemethodes | Eenduidige, periodieke registratie per doelgroep en regio | midden |

## Publicatie-check (beta basis)

- [ ] Minimaal 20 bronnen totaal
- [ ] Minimaal 1 bron per kerncategorie (statistiek, raming, beleid, financieel, juridisch)
- [ ] Minimaal 3 bronverwijzingen per geanalyseerde maatregel
- [ ] Alle `?`-scores gekoppeld aan kennislacune-item
- [ ] Link-check uitgevoerd (geen 404's)
