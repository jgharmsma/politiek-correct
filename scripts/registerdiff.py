#!/usr/bin/env python3
"""Verschilcontrole vóór het samenvoegen van een radartaak (methodiek H11.66, v1.17.1).

Gebruik: python3 scripts/registerdiff.py <basis-ref>     bijvoorbeeld HEAD

Vergelijkt onderzoek/ideeen/{register,bronnen-ideeen,inzendingen}.json in de werkmap met <basis-ref>. Een radar mag
alleen toevoegen: nieuwe ideeën (volgend nummer, status nieuw, maximaal MAX_NIEUW per run), nieuwe bronnen, extra
bronverwijzingen bij een bestaand idee, en inzendingen met status ontvangen afhandelen (verwerkt of afgewezen). Al het
andere (bestaand idee herschrijven, verwijderen of van status veranderen, bron wijzigen, inzending toevoegen of
wijzigen, quarantaine opheffen) is een FOUT: dan voegt scripts/radar.sh niets samen en kijkt de hoofdagent.
Exitcode 1 bij een FOUT.
"""
import json
import re
import subprocess
import sys

MAX_NIEUW = 40
basis = sys.argv[1]
M = "onderzoek/ideeen/"


def oud(f):
    r = subprocess.run(["git", "show", f"{basis}:{M}{f}"], capture_output=True, text=True)
    return json.loads(r.stdout) if r.returncode == 0 else None


def nieuw(f):
    return json.load(open(M + f, encoding="utf8"))


fouten = []
r0, r1 = oud("register.json"), nieuw("register.json")
a = {x["id"]: x for x in r0["ideeen"]}
b = {x["id"]: x for x in r1["ideeen"]}
for i, x in a.items():
    if i not in b:
        fouten.append(f"{i} verwijderd")
        continue
    y = b[i]
    for k in set(x) | set(y):
        if k == "bronnen":
            ob, nb = x.get("bronnen") or [], y.get("bronnen") or []
            if nb[: len(ob)] != ob:
                fouten.append(f"{i}: bestaande bronverwijzingen gewijzigd")
        elif x.get(k) != y.get(k):
            fouten.append(f"{i}: veld {k} gewijzigd")
nummers = [int(re.sub(r"\D", "", i) or 0) for i in a]
hoogste = max(nummers or [0])
toegevoegd = [i for i in b if i not in a]
if len(toegevoegd) > MAX_NIEUW:
    fouten.append(f"{len(toegevoegd)} nieuwe ideeën, meer dan {MAX_NIEUW}")
for i in toegevoegd:
    if int(re.sub(r"\D", "", i) or 0) <= hoogste:
        fouten.append(f"{i}: nieuw idee met een oud of hergebruikt nummer")
    if b[i].get("status") != "nieuw":
        fouten.append(f"{i}: nieuw idee met status {b[i].get('status')}")

o, n = oud("bronnen-ideeen.json"), nieuw("bronnen-ideeen.json")
ob = {x["id"]: x for x in o["bronnen"]}
nb = {x["id"]: x for x in n["bronnen"]}
for i, x in ob.items():
    if nb.get(i) != x:
        fouten.append(f"bron {i} gewijzigd of verwijderd")

oi, ni = oud("inzendingen.json"), nieuw("inzendingen.json")
if oi is not None:
    oz = {z["code"]: z for z in oi["inzendingen"]}
    nz = {z["code"]: z for z in ni["inzendingen"]}
    if set(nz) - set(oz):
        fouten.append("inzendingen toegevoegd door de radar")
    for c, z in oz.items():
        y = nz.get(c)
        if y is None:
            fouten.append(f"inzending {c} verwijderd")
            continue
        for k in ("code", "ontvangen", "thema", "instrument", "probleem", "mechanisme", "bron", "signalen"):
            if z.get(k) != y.get(k):
                fouten.append(f"inzending {c}: veld {k} gewijzigd")
        if z.get("status") != "ontvangen" and z != y:
            fouten.append(f"inzending {c} had status {z.get('status')} en is toch gewijzigd")
        if z.get("status") == "ontvangen" and y.get("status") not in ("ontvangen", "verwerkt", "afgewezen"):
            fouten.append(f"inzending {c}: status {y.get('status')} niet toegestaan")
        if y.get("status") == "verwerkt" and y.get("idee") not in b:
            fouten.append(f"inzending {c}: verwerkt als {y.get('idee')}, maar dat idee bestaat niet")

for f in fouten:
    print("FOUT", f)
print(f"registerdiff t.o.v. {basis}: {len(toegevoegd)} nieuwe ideeën, {len(nb) - len(ob)} nieuwe bronnen, {len(fouten)} fouten")
sys.exit(1 if fouten else 0)
