#!/usr/bin/env bash
# Wacht tot runner-taken een eindstatus hebben. Gebruik: scripts/wacht.sh task_abc [task_def ...]
# Stopt direct bij een leeg of onbekend taaknummer en na 120 minuten. Het token wordt alleen gelezen.
set -u
[ $# -ge 1 ] || { echo "geen taaknummer"; exit 2; }
for id in "$@"; do [[ $id =~ ^task_[a-z0-9]+$ ]] || { echo "ongeldig taaknummer: '$id'"; exit 2; }; done
T=$(cat /data/jgharmsma/specialist-runner/token)
for i in $(seq 1 120); do
  klaar=0
  for id in "$@"; do
    s=$(curl -s -H "Authorization: Bearer $T" "http://127.0.0.1:3015/v1/tasks/$id" | python3 -c "import sys, json; d=json.load(sys.stdin); print((d.get('task') or {}).get('status', 'onbekend'))" 2>/dev/null)
    case $s in
      succeeded | failed | cancelled | canceled) klaar=$((klaar + 1)) ;;
      onbekend | "") echo "$id: onbekend bij de runner"; exit 2 ;;
    esac
  done
  [ "$klaar" -eq $# ] && { echo "klaar na $i minuten: $klaar van $#"; exit 0; }
  sleep 60
done
echo "na 120 minuten nog niet klaar"; exit 1
