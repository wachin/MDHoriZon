---
description: "Currently OpenAI on its official page, which is located at:"
tags:
  - linux
  - qt
  - python
  - nodejs
alternate: ES/Inteligencia-Artificial/Open-AI/20260520.1-Cómo-instalar-Codex-CLI-en-MX-Linux-23/Codex-CLI,-MX-23-v2
---
# Install Codex CLI on Linux (Updated Guide 2026)

![](images/Portada.webp)

Currently OpenAI on its official page, which is located at:

[https://learn.chatgpt.com/docs/codex/cli](https://learn.chatgpt.com/docs/codex/cli)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhkbIhtKuZO_u6g6jLL-5v76fn8NQz1FbJkXBz7bqsRgK9CBB6N8nVN-QwVoYcnW8w6XEvbUgbFsNo7gaGu31itRlxKVjGjYxmdVuBOnh10RLa9tXxpORj6KiCFLHf7rb5_fP1rWtwPueqMJOzjqwv3v75_vDuzeJ_CKxBu6J-SA5V10sBj4m6YLhsP2HI/s1600-rw/00%20Get%20started%20with%20Codex%20CLI.png)

**Note:** Below there are more instructions, help, and configurations about Codex CLI, check them out.

It has the first way to install Codex just by putting the following line in a terminal:

```bash
curl -fsSL https://chatgpt.com/codex/install.sh | sh
```

This is the way I am using to install Codex on Linux. The installer downloads a **standalone** version, that is, a native Linux executable that includes everything needed to work.

---

# Requirements

* 64-bit Linux
* Internet connection
* A ChatGPT account (Free, Plus, Pro, Business or Enterprise)

It is not necessary to install Node.js beforehand just to use Codex CLI.

> **Note:** Node.js may be useful later if you want to run certain MCP servers written in JavaScript, but **it is not a requirement to install or run Codex CLI**.

---

# Step 1. Install Codex CLI

Run:

```bash
curl -fsSL https://chatgpt.com/codex/install.sh | sh
```

The output will be similar to this:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjQdvx9KnV0sJrPLhlRPz_IKgHbgv_FJy1JGOjA9qCHMAdsQXoB3Xz6bNHoU04q-8J62bxU1Hed2GyREyWBFeDNf3_VUBNIDUTuuG1bB9WYOrOBVVBI5N1K2cNNqFTy_HEN_Yh3CoCM-exaNeByBBMUoUAvYsBWD5BJInXyypa3OPybfwQE9MCoddVtHog/s1600-rw/01-instalando-Codex-CLI.png)



During installation you may see messages such as:

* Detecting the operating system.
* Downloading Codex CLI.
* Installing the executable.
* Adding Codex to PATH.
* Asking if you want to start it immediately.

---

# Step 2. Sign in

The first time you run:

```bash
codex
```

a screen like the following will appear:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgeI4X6jFBYxPDLGego08Dmk9GhcIkeZNP2ixBra7YJIrd4YroJ09AR99g42OLoqQcB5Zoxfujw30gP5VP2OtZO-kS4isyfeuxQLeZ5Fnl-l1gM5UMpKydMDjLwcLlVEZVk8B5at1OJNevj4nf7N_M9agIkpwBGtUVS08tsIOA8SVq8ay6WAmXzeLT8NJA/s1600-rw/02-haciendo-login-con-ChatGPT.png)

The recommended option is:

```
1. Sign in with ChatGPT
```

If you already have ChatGPT Plus, Pro, Business or Enterprise you will be able to use your subscription.

---

# Step 3. Check the installation

Verify the version:

```bash
codex --version
```

Example:

```
codex-cli 0.146.0
```

---

# Step 4. Where was it installed?

Many people believe that Codex is installed via npm.

You can check that **it is not**.

```bash
which codex
```

Example:

```
/home/usuario/.local/bin/codex
```

Now:

```bash
file "$(which codex)"
```

You will get something similar to:

```
symbolic link to
~/.codex/packages/standalone/current/bin/codex
```

And the real executable is:

```bash
readlink -f "$(command -v codex)"
```

Example:

```
~/.codex/packages/standalone/releases/
0.146.0-x86_64-unknown-linux-musl/bin/codex
```

This shows that Codex was installed as a **native ELF executable**.

---

# Step 5. Why doesn't it appear in npm?

Many users run this check:

```bash
npm list -g --depth=0
```

And observe something similar to:

