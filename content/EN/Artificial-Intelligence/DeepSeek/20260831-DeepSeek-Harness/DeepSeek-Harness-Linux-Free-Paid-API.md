---
description: "Important note about the command If you type and \"Distributed Shell / Dancer's shell\" appears, it is not DeepSeek Harness."
tags:
  - deepseek harness
  - deepseek
  - linux
  - debian
  - ubuntu
alternate: ES/Inteligencia-Artificial/DeepSeek/20260831-DeepSeek-Harness/DeepSeek-Harness-en-Linux,-API-gratis-y-de-pago
---
# Manual: Install DeepSeek Harness on Linux (Debian/Ubuntu) and configure free and paid models

![](images/Designer.webp)

> **Important note about the `dsh` command**
>
> If you type `dsh --version` and *"Distributed Shell / Dancer's shell"* appears, **it is not DeepSeek Harness**. There is an old Linux program with that name. On Debian/Ubuntu, `sudo apt install dsh` installs that other program, not ours.
>
> DeepSeek Harness (dsh) **is not installed with `apt`**. It is installed by cloning its repository and running it with `pnpm`. The correct way to check the version is:
>
> ```bash
> pnpm run dsh --version
> ```
>
> which will show something like `0.2.2-rc.3`.

---

## What is DeepSeek Harness and what is it for

**DeepSeek Harness** is an AI application that acts as a **programming agent**. It runs on your computer and opens a web page in the browser. On that page you write what you want to do and the AI does it for you, asking for permission before touching files or running commands.

You can connect **several AI providers at the same time** and switch from one to another from the interface without restarting anything:

```
DeepSeek Harness (dsh)
├── DeepSeek (native, paid API)
│   └── deepseek-v4-flash / deepseek-v4-pro
├── TokenRouter (free)
│   └── z-ai/glm-5.3-free
└── NVIDIA (free)
    └── nvidia/nemotron-3-super-120b-a12b
```

---

## Complicated words explained

- **Repository:** project folder saved on GitHub that you can copy to your computer.
- **Clone:** copy a repository with `git clone`.
- **Terminal:** the window where you type commands.
- **Dependencies:** auxiliary programs that the project needs. They are downloaded with `pnpm install`.
- **Compile / build:** translate the source code into something the computer can run. It is done with `pnpm run build`.
- **API:** a door through which one program communicates with another. **API key** is the key, a secret code.
- **Provider:** service that gives you access to AI models (DeepSeek, NVIDIA, TokenRouter).
- **Model:** the specific AI "brain" you use.
- **Workspace:** the folder on your computer that the agent can work on.
- **Token (in the URL):** temporary password added to the web address.
- **Port:** number that identifies a program on your computer. dsh uses `3080`.
- **`~` (tilde):** "my home folder" (e.g. `/home/wachin`). `~/.dsh` is `/home/wachin/.dsh`.
- **`.bashrc`:** hidden file that is read every time you open the terminal. It is used to configure permanent things.
- **Environment variable:** value that the system stores and that programs read (e.g. `DEEPSEEK_API_KEY`).
- **YAML:** configuration file format, easy to read.

---

## 1. Requirements

### Node.js 24.9 or higher (mandatory)

> **Warning:** since late 2026, DeepSeek Harness requires **Node.js 24.9.0 or higher**. With Node 22 the build fails with a `SIGKILL` error. If you already had Node 22, you need to update.

Install Node from NodeSource:

```bash
sudo apt update
sudo apt-get install -y curl
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt-get install -y nodejs
```

Check the version (**it must be 24.9 or higher**):

```bash
node --version
```

### npm (comes with Node)

`npm` is installed automatically along with Node.js. There is no need to install it separately. Check it with:

```bash
npm --version
```

> **Note about npm permissions:** if when installing global packages (`npm install -g ...`) an `EACCES: permission directed` error appears, do not modify the permissions of `/usr/lib`. Instead, configure global installs in your HOME:
>
> ```bash
> mkdir -p ~/.local/npm
> npm config set prefix ~/.local/npm
> echo 'export PATH="$HOME/.local/npm/bin:$PATH"' >> ~/.bashrc
> source ~/.bashrc
> ```

### pnpm

It is a dependency manager. If you do not have it, install it via npm:

```bash
sudo npm install -g pnpm
```

### git

```bash
sudo apt install -y git
```

> **Watch out:** the `dsh` package in `apt` **is not DeepSeek Harness**. It is an old Linux program called *Distributed Shell*. If you install it by mistake, nothing happens, but it is not useful for what we want. To uninstall it if you installed it unintentionally:
>
> ```bash
> sudo apt remove dsh libdshconfig1
> ```

