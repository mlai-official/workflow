# Prompt: Run a security scan on the whole repository

Copy this into ML.ai Code.

```text
Goal: Run /security-review on the whole {repository} repository.
Constraints: Report only. Do not edit source files. Installing dependencies with npm ci is fine.
Done when: every finding names a file, a line, a severity and a fix, and you confirmed it by reading the code.
Report: findings sorted by severity, then anything you checked and found safe.
```

[Open it in ML.ai](https://code.ml.ai/?prompt=Goal%3A%20Run%20%2Fsecurity-review%20on%20the%20whole%20%7Brepository%7D%20repository.%0AConstraints%3A%20Report%20only.%20Do%20not%20edit%20source%20files.%20Installing%20dependencies%20with%20npm%20ci%20is%20fine.%0ADone%20when%3A%20every%20finding%20names%20a%20file%2C%20a%20line%2C%20a%20severity%20and%20a%20fix%2C%20and%20you%20confirmed%20it%20by%20reading%20the%20code.%0AReport%3A%20findings%20sorted%20by%20severity%2C%20then%20anything%20you%20checked%20and%20found%20safe.)

## Optional tip

To scan one service in a monorepo, change the first line to name the folder. Keep the rest the same.
