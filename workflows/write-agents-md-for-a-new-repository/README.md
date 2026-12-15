# Write AGENTS.md for a new repository

ML.ai writes AGENTS.md from your real scripts and folder layout, then runs every command in it to prove each one works.

[Try it in ML.ai](https://code.ml.ai/?prompt=Goal%3A%20Run%20%2Finit%20in%20the%20%7Bfolder%7D%20folder%20and%20write%20AGENTS.md%20for%20this%20repository.%0AConstraints%3A%20Only%20list%20build%2C%20test%20and%20lint%20commands%20that%20exist%20in%20package.json.%20Include%20the%20folder%20layout.%20Install%20dependencies%20with%20npm%20ci%20if%20you%20need%20them.%0ADone%20when%3A%20every%20command%20written%20in%20AGENTS.md%20has%20been%20run%20and%20exits%200.%0AReport%3A%20the%20exit%20code%20for%20each%20command%20and%20any%20command%20you%20had%20to%20correct.) · [Copy the prompt](PROMPT.md) · [Open the starter](starter/)

Try it on the web, or copy the prompt and paste it into the [Mac, Windows or JetBrains app](https://ml.ai/download).

Last verified: 2026-12-15 in ML.ai Code.

## Prompt

```text
Goal: Run /init in the {folder} folder and write AGENTS.md for this repository.
Constraints: Only list build, test and lint commands that exist in package.json. Include the folder layout. Install dependencies with npm ci if you need them.
Done when: every command written in AGENTS.md has been run and exits 0.
Report: the exit code for each command and any command you had to correct.
```

Replace `{folder}` with your project folder. We ran it with `acme-invoices`. If your repo has several packages, put the first package's folder there, then repeat the workflow for the others.

## Try it on the starter

```bash
cd starter
npm ci
bash scripts/check-agents-md.sh   # exits 1: AGENTS.md not found
```

Before: No `AGENTS.md`. The checker script `scripts/check-agents-md.sh` exits 1 because the file is missing.

After the workflow: `AGENTS.md` exists and every command in it that can finish exits 0. `npm start` is documented but not run. The checker script passes and reports 5 commands checked.

## Steps

1. **Open the repository.** Press Try it in ML.ai above and put your project folder where it says `{folder}`. If you work from a zip, upload it first and ask ML.ai to unpack it into a folder and make that folder the project.
2. **Let it read before it writes.** ML.ai reads `package.json`, the lockfile and the folder layout. It only lists commands that exist.
3. **Approve running project code if asked.** ML.ai may ask to approve running your commands. Choose Approve all for this task if you trust the repo. It did not ask in our run.
4. **Check the exit codes.** The report lists each command with its exit code. Anything ML.ai had to correct is named.
5. **Open AGENTS.md.** It sits in the repository root. Commit it so every agent and teammate starts from the same commands.

## What happened in our run

- Project: a small TypeScript invoice service (`acme-invoices`) with vitest, ESLint and two tsconfigs.
- ML.ai picked the CLI and developer tooling engineer role on its own and finished in 41 seconds.
- It read `package.json` and the layout, wrote `AGENTS.md` (39 lines), then ran `npm ci`, `npm run lint`, `npm run check:types`, `npm run test:unit`, `npm run build` and `scripts/check-agents-md.sh`. All six exited 0.
- It did not write `npm test`, which does not exist here. It documented `npm start` but left it out of the done-check because it starts a long-running server.
- No command needed correcting. No approval box appeared in this run.

## Proof

| Result | Detail |
|---|---|
| 6 of 6 | commands run, all exit 0: the 5 in AGENTS.md that can finish, plus the checker script. |
| 0 | invented commands. The missing npm test script was not guessed. |
| 39 lines | in AGENTS.md: commands, what each does, and the folder layout. |

## Things that can trip you up

- **Run it as its own task.** Give ML.ai the repo in a message of its own, then send the prompt. In our first attempt a mixed first message left ML.ai in read-only mode and it ran nothing.
- **Do not put a no-edit rule in the prompt.** A line like Do not change any file blocks the install and the commands too. Only the AGENTS.md write is wanted here.
- **Long-running commands are documented, not run.** ML.ai lists `npm start` but leaves it out of the done-check. Add it to the prompt if you want a start-up check with a timeout.

## Other stacks

The prompt stays the same. Swap the commands.

- **Python.** Swap the commands. Ask for `pytest`, `ruff check` and your build command, and name the virtualenv step.
- **Go.** Ask for `go build ./...`, `go test ./...` and `go vet ./...`.
- **Monorepo.** Run the workflow once at the root, then once per package, and ask each AGENTS.md to link to the root one.

## Related workflows

- [Fix a failing test from a stack trace](../fix-a-failing-test-from-a-stack-trace/README.md)
- [Run a security scan on the whole repository](../run-a-security-scan-on-the-whole-repository/README.md)

## FAQs

**Does ML.ai really run /init?**

In our run ML.ai read package.json and the folder layout and wrote the file. It did not show a separate /init step. The prompt names /init, and the finished AGENTS.md is the same file either way.

**What if a command in my repo needs secrets or a database?**

Say so in the prompt and name the commands to skip. ML.ai will list them in AGENTS.md without running them and tell you which ones it skipped.

**Should I commit AGENTS.md?**

Yes. It is plain text and meant to be shared. Review it first like any other file.

[Back to all workflows](../../README.md)
