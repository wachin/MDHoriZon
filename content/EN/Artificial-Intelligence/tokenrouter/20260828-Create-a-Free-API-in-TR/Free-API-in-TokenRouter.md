---
description: "In this tutorial we are going to configure a TokenRouter API to use artificial intelligence models from Qwen Code on Linux."
tags:
  - linux
  - pyqt
  - apt
  - github
alternate: ES/Inteligencia-Artificial/tokenrouter/20260828-Creando-una-API-gratis-en-TR/API-gratis-en-TokenRouter
---
# How to use TokenRouter's free API in Qwen Code for Linux

In this tutorial we are going to configure a **TokenRouter** API to use artificial intelligence models from **Qwen Code** on Linux.

The advantage is that we can have several providers configured simultaneously. For example:

```
Qwen Code
├── TokenRouter (free)
│   └── z-ai/glm-5.3-free (free)
│
└── NVIDIA
    └── Nemotron
```

Afterwards we can switch models with `/model`, without having to reconfigure everything.

---

## 1. Create an account on TokenRouter

First we must have a TokenRouter account.

We go to:

[https://www.tokenrouter.com/](https://www.tokenrouter.com/)

And we register for free.

---

## 2. Go to the Console and create the API Key

After signing in, we go to the Console:

[https://www.tokenrouter.com/console/](https://www.tokenrouter.com/console/)

Then we go to the API Keys section:

[https://www.tokenrouter.com/console/token](https://www.tokenrouter.com/console/token)

We click **"Create Key"**, give the key a name, and then scroll down (with the mouse wheel or two fingers on the touchpad) to the section:

```
Allowed Models
```

and there we click the "⌄" button

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhUCrpwgz7wg_Ljey8rFAd7bcC0PJ4Kv3cDeBIo2yvaFjUv4w3jrvVXYOty_1H-OPLyPPmQWVEo2-voPOLV3eKJmVtW5qf5EoMo4y-ZsOjVqmgZwRmrMx00cUyDF3zhksohvy5qeRUS2wojFDtVu-Z1_vfdMYaRltSZMA3PIaz1Sv7Se8vdsC4fQtAsxSw/s1600-rw/01_models-admited.png)

and a subwindow will open and there we search for the word **"free"**:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEirLIGVm7Z_GmDMRHHpR9r2Q6atJzmVS6jcQQIJbv8TwOouy-lR5MyUln7jhE7tUh0FrwAncd84JA4jDPE-bxkfHfbjS4vCshu3gWtxCwGR8MacCowzw09AUiErcpOyLBvI7umk-8sm3W10EXlXqyf9jGW88Ah3Kq_tFnznyApbGam4sYQgGJErOzJO-m0/s1600-rw/02.1-escribir-la-palabra-free-en-el-buscador-de-api.png)

in the search box. The available free models will appear (these change over time, they are not always the same). We select the one we want (maybe they let you choose two at the same time):

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhSiPOTKwSkh4FrMuUIwsIk1mFGcKHW9UXqrAP5YLaUkTU8oNFXAElzZs015iz9SgjN0lMFOe9bVPhxih2iQo8TKMv3YJx1796yeHZ0ZKY88xy5Iy-TQ5eqmLtmFgTANAYAZOyjAdClZ_n7Bdbu1AXII3_7ZpLDhRsUfo_RhpNUzKfx1C3HAti81pCLRM4/s1600-rw/02_z-ai_glm-5.3-free.png)

in this case the following is available, I copy its name by hand:

z-ai/glm-5.3-free

You must also copy the name

and we click **"Submit"**, as also shown in the following gif:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiVqhuZfebcjFjqJMNOFUqZFRDiasFgaTYZh1XMpS_-qW_0grs-Uka6f1tAWHrgIJweYAya-85HsBh_kAeGuguXKT1omQJs41vDCkusq8zL_kZnImSw4nbj7Bzg6yp16EFBUQX-u_V6jJEyEKVvBnmA9s6BOWlw_YgTfw2UMIaLgvOG8FTXIEppJ1Q1ETQ/s1600-rw/tokenrouter-free-api-en-tr-ezgif.com.gif)

and we will be given an API Key with this format:

```
sk-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

there will be a button with the copy icon, to copy the KEY.

## Important

**Do not publish this key.**

Do not put it on GitHub, do not publish it in screenshots, and do not send it to other people.

Qwen Code will take care of saving/referencing the key through a configuration variable.

---

## 3. Check from Linux that the API works

Before configuring Qwen Code it is advisable to check that the API works directly from the terminal.

We will temporarily save the key in an environment variable:

```bash
# TokenRouter API
export TOKENROUTER_API_KEY="sk-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
```

Do not type `sk-XXXXXXXX...` literally; replace it with your real key.

To make it persist, put it in your file:

`.bashrc`

(this file is hidden in your HOME; in a file manager with **Ctrl + H** you can see it). Edit it with a text editor, save, close the terminal, and open another.

---

## 4. See which models the API offers

TokenRouter uses an OpenAI-compatible endpoint.

The official documentation states:

```
https://api.tokenrouter.com/v1
```

and for LLMs:

```
POST /v1/chat/completions
```

But we can also query the model(s) (if you selected more than one) through the API.

If you do not have `jq`, install it:

```bash
sudo apt install jq
```

Run:

```bash
curl -s https://api.tokenrouter.com/v1/models \
  -H "Authorization: Bearer $TOKENROUTER_API_KEY" \
  | jq -r '.data[].id'
