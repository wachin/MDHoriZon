---
description: "It is possible to turn an Android phone into a small artificial intelligence development environment using Termux, OpenCode, and FreeLLMAPI App."
tags:
  - opencode
  - termux
  - android
  - freellmapi
alternate: ES/Inteligencia-Artificial/opencode/20260927-OpenCode-en-Android_Termux_con-FreeLLMAPI-App/opencode-android-freellmapi
---
# How to configure OpenCode on Android/Termux with FreeLLMAPI App

![](images/Portada.webp)

It is possible to turn an Android phone into a small artificial intelligence development environment using **Termux**, **OpenCode**, and **FreeLLMAPI App**.

One of the advantages of this combination is that OpenCode can work directly from the phone, while FreeLLMAPI App works as an OpenAI-compatible API server within the Wi-Fi network. This way, OpenCode can send its requests to FreeLLMAPI, and FreeLLMAPI routes the requests to the available models.

This procedure makes it possible to use OpenCode on Android without needing to install the artificial intelligence models directly on the phone.

---

## 1. What will be achieved?

The final configuration will have roughly this structure:

```text
┌───────────────────────────────┐
│           Android             │
│                               │
│  ┌─────────────┐              │
│  │   Termux    │              │
│  │             │              │
│  │   OpenCode  │              │
│  └──────┬──────┘              │
│         │                     │
│         │ HTTP / API          │
│         ▼                     │
│  ┌──────────────────┐         │
│  │  FreeLLMAPI App  │         │
│  │                  │         │
│  │   LAN Server     │         │
│  │   :3001/v1       │         │
│  └────────┬─────────┘         │
│           │                   │
└───────────┼───────────────────┘
            │
            ▼
      FreeLLMAPI Router
            │
       ┌────┴────┐
       ▼         ▼
    Model A     Model B
```

FreeLLMAPI App can expose an OpenAI-compatible API on the phone's Wi-Fi network. Its documentation indicates that OpenAI-compatible clients can use the `/v1` endpoint and the unified key provided by the application.

---

# 2. Requirements

You need:

* An Android phone.
* Termux.
* OpenCode.
* FreeLLMAPI App.
* A FreeLLMAPI account/subscription that allows using the LAN server.
* An Internet connection.
* An active Wi-Fi connection.

### Applications

**FreeLLMAPI App**

