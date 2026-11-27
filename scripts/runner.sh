#!/usr/bin/env bash
# Hulpscript voor onderzoekstaken in de Specialist Runner (Homelab3, als jgharmsma).
#
#   scripts/runner.sh status                 alle PolitiekCorrect-taken: id, status, model, titel
#   scripts/runner.sh doorstuur <wachtrij>   taken uit een .jsonl-bestand één voor één starten, alleen op de verwachte leverancier en pas bij een vrij slot
#
# Het bearer-token wordt alleen gelezen, nooit getoond. Zie AGENTS.md voor de regels.
set -euo pipefail
# Lokale instellingen (niet in git): zie scripts/lokaal.env.voorbeeld
[ -f "$(dirname "${BASH_SOURCE[0]}")/lokaal.env" ] && . "$(dirname "${BASH_SOURCE[0]}")/lokaal.env"

API=${PC_RUNNER_API:?zet PC_RUNNER_API in scripts/lokaal.env}
TOKEN_FILE=${PC_RUNNER_TOKEN:?zet PC_RUNNER_TOKEN in scripts/lokaal.env}
LOG="$(cd "$(dirname "$0")/.." && pwd)/onderzoek/runner/doorstuur.log"

auth() { echo "Authorization: Bearer $(cat "$TOKEN_FILE")"; }

status() {
  curl -s "$API/tasks?limit=200" -H "$(auth)" | python3 -c '
import sys, json
for t in json.load(sys.stdin)["tasks"]:
    if not t["title"].startswith("PolitiekCorrect"): continue
    eind = (t.get("finished_at") or "")[:16]
    print("%s  %-10s %-16s  %s" % (t["id"], t["status"], eind, t["title"][17:]))
'
}

# Vrije plekken bij een leverancier (cursor = Grok/Harvey, limiet 6; codex limiet 3).
vrije_plekken() {
  curl -s "$API/health" -H "$(auth)" | python3 -c '
import sys, json
c = json.load(sys.stdin)["providers"][sys.argv[1]]
print(c["limit"] - c["active"] - c["queued"])' "$1"
}

doorstuur() {
  local wachtrij="$1"
  mkdir -p "$(dirname "$LOG")"
  while read -r regel; do
    [ -z "$regel" ] && continue
    titel=$(echo "$regel" | python3 -c 'import sys, json; print(json.load(sys.stdin)["title"])')
    # Verwachte leverancier: prefix van devModel (bijv. codex:...), anders cursor (Grok/Cursor-modellen).
    verwacht=$(echo "$regel" | python3 -c 'import sys, json, re; m=re.match(r"^(codex|claude-biz|claude|openrouter|cursor):", json.load(sys.stdin).get("devModel") or ""); print(m.group(1) if m else "cursor")')
    for poging in $(seq 1 40); do
      while [ "$(vrije_plekken "$verwacht")" -lt 1 ]; do sleep 60; done
      id=$(curl -s -X POST "$API/tasks" -H "$(auth)" -H "Content-Type: application/json" -d "$regel" |
        python3 -c 'import sys, json; print(json.load(sys.stdin).get("id", ""))')
      sleep 90
      leverancier=$(curl -s "$API/tasks/$id" -H "$(auth)" |
        python3 -c 'import sys, json; print(",".join(r.get("provider", "") for r in json.load(sys.stdin).get("runs") or []))')
      if [ "$leverancier" = "$verwacht" ]; then
        echo "$(date '+%F %H:%M') $titel -> $id ($leverancier)" | tee -a "$LOG"
        break
      fi
      # Teruggevallen op een andere leverancier (bijv. OpenRouter, betaald): annuleren en later opnieuw.
      curl -s -X POST "$API/tasks/$id/cancel" -H "$(auth)" >/dev/null
      echo "$(date '+%F %H:%M') $titel: viel terug op [$leverancier], geannuleerd" >>"$LOG"
      sleep 300
    done
  done <"$wachtrij"
  echo "$(date '+%F %H:%M') klaar met $(basename "$wachtrij")" | tee -a "$LOG"
}

case "${1:-}" in
  status) status ;;
  doorstuur) doorstuur "${2:?wachtrijbestand ontbreekt}" ;;
  *) sed -n '2,6p' "$0"; exit 1 ;;
esac
