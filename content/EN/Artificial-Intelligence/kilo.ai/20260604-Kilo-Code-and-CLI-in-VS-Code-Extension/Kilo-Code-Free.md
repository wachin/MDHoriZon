---
description: "Kilo Code is an Artificial Intelligence agent for programming that we can use directly from Visual Studio Code, other IDEs and also from…"
tags:
  - kilo code
  - visual studio code
  - qwen code
  - terminal
alternate: ES/Inteligencia-Artificial/kilo.ai/20260604-Kilo-Code-y CLI-en-VS-Studio-Extension/Kilo-Code-Free
---
# How to use Kilo Code for free in Visual Studio Code and from the terminal (Qwen Code Free and others)

![](images/Portada.webp)

Kilo Code is an Artificial Intelligence agent for programming that we can use directly from **Visual Studio Code**, other IDEs and also from the **terminal via Kilo CLI**.

One of its most interesting features is that Kilo Code lets you work with different Artificial Intelligence providers and models. In addition, it currently has models that can be used for free, so it is a very interesting alternative for developers who want to use AI agents without having to constantly pay for tokens.

In this tutorial we will see how to use **Kilo Code for free**, first from Visual Studio Code and later from the terminal.

## Is Kilo Code free?

We must distinguish between two things:

* Kilo Code software is free and open source.
* Inference of AI models can be free or paid depending on the model and provider selected.

Kilo currently offers a particularly interesting option called:

```
kilo-auto/free
```

It also appears in the interface as:

```
Kilo Auto / Free
```

This mode automatically selects available free models.

Therefore, we must not confuse the fact that our account has **$0 balance** with not being able to use Kilo Code.

If we use `kilo-auto/free` or individually select one of the models marked as free, the corresponding requests have a cost of **$0 in Kilo**.

## Install Kilo Code in Visual Studio Code

We open Visual Studio Code and go into:

```
Extensions
```

We search for:

```
Kilo Code
```

and install the official extension.

After installing it, the Kilo Code icon will appear in the Visual Studio Code sidebar.

Official page:

