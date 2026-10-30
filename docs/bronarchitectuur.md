# Bronarchitectuur

Uitwerking van de bronregels uit `methodiek.md`. Bij verschil is de methodiek leidend. Formaten: `onderzoek/README.md`.

Doel: elke claim herleidbaar en controleerbaar maken, en kennislacunes eerlijk tonen. Kwaliteit gaat boven aantal: er zijn geen minimumaantallen bronnen, omdat die opvulling uitlokken.

## 1. Principes

- Primaire bronnen waar mogelijk: officiële statistiek, planbureaus, kamerstukken, wetten, peer-reviewed onderzoek.
- Elke feitelijke claim heeft minstens één bronverwijzing met letterlijk citaat en vindplaats.
- Spreken bronnen elkaar tegen: beide tonen, verschil benoemen, geen geforceerde conclusie.
- Onvoldoende data: score `?` of soort `indicatief`, plus een kennislacune. Nooit invullen op gevoel.
- Alleen bronnen opnemen die in dezelfde run zijn geopend.

## 2. Categorieën

| Categorie | Voorbeelden |
|---|---|
| statistiek | CBS StatLine, Eurostat, OESO, Kadaster |
| prognose | CPB, PBL, SCP, ABF |
| beleid | Kamerbrieven, begrotingen, uitvoeringsrapportages |
| financieel | Koopkracht, budgetimpact, financiering |
| juridisch | Wetten, jurisprudentie, toezichthouders, Raad van State |
| wetenschap | Peer-reviewed studies, methodisch sterke working papers |
| regionaal | Regionale dashboards, gemeentelijke data |
| politieke-positie | Verkiezingsprogramma's, CPB Keuzes in Kaart, coalitieakkoord. Alleen bron voor wat iemand wil, nooit voor een feit |

## 3. Eén zekerheidsschaal

| Zekerheid | Wanneer |
|---|---|
| hoog | Twee of meer onafhankelijke bronnen uit verschillende categorieën die overeenstemmen, of één officiële meting van precies deze grootheid |
| midden | Eén betrouwbare bron, of meerdere bronnen uit dezelfde categorie |
| laag | Bronnen spreken elkaar tegen, zijn methodisch zwak, of het effect is indicatief |

Kennislacune (`?`): geen bruikbare bron. Altijd met een registratie in `kennislacunes`.

## 4. Controle

1. **Bronscript** (code): haalt elke URL op en controleert of het citaat in de tekst voorkomt. Uitkomst gaat naar de toetser.
2. **Toetser**: controleert of het citaat de claim draagt.
3. **Maandelijks**: het bronscript draait opnieuw over gepubliceerde dossiers; kapotte of gewijzigde bronnen worden gemeld.

## 5. Publicatie-eisen laag 3

Een subthema wordt pas gepubliceerd als:

- kader en dossier `status: goedgekeurd` hebben;
- het bronscript geen onopgeloste fouten meldt;
- elke `?` en elk indicatief effect een kennislacune of toelichting heeft;
- elke maatregel kosten, dekking en de vier checks heeft.

## 6. Historie

`woningbeleid-bronnen-template.md` is de bronlijst van v0.1 en dient alleen als startpunt voor het Wonen-kader. `actuele-beleidsmonitor.md` is een ontwerp voor een latere fase.