```
corepack
npm
```

Without any package called `@openai/codex`.

This **is completely normal**.

The official installer does not use npm to install Codex CLI, but instead downloads a standalone binary. That is why it will not appear in npm's global package list. ([GitHub][1])

---

# The most useful MCPs to install in Codex CLI (2026)

MCP means:

## Model Context Protocol

It is a protocol that allows Codex to use external tools.

For example:

-   GitHub
-   PostgreSQL
-   documentation
-   Docker
-   browsers
-   APIs
-   your own servers

The MCP ecosystem grows continuously. There are hundreds of MCP servers, but it is not advisable to install all of them.

The best practice is to install only the ones you are actually going to use.

Below you will find fifteen of the MCPs I consider most useful for most developers.

> **Note**
>
> The commands shown are the ones currently recommended by each project or by the official documentation. Some use remote servers (HTTP), while others run a local program via `npx`, `uvx`, Docker or a binary.

---

# openai-docs

A good option to start with is OpenAI's official documentation server.

Add it with:

Bash

```
codex mcp add openai-docs \
    --url https://developers.openai.com/mcp
```

Then verify:

Bash

```
codex mcp list
```

You will get something similar to:

```
openai-docs
Status: enabled
```

And you can inspect it:

Bash

```
codex mcp get openai-docs
```

---

**What does "Auth: Unsupported" mean?**

It is common to see:

```
Auth: Unsupported
```

It does not mean there is a problem.

It simply indicates that this MCP server does not use the OAuth authentication mechanism that Codex can manage automatically.

OpenAI's documentation server is public, so it does not need authentication.

To uninstall:

```bash
codex mcp remove openai-docs

```

---

# GitHub

**What does it do?**

It lets you work directly with GitHub.

Examples:

* Issues
* Pull Requests
* Reviews
* Releases
* Repositories

Installation (example with the official GitHub MCP server):

```bash
codex mcp add github \
    --url https://api.githubcopilot.com/mcp
```

It may require authentication:

```bash
codex mcp login github
```

To uninstall:

```bash
codex mcp remove github
```

---

# Filesystem 

It allows access to system folders.

Very useful for large projects.

Installation:

```bash
codex mcp add filesystem -- \
npx -y @modelcontextprotocol/server-filesystem
```

To uninstall:

```bash
codex mcp remove filesystem
```

It is not advisable to share the entire HOME directory.

---

# Git 

It allows querying advanced information from Git repositories.

Installation:

```bash
codex mcp add git -- \
uvx mcp-server-git
```

To uninstall:

```bash
codex mcp remove git
```

---

# Fetch

It allows reading web pages and converting them to clean Markdown.

Very useful for documentation.

Install `uv`:

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

Close and reopen the terminal, or reload the environment:

```bash
source ~/.profile
```

Check again:

```bash
uvx --version
```

Installation:

```bash
codex mcp add fetch -- \
  "$(command -v uvx)" \
  --with 'mcp<2' \
  mcp-server-fetch
```

**Note (July 2026):** At the time of writing this tutorial there is a temporary incompatibility between `mcp-server-fetch` and version 2 of the `mcp` library. Therefore, Fetch's tests and configuration must be done like this. When the maintainers update `mcp-server-fetch` to be compatible with `mcp` 2.x, it will probably no longer be necessary to use the `--with 'mcp<2'` option. This recommendation is temporary and may no longer be needed in future versions.

Before configuring it in Codex, test that Fetch can run:

```bash
uvx --with 'mcp<2' mcp-server-fetch --help
```
If everything works well you should see something like:

```bash
uvx --with 'mcp<2' mcp-server-fetch --help
usage: mcp-server-fetch [-h] [--user-agent USER_AGENT] [--ignore-robots-txt]
                        [--proxy-url PROXY_URL]

give a model the ability to make web requests

options:
  -h, --help            show this help message and exit
  --user-agent USER_AGENT
                        Custom User-Agent string
  --ignore-robots-txt   Ignore robots.txt restrictions
  --proxy-url PROXY_URL
                        Proxy URL to use for requests
```

Check the configuration:

```bash
codex mcp get fetch
```

it should show something like:

```bash
codex mcp get fetch
fetch
  enabled: true
  transport: stdio
  command: /home/tuusuario/.local/bin/uvx
  args: --with mcp<2 mcp-server-fetch
  cwd: -
  env: -
  remove: codex mcp remove fetch
```

