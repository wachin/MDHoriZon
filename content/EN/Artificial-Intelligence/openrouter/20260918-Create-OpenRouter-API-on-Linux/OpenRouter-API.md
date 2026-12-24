---
description: "If you like living in the terminal, you already know the problem: every AI CLI agent (Claude Code, Aider, Codex CLI, OpenCode, Cline...) wants its own API…"
tags:
  - linux
  - systemd
  - git
  - github
alternate: ES/Inteligencia-Artificial/openrouter/20260918-Crear-API-en-openrouter-Linux/openrouter-api
---
# How to create and use your OpenRouter API key on Linux

![](images/Portada.webp)

If you like living in the terminal, you already know the problem: every AI CLI agent (Claude Code, Aider, Codex CLI, OpenCode, Cline...) wants its own API key, its own provider, and its own payment method. Your card ends up spread across three clouds and your credentials scattered across half a dozen configuration files.

**OpenRouter** solves this with a simple idea: a single endpoint compatible with the OpenAI API that gives access to more than 300 models (GPT, Claude, Gemini, DeepSeek, MiniMax, Llama...) from more than 70 providers. One key, one bill, and changing models is editing a string of text.

In this entry we will see how to create your API key, configure it on Linux persistently with `.bashrc`, and make your terminal agents recognize it automatically.

> 💡 **Bonus for those in a hurry:** OpenRouter has free models with the `:free` suffix (for example `minimax/minimax-m3:free`) with limits of 50 requests per day (1,000/day if you load $10 in credits). Enough to test an agent from start to finish without spending a cent.

---

## 1. Create the API key

