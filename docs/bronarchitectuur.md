# Bronarchitectuur (Beta Basis)

Dit document definieert de minimale bronstandaard voor analyses op PolitiekCorrect.
Doel: claims herleidbaar maken, bias verlagen en kennislacunes expliciet markeren.

## 1) Principes

- Gebruik primaire bronnen waar mogelijk (officiele datasets, wetten, rapporten).
- Elke inhoudelijke claim in laag 3 moet herleidbaar zijn naar ten minste 1 bron.
- Belangrijke claims (impact op groepen, budget, uitvoerbaarheid) moeten 2+ onafhankelijke bronnen hebben.
- Bij conflicterende bronnen: beide tonen, verschillen benoemen, geen geforceerde conclusie.
- Bij onvoldoende data: score `?` + kennislacune, nooit invullen op basis van gevoel.

## 2) Minimale bronmix per thema (streef: 20-40)

Gebruik onderstaande categorieen als baseline. De minimale aantallen zijn per thema.

1. Officiele statistiek (min 4)
   - CBS StatLine, Kadaster, Eurostat, etc.
2. Prognoses/ramingen (min 3)
   - ABF/PBL/CPB of vergelijkbaar.
3. Beleid en uitvoering (min 4)
   - Ministeries, uitvoeringsagenda's, voortgangsrapportages.
4. Financieel-economisch (min 3)
   - Koopkracht, woonlasten, budgetimpact, rente/financiering.
5. Toezicht/juridisch (min 2)
   - Toezichthouders, wetgeving, jurisprudentie, uitvoerbaarheidskaders.
6. Wetenschappelijke literatuur (min 3)
   - Peer-reviewed studies / methodisch sterke papers.
7. Regionale/operationele verdieping (min 3)
   - Woondeals, regionale dashboards, gemeentelijke uitvoeringsdata.
8. Politieke posities (geen minimum, wel volledig voor alle partijen met zetels)
   - Verkiezingsprogramma's, CPB Keuzes in Kaart, coalitieakkoord.
   - Alleen bron voor *wat een partij of kabinet wil*, nooit voor een feitelijke claim.

## 3) Kwaliteitschecks per bron

Per bron registreer je:

- Titel
- URL
- Publicatiedatum
- Uitgevende instantie
- Type (dataset, rapport, wet, beleidsbrief, paper)
- Betrouwbaarheid (hoog/midden/laag)
- Dekking (nationaal/regionaal/lokaal)
- Relevante claim(s) die op deze bron steunen
- Laatst gecontroleerd op geldigheid (datum)

## 4) Scoringsregels voor onderbouwing

- `Robuust`: claim heeft >=2 bronnen uit verschillende categorieen.
- `Beperkt`: claim heeft 1 bron of 2 bronnen uit dezelfde categorie.
- `Onzeker`: bronnen spreken elkaar tegen of zijn methodisch zwak.
- `Kennislacune`: onvoldoende bronbasis, markeer met `?`.

## 5) Publicatie-eisen voor Laag 3 (beta)

Een thema mag pas "volledige onderbouwing (basis)" tonen als:

- Minimaal 20 bronnen zijn opgenomen;
- Elke geanalyseerde maatregel ten minste 3 bronverwijzingen heeft;
- Alle `?`-scores een expliciete kennislacune-notitie hebben;
- Minstens 1 bron per categorie 1 t/m 5 aanwezig is.

## 6) Workflow voor agents

Zie `docs/methodiek.md` hoofdstuk 7 en `onderzoek/README.md`. Oorspronkelijke opzet:

1. Broninventarisatie per subthema (ruwe lijst).
2. Deduplicatie en kwaliteitslabeling.
3. Claim-to-source mapping.
4. Kennislacunes automatisch afleiden.
5. Maandelijkse link-check en datum-refresh.
