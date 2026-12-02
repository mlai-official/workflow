# Contributing a workflow

A workflow belongs here when it was run for real in ML.ai Code and the result is written down. Estimates and guesses stay out.

Looking for something to write? The [roadmap](ROADMAP.md) lists what is planned. Open an issue to claim one so two people do not run the same workflow.

## What a workflow needs

1. A folder `workflows/<name>/`. The name is the page slug, in lower case with hyphens, for example `fix-flaky-ci-tests`.
2. `PROMPT.md` with the exact prompt you ran. Put words the reader must replace in curly braces.
3. `README.md` with these parts: what it does, the prompt, steps, what happened in your run, proof, things that can trip you up, other stacks, FAQs.
4. A `starter/` folder: a small project in a known state, with a lockfile and no `node_modules`.
5. An entry in `registry.json` with the prompt and its Try it in ML.ai link (`https://code.ml.ai/?prompt=` followed by the URL-encoded prompt).

## Writing the prompt

- Say the goal, the constraints, what done looks like, and what the report must contain.
- Ban the shortcuts that would hide the problem, for example retries or edited tests.
- Keep it short enough to read in one glance.

## Writing the results

- Use numbers from your run: counts, versions, exit codes.
- Say what the machine changes. Flaky-test rates, for one, differ between computers.
- If a step needs approval or a second message, write that down as a gotcha.

## Before you open a pull request

- Run `bash scripts/check-starters.sh` and confirm your starter matches its README.
- Check every link, including the Try it link.
- Fill in the pull request template.
