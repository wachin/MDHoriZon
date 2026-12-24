---
description: "This is especially interesting if we want to experiment with different free AI models from OpenCode without depending on a single provider."
tags:
  - linux
  - npm
  - github
  - openai
alternate: ES/Inteligencia-Artificial/xkiro/20260917-Cómo-usar-la-API-gratuita-de-xKiro-con-OpenCode/como-usar-xkiro
---
# How to use xKiro's free API with OpenCode

![](images/Portada.webp)

[xKiro](https://xkiro.com/) offers an OpenAI-compatible API that we can use in programming tools such as OpenCode.

This is especially interesting if we want to experiment with different free AI models from OpenCode without depending on a single provider.

> **Important:** a model appearing as `Free` does not necessarily mean it will be available indefinitely, nor that it has unlimited capacity for developing large projects. Availability, limits, and free models can change.

## 1. Create an API Key in xKiro

First we must go to xKiro's API Keys panel:

[xKiro API Keys](https://xkiro.com/dashboard/api/keys)

We create a new API Key.

A key will have a format similar to:

```text
sk-xt-8d4XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

The value above is only a fictitious example.

**Never publish your API Key on GitHub, tutorials, screenshots, or configuration files that you are going to share.**

---

## 2. Know xKiro's Base URL

xKiro's API uses the following Base URL:

```text
https://api.xkiro.com/v1
```

xKiro's official documentation confirms this address for using its OpenAI-compatible API.

[xKiro API documentation](https://docs.xkiro.com/)

OpenCode can work with providers that use the OpenAI-compatible API format, so we can configure xKiro as a custom provider.

---

## 3. Choose a free model

The available models can be checked at:

[xKiro Models](https://xkiro.com/dashboard/models)

In the models panel:

1. We go into **Models**.
2. We click **Filters**.
3. We select **Free**.
4. The models available for free will appear.
5. We go into the model we want to use.
6. We copy its **Model ID**.

For example, a Model ID could have this format:

```text
openai/gpt-5.3-codex-spark
```

**It is important to copy the full Model ID.**

In xKiro the Model IDs use the provider prefix. For example:

```text
openai/gpt-5.6-sol
```

and not:

```text
gpt-5.6-sol
```

xKiro's documentation expressly confirms that we must use the full ID with the provider prefix.

---

# 4. Configure xKiro in OpenCode

OpenCode lets you add custom OpenAI-compatible providers.

OpenCode's official documentation states that for this type of provider we must use:

```text
@ai-sdk/openai-compatible
```

when the API uses the `/v1/chat/completions` format.

First we start OpenCode:

```bash
opencode
```

Inside OpenCode we run:

```text
/connect
```

In the list of providers we look for:

```text
Other
```

OpenCode will ask us for a **Provider ID**.

We can use:

```text
xkiro
```

Then we enter our API Key:

```text
sk-xt-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

OpenCode will store the credentials in:

```text
~/.local/share/opencode/auth.json
```

so it is not necessary to write the API Key directly inside `opencode.json`.

---

# 5. Configure the provider in opencode.json

Now we must tell OpenCode where xKiro's API is and which models we want to use.

We can create or modify the file:

```text
opencode.json
```

For example:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "provider": {
    "xkiro": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "xKiro",
      "options": {
        "baseURL": "https://api.xkiro.com/v1"
      },
      "models": {
        "openai/gpt-5.3-codex-spark": {
          "name": "GPT-5.3 Codex Spark"
        }
      }
    }
  }
}
```

Here we have:

```text
xkiro
```

as the provider identifier.

The API uses:

```text
https://api.xkiro.com/v1
```

and the configured model is:

```text
openai/gpt-5.3-codex-spark
```

xKiro's own documentation provides this same configuration structure for OpenCode.

---

# 6. Add several free models

One of the advantages of this configuration is that we can add several xKiro models.

For example:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "provider": {
    "xkiro": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "xKiro",
      "options": {
        "baseURL": "https://api.xkiro.com/v1"
      },
      "models": {
        "openai/gpt-5.3-codex-spark": {
          "name": "GPT-5.3 Codex Spark"
        },
        "qwen/qwen3.8-max": {
          "name": "Qwen3.8 Max"
        },
        "z-ai/glm-5.2": {
          "name": "GLM-5.2"
        }
      }
    }
  }
}
```

**The models above are only examples.**

We must check xKiro's panel and use the Model IDs that are available at that moment.

This is important because the list of free models can change.

---

# 7. Check the models from OpenCode

After saving the configuration, we start or restart OpenCode.

Inside OpenCode we run:

```text
/models
```

We should find our provider:

```text
xKiro
```

and inside it the models we added.

For example:

```text
xKiro
 ├── GPT-5.3 Codex Spark
 ├── Qwen3.8 Max
 └── GLM-5.2
```

We select the model we want to use.

OpenCode internally uses the format:

```text
provider/model
```

so a model could be identified as:

```text
xkiro/openai/gpt-5.3-codex-spark
```

OpenCode's documentation confirms that custom provider models use the `provider_id` followed by the `model_id`.

---

# 8. Test the API before using it in OpenCode

If we have problems, it is a good idea to first check that xKiro's API works independently of OpenCode.

On Linux we can temporarily set the API Key:

```bash
export XKIRO_API_KEY="sk-xt-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
```

Then we can make a test request:

```bash
curl https://api.xkiro.com/v1/chat/completions \
  -H "Authorization: Bearer $XKIRO_API_KEY" \
  -H "
