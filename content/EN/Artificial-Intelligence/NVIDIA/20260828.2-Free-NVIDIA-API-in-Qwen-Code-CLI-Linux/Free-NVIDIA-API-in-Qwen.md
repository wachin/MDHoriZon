---
description: "In this tutorial we will configure an NVIDIA API to use artificial intelligence models from Qwen Code on Linux."
tags:
  - nvidia
  - api
  - qwen code
  - linux
alternate: ES/Inteligencia-Artificial/NVIDIA/20260828.2-API-gratuita-NVIDIA-EN-Qwen-Code-CLILinux/Free-NVIDIA-API-en-qwen
---
# How to use NVIDIA's free API in Qwen Code on Linux

![](images/Portada.webp)

In this tutorial we will configure an NVIDIA API to use artificial intelligence models from **Qwen Code** on Linux.

The advantage is that we can have several providers configured at the same time. For example:

```
Qwen Code
├── NVIDIA API
│   └── Nemotron
│
└── TokenRouter
    └── Qwen
```

Afterwards we can switch models using `/model`, without having to configure everything again.

---

## 1. Create an NVIDIA account

First we must have an NVIDIA account.

We go to:

[https://build.nvidia.com/](https://build.nvidia.com/)

click on:

`Login`

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEix7EbtKTGlD7LTlE-KP8JvXAtQ8z64QjSRsKVPnDKuOtue8HA6GqCcVLPYuDKq_G9tBlZQN0vwAFt0f7a42y15ijIsV8uMe2jDYjYwtbkQe42WfORduQNCm2tLOQhrdrfmlu0xK7sBS2HLMOW-3qu6fFBxGdNClan8T3Gw1S93fSccBhz9AKVIjXT8MJk/s1600-rw/01-clic-login.png)

a window will appear asking you to **enter your email** and click on "**Next**":

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhIdE-WsyMnLzLp8q5lA37S27kXxHvE3NU6oeJL95FMHz6XgGrKAfnkTjd-G-5PwewvegJOvjm4qHLo8fydS63JzoWoyoxWz2jjPXvMlpgIdtLptifoKSQNpYOzP1b8yvHFnRQjVcAo2vstyADmcbhHfIfFEVNOWeFOxtykuZpsM-SOhKTnRJqF32vcJXc/s1600-rw/02-pon-tu-correo.png)

a window will appear where you have to fill in all the requested details; follow the instructions:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhMVcJaS4Vpr_h9qr7GPyr-bLvU6Joj99KkmCQ_aG0ZDz5x5HqBbANuGLcf28lYOn9kDYZaxAypFs3jka4dIbWIGZyWicQzmpVYoCXBBMmK0cvypx9IeI6GRkp1JXdCG0XDCGblI7LisrSEeGgKUFWIPBsaWb9W4umfUi9BQORQUH8tsQrVRR6iOZhbmi0/s1600-rw/03-apareceran-opciones-para-llenar.png)

it should look like this, for example:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhtJ-C9Tb7KlClu3iv-hA7kyDKB89nzu5zYBEhWHtYQfwLen8lAbuGuLKc0YgRH8ojXnJtlgh4RE_gs5OG9DflKVQACK6ZIc4VAus7L8jSPg4M0jkTsxj6N4qAL5Y_WlZ30LRvoxLFsusxXdWdDJ-rnCggbpfxp8sNHle6pj6Msv_6ZO1044IZPMmwG7EI/s1600-rw/04-y-clic-en-crear-Cuenta.png)

click on:

`Create account`

NVIDIA offers a catalog of NIM models there that can be used through an API. The official documentation explains that these models are available through inference endpoints and that the LLM APIs follow the OpenAI-compatible format.

In the catalog we can also find models marked as **Free Endpoint**.

