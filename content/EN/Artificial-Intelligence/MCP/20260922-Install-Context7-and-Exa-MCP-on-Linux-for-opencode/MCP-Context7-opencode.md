---
description: "If you use an artificial intelligence agent to program, you have probably already seen the term MCP (Model Context Protocol)."
tags:
  - context7
  - exa
  - mcp
  - opencode
  - linux
alternate: ES/Inteligencia-Artificial/MCP/20260922-Instalar-Context7-y-Exa-MCP-en-Linux-para-opencode/MCP-Context7-opencode
---
# How to Install Context7 and Exa MCP on Linux to Use with OpenCode

![](images/Portada.webp)



If you use an artificial intelligence agent to program, you have probably already seen the term **MCP** (Model Context Protocol). At first it may seem like just another AI-related concept, but it is actually quite simple:

> **MCP lets you connect an AI agent with external tools and services that the agent can use during a conversation.**

For example, an agent may have its own tools to read files, run commands, or work with Git. With MCP we can add other capabilities to it.

In this tutorial we are going to install **Context7** on Linux and connect it with **OpenCode CLI**.

Context7's goal is very specific: to provide the agent with **up-to-date documentation for programming libraries and frameworks**, instead of forcing it to rely exclusively on what the model remembers.

---

## What is MCP?

MCP stands for **Model Context Protocol**.

We can think of it as a kind of "standard plug" for AI agents.

Without MCP:

```
                    AI Agent
                         │
                         ├── files
                         ├── terminal
                         ├── Git
                         └── search
```

With MCP:

```
                    AI Agent
                         │
             ┌───────────┴───────────┐
             │                       │
        Own tools               MCP servers
                                     │
                          ┌──────────┼──────────┐
                          │          │          │
                       Context7    GitHub    Database
```

OpenCode can connect to external MCP servers and use them as tools. Once added, MCP tools are automatically available to the LLM alongside the built-in tools.

### MCP is not an AI

It is important to understand this.

**Context7 is not another artificial intelligence model that replaces your main model.**

In our case:

```
OpenCode
    │
    ├── AI model
    │
    └── MCP
          │
          └── Context7
                 │
                 └── documentation
```

The model is still the agent that reasons and works in the project.

Context7 simply provides it with documentary information when it needs it.

---

## What does Context7 do?

Context7 is specialized in programming documentation.

For example, we can ask OpenCode:

> Use Context7 to look up the current PyQt6 documentation and explain to me how QGraphicsView works.

The agent can first look up which library corresponds to PyQt6:

```
resolve-library-id
```

and then query the documentation:

```
query-docs
```

Those are precisely the two tools currently provided by Context7's MCP server.

This is especially useful when we work with libraries that change over time.

---

## An important warning before installing MCP

This is where I want to pause.

**I do not recommend installing MCP servers blindly.**

An MCP can have tools that allow it to:

- read files;
- write files;
- run commands;
- access databases;
- use APIs;
- modify repositories;
- access external services.

Therefore, installing an MCP is similar to installing an extension, plugin, or additional program: **you need to know what you are installing and what permissions it will have**.

And this precaution is not exaggerated.

### A real example: the GitHub incident

In May 2026, GitHub reported an incident in which a device belonging to one of its employees was compromised through a **malicious VS Code extension published by a third party**. GitHub stated that it detected and contained the incident and that its initial investigation pointed to the exfiltration of internal GitHub repositories.

This kind of incident proves something important:

> **Just because a tool is designed to help with programming does not mean we should install it without checking its origin and capabilities.**

That is why, in this tutorial, we are not only going to install Context7. We are also going to check **what tools it actually exposes**.

---

## Context7: remote server or local server

There are two main ways to use Context7.

### Remote server

The agent connects to:

```
https://mcp.context7.com/mcp
```

We do not run the MCP server on our computer.

### Local server

We can also run the server through Node.js, for example using `@upstash/context7-mcp`.

Context7's official documentation shows both possibilities.

For this tutorial we will use **the remote HTTP server**, because it is the simplest option and we do not need to install a new MCP program locally.

---

## Requirements

We need:

- Linux
- OpenCode CLI
- a recent version of OpenCode with MCP support
- an Internet connection

OpenCode lets you add MCP servers with the command:

```bash
opencode mcp add
```

and it supports the HTTP transport for remote servers.

---

## Step 1: check that OpenCode has MCP

In a terminal we run:

```bash
opencode mcp
```

If we run:

```bash
opencode mcp add
```

without arguments, OpenCode will show an interactive assistant to add the MCP server.

---

## Step 2: install Context7

We will use Context7's official server:

```
https://mcp.context7.com/mcp
```

Context7's own registry publishes this endpoint as its remote MCP server.

We run:

```bash
opencode mcp add
```

The assistant will guide us step by step:

1. **Location**: we choose `Global` (so it is available in all projects).
2. **Enter MCP server name**: we type `context7`.
3. **Select MCP server type**: we choose `Remote`.
4. **Enter MCP server URL**: we type `https://mcp.context7.com/mcp`.
5. **Does this server require OAuth authentication?**: we select `No`.

If everything works correctly, OpenCode will show:

```
MCP server "context7" added to /home/tu-usuario/.config/opencode/opencode.json
MCP server added successfully
```

## What does `Global` mean?

OpenCode has different configuration scopes.

The **global** scope means the server becomes available to all your projects under that user account.

OpenCode documents `~/.config/opencode/opencode.json` as the global configuration. There is also a per-project configuration in `opencode.json` inside the project.

---

## Step 3: check the connection

Now we run:

```bash
opencode mcp list
```

We should get something similar to:

```
┌  MCP Servers
│
●  ✓ context7 connected
│      https://mcp.context7.com/mcp
│
└  1 server(s)
```

The important word here is:

```
✓ connected
```

This means OpenCode managed to connect to the server.

---

## Step 4: check which tools Context7 has

This is a **very important step from a security standpoint**.

We do not simply assume Context7 was safe because someone said so on the Internet.

**We check what tools it was actually offering to OpenCode.**

The two tools Context7 exposes are:

```
context7_resolve-library-id
context7_query-docs
```

Both are designed to be **read-only**.

### What do those two tools mean?

#### `resolve-library-id`

It is used to identify a library and find its corresponding identifier in Context7.

For example:

```
pymupdf4llm
```

can resolve to `/pymupdf/pymupdf4llm`.

The official implementation describes this tool as a mechanism to resolve a library name to an identifier compatible with Context7.

#### `query-docs`

This is the tool that lets you query the documentation of the library found.

For example:

```
table detection configuration markdown conversion
```

The server returns relevant documentation and examples.

Context7's official implementation describes `query-docs` precisely as the tool for retrieving up-to-date documentation and code examples.

### Something quite reassuring: they are read-only tools

In our test, the tools were identified as:

```
read-only
```

This is important.

We did not find tools such as:

```
shell
exec
run_command
write_file
delete_file
```

Context7 did not need access to our Linux terminal.

Nor did it need permissions to modify the project.

Its function was basically:

```
question
   ↓
Context7
   ↓
documentation
   ↓
OpenCode
```

---

## Step 5: do a real test

Once Context7 is connected, we can test it with something simple:

```
Use Context7 to look up the current pymupdf4llm documentation and explain to me how to configure it so it detects and preserves tables better when converting PDF to Markdown. Do not modify any file.
```

In our test, exactly what we expected happened.

OpenCode first called:

```
context7_resolve-library-id
```

Then it found the pymupdf4llm documentation and called:

```
context7_query-docs
```

Finally it used that information to explain how to configure table detection.

---

## OpenCode asks for authorization before using the MCP

There is another interesting security feature.

The first time OpenCode tried to use:

```
context7_resolve-library-id
```

it showed:

```
Allow execution of MCP tool "resolve-library-id" from server "context7"?

1. Allow once
2. Allow always
3. Deny
```

Afterwards it did the same with:

```
context7_query-docs
```

This lets the user **see which tool the agent wants to run before allowing it**.

In addition, OpenCode can offer different authorization levels, including allowing a tool only once or allowing it later for the project or user.

---

## Is Context7 safe?

Here it is worth being precise.