1. Create an account at [openrouter.ai](https://openrouter.ai) (you can sign in with GitHub or Google).
2. Go to the keys section: **[openrouter.ai/settings/keys](https://openrouter.ai/settings/keys)**
3. Click **Create Key**, give it a descriptive name (for example `mi-portatil-cli`), and set a spending limit if you want to limit damage.
4. Copy the key **immediately**. It starts with `sk-or-v1-...` and **will not be shown again**.

Why start with a spending limit? Because an AI agent in a loop is capable of burning credits with impressive efficiency if you give it an expensive model and an ambiguous task. Also, you can create a different key per machine or project and revoke them individually if one leaks.

---

## 2. Test it in the terminal

Before touching any configuration file, let's check that the key works by exporting it only for the current session:

```bash
export OPENROUTER_API_KEY="sk-or-v1-tu-clave-aqui"
```

And we make a first request with `curl`:

```bash
curl -s https://openrouter.ai/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $OPENROUTER_API_KEY" \
  -d '{
  "model": "minimax/minimax-m3:free",
  "messages": [
    {"role": "user", "content": "¿Cuántas r's hay en la palabra strawberry?"}
  ]
}' | jq
```

If it responds with a JSON and content in `choices[0].message.content`, congratulations: you already have a single door to 300+ models. 🎉

> 📝 **Model format:** the slug is always `provider/model`, such as `openai/gpt-4o`, `anthropic/claude-sonnet-4`, or `minimax/minimax-m3:free`. Explore the full catalog at [openrouter.ai/models](https://openrouter.ai/models). Add `"stream": true` to the request body if you want streaming responses (with `curl -N`).

---

## 3. Make it persistent: `.bashrc`

The `export` above only lives while the terminal is open. For the key to exist in **all** your future sessions, you have to add it to the file Bash reads every time it opens an interactive shell: `~/.bashrc`.

### Quick method: append it with a single command

Open the hidden file in your HOME with a file manager, showing it with Ctrl + H, for example with Gedit:

~/.bashrc

and place at the end:

```
# OPENROUTER.AI API KEY
export OPENROUTER_API_KEY="sk-or-v1-tu-clave-aqui"
```

Reload the configuration **in the current session** (new ones will load it on their own):

```bash
source ~/.bashrc
```

### Verify it was set correctly

Put in the terminal:

```bash
echo $OPENROUTER_API_KEY
```

It should print your key: sk-or-v1-...

Extra check: that the shell is really exporting it:

```bash
env | grep OPENROUTER
```

From now on, any program you launch from the terminal will inherit `OPENROUTER_API_KEY` as an environment variable. And that is exactly the convention most CLI agents use.

---

## 4. Connect your AI CLI agents

Here comes the nice part: **one single key works for all the tools**. Each agent reads it its own way.

### Aider (the easiest: it reads it on its own)

Aider consumes `OPENROUTER_API_KEY` directly from the environment, so with the `.bashrc` it is already set. Just specify the model with the `openrouter/` prefix:

```bash
aider --model openrouter/anthropic/claude-sonnet-4
aider --model openrouter/minimax/minimax-m3:free
```

Done. Zero extra configuration.

### Generic OpenAI-compatible agents (OpenCode, custom scripts, etc.)

Many tools speak "standard OpenAI". To redirect them to OpenRouter you only have to change two variables: the base URL and the key.

```bash
# Add this to ~/.bashrc too if your tool uses these variables
export OPENAI_API_KEY="$OPENROUTER_API_KEY"
export OPENAI_BASE_URL="https://openrouter.ai/api/v1"
```

> ⚠️ Watch out: if you ever had a real OpenAI key, do not overwrite it globally. It is better to put these variables **only in the agent's environment**, for example with `env OPENAI_BASE_URL=... OPENAI_API_KEY=... aider ...` or inside the project's `.env` file.

### Claude Code

Claude Code speaks the Anthropic protocol, but OpenRouter exposes a compatible endpoint. Add to `~/.bashrc`:

```bash
export ANTHROPIC_BASE_URL="https://openrouter.ai/api/v1"
export ANTHROPIC_AUTH_TOKEN="$OPENROUTER_API_KEY"
```

Log in or restart Claude Code and in `/model` you will see the models available through the router.

### Codex CLI (OpenAI)

Codex CLI is configured in `~/.codex/config.toml` by defining OpenRouter as a provider with `model_provider = "openrouter"` pointing to `https://openrouter.ai/api/v1`. It takes the key from `OPENROUTER_API_KEY`, which we already export. See the [official integration guide](https://openrouter.ai/docs/cookbook/coding-agents) for the exact TOML block for your version.

### The universal pattern

Any tool that accepts a `base URL` + `API key` in the OpenAI style works the same:

| Setting | Value |
|---|---|
| Base URL | `https://openrouter.ai/api/v1` |
| API Key | your `sk-or-v1-...` key |
| Model | `provider/model` (e.g. `openai/gpt-4o`) |

---

## 5. Security: the key lives in your `.bashrc`, treat it well

A couple of habits that will save you trouble:

**Protect the file:**

```bash
chmod 600 ~/.bashrc
```

**Never upload it to a repository.** If you use dotfiles in Git, have a public `.bashrc` that loads a local file excluded from the repo:

```bash
# At the end of ~/.bashrc
[ -f "$HOME/.secrets.sh" ] && source "$HOME/.secrets.sh"
```

...and put your key `export`s in `~/.secrets.sh` (add it to `.gitignore`).

**Create separate keys per machine or project** and revoke them on the fly from the dashboard if you suspect something. It is free and takes 30 seconds.

**Watch out for non-interactive shells:** `.bashrc` is only read by interactive shells. Scripts launched by `cron`, systemd, or `nohup` from clean environments will not see the variable; for those cases pass the key explicitly or use a `.env` file.

---

## Conclusions

With this you now have:

- ✅ A single API key for 300+ AI models
- ✅ Persistent configuration in `~/.bashrc` available in all your terminals
- ✅ CLI agents (Aider, Claude Code, Codex, OpenCode...) using it without extra configuration per tool
- ✅ The free tier with `:free` models to experiment at no cost

The big mindset change is to stop thinking in terms of "my Anthropic key" or "my OpenAI key" and start thinking in terms of "my router". When a provider goes down or a model becomes too expensive, changing is editing a single string in your configuration. And in a world where agents chain dozens of calls per task, that silent failover is the difference between an agent that finishes the job and one that gets stuck halfway.

**Useful links:**

- Create key: [openrouter.ai/settings/keys](https://openrouter.ai/settings/keys)
- Model catalog: [openrouter.ai/models](https://openrouter.ai/models)
- Documentation: [openrouter.ai/docs](https://openrouter.ai/docs)
- Official CLI agents guide: [openrouter.ai/blog/tutorials/any-coding-agent](https://openrouter.ai/blog/tutorials/any-coding-agent)
