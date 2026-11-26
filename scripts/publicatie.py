#!/usr/bin/env python3
"""Zet een goedgekeurd subthema om naar sitedata (methodiek H10, laag 1-3).

Gebruik: python3 scripts/publicatie.py <thema> <subthema>
Leest onderzoek/<thema>/kader.json en onderzoek/<thema>/<subthema>/{dossier,resultaat,ijkpunt,publiek}.json en schrijft
lib/data/publicatie/<thema>-<subthema>.json. Rekent niets opnieuw: alle getallen komen uit resultaat.json of zijn
medianen van de drie normale scoringsruns (zoals het rekenmodel ze gebruikt, H11.40).
publiek.json (publiekstaal, methodiek 8.6 en H10) wordt ongewijzigd meegenomen als veld `publiek`.
"""
import json
import statistics
import sys
from pathlib import Path

thema, subthema = sys.argv[1], sys.argv[2]
R = Path(__file__).resolve().parent.parent
D = R / "onderzoek" / thema / subthema
lees = lambda p: json.load(open(p, encoding="utf8"))
kader, dossier, res = lees(R / "onderzoek" / thema / "kader.json"), lees(D / "dossier.json"), lees(D / "resultaat.json")
if dossier.get("status") != "goedgekeurd" or res.get("concept"):
    sys.exit("Alleen een goedgekeurd dossier met definitieve berekening wordt gepubliceerd.")
if res.get("mengvorm"):
    sys.exit(f"Dossier onder methodiek {res.get('dossierMethodiek')} gerekend met {res.get('methodiek')}: eerst het dossier herzien (v1.12).")
ijkpunt = {m["id"]: m for m in lees(D / "ijkpunt.json")["maatregelen"]} if (D / "ijkpunt.json").exists() else {}

st = next(s for s in kader["subthemas"] if s["id"] == subthema)
gi = kader["groepsindeling"]
groepen = gi["groepen"] + (gi.get("extraIndeling") or {}).get("groepen", [])
WAARDE = {"++": 2, "+": 1, "0": 0, "-": -1, "--": -2, "?": 0}
normaal = [r for r in dossier["scoringen"] if r["run"]["soort"] == "normaal"]
maatregelen = {m["id"]: m for m in dossier["maatregelen"]}


def per_run(mid):
    return [next(x for x in r["maatregelen"] if x["id"] == mid) for r in normaal]


afbouw = {a["id"]: a["jaren"] for a in res["voorstel"].get("afgebouwd", [])}
marge = {x["id"]: x for x in res.get("marges") or []}


def maatregel(mid, actie):
    m, runs = maatregelen[mid], per_run(mid)
    # Alleen de soort bewijs per subdoel; effectgroottes staan in verschillende eenheden (indicatief = deel van de schaal)
    # en worden niet samengevat. De berekening zelf staat in resultaat.json.
    effecten = []
    for sd in st["subdoelen"]:
        soorten = [("aanname" if e.get("aanname") else e["soort"]) for r in runs for e in r["effecten"] if e["subdoel"] == sd["id"]]
        if soorten:
            effecten.append({"subdoel": sd["id"], "soorten": soorten})
    groep = [{"groep": g["id"], "netto": statistics.median([WAARDE[next((x["score"] for x in r["groepseffecten"] if x["groep"] == g["id"]), "0")] for r in runs])} for g in groepen]
    ij = ijkpunt.get(mid)
    return {
        "id": mid, "actie": actie, "naam": m.get("naam"), "instrument": m.get("instrument"),
        "kosten": m["kosten"], "kostenStatus": m.get("kostenStatus"), "budgettair": m.get("budgettair"),
        "effecten": effecten, "groepen": groep,
        "laagsteInkomens": statistics.median([WAARDE[(r.get("inkomenseffecten") or {}).get("laag", "0")] for r in runs]),
        "ijkpunt": {"overeenstemming": ij["overeenstemming"], "toelichting": ij.get("toelichting")} if ij else None,
        "vervangt": m.get("vervangt"),
        # H11.55: geschrapte regeling die wordt afgebouwd, met de termijn in jaren (anders None: direct).
        "afbouwJaren": afbouw.get(mid) if actie == "schrappen" else None,
        # v1.16 (H11.64): marge in punten voordat de wijziging uit het pakket valt; randje onder één klein bijeffect.
        "marge": marge.get(mid, {}).get("marge"), "randje": marge.get(mid, {}).get("randje", False),
    }


