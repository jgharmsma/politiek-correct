#!/usr/bin/env python3
"""Publieke versie van het ideeënregister en de inzendingen voor de site (/ideeen), methodiek H11.66 (v1.17.1).

Gebruik: python3 scripts/ideeen-publiek.py

Leest onderzoek/ideeen/register.json en onderzoek/ideeen/inzendingen.json en schrijft lib/data/ideeen.json met alleen
publieke velden: geen bronnenlijst, geen bron- of contacttekst van inzenders. Draai dit vóór elke deploy.
"""
import json
from pathlib import Path

reg = json.load(open("onderzoek/ideeen/register.json", encoding="utf8"))
p = Path("onderzoek/ideeen/inzendingen.json")
inz = json.load(open(p, encoding="utf8"))["inzendingen"] if p.exists() else []

ideeen = []
for x in reg["ideeen"]:
    ideeen.append({
        "id": x["id"], "datum": x.get("datum"), "thema": x.get("thema"), "subthema": x.get("subthema"),
        "instrument": x.get("instrument"), "probleem": x.get("probleem"), "soort": x.get("soort"),
        "herkomst": (x.get("herkomst") or {}).get("soort"), "status": x.get("status"),
        "reden": x.get("reden") if x.get("status") != "nieuw" else None, "inzending": x.get("inzending"),
    })
status = {i["code"]: {"status": i.get("status", "ontvangen"), "idee": i.get("idee"), "reden": i.get("reden"),
                      "ontvangen": (i.get("ontvangen") or "")[:10]} for i in inz}
uit = {"bijgewerkt": max([x["datum"] or "" for x in ideeen] + [s["ontvangen"] for s in status.values()] or [""]),
       "ideeen": ideeen, "inzendingen": status}
Path("lib/data/ideeen.json").write_text(json.dumps(uit, ensure_ascii=False, indent=1) + "\n", encoding="utf8")
print(f"lib/data/ideeen.json: {len(ideeen)} ideeën, {len(status)} inzendingen")
