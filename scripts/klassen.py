#!/usr/bin/env python3
"""Grootteklassen van indicatieve effecten in de eenheid van elk subdoel (methodiek 5.3, v1.12), voor de scoringsopdracht.

Gebruik: python3 scripts/klassen.py onderzoek/<thema> <subthema>

Klasse = deel van de schaal (P90 - P10): klein 2%, middel 5%, groot 10%, zeer groot 20%. Zelfde getallen als
INDICATIEF_KLASSE in lib/rekenmodel/subthema.ts. Een verwacht effect onder de helft van klein krijgt geen effect (H11.57).
"""
import json
import sys

KLASSE = {"klein": 0.02, "middel": 0.05, "groot": 0.1, "zeer-groot": 0.2}
TELT = {"doel", "verdeling", "vrijheid"}

D, subthema = sys.argv[1], sys.argv[2]
kader = json.load(open(f"{D}/kader.json", encoding="utf8"))
st = next(s for s in kader["subthemas"] if s["id"] == subthema)
for sd in st["subdoelen"]:
    if sd.get("rol") not in TELT or not sd.get("schaal") or not sd.get("basislijn"):
        continue
    breedte = abs(sd["schaal"]["p90"] - sd["schaal"]["p10"])
    klassen = ", ".join(f"{k} ongeveer {v * breedte:.3g}" for k, v in KLASSE.items())
    print(f"- {sd['id']} ({sd.get('eenheid', '')}): {klassen}; onder {0.01 * breedte:.3g} geen effect.")
