---
description: "Freebuff is an artificial intelligence agent for programming that works directly from the terminal."
tags:
  - debian
  - mx-linux
  - linux
  - apt
alternate: ES/Inteligencia-Artificial/FreeBuff/20260808.1-Como-instalar-FreeBuff-CLI-en-Linux/00-freebuff-chatgpt-instalación
---
# How to install Freebuff on MX Linux, Debian and derivatives

![](images/Portada.webp)

Freebuff is an artificial intelligence agent for programming that works directly from the terminal. It lets you open a software project, talk to the agent and ask it to analyze or modify the code.

Freebuff is distributed through **npm**, so before installing it we need to have **Node.js and npm** installed.

In this tutorial we will see how to install a recent version of Node.js using the official NodeSource repository and then how to configure npm so we can install Freebuff without using `sudo`.

This procedure can be used on MX Linux, Debian and other Debian-based distributions.

---

## 1. Requirements (Node.js, pnpm, curl)

We need:

- **Node.js** (version 22.19 or higher, or 24+). If you do not have it, install it from the NodeSource repository (detailed instructions in [How to install node on Linux](https://facilitarelsoftwarelibre.blogspot.com/2026/08/como-instalar-nodejs-24-en-ubuntu-debian-etc.html)):

```bash
sudo apt update
sudo apt-get install -y curl
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt-get install -y nodejs
```

Check the version with:

```bash
node --version
```

> **Note about npm permissions:** if an `EACCES: permission directed` error appears when installing global packages (`npm install -g ...`), do not modify the permissions of `/usr/lib`. Instead, configure global installations in your HOME:

```bash
mkdir -p ~/.local/npm
npm config set prefix ~/.local/npm
echo 'export PATH="$HOME/.local/npm/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
```

- **pnpm** (a dependency manager). If you do not have it, install it through npm:

```bash
sudo npm install -g pnpm
```

- **git**, to clone the repository:

```bash
sudo apt install -y git
```

> **Watch out:** the `dsh` package in `apt` **is not DeepSeek Harness**. It is an old Linux program called *Distributed Shell*. If you install it by mistake, nothing happens, but it is not useful for what we want. To uninstall it if you installed it accidentally:
>
> ```bash
> sudo apt remove dsh libdshconfig1
> ```

---

## 2. Clone and install DeepSeek Harness

```bash
git clone https://github.com/deepseek-ai/deepseek-harness.git
cd deepseek-harness
pnpm install
pnpm run build
```

`pnpm install` downloads all the dependencies and `pnpm run build` compiles the project. This step takes several minutes the first time, but **it only needs to be done once**.

### If you update the repository later

When some time has passed and you want to update, **`pnpm install && pnpm run build` is not enough**. You have to do three steps, and one of them is essential so that it does not fail:

```bash
cd ~/Dev3/deepseek-harness
git pull                      # bring in the new code
pnpm install --frozen-lockfile
pnpm run clean                # ← THIS IS WHAT PREVENTS THE ERROR
pnpm run build
```

**Why is `pnpm run clean` necessary?**

When you build, cache files are generated (`.tsbuildinfo` and `lib/` folders) that say "this is already compiled, there is no need to repeat it". When the code is updated, those files become **out of sync**: they point to old versions that no longer exist. The compiler then fails with an error like:

```
[MISSING_EXPORT] "DEFAULT_PREPARED_SESSION_CACHE_SIZE" is not exported by ...
```

That error means: "the new code expects a function that the old compiled part does not have". `pnpm run clean` deletes those old files and forces everything to be recompiled from scratch, consistently.

If it still fails after `clean`, do a full cleanup:

```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm run build
```

## 3. Install Freebuff

Now we can install Freebuff without using `sudo`:

```bash
npm install -g freebuff
```

The Freebuff package documentation specifies precisely this method of global installation through npm. ([npm][2])

Once the installation is finished, we check that the program is available:

```bash
freebuff --version
```

We can also find out its location with:

```bash
which freebuff
```

We should get something similar to:

```text
/home/usuario/.local/npm/bin/freebuff
```

---

## 4. Run Freebuff inside a project

Now we can go into a project directory.

For example:

```bash
cd ~/Dev/mi-proyecto
```

And run:

```bash
freebuff
```

Freebuff will open inside that project and will be able to analyze the files it contains.

The basic usage indicated by the project itself is precisely to go into the project directory and run:

```bash
freebuff
```

([npm][2])

---

## 5. Example of a working installation

We can review our whole configuration with:

```bash
node --version
npm --version
npm config get prefix
which node
which npm
which freebuff
freebuff --version
```

A correct configuration could look like this:

```text
Node.js:
v22.23.2

npm:
10.9.8

npm global prefix:
/home/wachin/.local/npm

Node:
/usr/bin/node

npm:
/usr/bin/npm

Freebuff:
/home/wachin/.local/npm/bin/freebuff
```

The versions do not need to match these exactly, since Node.js, npm and Freebuff are updated regularly.

---

## 6. Why not use `sudo npm install -g freebuff`?

Using:

```bash
sudo npm install -g freebuff
```

may work, but the installed packages become managed as files owned by the `root` user.

If we later install, update or remove other npm packages as a normal user, we can end up with permission problems.

By using:

```text
~/.local/npm
```

we achieve a cleaner separation:

```text
Node.js installed by APT
        │
        ├── /usr/bin/node
        │
        └── /usr/bin/npm
                 │
                 ▼
      user global packages
                 │
                 ▼
        ~/.local/npm/
                 │
                 ├── bin/
                 │    └── freebuff
                 │
                 └── lib/
```

This way:

* Node.js and npm are managed by APT.
* NodeSource provides the Node.js versions.
* The programs we install through npm belong to our user.
* We do not need to use `sudo` to install npm tools.
* We avoid permission errors in `/usr/lib/node_modules`.

---

## 7. Update Node.js

Since Node.js was installed using a NodeSource repository, its updates within the configured branch will arrive through APT.

We can update our system normally:

```bash
sudo apt update
sudo apt upgrade
```

To specifically check whether a Node.js update exists:

```bash
apt list --upgradable 2>/dev/null | grep nodejs
```

We can also check which version we have installed and which repository provides it:

```bash
apt policy nodejs
```

If we are using NodeSource we will see an address similar to:

```text
https://deb.nodesource.com/node_24.x
```

---

## 8. Update Freebuff

Since Freebuff was installed through npm, we can update it later with:

```bash
npm install -g freebuff@latest
```

And check the version again:

```bash
freebuff --version
```

---

## 9. Uninstall Freebuff

If at some point we want to remove it:

```bash
npm uninstall -g freebuff
```

---

## Command summary

For a fresh installation we can use:

```bash
sudo apt update
sudo apt-get install -y curl
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt-get install -y nodejs
```

We check:

```bash
node --version
npm --version
```

We configure npm for our user:

```bash
mkdir -p ~/.local/npm
npm config set prefix ~/.local/npm
echo 'export PATH="$HOME/.local/npm/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
```

We check:

```bash
npm config get prefix
```

We install Freebuff:

```bash
npm install -g freebuff
```

And finally:

```bash
freebuff --version
```

To use it inside a project:

```bash
cd ~/Dev/mi-proyecto
freebuff
```

With this we will have Freebuff working on MX Linux, Debian or a derived distribution, with Node.js installed through NodeSource and without needing to use administrator permissions to install global npm packages.

I deliberately made a change compared to the commands you found: I put `sudo apt-get install -y nodejs` instead of `sudo apt-get install -y nsolid`. **NSolid is not necessary for Freebuff**; it is a NodeSource runtime based on Node.js with additional monitoring features. ([NodeSource][3])

I would also keep `setup_24.x` in the new tutorial, because NodeSource currently points to **Node.js 24 as the newest LTS branch**, while your existing installation is still correctly on the 22.x branch. You do not need to change your machine just to match the tutorial. ([NodeSource][4])

[1]: https://deb.nodesource.com/?utm_source=chatgpt.com "NodeSource"
[2]: https://www.npmjs.com/package/freebuff?utm_source=chatgpt.com "freebuff - npm"
[3]: https://nodesource.com/about?utm_source=chatgpt.com "About — NodeSource"
[4]: https://downloads.nodesource.com/?source=post_page---------------------------&utm_source=chatgpt.com "Downloads from NodeSource The Enterprise Node Company™ Providing Enterprise Node.js Training, Support, Software & Consulting, Worldwide"
