---
description: "Sometimes Codex CLI shows a notice like this:"
tags:
  - codex
  - chatgpt
alternate: ES/Inteligencia-Artificial/Open-AI/20260812-Codex-estado-de-uso/tutorial_codex_uso
---
# How to check Codex CLI usage on ChatGPT Plus

## What does the message mean?

Sometimes Codex CLI shows a notice like this:

```text
Heads up, you have less than 25% of your weekly limit left. Run /status for a breakdown.
```

This means that the Codex weekly quota is about to run out.

It does not mean that your entire ChatGPT Plus subscription has run out.

## How to check the status from the terminal

Inside Codex CLI you can run:

```bash
/status
```

That command shows:

- 5-hour limit
- weekly limit
- remaining percentage
- reset date

## How to check the status from the web

You can also open the Codex web dashboard:

[https://chatgpt.com/codex/cloud/settings/analytics](https://chatgpt.com/codex/cloud/settings/analytics)

There you will see something similar to this screenshot:

![](images/estado_uso_codex.webp)

## Explanation of the limits

### 1. 5-hour limit

This limit resets several times a day.

If it shows:

```text
99% remaining
```

it means you have barely used the quota for the last 5 hours.

---

### 2. Weekly limit

This is the most important one.

If it shows:

```text
21% remaining
```

it means only 21% of the weekly quota is left.

When it reaches 0%, Codex will stop working until the next weekly reset.

---

### 3. Credits remaining

If it shows:

```text
0
```

it means there are no extra purchased credits to keep using Codex after the weekly limit runs out.

## Why does it get used up so fast?

The weekly limit gets used up faster when:

- automatic agents are used
- multiple rounds are made
- large repositories are analyzed
- complete projects are ported
- `gpt-5.5` is used a lot
- tests are run constantly

For example, an automatic 10-round script can consume a huge amount of context.

## How to save Codex quota

A good strategy is to combine several tools:

### Use Codex only for difficult tasks

For example:

- complex debugging
- architecture
- delicate refactors
- complicated ports

### Use other AI for repetitive tasks

For example:

- Hermes
- Zhipu AI
- OpenCode
- Aider
- Cline

That way you can save quite a bit of weekly quota.

## Recommendations

- split large tasks into small parts
- open new sessions frequently
- avoid prompts like “analyze the whole project”
- use specific prompts
- clear long context
- use other AI for simple tasks

## Example of an efficient prompt

Better:

```text
Port only src/player.cpp to PyQt6
```

Worse:

```text
Continue porting the entire project
```

## Conclusion

Even if you have ChatGPT Plus, Codex CLI has separate limits for intensive programming.

The Analytics dashboard helps you understand how much is still available and when the limits will reset.