```

**Note:** In this command `$TOKENROUTER_API_KEY` will take your API KEY for it to work (it will not be shown here).

---

## 5. Important: available models does not necessarily mean free models

This point is important.

The `/v1/models` endpoint lets us query the models that the API exposes, but **we must not assume that all of them are free**.

On TokenRouter, the free models are those you selected with the **"free"** filter when creating the API Key in the console. Availability and the catalog can change, so it is better to check the current catalog in the console than to use an old list from the Internet.

---

## 6. Configure TokenRouter in Qwen Code

We open Qwen Code:

```bash
qwen
```

Inside Qwen Code we run:

```
/auth
```

The following will appear:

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

## 7. Step 1/6 — Protocol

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

Because TokenRouter uses an API **fully compatible with the OpenAI format**. TokenRouter explicitly documents that you only need to change the Base URL and the API Key for any OpenAI client to work.

We press:

```
Enter
```

---

## 8. Step 2/6 — Base URL

Now the following appears:

```
Custom Provider . Step 2/6 . Base URL

Enter the API endpoint for this protocol
>
```

Here we must put:

```
https://api.tokenrouter.com/v1
```

## Attention

Here we **DO NOT** put the model name. That is the model ID and it will be entered later.

The correct Base URL is:

```
https://api.tokenrouter.com/v1
```

We press:

```
Enter
```

---

## 9. Step 3/6 — API Key

Qwen Code will ask for the API Key.

Here we must paste:

```
sk-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

that is, the API Key we just created in TokenRouter.

**Never publish this key.**

Then we press:

```
Enter
```

---

## 10. Step 4/6 — Model IDs

Now the following appears:

```
Custom Provider . Step 4/6

Enter model IDs separated by commas
>
```

Here we do put the ID of the free model we chose and noted down (it may be another one, since they are replaced over time), for example:

```
z-ai/glm-5.3-free
```

This is the right place to enter the model.

If we want to configure several free models at the same time, Qwen Code lets us enter several IDs separated by commas, for example:

```
z-ai/glm-5.3-free,otro-modelo-free
```

But for the first configuration I recommend putting **a single model**.

---

## 11. Step 5/6 — Advanced Config

Now the following appears:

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

For TokenRouter's free models, in our practical test we found that enabling:

```
Enable thinking
```

can generate errors if the model does not support it.

Therefore, for this configuration, we must leave it **disabled**.

The recommended configuration is:

```
☐ Enable thinking
☐ Enable modality

Context window: auto
Max input tokens: empty
```

We simply leave the options unchecked and press:

```
Enter
```

---

## 12. Step 6/6 — Review

Qwen Code will show a review screen similar to:

```json
{
  "env": {
    "QWEN_CUSTOM_API_KEY_OPENAI_HTTPS_API_TOKENROUTER_COM_V1_...": "sk-..."
  },
  "modelProviders": {
    "openai": [
      {
        "id": "z-ai/glm-5.3-free",
        "name": "z-ai/glm-5.3-free",
        "baseUrl": "https://api.tokenrouter.com/v1"
      }
    ]
  }
}
```

It is normal for Qwen Code to use a long name for the variable that contains the API Key.

It does not mean it is exposing the key.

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

## 13. Check the configured models

Now we run:

```
/model
```

We should see something similar to:

```
Select Model

1. [openai] z-ai/glm-5.3-free

2. [openai] nvidia/nemotron-3-super-120b-a12b
```

This shows that we can keep **both providers**.

There is no need to delete the previous configuration.

---

## 14. Select TokenRouter

We select:

```
1. [openai] z-ai/glm-5.3-free
```

Qwen Code will show information similar to:

```
Modality: text-only
Context Window: 1,000,000 tokens
Base URL: https://api.tokenrouter.com/v1
API Key: QWEN_CUSTOM_API_KEY_OPENAI_HTTPS_API_TOKENROUTER_COM_V1_...
```

We press:

```
Enter
```

---

## 15. Check that TokenRouter is the active model

Qwen Code should show something similar to:

```
authType: openai
Using model: z-ai/glm-5.3-free
Base URL: https://api.tokenrouter.com/v1
API key: sk-...XXXX
```

And at the bottom:

```
tu_usuario : z-ai/glm-5.3-free
```

This confirms that Qwen Code is using TokenRouter.

---

