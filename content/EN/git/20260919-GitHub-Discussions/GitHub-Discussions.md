---
description: "I have been using GitHub for quite a while. I know how to open an issue, how to review a pull request, how to look at Actions when something turns red."
tags:
  - github
  - discussions
alternate: ES/git/20260919-GitHub-Discussions/09-blog-github-discussions
---
# GitHub Discussions, the feature I had not seen for years (and how to enable it in your repository)

I have been using GitHub for quite a while. I know how to open an *issue*, how to review a *pull request*, how to look at *Actions* when something turns red. But a few days ago I discovered that there is a tab called **Discussions** that I had never used, and that it had been there all this time, one click away.

It was not a new feature. It was a feature that **I did not know about**.

This article is what I wish I had read back then: what GitHub Discussions is, what it is really for, how it differs from Issues, how to enable it step by step, and a couple of details that confused me along the way. If you did not know it existed either, welcome to the club.

---

## What is GitHub Discussions

GitHub Discussions is a **conversation forum inside your own repository**.

It sounds simple, and it is. The key is in the word *inside*: conversations live in the same place as the code, the same people who open issues can participate, and everything is searchable and linkable from the README. It is not a Discord, not a subreddit, not a Telegram group: it is a conversation layer attached to the project.

GitHub describes it as a space for conversations that are **open and community-oriented**, in contrast to issues, which are intended for concrete, actionable work.

Think of the difference like this:

- An **issue** says: *"this is broken, here is the command that reproduces it"*.
- A **discussion** says: *"is this happening to anyone else?", "does this idea make sense?", "look at what I built", "how would you do this?"*.

That distinction seems academic until your issue list fills up with questions that are not bugs and ideas that are not tasks yet.

---

## Discussions is not Issues (nor Wiki, nor Projects)

This is the table that would have saved me time:

| Tool | What it is for | The typical mistake |
| --- | --- | --- |
| **Issues** | Actionable work: bugs, tasks, concrete proposals with a closing criterion | Using them as a question forum and turning them into a graveyard |
| **Discussions** | Open conversation: questions, ideas, showing work, announcements, polls | Using them as a task list and losing sight of what needs to be done |
| **Wiki** | Stable documentation, written to last | Writing documentation that ages without an owner |
| **Projects** | Planning: boards, columns, statuses | Duplicating there what is already in issues |

A mental rule that works for me: **if it has a clear "done / not done", it goes to Issues. If it is a conversation that may never end, it goes to Discussions.**

---

## What it is really for

Beyond theory, these are the uses I see for it:

1. **Community questions.** "How do I download historical data?", "why does this test skip?", "what does this warning mean?". Questions that are not bugs and that, if answered well, become documentation for the next person.
2. **Ideas and proposals.** A space where an idea can mature *before* becoming a task. If it matures, it becomes an issue. If not, the conversation is recorded.
3. **Showing work.** Letting someone show what they built with your project. This generates more motivation than any badge.
4. **Negative results.** In research projects it is gold: "I tested this hypothesis and it did not work". That is not an issue, it is knowledge.
5. **Announcements.** Publishing versions or important changes without them getting lost in the feed.
6. **Polls.** Asking the community what to prioritize, with real votes.

And a not insignificant side effect: public discussions **are indexed by search engines**. If someone searches for your same problem on Google, they can reach the answer you already gave. That is support that works while you sleep.

---

## How to enable it step by step

It takes less than a minute:

1. Go to your repository on GitHub.
2. Go to **Settings** (the last tab in the repo's top bar).
3. In the side menu, go to **General**.
4. Scroll down to the **Features** section.
5. Check the **Discussions** box (you will see a *Set up discussions* button).
6. Confirm. A **Discussions** tab will appear next to *Code*, *Issues*, *Pull requests*, *Actions*…

A couple of notes:

- In **public repositories it is free**. In private repositories, GitHub offers it on paid plans (Team / Enterprise).
- If you have **Issues disabled**, enable them first: GitHub relies on them to enable Discussions.
- GitHub automatically creates some **default categories**: *Announcements*, *General*, *Ideas*, *Polls*, *Q&A* and *Show and tell*. They work well as they are; later you decide whether to rename them.

When you enable it, GitHub suggests publishing a **welcome post** with a generic template. Here comes my first piece of advice: **do not publish it as is**. It is the first thing anyone who enters will see, and the default template says nothing about your project. Change it.

---

## The welcome post

This is the template I ended up using, adapted from GitHub's. Copy it, tweak it, and publish it in the **Announcements** category:

```markdown
## 👋 Welcome

<A sentence that says what your project is and what it is NOT.>

This is the place to talk about the project, the method, and the research.

### What this space is for

- ❓ **Questions** — "how do I do X?", "why does Y happen?"
- 💡 **Ideas** — propose an improvement, a feature, a better explanation.
- 🔬 **Research** — show an experiment, even the ones that failed.
- 🤖 **Agents** — share what your AI agent built and what it got wrong.
- 📣 **Announcements** — versions, milestones, important changes.

### What goes in Issues instead of here

A bug with a **reproducible command and its actual output**. Issues is for what
is broken; Discussions is for what we are still thinking about.

### Before starting

| Read | Why |
|---|---|
| CONTRIBUTING.md | how to contribute |
| README.md | what the project is and is not |

### Introduce yourself

Comment below: what you do, what you want to learn, and whether you bring an
AI agent. No credentials required: beginners are
explicitly welcome.
```

Afterwards, **pin the post** so it does not get lost: inside the discussion, menu `⋯` → *Pin discussion*.

---

## Categories and their three formats

This is the part that took me the longest to understand, so I will explain it slowly.

Each category has a **discussion format**, and that completely changes how it behaves. To see it: in the Discussions sidebar, next to the word **Categories**, there is a **pencil ✏️**. Clicking it takes you to *Manage discussion categories*, where you see the list. And watch out for this: **the pencil at the top manages the list; to edit a specific category you have to click the pencil on its own row.**

Inside each category's editor is the **Discussion format** field, with three options:

| Format | What it does | When to use it |
|---|---|---|
| **Open-ended discussion** | Normal conversation. Anyone can open threads. There is no "correct answer". | Ideas, debates, showing work, polls |
| **Question or answer** | Lets you **mark an answer as correct**. The thread appears resolved. | Questions and support |
| **Announcement** | Only maintainers can **create** discussions; everyone else comments. | Announcements and notices |

![Discussions category management, with the Q&A category showing "Answers enabled"](images/crypto-trading-lab-discussions-categories.webp)

*The categories screen shows it at a glance: Q&A shows "Answers enabled" in green, and Announcements has a lock because only maintainers can post.*

My recommended distribution:

- **Announcements** → *Announcement* format.
- **Q&A** → *Question or answer* (it is the only one where you want to mark answers).
- **Ideas**, **Polls**, **General**, **Show and tell** → *Open-ended discussion*.

---

## The detail that confused me: "mark as answer"

When I enabled Discussions, someone told me: *"disable marking answers as answers in the welcome post"*. I looked for that option everywhere and could not find it. In the end I understood two things:

1. **It is not a post option.** There is no per-post toggle. It is a property of the **category**: the *Question or answer* format is what enables "mark answer".
2. **If your post is in Announcements, it is already resolved.** That format does not allow marking answers. There was nothing to disable.

In other words, the option I was looking for did not exist because the problem I was trying to solve was already solved by design. Lesson: on GitHub, many "post options" are actually **properties of the container**, not of the content.

Another confusing detail: in the discussion list a box appears called **"Most helpful"** that says *"mark someone's comment as the answer if it helped you"*. It is a generic GitHub tip; it appears there even if your category does not allow marking answers. It does not mean you have something misconfigured.

![Discussions listing with the welcome post in the Announcements category](images/crypto-trading-lab.webp)

*This is what a freshly enabled Discussions looks like: one Announcements category, one pinnable welcome post, and zero noise. Ideal state to start.*

---

## Best practices

What I would do (and what I did) from day one:

1. **Write a real welcome post**, do not leave the default template. Explain what goes where.
2. **Pin that post** so it is always at the top.
3. **Link Discussions from your README and from the issue templates.** Less friction, fewer questions in the wrong place. On GitHub you can set contact links when opening an issue: perfect for saying "is it a question? go to Discussions".
4. **Adjust the category descriptions** to your project. They take two minutes and guide a lot.
5. **Convert when appropriate.** If a discussion stops being a conversation and becomes a concrete bug, convert it into an issue. That way actionable work goes back to its place.
6. **Do not let Discussions become a dump.** A question unanswered for weeks does more harm than not having the feature.

---

## When NOT to use Discussions

To be honest, not everyone needs it:

- If your project is **solo and private**, you will probably never use it.
- If you already have **an active community somewhere else** (Discord, forum, Telegram), adding another channel may fragment it instead of uniting it.
- If nobody is going to moderate it, it fills with noise and gives a worse image than not having it.

Discussions shines when there are **several people asking similar questions** and you want the answers to remain public and searchable.

---

## How I applied it to my project

I am developing a research project about cryptocurrencies, with one particularity: most of the development I do **together with AI agents**, and I want other people to be able to do the same. The repository is the closest thing to a specification with code that gradually reaches it.

In that context, Discussions fits perfectly for three concrete things:

- **Questions** from someone who clones the repository and does not know where to start.
- **Ideas** that are not roadmap chapters yet.
- **Research results**, including negative ones. In a project that tries to measure whether a real statistical edge exists, an "I tested this and it did not work" is worth as much as a "it worked".

And one thing I did not expect: having Discussions forced me to **write the rules better**. When you have to explain where each thing goes, you discover that you did not have it so clear either.

---

## Conclusion

GitHub Discussions had been in front of me for years and I did not see it. It is a forum inside your repository, free on public projects, that separates **conversation** from **pending work** and leaves the answers where Google can find them.

Enabling it costs a minute: *Settings → General → Features → Discussions*. What really costs is writing a good welcome post, organizing the categories, and moderating consistently. But that is no longer a GitHub feature: that is building community.

If you have an open project and your issue list is full of questions, try it. It took me years to discover it; you can take a minute.

---

---

## Publishing sheet

Support material for taking this entry to your blog. Delete it before publishing.

**Title (choose one):**

- GitHub Discussions: the feature I had not seen for years (and how to enable it)
- What GitHub Discussions is and why you should enable it in your repository
- Enabling Discussions on GitHub: a guide for someone who did not know it existed

**Meta description (≈155 characters):**

> GitHub Discussions is a forum inside your repository. What it is, how it differs from Issues, how to enable it step by step, and what details confuse you when starting.

**Tags:** `github`, `open source`, `community`, `development`, `tools`

**Images (they are already in this folder, rename them if you want):**

| File | Suggested caption |
|---|---|
| `crypto-trading-lab.png` | Freshly enabled Discussions, with the welcome post in Announcements |
| `crypto-trading-lab-discussions-categories.png` | Category management: Q&A with "Answers enabled" and Announcements with a lock |

If the blog does not accept relative paths, upload them and replace the Markdown links.

**Honesty note:** the article tells a real experience —discovering the feature, enabling it, getting confused by "mark as answer"— and that is why it includes those corrections instead of hiding them. It is more useful for the reader, and more honest.
