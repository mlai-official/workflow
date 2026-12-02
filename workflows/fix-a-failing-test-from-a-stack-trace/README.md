# Fix a failing test from a stack trace

Attach the stack trace, and ML.ai finds the real cause in your source, makes the smallest fix, and proves it with your full test suite and typecheck.

[Try it in ML.ai](https://code.ml.ai/?prompt=Fix%20the%20failing%20test%20in%20%7Btest%20file%7D.%20The%20stack%20trace%20is%20attached.%0A%0AGoal%3A%20make%20the%20failing%20test%20pass%20by%20fixing%20the%20real%20cause%20in%20the%20source%20code.%0AConstraints%3A%20do%20not%20edit%20any%20existing%20test%20and%20do%20not%20weaken%20or%20skip%20an%20assertion.%20Change%20as%20little%20code%20as%20you%20can.%0ABefore%20you%20change%20anything%3A%20tell%20me%20the%20cause%20in%20one%20sentence%2C%20with%20the%20file%20and%20line.%0ADone%20when%3A%20the%20full%20test%20suite%20passes%20and%20typecheck%20is%20clean.%0AReport%3A%20the%20cause%2C%20the%20files%20you%20changed%2C%20and%20each%20command%20you%20ran%20with%20its%20result.%0A%0A%40stack-trace.txt) · [Copy the prompt](PROMPT.md) · [Open the starter](starter/)

Try it on the web, or copy the prompt and paste it into the [Mac, Windows or JetBrains app](https://ml.ai/download).

Last verified: 2026-11-30 in ML.ai Code.

## Prompt

```text
Fix the failing test in {test file}. The stack trace is attached.

Goal: make the failing test pass by fixing the real cause in the source code.
Constraints: do not edit any existing test and do not weaken or skip an assertion. Change as little code as you can.
Before you change anything: tell me the cause in one sentence, with the file and line.
Done when: the full test suite passes and typecheck is clean.
Report: the cause, the files you changed, and each command you ran with its result.

@stack-trace.txt
```

Want a regression test too? Add this line before Done when: Add one new test file that fails without the fix.

## Try it on the starter

```bash
cd starter
npm install
npm test 2>&1 | tee stack-trace.txt
```

Before: 1 failed, 2 passed. The failing test is `login returns 200`.

After the workflow: 3 passed, typecheck clean.

## Steps

1. **Save the failing output.** Run your tests once and keep the output: npm test 2>&1 | tee stack-trace.txt. This is the file you attach.
2. **Open your project in ML.ai.** Press Try it in ML.ai above. The prompt is already filled in. Put your own test file name where it says {test file}.
3. **Attach the stack trace.** Type @ and pick stack-trace.txt, so ML.ai gets the full trace and not a pasted fragment.
4. **Read the cause first.** ML.ai states the cause with file and line before it edits anything. If it looks wrong, say so now and nothing has changed yet.
5. **Check the proof.** The report lists each command and its result. Confirm the suite passes and your test file is unchanged.

## What happened in our run

- Project: a small TypeScript login service with a session store, tested with vitest.
- Failing test: login returns 200, with expected 401 to be 200 at auth.test.ts:9.
- Cause named before any edit: src/session-store.ts line 15 compared an expiry saved in seconds against Date.now() in milliseconds, so every new session counted as expired.
- Fix: one line, the comparison now uses Math.floor(Date.now() / 1000). No test file was edited.
- Result: npm test 3 passed, npm run typecheck exit 0.

## Proof

| Result | Detail |
|---|---|
| 1 line | changed in the source. No test file was touched. |
| 3 of 3 | tests pass afterwards, with typecheck clean. |
| 1 sentence | cause given before any edit: src/session-store.ts line 15. |

## Things that can trip you up

- **The first turn can be read-only.** ML.ai may explain the fix and say it was asked for no changes. Reply apply and it writes the change.
- **The trace file may be missing.** If stack-trace.txt is not in the folder, ML.ai reproduces the failure by running the test itself. Same fix, one extra step.
- **Keep the no-test-edits line.** Without it, a failing test can get weakened until it passes. That hides the bug instead of fixing it.

## Other stacks

The prompt stays the same. Swap the commands.

- **Jest.** Replace the test command with npx jest. Everything else stays the same.
- **pytest.** Use pytest -x 2>&1 | tee stack-trace.txt, and say mypy or your type checker in Done when.
- **Go.** Use go test ./... 2>&1 | tee stack-trace.txt and go vet ./... in Done when.

## Related workflows

- [Fix flaky CI tests](../fix-flaky-ci-tests/README.md)
- [Upgrade a dependency and fix breaking changes](../upgrade-a-dependency-and-fix-breaking-changes/README.md)

## FAQs

**Do I need the stack trace file?**

The prompt works without it, but the trace saves ML.ai a search for the failing line.

**What if ML.ai only describes the fix?**

The first turn can be read-only. Reply apply and it writes the change.

**Will it edit my tests to make them pass?**

Not with this prompt. The constraint forbids editing tests or weakening assertions, and the report shows what changed.

[Back to all workflows](../../README.md)
