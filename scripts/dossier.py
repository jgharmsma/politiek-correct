#!/usr/bin/env python3
"""Stelt dossier.json samen uit inventaris, sjabloon, sleutel en de blinde scoringsruns (methodiek H7 stap 4-5).

Gebruik: python3 scripts/dossier.py onderzoek/<thema>/<subthema> <versie> [toelichting]

Neemt per maatregel over: kosten met kostenStatus (4.4, v1.6), budgettair, dekking, doelBuitenSubthema en afbouw
(inventaris, H11.54-55) en de neutrale
instrumentvelden uit het sjabloon, zodat het gescoorde instrument uit het dossier zelf te reconstrueren is.
Zet S-nummers in de runs om naar maatregel-ID's. Wijzigt geen scoringsbestanden.
Een maatregel met `zelfdeAlsSchrappen` (H11.52d; één ID of een lijst) valt weg: het rekenmodel bekijkt het schrappen
van die huidige maatregel(en) al, dus een aparte afschaffingsmaatregel zou hetzelfde effect dubbel tellen.
"""
import json
import sys
from collections import Counter

D, versie = sys.argv[1], int(sys.argv[2])
toelichting = sys.argv[3] if len(sys.argv) > 3 else "Samengesteld door scripts/dossier.py."
lees = lambda f: json.load(open(f"{D}/{f}", encoding="utf8"))

sleutel = lees("sjabloon-sleutel.json")
inv = {m["id"]: m for m in lees("inventaris.json")["maatregelen"]}
sjabloon = {sleutel[m["id"]]: m for m in lees("sjabloon.json")["maatregelen"]}
pakketbron = lees("inventaris.json").get("pakketten", [])
meta = lees("inventaris.json")
thema, subthema = meta.get("thema"), meta.get("subthema")
# v1.12 (4.4): een inventaris onder methodiek 1.12 of later schat alle kosten; `onbekend` is daar een fout.
methodiek = str(meta.get("methodiekVersie") or "1.11")
v112 = tuple(int(x) for x in methodiek.split(".")) >= (1, 12)


def band(x):
    if not x or x.get("mlnPerJaar") is None:
        return None
    w = x["mlnPerJaar"]
    return {"waarde": w, "laag": x["laag"] if x.get("laag") is not None else w, "hoog": x["hoog"] if x.get("hoog") is not None else w}


samengevoegd = {mid: m["zelfdeAlsSchrappen"] for mid, m in inv.items() if m.get("zelfdeAlsSchrappen")}
for mid, hs in samengevoegd.items():
    for h in hs if isinstance(hs, list) else [hs]:
        assert h in inv and inv[h].get("onderdeelHuidigBeleid"), f"{mid}: zelfdeAlsSchrappen moet naar huidig beleid wijzen ({h})"
ids = sorted(set(sleutel.values()) - set(samengevoegd))
maatregelen, onbekend = [], []
for mid in ids:
    m = inv[mid]
    k = band(m.get("kosten"))
    status = (m.get("kosten") or {}).get("kostenStatus") or ("onbekend" if k is None else "bron")
    if status == "onbekend" or k is None:
        status, k = "onbekend", {"waarde": 0, "laag": 0, "hoog": 0}
        onbekend.append(mid)
        if v112:
            sys.exit(f"{mid}: kosten onbekend of ontbrekend in een inventaris onder methodiek {methodiek} (4.4, v1.12: altijd schatten)")
    s = sjabloon.get(mid, {})
    maatregelen.append({
        "id": mid,
        "naam": m.get("naam"),
        "onderdeelHuidigBeleid": bool(m.get("onderdeelHuidigBeleid")),
        "kosten": k,
        "kostenStatus": status,
        "budgettair": band(m.get("budgettair")),
        "dekking": m.get("dekking"),
        **({"vervangt": m["vervangt"]} if m.get("vervangt") else {}),
        **({"conflicteertMet": vast} if (vast := [c for c in m.get("conflicteertMet") or [] if c in ids and c != mid]) else {}),
        **({"doelBuitenSubthema": m["doelBuitenSubthema"]} if m.get("doelBuitenSubthema") else {}),
        **({"afbouw": m["afbouw"]} if m.get("afbouw") else {}),
        **({"verplichtDoor": m["verplichtDoor"]} if m.get("verplichtDoor") else {}),
        **({"kostenAfhankelijkVan": m["kostenAfhankelijkVan"]} if m.get("kostenAfhankelijkVan") else {}),
        "instrument": {v: s.get(v) for v in ("instrument", "doelgroep", "omvang", "looptijd")},
        "herkomst": m.get("herkomst", []),
    })

