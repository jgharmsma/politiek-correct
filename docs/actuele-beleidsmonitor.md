# Actuele Beleidsmonitor (Beta)

Dit document beschrijft hoe PolitiekCorrect actuele beleidsontwikkelingen ophaalt, prioriteert en publiceert.

## 1) Doel

- Nieuwe en relevante beleidsontwikkelingen snel signaleren.
- Analysewerk prioriteren op maatschappelijke impact en uitvoerbaarheid.
- Transparant tonen welke bron een item triggert.

## 2) Bronnen (kernset)

1. Tweede Kamer (kamerstukken, moties, amendementen, debatten)
2. Eerste Kamer (wetsstatus, stemmingen, commissiebehandeling)
3. Rijksoverheid documenten (kamerbrieven, rapporten, beleidsnota's)
4. Open Overheid (centrale documentindex)
5. Officiele bekendmakingen (Staatscourant, Staatsblad)

## 3) Updatefrequentie

- Hoog-dynamisch (Kamerstukken/stemmingen): 2x per dag
- Documentbronnen (Rijksoverheid/Open Overheid): dagelijks
- Juridische publicaties (bekendmakingen): dagelijks

## 4) Prioriteringsscore (0-100)

Gebruik een gewogen score:

- Publieke impact (0-30)
- Financiele impact (0-20)
- Urgentie / tijdsdruk (0-20)
- Juridische hardheid (0-15)
- Databeschikbaarheid voor analyse (0-15)

### Prioriteitsklassen

- 75-100: Hoog (direct analyseren)
- 50-74: Midden (binnen 72 uur)
- 0-49: Laag (monitoren / backlog)

## 5) Workflow

1. Ingest: nieuwe items ophalen per bron.
2. Normalisatie: datum, type, domein en URL standaardiseren.
3. Deduplicatie: zelfde onderwerp over meerdere bronnen clusteren.
4. Scoring: prioriteit berekenen.
5. Publicatie: tonen op pagina "Beleid monitor".
6. Doorzetting: items met hoge score naar analyse-pipeline.

## 6) Datamodel (minimum)

- id
- titel
- datum
- bron
- type
- domein (bijv. wonen, zorg, energie)
- prioriteit (laag/midden/hoog)
- status (nieuw/in beoordeling/in analyse/afgerond)
- url

## 7) Beta-afbakening

- In beta tonen we een compacte monitor met handmatig gevalideerde items.
- Volledige automatische ingest en clustering volgt in latere fase.
