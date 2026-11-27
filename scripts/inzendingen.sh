#!/usr/bin/env bash
# Haalt ideeën op die bezoekers via politiekcorrect.com/ideeen instuurden (methodiek H11.66, v1.17.1).
#
# Leest data/inzendingen.jsonl uit de deploymap op Homelab1 (alleen lezen, als cursor-admin) en voegt nieuwe codes toe
# aan onderzoek/ideeen/inzendingen.json met status `ontvangen`, of `quarantaine` als scripts/injectie.py tekst vindt die
# zich tot een AI richt. Een inzending in quarantaine gaat pas naar de radar als een mens haar vrijgeeft
# (scripts/inzending.py vrijgeven <code>). Bestaande inzendingen blijven ongewijzigd. Wijzigt
# verder niets en commit niet; scripts/radar.sh roept dit aan en commit. Exitcode 0 ook als er niets nieuws is.
set -uo pipefail
# Lokale instellingen (niet in git): zie scripts/lokaal.env.voorbeeld
[ -f "$(dirname "${BASH_SOURCE[0]}")/lokaal.env" ] && . "$(dirname "${BASH_SOURCE[0]}")/lokaal.env"
REPO=${PC_REPO:-$(cd "$(dirname "$0")/.." && pwd)}
BRON=${PC_INZENDINGEN_BRON:?zet PC_INZENDINGEN_BRON in scripts/lokaal.env}
cd "$REPO" || exit 1
ruw=$(ssh -i "${PC_DEPLOY_SSH_KEY:?zet PC_DEPLOY_SSH_KEY in scripts/lokaal.env}" -o BatchMode=yes -o ConnectTimeout=20 "${PC_DEPLOY_SSH_TARGET:?zet PC_DEPLOY_SSH_TARGET in scripts/lokaal.env}" "cat $BRON 2>/dev/null || true") || {
  echo "inzendingen: Homelab1 niet bereikbaar" >&2
  exit 1
}
printf '%s\n' "$ruw" | PYTHONPATH=scripts python3 -c '
import json, sys
from injectie import scan
p = "onderzoek/ideeen/inzendingen.json"
d = json.load(open(p, encoding="utf8"))
bekend = {i["code"] for i in d["inzendingen"]}
nieuw = 0
for regel in sys.stdin:
    regel = regel.strip()
    if not regel:
        continue
    try:
        x = json.loads(regel)
    except ValueError:
        continue
    if not isinstance(x, dict) or x.get("code") in bekend or not str(x.get("code", "")).startswith("PC-"):
        continue
    rij = {k: x.get(k, "") for k in ("code", "ontvangen", "thema", "instrument", "probleem", "mechanisme", "bron")}
    signalen = sorted({t for v in ("instrument", "probleem", "mechanisme", "bron") for t in scan(rij[v])})
    rij |= {"status": "quarantaine" if signalen else "ontvangen", "idee": None, "reden": None}
    if signalen:
        rij["signalen"] = signalen
    d["inzendingen"].append(rij)
    bekend.add(x["code"])
    nieuw += 1
json.dump(d, open(p, "w", encoding="utf8"), ensure_ascii=False, indent=2)
open(p, "a", encoding="utf8").write("\n")
print("inzendingen: %d nieuw, %d totaal" % (nieuw, len(d["inzendingen"])))
'