---

## 2. Clone and install (only once)

```bash
git clone https://github.com/deepseek-ai/deepseek-harness.git
cd deepseek-harness
pnpm install
pnpm run build
```

`pnpm install` downloads dependencies and `pnpm run build` compiles. The first build takes between 5 and 20 minutes depending on the computer.

### ⚠️ If your computer has only 8 GB of RAM

The default build launches **4 workers in parallel** and can consume ~7.5 GB of RAM. With 8 GB total, the operating system kills the compilation process with a `SIGKILL` error at the `host aggregate check` step.

The solution is to **build serially** with `DSH_GATE_CONCURRENCY=1`, which reduces consumption to ~6.3 GB:

```bash
DSH_GATE_CONCURRENCY=1 pnpm run build
```

If you want it to be permanent (recommended if you have 8 GB or less), add it to your `~/.bashrc`:

```bash
echo 'export DSH_GATE_CONCURRENCY=1' >> ~/.bashrc
source ~/.bashrc
```

With that variable in `~/.bashrc`, you can now run `pnpm run build` normally and it will always build serially.

> **Note:** on an 8 GB machine, the serial build takes **about the same or even less** than the parallel one. When RAM is short, parallelism only makes the kernel spend its time reclaiming pages, so nothing is gained.

### If you have 16 GB of RAM or more

You can leave the default build (parallel). It will be faster and will not fail.

---

## 3. Open DeepSeek Harness (each time)

```bash
cd ~/Dev3/deepseek-harness
pnpm dsh web
```

When running it, the terminal will show:

```
dsh web: http://127.0.0.1:3080/?token=lRn0K8364K86kkViiR4Sf_rP5OQp0NWNInNKxXx1Tnw
dsh web: opening the default browser; pass --no-open to disable
```

and the browser will open automatically at that address.

### Important details

- The URL carries an **access token** (the long string). It is a temporary password.
- If you close the tab, copy the full URL (with the token) from the terminal to get back in.
- The server runs in the terminal: to close it, press `Ctrl + C`.
- **There is no need to rebuild after restarting the computer.** It is only built when updating the repository.
- If you do not want the browser to open (for example, over SSH): `pnpm dsh web --no-open`

### Check the dsh version

```bash
pnpm run dsh --version
```

It shows something like `0.2.2-rc.3`.

> **Do not use `dsh --version` by itself.** If you have the apt `dsh` installed, that command shows *"Distributed Shell"*, which is not our program. To have a shortcut, add at the end of `~/.bashrc`:
>
> ```bash
> alias dsh="pnpm --dir ~/Dev3/deepseek-harness run dsh"
> ```
>
> Save, open a new terminal, and now you can type `dsh web` from any folder.

---

## 4. First time: choose the workspace

The first time the application opens, you must choose the **workspace**: the project folder that the agent will be able to work on.

1. Click **Choose workspace**.
2. Navigate to your project folder.
3. Confirm.

The agent will only be able to read and modify files inside that folder. It is a security measure.

---

## 5. Configure DeepSeek (native provider)

DeepSeek does not require special configuration: it is enough for the `DEEPSEEK_API_KEY` variable to exist in the terminal from which you launch `dsh web`.

Add it to `~/.bashrc`:

```bash
export DEEPSEEK_API_KEY="sk-XXXXXXXXXXXXXXXXXXXX"
```

Save, close the terminal, open another.

> **Do not publish this key.** Do not upload it to GitHub, do not put it in screenshots, and do not send it to anyone. If someone obtains it, they can spend your money.

When you open the interface you will see DeepSeek models in the selector:

- `deepseek-v4-flash`
- `deepseek-v4-pro`
- `deepseek-v4-flash-vision-exp` (experimental, with vision)

### Alternative: save the key from the interface

You can also do it without touching `.bashrc`: **Settings → Models**, **DeepSeek** card, paste the key, and save. It is stored in `~/.dsh/.credentials.yaml` (the interface only shows a censored version).

---

## 6. Configure TokenRouter (free, OpenAI-compatible)

```
Base URL: https://api.tokenrouter.com/v1
Model:    z-ai/glm-5.3-free
```

In the interface:

1. **Settings → Models**.
2. **Add a custom provider**.
3. Fill in:

