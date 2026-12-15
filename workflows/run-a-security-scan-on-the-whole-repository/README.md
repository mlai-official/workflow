# Run a security scan on the whole repository

ML.ai reviews every file and returns each security finding with file, line, severity and a fix, plus what it checked and found safe.

[Try it in ML.ai](https://code.ml.ai/?prompt=Goal%3A%20Run%20%2Fsecurity-review%20on%20the%20whole%20%7Brepository%7D%20repository.%0AConstraints%3A%20Report%20only.%20Do%20not%20edit%20source%20files.%20Installing%20dependencies%20with%20npm%20ci%20is%20fine.%0ADone%20when%3A%20every%20finding%20names%20a%20file%2C%20a%20line%2C%20a%20severity%20and%20a%20fix%2C%20and%20you%20confirmed%20it%20by%20reading%20the%20code.%0AReport%3A%20findings%20sorted%20by%20severity%2C%20then%20anything%20you%20checked%20and%20found%20safe.) · [Copy the prompt](PROMPT.md) · [Open the starter](starter/)

Try it on the web, or copy the prompt and paste it into the [Mac, Windows or JetBrains app](https://ml.ai/download).

Last verified: 2026-12-15 in ML.ai Code.

## Prompt

```text
Goal: Run /security-review on the whole {repository} repository.
Constraints: Report only. Do not edit source files. Installing dependencies with npm ci is fine.
Done when: every finding names a file, a line, a severity and a fix, and you confirmed it by reading the code.
Report: findings sorted by severity, then anything you checked and found safe.
```

Replace `{repository}` with the name of your repository. We ran it with `acme-notes-api`. To scan one service in a monorepo, put that service's folder name there and keep the rest the same.

## Try it on the starter

```bash
cd starter
npm ci
npm test            # 4 passed
npm run typecheck   # clean
```

Before: A small notes API with four planted security problems and four passing tests. Nothing in the tests exercises them.

After the workflow: A report with 13 findings, each with a file, a line, a severity and a fix. No file is edited.

## Steps

1. **Open the repository.** Press Try it in ML.ai above and put your repository name where it says `{repository}`. For a zip, upload it and ask ML.ai to unpack it into a folder and make it the project.
2. **Let it read every source file.** ML.ai picks a security engineer role on its own and reads the whole tree before it reports anything.
3. **Approve the scanner check.** ML.ai asks to approve a command that looks for installed scanners (semgrep, gitleaks, trivy). We chose Approve all.
4. **Read the findings by severity.** Each finding has a file, a line, a severity and a fix. Critical and high come first.
5. **Check the safe list.** The end of the report names what ML.ai checked and found safe, and what it could not run. Use it to see the limits of the review.

## What happened in our run

- Project: a small TypeScript notes API (`acme-notes-api`) with sessions, an in-memory SQLite store and four vitest tests.
- Even while only unpacking the zip, ML.ai spotted four likely problems and left them untouched.
- On the review turn ML.ai picked the security engineer role, asked to approve one project-code command (a check for installed scanners), and finished in 1 minute 51 seconds.
- ML.ai could not install dependencies during the review turn, so `npm test` and the typecheck did not run and semgrep, gitleaks and trivy were not available. It said so in the report. It confirmed four findings by running the vulnerable pattern in memory, and `npm audit` ran against the lockfile.
- The report has 13 findings: 1 critical, 3 high, 3 medium and 6 low, then a list of what was checked and found safe.

## Proof

| Result | Detail |
|---|---|
| 13 | findings, each with a file, a line, a severity and a fix. |
| 1 critical, 3 high | SQL injection, path traversal, a hardcoded secret and a delete with no owner check. |
| 0 | files edited. The search injection was reproduced in memory and returned another user's note. |

## Things that can trip you up

- **A review turn cannot install packages.** In our run ML.ai refused `npm ci` and file writes during the review, even though the prompt allowed installs. Expect a static review plus small in-memory checks. ML.ai ended by asking whether to install and continue. We did not test that follow-up.
- **Scanners are not preinstalled.** semgrep, gitleaks and trivy were not on the machine. ML.ai says so in the report instead of pretending it ran them. Add them to your CI for the checks ML.ai cannot run.
- **Low findings add noise.** Six of the 13 findings were low severity hardening notes. Ask for critical and high only if you want a short list.

## Other stacks

The prompt stays the same. Swap the commands.

- **Python.** Add the framework to the Goal line, for example Django, so ML.ai checks the right patterns (raw SQL, `eval`, `pickle`, template autoescape).
- **Go.** Ask it to check `database/sql` queries, `filepath.Join` with user input and `crypto/rand` versus `math/rand`.
- **Dependencies only.** Change the goal to audit the lockfile with `npm audit` and rank by whether the package is a runtime dependency.

## Related workflows

- [Review uncommitted changes before a PR](../review-uncommitted-changes-before-a-pr/README.md)
- [Fix a failing test from a stack trace](../fix-a-failing-test-from-a-stack-trace/README.md)

## FAQs

**Is this the same as /security-review?**

The prompt asks for /security-review. In our run ML.ai chose the security engineer role and did the review itself. The severity-ordered findings and the list of what it found safe are what the prompt guarantees.

**Does it replace a scanner or a pen test?**

No. It reads the code and checks what it can reproduce. It is a fast first pass, and the report lists what it could not run.

**Will it change my code?**

Not with report only in the prompt. It lists a fix for each finding and leaves the edit to you.

**What if it asks to install dependencies?**

ML.ai ended its report by asking whether to apply fixes, and said that needs installs allowed. We did not test that follow-up, so treat it as a second task.

[Back to all workflows](../../README.md)
