# Starter: Run a security scan on the whole repository

A small TypeScript project for the [Run a security scan on the whole repository](../README.md) workflow. It starts in a known state so you can run the workflow in minutes.

## Before the workflow

A small notes API with four planted security problems and four passing tests. Nothing in the tests exercises them.

What is seeded: `src/db.ts` builds a search query by string interpolation and deletes notes without checking the owner. `src/app.ts` reads `req.query.name` straight into a file path. `src/config.ts` has a hardcoded session secret.

## After the workflow

A report with 13 findings, each with a file, a line, a severity and a fix. No file is edited.

## Run it

```bash
cd starter
npm ci
npm test            # 4 passed
npm run typecheck   # clean
```


Needs Node.js 22.13 or later. The starter uses the built-in `node:sqlite` module.

Do not fix it by hand. Open this folder in [ML.ai Code](https://code.ml.ai), paste the prompt from [PROMPT.md](../PROMPT.md) (or use the Try it in ML.ai link in the workflow README) and let ML.ai do it.

To start over, delete the folder and download it again.
