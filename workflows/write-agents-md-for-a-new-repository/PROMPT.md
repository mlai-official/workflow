# Prompt: Write AGENTS.md for a new repository

Copy this into ML.ai Code.

```text
Goal: Run /init in the {folder} folder and write AGENTS.md for this repository.
Constraints: Only list build, test and lint commands that exist in package.json. Include the folder layout. Install dependencies with npm ci if you need them.
Done when: every command written in AGENTS.md has been run and exits 0.
Report: the exit code for each command and any command you had to correct.
```

[Open it in ML.ai](https://code.ml.ai/?prompt=Goal%3A%20Run%20%2Finit%20in%20the%20%7Bfolder%7D%20folder%20and%20write%20AGENTS.md%20for%20this%20repository.%0AConstraints%3A%20Only%20list%20build%2C%20test%20and%20lint%20commands%20that%20exist%20in%20package.json.%20Include%20the%20folder%20layout.%20Install%20dependencies%20with%20npm%20ci%20if%20you%20need%20them.%0ADone%20when%3A%20every%20command%20written%20in%20AGENTS.md%20has%20been%20run%20and%20exits%200.%0AReport%3A%20the%20exit%20code%20for%20each%20command%20and%20any%20command%20you%20had%20to%20correct.)

## Optional tip

If your repo has several packages, name the one to start with in the first line, then repeat the workflow for the others.
