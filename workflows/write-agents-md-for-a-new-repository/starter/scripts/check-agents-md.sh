#!/usr/bin/env bash
# Runs every command listed in ```bash blocks of AGENTS.md and prints its exit code.
# Lines starting with # are skipped, and so is `npm start`, which starts a server and keeps running.
set -u
cd "$(dirname "$0")/.."
[ -f AGENTS.md ] || { echo "AGENTS.md not found"; exit 1; }
status=0; count=0
while IFS= read -r cmd; do
  case "$cmd" in ""|"#"*|"npm start"*|"npm run start"*) continue ;; esac
  count=$((count+1))
  if bash -c "$cmd" >/dev/null 2>&1; then echo "ok    $cmd"; else echo "FAIL  $cmd (exit $?)"; status=1; fi
done < <(awk '/^```(bash|sh|shell)$/{f=1;next} /^```/{f=0} f' AGENTS.md)
echo "$count commands checked"
[ "$count" -gt 0 ] || status=1
exit $status