| Field | Value |
|---|---|
| Provider ID | `tokenrouter` |
| Display name | TokenRouter |
| Base URL | `https://api.tokenrouter.com/v1` |
| API protocol | OpenAI-compatible |
| API key | your `sk-...` key |
| Models | `z-ai/glm-5.3-free` |

4. Optional: click **Fetch available models** so the interface queries the list of available models.
5. Save.

---

## 7. Configure NVIDIA (free, OpenAI-compatible)

```
Base URL: https://integrate.api.nvidia.com/v1
Model:    nvidia/nemotron-3-super-120b-a12b
```

1. **Settings → Models → Add a custom provider**.
2. Fill in:

| Field | Value |
|---|---|
| Provider ID | `nvidia` |
| Display name | NVIDIA |
| Base URL | `https://integrate.api.nvidia.com/v1` |
| API protocol | OpenAI-compatible |
| API key | your `nvapi-...` key |
| Models | `nvidia/nemotron-3-super-120b-a12b` |

3. **Fetch available models** also works here (it returns a huge list: `deepseek`, `nemotron`, `qwen`, `glm`, etc.).
4. Save.

---

## 8. Choose a model and start using the agent

All configured models appear in the interface's **model selector** (at the bottom, near where you type).

Select one and write your first task. A safe test without modifying anything:

```
List the files in the current directory and tell me their names.
Do not modify, create, or delete any file.
```

If the agent asks for permission to run tools, the interface shows an approval box: allow once, always in this session, or deny.

```
API (DeepSeek / TokenRouter / NVIDIA)
          ↓
   Selected model
          ↓
   DeepSeek Harness (web)
          ↓
   Tools (shell, files, ...)
          ↓
        Linux
```

---

## 9. Switch model or provider

There is no need to reconfigure anything:

1. Open the model selector.
2. Choose another one (even from another provider).

Changes apply on the next request, without restarting the server.

If you delete a provider that was the default model, the interface will show **Select model** and block input until you choose another.

---

## 10. Where your data is saved (and why to make a backup)

Everything is in `~/.dsh/` (hidden folder in your HOME):

| File / folder | Content |
|---|---|
| `settings.yaml` | Preferences (language, onboarding, compatibility) |
| `.credentials.yaml` | API keys saved from the interface |
| `sessions/` | Full history of conversations and actions |

- **`settings.yaml`**: preferences panel. If you delete it, dsh returns to the initial state (you do not lose conversations).
- **`.credentials.yaml`**: safe of keys in plain text. **Do not share it.**
- **`sessions/`**: the most valuable folder. It contains all your history. It is preserved between restarts.

### Why make a backup before updating

The project is in **developer preview** and its README warns in uppercase:

> *"THERE WILL BE COMPATIBILITY-BREAKING CHANGES."*

Updates can change the format of sessions. A file that the old version wrote in one way, the new one may expect another way. If you update without a copy, you can lose or corrupt your sessions.

Make the copy **before** updating:

```bash
cp -r ~/.dsh ~/.dsh-backup-$(date +%Y%m%d)
```

- `cp` = copy
- `-r` = recursive (also copies what is inside)
- `~/.dsh` = original
- `~/.dsh-backup-AAAAAMMDD` = copy with date (so you keep several if you update several times)

If something goes wrong:

```bash
rm -rf ~/.dsh
mv ~/.dsh-backup-YYYYMMDD ~/.dsh
```

---

## 11. Update in the future (correct flow)

```bash
# 1. Backup BEFORE anything else
cp -r ~/.dsh ~/.dsh-backup-$(date +%Y%m%d)

# 2. Update the code
cd ~/Dev3/deepseek-harness
git pull
pnpm install --frozen-lockfile

# 3. Clean and build
pnpm run clean
pnpm run build        # will use DSH_GATE_CONCURRENCY=1 if you put it in ~/.bashrc

# 4. Start
pnpm dsh web
```

**Why is `pnpm run clean` necessary?**

When building, cache files (`.tsbuildinfo` and `lib/` folders) are generated that say "this is already compiled". When updating the code, those files become **out of sync** and the compiler fails with:

```
[MISSING_EXPORT] "..." is not exported by ...
```

`pnpm run clean` deletes those old files and forces everything to be recompiled from scratch. If it still fails after `clean`, do a full cleanup:

```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm run build
```

### pnpm "Update available" notice

When running `pnpm install`, pnpm may show:

```
Update available! 11.28.5 → 12.21.0.
```

**There is no need to update pnpm.** The project pins its version in `package.json` (`"packageManager": "pnpm@..."`) and pnpm automatically uses it inside the repository. The notice can be ignored.

