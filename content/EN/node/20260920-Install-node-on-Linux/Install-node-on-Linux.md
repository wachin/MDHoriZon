---
description: "Node.js is a JavaScript runtime environment that lets you run JavaScript outside the browser."
tags:
  - debian
  - ubuntu
  - mx-linux
  - linux
alternate: ES/node/20260920-Instalar-node-en-Linux/Instalar-node-en-Linux
---
# How to Install Node.js 24 on Ubuntu, Debian, MX Linux and Derivatives Using NodeSource

Node.js is a JavaScript runtime environment that lets you run JavaScript outside the browser. It is widely used for web development, servers, command-line tools, and modern applications.

In addition, many developer tools and artificial intelligence agents that work from the terminal require a recent version of Node.js to be installed.

In this tutorial we will see how to install **Node.js 24 using the NodeSource repository** (but it can be used in the future to install more modern versions) on Debian, MX Linux, and other Debian-derived distributions.

## Why use NodeSource?

Debian includes Node.js in its own repositories, so normally we could install it simply with `sudo apt install nodejs` However, depending on the Debian version we use, the version available in its repositories may differ from the one we need. **NodeSource** maintains package repositories to install specific, recent versions of Node.js.

# Install Node.js 24 via NodeSource on Debian/Ubuntu

**1. Add the NodeSource repository**

Go to:

[https://nodesource.com/products/distributions](https://nodesource.com/products/distributions)

Run the NodeSource setup script:
![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh2OKidRJlQTWdRRGTskzGWJ44LwAYHYCMNspIuJMljq5rs2vABmkV3Va7RvsvB2NgncoI31te4JO8Ok0-FI_kSjIevfiWNHhJwfsvN6h2m-m6_mMc_WgPQ6wMgXwJm9H2HFidoA3b3PUP6V8kVrlGSVKEEXwnUNcNh1suethby17l1agNyVJrULw7rUEE/s1600-rw/Como-instalar-node.js-en-linux.png)

```bash
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
```

The `setup_24.x` part indicates that you are configuring the repository for the **24.x branch of Node.js**. The script prepares APT to get Node.js from the NodeSource repositories.

## **2. Install Node.js**

```bash
sudo apt-get install -y nodejs
```

## **3. Check the Node.js version**

```bash
node -v
```

(or `node --version`). You should see a version from the 24 branch, for example `v24.x.x`. The exact numbers depend on the latest version available at the time of installation.

## **4. Check npm**
npm, Node.js's package manager, is installed along with Node.js:

```bash
npm --version
which node
which npm
```

The usual paths are `/usr/bin/node` and `/usr/bin/npm`.

## **5. Verify that you are really using NodeSource**

```bash
apt policy nodejs
```

The output should refer to `https://deb.nodesource.com/node_24.x`. You can also look for the configuration directly:

```bash
grep -R "nodesource" /etc/apt/sources.list /etc/apt/sources.list.d/ 2>/dev/null
```

On modern installations there is normally a file `/etc/apt/sources.list.d/nodesource.sources`, which points to that same repository.

## 6. Why it is important to keep Node.js up to date

A real case: on October 29, 2026 I wanted to install **REA**
(Reverse Engineer Anything), a reverse engineering tool
distributed as an npm package and run with `npx`. When
launching the installer, my system —with Node.js 22.23.3— was
rejected with an `EBADENGINE` error:

```bash
npm warn EBADENGINE Unsupported engine {
npm warn EBADENGINE   package: 'rea-agents@6.8.0',
npm warn EBADENGINE   required: { node: '^22.23.4 || ^24.22.1 || >=26.12.1' },
npm warn EBADENGINE   current: { node: 'v22.23.3', npm: '10.9.9' }
npm warn EBADENGINE }
```

Just one patch revision (0.0.1) was missing to meet the minimum
for the 22 branch. A simple `sudo apt update && sudo apt upgrade`
updated Node.js to 22.23.4 and the installer worked without any further changes.

**Morale:** keeping Node.js up to date within the configured branch is
not just a security matter; some modern tools
declare strict version ranges and refuse to run outside
them.

## **7. Update Node.js later**
You do not need to download anything manually. Just update the system as usual:

```bash
sudo apt update
sudo apt upgrade
```

APT will also check whether there is a newer version of Node.js within the configured 24.x branch. To specifically check whether there is a Node.js update:

```bash
apt list --upgradable 2>/dev/null | grep nodejs
```

If no result appears, it normally means there is no pending update for the `nodejs` package.
