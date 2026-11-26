#!/usr/bin/env python3
"""Voorcheck op een dossier (v1.14, uitgebreid in v1.16): mechanische fouten vangen vóór rekenen en toetsen.

Gebruik: python3 scripts/voorcheck.py onderzoek/<thema>/<subthema>

Leest inventaris.json en dossier.json. Meldt FOUT (eerst herstellen) en SIGNAAL (hoofdagent beslist, toetser kijkt mee).
Exitcode 1 bij een FOUT. Wijzigt niets. De toetser besteedt zijn tijd daarna aan het oordeel, niet aan deze punten.
"""
import json
import re
import sys
from collections import defaultdict

D = sys.argv[1]
lees = lambda f: json.load(open(f"{D}/{f}", encoding="utf8"))
inv = lees("inventaris.json")
dos = lees("dossier.json")
im = {m["id"]: m for m in inv["maatregelen"]}
ids = {m["id"] for m in dos["maatregelen"]}
dm = {m["id"]: m for m in dos["maatregelen"]}
huidig = {i for i, m in dm.items() if m["onderdeelHuidigBeleid"]}
fouten, signalen = [], []
lijst = lambda x: [] if not x else x if isinstance(x, list) else [x]

# Methodiekversie: de laatste regel van de versietabel in docs/methodiek.md.
versies = re.findall(r"^\| (\d+\.\d+(?:\.\d+)?) \|", open("docs/methodiek.md", encoding="utf8").read(), re.M)
huidigeVersie = max(versies, key=lambda v: tuple(map(int, v.split("."))))
mv = str(inv.get("methodiekVersie") or "")
if tuple(map(int, mv.split(".")[:2] or [0])) < tuple(map(int, huidigeVersie.split(".")[:2])):
    signalen.append(f"methodiekVersie {mv} in de inventaris, methodiek staat op {huidigeVersie}")

# Verwijzingen naar maatregelen die niet in het dossier staan.
for i, m in dm.items():
    for veld, doelen in (("vervangt", lijst(m.get("vervangt"))), ("conflicteertMet", lijst(m.get("conflicteertMet"))),
                         ("dekking.vereist", lijst((m.get("dekking") or {}).get("vereist"))),
                         ("kostenAfhankelijkVan", lijst((m.get("kostenAfhankelijkVan") or {}).get("id")))):
        for d in doelen:
            if d not in ids:
                fouten.append(f"{i}.{veld} verwijst naar {d}, die niet in het dossier staat")

# Budgettair effect ontbreekt (harde regel 3 niet toetsbaar).
for i, m in dm.items():
    if m.get("budgettair") is None and not m.get("doelBuitenSubthema"):
        fouten.append(f"{i}: budgettair ontbreekt")

# Runs: instructieHash aanwezig en gelijk.
hashes = {r["run"]["nummer"]: r["run"].get("instructieHash") for r in dos["scoringen"]}
if not all(hashes.values()):
    signalen.append(f"instructieHash ontbreekt in run {[n for n, h in hashes.items() if not h]}")
if len({h for h in hashes.values() if h}) > 1:
    signalen.append(f"instructieHash verschilt tussen runs: {hashes}")

# Vaste structuur: conflicten en vervangt.
vast = set()
for i, m in dm.items():
    for c in lijst(m.get("conflicteertMet")):
        vast.add(frozenset((i, c)))
    for h in lijst(m.get("vervangt")):
        vast.add(frozenset((i, h)))
vervangers = defaultdict(set)
for i, m in dm.items():
    for h in lijst(m.get("vervangt")):
        vervangers[h].add(i)
for vs in vervangers.values():
    for a in vs:
        for b in vs:
            if a < b:
                vast.add(frozenset((a, b)))

