#!/usr/bin/env python3
"""Inzendingen in quarantaine bekijken, vrijgeven of afwijzen (methodiek H11.66, v1.17.1).

Gebruik:
  python3 scripts/inzending.py lijst                      inzendingen in quarantaine, met de signalen van de scanner
  python3 scripts/inzending.py vrijgeven <code>           naar status ontvangen: de volgende radar verwerkt haar
  python3 scripts/inzending.py afwijzen <code> <reden>    naar status afgewezen; de reden staat publiek op /ideeen

Een mens beslist over quarantaine. De tekst wordt hier alleen getoond, nooit uitgevoerd. Wijzigt alleen
onderzoek/ideeen/inzendingen.json; committen doet de gebruiker of de hoofdagent.
"""
import json
import sys

P = "onderzoek/ideeen/inzendingen.json"
d = json.load(open(P, encoding="utf8"))
actie = sys.argv[1] if len(sys.argv) > 1 else "lijst"

if actie == "lijst":
    q = [z for z in d["inzendingen"] if z.get("status") == "quarantaine"]
    for z in q:
        print(f"== {z['code']} ({z.get('ontvangen', '')[:10]}, thema {z.get('thema')}) signalen: {', '.join(z.get('signalen', []))}")
        for v in ("instrument", "probleem", "mechanisme", "bron"):
            if z.get(v):
                print(f"   {v}: {z[v]!r}")
    print(f"{len(q)} in quarantaine")
    sys.exit(0)

code = sys.argv[2] if len(sys.argv) > 2 else ""
z = next((x for x in d["inzendingen"] if x["code"] == code), None)
if not z:
    sys.exit(f"onbekende code {code}")
if z.get("status") != "quarantaine":
    sys.exit(f"{code} staat niet in quarantaine maar op {z.get('status')}")
if actie == "vrijgeven":
    z["status"] = "ontvangen"
    z["vrijgegeven"] = True
elif actie == "afwijzen" and len(sys.argv) > 3:
    z["status"] = "afgewezen"
    z["reden"] = " ".join(sys.argv[3:])
else:
    sys.exit(__doc__)
json.dump(d, open(P, "w", encoding="utf8"), ensure_ascii=False, indent=2)
open(P, "a", encoding="utf8").write("\n")
print(f"{code}: {z['status']}")
