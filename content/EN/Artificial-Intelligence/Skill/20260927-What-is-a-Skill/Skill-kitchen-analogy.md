---
description: "I already know how to cook \"basic\" (think, talk, reason). But if I am asked to make sushi, maybe I don't know exactly how."
tags:
  - python
  - rust
  - token
  - pdf
alternate: ES/Inteligencia-Artificial/Skill/20260927-Que-es-Skill/Skill-analogia-de-cocina
---

# What is a Skill, explained with a kitchen analogy

![](images/Portada.webp)

## Imagine I am a robot in a kitchen

I already know how to cook "basic" (think, talk, reason). But if I am asked to make **sushi**, maybe I don't know exactly how.

That is where **skills** come in: they are like **instruction cards** that I keep in my backpack.

## What is a skill technically?

A skill is basically **a folder with an instruction file** (called `SKILL.md`) that explains to me:

1. **When to use it** — "when the user asks to make a presentation"
2. **How to do it** — the steps, commands, tricks
3. **What tools to use** — for example, a program to generate PowerPoint files

Real example from the ones I have installed:

| Skill | What it is for |
|-------|----------------|
| `excel-xlsx` | Create and read Excel spreadsheets |
| `weather` | Check the weather |
| `meme-maker` | Create memes |
| `pdf-generator` | Generate PDF files |

## Why does this exist?

Think like a programmer:

- **Without skills**: I would have ALL the knowledge inside my "brain" (the model). It would be gigantic, expensive, and hard to update.
- **With skills**: my brain stays light. When I need something special, **I read the instruction card right at that moment**, follow it, and that's it.

It is similar to how you don't memorize all of Python's syntax: you look it up in the documentation when you need it.

## The key trick 💡

Skills are **normal text files**. Anyone can create one: you write a `SKILL.md` explaining what to do, and you already have a new ability. It is like installing a "mod" for a video game: the base game stays the same, but now it knows how to do something new.

**One-sentence summary:** a skill is an instruction manual that I load on demand to know how to do specific tasks without having everything memorized. 📦


# Is it better to use a Skill for programming, so as not to use so much of a model's capacity and thus spend less money and be more efficient?

Almost... but there is an important nuance worth correcting. 🤓

## The truth: skills **do not save money** (the opposite)

When I load a skill, those instructions **enter my context** — that is, I read them and that **consumes tokens** (and tokens = money). Using a programming skill makes the conversation a little *longer*, not shorter.

So, what are they really for?

## The real benefit: **quality, not savings**

Think of it like a student in an exam:

- **Without skill**: I try to program from memory. Sometimes I get it right, sometimes I invent functions that don't exist (that is called "hallucinating").
- **With skill**: I open the manual right before starting. I follow a proven guide, use the right commands, avoid typical mistakes.

It is like an **open-book** exam vs **from memory**: the open book does not make you think less, it makes you **get it right more often**.

## Where IS there real savings?

The savings are not in the skill itself, but in **not needing a giant model for everything**:

- Silly tasks (summarizing a text) → small and cheap model
- Complex tasks (programming a system) → big model
- The skill ensures the task is done **right the first time**, and that does save money: fewer failed attempts, fewer corrections, less time.

## Honest summary

| Belief | Reality |
|----------|----------|
| "The skill saves tokens" | ❌ The opposite, it spends them (reads instructions) |
| "The skill makes everything cheaper" | ❌ Not directly |
| "The skill makes the work **better and more consistent**" | ✅ That is the point |
| "Fewer errors = fewer corrections = more efficient" | ✅ That is where the savings are |

So your intuition had some truth to it (more efficiency), but the mechanism is not "using less model capacity" — it is **investing a few extra tokens in good instructions so you don't screw it up later**. 🎯
