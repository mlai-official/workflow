# Fix flaky CI tests

ML.ai measures which tests flake and how often, fixes the cause instead of adding retries, then proves it with ten clean full-suite runs in a row.

[Try it in ML.ai](https://code.ml.ai/?prompt=Find%20tests%20that%20fail%20on%20some%20runs%20and%20pass%20on%20others%2C%20and%20fix%20the%20cause.%0A%0AGoal%3A%20make%20the%20flaky%20test%20reliable%20by%20fixing%20the%20cause%2C%20in%20the%20code%20or%20in%20the%20test%20setup.%0AFirst%3A%20run%20the%20full%20suite%2020%20times%20and%20list%20which%20tests%20fail%20and%20how%20often.%0AConstraints%3A%20no%20retries%2C%20no%20longer%20timeouts%2C%20no%20skipped%20or%20deleted%20tests%2C%20and%20do%20not%20loosen%20any%20assertion.%0ADone%20when%3A%2010%20full-suite%20reruns%20in%20a%20row%20pass%20and%20typecheck%20is%20clean.%0AReport%3A%20the%20cause%20with%20file%20and%20line%2C%20the%20failure%20count%20before%20and%20after%2C%20and%20the%20files%20you%20changed.) · [Copy the prompt](PROMPT.md) · [Open the starter](starter/)

Try it on the web, or copy the prompt and paste it into the [Mac, Windows or JetBrains app](https://ml.ai/download).

Last verified: 2026-11-30 in ML.ai Code.

## Prompt

```text
Find tests that fail on some runs and pass on others, and fix the cause.

Goal: make the flaky test reliable by fixing the cause, in the code or in the test setup.
First: run the full suite 20 times and list which tests fail and how often.
Constraints: no retries, no longer timeouts, no skipped or deleted tests, and do not loosen any assertion.
Done when: 10 full-suite reruns in a row pass and typecheck is clean.
Report: the cause with file and line, the failure count before and after, and the files you changed.
```

If your suite takes more than a minute, change the first line to run only the folder you suspect, then widen it for the final check.

## Try it on the starter

```bash
cd starter
npm install
for i in $(seq 1 20); do npx vitest run >/dev/null 2>&1 || echo fail; done | wc -l
```

Before: Fails on some runs. The rate depends on your machine: about 57% locally, 19 of 20 on ML.ai's machine.

After the workflow: 20 of 20 runs pass, typecheck clean.

## Steps

1. **Open the project that flakes.** Press Try it in ML.ai above. The prompt is complete and needs no edits for most projects.
2. **Let it measure first.** ML.ai runs the full suite 20 times and lists each failing test with a count. You get the real failure rate before any change.
3. **Read the cause.** The report names the file and line. Flaky tests usually come from fixed waits, shared state or test order.
4. **Approve the fix.** ML.ai changes the code or the test setup, never the assertion, and never adds a retry.
5. **Check the before and after.** The report shows the failure count before and after and the files changed. Ten clean reruns in a row is the finish line.

## What happened in our run

- Project: a small TypeScript job queue tested with vitest.
- Measured first: JobQueue > processes three jobs was the only flaky test, failing 19 of 20 runs on ML.ai's machine.
- Cause: queue.test.ts line 12 waited a fixed sleep(10) for the queue to drain, but three jobs need about 9 ms of timer time plus timer rounding, so the third job often had not run (expected 2 to be 3).
- Fix: src/queue.ts gained a whenIdle() method that resolves when the queue empties, and the test now awaits queue.whenIdle() instead of sleeping. The assertion is untouched.
- Result: 20 of 20 runs passed, then 10 stress reruns all green, typecheck exit 0.

## Proof

| Result | Detail |
|---|---|
| 19 of 20 | full-suite runs failed before the fix. |
| 20 of 20 | passed after it, plus 10 more stress reruns, all green. |
| 0 | retries, longer timeouts or skipped tests. |

## Things that can trip you up

- **The flake rate depends on the machine.** A test that fails 19 of 20 runs on one machine can fail about half the time on another. If nothing fails in 20 runs, ML.ai should say so and stop, not guess.
- **Do not allow retries.** A retry makes CI green without fixing anything. The prompt forbids retries, longer timeouts and skipped tests for this reason.
- **Long suites take time.** Twenty full runs on a slow suite can take a while. Scope the first line to one folder, for example Run the tests in packages/api 20 times.

## Other stacks

The prompt stays the same. Swap the commands.

- **Jest.** Use npx jest --runInBand in the loop to rule out parallel interference.
- **pytest.** Use pytest -p no:randomly for a stable order, then pytest -p randomly to catch order dependence.
- **GitHub Actions.** Add: the failure only happens in CI, here is the job log, and attach it with @ci.log.

## Related workflows

- [Fix a failing test from a stack trace](../fix-a-failing-test-from-a-stack-trace/README.md)
- [Upgrade a dependency and fix breaking changes](../upgrade-a-dependency-and-fix-breaking-changes/README.md)

## FAQs

**What if no test fails in 20 runs?**

ML.ai should report that it could not reproduce the flake and ask for the CI log, instead of changing code on a guess.

**Why ban retries and longer timeouts?**

Both hide the cause. The fix should remove the race, not make it less likely.

**Will it change my assertions?**

No. The constraint forbids loosening them, and the report lists every file changed.

[Back to all workflows](../../README.md)
