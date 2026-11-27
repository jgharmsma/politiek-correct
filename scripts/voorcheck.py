#!/usr/bin/env python3
"""Voorcheck op een dossier (v1.14, uitgebreid in v1.16): mechanische fouten vangen vóór rekenen en toetsen.

Gebruik: python3 scripts/voorcheck.py onderzoek/<thema>/<subthema>
Zonder dossier.json controleert het alleen de inventaris (v1.17); de onderzoeker draait dat vóór oplevering.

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
import os


def inventarischeck(inv):
    """v1.17: controles op de inventaris zelf, ook vóór er een dossier is (de onderzoeker draait dit vóór oplevering)."""
    f, s = [], []
    ms = {m["id"]: m for m in inv["maatregelen"]}
    ls = lambda x: [] if not x else x if isinstance(x, list) else [x]
    conf = {frozenset((i, c)) for i, m in ms.items() for c in ls(m.get("conflicteertMet"))}
    for i, m in ms.items():
        for veld in ("kosten", "budgettair"):
            b = m.get(veld)
            if not isinstance(b, dict) or not isinstance(b.get("mlnPerJaar"), (int, float)):
                if not (veld == "budgettair" and m.get("doelBuitenSubthema")):
                    f.append(f"{i}: {veld}.mlnPerJaar ontbreekt")
                continue
            w = b["mlnPerJaar"]
            if not b.get("laag", w) <= w <= b.get("hoog", w):
                f.append(f"{i}: {veld} band klopt niet (laag {b.get('laag')}, waarde {w}, hoog {b.get('hoog')})")
            t = json.dumps(b.get("toelichting") or "", ensure_ascii=False)
            if veld == "budgettair" and w != 0 and re.search(r"incidenteel|eenmalig|alleen (in )?20\d\d|daarna vervalt|tijdelijk", t, re.I):
                s.append(f"{i}: budgettair noemt een tijdelijk of eenmalig bedrag; is {w} het gemiddelde jaarbedrag in 2030 en 2035 (H11.53)?")
        k = m.get("kosten") or {}
        if not k.get("kostenStatus"):
            f.append(f"{i}: kosten.kostenStatus ontbreekt")
        if k.get("mlnPerJaar") == 0 and k.get("kostenStatus") == "bron" and not m.get("onderdeelHuidigBeleid"):
            s.append(f"{i}: kosten exact nul als bronwaarde; is de uitvoering aantoonbaar kosteloos (les 28)? Anders schatten.")
        if not m.get("onderdeelHuidigBeleid") and not m.get("dekking") and not m.get("doelBuitenSubthema"):
            f.append(f"{i}: dekking ontbreekt (4.4)")
        for veld, doelen in (("vervangt", ls(m.get("vervangt"))), ("conflicteertMet", ls(m.get("conflicteertMet"))),
                             ("dekking.vereist", ls((m.get("dekking") or {}).get("vereist"))),
                             ("kostenAfhankelijkVan", ls((m.get("kostenAfhankelijkVan") or {}).get("id")))):
            for d in doelen:
                if d not in ms:
                    f.append(f"{i}.{veld} verwijst naar {d}, die niet in de inventaris staat")
        for h in ls(m.get("vervangt")):
            if h in ms and not ms[h].get("onderdeelHuidigBeleid"):
                f.append(f"{i}.vervangt wijst naar {h}, dat geen huidig beleid is (H11.52e); gebruik conflicteertMet")
        ver = [x for x in ls((m.get("dekking") or {}).get("vereist")) if x in ms]
        for a in [i] + ver:
            for b2 in ver:
                if a != b2 and frozenset((a, b2)) in conf:
                    f.append(f"{i}: vereiste dekking {b2} conflicteert met {a}; het pakket kan nooit ontstaan")
        if re.search(r"pakket", (i + " " + (m.get("naam") or "")), re.I):
            s.append(f"{i}: lijkt een heel pakket als één maatregel; leg de onderdelen apart vast en de set onder pakketten (5.1)")
    for p in inv.get("pakketten") or []:
        ids_p = p.get("maatregelIds") or []
        for x in ids_p:
            if x not in ms:
                f.append(f"pakket {p.get('id')}: {x} staat niet in de inventaris")
        for a in ids_p:
            for b2 in ids_p:
                if a < b2 and frozenset((a, b2)) in conf and not (b2 in ls(ms.get(a, {}).get("vervangt")) or a in ls(ms.get(b2, {}).get("vervangt"))):
                    f.append(f"pakket {p.get('id')} bevat {a} en {b2}, die elkaar uitsluiten")
    return f, s


if not os.path.exists(f"{D}/dossier.json"):
    f, s = inventarischeck(inv)
    for x in f:
        print("FOUT", x)
    for x in dict.fromkeys(s):
        print("SIGNAAL", x)
    print(f"voorcheck inventaris {D}: {len(f)} fouten, {len(dict.fromkeys(s))} signalen")
    sys.exit(1 if f else 0)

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

# v1.17: een indicatief effect zonder klasse telt als 0; geven andere runs voor dezelfde maatregel en hetzelfde subdoel wel
# een effect, dan is de nul waarschijnlijk een vergissing (dossiertoets toeslagen, 27-11).
def heeft_effect(e):
    w = (e.get("2030") or {}).get("waarde")
    return bool(e.get("klasse")) or (isinstance(w, (int, float)) and w != 0) or bool(e.get("afleiding"))
per_paar = defaultdict(list)
for r in dos["scoringen"]:
    for m in r["maatregelen"]:
        for e in m.get("effecten") or []:
            per_paar[(m["id"], e.get("subdoel"))].append((r["run"]["nummer"], e))
# Sinds 27-11 heeft een expliciete 0 de vorm klasse "geen"; een indicatief effect zonder klasse is onvolledig.
for r in dos["scoringen"]:
    for m in r["maatregelen"]:
        for e in m.get("effecten") or []:
            if e.get("soort") == "indicatief" and not e.get("klasse") and e.get("richting") != "?":
                melding = f"run {r['run']['nummer']} {m['id']} op {e.get('subdoel')}: indicatief zonder klasse; geef een klasse of \"geen\" (expliciete 0)"
                # Al goedgekeurde dossiers van vóór deze regel: signaal; bij een nieuwe versie van het dossier een fout.
                (signalen if dos.get("status") == "goedgekeurd" else fouten).append(melding)
for (mid, sd), runs_e in per_paar.items():
    # Een onderbouwde nul (v1.17, zorg 27-11): de toelichting zegt waarom het effect onder de drempel of nul is.
    nulzin = re.compile(
        r"expliciete? 0|expliciete? nul|geen (meetbaar |aantoonbaar )?effect|verwaarloos|onder (de )?(helft van )?klein|\bnul\b|= ?0\b"
        r"|onder 0[,.]\d|daalt niet|niet aannemelijk|niet aantoonbaar|geen [a-z-]*(kanaal|instrument|volume)|geen volume"
        r"|verschuift .{0,40}\bniet\b|verandert .{0,40}\bniet\b|produceert geen|horizon(kas)? ?0|kolom leeg|zelfde (horizon|schaal|populatie)"
        r"|helft van klein|te klein (om|voor)|geen .{0,30}kanaal",
        re.I,
    )
    nul = [n for n, e in runs_e if e.get("soort") == "indicatief" and not e.get("klasse") and e.get("richting") != "?" and not nulzin.search(e.get("toelichting") or "")]
    anders = [n for n, e in runs_e if heeft_effect(e)]
    if nul and anders:
        fouten.append(f"{mid} op {sd}: run {nul} telt als 0 (indicatief zonder klasse), run {anders} geeft een effect; klasse vergeten?")

# Een lokaal bestand of een eigen formule is geen bron.
for r in dos["scoringen"]:
    for m in r["maatregelen"]:
        t = json.dumps(m, ensure_ascii=False)
        if "file://" in t or re.search(r'"citaat": "[^"]*(overlapfactor|aandeel_beide|min\(bereik)', t):
            fouten.append(f"run {r['run']['nummer']} {m['id']}: verwijst naar een lokaal bestand of citeert een eigen formule als bron")

# v1.17: samenloop. Veel maatregelen met een positief effect op hetzelfde subdoel zonder onderlinge overlap tellen in een
# pakket op alsof ze andere huishoudens raken (dossiertoets pilot bestaanszekerheid, 26-11).
for r in normaal:
    per = defaultdict(set)
    paren = set()
    for m in r["maatregelen"]:
        for e in m.get("effecten") or []:
            w = (e.get("2030") or {}).get("waarde")
            if e.get("richting") == "positief" or (isinstance(w, (int, float)) and w != 0):
                per[e["subdoel"]].add(m["id"])
        for o in m.get("overlapMet") or []:
            paren.add((frozenset((m["id"], o.get("maatregel"))), o.get("subdoel")))
    for sd, ms in per.items():
        n = len(ms)
        mogelijk = n * (n - 1) // 2
        gedekt = sum(1 for p, s2 in paren if s2 == sd and p <= ms)
        if n >= 6 and gedekt < 0.1 * mogelijk:
            signalen.append(f"run {r['run']['nummer']}: {n} maatregelen werken op {sd}, maar slechts {gedekt} van {mogelijk} paren hebben overlapMet; raken ze dezelfde mensen (H11.45)?")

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
                # Het rekenmodel telt dit als 0; scorers schrijven zo een expliciete nul. Alleen melden als de toelichting dat niet zegt.
                if not re.search(r"\b0\b|nul|geen effect|verwaarloos|onder (de )?helft", e.get("toelichting") or "", re.I):
                    signalen.append(f"run {n} {m['id']}: indicatief effect op {e.get('subdoel')} zonder klasse telt als 0; bedoeld?")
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