## 16. First test from Qwen Code

We can do a safe test without modifying any file.

For example:

```
List the files in the current directory and tell me their names.
Do not modify, create, or delete any file.
```

In our test, the model automatically used the Shell tool:

```
✓ Shell ls -1a
```

This is important because it shows that we are not only using TokenRouter as a chatbot.

The flow is:

```
TokenRouter API
     ↓
z-ai/glm-5.3-free (free)
     ↓
Qwen Code
     ↓
Shell
     ↓
Linux
```

---

## 17. Use TokenRouter with MCP Context7

If we already have Context7 configured in Qwen Code, if not follow this tutorial:

**How to install Context7 MCP on Linux to use it with Qwen Code**  
[https://facilitarelsoftwarelibre.blogspot.com/2026/08/como-instalar-context7-mcp-en-linux.html](https://facilitarelsoftwarelibre.blogspot.com/2026/08/como-instalar-context7-mcp-en-linux.html)  

we can also use it with TokenRouter's free model.

For example:

```
Use Context7 MCP to query the official PyQt6 documentation about QTreeWidget.

Do not use only your internal knowledge.

Then tell me what main methods QTreeWidget has and which documentation you got the information from.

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

to query the documentation.

The complete flow becomes:

```
                 TokenRouter API
                     │
                     ▼
            z-ai/glm-5.3-free (free)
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

## 18. Switch back to another provider

We do not have to reconfigure anything.

We simply run:

```
/model
```

And we select the model we want.

For example:

```
1. [openai] z-ai/glm-5.3-free

2. [openai] nvidia/nemotron-3-super-120b-a12b
```

Thus we can alternate between TokenRouter and NVIDIA.

---

## 19. Check models from the terminal

If we want to investigate which models are available for our API Key, we can run:

```bash
curl -s https://api.tokenrouter.com/v1/models \
  -H "Authorization: Bearer $TOKENROUTER_API_KEY" \
  | jq -r '.data[].id'
```

To search only for free models:

```bash
curl -s https://api.tokenrouter.com/v1/models \
  -H "Authorization: Bearer $TOKENROUTER_API_KEY" \
  | jq -r '.data[].id' \
  | grep -i free
```

## But remember

These commands are used to discover models exposed by the endpoint. To determine which ones have free access, you must check the TokenRouter console and the **"free"** filter you used when creating the API Key. TokenRouter keeps that catalog in the console and updates it.

---

## 20. Test a model directly

We can also test a model without Qwen Code.

For example:

```bash
curl -s https://api.tokenrouter.com/v1/chat/completions \
  -H "Authorization: Bearer $TOKENROUTER_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "z-ai/glm-5.3-free",
    "messages": [
      {
        "role": "user",
        "content": "Responde en español. Confirma que la API de TokenRouter está funcionando."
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
"model": "z-ai/glm-5.3-free"
```

the call has worked.

---

## 21. An important detail about the `enable_thinking` parameter

We must not assume that all TokenRouter models accept exactly the same parameters.

In our test, when enabling in Qwen Code:

```
Enable thinking
```

the following was generated:

```json
"extra_body": {
    "enable_thinking": true
}
```

and the model responded with an unsupported parameter error.

That is why we leave:

```
Enable thinking
☐
```

disabled.

This demonstrates an important rule when configuring custom providers:

> The fact that an option appears in Qwen Code does not mean that all models of the provider are compatible with it.

You have to check the capabilities and parameters supported by the specific model.

---

## 22. Final result

When finished we will have Qwen Code configured like this:

```
Qwen Code 0.22.2
│
├── TokenRouter (free)
│   ├── Base URL:
│   │   https://api.tokenrouter.com/v1
│   │
│   └── Model:
│       z-ai/glm-5.3-free (or another free model)
│
└── NVIDIA
    └── nvidia/nemotron-3-super-120b-a12b
```

And we will be able to switch between them using:

```
/model
```

TokenRouter uses the **OpenAI-compatible** format, so Qwen Code can connect through **Custom Provider → OpenAI-compatible**. TokenRouter officially documents that you only need to change the Base URL and the API Key.

## SUMMARY

The configuration does not require installing a special TokenRouter SDK on Linux.

The essential process is:

```
1. Create TokenRouter account
        ↓
2. Enter the Console
        ↓
3. Go to API Keys → Create Key
        ↓
4. In Allowed Models, search "free" and select
        ↓
5. Copy the API Key (sk-...)
        ↓
6. Custom Provider in Qwen Code
        ↓
7. OpenAI-compatible
        ↓
8. https://api.tokenrouter.com/v1
        ↓
9. TokenRouter API Key
        ↓
10. Free model ID
        ↓
11. Advanced Config without enabling options
        ↓
12. Save
        ↓
13. /model
        ↓
14. Select TokenRouter
```

In this way we can use a free TokenRouter model directly from an **AI agent on Linux**, and also keep other providers configured in Qwen Code.
