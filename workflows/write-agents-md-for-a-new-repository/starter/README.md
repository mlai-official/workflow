# Starter: Write AGENTS.md for a new repository

A small TypeScript project for the [Write AGENTS.md for a new repository](../README.md) workflow. It starts in a known state so you can run the workflow in minutes.

## Before the workflow

No `AGENTS.md`. The checker script `scripts/check-agents-md.sh` exits 1 because the file is missing.

What is seeded: `package.json` has no `npm test` script. The test command is `npm run test:unit`, and the type check is `npm run check:types`. A generic `AGENTS.md` that says `npm test` would fail, which is what the checker catches.

## After the workflow

`AGENTS.md` exists and every command in it exits 0. The checker script passes and reports 5 commands checked.

## Run it

```bash
cd starter
npm ci
bash scripts/check-agents-md.sh   # exits 1: AGENTS.md not found
```

Do not fix it by hand. Open this folder in [ML.ai Code](https://code.ml.ai), paste the prompt from [PROMPT.md](../PROMPT.md) (or use the Try it in ML.ai link in the workflow README) and let ML.ai do it.

To start over, delete the folder and download it again.
