---
description: "When you use a code assistant or AI agent working locally on your Git repository, it is very common for the process to stop suddenly…"
tags:
  - git
  - artificial intelligence
  - auditing
alternate: ES/git/20261102-Medir-codigo-creado-por-Agentes-IA-herrmientas-terminal/git-tools-IA-medir
---

---

# Audit and measure the code created by an AI Agent in your Git repository

![](images/Portada.webp)

When you use a code assistant or AI agent working locally on your Git repository, it is very common for the process to stop suddenly —for example, when API tokens or the session quota run out—, leaving you with a massive volume of changes in your working directory.

To keep strict control of your project, verify authorship, and know exactly how much code was generated or modified without having to review file by file manually, we have very powerful native tools and lightweight terminal user interfaces (TUI) fully integrated into distributions such as Debian and MX Linux.

---

## 1. The native and immediate method: `git diff`

If the agent stopped and left the files modified or created directly in your working area (without making an automatic `commit`), the fastest and most accurate tool is the `git diff` command.

### Statistical summary of changes (`--stat`)

To get a quick bird's-eye view that breaks down how many files were touched and how many lines were added or removed in each one:

```bash
git diff --stat

```

**Example output:**

```text
 src/main.py      | 145 +++++++++++++++++++++++++++++++++++++++---------
 src/ui/main.py   |  82 +++++++++++++++++++++++++++
 2 files changed, 227 insertions(+), 38 deletions(-)

```

### Brief total count (`--shortstat`)

If you are only interested in the total impact figure in lines of code:

```bash
git diff --shortstat

```

### Full line-by-line view

To inspect the exact content of what the AI wrote:

```bash
git diff

```

*Note: If the agent created entirely new files that Git is not tracking yet (untracked files), remember to temporarily add them to the index without modifying their content with `git add -N .` before running the diff.*

---

## 2. Temporary audit of recent commits (`git log`)

If the agent was operating autonomously and made several automatic `commits` before running out of tokens, you can audit its activity by limiting it by time or by number of commits.

### View the changes of the last commits

If it made the last 3 commits in your repository:

```bash
git diff --stat HEAD~3 HEAD

```

### Filter changes by time window

If you need to know exactly how much code was written in the last 2 hours (the time the AI session lasted):

```bash
git log --since="2 hours ago" --stat

```

### Quick one-line script to add up created and deleted lines

You can combine `git log` with `awk` to get an exact metric balance of the work done by the agent over a time range:

```bash
git log --since="2 hours ago" --pretty=tformat: --numstat | awk '{add += $1; subs += $2} END {printf "Líneas creadas: %s | Líneas eliminadas: %s (Total neto: %s)\n", add, subs, add-subs}'

```

---

## 3. Visual exploration with `lazygit`

When the number of modified files is high, reading the plain-text standard output can become tedious. An excellent alternative available in developer package ecosystems is **`lazygit`**.

> *Note: Tools like `gitui` (written in Rust) are sometimes not found in traditional stable Debian repositories due to packaging policies, but `lazygit` offers a highly fluid, feature-rich terminal interface.*

### Quick installation

In many Debian/MX Linux environments you can install it or download the static binary directly from its official GitHub repository, or through compatible managers. Once installed, simply go to the root of your project and run it:

```bash
lazygit

```

### Key advantages in your AI workflow:

* **Panel navigation:** Lets you move with the arrow keys or mouse between the list of modified files, the commit tree, staged files, and detailed differences (diffs) with color syntax highlighting.
* **Selective control:** You can decide which parts of the AI-generated code you want to discard (`discard`), which fragments to keep (`stage line/hunk`), and which to discard interactively before validating your final version.

---

## 4. Global statistics by author with `git-quick-stats`

If in your repository you collaborate with one or more automated agents configured with a specific Git user, you can install a very lightweight statistics utility:

```bash
sudo apt install git-quick-stats

```

Once installed, inside your repository you run:

```bash
git-quick-stats

```

This will open an interactive menu where you can consult a detailed breakdown by contributor, lines contributed by date, activity by time of day, and a complete report of the code's impact within the repository.

---
