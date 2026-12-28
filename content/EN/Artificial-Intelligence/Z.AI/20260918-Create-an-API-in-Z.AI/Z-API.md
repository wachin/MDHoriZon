---
description: "To create an API key in Zhipu AI (Z.AI), you must register on its official platform and generate the access token from the key administration section…"
tags:
  - zhipu
  - api
  - artificial intelligence
alternate: ES/Inteligencia-Artificial/Z.AI/20260918-Crear-una-Api-en-Z.AI/Z-API
---
# How to create an API in Zhipu Z.AI

They have some free models:

[https://docs.z.ai/guides/overview/pricing](https://docs.z.ai/guides/overview/pricing)

![](images/Z.AI-API-gratis.webp)

To create an API key in **Zhipu AI (Z.AI)**, you must register on its official platform and generate the access token from the key administration section

Steps to create and get your API Key

-   **Register or sign in:**
    -   Go to the [Z.AI Platform](https://z.ai/model-api)
    -   Create an account or sign in with your email, Google, or GitHub.

-   **Go to key management:**
    -   Click on your profile or look in the settings menu for the **API Keys** section or key administration.

 [https://z.ai/manage-apikey/apikey-list](https://z.ai/manage-apikey/apikey-list)

-   **Create the API key:**
    -   Click the button to **Create a new API Key** (or _Create API Key_).
    -   Assign a unique name to identify your key.
    -   Save or copy the generated token immediately in a safe place, since it will not be shown in full again.

## Add the API to .bashrc on Linux

If you already have the **Z.AI** API key, you must save it as an environment variable in `~/.bashrc`.

### 1. Open your `.bashrc`

Run:

```bash
gedit ~/.bashrc
```

**Note**: If you are an advanced Linux user you can use nano.

At the end of the file add:

```bash
export ZAI_API_KEY="TU_API_KEY_AQUI"
```

For example, if your key were `abc123...`, it would be:

```bash
export ZAI_API_KEY="abc123..."
```

**Do not put `TU_API_KEY_AQUI` literally; replace it with your real key.**

### 2. Save the file

In `nano`:

* `Ctrl + O` → save
* `Enter` → confirm
* `Ctrl + X` → exit

### 3. Make Bash reload `.bashrc`

Run:

```bash
source ~/.bashrc
```

### 4. Check that the variable exists

You can check it with:

```bash
echo "$ZAI_API_KEY"
```

It should show your key.

⚠️ **But do not publish or share the output of that command**, because you would be showing your API Key.

### A safer way to check it

You can check only that it is set:

```bash
if [ -n "$ZAI_API_KEY" ]; then
    echo "ZAI_API_KEY está configurada"
else
    echo "ZAI_API_KEY NO está configurada"
fi
```

### If you are going to use it with OpenCode

If your goal is to configure **OpenCode to use Z.AI**, there is an important detail: `ZAI_API_KEY` is the name of the variable you must use if the OpenCode/provider configuration you are following expects that variable. The specific provider and model configuration is independent of saving the key in `.bashrc`.

And a recommendation: **do not put the API Key directly inside `opencode.json` if you can use an environment variable**. That way you can share your configuration without accidentally revealing the key.


## Queries

[Z.ai (+2) - Z.ai API Platform — Start building with GLM-5.3. Related results](https://z.ai/model-api)

[Z.ai (+3) - Quick start - Overview - Z.AI docs. Related results](https://docs.z.ai/guides/overview/quick-start)