There is no serious way to say:

> "This software is absolutely guaranteed to be virus-free."

That does not exist.

What we can do is **reduce risk through checks**.

In this case we found several favorable signs:

### 1. Origin

We used the official server:

```
https://mcp.context7.com/mcp
```

Context7's official documentation and repository publish that endpoint.

### 2. Public code

Context7's official project is publicly published on GitHub under the Upstash organization.

### 3. Limited tools

Our own OpenCode showed only:

```
2 tools
```

and both were:

```
read-only
```

### 4. We did not install a local executable

In this tutorial we used:

```bash
opencode mcp add
```

with the `Remote` option.

Therefore, OpenCode connects to the remote server over HTTP.

We did not run:

```bash
npx @upstash/context7-mcp
```

on our machine.

The official documentation also offers a local mode via `npx`, but that is a different alternative.

---

## So can Context7 read my files?

**Not through the two tools we checked.**

This is something worth explaining clearly.

Your OpenCode agent may have its own tools to:

```
read files
search files
run Bash
use Git
```

But those capabilities belong to **OpenCode**.

Context7 only added:

```
resolve-library-id
query-docs
```

We must not confuse the agent's capabilities with the MCP's capabilities.

---

## A VERY important precaution

Even though `query-docs` is read-only, **we must not send confidential information to an external service**.

Context7's official implementation expressly warns that queries sent to `resolve-library-id` and `query-docs` must not contain API keys, passwords, credentials, personal data, or proprietary code.

For example, this is fine:

```
How does QGraphicsView work in PyQt6?
```

But we should not do:

```
Look up in this API key:
sk-xxxxxxxx
```

or:

```
Analyze this proprietary code and send it to Context7.
```

The practical rule is:

> **Use Context7 to look up documentation, not to send secrets or private code.**

---

## Do I need a Context7 API Key?

Currently Context7 recommends getting a free API Key to have higher usage limits, but the remote server can be used with basic access.

So, to start with, we can try it without adding another credential.

If you later need more capacity, you can use a Context7 API Key by editing the configuration file:

```json
{
  "mcp": {
    "context7": {
      "type": "remote",
      "url": "https://mcp.context7.com/mcp",
      "headers": {
        "CONTEXT7_API_KEY": "tu_api_key_aqui"
      }
    }
  }
}
```

---

## Does it only work with OpenCode?

**No.**

MCP is a protocol, not a feature exclusive to OpenCode.

The same Context7 server can be used from different clients/agents compatible with MCP.

Therefore, conceptually:

```
                  Context7
                     │
          ┌──────────┼──────────┐
          │          │          │
       OpenCode   Cursor    other MCP
```

Each agent has its own way of configuring the server.

**In this tutorial we used OpenCode because it is the agent we are configuring.**

---

## Where does it get installed?

In our case we used the global scope:

```bash
opencode mcp add
```

OpenCode registers the server in the user's configuration.

OpenCode's documentation states that user MCP servers are stored in:

```
~/.config/opencode/opencode.json
```

while a project-specific server can be configured in:

```
opencode.json
```

inside the project.

---

## How to remove Context7

If you later want to remove it, you do not need to uninstall OpenCode or delete files manually.

You can use:

```bash
opencode mcp remove context7
```

And then check:

```bash
opencode mcp list
```

---

## What does it really add to a programming agent?

Without Context7:

```
User
   ↓
OpenCode
   ↓
"According to what I know about PyQt6..."
   ↓
answer
```

With Context7:

```
User
   ↓
OpenCode
   ↓
Context7
   ↓
current documentation
   ↓
OpenCode
   ↓
answer based on documentation
```

This can be especially useful when we work with APIs that change frequently.

For example:

```
PyMuPDF
edge-tts
PaddleOCR
React
Next.js
FastAPI
Django
NumPy
Pandas
etc.
```

**Note:** OpenCode supports MCP through `opencode mcp add`, including remote HTTP servers, and Context7 officially publishes the `https://mcp.context7.com/mcp` endpoint and specific documentation for OpenCode.

---

## Install Exa MCP in OpenCode

