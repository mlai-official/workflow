# Starter: Review uncommitted changes before a PR

A small TypeScript project for the [Review uncommitted changes before a PR](../README.md) workflow. It starts in a known state so you can run the workflow in minutes.

## Before the workflow

A git repo with one commit and uncommitted changes: a new order history module, its test, and a weakened quantity check. 3 tests pass.

What is seeded: The patch loosens the quantity check in `src/orders.ts` so negative and fractional quantities pass, and adds `src/history.ts`, where page 1 skips the newest orders and the sort changes the caller's array. The new test file never calls the paging function.

## After the workflow

A review with 5 bugs, 6 missing tests and 6 risky changes, and a verdict of do not merge. No file is edited.

## Run it

```bash
cd starter
npm ci
bash setup.sh        # makes the repo and applies the uncommitted changes
git status --short   # 3 changed files
npm test             # 3 passed
```


Run `bash setup.sh` first. It makes a git repo with one commit and applies `pending-changes.patch` as uncommitted changes. It stops if a `.git` folder already exists. To start over, delete `.git` and run it again.

Do not fix it by hand. Open this folder in [ML.ai Code](https://code.ml.ai), paste the prompt from [PROMPT.md](../PROMPT.md) (or use the Try it in ML.ai link in the workflow README) and let ML.ai do it.

To start over, delete the folder and download it again.