and:

```bash
codex mcp list
```

It should show something similar to:

```
Name        Command                      Args                                        Env  Cwd  Status   Auth
fetch       /home/wachin/.local/bin/uvx  --with mcp<2 mcp-server-fetch               -    -    enabled  Unsupported
```

Then start Codex:

```bash
codex
```

## Check that Codex can use it

Write, for example:

```
Read this page using Fetch and give me a summary:

https://modelcontextprotocol.io/
```

If Codex responds correctly and the following message no longer appears:

```
MCP startup incomplete (failed: fetch)
```

then Fetch is working correctly inside Codex.

---

## How is an MCP like Fetch used?

One of the most common doubts when installing an MCP server is thinking that you have to run it manually.

For example, many users look for a command similar to:

```bash
fetch https://www.ejemplo.com
```

or try to type inside Codex:

```
/use fetch
```

However, **MCPs do not work that way**.

Once correctly installed, **Codex uses the MCP server automatically when it considers that it can help it answer your request**.

The workflow is as follows:

```
User
    │
    ▼
Write a prompt
    │
    ▼
Codex analyzes the request
    │
    ├── Do I need GitHub?
    ├── Do I need Fetch?
    ├── Do I need OpenAI Docs?
    ├── Do I need another MCP?
    │
    ▼
Codex automatically calls the appropriate MCP
    │
    ▼
Gets the necessary information
    │
    ▼
Generates the response
```

As a user, you normally **do not have to indicate which MCP to use**.

Codex will automatically select the most appropriate tool.

---

## What is Fetch for?

Fetch is an MCP server specialized in **reading web pages**.

Its function is to download the content of an HTML page and automatically convert it to clean Markdown so the model can analyze it more easily.

During that process it removes a large part of the content that is normally not useful, for example:

* ads
* style sheets (CSS)
* JavaScript code
* navigation menus
* sidebars
* decorative elements

In this way Codex mainly receives the document's content.

---

### Example 1

Suppose you type in Codex:

> Read this page and give me a summary.

```
https://docs.python.org/3/tutorial/classes.html
```

Codex will detect that it needs to access that page.

Then it will automatically use Fetch to download it, convert it to Markdown and finally generate the requested summary.

---

### Example 2

You can also ask:

> Compare the QFile and QFileInfo documentation in Qt 6.

Codex will use Fetch to consult both pages and make the comparison.

---

### Example 3

You can analyze your own website.

For example:

> Analyze this article from my blog and tell me if it has writing errors.

```
https://facilitarelsoftwarelibre.blogspot.com/
```

Fetch will download the page and Codex will be able to review it.

---

### Example 4

It can also be used to generate documentation.

For example:

> Read this page and create a README based on its content.

---

## How do I know if Codex used Fetch?

It depends on the version of Codex CLI.

In some versions a message similar to this appears:

```
Using MCP tool: fetch
```

or

```
fetch(...)
```

In other versions it simply generates the response without showing which tool it used.

---

## Does Fetch work only with the Internet?

No.

Its main use is to read public web pages on the Internet.

For example:

```
https://docs.python.org/

https://doc.qt.io/

https://github.com/

https://facilitarelsoftwarelibre.blogspot.com/
```

However, it can also access web servers that are running on your own computer or within your local network.

For example:

```
http://localhost:8000

http://127.0.0.1:5000

http://192.168.1.100
```

This is especially useful during web application development.

---

## Can it read files from the hard drive?

No.

Fetch **is not designed to read local files** such as:

```
/home/usuario/documento.md

/home/usuario/index.html
```

To work with files stored on the disk there is another MCP server called **Filesystem**, whose purpose is to provide access to the file system.

---

### Practical example

Suppose you are developing a Flask application.

You run it with:

```
http://localhost:5000
```

You can write:

> Analyze the main page of my application that is running on localhost.

Codex will use Fetch to access that address and analyze the HTML generated by your application.

---

### Another example

You are writing documentation with MkDocs.

The documentation is available at:

```
http://localhost:8000
```

You can ask:

> Look for broken links in the documentation.

Codex will use Fetch to go through the necessary pages and help you find errors.

---

## Security warning

The Fetch server can access both public Internet pages and addresses available within your local network.

For this reason, you should be careful when working with internal services or confidential information.

For example:

```
http://192.168.1.50

http://10.0.0.5

http://localhost:8080
```