[https://kilo.ai](https://kilo.ai)

## Log in

When opening Kilo Code for the first time we can log in or create an account for free.

Once logged in we will have access to the chat and the model selector.

There is no need to buy credits to use the free models.

## Use Kilo Auto / Free

This is probably the easiest way to start.

Below the chat window we will find the model selector.

We select:

```
Kilo Auto / Free
```

Its internal identifier is:

```
kilo-auto/free
```

Now we can start asking it tasks related to our project.

For example:

```
Analyze this project and explain its architecture.
```

or:

```
Find possible bugs in this project and explain how to fix them.
```

We can also directly ask it to modify our code:

```
Analyze this PyQt6 project, find the cause of the error and implement the fix.
```

Kilo can read project files, analyze code, modify files and execute different actions necessary to complete a task.

## What model does Kilo Auto / Free use?

This part is important.

`kilo-auto/free` **is not really a single Artificial Intelligence model**.

It is a routing system.

Kilo automatically selects one of the free models available at that moment.

This has an important advantage: if providers change their free models, Kilo can update the selection without us having to change our configuration.

Therefore:

```
kilo-auto/free
```

is a very good option for those who want to use Kilo Code without constantly watching which model is available for free.

## Manually choose a free model

We can also choose the model ourselves.

We open the model selector and type:

```
free
```

Kilo will show the models that are marked as free at that moment.

This can be useful if we want to compare several models.

For example, we can test the same programming problem with two different models and check which one better understands our project.

The availability of these models can change over time, so it is better to always check Kilo's selector instead of relying on a fixed list published months ago.

## Important: limits of free models

"Free" does not necessarily mean infinite capacity without any restriction.

Kilo currently documents a limit for free models of approximately:

```
200 requests per hour per IP
```

In addition, some external providers may apply their own limits.

If a given free model temporarily reaches its limit, we can try another free model or continue using:

```
kilo-auto/free
```

## Be careful with private information

There is another important consideration.

Kilo warns that `Auto Free` may send requests to external free providers that record prompts and responses and eventually use them to improve their services.

For this reason, it is advisable **not to send passwords, API Keys, personal data, confidential information or project secrets** when using Auto Free.

API Keys should never be part of our prompts nor be written directly inside the source code.

---

# Use Kilo Code from the terminal

One of the most interesting features of Kilo Code is that we are not forced to use Visual Studio Code.

There is also:

```
Kilo CLI
```

This turns Kilo into a programming agent that we can use directly from a terminal.

It is especially useful for Linux users and for those of us who are used to working with command-line tools.

## Install Kilo CLI

We must have Node.js and npm installed.

We can check it with:

```bash
node --version
npm --version
```

Then we install Kilo CLI:

```bash
npm install -g @kilocode/cli
```

**Note**: on the website these are the instructions and other ways [https://kilo.ai/](https://kilo.ai/)

We check the installation:

```bash
kilo --version
```

We can also check the available options:

```bash
kilo --help
```

## Update Kilo CLI

Kilo includes its own update command:

```bash
kilo upgrade
```

If we installed it through npm we can also use:

```bash
npm update -g @kilocode/cli
```

## Run Kilo inside our project

Suppose we have a project:

```
~/Dev/mi-programa
```

We enter it:

```bash
cd ~/Dev/mi-programa
```

and run:

```bash
kilo
```

The Kilo interface will appear directly inside our terminal.

This way the agent can work with the project located in the current directory.

## Initial configuration

Inside Kilo CLI we can use:

```
/connect
```

to configure providers and credentials when we need to connect our own API Keys.

However, if our goal is to work for free with the models provided by Kilo, we can use the available free models.

## View the models

Inside Kilo CLI we type:

```
/models
```

We can search for:

```
free
```

and select one of the free models.

We can also use:

```
kilo-auto/free
```

to let Kilo automatically select a free model.

This means we can have an experience similar to the Visual Studio Code extension, but directly from our terminal.

---

# What can we do with Kilo CLI?

We can use it for tasks such as:

### Analyze a project

```
Analyze this entire project and explain its architecture. Do not modify anything yet.
```

### Find errors

```
Analyze this project for bugs and show me the problems you find before modifying the files.
```

### Implement a feature

```
Implement this feature while respecting the existing architecture and coding style.
```

### Refactor

```
Analyze this project and refactor the duplicated code without changing its current behavior.
```

### Investigate an error

We can copy the error message and ask:

```
Find the root cause of this error in the project, explain it, and implement the safest fix.
```

This is especially useful because Kilo can investigate the project files directly instead of having to manually copy all our code into a chatbot.

---

# Kilo's different agents

Kilo is not limited only to writing code.

It has different specialized modes or agents, among them:

* **Code**: write and modify code.
* **Architect**: study the architecture and plan changes.
* **Ask**: ask questions about the project.
* **Debug**: investigate errors.
* **Orchestrator**: coordinate more complex tasks.

This lets you use different strategies depending on the work.

For example, for a large modification it may be convenient to start with Architect to study the project and then use Code to implement the changes.

---

# How to use Kilo for free without accidentally spending credits

If our goal is to keep the cost at zero, it is advisable to review three places.

## 1. Main model

Select:

```
kilo-auto/free
```

or some model that appears explicitly marked as free.

## 2. Model for background tasks

Kilo also uses a small model for certain internal tasks, such as generating titles or summarizing context.

In Visual Studio Code we can go into:

```
Settings → Models
```

and configure the small model using a free model.

In Kilo CLI this configuration can be set in:

```
~/.config/kilo/config.json
```

through the option:

```json
{
  "small_model": "MODELO-GRATUITO"
}
```

We must replace `MODELO-GRATUITO` with the identifier of a free model that appears currently available.

## 3. Autocomplete

The editor autocomplete is independent from normal conversations with the agent.

Kilo explains that it can be configured through BYOK —Bring Your Own Key— using, for example, providers that offer some free tier.

Therefore, if we want to keep absolutely everything at zero cost, we must also review the autocomplete configuration.

---

# Use our own API Keys

Kilo also lets you connect our own API Keys.

This feature is known as:

```
BYOK
```

or:

```
Bring Your Own Key
```

This is very interesting because we can combine different services in the same tool.

For example, we can have:

```
Kilo Auto / Free
        +
individual free models
        +
our own API Keys
        +
locally run models
```

and switch from one to another depending on the task.

---

# We can also use local models

Kilo can work with local solutions such as:

```
Ollama
```

or:

```
LM Studio
```

In this case the model runs on our own computer.

We do not pay for tokens, but we need enough RAM, VRAM and processing power.

This option can be especially interesting for those who have a powerful computer and want independence from external services.

---

# What about Qwen3.8-27B?

Qwen 3.8 27B Is FREE & Unlimited in VS Code!  
[https://youtu.be/Mz808YZL_RI?si=AQ7_OWM9O3BoI1NJ](https://youtu.be/Mz808YZL_RI?si=AQ7_OWM9O3BoI1NJ)  

Recently Alibaba/Qwen published:

```
Qwen3.8-27B
```

It is an open model with 27 billion parameters and is published under the Apache 2.0 license.

Among its features we find:

```
27B parameters
262,144 native context tokens
Context extensible up to 1 million tokens
Reasoning
Programming
Agent use
Image and video understanding
```

Because it is an open model it can also be run locally if our hardware has sufficient resources, using compatible tools and quantized versions.

However, we must make an important distinction:

**the fact that Qwen3.8-27B's weights are open and downloadable does not automatically mean that any server running it provides us with free and unlimited inference.**

The cost and limits depend on the provider running the model.

Therefore we should always check which provider is behind a supposed "free and unlimited" API.

---

# A strategy for programming with AI without paying

A practical configuration can be:

```
                    Kilo Code
                        │
        ┌───────────────┼────────────────┐
        │               │                │
 Kilo Auto Free    Free Models        BYOK
        │               │                │
        └───────────────┼────────────────┘
                        │
                  Local models
                 Ollama / LM Studio
```

We can always start with:

```
kilo-auto/free
```

If a problem is difficult, individually try other free models.

If one of them reaches its limit, temporarily switch to another.

And if we have a free API Key from another provider, add it through BYOK.

This way Kilo Code becomes a kind of **control center for using different programming Artificial Intelligences from the same interface**.

---

# Kilo Code in Visual Studio Code or Kilo CLI: which one to use?

We do not have to choose only one.

We can use both.

**Visual Studio Code + Kilo Code** is very convenient when we are editing code and want to see the changes immediately.

**Kilo CLI** is excellent when we are already working in a terminal, managing Git repositories or want an agent to work directly on a project without opening an IDE.

For those of us who usually use Linux, having both possibilities is especially useful.

---

# Conclusion

Kilo Code is a very interesting alternative among programming agents with Artificial Intelligence because it does not force us to use a single model or provider.

We can work from Visual Studio Code or directly from the terminal with Kilo CLI and choose between free models, paid models, our own API Keys or even locally run models.

To start without spending money, one of the simplest configurations currently is:

```
kilo-auto/free
```

And from Kilo CLI we can periodically check:

```
/models
```

and search for:

```
free
```

to discover what other free models are available.

The availability of free models changes over time, so it is advisable to periodically check Kilo's catalog.

This way we can take advantage of different Artificial Intelligence models to develop, debug and maintain our projects without depending exclusively on a single platform.
