---
description: "FreeLLMAPI is an artificial intelligence model router that lets you use the free tiers of different providers through a single API…"
tags:
  - appimage
  - linux
  - github
  - token
alternate: ES/Inteligencia-Artificial/FreeLMMAPI/20260918-FreeLLMAPI/FreeLLMAPI
---
# How to use FreeLLMAPI for free with OpenCode on Linux

**FreeLLMAPI** is an artificial intelligence model router that lets you use the free tiers of different providers through a single OpenAI-compatible API.

One of its advantages is that it works **locally and self-hosted**, so provider keys remain on the user's machine. In addition, it can be used with different programming agents, including **OpenCode, Codex CLI, Cline, Aider, Qwen Code** and other OpenAI-compatible clients. ([FreeLLMAPI][2])

In this tutorial we will specifically see how to configure it to use it with **OpenCode CLI on Linux**.

---

## 1. Get to know FreeLLMAPI

The first step is to visit the official page:

[FreeLLMAPI](https://freellmapi.co/)

FreeLLMAPI can be used **for free**. The router is open source and self-hosted, and using the providers' free tiers does not require paying for the router. ([FreeLLMAPI][3])

There is also an optional Premium service for those who want to keep the model catalog updated in real time.

Currently there are two Premium modalities:

* **$19 per year**
* **$49 one time, for life**

The Premium plan offers:

1. **The live catalog on every device.**
2. **New free models, quotas, and fixes as they ship.**
3. **Cancel anytime, fully self-serve.**

In other words, Premium keeps the free model catalog updated, including new models, quota changes, and fixes, while the free version uses a snapshot of the catalog with some delay. ([FreeLLMAPI][1])

**However, to follow this tutorial it is not necessary to buy Premium.**

The free version is enough to use FreeLLMAPI with providers that have free tiers available.

---

# 2. Download FreeLLMAPI for Linux

The program can be downloaded from the official GitHub repository:

[FreeLLMAPI on GitHub](https://github.com/tashfeenahmed/freellmapi)

go directly to the releases section:

[FreeLLMAPI Releases](https://github.com/tashfeenahmed/freellmapi/releases)

In the **Releases** section, you must download the version for **Linux**, which is distributed as an **AppImage** application.

For example:

```text
FreeLLMAPI-0.11.0.AppImage
```

An AppImage does not need a traditional installation through the system's package manager.

---

# 3. Give execute permissions to the AppImage

After downloading it, locate the `.AppImage` file.

In the Linux file manager:

1. Right-click on the AppImage.
2. Select **Properties**.
3. Go to the **Permissions** tab.
4. Enable the option that allows **executing the file as a program**.
5. Close the window.

Then double-click the AppImage to run it.

---

# 4. Configure FreeLLMAPI

When you open FreeLLMAPI, the program will show the necessary instructions to configure it.

The user must add the API keys of the free providers they want to use.

Once the providers are added, FreeLLMAPI can use them as sources for routing models.

FreeLLMAPI works as an intermediate layer: the program receives the request from the programming agent and directs it to one of the configured providers.

In addition, FreeLLMAPI provides an OpenAI-compatible API, so programs that allow configuring an OpenAI-compatible base URL can use it. ([FreeLLMAPI][2])

Watch the following video where all the indications on how to configure it are:

[The secret to unlocking unlimited AI tokens on Linux](https://youtu.be/jipjio0KH30?si=C3RS6KOqmO8rf9ct)

---

# 5. Configure OpenCode

FreeLLMAPI provides a tool to automatically configure different programming agents.

For OpenCode it gives us this command:

```bash
npx freellmapi setup-opencode --url http://127.0.0.1:31415
```

This command configures OpenCode to use FreeLLMAPI, follow its instructions.

The configuration uses FreeLLMAPI's local endpoint and the unified API key provided by the program. FreeLLMAPI's official documentation includes `setup-opencode` among its configurators for OpenAI-compatible agents. ([GitHub][4])

But **one very important step is still missing**.

---

# 6. Add the two lines to `.bashrc`

This was the fundamental step for OpenCode to be able to use FreeLLMAPI correctly.

The API key provided by FreeLLMAPI must be available as an environment variable for programs run from the terminal.

To do this you must edit the file:

```text
~/.bashrc
```

## For non-advanced users: use Gedit

Open a terminal and type (have Gedit installed. You can also use another text editor):

```bash
gedit ~/.bashrc
```

At the end of the file add the following two lines (the first is for the comment, so there are three):

```bash
# FreeLLMAPI configuration for OpenCode
export FREELLMAPI_API_KEY='TU_CLAVE_API_DE_FREELLMAPI'
export OPENCODE_CONFIG="$HOME/.config/opencode/opencode.json"
```

Replace:

```text
TU_CLAVE_API_DE_FREELLMAPI
```

with the API key provided by FreeLLMAPI.

For example:

```bash
# FreeLLMAPI configuration for OpenCode
export FREELLMAPI_API_KEY='freellmapi-XXXXXXXXXXXXXXXX'
export OPENCODE_CONFIG="$HOME/.config/opencode/opencode.json"
```

Save the file and close it.

### For advanced users: use Nano

If you prefer to work from the terminal:

```bash
nano ~/.bashrc
```

Add exactly the same lines. Then save the file and exit Nano.

---

# 7. Why are these two lines important?

The configuration that FreeLLMAPI generates for OpenCode uses the environment variable:

```text
FREELLMAPI_API_KEY
```

to provide OpenCode with the key needed to communicate with the local router.

That is why, even if FreeLLMAPI is correctly installed and the providers are configured, **it is necessary for this variable to be available in the environment where OpenCode runs**.

The second line:

```bash
export OPENCODE_CONFIG="$HOME/.config/opencode/opencode.json"
```

explicitly tells OpenCode which configuration file to use.

That way, the configuration is available every time a new terminal is opened.

> **Important:** never publish your API key. If you are recording a video or taking a screenshot, be especially careful that the key does not appear.

If you run:

```bash
echo "$FREELLMAPI_API_KEY"
```

the terminal will show the configured API key.

**You must not show that key to other people**, for example in a video, screenshot, or publication on the Internet.

---

# 8. Close and reopen the terminal

After modifying `.bashrc`, close the terminal and open a new one.

This makes Linux reload the environment variables defined in `.bashrc`.

From that moment on, programs run from that terminal will be able to use:

```text
FREELLMAPI_API_KEY
```

---

# 9. Important: FreeLLMAPI must be running

There is something worth understanding about FreeLLMAPI.

The AppImage is not simply an application that is configured once and keeps working independently.

**FreeLLMAPI must be running for other programs to be able to use its local API.**

On Linux, when you double-click the AppImage, FreeLLMAPI may first appear in the **system tray** as a router.

In that state the program is working as a local router.

If you double-click the AppImage again, FreeLLMAPI's main interface can open.

Therefore, the order of use is:

1. Run FreeLLMAPI.
2. Check that the router is working in the system tray.
3. Then open OpenCode.
4. OpenCode will use the local API provided by FreeLLMAPI.

**Note**: This behavior may change in new versions

This is important because **OpenCode does not communicate directly with each provider**. OpenCode communicates with FreeLLMAPI, and FreeLLMAPI routes to the configured providers.

---

# 10. Open OpenCode

Once FreeLLMAPI is running and the environment variables have been added to `.bashrc`, you can open OpenCode:

```bash
opencode
```

Inside OpenCode you can use:

```text
/models
```

to open the model selector.

In the list the provider will appear:

```text
FreeLLMAPI
```

Select:

```text
Auto
```

FreeLLMAPI will then be responsible for selecting the available model according to its catalog and the configured providers.

---

# 11. Start programming with OpenCode

Once selected:

```text
FreeLLMAPI → Auto
```

you can start working normally with OpenCode.

For example, you can enter a project:

```bash
cd ~/mi-proyecto
```

and run:

```bash
opencode
```

After selecting **FreeLLMAPI → Auto**, OpenCode will use the local router to make requests to the available models.

The advantage of this configuration is that the user can change or add providers in FreeLLMAPI without having to configure each provider individually inside OpenCode.

---

# 12. Can FreeLLMAPI be used with other agents?

Yes.

Although this tutorial is dedicated to **OpenCode**, FreeLLMAPI is not limited to this program.

The official documentation includes configurators for other agents such as:

* Claude Code
* Codex CLI
* Cline
* Continue
* Aider
* OpenCode
* Goose
* Qwen Code
* Roo Code
* Kilo
* Crush
* Hermes Agent
* and others.

([GitHub][4])

The fundamental idea is the same: FreeLLMAPI provides an OpenAI-compatible endpoint that can be used by different tools.

Therefore, once the variable is correctly configured:

```bash
FREELLMAPI_API_KEY
```

other agents that can use FreeLLMAPI's API can also be configured to work with it.

---

## Configuration summary

The complete procedure is:

### 1. Download FreeLLMAPI

From:

[FreeLLMAPI GitHub Releases](https://github.com/tashfeenahmed/freellmapi/releases)

### 2. Give execute permissions

Right-click the AppImage → **Properties → Permissions → allow executing as a program**.

### 3. Run FreeLLMAPI

Open the AppImage and follow the program's instructions.

### 4. Add the provider keys

Configure the free providers you want to use.

### 5. Configure OpenCode

```bash
npx freellmapi setup-opencode --url http://127.0.0.1:31415
```

### 6. Edit `.bashrc`

```bash
gedit ~/.bashrc
```

And add:

```bash
# FreeLLMAPI configuration for OpenCode
export FREELLMAPI_API_KEY='TU_CLAVE_API_DE_FREELLMAPI'
export OPENCODE_CONFIG="$HOME/.config/opencode/opencode.json"
```

### 7. Close and reopen the terminal

### 8. Run FreeLLMAPI first

It must be working in the system tray.

### 9. Run OpenCode

```bash
opencode
```

### 10. Inside OpenCode

Run:

```text
/models
```

and select:

```text
FreeLLMAPI → Auto
```

And that's it!

From that moment on, OpenCode will be able to use FreeLLMAPI as its model provider and FreeLLMAPI will be responsible for routing requests to the free providers that have been configured.

---

[1]: https://freellmapi.co/es/pricing "FreeLLMAPI pricing: free router, Premium $19/year"
[2]: https://freellmapi.co/faq "FreeLLMAPI FAQ — free LLM API questions answered"
[3]: https://freellmapi.co/ "Free LLM API — every free model behind one key | FreeLLMAPI"
[4]: https://github.com/tashfeenahmed/freellmapi/blob/main/README.md "freellmapi/README.md at main · tashfeenahmed/freellmapi · GitHub"