# Conflicten die een minderheid van de normale runs noemt en die niet vast zijn vastgelegd: beslis vast conflict of overlap.
normaal = [r for r in dos["scoringen"] if r["run"].get("soort") == "normaal"]
genoemd = defaultdict(set)
for r in normaal:
    for m in r["maatregelen"]:
        for c in m.get("conflicteertMet") or []:
            if c != m["id"]:
                genoemd[frozenset((m["id"], c))].add(r["run"]["nummer"])
for paar, rs in sorted(genoemd.items(), key=lambda x: sorted(x[0])):
    if paar not in vast and len(rs) * 2 <= len(normaal):
        signalen.append(f"conflict {' en '.join(sorted(paar))} alleen in run {sorted(rs)}: vastleggen of bewust overlap laten")

# Hoge overlap (>= 0,7) zonder vast conflict: doen ze grotendeels hetzelfde (H11.45)?
hoog = defaultdict(set)
for r in dos["scoringen"]:
    for m in r["maatregelen"]:
        for o in m.get("overlapMet") or []:
            paar = frozenset((m["id"], o.get("maatregel")))
            if (o.get("factor") or 0) >= 0.7 and paar not in vast:
                hoog[paar].add(str(r["run"]["nummer"]))
for paar, rs in sorted(hoog.items(), key=lambda x: sorted(x[0])):
    signalen.append(f"overlap 0,7 of meer tussen {' en '.join(sorted(paar))} (run {', '.join(sorted(rs))}): conflict (H11.45)?")

# Pakketten met een vast conflict, na de stap van het rekenmodel: een variant in het pakket laat de maatregel die hij vervangt vallen (6.1).
doelVan = {frozenset((i, h)) for i, m in dm.items() for h in lijst(m.get("vervangt"))}
for p in dos.get("pakketten") or []:
    s = [a for a in p["maatregelIds"] if not any(a in lijst(dm[v].get("vervangt")) for v in p["maatregelIds"] if v in dm)]
    for a in s:
        for b in s:
            if a < b and frozenset((a, b)) in vast - doelVan:
                fouten.append(f"pakket {p['id']} bevat {a} en {b}, die elkaar uitsluiten")

# Tekst die naar een andere maatregel verwijst als alternatief, zonder vaste koppeling.
woorden = re.compile(r"niet optellen|niet samen|in plaats van|vervangt|alternatief|dubbel|telt één keer|een van beide|naast", re.I)
for i, m in im.items():
    if i not in ids:
        continue
    tekst = json.dumps({k: m.get(k) for k in ("omschrijving", "toelichting", "kosten")}, ensure_ascii=False)
    if not woorden.search(tekst):
        continue
    for ander in sorted(set(re.findall(r"m-[a-z0-9-]+[a-z0-9]", tekst)) & ids - {i}):
        if frozenset((i, ander)) not in vast and not (dm[i].get("kostenAfhankelijkVan") or {}).get("id") == ander:
            signalen.append(f"{i} noemt {ander} in een zin over samenloop, zonder conflicteertMet, vervangt of kostenAfhankelijkVan")

# Besparing die afhangt van een andere maatregel (H11.60).
for i, m in im.items():
    if i in ids and not m.get("kostenAfhankelijkVan"):
        t = json.dumps(m.get("kosten") or {}, ensure_ascii=False)
        if re.search(r"besparing", t, re.I) and re.search(r"opvang|toeslag|uitkering|subsidie", t, re.I):
            signalen.append(f"{i}: kosten bevatten een besparing op een andere regeling; hangt die af van een maatregel die geschrapt kan worden (kostenAfhankelijkVan)?")

# Huidig beleid dat op hoger recht lijkt te steunen zonder verplichtDoor.
for i in sorted(huidig):
    m = im[i]
    tekst = (m.get("naam") or "") + " " + (m.get("omschrijving") or "")
    if re.search(r"richtlijn|EU-|Europese|verordening|verdrag", tekst) and not m.get("verplichtDoor"):
        signalen.append(f"{i} lijkt hoger recht uit te voeren; verplichtDoor zetten als schrappen strijdig is (6.2 regel 2)")