[FreeLLMAPI on Google Play](https://play.google.com/store/apps/details?id=co.freellmapi.app&utm_source=chatgpt.com)

**OpenCode**

[OpenCode official documentation](https://opencode.ai/docs/?utm_source=chatgpt.com)

**Termux**

For this tutorial it is recommended to use a current version of Termux, for example the one distributed through F-Droid.

---

# 3. Install Termux

After installing Termux, it is recommended to update the packages:

```bash
pkg update
pkg upgrade
```

Then you can install the basic tools:

```bash
pkg install git nodejs
```

Check the versions:

```bash
node --version
npm --version
git --version
```

There is no need to install an additional FreeLLMAPI server inside Termux.

This is important.

**FreeLLMAPI App for Android can already work as a LAN API server.**

---

# 4. Install OpenCode

OpenCode can be installed through npm.

For example:

```bash
npm install -g opencode-ai
```

Then check the installation:

```bash
opencode --version
```

If the command shows the installed version, OpenCode is ready to be configured.

---

# 5. Enable FreeLLMAPI's LAN server

Open **FreeLLMAPI App** on Android.

Inside the application, look for the option corresponding to the LAN server.

Enable:

```text
LAN Server
```

or an equivalent option:

```text
Serving on Wi-Fi
```

The application will show an address similar to:

```text
http://192.168.1.62:3001/v1
```

The address will be different on each phone and on each network.

For example:

```text
http://192.168.1.62:3001/v1
```

The part:

```text
192.168.1.62
```

is the phone's private IP address within the Wi-Fi network.

The port:

```text
3001
```

is the port used by FreeLLMAPI's LAN server.

And:

```text
/v1
```

corresponds to the OpenAI-compatible API.

The application currently advertises precisely the possibility of turning the phone into an API server accessible over Wi-Fi.

---

# 6. Obtain the Unified API Key

In FreeLLMAPI's server section, a:

```text
Unified API Key
```

will appear.

This key is needed so OpenCode can authenticate.

### Important

The API key is private.

It must not be published:

* in articles;
* on GitHub;
* in screenshots;
* in videos;
* in Telegram groups;
* or inside configuration files that are going to be shared.

In this tutorial we will use:

```text
TU_UNIFIED_API_KEY
```

as an example.

That text must never be copied literally as a key.

---

# 7. Check that the server works

Before configuring OpenCode, it is a good idea to check that Termux can communicate with FreeLLMAPI.

For example:

```bash
curl http://192.168.1.62:3001/v1/models
```

Naturally, you must replace:

```text
192.168.1.62
```

with the IP address shown by FreeLLMAPI.

If the server requires authentication, you can perform the query using the Unified API Key:

```bash
curl \
  -H "Authorization: Bearer TU_UNIFIED_API_KEY" \
  http://192.168.1.62:3001/v1/models
```

If everything works correctly, FreeLLMAPI will return information about the available models.

Among them, a special model may appear:

```text
auto
```

This model is especially interesting for OpenCode.

---

# 8. What does the `auto` model mean?

FreeLLMAPI has an automatic routing system.

Instead of forcing the user to manually choose a specific model, you can use:

```text
auto
```

This way, FreeLLMAPI decides which available model to use.

The application's current description indicates that automatic mode can evaluate models according to their capability and the pressure on the available usage limits.

Therefore, the configuration can look like this:

```text
OpenCode
   ↓
FreeLLMAPI Auto
   ↓
FreeLLMAPI Router
   ↓
Available model
```

This is especially practical when using OpenCode as a programming agent.

---

# 9. Register the API Key in OpenCode

Start OpenCode:

```bash
opencode
```

Inside OpenCode, run:

```text
/connect
```

OpenCode will show the screen to add a credential.

Look for an option similar to:

```text
Other
```

or a custom provider.

When it asks for the provider identifier, use:

```text
freellmapi
```

Then enter the:

```text
Unified API Key
```

from FreeLLMAPI.

OpenCode saves the credentials entered through `/connect` in:

```text
~/.local/share/opencode/auth.json
```

That is why there is no need to write the API Key directly inside OpenCode's configuration file.

---

# 10. Check the credential

Close OpenCode if it is still open and run:

```bash
opencode auth list
```

An entry corresponding to:

```text
freellmapi api
```

should appear.

This means that OpenCode has the credential stored.

---

# 11. Configure OpenCode

Now you need to tell OpenCode where the FreeLLMAPI server is.

Create or edit:

```text
~/.config/opencode/opencode.jsonc
```

A simple configuration is:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "provider": {
    "freellmapi": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "FreeLLMAPI",
      "options": {
        "baseURL": "http://192.168.1.62:3001/v1"
      },
      "models": {
        "auto": {
          "name": "FreeLLMAPI Auto"
        }
      }
    }
  }
}
```

### Pay attention to the IP address

The address:

```text
192.168.1.62
```

is only an example.

It must be replaced with the address that appears in FreeLLMAPI App.

For example, if the application shows:

```text
http://192.168.1.45:3001/v1
```

the configuration must use:

```json
"baseURL": "http://192.168.1.45:3001/v1"
```

---

# 12. Why is `@ai-sdk/openai-compatible` used?

FreeLLMAPI provides an API compatible with the format used by OpenAI.

OpenCode lets you configure custom providers through:

```text
@ai-sdk/openai-compatible
```

and specify a custom URL through:

```text
baseURL
```

OpenCode's official documentation uses precisely this mechanism to configure OpenAI-compatible services.

In our case:

```json
"npm": "@ai-sdk/openai-compatible"
```

tells OpenCode how to communicate with the API.

While:

```json
"baseURL": "http://192.168.1.62:3001/v1"
```

tells it where to find it.

---

# 13. Why is only `auto` configured?

The configuration could contain many models.

However, if you want to let FreeLLMAPI automatically decide which one to use, you only need to declare:

```json
"models": {
  "auto": {
    "name": "FreeLLMAPI Auto"
  }
}
```

Thus, OpenCode will see a model called:

```text
FreeLLMAPI Auto
```

and requests will be sent to:

```text
freellmapi/auto
```

FreeLLMAPI will then be responsible for routing.

---

# 14. Start OpenCode

From a project directory:

```bash
cd ~/mi-proyecto
```

start:

```bash
opencode
```

Then you can open the model selector:

```text
/models
```

and select:

```text
FreeLLMAPI Auto
```

The OpenCode interface will show the selected provider and model.

OpenCode's documentation confirms that models configured through custom providers appear in the `/models` selector.

---

# 15. Run a test

Once selected:

```text
FreeLLMAPI Auto
```

you can ask a simple question:

```text
Analyze this project and tell me what files it contains and what each one is for.
```

You can also test with a programming task:

```text
Review this project and tell me if you find obvious errors in the code.
Do not modify any file yet.
```

If OpenCode responds correctly, the configuration is working.

---

# 16. Complete communication diagram

The final architecture looks like this:

```text
                    INTERNET
                       │
                       ▼
             ┌──────────────────┐
             │ FreeLLMAPI       │
             │ Router           │
             └────────┬─────────┘
                      │
             ┌────────┴─────────┐
             │                  │
             ▼                  ▼
          Model A           Model B
             │                  │
             └────────┬─────────┘
                      │
                      │
              ┌───────▼────────┐
              │ Android        │
              │                │
              │ FreeLLMAPI App │
              │ LAN Server     │
              │ :3001/v1       │
              └───────┬────────┘
                      │
                      │ HTTP
                      │
              ┌───────▼────────┐
              │ Termux         │
              │                │
              │ OpenCode       │
              └────────────────┘
