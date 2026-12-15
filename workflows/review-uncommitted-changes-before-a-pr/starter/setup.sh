#!/usr/bin/env bash
# Puts the project in its starting state: a git repo with one commit,
# plus uncommitted changes from pending-changes.patch for ML.ai to review.
set -euo pipefail
cd "$(dirname "$0")"
if [ -d .git ]; then echo "Already set up. Delete the .git folder to start over."; exit 1; fi
git init -q
# Zips and some sandboxes drop the execute bit; don't let that show up as a change.
git config core.fileMode false
git add -A
git -c user.name="ML.ai starter" -c user.email="starter@example.com" commit -qm "Orders: add lines and totals"
git apply pending-changes.patch
git add -N history.test.ts src/history.ts
echo "Ready. Uncommitted changes:"
git diff --stat
