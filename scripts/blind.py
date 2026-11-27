#!/usr/bin/env python3
"""Neutraal sjabloon en blinde repo (methodiek 8.4, H7 stap 3-4, v1.17).

Gebruik:
  python3 scripts/blind.py sleutel <thema> <subthema>        maakt sjabloon-sleutel.json (S01, S02, ... in geschudde volgorde)
  python3 scripts/blind.py check <thema> <subthema>          controleert sjabloon.json op doorgelekte herkomst en volledigheid
  python3 scripts/blind.py repo <thema> <subthema> <map>     zet een blinde repo op met sjabloon, kader en werkwijze
  python3 scripts/blind.py overlap <thema> <subthema> <map>  zet de compacte doelgroepoverlap in een bestaande blinde repo
  python3 scripts/blind.py bijwerken <thema> <subthema> <map> ververst kader, opdracht, methodiek-uittreksel en overlap

Compacte invoer (sinds 2026-11-27): de blinde repo krijgt een uittreksel van de methodiek (alleen de secties waar
OPDRACHT.md en de scoringsopdracht naar verwijzen), het kader van het subthema zonder bronvelden, en de doelgroepoverlap
zonder citaten en toelichting. De volledige versies blijven in de hoofdrepo voor de toetser. Dat scheelt ongeveer 60.000
tokens context per stap van de scorer, zonder iets weg te laten wat hij voor het scoren nodig heeft.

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


BRONVELDEN = {"bron", "bronnen", "bronLabel", "citaat", "vindplaats", "bronPercentage", "bronTotaal", "bronOfAanname"}


def zonder_bronnen(x):
    """Kopie zonder bronvelden: de scorer heeft de getallen nodig, niet de citaten (die controleert de toetser)."""
    if isinstance(x, dict):
        return {k: zonder_bronnen(v) for k, v in x.items() if k not in BRONVELDEN}
    if isinstance(x, list):
        return [zonder_bronnen(v) for v in x]
    return x


def methodiek_uittreksel(opdracht_tekst):
    """Alleen de secties van docs/methodiek.md waarnaar OPDRACHT.md of de scoringsopdracht verwijst, plus de vaste kern."""
    md = Path("docs/methodiek.md").read_text(encoding="utf8").split("\n")
    secties = set(re.findall(r"(?<![\dH.])([4-8]\.\d)(?!\d)", opdracht_tekst)) | {"4.1", "4.2", "4.4", "5.3", "5.4", "8.3", "8.4"}
    h11 = {int(n) for n in re.findall(r"H11\.(\d+)", opdracht_tekst)} | {6, 45, 56, 57}
    uit = [md[0], "", "> Uittreksel voor blind scoren: alleen de secties die het scoren nodig heeft. De volledige methodiek staat in de hoofdrepo.", ""]
    i = 0
    in11 = False
    while i < len(md):
        r = md[i]
        if r.startswith("## "):
            in11 = r.startswith("## 11.")
            if in11:
                uit += [r, ""]
        kop = re.match(r"### (\d\.\d+) ", r)
        if kop and kop.group(1) in secties:
            j = i + 1
            while j < len(md) and not md[j].startswith("## ") and not md[j].startswith("### "):
                j += 1
            uit += md[i:j]
            i = j
            continue
        item = re.match(r"\s*(\d+)\. \*\*", r) if in11 else None
        if item and int(item.group(1)) in h11:
            j = i + 1
            while j < len(md) and not re.match(r"\s*\d+\. \*\*", md[j]) and not md[j].startswith("## "):
                j += 1
            uit += md[i:j]
            i = j
            continue
        i += 1
    return "\n".join(uit) + "\n"


def compacte_overlap(o):
    """Doelgroepoverlap met alleen de getallen per regeling en per paar; zonder citaten en toelichting."""
    houd = lambda x, velden: {k: x[k] for k in velden if k in x}
    uit = zonder_bronnen({k: o.get(k) for k in ("thema", "subthema", "versie", "peildatum", "gebruikVoorScoring")})
    uit["populaties"] = [houd(p, ("subdoel", "rol", "aantalPersonen", "huidigPercentage", "jaar")) for p in o.get("populaties", [])]
    uit["regelingen"] = [houd(r, ("id", "naam", "type")) for r in o.get("regelingen", [])]
    uit["bereik"] = [houd(b, ("regeling", "subdoel", "aandeel", "laag", "hoog", "eenheid", "soort")) for b in o.get("bereik", [])]
    uit["overlap"] = []
    for p in o.get("overlap", []):
        q = houd(p, ("regelingA", "regelingB", "subdoel", "aandeel", "laag", "hoog", "soort"))
        f = p.get("overlapfactorRichtlijn") or {}
        if f:
            q["factor"] = houd(f, ("waarde", "laag", "hoog"))
        uit["overlap"].append(q)
    uit["kennislacunes"] = [houd(k, ("id", "omschrijving")) for k in o.get("kennislacunes", [])]
    uit["toelichting"] = "Compacte versie voor blind scoren: factor = aandeel in beide gedeeld door het kleinste bereik (H11.45). Bronnen en toelichting staan in de hoofdrepo."
    return uit


def regel_json(obj):
    """JSON met elk lijstelement op één eigen regel: leesbaar voor de scorer, zonder ruimte voor inspringing."""
    delen = []
    for k, v in obj.items():
        if isinstance(v, list):
            items = ",\n  ".join(json.dumps(x, ensure_ascii=False, separators=(",", ":")) for x in v)
            delen.append(f'"{k}": [\n  {items}\n ]')
        else:
            delen.append(f"{json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}")
    return "{\n " + ",\n ".join(delen) + "\n}\n"


def zet_overlap(doel):
    p = D / "doelgroepoverlap.json"
    if p.exists():
        (doel / "doelgroepoverlap.json").write_text(regel_json(compacte_overlap(json.load(open(p, encoding="utf8")))), encoding="utf8")
        return True
    return False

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

def schrijf_kader(doel):
    kader = json.load(open(D.parent / "kader.json", encoding="utf8"))
    st = next(x for x in kader["subthemas"] if x["id"] == subthema)
    json.dump(zonder_bronnen({"thema": thema, "subthema": subthema, "naam": st.get("naam"), "versie": kader.get("versie"),
               "huishoudens": kader["huishoudens"], "groepsindeling": kader["groepsindeling"], "subdoelen": st["subdoelen"],
               "kennislacunes": [k for k in kader.get("kennislacunes", []) if subthema in json.dumps(k)]}),
              open(doel / "kader-subthema.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)


if actie == "bijwerken":
    doel = Path(sys.argv[4])
    schrijf_kader(doel)
    (doel / "docs" / "methodiek.md").write_text(methodiek_uittreksel(Path("scripts/blind-opdracht.md").read_text(encoding="utf8")), encoding="utf8")
    zet_overlap(doel)
    shutil.copy(Path("scripts/blind-opdracht.md"), doel / "OPDRACHT.md")
    subprocess.run(["git", "add", "kader-subthema.json", "docs/methodiek.md", "doelgroepoverlap.json", "OPDRACHT.md"], cwd=doel, check=True)
    subprocess.run(["git", "commit", "-q", "-m", "Kader, opdracht, methodiek-uittreksel en overlap bijgewerkt"], cwd=doel, check=True)
    print(f"blinde repo {doel} bijgewerkt")
    sys.exit(0)

if actie in ("repo", "overlap"):
    doel = Path(sys.argv[4])
    if actie == "overlap":
        if not zet_overlap(doel):
            sys.exit("geen doelgroepoverlap.json in het subthema")
        subprocess.run(["git", "add", "doelgroepoverlap.json"], cwd=doel, check=True)
        subprocess.run(["git", "commit", "-q", "-m", "Doelgroepoverlap (compact) toegevoegd"], cwd=doel, check=True)
        print(f"compacte doelgroepoverlap in {doel}")
        sys.exit(0)
    if doel.exists():
        sys.exit(f"{doel} bestaat al")
    if subprocess.run([sys.executable, __file__, "check", thema, subthema]).returncode:
        sys.exit("sjabloon niet schoon; eerst herstellen")
    doel.mkdir(parents=True)
    (doel / "docs").mkdir()
    opdracht = Path("scripts/blind-opdracht.md").read_text(encoding="utf8")
    (doel / "docs" / "methodiek.md").write_text(methodiek_uittreksel(opdracht), encoding="utf8")
    shutil.copy(Path("docs") / "bronarchitectuur.md", doel / "docs" / "bronarchitectuur.md")
    shutil.copy(D / "sjabloon.json", doel / "sjabloon.json")
    schrijf_kader(doel)
    zet_overlap(doel)
    (doel / "OPDRACHT.md").write_text(opdracht, encoding="utf8")
    (doel / "README.md").write_text("Blinde werkmap voor het beoordelen van maatregelen. Bevat bewust geen herkomst van maatregelen.\n", encoding="utf8")
    subprocess.run(["git", "init", "-q", "-b", "main"], cwd=doel, check=True)
    subprocess.run(["git", "add", "."], cwd=doel, check=True)
    subprocess.run(["git", "commit", "-q", "-m", f"Blind pakket {thema}/{subthema}"], cwd=doel, check=True)
    subprocess.run(["scripts/runner-acl.sh", str(doel)], check=False)
    print(f"blinde repo {doel} klaar")
    sys.exit(0)

sys.exit(f"onbekende actie {actie}")