def waarden(sd):
    """Mediane positie met huidig beleid en met het voorstel terugvertaald naar de eenheid van de indicator (v1.13, H10)."""
    r, sch = next((x for x in res["subdoelen"] if x["id"] == sd["id"]), None), sd.get("schaal")
    if not r or not sch or not r.get("huidigBeleid") or sd.get("richting") not in ("hoger-beter", "lager-beter"):
        return {}
    lo, hi = sch["p10"], sch["p90"]
    terug = (lambda x: lo + x / 100 * (hi - lo)) if sd["richting"] == "hoger-beter" else (lambda x: hi - x / 100 * (hi - lo))
    return {"waardeHuidigBeleid": terug(r["huidigBeleid"]["p50"]), "waardeVoorstel": terug(r["aiVoorstel"]["p50"])}


uit = {
    "thema": thema, "subthema": subthema, "naam": st.get("naam"), "peildatum": res.get("berekend"),
    "kaderVersie": res.get("kaderVersie"), "methodiek": res.get("methodiek") or "1.11",  # rekenversie uit resultaat.json; oudere resultaten zijn onder 1.11 berekend
    "beleidsscore": res["beleidsscore"], "uitsplitsing": res.get("uitsplitsing"), "varianten": res.get("varianten"), "bewijs": res["bewijs"], "nuEuropa": res["nu"],
    # v1.13: ruimte voor beter beleid als som (achterstand), met duiding; oudere resultaten hebben maat "gemiddelde".
    "maat": res.get("maat") or "gemiddelde", "onderdelen": res.get("onderdelen"), "achterstand": res["achterstand"], "duiding": res.get("duiding"),
    "huidigBeleid": res["huidigBeleid"], "aiVoorstel": res["aiVoorstel"], "verschilAantoonbaar": res["verschilAantoonbaar"],
    "robuust": res["robuust"], "gevoeligheid": res["gevoeligheid"], "controle": res["controle"],
    "kostenPerHuishouden": res["kostenPerHuishouden"], "breedte": res["breedte"],
    "subdoelen": [{**{k: sd.get(k) for k in ("id", "naam", "rol", "eenheid", "indicator", "huidig")}, "schaalBasis": (sd.get("schaal") or {}).get("basis"), **next((x for x in res["subdoelen"] if x["id"] == sd["id"]), {}), **waarden(sd)} for sd in st["subdoelen"]],
    "groepen": [{k: g.get(k) for k in ("id", "naam", "aantalPersonen", "kwetsbaar")} for g in groepen],
    "extraGroepen": [g["id"] for g in (gi.get("extraIndeling") or {}).get("groepen", [])],
    "wijzigingen": [maatregel(i, "toevoegen") for i in res["voorstel"]["toegevoegd"]] + [maatregel(i, "schrappen") for i in res["voorstel"]["geschrapt"]],
    "aantalMaatregelen": len(maatregelen), "aantalPakketten": res.get("aantalPakkettenBekeken"),
    "uitgesloten": len(res.get("uitgesloten", [])),
    # H11.54: maatregelen buiten de beoordeling, met het thema waar ze bij horen.
    "buitenBeoordeling": [
        {"id": i, "naam": maatregelen[i].get("naam"), "thema": (maatregelen[i].get("doelBuitenSubthema") or {}).get("thema"),
         "reden": (maatregelen[i].get("doelBuitenSubthema") or {}).get("reden")}
        for i in res.get("buitenBeoordeling", [])
    ],
    "publiek": lees(D / "publiek.json") if (D / "publiek.json").exists() else None,
}
doel = R / "lib" / "data" / "publicatie" / f"{thema}-{subthema}.json"
doel.parent.mkdir(parents=True, exist_ok=True)
json.dump(uit, open(doel, "w", encoding="utf8"), ensure_ascii=False, indent=2)
print(doel.relative_to(R), len(uit["wijzigingen"]), "wijzigingen")