```

The important thing to understand is that **OpenCode is not running the AI model on the phone**.

OpenCode works as a programming agent.

FreeLLMAPI works as an intermediary and router.

The models run on the corresponding AI services.

---

# 17. Advantage of using `auto`

A traditional configuration could be:

```text
OpenCode
   ↓
Qwen
```

or:

```text
OpenCode
   ↓
GPT
```

With FreeLLMAPI Auto:

```text
OpenCode
   ↓
FreeLLMAPI Auto
   ↓
FreeLLMAPI decides
   ↓
Available model
```

This lets you keep OpenCode's configuration relatively simple even when the available models change.

In addition, the application lets you work with a catalog that can change over time. The current Google Play listing describes Auto mode and FreeLLMAPI's model catalog.

---

# 18. There is no need to install another FreeLLMAPI server

One possible confusion is thinking that you have to install FreeLLMAPI twice:

```text
Android FreeLLMAPI
+
FreeLLMAPI inside Termux
```

This **is not necessary** for this configuration.

The Android application already provides the LAN server.

Therefore:

```text
FreeLLMAPI App
      +
    Termux
      +
   OpenCode
```

is enough.

The server runs inside FreeLLMAPI App and OpenCode connects to it through the local IP address.

---

# 19. Troubleshooting

## OpenCode does not find FreeLLMAPI

Check that FreeLLMAPI App has enabled:

```text
LAN Server
```

Then check the IP address.

For example:

```text
http://192.168.1.62:3001/v1
```

You can also check from Termux:

```bash
curl http://192.168.1.62:3001/v1/models
```

---

## "Invalid API key" appears

This usually means the key is not being sent correctly.

Check:

```bash
opencode auth list
```

There must be:

```text
freellmapi api
```

If it does not exist, run again:

```text
/connect
```

and register the credential again.

---

## OpenCode does not show FreeLLMAPI Auto

Check:

```text
~/.config/opencode/opencode.jsonc
```

The configuration must contain a provider whose identifier is:

```text
freellmapi
```

and the model:

```text
auto
```

You also need to check that the identifier used in `/connect` is exactly the same:

```text
freellmapi
```

OpenCode specifically recommends checking that the ID used during `/connect` matches the configured provider ID.

---

## The IP address changed

This can happen when the phone connects to another Wi-Fi network or when the router assigns a new address.

For example, before:

```text
192.168.1.62
```

and later:

```text
192.168.1.80
```

In that case you only need to update:

```json
"baseURL": "http://192.168.1.80:3001/v1"
```

---

# 20. Security

The address:

```text
192.168.x.x
```

is a private address on the local network.

Even so, the Unified API Key must be treated like a password.

It is not recommended to:

* publish it on GitHub;
* include it in screenshots;
* put it directly in a repository;
* share it publicly;
* or unnecessarily open port 3001 to the Internet.

For this configuration, it is normal for OpenCode and FreeLLMAPI to communicate within the same local network.

---

# 21. Command summary

Once everything is installed, the basic procedure comes down to:

### Update Termux

```bash
pkg update
pkg upgrade
```

### Install tools

```bash
pkg install git nodejs
```

### Install OpenCode

```bash
npm install -g opencode-ai
```

### Check OpenCode

```bash
opencode --version
```

### Register FreeLLMAPI

Inside OpenCode:

```text
/connect
```

Provider:

```text
freellmapi
```

Then enter the Unified API Key.

### Check credentials

```bash
opencode auth list
```

### Configure OpenCode

File:

```text
~/.config/opencode/opencode.jsonc
```

Configuration:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "provider": {
    "freellmapi": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "FreeLLMAPI",
      "options": {
        "baseURL": "http://IP_DEL_TELEFONO:3001/v1"
      },
      "models": {
        "auto": {
          "name": "FreeLLMAPI Auto"
        }
      }
    }
  }
}
```

Finally:

```bash
opencode
```

and select:

```text
FreeLLMAPI Auto
```

---

# 22. Final result

With this configuration it is possible to have a programming environment based entirely on Android:

```text
Android
│
├── Termux
│   └── OpenCode
│
└── FreeLLMAPI App
    └── LAN API Server
        └── FreeLLMAPI Auto
            └── AI models
```

The phone thus becomes a small portable environment for working with programming agents.

One of the most interesting features of this system is that OpenCode does not need to know all the models that exist behind FreeLLMAPI. OpenCode only needs to know one provider:

```text
FreeLLMAPI
```

and one model:

```text
auto
```

The work of selecting and routing to the available models is left in FreeLLMAPI's hands.

---

## References

* [FreeLLMAPI on Google Play](https://play.google.com/store/apps/details?id=co.freellmapi.app)
* [FreeLLMAPI on GitHub](https://github.com/tashfeenahmed/freellmapi)
* [OpenCode documentation — Providers](https://opencode.ai/docs/providers/)
* [FreeLLMAPI documentation — Clients & Coding Agents](https://github.com/tashfeenahmed/freellmapi/blob/main/docs/en/clients/01-agent-clients.md)
