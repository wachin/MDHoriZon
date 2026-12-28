---
description: "OpenCode is an open-source programming agent that runs from the terminal and lets you use artificial intelligence models to work…"
tags:
  - opencode
  - openrouter
  - termux
  - linux
  - artificial intelligence
alternate: ES/Inteligencia-Artificial/opencode/20260805-Opencode-usa-modelos-gratis-de-Openrouter/OpenCode-usa-OpenRouter
---
# How to install OpenCode on Linux and Termux and use free AI models (for small or medium tasks) with OpenRouter

![](images/Portada.webp)

OpenCode is an open-source programming agent that runs from the terminal and lets you use artificial intelligence models to work directly on software projects.

Unlike a conventional chatbot, a programming agent can explore a project, locate files, analyze code, make modifications and use development tools. OpenCode supports more than 75 AI model providers and also lets you use local models.

In this tutorial we will see:

- How to install OpenCode on Linux.
- How to install OpenCode on Android using Termux.
- How to create an OpenRouter API Key.
- How to connect OpenRouter with OpenCode.
- How to use free models.
- Which free models are interesting for programming.
- How to work with large projects without wasting the context window.

---

# 1. Install OpenCode on Linux

On a conventional Linux distribution, installation is quite simple.

The official method is:

```bash
curl -fsSL https://opencode.ai/install | bash
```

OpenRouter also documents this same method for using OpenCode with its models.

Once the installation is finished, you can check the version:

```bash
opencode --version
```

To run OpenCode:

```bash
opencode
```

### How to update

You just have to enter the same command 

```bash
curl -fsSL https://opencode.ai/install | bash
```

and then update the terminal session with:

```bash
source ~/.bashrc
```


## Alternative installation through npm

If Node.js and npm are already installed, you can also use:

```bash
npm install -g opencode-ai
```

This is also one of the documented installation methods for OpenCode.

---

# 2. Install OpenCode on Android using Termux

The situation is different on Android.

Termux provides a Linux environment on Android, but Android uses Bionic as its system C library and there are other differences from a conventional GNU/Linux distribution.

For this reason there is the community project **opencode-termux**, which builds OpenCode specifically for Android/Termux on the ARM64 (`aarch64`) architecture. The project recompiles the components needed for OpenCode to run natively in this environment.

Project:

**guysoft/opencode-termux**

