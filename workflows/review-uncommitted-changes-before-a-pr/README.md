# Review uncommitted changes before a PR

ML.ai reads your git diff like a reviewer and returns bugs, missing tests and risky changes with file and line, then a merge verdict.

[Try it in ML.ai](https://code.ml.ai/?prompt=Goal%3A%20Run%20%2Freview%20deep%20on%20the%20uncommitted%20changes%20in%20%7Bfolder%7D%2C%20as%20if%20they%20were%20about%20to%20go%20into%20a%20pull%20request.%0AConstraints%3A%20Review%20only%2C%20do%20not%20edit%20any%20file.%20Use%20git%20diff%20to%20see%20the%20changes.%20You%20may%20run%20npm%20ci%2C%20the%20tests%20and%20the%20typecheck%20to%20check%20your%20findings.%0ADone%20when%3A%20every%20bug%2C%20missing%20test%20and%20risky%20change%20names%20a%20file%20and%20line%2C%20and%20you%20showed%20how%20you%20confirmed%20it.%0AReport%3A%20three%20lists%20%28bugs%2C%20missing%20tests%2C%20risky%20changes%29%2C%20most%20serious%20first%2C%20then%20whether%20you%20would%20merge%20it.) · [Copy the prompt](PROMPT.md) · [Open the starter](starter/)

Try it on the web, or copy the prompt and paste it into the [Mac, Windows or JetBrains app](https://ml.ai/download).

Last verified: 2026-12-15 in ML.ai Code.

## Prompt

```text
Goal: Run /review deep on the uncommitted changes in {folder}, as if they were about to go into a pull request.
Constraints: Review only, do not edit any file. Use git diff to see the changes. You may run npm ci, the tests and the typecheck to check your findings.
Done when: every bug, missing test and risky change names a file and line, and you showed how you confirmed it.
Report: three lists (bugs, missing tests, risky changes), most serious first, then whether you would merge it.
```

Replace `{folder}` with the folder to review. We ran it with `acme-orders`. If the diff is large, review one subfolder at a time by putting its name in `{folder}`, then run the workflow again for the rest.

## Try it on the starter

```bash
cd starter
npm ci
bash setup.sh        # makes the repo and applies the uncommitted changes
git status --short   # 3 changed files
npm test             # 3 passed
```

Before: A git repo with one commit and uncommitted changes: a new order history module, its test, and a weakened quantity check. 3 tests pass.

After the workflow: A review with 5 bugs, 6 missing tests and 6 risky changes, and a verdict of do not merge. No file is edited.

## Steps

1. **Open the repository with its changes.** Press Try it in ML.ai above and put your project folder where it says `{folder}`. For the sample project, upload the zip with its `.git` folder so the uncommitted changes come with it.
2. **Let it read the diff.** ML.ai reads `git diff`, the surrounding code and the committed version of each changed file.
3. **Approve its checks.** ML.ai may ask to run a short script inside the project to test a finding. We chose Approve all.
4. **Read the three lists.** Bugs, missing tests and risky changes, most serious first, each with file and line.
5. **Take the verdict.** The report ends with whether ML.ai would merge, and the smallest set of fixes needed before it would.

## What happened in our run

- Project: a small TypeScript orders module (`acme-orders`) with one commit and uncommitted changes, 3 tests passing.
- ML.ai picked a general engineer role on its own and finished in 3 minutes 7 seconds. It asked to approve one command, a short script run inside the project, and we approved it.
- ML.ai could not install dependencies during the review turn, so the tests and typecheck did not run. It said so in the report: each bug rests on the diff and on tracing the cited line with concrete inputs, and it also ran a few small in-memory probes inside the one script we approved, and the rest rests on the diff and the cited lines.
- Bugs: page 1 returns the two oldest of 12 orders (`src/history.ts` line 16); quantity -3, 1.5 and NaN now pass (`src/orders.ts` line 14); bad page numbers return wrong data silently; date strings with time zones sort wrongly; a page size of 0 gives NaN.
- We ran this in a chat that already held another run, so ML.ai's closing note quoted that run. Use a fresh chat for each workflow.
- Missing tests: the paging function has no test, and the quantity test only covers 0. Risky: the sort changes the caller's array, and the error message changed. Verdict: do not merge, with the minimum fixes listed.

## Proof

| Result | Detail |
|---|---|
| 5 | bugs found, each with file and line. |
| Page 1 of 12 | orders returns the 2 oldest, traced from the code. |
| 0 | files edited. Verdict: do not merge. |

## Things that can trip you up

- **A review turn cannot install packages.** In our run ML.ai refused `npm ci` during the review even though the prompt allowed it, so the report says no test result exists for the diff. Run your own `npm test` before you act on it, or ask ML.ai in a separate task to install and run the checks.
- **Unzipping can drop file modes.** Our first run flagged `setup.sh` for losing its execute bit. That came from how the zip was unpacked, not from the code. The starter now turns file-mode tracking off. Check for the same thing in your own findings.
- **Only uncommitted changes are reviewed.** If your work is already committed, say which commits or branch to compare in the Goal line, for example Run /review deep on the diff between main and this branch.

## Other stacks

The prompt stays the same. Swap the commands.

- **Python.** Keep the prompt. Ask it to run `pytest` and `ruff check` once installs are allowed.
- **Go.** Ask it to include `go vet ./...` in the confirmation step.
- **A branch instead.** In the Constraints line, change git diff to git diff main...HEAD.

## Related workflows

- [Run a security scan on the whole repository](../run-a-security-scan-on-the-whole-repository/README.md)
- [Fix a failing test from a stack trace](../fix-a-failing-test-from-a-stack-trace/README.md)

## FAQs

**Is this the same as /review deep?**

The prompt asks for /review deep. In our run ML.ai chose a general engineer role and did the review itself. The three lists and the verdict are what the prompt guarantees.

**Will it fix the bugs?**

Not with review only in the prompt. Send a second message to apply fixes, and ask for a test per bug.

**What if it finds nothing?**

It should say what it checked and why it would merge. If it returns no lists at all, ask it to show the diff it reviewed.

[Back to all workflows](../../README.md)