kader = json.load(open(f"{D}/../kader.json", encoding="utf8"))
gi = kader["groepsindeling"]
alleGroepen = {g["id"] for g in gi["groepen"] + (gi.get("extraIndeling") or {}).get("groepen", [])}
runs, soorten = [], Counter()
for f in ["scoring-1.json", "scoring-2.json", "scoring-3.json", "scoring-spiegel.json"]:
    r = lees(f)
    # Een S-nummer dat uit de sleutel is gehaald (maatregel niet meer in het sjabloon), valt weg.
    weg = sorted(m["id"] for m in r["maatregelen"] if m["id"] not in sleutel)
    if weg:
        print(f"{f}: niet meer in de sleutel, weggelaten: {weg}")
    r["maatregelen"] = [m for m in r["maatregelen"] if m["id"] in sleutel and sleutel[m["id"]] not in samengevoegd]
    for m in r["maatregelen"]:
        m["id"] = sleutel[m["id"]]
        for o in m.get("overlapMet") or []:
            o["maatregel"] = sleutel.get(o.get("maatregel"), o.get("maatregel"))
        m["overlapMet"] = [o for o in m.get("overlapMet") or [] if o["maatregel"] not in samengevoegd and o["maatregel"] in inv]
        m["conflicteertMet"] = [c for c in (sleutel.get(c, c) for c in m.get("conflicteertMet") or []) if c not in samengevoegd and c in inv]
        for e in m.get("effecten", []):
            soorten[e.get("soort") + ("+aanname" if e.get("aanname") else "")] += 1
    for m in r["maatregelen"]:
        mist = alleGroepen - {g["groep"] for g in m.get("groepseffecten", [])}
        if mist:
            print(f"WAARSCHUWING {f}: {m['id']} mist groepseffect voor {sorted(mist)} (telt als 0, H11.34)")
    runs.append(r)

# Een samengevoegde maatregel in een pakket betekent: het huidige beleid waar hij naar wijst, is geschrapt (H11.52d).
lijst = lambda x: x if isinstance(x, list) else [x]
geschrapt = lambda p: {h for x in p["maatregelIds"] if x in samengevoegd for h in lijst(samengevoegd[x])}
pakketten = [{"id": p["id"], "maatregelIds": [x for x in p["maatregelIds"] if x in ids and x not in geschrapt(p)]} for p in pakketbron]
json.dump(
    {"thema": thema, "subthema": subthema, "versie": versie, "methodiekVersie": methodiek, "status": "concept", "toelichting": toelichting,
     "kostenOnbekend": onbekend, "samengevoegd": [{"id": k, "zelfdeAlsSchrappen": v} for k, v in samengevoegd.items()],
     "maatregelen": maatregelen, "scoringen": runs, "pakketten": pakketten},
    open(f"{D}/dossier.json", "w", encoding="utf8"), ensure_ascii=False, indent=2,
)
print("effectsoorten", dict(soorten), "| kosten", dict(Counter(m["kostenStatus"] for m in maatregelen)))
# Toetsbaarheid (v1.12, H11.57): verdeling van richting en klasse van indicatieve effecten, per run, huidig beleid apart.
huidig = {m["id"] for m in maatregelen if m["onderdeelHuidigBeleid"]}
for r in runs:
    for kant, filt in (("huidig", lambda i: i in huidig), ("alternatief", lambda i: i not in huidig)):
        c = Counter(f'{e.get("richting")}{"~" if e.get("richtingOnzeker") else ""}/{e.get("klasse")}'
                    for m in r["maatregelen"] if filt(m["id"]) for e in m["effecten"] if e.get("soort") == "indicatief")
        print(f'run {r["run"]["nummer"]} ({r["run"]["soort"]}) {kant}:', dict(sorted(c.items())))
