# Starter: Fix flaky CI tests

A small TypeScript project for the [Fix flaky CI tests](../README.md) workflow. It starts in a known state so you can run the workflow in minutes.

## Before the workflow

Fails on some runs. The rate depends on your machine: about 57% locally, 19 of 20 on ML.ai's machine.

What is seeded: `queue.test.ts` waits a fixed `sleep(10)` for the queue to drain, which is shorter than the three jobs need on a busy machine.

## After the workflow

20 of 20 runs pass, typecheck clean.

## Run it

```bash
npm install
for i in $(seq 1 20); do npx vitest run >/dev/null 2>&1 || echo fail; done | wc -l
```

Do not fix it by hand. Open this folder in [ML.ai Code](https://code.ml.ai), paste the prompt from [PROMPT.md](../PROMPT.md) (or use the Try it in ML.ai link in the workflow README) and let ML.ai do it.

To start over, delete the folder and download it again.