If those servers contain sensitive information, you should only allow their analysis when you really need it and understand what information could become available to the model.

---

## When is it worth installing Fetch?

Fetch is especially useful if you work with:

* technical documentation
* blogs
* GitHub Pages
* MkDocs
* Docusaurus
* API documentation
* websites
* web applications in development
* local servers (`localhost`)

On the other hand, if you only develop desktop applications or work exclusively with files stored on your hard drive, Fetch adds little value.

In those cases, the most appropriate MCP server is usually **Filesystem**, since it is specifically designed to work with local files and directories.

Fetch is a tool that **Codex uses automatically** when it needs to read the content of a web page to better answer a query.

In most cases, it is enough to provide a URL in your prompt and let Codex decide when to use Fetch. That automatic integration is one of the main advantages of the MCP ecosystem.

To uninstall:

```bash
codex mcp remove fetch
```

---

# PostgreSQL

Ideal for enterprise applications.

It allows querying PostgreSQL databases.

Installation:

```bash
codex mcp add postgres -- \
npx -y @modelcontextprotocol/server-postgres \
postgresql://usuario:password@localhost/basedatos
```

It is recommended to use a development database.

To uninstall:

```bash
codex mcp remove postgres
```

---

# SQLite

Excellent for desktop applications.

Installation:

```bash
codex mcp add sqlite -- \
uvx mcp-server-sqlite \
~/mi_base.sqlite
```

To uninstall:

```bash
codex mcp remove sqlite
```

---

# Where to find more MCPs?

The official MCP registry is at:

[https://registry.modelcontextprotocol.io/](https://registry.modelcontextprotocol.io/)

There you will find hundreds of MCP servers organized by categories.

It is also advisable to check:

[https://modelcontextprotocol.io/](https://modelcontextprotocol.io/)

---

# Recommendation

Do not install twenty or thirty MCPs on the first day.

An excellent initial configuration would be:

* ✅ OpenAI Docs
* ✅ GitHub
* ✅ Filesystem
* ✅ Git
* ✅ Fetch

If you develop applications with databases:

* ✅ PostgreSQL
* ✅ SQLite

---

# References

**OpenAI Codex CLI (GitHub)**  
[https://github.com/openai/codex](https://github.com/openai/codex)

**OpenAI Codex CLI – Official Documentation**  
[https://developers.openai.com/codex/cli](https://developers.openai.com/codex/cli)

**OpenAI Developers**  
[https://developers.openai.com/](https://developers.openai.com/)

**Model Context Protocol (MCP)**  
[https://modelcontextprotocol.io/](https://modelcontextprotocol.io/)

**Model Context Protocol Registry**  
[https://registry.modelcontextprotocol.io/](https://registry.modelcontextprotocol.io/)

**Model Context Protocol – GitHub**  
[https://github.com/modelcontextprotocol](https://github.com/modelcontextprotocol)

**OpenAI Documentation MCP Server**  
[https://developers.openai.com/mcp](https://developers.openai.com/mcp)

**GitHub MCP Server**  
[https://github.com/github/github-mcp-server](https://github.com/github/github-mcp-server)

**Filesystem MCP Server**  
[https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem)

**Git MCP Server**  
[https://github.com/modelcontextprotocol/servers/tree/main/src/git](https://github.com/modelcontextprotocol/servers/tree/main/src/git)

**Fetch MCP Server**  
[https://github.com/modelcontextprotocol/servers/tree/main/src/fetch](https://github.com/modelcontextprotocol/servers/tree/main/src/fetch)

**PostgreSQL MCP Server**  
[https://github.com/modelcontextprotocol/servers/tree/main/src/postgres](https://github.com/modelcontextprotocol/servers/tree/main/src/postgres)

**SQLite MCP Server**  
[https://github.com/modelcontextprotocol/servers/tree/main/src/sqlite](https://github.com/modelcontextprotocol/servers/tree/main/src/sqlite)

**uv – Package and environment manager for Python**  
[https://docs.astral.sh/uv/](https://docs.astral.sh/uv/)

**Node.js**  
[https://nodejs.org/](https://nodejs.org/)

**npm**  
[https://docs.npmjs.com/](https://docs.npmjs.com/)

**Git**  
[https://git-scm.com/](https://git-scm.com/)

**GitHub Docs**  
[https://docs.github.com/](https://docs.github.com/)

**Python**  
[https://www.python.org/](https://www.python.org/)
