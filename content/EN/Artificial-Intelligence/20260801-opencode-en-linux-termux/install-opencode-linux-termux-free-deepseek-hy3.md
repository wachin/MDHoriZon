---
description: "Step-by-step guide to install OpenCode on Linux and Termux and use DeepSeek V4 Flash and Hy3 for free via B.AI, with configuration and a real case."
tags:
  - opencode
  - termux
  - deepseek
  - hy3
  - b.ai
alternate: ES/Inteligencia-Artificial/20260801-opencode-en-linux-termux/deepseek-hy3-gratis
---
# How to install OpenCode on Linux and Termux and use it for free (limited time): "DeepSeek V4 Flash" and "Hy3" via B.AI

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2026/08/como-instalar-opencode-en-linux-y-en-termux-y-usar-gratis-deepseek-v4-flash-mediante-b.ai.html

---

![](images/image_001.webp)

# How to install OpenCode on Linux and Termux and use it for free (limited time): “DeepSeek V4 Flash” and “Hy3” via B.AI

OpenCode is an artificial intelligence coding agent that runs directly from the terminal. Unlike a conventional chatbot, it can examine a project's files, modify code, run commands and help us with software development tasks.

In this tutorial we will see how to:

  * install OpenCode on Linux;
  * install OpenCode on Android via Termux;
  * get a B.AI API key;
  * take advantage of the limited-time promotions for **DeepSeek V4 Flash** and **Hy3**;
  * configure B.AI as an OpenCode provider;
  * and check all the other artificial intelligence models available on B.AI in case you later want to use the paid service.

> **Important:** promotions can change. At the time of writing this tutorial, B.AI shows **DeepSeek V4 Flash** and **Hy3** as _Limited-Time Free_. B.AI's documentation expressly states that the DeepSeek V4 Flash promotion applies to Chat and to the API at **0 Credits**. Before starting a large job, it is worth checking the **Usage** section of B.AI to verify the actual account usage and confirm that the chosen promotion is still in effect

* * *

## 1. Requirements

