#!/usr/bin/env bash
# Confirms each starter starts in the state its README describes.
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
status=0

check() { # name, expected exit code, command...
  local name="$1" want="$2"; shift 2
  "$@" >"$TMP/out.txt" 2>&1; local got=$?
  if [ "$got" -eq "$want" ]; then echo "ok    $name"; else echo "FAIL  $name (exit $got, wanted $want)"; status=1; fi
}

for dir in "$ROOT"/workflows/*/starter; do
  name="$(basename "$(dirname "$dir")")"
  cp -R "$dir" "$TMP/$name" && (cd "$TMP/$name" && npm ci >/dev/null 2>&1) || { echo "FAIL  $name npm ci"; status=1; continue; }
  cd "$TMP/$name" || continue
  case "$name" in
    fix-a-failing-test-from-a-stack-trace)
      check "$name: typecheck" 0 npm run typecheck
      check "$name: tests fail as seeded" 1 npm test
      grep -q "1 failed | 2 passed" "$TMP/out.txt" && echo "ok    $name: 1 failed, 2 passed" || { echo "FAIL  $name: expected 1 failed, 2 passed"; status=1; } ;;
    fix-flaky-ci-tests)
      check "$name: typecheck" 0 npm run typecheck
      fails=0; for i in 1 2 3 4 5 6 7 8 9 10; do npx vitest run >/dev/null 2>&1 || fails=$((fails+1)); done
      echo "info  $name: $fails of 10 runs failed on this machine (the rate depends on the machine)" ;;
    upgrade-a-dependency-and-fix-breaking-changes)
      check "$name: tests" 0 npm test
      check "$name: typecheck" 0 npm run typecheck
      check "$name: lint" 0 npm run lint ;;
    review-uncommitted-changes-before-a-pr)
      check "$name: setup creates the uncommitted changes" 0 bash setup.sh
      check "$name: tests pass (the bugs are not caught by tests)" 0 npm test
      grep -q "3 passed" "$TMP/out.txt" && echo "ok    $name: 3 passed" || { echo "FAIL  $name: expected 3 passed"; status=1; }
      check "$name: typecheck" 0 npm run typecheck
      [ "$(git diff --name-only | wc -l)" -eq 3 ] && echo "ok    $name: 3 files changed, uncommitted" || { echo "FAIL  $name: expected 3 changed files"; status=1; } ;;
    run-a-security-scan-on-the-whole-repository)
      check "$name: tests" 0 npm test
      grep -q "4 passed" "$TMP/out.txt" && echo "ok    $name: 4 passed" || { echo "FAIL  $name: expected 4 passed"; status=1; }
      check "$name: typecheck" 0 npm run typecheck ;;
    write-agents-md-for-a-new-repository)
      [ ! -f AGENTS.md ] && echo "ok    $name: no AGENTS.md yet" || { echo "FAIL  $name: AGENTS.md already exists"; status=1; }
      check "$name: npm test is not a script here" 1 npm test
      check "$name: test:unit" 0 npm run test:unit
      check "$name: check:types" 0 npm run check:types
      check "$name: lint" 0 npm run lint
      check "$name: build" 0 npm run build ;;
  esac
  cd "$ROOT" || exit 1
done
exit $status
