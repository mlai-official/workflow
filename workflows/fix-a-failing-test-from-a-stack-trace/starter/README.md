# Starter: Fix a failing test from a stack trace

A small TypeScript project for the [Fix a failing test from a stack trace](../README.md) workflow. It starts in a known state so you can run the workflow in minutes.

## Before the workflow

1 failed, 2 passed. The failing test is `login returns 200`.

What is seeded: `src/session-store.ts` saves `expiresAt` in seconds but compares it with `Date.now()` in milliseconds, so every new session counts as expired.

## After the workflow

3 passed, typecheck clean.

## Run it

```bash
npm install
npm test 2>&1 | tee stack-trace.txt
```

Do not fix it by hand. Open this folder in [ML.ai Code](https://code.ml.ai), paste the prompt from [PROMPT.md](../PROMPT.md) (or use the Try it in ML.ai link in the workflow README) and let ML.ai do it.

To start over, delete the folder and download it again.
