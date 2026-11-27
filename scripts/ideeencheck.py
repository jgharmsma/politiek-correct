#!/usr/bin/env python3
"""Controle op het ideeënregister (v1.17) en de website-inzendingen (v1.17.1): formaat, verplichte velden, dubbele ID's en mogelijke dubbele ideeën.

Gebruik: python3 scripts/ideeencheck.py

FOUT (eerst herstellen) en SIGNAAL (mogelijk dubbel idee). Exitcode 1 bij een FOUT. Wijzigt niets.
"""
import json
import re
import sys
from difflib import SequenceMatcher
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from injectie import scan_object  # noqa: E402

THEMAS = {"wonen", "bestaanszekerheid", "economie", "zorg", "onderwijs", "jeugd-gezin", "klimaat-energie", "landbouw-natuur",
          "mobiliteit", "veiligheid", "migratie", "europa-defensie", "digitalisering", "democratie"}
SOORT = {"bijstelling", "systeemalternatief"}
HERKOMST = {"wetenschap", "student", "opinie", "denktank", "partijbureau", "uitvoerder", "belangenorganisatie", "burger",
            "buitenland", "journalistiek", "ai"}
STATUS = {"nieuw", "in-inventaris", "afgewezen"}
VERPLICHT = ("id", "datum", "thema", "instrument", "probleem", "mechanisme", "soort", "herkomst", "bewijs", "bronnen", "status")

map_ = Path("onderzoek/ideeen")
reg = json.load(open(map_ / "register.json", encoding="utf8"))
bronIds = {b["id"] for b in json.load(open(map_ / "bronnen-ideeen.json", encoding="utf8"))["bronnen"]}
pInz = map_ / "inzendingen.json"
inzendingen = json.load(open(pInz, encoding="utf8"))["inzendingen"] if pInz.exists() else []
inzCodes = {z["code"] for z in inzendingen}
ideeIds = {x.get("id") for x in reg["ideeen"]}
fouten, signalen = [], []
for z in inzendingen:
    c = z.get("code", "?")
    if z.get("status") not in ("ontvangen", "quarantaine", "verwerkt", "afgewezen"):
        fouten.append(f"inzending {c}: status {z.get('status')} niet in ontvangen, quarantaine, verwerkt, afgewezen")
    if z.get("status") == "verwerkt" and z.get("idee") not in ideeIds:
        fouten.append(f"inzending {c}: verwerkt, maar idee {z.get('idee')} staat niet in het register")
    if z.get("status") == "afgewezen" and not z.get("reden"):
        fouten.append(f"inzending {c}: afgewezen zonder reden")
gezien = set()
for x in reg["ideeen"]:
    i = x.get("id", "?")
    zonderBron = (x.get("herkomst") or {}).get("soort") == "ai" or bool(x.get("inzending"))
    for v in VERPLICHT:
        if x.get(v) in (None, "", []) and not (v == "bronnen" and zonderBron):
            fouten.append(f"{i}: {v} ontbreekt")
    if not re.fullmatch(r"IDEE-\d{4}", i):
        fouten.append(f"{i}: id heeft niet de vorm IDEE-nnnn")
    if i in gezien:
        fouten.append(f"{i}: id komt dubbel voor")
    gezien.add(i)
    if x.get("thema") not in THEMAS:
        fouten.append(f"{i}: onbekend thema {x.get('thema')}")
    if x.get("soort") not in SOORT:
        fouten.append(f"{i}: soort {x.get('soort')} niet in {sorted(SOORT)}")
    if (x.get("herkomst") or {}).get("soort") not in HERKOMST:
        fouten.append(f"{i}: herkomst.soort {(x.get('herkomst') or {}).get('soort')} niet in {sorted(HERKOMST)}")
    if x.get("status") not in STATUS:
        fouten.append(f"{i}: status {x.get('status')} niet in {sorted(STATUS)}")
    if x.get("status") in ("afgewezen", "in-inventaris") and not x.get("reden"):
        fouten.append(f"{i}: status {x['status']} zonder reden")
    for b in x.get("bronnen") or []:
        if b.get("id") not in bronIds:
            fouten.append(f"{i}: bron {b.get('id')} staat niet in bronnen-ideeen.json")
        if not b.get("citaat") or not b.get("vindplaats"):
            fouten.append(f"{i}: bron {b.get('id')} zonder citaat of vindplaats")
    if x.get("inzending") and x["inzending"] not in inzCodes:
        fouten.append(f"{i}: inzending {x['inzending']} staat niet in inzendingen.json")
    if x.get("inzending") and (x.get("herkomst") or {}).get("soort") != "burger":
        fouten.append(f"{i}: idee uit een inzending moet herkomst burger hebben")
    if chr(0x2014) in json.dumps(x, ensure_ascii=False):
        fouten.append(f"{i}: bevat een em dash")
    for veldpad, treffers in scan_object({k: x.get(k) for k in ("instrument", "probleem", "mechanisme", "bewijs", "reden")}):
        fouten.append(f"{i}: {veldpad} lijkt een instructie aan een AI ({', '.join(treffers)}); hoofdagent kijkt")

norm = lambda t: re.sub(r"[^a-z0-9 ]", "", (t or "").lower())
lijst = reg["ideeen"]
for a in range(len(lijst)):
    for b in range(a + 1, len(lijst)):
        x, y = lijst[a], lijst[b]
        if x.get("thema") == y.get("thema") and SequenceMatcher(None, norm(x.get("instrument")), norm(y.get("instrument"))).ratio() > 0.75:
            signalen.append(f"{x.get('id')} en {y.get('id')} lijken hetzelfde instrument: samenvoegen?")

for f in fouten:
    print("FOUT", f)
for s in signalen:
    print("SIGNAAL", s)
print(f"ideeencheck: {len(lijst)} ideeën, {len(fouten)} fouten, {len(signalen)} signalen")
sys.exit(1 if fouten else 0)