[https://github.com/guysoft/opencode-termux](https://github.com/guysoft/opencode-termux)

## Check the architecture

In Termux:

```bash
uname -m
```

To use these packages it must show:

```
aarch64
```

## Update Termux

```bash
pkg update && pkg upgrade
```

Install the necessary tools:

```bash
pkg install curl ripgrep
```

## Download OpenCode for Termux

It is advisable to check the project's releases first:

[https://github.com/guysoft/opencode-termux/releases](https://github.com/guysoft/opencode-termux/releases)

For example, a tested version is OpenCode 1.17.9 for Android/Termux aarch64, published as release `v0.2.1`.

It can be downloaded like this:

```bash
cd ~
curl -LO https://github.com/guysoft/opencode-termux/releases/download/v0.2.1/opencode_1.17.9_aarch64.deb
```

Check the file:

```bash
ls -lh opencode_1.17.9_aarch64.deb
```

Then install it:

```bash
dpkg -i opencode_1.17.9_aarch64.deb
```

And make sure `ripgrep` is installed:

```bash
pkg install ripgrep
```

Finally:

```bash
opencode --version
```

To start it:

```bash
opencode
```

The `opencode-termux` project also offers other installation formats, including a standalone executable and packages for Pacman.

> **Note:** OpenCode evolves quickly. Before installing it on Termux it is advisable to check the Releases page and use the most recent compatible version, instead of assuming that the version number shown in this tutorial is still the latest one.

---

# 3. What is OpenRouter?

OpenCode needs an artificial intelligence model to do its work.

It can connect directly to numerous providers, but an especially interesting alternative is **OpenRouter**.

OpenRouter works as a gateway to many models from different developers using a single API.

This lets you change models without having to configure a different provider each time.

OpenCode includes built-in support for OpenRouter.

Site:

[https://openrouter.ai/](https://openrouter.ai/)

---

# 4. Create an OpenRouter API Key

Create an account or sign in to OpenRouter and go to the API Keys section.

[https://openrouter.ai/settings/keys](https://openrouter.ai/settings/keys)

Create a new API Key.

It will normally look something like:

```
sk-or-v1-...
```

The API Key must be treated like a password.

**It must never be published on GitHub, included in screenshots or shared with other people.**

# 4.1 Save the API in .bashrc

On Linux you can leave the OpenRouter key available as an environment variable in ~/.bashrc. for Linux/macOS:

export OPENROUTER_API_KEY="sk-or-v1-TU_API_KEY"

you can try loading the configuration with:

```bash
source ~/.bashrc
```

but if it does not load you should close the terminal where you are using opencode (and close opencode of course, with /exit) and open it again and open opencode again

---

# 5. Connect OpenRouter with OpenCode

First you have to enter the folder of the project you want to work on.

For example:

```bash
cd ~/Proyectos/mi-programa
```

On Termux it could be:

```bash
cd /sdcard/Proyectos/mi-programa
```

Run:

```bash
opencode
```

Inside OpenCode type:

```
/connect
```

Search for:

```
OpenRouter
```

Select it.

OpenCode will ask for the API Key.

Paste the key created earlier and confirm.

This procedure is recommended by both OpenCode's documentation and OpenRouter's integration documentation.

---

# 6. Select a model

Inside OpenCode run:

```
/models
```

A large number of models will appear.

It is important to understand that:

**A model appearing in OpenRouter does not mean it is free.**

Commercial and free models can appear in the same list.

OpenRouter maintains a specific collection of free models:

https://openrouter.ai/collections/free-models

Free models are usually identified by:

```
(free)
```

or by the identifier:

```
:free
```

The availability of these models can change over time. OpenRouter warns that it cannot permanently guarantee which free options will be available.

---

# 7. Free models interesting for programming

There is not necessarily a single model that is the best for all tasks.

One model may be better at writing code while another may be more appropriate for analyzing large repositories, using tools or holding long conversations.

As of August 2026, these are some especially interesting options available for free through OpenRouter.

## North Mini Code (free)

One of the most interesting options for use specifically with OpenCode is:

```
North Mini Code (free)
```

It is not simply a general conversational model.

Cohere designed it for:

- code generation;
- agentic software engineering;
- terminal use;
- tool calling;
- reasoning interleaved with actions.

OpenRouter specifically notes that it was trained to generalize across agent environments such as **OpenCode and SWE-Agent**.

It has:

```
256K context tokens
up to 64K output tokens
```

and the free variant currently appears at:

```
$0/M input
$0/M output
```

Therefore it is an excellent first option for everyday programming tasks with OpenCode.

---

# 8. NVIDIA Nemotron 3 Ultra (free)

Another very powerful alternative is:

```
Nemotron 3 Ultra (free)
```

It is an NVIDIA reasoning and orchestration model with a Mixture-of-Experts architecture.

OpenRouter highlights its performance on agent- and programming-related benchmarks, including TerminalBench and SWE-Bench Verified.

Currently the free variant shown by OpenRouter has approximately:

```
262K context tokens
```

It is especially interesting for:

- understanding large repositories;
- complex reasoning;
- software architecture;
- tasks involving several files;
- planning;
- complex debugging.

---

# 9. NVIDIA Nemotron 3 Super (free)

For projects that require an even larger context window, the following is particularly interesting:

```
Nemotron 3 Super (free)
```

OpenRouter currently shows a window of:

```
1,000,000 tokens
```

That is:

```
1M context
```

OpenRouter describes it as suitable for prolonged agentic coherence, reasoning across documents and multi-step planning.

For analyzing exceptionally large repositories, this feature can be very valuable.

---

# 10. Laguna XS 2.1 (free)

Another alternative specifically oriented toward software development is:

```
Laguna XS 2.1 (free)
```

OpenRouter classifies it under programming and describes it as a model for software engineering and **agentic coding**, with tools and reasoning.

It currently offers:

```
256K context tokens
up to 32K output tokens
```

It can be used as an alternative when another free model reaches its limits.

There is a privacy consideration to keep in mind: OpenRouter indicates that when Laguna XS 2.1 is used for free, inputs and outputs may be used to improve or train the models.

This should be considered before using it with private or confidential code.

---

# 11. A practical configuration

Instead of relying on a single model, it can be convenient to save several as favorites.

For example:

| Model | Approximate context | Recommended use |
|---|---:|---|
| North Mini Code Free | 256K | Agentic programming and terminal |
| Nemotron 3 Ultra Free | 262K | Reasoning and large projects |
| Nemotron 3 Super Free | 1M | Extremely large context |
| Laguna XS 2.1 Free | 256K | Software engineering and alternative |

The list changes frequently, so it is advisable to check it periodically:

[https://openrouter.ai/collections/free-models](https://openrouter.ai/collections/free-models)

---

# 12. Use OpenCode as a programming agent

The best way to use OpenCode is to run it from the root of the project.

For example:

```bash
cd ~/Proyectos/mi-programa
opencode
```

Instead of starting by asking it to modify the whole project, it can be convenient to request an inspection first.

For example:

```
Inspect the project structure and explain its architecture.
Do not modify any files yet.
```

Then a specific task can be requested:

```
Find the cause of this bug.
Explain the cause before modifying anything.
```

And later:

```
Implement the fix.
Preserve the existing architecture and coding style.
Run the relevant tests after making the changes.
```

This way OpenCode can investigate the repository and act progressively.

---

# 13. How to work with large projects

Models have a limited **context window**.

If a session accumulates too much code, conversations and tool results, OpenCode may show messages similar to:

```
Session too large to compact -
context exceeds model limit even
after stripping media
```

This does not necessarily mean that the API quota has been used up.

They are different concepts:

**API quota:** how much usage the provider allows.

**Context window:** how much information the model can process within a request or session.

For this reason, a model with a larger context window can be especially useful for large repositories.

However, having 256K or even 1M of context does not mean it is a good idea to introduce the whole repository indiscriminately.

It is preferable to request:

```
Inspect the repository structure first.
Identify the files relevant to this task.
Read only the necessary files and then propose a solution.
```

instead of:

```
Read every file in this repository.
```

This reduces consumption, avoids unnecessarily filling the context and makes longer sessions easier.

---

# 14. Important: free models have small limits for intensive development; free models do not replace an API for heavy use

Models identified as `(free)` or `:free` in OpenRouter are an excellent way to try OpenCode without paying, learn to use programming agents and perform small or medium tasks. However, **they should not be understood as providing unlimited use or as allowing an agent to keep developing a large project for many hours for free**.

OpenRouter currently limits its free plan to approximately:

```
50 requests per day
20 requests per minute
```

This limit applies to free models and can be used up much earlier than expected when using a **programming agent**.

This happens because a single user instruction does not necessarily equal a single API call.

For example, if OpenCode is asked:

```
Analyze this project, implement this feature,
add the tests, run them, fix the errors
and update the documentation.
```

for the user that looks like a single request.

But OpenCode may need to internally perform a sequence similar to:

```
User
  │
  ▼
OpenCode
  │
  ├── query the model
  ├── read files
  ├── query the model again
  ├── modify code
  ├── query the model
  ├── run tests
  ├── analyze the errors
  ├── query the model again
  ├── fix files
  ├── run tests again
  ├── update documentation
  └── prepare the final result
```

Therefore, **a single complex task can consume numerous model requests**.

## An especially important problem: the task can be left half done

When the limit is reached, the agent does not necessarily wait until it is between two tasks.

It can happen while it is:

* modifying files;
* writing tests;
* fixing an error;
* running the final validation;
* updating documentation;
* preparing a refactor;
* working on several repositories.

At that moment OpenRouter may respond with a message similar to:

```
Rate limit exceeded: free-models-per-day
```

and the agent stops continuing.

This means that the repository can be left in an **intermediate state**.

It will not necessarily be damaged, because Git lets you review all the changes made, but the work may have been left:

```
partially implemented
       │
       ├── code written
       ├── tests added
       ├── documentation modified
       │
       └── final validation incomplete
```

For this reason, **it is not advisable to rely exclusively on a free model for a large autonomous task that must necessarily finish in a single run**.

## The 50 requests are not 50 long questions

This point can cause confusion.

The daily limit does not necessarily mean:

> “I can give the agent 50 big jobs a day.”

An agent can use multiple model calls to complete just **one job**.

The more autonomous and complex the task is, the more calls it may require.

Therefore, the 50 daily requests can be enough for normal queries but be used up surprisingly fast during agentic development.

## So what are free models very good for?

They are especially useful for:

* getting to know OpenCode;
* exploring repositories;
* asking about specific files;
* locating errors;
* asking for explanations;
* making small modifications;
* writing a function;
* creating a specific test;
* reviewing code;
* making small refactorings;
* experimenting with different models;
* continuing manually in stages.

They are also very useful as a **backup model** when another provider's quota is used up.

## For large projects: split the work

Instead of giving a huge instruction such as:

```
Analyze the whole program, finish the feature,
create all the tests, fix the errors,
update the CI and the documentation.
```

it is preferable to split it.

For example:

### First task

```
Inspect the relevant files and explain what needs to be changed.
Do not modify anything yet.
```

### Second task

```
Implement only the core functionality.
Do not update documentation yet.
```

### Third task

```
Review the implementation and add the necessary tests.
```

### Fourth task

```
Run the relevant tests and fix any failures.
```

### Fifth task

```
Update the documentation and prepare the final handoff.
```

This way, if a quota runs out, the work is usually left at a point that is much easier to continue with another model or agent.

## Using Git is even more important

Before asking an agent for a considerable modification it is advisable to check:

```bash
git status
```

And it is convenient to make commits at stable points in development.

Thus, if an API runs out of quota during a task, it will always be possible to distinguish:

```
last known working state
             │
             ▼
          commit
             │
             ▼
agent's unfinished changes
```

You should not make a commit automatically simply because the agent stopped working. First you have to review and test the changes.

## Can OpenRouter's free limit be increased?

OpenRouter currently indicates that an account without credits has **50 free requests per day**. If the account has purchased at least **10 dollars in credits**, the limit of requests to free models increases to **1,000 per day**.

It is important to understand the difference:

```
Without buying credits:
50 requests/day on free models

With at least $10 in credits:
up to 1,000 requests/day on free models
```

Models that remain marked as `:free` still have an inference cost of $0; buying credits raises the request limit available for those models.

However, this can no longer be considered a completely free solution from scratch, since that purchase is necessary.

In addition, the availability of free models and their limits can change, so OpenRouter's current information should always be checked.

## Recommended strategy for working without paying

If you want to make the most of the free options, a more realistic strategy is to use **several providers**:

```
                    OpenCode
                        │
       ┌────────────────┼────────────────┐
       ▼                ▼                ▼
    OpenRouter         Groq          Gemini / others
       │                │
 free models        free tier        free tier
```

When one runs out of quota you can switch provider or model.

This lets you work for longer, but it does not guarantee an unlimited day of agentic development either.

Each provider has its own:

* daily limits;
* per-minute limits;
* token limits;
* context windows;
* policies for free accounts.

## Conclusion

OpenCode can be used for free and OpenRouter offers surprisingly capable free models, even for programming and analyzing large repositories.

However, you have to distinguish between:

> **“It is possible to use OpenCode for free”**

and:

> **“It is possible to use an autonomous agent for free all day to develop large projects.”**

The first is possible.

The second **is not guaranteed with the current free tiers**.

Free models are excellent for learning, experimenting and doing real work in moderate amounts, but an intensive agentic development flow can quickly consume the quota and stop even halfway through a task.

Therefore, for important projects it is advisable to combine:

**Git + small tasks + several providers + clear handoffs between agents.**

Thus, if a quota runs out, another agent can inspect the current state of the repository and continue from where the previous one stopped without having to start again from scratch.


---

# 15. Change models when necessary

One of the advantages of OpenRouter is being able to switch models easily.

Inside OpenCode:

```
/models
```

For example, you can use:

```
North Mini Code (free)
```

to implement specific changes.

If later you need to analyze a large amount of code:

```
Nemotron 3 Super (free)
```

may be more appropriate because of its large context window.

If a model reaches a specific provider limit, you can try continuing with another available model. However, if the general daily limit for OpenRouter's free models (free-models-per-day) has been reached, switching to another `:free` model from OpenRouter will not solve the problem. In that case it will be necessary to wait for the quota to reset, use another provider configured in OpenCode or use a paid option.

---

# 16. An interesting combination

A configuration without relying on a single model could conceptually look like this:

```
                         OpenCode
                            │
                            ▼
                       OpenRouter
                            │
          ┌─────────────────┼─────────────────┐
          │                 │                 │
          ▼                 ▼                 ▼
 North Mini Code      Nemotron 3 Ultra   Nemotron 3 Super
      Free                  Free               Free
   Coding agent          Reasoning        Large context
          │
          ▼
  Laguna XS 2.1 Free
      Alternative
```

This way you can choose the model based on the task instead of trying to use the same one for absolutely everything.

---

# 17. Useful links

**OpenCode**  

[https://opencode.ai/](https://opencode.ai/)

**OpenCode documentation**  

[https://opencode.ai/docs/](https://opencode.ai/docs/)

**Providers compatible with OpenCode**  

[https://opencode.ai/docs/providers/](https://opencode.ai/docs/providers/)

**OpenCode for Termux**  

[https://github.com/guysoft/opencode-termux](https://github.com/guysoft/opencode-termux)

**Releases for Termux**  

[https://github.com/guysoft/opencode-termux/releases](https://github.com/guysoft/opencode-termux/releases)

**OpenRouter**  

[https://openrouter.ai/](https://openrouter.ai/)

**Create API Keys in OpenRouter**  

[https://openrouter.ai/settings/keys](https://openrouter.ai/settings/keys)

**OpenRouter + OpenCode integration**  

[https://openrouter.ai/docs/cookbook/coding-agents/opencode-integration](https://openrouter.ai/docs/cookbook/coding-agents/opencode-integration)

**OpenRouter free models**  

[https://openrouter.ai/collections/free-models](https://openrouter.ai/collections/free-models)

---

# So

OpenCode lets you turn the terminal into a programming environment assisted by artificial intelligence agents.

On Linux it can be installed directly with the official installer, while on Android/Termux there are community builds adapted specifically for `aarch64`.

By combining OpenCode with OpenRouter you get access to numerous models through a single API Key, including models that currently offer free inference.

For agentic programming, **North Mini Code** is especially interesting because it is designed for software engineering tasks and agents such as OpenCode. For reasoning and large repositories, the **NVIDIA Nemotron** family offers alternatives with considerably larger context windows.

However, OpenRouter's models, prices, limits and free options change over time. Before starting important work it is advisable to check that the selected model is still marked as **Free** and review its terms of use.

With this configuration it is possible to start using OpenCode as a programming agent both from a Linux computer and from an Android device with Termux, experiment with different models and do real programming work without paying initially.

However, OpenRouter's free models have usage limits that can be used up quickly when OpenCode works agentically. A single complex task can cause numerous model calls and, if the quota is reached during its execution, the work can be interrupted halfway through the process.

Therefore, these free options are especially interesting for learning, experimenting and performing small or moderate tasks. For intensive development of large projects it is advisable to work in stages, use Git, keep recovery points and have several providers or alternatives available to be able to continue when a quota runs out.

---

# How to uninstall OpenCode

This section explains how to completely remove OpenCode from the system. The procedure depends on the method used to install it.

---

## Uninstalling on Linux (installation via `curl`)

If you installed OpenCode with the official installer:

```bash
curl -fsSL https://opencode.ai/install | bash
```

the uninstallation process has three parts: the official command, manual removal of the binary and, optionally, cleaning up the configuration data.

### 1. Preview what will be removed (optional)

Before deleting anything, you can run a simulation to see exactly which files and services will be removed:

```bash
opencode uninstall --dry-run
```

This command does not modify anything; it only shows the result.

### 2. Run the official uninstall

```bash
opencode uninstall
```

The command will ask for confirmation. During the process:

- It stops background services and persistent terminals.
- It removes the cache.
- It shows you the exact command to remove the binary manually.

> **Important:** By default, this command **keeps** your configuration (`~/.config/opencode`) and your session data (`~/.local/share/opencode`), including API keys. If you want to keep them explicitly, you can use the `--keep-config` and `--keep-data` options.

### 3. Remove the binary manually

At the end, the command will show a line similar to this (the exact path depends on your user):

```
To finish removing the binary, run:

  rm '/home/tu-usuario/.opencode/bin/opencode'
```

Run that command to delete the executable:

```bash
rm '/home/tu-usuario/.opencode/bin/opencode'
```

### 4. Full cleanup of leftovers (optional but recommended)

If you want a complete uninstallation, manually remove the remaining directories. **This action permanently deletes your configuration, API keys and sessions**, so make sure you have a backup if you need one.

```bash
rm -rf ~/.opencode
rm -rf ~/.config/opencode
rm -rf ~/.local/share/opencode
rm -rf ~/.local/state/opencode
rm -rf ~/.cache/opencode
```

### 5. Verify that OpenCode is no longer installed

```bash
which opencode
```

If it returns no path, the uninstallation was completed successfully. If it still returns a path, there may be another installation (for example, via `npm`) that should also be removed.

---

## Uninstalling on Linux (installation via `npm`)

If you installed OpenCode with npm:

```bash
npm install -g opencode-ai
```

uninstall it with:

```bash
npm uninstall -g opencode-ai
```

Then manually remove the configuration and data directories as indicated in step 4 of the previous section:

```bash
rm -rf ~/.config/opencode
rm -rf ~/.local/share/opencode
rm -rf ~/.local/state/opencode
rm -rf ~/.cache/opencode
```

---

## Uninstalling on Android / Termux

If you installed OpenCode on Termux using the `.deb` package from the `opencode-termux` project:

```bash
dpkg -i opencode_1.17.9_aarch64.deb
```

you can uninstall it with:

```bash
dpkg -r opencode
```

Or, if you prefer to use Termux's package manager:

```bash
apt remove opencode
```

If you also want to remove the stored configuration and session data, manually delete:

```bash
rm -rf ~/.config/opencode
rm -rf ~/.local/share/opencode
```

> **Note:** Check the `opencode-termux` releases page to confirm the exact package name and any version-specific uninstallation instructions for the version you installed.

---

## Reinstall after uninstalling

Once everything has been removed, you can reinstall OpenCode using the same method you originally used.

Installation via `curl`:

```bash
curl -fsSL https://opencode.ai/install | bash
```

Installation via `npm`:

```bash
npm install -g opencode-ai
```

After installation, verify the version:

```bash
opencode --version
```

---

## Troubleshooting: OpenCode does not connect to the internet

If after a clean installation OpenCode still cannot connect, the problem is probably not the installation, but the network. Recent versions of OpenCode use a *post-quantum key share* in the TLS handshake that some internet providers and corporate firewalls block.

Possible solutions:

- **Use a previous version known to work.** Version **1.19.3** uses a classic TLS handshake that is not filtered by these networks.
- **Try another network.** Sharing data from your phone lets you confirm whether the problem is the network.
- **Check the logs.** The logs are located at `~/.local/share/opencode/log/opencode.log` (Linux/macOS) or `%USERPROFILE%\.local\share\opencode\log` (Windows). Look for errors such as `ECONNRESET` or timeouts.
- **Configure a proxy**, if you are on a corporate network, using the `HTTPS_PROXY` and `HTTP_PROXY` environment variables.