# v1.16: velden die bij Wonen het vaakst tot een afgekeurde toets leidden (kosten, budget, dekking, horizons, groepen).
import os
kpad = os.path.join(os.path.dirname(D.rstrip("/")), "kader.json")
kader = json.load(open(kpad, encoding="utf8")) if os.path.exists(kpad) else None
st = next((x for x in (kader or {}).get("subthemas", []) if x["id"] == dos.get("subthema")), None)
subdoelIds = {sd["id"] for sd in st["subdoelen"]} if st else None
groepIds = {g["id"] for g in kader["groepsindeling"]["groepen"]} if kader else set()

def band(naam, b, i):
    if not isinstance(b, dict) or not isinstance(b.get("waarde"), (int, float)):
        fouten.append(f"{i}: {naam} heeft geen getal als waarde")
        return
    laag, hoog, w = b.get("laag", b["waarde"]), b.get("hoog", b["waarde"]), b["waarde"]
    if not laag <= w <= hoog:
        fouten.append(f"{i}: {naam} band klopt niet (laag {laag}, waarde {w}, hoog {hoog})")

for i, m in dm.items():
    band("kosten", m.get("kosten"), i)
    if m.get("budgettair") is not None:
        band("budgettair", m["budgettair"], i)
    if not m.get("kostenStatus"):
        signalen.append(f"{i}: kostenStatus ontbreekt (bron, geschat of onbekend)")
    k = m.get("kosten") or {}
    if m.get("kostenStatus") == "geschat" and k.get("waarde") and k["waarde"] > 0 and (k.get("laag", k["waarde"]) > k["waarde"] / 2 or k.get("hoog", k["waarde"]) < k["waarde"] * 2):
        signalen.append(f"{i}: geschatte kosten met een band smaller dan de helft tot het dubbele; is het volume bekend (4.4, H11.46)?")
    if not m["onderdeelHuidigBeleid"] and not m.get("dekking") and not m.get("doelBuitenSubthema"):
        fouten.append(f"{i}: dekking ontbreekt (4.4)")

for r in dos["scoringen"]:
    n = r["run"]["nummer"]
    gezien = defaultdict(int)
    for m in r["maatregelen"]:
        gezien[m["id"]] += 1
        for e in m.get("effecten") or []:
            if subdoelIds is not None and e.get("subdoel") not in subdoelIds:
                fouten.append(f"run {n} {m['id']}: effect op onbekend subdoel {e.get('subdoel')}")
            if e.get("soort") in ("direct-gemeten", "afgeleid") and not (e.get("2030") and e.get("2035")) and not e.get("afleiding"):
                fouten.append(f"run {n} {m['id']}: {e.get('soort')} effect op {e.get('subdoel')} mist 2030 of 2035")
            if e.get("soort") == "indicatief" and e.get("richting") != "?" and not e.get("klasse"):
                fouten.append(f"run {n} {m['id']}: indicatief effect op {e.get('subdoel')} zonder klasse")
        for x in m.get("neveneffecten") or []:
            if not -2 <= (x.get("score") or 0) <= 2:
                fouten.append(f"run {n} {m['id']}: neveneffect {x.get('uitkomstdoel')} buiten -2..2")
        ontbreekt = groepIds - {g["groep"] for g in m.get("groepseffecten") or []}
        if ontbreekt:
            fouten.append(f"run {n} {m['id']}: groepseffect ontbreekt voor {sorted(ontbreekt)}")
    for i in ids:
        if gezien[i] != 1:
            fouten.append(f"run {n}: {i} staat er {gezien[i]} keer in")

for f in fouten:
    print("FOUT", f)
for s in dict.fromkeys(signalen):
    print("SIGNAAL", s)
print(f"voorcheck {D}: {len(fouten)} fouten, {len(dict.fromkeys(signalen))} signalen")
sys.exit(1 if fouten else 0)
