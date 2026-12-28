---
description: "If you work with modern development tools —and especially with AI agents that run in the terminal—, sooner or later you will need a…"
tags:
  - nodejs
  - ubuntu
  - debian
  - codebuddy
alternate: ES/Inteligencia-Artificial/CodeBuddy/20261026-codebuddy-cli-como-instalar-en-linux/codebuddy-cli-linux
---
# How to install Node.js 24 on Ubuntu, Debian, and derivatives, and how to leave CodeBuddy CLI working without interruptions

![](images/Portada.webp)

If you work with modern development tools —and especially with AI agents that run in the terminal—, sooner or later you will need a recent version of Node.js. The versions included by default in distributions such as Debian or Ubuntu tend to fall behind, so the most reliable option is to use **NodeSource**, which maintains up-to-date Node.js repositories for the main branches.

In this entry we will see how to install **Node.js 24** on Ubuntu, Linux Mint, Debian, MX Linux, and any derivative of these. And, as a bonus, I will explain how to configure **CodeBuddy CLI** so it does not keep asking you for confirmation at every step, focusing on the mode I personally use: `bypass permissions`.

---

## Part 1 — Install Node.js 24 with NodeSource

### Why NodeSource and not `apt install nodejs`?

You could install Node.js directly from your distribution's repositories with:

```bash
sudo apt install nodejs
```

But the version you would get would depend on your operating system version and, in many cases, would be outdated. NodeSource offers specific repositories for each Node.js branch (18.x, 20.x, 22.x, 24.x…), so you can have a recent version and receive updates within that same branch without complications.

### Step 1 — Add the NodeSource repository for Node.js 24

Run the official setup script. The `setup_24.x` part indicates that you are configuring the **24.x** branch:

```bash
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
```

This command adds the NodeSource repository to your system and prepares APT to get Node.js from there.

> **Note:** If in the future you want to install another branch (for example, 26.x when it comes out), you will only need to change `setup_24.x` to `setup_26.x` and repeat the process.

### Step 2 — Install Node.js

With the repository already configured, install the package:

```bash
sudo apt-get install -y nodejs
```

### Step 3 — Check that everything went well

Verify the Node.js version:

```bash
node -v
```

You should see something like `v24.x.x`. You can also check that npm (the Node.js package manager, which is installed together with Node.js) is available:

```bash
npm --version
which node
which npm
```

The usual paths are `/usr/bin/node` and `/usr/bin/npm`.

### Step 4 — Confirm that you are really using NodeSource

To make sure the `nodejs` package comes from the NodeSource repository and not from your distribution's, run:

```bash
apt policy nodejs
```

The output should show a reference to `https://deb.nodesource.com/node_24.x`. You can also check the APT configuration files directly:

```bash
grep -R "nodesource" /etc/apt/sources.list /etc/apt/sources.list.d/ 2>/dev/null
```

On modern systems it is usual to find a file such as `/etc/apt/sources.list.d/nodesource.sources` pointing to that repository.

### Step 5 — Keep Node.js updated

You do not need to download anything manually again. Updates within the 24.x branch arrive through the usual APT system:

```bash
sudo apt update
sudo apt upgrade
```

If you want to specifically check whether a new Node.js version is available:

```bash
apt list --upgradable 2>/dev/null | grep nodejs
```

If nothing appears, there are no pending updates for `nodejs` at that time.

---

## Part 2 — CodeBuddy CLI and its permission modes

### Installation command

I take the installation command from this address:

[https://www.workbuddy.ai/docs/cli/installation](https://www.workbuddy.ai/docs/cli/installation)

and it is:

```bash
npm install -g @tencent-ai/codebuddy-code
```

Once you have Node.js up to date, many terminal tools will work without problems. One of them is **CodeBuddy CLI**, an AI agent that can read files, edit code, run commands, and carry out development tasks directly from the terminal.

By default, CodeBuddy is quite cautious: before making changes or running commands that could have side effects, it asks you for confirmation. That is fine to start with, but after working for a while it can become disruptive. That is what the **permission modes** are for.

### The modes you can cycle through with `Shift+Tab`

Inside a CodeBuddy CLI session, if you press **`Shift+Tab`** (on Windows `Alt+M` also works as an alias), you rotate through the following modes:

| Mode | What it allows without asking | When it makes sense to use it |
| --- | --- | --- |
| **default** | Read tools within trusted directories | Sensitive work or first sessions; it is the most conservative mode |
| **bypass permissions on (shift+Tab to cycle)   ← for agents** | Most approvals are skipped | Isolated environments (containers, VMs, offline development) |
| **accept edits on (shift+Tab to cycle)  ← for agents** | Reading and editing files within trusted directories | When you want to write code and then review with `git diff` |
| **auto mode on (shift+Tab to cycle)  ← for agents** | Actions that would normally ask for confirmation are sent to a classifier that decides allow/deny | You want to reduce interruptions but keep some safety limit |
| **plan mode on (shift+Tab to cycle)  ← for agents** | Delegates to the previous mode and also allows writing session plan files | Before touching code, to explore and plan |
| **delegate** | Only coordination tools (agents, tasks); implementation tools are blocked | When the main agent only distributes work to subagents |

The full cycle is: `default → bypassPermissions → acceptEdits → auto (if available) → plan → delegate → default…`.

### An important nuance: modes are not everything

Even if you choose a permissive mode, CodeBuddy evaluates each tool call in several layers before deciding. The `deny` and `ask` rules you have configured **always take priority over the mode**. For example, if you have a rule that prohibits `Bash(rm -rf *)`, `bypassPermissions` mode will not bypass it. Likewise, in interactive sessions Bash commands considered dangerous may still ask for confirmation even in `bypassPermissions`.

That is: `bypassPermissions` is not an absolute "yes to everything". It is a mode that **skips most routine approvals**, but keeps critical safeguards.

---

## Part 3 — My preferred mode: `bypass permissions on`

Of all the modes, the one I personally use almost always is **`bypassPermissions`**. The reason is simple: **it is not asking me for permissions every other minute**, so I can focus on something else while the agent makes progress.

### How to activate it

You have two ways:

1. **During the session:** press `Shift+Tab` until you see the indicator `⏵⏵ bypass permissions on (shift+tab to cycle)` at the bottom of the interface.
2. **When starting the CLI:** if you want it to be the default mode from the start, use the `--permission-mode bypassPermissions` flag or its alias `-y` (or `--dangerously-skip-permissions`).

### What to expect (and what not)

- **It does skip most routine confirmations**, which is exactly what I am looking for: the agent can read files, edit them, run normal commands, and keep working without stopping to ask me for permission.
- **It is not a free pass for destructive commands.** As I said before, `deny`/`ask` rules and safety checks for dangerous Bash commands may still block it.
- **It requires common sense.** The official documentation recommends using this mode **only in isolated environments**: containers, virtual machines, or development containers without access to sensitive data or the production network. Leaving it running in a disposable container is not the same as leaving it on your main machine with access to everything.

If what you want is a middle ground —fewer interruptions but with some safety filter—, **`auto`** mode can be a good alternative: it sends actions that would normally ask for confirmation to a classifier that decides whether to allow them or not, instead of skipping them directly. But if your priority is "don't ask me and let me focus on something else", `bypassPermissions` is the best fit.

## Update codebuddy

## How to update CodeBuddy on Linux

To update CodeBuddy to its latest version, open a terminal and run:

```bash
codebuddy update
```

CodeBuddy will check whether a new version exists and, if it is available, will perform the update automatically.

**Example:**

```text
→ Checking for updates (current: 2.181.0)
! Update available: 2.181.0 → 2.184.0
✓ Successfully updated to 2.184.0
```

To check the installed version, run:

```bash
codebuddy --version
```

### Workaround for possible errors during the update

Sometimes, the update may fail showing the npm error `ENOTEMPTY`. This can happen when temporary folders from a previous installation remain.

For example:

```text
npm error code ENOTEMPTY
npm error syscall rename
```

To fix it, first identify the name of the temporary folder that appears in the error message. Then delete it using its exact path.

For example:

```bash
rm -rf ~/.local/npm/lib/node_modules/@tencent-ai/.codebuddy-code-CVU3ZUh4
```

**Important:** The name `CVU3ZUh4` is only an example. You must use the name of the temporary folder that appears in your own error message.

Finally, run again:

```bash
codebuddy update
```

If everything works correctly, the message will appear:

```text
✓ Successfully updated to 2.184.0
```

With this you will have CodeBuddy updated and ready to keep working.

---

## Conclusion

Installing Node.js 24 with NodeSource is a matter of three commands and gives you an updated base for modern tools. And if you use CodeBuddy CLI for development tasks, knowing the permission modes lets you adapt the pace of the session: from the most conservative `default` to the most carefree `bypassPermissions`, passing through intermediate options such as `acceptEdits` or `auto`.

In my case, `bypassPermissions` has become the default mode because it lets me leave the agent working without being aware of every confirmation. Of course, always in environments where an error does not have serious consequences.
