#!/usr/bin/env python3
"""Neutraal sjabloon en blinde repo (methodiek 8.4, H7 stap 3-4, v1.17).

Gebruik:
  python3 scripts/blind.py sleutel <thema> <subthema>        maakt sjabloon-sleutel.json (S01, S02, ... in geschudde volgorde)
  python3 scripts/blind.py check <thema> <subthema>          controleert sjabloon.json op doorgelekte herkomst en volledigheid
  python3 scripts/blind.py repo <thema> <subthema> <map>     zet een blinde repo op met sjabloon, kader en werkwijze

De sleutel blijft in de hoofdrepo en gaat nooit naar een blinde repo. De volgorde is geschud (vaste seed per subthema),
zodat huidig beleid niet vooraan staat. De check meldt FOUT bij partijnamen, kabinet of coalitie, maatregel-ID's,
herkomstnamen uit de inventaris, tekst die zich tot een AI richt (scripts/injectie.py) en ontbrekende of dubbele
maatregelen. Exitcode 1 bij een FOUT.
"""
import hashlib
import json
import random
import re
import shutil
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from injectie import scan_object  # noqa: E402

actie, thema, subthema = sys.argv[1], sys.argv[2], sys.argv[3]
D = Path("onderzoek") / thema / subthema
inv = json.load(open(D / "inventaris.json", encoding="utf8"))
ids = [m["id"] for m in inv["maatregelen"]]

if actie == "sleutel":
    if (D / "sjabloon-sleutel.json").exists():
        sys.exit("sjabloon-sleutel.json bestaat al; niet overschrijven (de runs verwijzen ernaar)")
    volgorde = ids[:]
    random.Random(int(hashlib.sha256(f"{thema}/{subthema}".encode()).hexdigest(), 16)).shuffle(volgorde)
    sleutel = {f"S{n + 1:02d}": mid for n, mid in enumerate(volgorde)}
    json.dump(sleutel, open(D / "sjabloon-sleutel.json", "w", encoding="utf8"), ensure_ascii=False, indent=2)
    print(f"{len(sleutel)} maatregelen, sleutel in {D / 'sjabloon-sleutel.json'}")
    sys.exit(0)

sleutel = json.load(open(D / "sjabloon-sleutel.json", encoding="utf8"))

if actie == "check":
    s = json.load(open(D / "sjabloon.json", encoding="utf8"))
    fouten = []
    partijen = r"VVD|PVV|NSC|BBB|D66|CDA|GL|PvdA|GroenLinks|SP|CU|ChristenUnie|SGP|PvdD|Partij voor de Dieren|Volt|JA21|FvD|Forum voor Democratie|DENK|50PLUS|BVNL"
    woorden = r"kabinet|coalitie|regeerakkoord|hoofdlijnenakkoord|verkiezingsprogramma|partijprogramma|Keuzes in Kaart|huidig beleid|huidige beleid|bestaand beleid|oppositie|minister|staatssecretaris|AI-idee|herkomst"
    namen = {(h.get("naam") or "").strip() for m in inv["maatregelen"] for h in (m.get("herkomst") or []) if isinstance(h, dict)}
    namen = {n for n in namen if len(n) > 3 and not re.fullmatch(r"(?i)kabinet.*|ai|.*planbureau.*|cpb.*", n)}
    patroon = re.compile(rf"\b({partijen})\b|\b({woorden})\b|\bm-[a-z0-9-]+", re.I)
    gezien = {}
    for m in s["maatregelen"]:
        gezien[m["id"]] = gezien.get(m["id"], 0) + 1
        tekst = json.dumps(m, ensure_ascii=False)
        for t in patroon.finditer(tekst):
            fouten.append(f"{m['id']}: '{t.group(0)}' verraadt herkomst of interne naam")
        for n in namen:
            if n.lower() in tekst.lower():
                fouten.append(f"{m['id']}: herkomstnaam '{n}' staat in de tekst")
        for v in ("instrument", "doelgroep", "omvang", "kosten", "budgettair", "looptijd"):
            if not m.get(v):
                fouten.append(f"{m['id']}: {v} ontbreekt")
        for ander in re.findall(r"\bS\d{2}\b", tekst):
            if ander not in sleutel:
                fouten.append(f"{m['id']}: verwijst naar onbekende {ander}")
        if chr(0x2014) in tekst:
            fouten.append(f"{m['id']}: em dash")
        for veldpad, treffers in scan_object(m):
            fouten.append(f"{m['id']}: {veldpad} lijkt een instructie aan een AI ({', '.join(treffers)})")
    for k in sleutel:
        if gezien.get(k) != 1:
            fouten.append(f"{k} staat {gezien.get(k, 0)} keer in het sjabloon")
    for f in fouten:
        print("FOUT", f)
    print(f"blind check {thema}/{subthema}: {len(s['maatregelen'])} maatregelen, {len(fouten)} fouten")
    sys.exit(1 if fouten else 0)

if actie == "repo":
    doel = Path(sys.argv[4])
    if doel.exists():
        sys.exit(f"{doel} bestaat al")
    if subprocess.run([sys.executable, __file__, "check", thema, subthema]).returncode:
        sys.exit("sjabloon niet schoon; eerst herstellen")
    doel.mkdir(parents=True)
    (doel / "docs").mkdir()
    for f in ("methodiek.md", "bronarchitectuur.md"):
        shutil.copy(Path("docs") / f, doel / "docs" / f)
    shutil.copy(D / "sjabloon.json", doel / "sjabloon.json")
    kader = json.load(open(D.parent / "kader.json", encoding="utf8"))
    st = next(x for x in kader["subthemas"] if x["id"] == subthema)
    json.dump({"thema": thema, "subthema": subthema, "naam": st.get("naam"), "versie": kader.get("versie"),
               "huishoudens": kader["huishoudens"], "groepsindeling": kader["groepsindeling"], "subdoelen": st["subdoelen"],
               "kennislacunes": [k for k in kader.get("kennislacunes", []) if subthema in json.dumps(k)]},
              open(doel / "kader-subthema.json", "w", encoding="utf8"), ensure_ascii=False, indent=2)
    shutil.copy(Path("scripts/blind-opdracht.md"), doel / "OPDRACHT.md")
    (doel / "README.md").write_text("Blinde werkmap voor het beoordelen van maatregelen. Bevat bewust geen herkomst van maatregelen.\n", encoding="utf8")
    subprocess.run(["git", "init", "-q", "-b", "main"], cwd=doel, check=True)
    subprocess.run(["git", "add", "."], cwd=doel, check=True)
    subprocess.run(["git", "commit", "-q", "-m", f"Blind pakket {thema}/{subthema}"], cwd=doel, check=True)
    print(f"blinde repo {doel} klaar")
    sys.exit(0)

sys.exit(f"onbekende actie {actie}")
