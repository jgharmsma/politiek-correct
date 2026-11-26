#!/usr/bin/env python3
"""Getallencheck op een publiekstekst (v1.16): staat elk getal uit publiek.json in de data?

Gebruik: python3 scripts/getallencheck.py <thema> <subthema>

Leest onderzoek/<thema>/<subthema>/publiek.json en zoekt elk getal in de publicatiedata
(lib/data/publicatie/<thema>-<subthema>.json), het dossier, de inventaris, het kader, de signalering
en de geciteerde bronnen. Een getal telt als gevonden als een
datawaarde, afgerond op het aantal decimalen in de tekst, gelijk is; ook na omrekening van miljoen naar miljard of van een
fractie naar een percentage. Jaartallen en kleine telwoorden (tot en met 12) slaan we over. Niet gevonden is een SIGNAAL:
de schrijver zet het getal in de data of in publiek.herkomst.md, of haalt het weg. Exitcode 1 als er signalen zijn.
"""
import json
import re
import sys
from pathlib import Path

thema, subthema = sys.argv[1], sys.argv[2]
d = Path("onderzoek") / thema / subthema
bronnen = [Path("lib/data/publicatie") / f"{thema}-{subthema}.json", d / "dossier.json", d / "inventaris.json", d / "resultaat.json",
           d / "ijkpunt.json", d.parent / "kader.json", d.parent / "signalering.json", *d.glob("bronnen*.json"), *d.parent.glob("bronnen*.json")]
waarden = set()


def verzamel(o):
    if isinstance(o, bool):
        return
    if isinstance(o, (int, float)):
        waarden.add(float(o))
    elif isinstance(o, str):
        # Beide lezingen: punt als decimaalteken (Engels) en als duizendtalteken (Nederlands); ook spaties als scheiding.
        for g in re.findall(r"\d{1,3}(?:[. \u00a0]\d{3})+(?:,\d+)?|\d+(?:[.,]\d+)?", o):
            waarden.add(float(re.sub(r"[. \u00a0]", "", g).replace(",", ".")))
            if re.fullmatch(r"\d+[.,]\d+", g):
                waarden.add(float(g.replace(",", ".")))
    elif isinstance(o, dict):
        for v in o.values():
            verzamel(v)
    elif isinstance(o, list):
        for v in o:
            verzamel(v)


for b in bronnen:
    if b.exists():
        verzamel(json.load(open(b, encoding="utf8")))
herkomst = d / "publiek.herkomst.md"
if herkomst.exists():
    verzamel(herkomst.read_text(encoding="utf8"))

# Varianten van elke waarde: miljoen naar miljard, fractie naar procent, teken weg.
kandidaten = set()
for w in waarden:
    for x in (w, w / 1000, w * 100, w / 1e6, w / 1e9):
        kandidaten.add(abs(x))


def gevonden(tekst: str) -> bool:
    dec = len(tekst.split(",")[1]) if "," in tekst else 0
    getal = abs(float(tekst.replace(".", "").replace(",", ".")))
    return any(round(k, dec) == round(getal, dec) for k in kandidaten)


publiek = json.load(open(d / "publiek.json", encoding="utf8"))
signalen = []


def loop(o, pad=""):
    if isinstance(o, dict):
        for k, v in o.items():
            loop(v, f"{pad}.{k}")
    elif isinstance(o, list):
        for i, v in enumerate(o):
            loop(v, f"{pad}[{i}]")
    elif isinstance(o, str):
        for m in re.finditer(r"(?<![\w.,])-?\d{1,3}(?:\.\d{3})*(?:,\d+)?(?![\w])", o):
            t = m.group(0)
            kaal = t.lstrip("-")
            if re.fullmatch(r"(19|20)\d\d", kaal) or (re.fullmatch(r"\d+", kaal) and int(kaal) <= 12):
                continue
            if not gevonden(kaal):
                signalen.append(f"{pad}: {t} niet gevonden in de data (\"...{o[max(0, m.start() - 40):m.end() + 20]}...\")")


loop(publiek)
for s in signalen:
    print("SIGNAAL", s)
print(f"getallencheck {thema}/{subthema}: {len(signalen)} getallen niet in de data")
sys.exit(1 if signalen else 0)