We need:

  * **Node.js** (version 22.19 or higher, or 24+). If you do not have it, install it from the NodeSource repository (detailed instructions in [How to install node on Linux](https://facilitarelsoftwarelibre.blogspot.com/2026/08/como-instalar-nodejs-24-en-ubuntu-debian-etc.html)):

Copy

    sudo apt update
    sudo apt-get install -y curl
    curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
    sudo apt-get install -y nodejs

Check the version with:

Copy

    node --version

> **Note on npm permissions:** if, when installing global packages (`npm install -g ...`), an error `EACCES: permission directed` appears, do not modify the permissions of `/usr/lib`. Instead, configure global installations in your HOME:
> 
> Copy
>     
>     
>     mkdir -p ~/.local/npm
>     npm config set prefix ~/.local/npm
>     echo 'export PATH="$HOME/.local/npm/bin:$PATH"' >> ~/.bashrc
>     source ~/.bashrc

  * **pnpm** (a dependency manager). If you do not have it, install it via npm:

Copy

    sudo npm install -g pnpm

  * **git**, to clone the repository:

Copy

    sudo apt install -y git

> **Watch out:** the `dsh` package in `apt` **is not DeepSeek Harness**. It is an old Linux program called _Distributed Shell_. If you install it by mistake, nothing happens, but it is not useful for what we want. To uninstall it if you installed it by accident:
> 
> Copy
>     
>     
>     sudo apt remove dsh libdshconfig1

* * *

# 1. Install OpenCode on Linux

OpenCode can be installed in several ways

<https://opencode.ai/>

![](images/image_002.webp)

It has an official installer:

Copy

    curl -fsSL https://opencode.ai/install | bash

* * *

# 2. Install OpenCode on Android via Termux

The situation is different on Android.

Termux provides a Linux environment on Android, but Android uses Bionic as the system C library and there are other differences compared to a conventional GNU/Linux distribution.

For this reason there is the community project **opencode-termux**, which builds OpenCode specifically for Android/Termux on the ARM64 architecture (`aarch64`). The project recompiles the necessary components so that OpenCode can run natively in this environment.

Project:

**guysoft/opencode-termux**

<https://github.com/guysoft/opencode-termux>

## Check the architecture

In Termux:

Copy

    uname -m

To use these packages, the following must appear:

    aarch64

## Update Termux

Copy

    pkg update && pkg upgrade

Install the necessary tools:

Copy

    pkg install curl ripgrep

## Download OpenCode for Termux

It is advisable to check the project releases first:

<https://github.com/guysoft/opencode-termux/releases>

For example, a tested version is OpenCode 1.17.9 for Android/Termux aarch64, published as release `v0.2.1`.

It can be downloaded like this:

Copy

    cd ~
    curl -LO https://github.com/guysoft/opencode-termux/releases/download/v0.2.1/opencode_1.17.9_aarch64.deb

Check the file:

Copy

    ls -lh opencode_1.17.9_aarch64.deb

Then install it:

Copy

    dpkg -i opencode_1.17.9_aarch64.deb

And make sure that `ripgrep` is installed:

Copy

    pkg install ripgrep

Finally:

Copy

    opencode --version

To start it:

Copy

    opencode

The `opencode-termux` project also offers other installation formats, including a standalone executable and packages for Pacman.

> **Note:** OpenCode evolves quickly. Before installing it on Termux, it is worth checking the Releases page and using the most recent compatible version, instead of assuming that the version number shown in this tutorial is still the latest.

* * *

# 3. What is B.AI?

B.AI provides access through a single API to different artificial intelligence models.

An especially interesting advantage is that its API uses an interface compatible with the OpenAI format, which makes it possible to connect it to applications that support custom providers, including OpenCode.

The base address we will use will be:

    https://api.b.ai/v1

* * *

# 4. Create a B.AI API key

First we must create an account on B.AI.

    https://chat.b.ai/

After creating it, we will be able to see the available promotions, for example:

“DeepSeek V4 Flash: Limited-Time Free”

“Hy3: Limited-Time Free”

![](images/image_003.webp)

Then we go to:

    https://chat.b.ai/key

![](images/image_004.webp)

From there we create a new API key.

The key will look something like:

    sk-xxxxxxxxxxxxxxxxxxxxxxxx

We must copy it and save it in a safe place.

## ⚠️ Do not publish the API key

An API key works in a way similar to a password.

We must not:

  * publish it on GitHub;
  * include it in screenshots;
  * write it in tutorials;
  * send it to other people;
  * or save it directly inside the code of our programs.

In the examples of this tutorial we will use:

    TU_API_KEY

The user must replace it locally with their real key.

* * *

# 5. DeepSeek V4 Flash for free via B.AI

This is the most interesting part of the tutorial.

On **August 17, 2026**, B.AI started a promotion for:

    DeepSeek-V4-Flash

During this promotion, its use through B.AI Chat and through the API is billed at:

    0 Credits

According to B.AI, during the promotion, input, output, cache write and cache read tokens are not charged.

This is especially interesting for programs such as OpenCode, because a coding agent can make numerous requests while:

  * examining files;
  * studying a project;
  * modifying code;
  * running commands;
  * analyzing errors;
  * and continuing to work on the results.

DeepSeek V4 Flash is also oriented toward programming tasks and use through agents. It supports tool calls (_tool/function calling_) and a context window of up to **1 million tokens**.

The promotion is temporary. B.AI states that, when it ends, the model will return to its normal price.

* * *

## 5.1. DeepSeek V4 Flash vs Hy3: which one to use?

B.AI currently shows two models with the **Limited-Time Free** label:

  * **DeepSeek V4 Flash**
  * **Hy3**

Both are interesting for using OpenCode as a coding agent, but they have different characteristics.

Feature | DeepSeek V4 Flash | Hy3  
---|---|---
Programming | Yes, strongly code-oriented | Yes, oriented toward coding agents  
Use as an agent | Yes | Yes  
Tool / Function Calling | Yes | Yes  
Maximum context | **1,000,000 tokens** | **256,000 tokens**  
Published maximum input | — | **192,000 tokens**  
Maximum output | **384,000 tokens** | **128,000 tokens**  
Multimodal | No, text only | No, text only  
Working with repositories | Yes | Yes  
Multi-step tasks | Yes | Yes  
Model ID on B.AI | `deepseek-v4-flash` | `hy3`  

### Which one should you use in OpenCode?

For large projects, **DeepSeek V4 Flash has a very important advantage: its 1 million token context window**. This can be useful when OpenCode needs to keep in context a large amount of code, files and results obtained during the work.

**Hy3**, for its part, is oriented toward work through software engineering agents and is appropriate for programming tasks that require planning, repeated use of tools, code modification, debugging and multi-step work.

A practical strategy is to have **both configured** and switch from one to the other from OpenCode using:

    /models

That way we can test them with our own projects and decide which one gets better results in each situation.

## 5.2. Check usage on B.AI

Even if we are using a model that appears under a free promotion, it is advisable to periodically check our account usage.

We go to B.AI and in the side menu we select:

    Usage

From there we can review the usage made by our account.

This is especially advisable because promotions are temporary and can change. Also, a model appearing when querying `/v1/models` means that it is available in the API catalog, **not necessarily that its use is free**.

For this reason, before starting a large job with OpenCode, it is worth checking that the chosen model is still included in the promotion and reviewing the **Usage** section afterwards.

# 6. Connect B.AI with OpenCode

We start OpenCode:

Copy

    opencode

Inside OpenCode we type:

    /connect

We look for the option to add another provider, normally:

    Other

When OpenCode asks for an identifier for the provider, we type:

    bai

When it asks for the API key, we paste the key we obtained earlier.

OpenCode stores its credentials separately, so **there is no need to write our API key directly inside `opencode.json`**.

* * *

# 7. Configure DeepSeek V4 Flash and Hy3

Now we must tell OpenCode where the B.AI API is located and which model we want to use.

Inside the project directory we must create:

Copy

    gedit opencode.json

We paste the following so that OpenCode recognizes the **DeepSeek V4 Flash (B.AI)** and **Hy3 (B.AI)** models:

Copy

    {
      "$schema": "https://opencode.ai/config.json",
      "provider": {
        "bai": {
          "npm": "@ai-sdk/openai-compatible",
          "name": "B.AI",
          "options": {
            "baseURL": "https://api.b.ai/v1"
          },
          "models": {
            "deepseek-v4-flash": {
              "name": "DeepSeek V4 Flash (B.AI)"
            },
            "deepseek-v4-flash-vision-exp": {
              "name": "DeepSeek V4 Flash Vision Exp (B.AI)"
            }
          }
        }
      }
    }

We save

There is a very important detail.

The identifier:

    bai

must match the identifier used earlier when running `/connect`.

* * *

# 8. Start OpenCode and select DeepSeek V4 Flash or DeepSeek V4 Flash Vision Exp

We enter our project directory:

Copy

    cd MiProyecto

We run:

Copy

    opencode

Inside OpenCode we can open the model selection with:

    /models

There we look for:

    B.AI

The following should appear:

    DeepSeek V4 Flash (B.AI)
    DeepSeek V4 Flash Vision Exp (B.AI)

We select the model we want to use.

From that moment on we can ask it tasks such as:

    Analyze this project and explain its architecture to me before making any modifications.

Or, for example:

    Continue with the port of this program to PyQt6. First review the current state of the project and the changes already made before modifying files.

OpenCode will be able to use the agents that are available as an agent to inspect, modify and work on our project. We can change the model later using `/models`.

* * *

# 9. Check directly that the API works

We can also check the API from the terminal without using OpenCode.

We use, for the model “deepseek-v4-flash”:

Copy

    curl -X POST "https://api.b.ai/v1/chat/completions" \
      -H "Authorization: Bearer TU_API_KEY" \
      -H "Content-Type: application/json" \
      -d '{
        "model": "deepseek-v4-flash",
        "messages": [
          {
            "role": "user",
            "content": "Hello World"
          }
        ],
        "stream": false,
        "max_tokens": 1000
      }'

We must replace:

    `TU_API_KEY`

with our real API key.

If we receive a response generated by the model, the API is working correctly.

* * *

# 10. What happens with GPT, Claude, Gemini and the other models?

B.AI does not only offer DeepSeek

Its API provides access to numerous models belonging to different families, including:

  * GPT;
  * Claude;
  * Gemini;
  * DeepSeek;
  * GLM;
  * Kimi;
  * Qwen;
  * MiniMax;
  * MiMo.

But we must be careful about something:

> **A model being available in the API does not mean it is free.**

Some models require having a balance or making a deposit.

For example, if we try to use a premium model without meeting the account requirements, B.AI may respond with a message similar to:

    Access restricted. Deposit required to unlock premium models.

In this tutorial we have configured the two models that B.AI currently shows with the **Limited-Time Free** label:

    deepseek-v4-flash
    deepseek-v4-flash Vision Exp

However, we must remember that these promotions are temporary. Before using any of these models, it is worth checking on the B.AI page whether the promotion is still in effect and reviewing the **Usage** section to verify Credits consumption.

The other models that appear when querying the API should not be considered free simply because they appear in the list. Some have a price per token and others may require a balance or a prior deposit in order to be used.

* * *

# 11. See all the artificial intelligences available on B.AI

If we later want to buy Credits or simply want to know the models that B.AI has available through our API, we can query them directly.

First we install `jq`.

## On Debian, Ubuntu and derivatives

Copy

    sudo apt install jq

## On Termux

Copy

    pkg install jq

Then we run:

Copy

    curl -s "https://api.b.ai/v1/models" \
      -H "Authorization: Bearer TU_API_KEY" |
    jq -r '.data[].id'

We replace `TU_API_KEY` with our key.

We will get a list similar to:

    minimax-m3
    minimax-m2.7
    glm-5.1
    glm-5.2
    gpt-5.6-sol
    gpt-5.6-terra
    gpt-5.6-luna
    gpt-5.5
    gpt-5.4
    gpt-5.2
    claude-opus-5
    claude-sonnet-5
    claude-sonnet-4.6
    gemini-3.1-pro
    gemini-3.6-flash
    kimi-k2.6
    glm-5.3
    kimi-k3
    qwen3.8-max
    deepseek-v4-flash
    deepseek-v4-flash-vision-exp
    deepseek-v4-pro
    qwen3.8-27b
    mimo-v2.5
    mimo-v2.5-pro

The list can change over time, so **it is preferable to use the above command instead of relying on a list written in a tutorial**.

* * *

# 12. Query the models without `jq`

If we do not want to install `jq`, we can also query the JSON response directly:

Copy

    curl -s "https://api.b.ai/v1/models" \
      -H "Authorization: Bearer TU_API_KEY"

The information will be less comfortable to read, but it will show the models that the API has available.

* * *

# 13. Later add other models to OpenCode

Suppose that in the future we decide to use the paid service and want to add other models.

We can expand the `"models"` section of our `opencode.json`.

For example, from what the previous command returned, I have made a list that I want to try:

deepseek-v4-flash glm-5.3 qwen3.8-max claude-sonnet-5 gpt-5.6-sol

With this list we can create a configuration like the following. We can also ask an AI to help us prepare the configuration block:

Copy

    "models": {
      "deepseek-v4-flash": {
        "name": "DeepSeek V4 Flash (B.AI)"
      },
      "glm-5.3": {
        "name": "GLM 5.3 (B.AI)"
      },
      "qwen3.8-max": {
        "name": "Qwen 3.8 Max (B.AI)"
      },
      "claude-sonnet-5": {
        "name": "Claude Sonnet 5 (B.AI)"
      },
      "gpt-5.6-sol": {
        "name": "GPT-5.6 Sol (B.AI)"
      }
    }

Before using paid models, it is always worth checking B.AI's current prices, because each model can have different prices for input, output and cache tokens.

* * *

# 14. Why are DeepSeek V4 Flash and Hy3 interesting for OpenCode?

For a coding agent, it is not only important that the model can generate code.

OpenCode needs the model to be able to participate in a cycle like this:

    User
       ↓
    OpenCode
       ↓
    B.AI
       ↓
    DeepSeek V4 Flash / Hy3
       ↓
    Analyzes the project
       ↓
    Requests to run a tool
       ↓
    OpenCode runs the command
       ↓
    Returns the result to the model
       ↓
    The model analyzes the result
       ↓
    Modifies files, runs tests
    or performs another action

DeepSeek V4 Flash and Hy3 support _tool calling_ and are prepared for programming tasks and work through agents. DeepSeek V4 Flash also stands out for its context window of up to 1 million tokens.

This makes it possible to use it not only for simple questions, but also to work as an agent on software projects.

* * *

# 15. Summary

The configuration we have made is as follows:

    Linux or Android/Termux
            │
            ▼
         OpenCode
            │
            ▼
    @ai-sdk/openai-compatible
            │
            ▼
     https://api.b.ai/v1
            │
            ▼
           B.AI
          ╱    ╲
         ▼      ▼
    DeepSeek   Hy3
    V4 Flash

This way we can use OpenCode from Linux or even from an Android phone via Termux and connect it to DeepSeek V4 Flash or Hy3 using the B.AI API. From `/models` we can switch between the models we have configured.

The documented DeepSeek V4 Flash promotion began on **August 17, 2026** and B.AI states that it is temporary. B.AI also shows Hy3 as **Limited-Time Free** in its interface. Therefore, it is worth checking the status of both promotions and the **Usage** section before following this tutorial in the future.

While the promotion remains active, it is an especially interesting opportunity for those who develop free software, maintain large projects or want to experiment with coding agents without quickly consuming credits from commercial services.

## Official links

**OpenCode:**

    https://opencode.ai/

**OpenCode documentation:**

    https://opencode.ai/docs/

**B.AI:**

    https://chat.b.ai/

**Create/manage the B.AI API key:**

    https://chat.b.ai/key

**B.AI API documentation:**

    https://docs.b.ai/llmservice/api/

**Information about DeepSeek V4 Flash on B.AI:**

    https://docs.b.ai/llmservice/models/deepseek-v4-flash/

**Information about Hy3 on B.AI:**

    https://docs.b.ai/llmservice/models/hy3/

**B.AI promotions and price changes:**

    https://docs.b.ai/llmservice/promotions-and-pricing-notices/

* * *

# 16. Real case: the port of TBO to Python/PyQt6

This tutorial was written from a real project that makes it possible to compare the practical experience with the two promoted models.

The project is **TBO**, a comic editor originally written in **C and GTK 3** (abandoned since 2013). It was completely reimplemented in **Python/PyQt6**, preserving compatibility with the historical `.tbo` format, adding a resource library, undo/redo, PNG/PDF/SVG export, translations (English/Spanish) and packaging for Debian.

Port repository:

    https://github.com/wachin/TBO

The experience with each model was as follows:

### Hy3

The `hy3` model was configured and used in OpenCode to start the work. During this test **only 3 commits could be made and submitted**; from that point on, the agent returned a message indicating that it could no longer continue (that was as far as what was allowed went). With Hy3 it was not possible to move forward with the port.

### DeepSeek V4 Flash

With the `deepseek-v4-flash` model, **the complete port of TBO to PyQt6 was completed**, including:

  * the reimplementation of the document model and the `.tbo` reader/writer;
  * the interactive canvas and the undo/redo commands;
  * the resource library (Doodles, Character, Accessories, Bubbles);
  * text editing and the icons;
  * export to PNG, PDF and SVG;
  * translations with Qt Linguist;
  * the `.deb` packaging and the CI workflows;
  * and the final reorganization of the repository (legacy code under `legacy/`).

This tutorial and the files in this repository were generated with **DeepSeek V4 Flash** via B.AI, in OpenCode.

In summary, in this real case **Hy3 was limited to a few commits**, while **DeepSeek V4 Flash made it possible to finish the complete project**. Therefore, for long or multi-session work, DeepSeek V4 Flash turned out to be the most reliable option of the two promotions in effect at the time of writing this tutorial.

> Remember: promotions are temporary. Before starting a large job, it is worth checking on B.AI that the chosen model is still included in the promotion and reviewing the **Usage** section during the work.

* * *

God bless you
