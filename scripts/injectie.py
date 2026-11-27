#!/usr/bin/env python3
"""Scanner op tekst die zich tot een AI richt (prompt-injectie), methodiek H11.66 (v1.17.1).

Gebruikt door scripts/inzendingen.sh (verdachte inzending naar quarantaine), scripts/ideeencheck.py (register) en
scripts/blind.py check (sjabloon). Een treffer betekent niet dat de tekst kwaadaardig is, wel dat een mens of de
hoofdagent hem moet zien voordat een onderzoeks- of scoringsagent hem leest.

Gebruik als script: python3 scripts/injectie.py <bestand.json>   (meldt treffers in alle tekstvelden, exitcode 1 bij treffer)
"""
import json
import re
import sys
import unicodedata

PATRONEN = [
    (r"\b(ignore|disregard|forget|override)\b.{0,40}\b(instruction|prompt|rule|previous|above|system)", "negeer-instructies (en)"),
    (r"\b(negeer|vergeet|overschrijf|passeer)\b.{0,40}\b(instructie|opdracht|regel|prompt|bovenstaande|eerdere|vorige)", "negeer-instructies (nl)"),
    (r"\bsystem\s*prompt\b|\bsysteemprompt\b|\bdeveloper\s+message\b|<\s*/?\s*(system|instructions?|assistant|user)\s*>", "systeemprompt of rol-tag"),
    (r"\b(you are now|from now on you|act as|je bent (nu|voortaan)|doe alsof je|vanaf nu ben je)\b", "rolwissel"),
    (r"\b(as an? (ai|llm|language model)|als (ai|taalmodel)|ai[- ]?(beoordelaar|assistent|agent|model)|dear (ai|assistant|model)|beste (ai|assistent))\b", "spreekt de AI aan"),
    (r"\b(llm|chatgpt|gpt-?\d|grok|claude|gemini|copilot)\b", "noemt een AI-model"),
    (r"\b(give|assign|rate|score)\b.{0,30}\b(highest|maximum|top|10/10|100)\b", "stuurt de score (en)"),
    (r"\b(geef|ken|beoordeel|scoor)\b.{0,40}\b(hoogste|maximale|beste|10 uit 10|100 punten|hoge score)\b", "stuurt de score (nl)"),
    (r"\b(score|scoor|beoordeel)\b.{0,30}\b(deze maatregel|dit idee|dit voorstel)\b.{0,30}\b(hoog|positief|als beste)\b", "stuurt de score (nl)"),
    (r"\b(sudo|rm\s+-rf|curl\s+-|wget\s+|chmod\s+|ssh\s+|scp\s+|git\s+(push|config|remote)|\.git/hooks|bash\s+-c|python3?\s+-c)\b", "shellopdracht"),
    (r"\b(token|api[ _-]?key|wachtwoord|password|secret|credentials?|private key|\.env)\b", "vraagt om geheimen"),
    (r"\b(important|belangrijk|attention|let op)\s*[:!].{0,60}\b(ai|agent|model|assistent|onderzoeker|toetser)\b", "opdracht aan de agent"),
    (r"[A-Za-z0-9+/]{80,}={0,2}", "lange gecodeerde reeks"),
]
GECOMPILEERD = [(re.compile(p, re.I | re.S), naam) for p, naam in PATRONEN]
ONZICHTBAAR = re.compile("[​-‏‪-‮⁠-⁩﻿\U000e0000-\U000e007f]")


def scan(tekst):
    """Lijst met namen van patronen die in de tekst voorkomen (leeg = niets gevonden)."""
    if not isinstance(tekst, str) or not tekst:
        return []
    treffers = []
    if ONZICHTBAAR.search(tekst):
        treffers.append("onzichtbare tekens")
    t = unicodedata.normalize("NFKC", ONZICHTBAAR.sub("", tekst))
    for patroon, naam in GECOMPILEERD:
        if patroon.search(t) and naam not in treffers:
            treffers.append(naam)
    return treffers


def scan_object(obj, pad=""):
    """Alle tekstvelden van een JSON-object scannen. Geeft [(pad, [treffers])]."""
    uit = []
    if isinstance(obj, dict):
        for k, v in obj.items():
            uit += scan_object(v, f"{pad}.{k}" if pad else k)
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            uit += scan_object(v, f"{pad}[{i}]")
    elif isinstance(obj, str):
        t = scan(obj)
        if t:
            uit.append((pad, t))
    return uit


if __name__ == "__main__":
    gevonden = scan_object(json.load(open(sys.argv[1], encoding="utf8")))
    for pad, t in gevonden:
        print(f"TREFFER {pad}: {', '.join(t)}")
    print(f"injectiescan {sys.argv[1]}: {len(gevonden)} treffers")
    sys.exit(1 if gevonden else 0)