---

## 12. Troubleshooting

### `SIGKILL` during the build (8 GB machines)

The `host aggregate check` step fails with `signal SIGKILL`. It is a lack of RAM. Solution:

```bash
pnpm run clean
DSH_GATE_CONCURRENCY=1 pnpm run build
```

And add `export DSH_GATE_CONCURRENCY=1` to `~/.bashrc` so it is permanent.

### `Unsupported engine: wanted: {"node":">=24.9.0"}` when installing

You have a version of Node that is too old. Update to Node 24 (section 1) and build again.

### `MISSING_EXPORT` when rebuilding after `git pull`

It is the typical error when updating. Solution:

```bash
pnpm run clean
pnpm install --frozen-lockfile
pnpm run build
```

If it still fails, full cleanup (`rm -rf node_modules pnpm-lock.yaml && pnpm install && pnpm run build`).

### `pnpm dsh web` does not open the browser after building

If you just built (`pnpm run clean && pnpm run build`) and you run `pnpm dsh web` in the same terminal but it does not open the browser, **close that terminal and open a new one**. The build can alter environment variables or the terminal's internal state.

### The `dsh --version` command shows "Distributed Shell"

It is not an error: you have the apt `dsh` installed. Use `pnpm run dsh --version` inside the repo, or configure the alias from section 3.

### `MISSING_CREDENTIAL`

The provider is configured but it cannot find the key. Save it from **Settings → Models** or export the environment variable in the terminal where you launch `dsh web`.

### `UNKNOWN_MODEL`

The selected model is no longer in the configuration. Select another one or add it in **Settings → Models**.

### "Fetch available models" returns 401

The API key is incorrect or has expired. Generate another one in the provider's console.

### The provider rejects all requests even though the key and URL are correct

It is a request compatibility problem. In `~/.dsh/settings.yaml` adjust the `llm-pi-ai` section:

```yaml
llm-pi-ai:
  providers:
    tokenrouter:
      compat:
        supportsDeveloperRole: false
        maxTokensField: max_tokens
```

Full list of options: [dsh-llm-pi-ai README](https://github.com/deepseek-ai/deepseek-harness/blob/main/packages/llm/llm-pi-ai/README.md).

### Close the server

`Ctrl + C` in the terminal where it runs. Default port: `3080`.

---

## 13. Final result

```
DeepSeek Harness 0.2.2-rc.3 (local web at http://127.0.0.1:3080)
│
├── DeepSeek (native, ~/.bashrc or interface)
│   └── deepseek-v4-flash, deepseek-v4-pro
│
├── TokenRouter (custom provider, free)
│   └── z-ai/glm-5.3-free
│
└── NVIDIA (custom provider, free)
    └── nvidia/nemotron-3-super-120b-a12b
```

Command to open it every day (also after restarting the computer):

```bash
cd ~/Dev3/deepseek-harness && pnpm dsh web
```

---

## SUMMARY

### Initial installation (only once)

```
1. Node.js 24.9+ from NodeSource
        ↓
2. npm (comes with Node) + pnpm (sudo npm install -g pnpm) + git
        ↓
3. git clone + pnpm install + pnpm run build
   (on 8 GB machines: DSH_GATE_CONCURRENCY=1 pnpm run build)
        ↓
4. Choose workspace the first time
        ↓
5. Settings → Models → DeepSeek card (or DEEPSEEK_API_KEY in ~/.bashrc)
        ↓
6. Add a custom provider → TokenRouter / NVIDIA
        ↓
7. Select model and write the first task
```

### Daily use

```
cd ~/Dev3/deepseek-harness && pnpm dsh web
```

### Update in the future

```
1. cp -r ~/.dsh ~/.dsh-backup-$(date +%Y%m%d)    ← BACKUP FIRST
        ↓
2. cd ~/Dev3/deepseek-harness && git pull
        ↓
3. pnpm install --frozen-lockfile
        ↓
4. pnpm run clean
        ↓
5. pnpm run build                                 ← uses DSH_GATE_CONCURRENCY=1 if it is in .bashrc
        ↓
6. pnpm dsh web
```

### 8 GB RAM machines: the golden rule

Add this to `~/.bashrc` once and you will not have `SIGKILL` problems again:

```bash
export DSH_GATE_CONCURRENCY=1
```

With that, DeepSeek Harness builds and runs without problems on 8 GB, with several providers (the free ones from TokenRouter and NVIDIA alongside the official DeepSeek API) and keeping all your sessions between computer restarts.
