#!/usr/bin/env bash
# Zet de runner-rechten (agent-exec) op een repository waar de Specialist Runner in werkt (sinds 2026-11-27).
# agent-exec mag alles lezen en alleen schrijven in .git/objects, .git/refs/heads/task, .git/logs/refs/heads/task en
# .git/worktrees (werkbomen en commits op task/*). .git krijgt de sticky bit, zodat config, HEAD, index en hooks niet te
# vervangen zijn. Zo kan tekst die een onderzoeker misleidt geen code laten draaien onder jgharmsma (hooks, config).
# Gebruik: scripts/runner-acl.sh <repo> [<repo> ...]   (vraagt sudo voor bestanden van agent-exec)
set -euo pipefail
for R in "$@"; do
  G="$R/.git"
  [ -d "$G" ] || { echo "geen git-repo: $R" >&2; continue; }
  mkdir -p "$G/refs/heads/task" "$G/logs/refs/heads/task" "$G/worktrees"
  sudo -n setfacl -R -m u:agent-exec:r-X,d:u:agent-exec:r-X "$R"
  sudo -n setfacl -m u:agent-exec:rwx "$G"
  for d in objects refs/heads/task logs/refs/heads/task worktrees; do
    sudo -n setfacl -R -m u:agent-exec:rwX,d:u:agent-exec:rwX "$G/$d"
  done
  sudo -n chmod +t "$G"
  echo "runner-rechten gezet: $R"
done