[https://build.nvidia.com/models](https://build.nvidia.com/models)

---

# 2. Create the API Key

After signing in to NVIDIA Build, we go to the API Keys section:

[https://build.nvidia.com/settings/api-keys](https://build.nvidia.com/settings/api-keys)

We create a new API Key.

The key will look something like:

```
nva...
```

## Important

**Do not publish this key.**

Do not put it on GitHub, do not publish it in screenshots and do not send it to other people.

Qwen Code will take care of saving/referencing the key through a configuration variable.

---

# 3. Check from Linux that the API works

Before configuring Qwen Code it is advisable to check that the API works directly from the terminal.

We can use `curl`.

For security, we will temporarily save the key in an environment variable:

```bash
export NVIDIA_API_KEY="TU_API_KEY"
```

Do not write `TU_API_KEY` literally; replace it with your real key.

For example:

```bash
export NVIDIA_API_KEY="nvaxxxxxxxxxxxxxxxx"
```

put it in your file

.bashrc

this file is hidden in your HOME; in a file manager you can see it with Ctrl + H and you must edit it with a text editor and save, and close this terminal instance where you are working and open another one.

---

# 4. See which models the API offers

The NVIDIA API uses an OpenAI-compatible endpoint.

The official documentation states:

```
https://integrate.api.nvidia.com
```

and for LLMs:

```
POST /v1/chat/completions
```

But we can also query the models through the API.

If you do not have `jq`, install it:

```bash
sudo apt install jq
```

Run:

```bash
curl -s https://integrate.api.nvidia.com/v1/models \
  -H "Authorization: Bearer $NVIDIA_API_KEY" \
  | jq -r '.data[].id'
```

Note: In this command "$NVIDIA_API_KEY" will take your API KEY so that it works (it will not be displayed)

and you will see a long list with all the available names

---

# 5. Important: available models do not necessarily mean free models

This point is important.

The `/v1/models` endpoint lets us query the models that the API exposes, but **we must not assume that all of them are free**.

NVIDIA distinguishes in its catalog the models that have a **Free Endpoint**. The catalog page lets you use precisely that filter.

Therefore, to look for free models we must check:

[NVIDIA Build — models with Free Endpoint](https://build.nvidia.com/models?label=text)

Availability and the catalog can change, so it is better to check the current catalog than to use an old list from the Internet.

---

# 6. Search specifically for NVIDIA models

We can also use the API to visually filter the models whose name contains `nvidia` or `nemotron`.

For example:

```bash
curl -s https://integrate.api.nvidia.com/v1/models \
  -H "Authorization: Bearer $NVIDIA_API_KEY" \
  | jq -r '.data[].id' \
  | grep -Ei 'nvidia|nemotron'
```

This could show models like:

```
nvidia/nemotron-3-super-120b-a12b
nvidia/nemotron-3-nano-30b-a3b
...
```

NVIDIA's current catalog includes, among others, Nemotron models and also models from Qwen, OpenAI, DeepSeek, MiniMax, GLM and other providers.

---

# 7. Choose a model for Qwen Code

For this tutorial we will use:

```
nvidia/nemotron-3-super-120b-a12b
```

NVIDIA currently identifies it as a model available in its LLM API.

It is important to distinguish two things:

## Base URL

It is the server address:

```
https://integrate.api.nvidia.com/v1
```

## Model ID

It is the model name:

```
nvidia/nemotron-3-super-120b-a12b
```

**They are not the same thing.**

---

# 8. Configure NVIDIA in Qwen Code

We open Qwen Code:

```bash
qwen
```

Inside Qwen Code we run:

```
/auth
```

It will show:

```
Connect a Provider

    Alibaba ModelStudio
    Official recommended setup: Coding Plan, Token Plan, or Standard API Key

    Third-party Providers
    Choose a built-in provider and connect with an API key

    Custom Provider
    Manually connect a local server, proxy, or unsupported provider
```

We select:

```
Custom Provider
```

---

# 9. Step 1/6 — Protocol

Qwen Code will show:

```
Custom Provider . Step 1/6 . Protocol

    OpenAI-compatible
    Standard OpenAI API format (most common)

    Anthropic-compatible
    Anthropic Messages API format

    Gemini-compatible
    Google Gemini API format
```

We select:

```
OpenAI-compatible
```

Why?

Because NVIDIA's LLM endpoint uses an API compatible with the OpenAI format. NVIDIA explicitly documents this format for its NIM LLMs.

We press:

```
Enter
```

---

# 10. Step 2/6 — Base URL

Now it shows:

```
Custom Provider . Step 2/6 . Base URL

Enter the API endpoint for this protocol
>
```

Here we must enter:

```
https://integrate.api.nvidia.com/v1
```

## Attention

Here we **do NOT** enter:

```
nvidia/nemotron-3-super-120b-a12b
```

That is the model ID and it will be entered later.

The correct Base URL is:

```
https://integrate.api.nvidia.com/v1
```

NVIDIA's official documentation states `https://integrate.api.nvidia.com` as the service URL and `/v1/chat/completions` as the chat endpoint.

We press:

```
Enter
```

---

# 11. Step 3/6 — API Key

Qwen Code will ask for the API Key.

Here we must paste:

```
nva...
```

that is, the API Key we just created in NVIDIA Build.

**Never publish this key.**

Then we press:

```
Enter
```

---

# 12. Step 4/6 — Model IDs

Now it shows:

```
Custom Provider . Step 4/6

Enter model IDs separated by commas
>
```

Here we do enter the model ID:

```
nvidia/nemotron-3-super-120b-a12b
```

This is the right place to enter the model.

If we want to configure several NVIDIA models at the same time, Qwen Code lets us enter several IDs separated by commas, for example:

```
modelo1,modelo2,modelo3
```

But for the first configuration I recommend entering **only one model**.

---

# 13. Step 5/6 — Advanced Config

Now it shows:

```
Custom Provider . Step 5/6 . Advanced Config

Optional: configure advanced generation settings.

    Enable thinking
    Allows the model to perform extended reasoning before responding.

    Enable modality
    Enables multimodal input capabilities (image, video, etc.).

    Context window: > auto
    Max input tokens (leave empty to auto-detect from model name).
```

For this model, in our practical test we found that enabling:

```
Enable thinking
```

made Qwen Code send:

```json
"enable_thinking": true
```

and NVIDIA responded:

```
400 Validation: Unsupported parameter(s): enable_thinking
```

So, for this configuration, we must leave it **disabled**.

The recommended configuration is:

```
☐ Enable thinking
☐ Enable modality

Context window: auto
Max input tokens: empty
```

We simply leave the options unselected and press:

```
Enter
```

---

# 14. Step 6/6 — Review

Qwen Code will show a review screen similar to:

```json
{
  "env": {
    "QWEN_CUSTOM_API_KEY_OPENAI_HTTPS_INTEGRATE_API_NVIDIA_COM_V1_...": "nva..."
  },
  "modelProviders": {
    "openai": [
      {
        "id": "nvidia/nemotron-3-super-120b-a12b",
        "name": "nvidia/nemotron-3-super-120b-a12b",
        "baseUrl": "https://integrate.api.nvidia.com/v1"
      }
    ]
  }
}
```

It is normal for Qwen Code to use a long name for the variable that contains the API Key.

It does not mean that it is exposing the key.

If everything is correct, we press:

```
Enter
```

to save.

Qwen Code will show:

```
Successfully configured Custom Provider.
Use /model to switch models.
```

---

# 15. Check the configured models

Now we run:

```
/model
```

We should see something similar to:

```
Select Model

1. [openai] nvidia/nemotron-3-super-120b-a12b

2. [openai] qwen/qwen3.8-max-free
```

This shows that we can keep **both providers**.

In our case we had:

```
1. NVIDIA
   nvidia/nemotron-3-super-120b-a12b

2. TokenRouter
   qwen/qwen3.8-max-free
```

There is no need to delete the previous configuration.

---

# 16. Select NVIDIA

We select:

```
1. [openai] nvidia/nemotron-3-super-120b-a12b
```

Qwen Code will show information similar to:

```
Modality: text-only
Context Window: 200,000 tokens
Base URL: https://integrate.api.nvidia.com/v1
API Key: QWEN_CUSTOM_API_KEY_OPENAI_HTTPS_INTEGRATE_API_NVIDIA_COM_V1_...
```

We press:

```
Enter
```

---

# 17. Check that NVIDIA is the active model

Qwen Code should show something similar to:

```
authType: openai
Using model: nvidia/nemotron-3-super-120b-a12b
Base URL: https://integrate.api.nvidia.com/v1
API key: nva...gF4l
```

And at the bottom:

```
wachin : nvidia/nemotron-3-super-120b-a12b
```

This confirms that Qwen Code is using NVIDIA.

---

# 18. First test from Qwen Code

We can do a safe test without modifying any file.

For example:

```
List the files in the current directory and tell me their names.
Do not modify, create or delete any file.
```

In our test, Nemotron automatically used the Shell tool:

```
✓ Shell ls -1a
```

This is important because it shows that we are not only using NVIDIA as a chatbot.

The flow is:

```
NVIDIA API
     ↓
Nemotron
     ↓
Qwen Code
     ↓
Shell
     ↓
Linux
```

---

# 19. Use NVIDIA with MCP Context7

If we already have Context7 configured in Qwen Code, we can also use it with Nemotron.

For example:

```
Use Context7 MCP to check the official PyQt6 documentation about QTreeWidget.

Do not use only your internal knowledge.

Then tell me which main methods QTreeWidget has and which documentation you got the information from.

Do not modify any file.
```

Qwen Code may request authorization to run the MCP tool.

For example:

```
Allow execution of MCP tool "resolve-library-id"
from server "context7"?
```

We can select:

```
Yes, allow once
```

The agent can then use:

```
resolve-library-id
```

and:

```
query-docs
```

to check the documentation.

In our tests, Nemotron used Context7 to check the official PyQt6 documentation from Riverbank Computing.

The complete flow is:

```
                 NVIDIA API
                     │
                     ▼
          Nemotron 3 Super
                     │
                     ▼
                 Qwen Code
                /         \
               /           \
           Shell           MCP
             │              │
             ▼              ▼
           Linux         Context7
                             │
                             ▼
                     PyQt6 Documentation
```

---

# 20. Switch back to another provider

We do not have to configure anything again.

We simply run:

```
/model
```

And select the model we want.

For example:

```
1. [openai] nvidia/nemotron-3-super-120b-a12b

2. [openai] qwen/qwen3.8-max-free
```

That way we can alternate between NVIDIA and TokenRouter.

---

# 21. Check NVIDIA models from the terminal

If we want to investigate which models are available for our API Key, we can run:

```bash
curl -s https://integrate.api.nvidia.com/v1/models \
  -H "Authorization: Bearer $NVIDIA_API_KEY" \
  | jq -r '.data[].id'
```

To search only for models related to Nemotron:

```bash
curl -s https://integrate.api.nvidia.com/v1/models \
  -H "Authorization: Bearer $NVIDIA_API_KEY" \
  | jq -r '.data[].id' \
  | grep -i nemotron
```

To search for Qwen models:

```bash
curl -s https://integrate.api.nvidia.com/v1/models \
  -H "Authorization: Bearer $NVIDIA_API_KEY" \
  | jq -r '.data[].id' \
  | grep -i qwen
```

To search for DeepSeek models:

```bash
curl -s https://integrate.api.nvidia.com/v1/models \
  -H "Authorization: Bearer $NVIDIA_API_KEY" \
  | jq -r '.data[].id' \
  | grep -i deepseek
```

## But remember

These commands are useful for discovering models exposed by the endpoint. To determine which ones have a **Free Endpoint**, you have to check NVIDIA's catalog and its free availability indicator. NVIDIA keeps that catalog separate and updates it.

---

# 22. Test a model directly

We can also test a model without Qwen Code.

For example:

```bash
curl -s https://integrate.api.nvidia.com/v1/chat/completions \
  -H "Authorization: Bearer $NVIDIA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "nvidia/nemotron-3-super-120b-a12b",
    "messages": [
      {
        "role": "user",
        "content": "Responde en español. Confirma que la API de NVIDIA está funcionando."
      }
    ],
    "max_tokens": 200
  }'
```

If we get:

```json
"object": "chat.completion"
```

and:

```json
"model": "nvidia/nemotron-3-super-120b-a12b"
```

the call has worked.

---

# 23. An important detail about the `enable_thinking` parameter

We must not assume that all NVIDIA models accept exactly the same parameters.

In our test, when enabling in Qwen Code:

```
Enable thinking
```

it generated:

```json
"extra_body": {
    "enable_thinking": true
}
```

and the model responded:

```
400 Validation: Unsupported parameter(s): enable_thinking
```

So we leave:

```
Enable thinking
☐
```

disabled.

This shows an important rule when configuring custom providers:

> An option appearing in Qwen Code does not mean that all models from the provider support it.

You have to check the capabilities and parameters supported by the specific model.

---

# 24. Final result

When finished we will have Qwen Code configured like this:

```
Qwen Code 0.22.2
│
├── NVIDIA
│   ├── Base URL:
│   │   https://integrate.api.nvidia.com/v1
│   │
│   └── Model:
│       nvidia/nemotron-3-super-120b-a12b
│
└── TokenRouter
    └── qwen/qwen3.8-max-free
```

And we will be able to switch between them using:

```
/model
```

The NVIDIA API uses the OpenAI-compatible format, so Qwen Code can connect through **Custom Provider → OpenAI-compatible**. NVIDIA officially documents this type of access through its NIM APIs.

## Conclusion

The configuration does not require installing a special NVIDIA SDK on Linux.

The essential process is:

```
1. Create NVIDIA account
        ↓
2. Go to NVIDIA Build
        ↓
3. Create API Key
        ↓
4. Custom Provider in Qwen Code
        ↓
5. OpenAI-compatible
        ↓
6. https://integrate.api.nvidia.com/v1
        ↓
7. NVIDIA API Key
        ↓
8. Model ID
        ↓
9. Advanced Config without enabling options
        ↓
10. Save
        ↓
11. /model
        ↓
12. Select NVIDIA
```

This way we can use a model from NVIDIA's catalog directly from an **AI agent on Linux**, and also keep other providers configured in Qwen Code.