[Exa](https://exa.ai/) provides a **Model Context Protocol (MCP)** server that lets artificial intelligence agents search the Internet, search code, and conduct research using up-to-date information from the web.

Exa offers a remote MCP server and its official documentation includes compatibility with **OpenCode**, so we can add it directly with the `opencode mcp` command.

### 1. Add Exa MCP

With OpenCode installed, open a terminal and run:

```bash
opencode mcp add exa --url https://mcp.exa.ai/mcp
```

OpenCode will add the MCP server configuration to:

```text
~/.config/opencode/opencode.json
```

Exa's remote server uses the following address:

```text
https://mcp.exa.ai/mcp
```

This is the MCP address officially published by Exa.

### 2. Check that Exa is connected

Run:

```bash
opencode mcp list
```

If everything is correct, something similar to this will appear:

```text
MCP Servers

● ✓ context7 connected
     https://mcp.context7.com/mcp

● ✓ exa connected
     https://mcp.exa.ai/mcp
```

The line:

```text
● ✓ exa connected
```

indicates that OpenCode managed to connect to Exa's MCP server.

If you only have Exa installed, naturally only the `exa` server will appear.

### 3. Do I need to create an API key?

For this setup using **Exa's remote MCP server**, Exa's official page states:

> No API key required.

Therefore, to use this configuration in OpenCode you do not need to manually create a variable such as:

```bash
EXA_API_KEY=...
```

nor put a key in `.bashrc`.

This is one of the advantages of using Exa's remote MCP server directly.

### 4. Test Exa from OpenCode

Open OpenCode:

```bash
opencode
```

And request a search that requires current information from the Internet. For example:

```text
Search the Internet for current information about KiCad and the open
source projects that are using artificial intelligence to design
electronic circuits and PCBs.

Use Exa MCP to conduct the research.

Include links to the GitHub repositories found.
```

You can also try a code search:

```text
Use Exa to search GitHub for open source projects that use
KiCad via MCP to let an AI agent create or modify
schematics and PCBs.
```

Exa is aimed precisely at cases such as web search, code search, and research tasks for AI agents.

### 5. Verify that OpenCode is actually using Exa

A particularly useful test is to explicitly ask OpenCode to use Exa:

```text
Use Exa MCP to research this topic.

Search for current information on the Internet and query the relevant
GitHub repositories directly.

Do not limit yourself to your prior knowledge.
```

Then you can ask:

```text
Now provide the sources you found and explain what
information you got from each one.
```

This lets you check that the agent is not answering solely with information previously included in the model.

### 6. What does Exa add to OpenCode?

Without Exa, OpenCode can have its own tools such as `webfetch`, which let it retrieve the content of a known URL.

With Exa MCP, specialized infrastructure is added so the agent can perform research and search tasks, including:

* Internet search.
* Code search.
* Project research.
* Finding technical documentation.
* Querying web pages.
* Searching for recent information.
* Researching repositories and technologies.

Exa's official page also shows examples such as searching for code related to a specific technology, researching companies, or querying recent information from the Internet.

### 7. The command to remember

To install Exa MCP in OpenCode, you only need to remember:

```bash
opencode mcp add exa --url https://mcp.exa.ai/mcp
```

And to check its status:

```bash
opencode mcp list
```

If this appears:

```text
● ✓ exa connected
```

Exa MCP is connected to OpenCode.

### 8. Remove Exa MCP

If you later want to remove the integration, you can use OpenCode's MCP server manager:

```bash
opencode mcp
```

From there you can manage the configured MCP servers.

### Summary

| Action                                 | Command                                             |
| -------------------------------------- | --------------------------------------------------- |
| Install Exa MCP                        | `opencode mcp add exa --url https://mcp.exa.ai/mcp` |
| Check servers                          | `opencode mcp list`                                 |
| Exa server                             | `https://mcp.exa.ai/mcp`                            |
| API key required for this installation | No                                                  |
| Main function                          | Web search and research via MCP                     |

**Exa MCP official page:** https://exa.ai/mcp

Exa describes its MCP as an integration for connecting AI agents with web search, code search, and research capabilities, and it currently includes OpenCode among the compatible tools.
