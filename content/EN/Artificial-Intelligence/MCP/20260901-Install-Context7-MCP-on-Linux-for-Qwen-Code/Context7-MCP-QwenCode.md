---
description: "If you use an artificial intelligence agent to program, you have probably already seen the term MCP (Model Context Protocol)."
tags:
  - context7
  - mcp
  - qwen code
  - linux
alternate: ES/Inteligencia-Artificial/MCP/20260901-Instalar-Context7-MCP-en-Linux-para.Owen-Code/Context7-MCP-OwenCode
---
# How to install Context7 MCP on Linux to use it with Qwen Code

![](images/Designer2.webp)

If you use an artificial intelligence agent to program, you have probably already seen the term **MCP** (Model Context Protocol). At first it may seem like just another AI-related concept, but it is actually quite simple:

> **MCP lets you connect an AI agent with external tools and services that the agent can use during a conversation.**

For example, an agent may have its own tools to read files, run commands, or work with Git. With MCP we can add other capabilities to it.

In this tutorial we are going to install **Context7** on Linux and connect it with **Qwen Code CLI**.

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

Qwen Code can connect to external MCP servers and use them as tools. Qwen Code's official documentation explains that these servers can provide access to tools, databases, APIs, and other services. ([Qwen][1])

### MCP is not an AI

It is important to understand this.

**Context7 is not another artificial intelligence model that replaces Qwen.**

In our case:

```
Qwen Code
    │
    ├── AI model
    │
    └── MCP
          │
          └── Context7
                 │
                 └── documentation
```

Qwen is still the agent that reasons and works in the project.

Context7 simply provides it with documentary information when it needs it.

---

# What does Context7 do?

Context7 is specialized in programming documentation.

For example, we can ask Qwen:

> Use Context7 to look up the current PyQt6 documentation and explain to me how QGraphicsView works.

The agent can first look up which library corresponds to PyQt6:

```
resolve-library-id
```

and then query the documentation:

```
query-docs
```

Those are precisely the two tools currently provided by Context7's MCP server. ([GitHub][2])

This is especially useful when we work with libraries that change over time.

---

# An important warning before installing MCP

This is where I want to pause.

**I do not recommend installing MCP servers blindly.**

An MCP can have tools that allow it to:

* read files;
* write files;
* run commands;
* access databases;
* use APIs;
* modify repositories;
* access external services.

Therefore, installing an MCP is similar to installing an extension, plugin, or additional program: **you need to know what you are installing and what permissions it will have**.

And this precaution is not exaggerated.

## A real example: the GitHub incident

In May 2026, GitHub reported an incident in which a device belonging to one of its employees was compromised through a **malicious VS Code extension published by a third party**. GitHub stated that it detected and contained the incident and that its initial investigation pointed to the exfiltration of internal GitHub repositories. ([The GitHub Blog][3])

This kind of incident proves something important:

> **Just because a tool is designed to help with programming does not mean we should install it without checking its origin and capabilities.**

That is why, in this tutorial, we are not only going to install Context7. We are also going to check **what tools it actually exposes**.

---

# Context7: remote server or local server

There are two main ways to use Context7.

## Remote server

The agent connects to:

```
https://mcp.context7.com/mcp
```

We do not run the MCP server on our computer.

### Local server

We can also run the server through Node.js, for example using `@upstash/context7-mcp`.

Context7's official documentation shows both possibilities for Qwen Code. ([GitHub][4])

For this tutorial we will use **the remote HTTP server**, because it is the simplest option and we do not need to install a new MCP program locally.

---

# Requirements

We need:

* Linux
* Qwen Code CLI
* a recent version of Qwen Code with MCP support
* an Internet connection

Qwen Code lets you install MCP servers with the command:

```bash
qwen mcp add
```

and it supports the HTTP transport for remote servers. ([GitHub][5])

---

# Step 1: check that Qwen Code has MCP

In a terminal we run:

```bash
qwen mcp
```

If we run:

```bash
qwen mcp add
```

without arguments, Qwen will show the available syntax.

In current versions we will see something similar to:

```
qwen mcp add [options] <name> <commandOrUrl>
```

This tells us that we must provide:

1. a name for the server;
2. the server address or command.

---

# Step 2: install Context7

We will use Context7's official server:

```
https://mcp.context7.com/mcp
```

Context7's own registry publishes this endpoint as its remote MCP server. ([GitHub][6])

We run:

```bash
qwen mcp add --transport http context7 https://mcp.context7.com/mcp
```

If everything works correctly, Qwen will show:

```
MCP server "context7" added to user settings. (http)
```

## What does `user` mean?

Qwen Code has different configuration scopes.

The **user** scope means the server becomes available to your Qwen projects under that user account.

Qwen documents `~/.qwen/settings.json` as the user configuration. There is also a per-project configuration in `.qwen/settings.json`. ([Qwen][1])

---

# Step 3: check the connection

Now we run:

```bash
qwen mcp list
```

We should get something similar to:

```
Configured MCP servers:

✓ context7: https://mcp.context7.com/mcp (http) - Connected
```

The important word here is:

```
Connected
```

This means Qwen managed to connect to the server.

---

# Step 4: check it from Qwen Code

We start Qwen:

```bash
qwen
```

Inside Qwen we type:

```
/mcp
```

The MCP server manager will appear.

We should see:

```
User MCPs

❯ context7 · ✓ connected
```

We can select `context7` and press **Enter**.

---

# Step 5: check which tools Context7 has

In our case Qwen showed:

```
Status: connected
Source: User Settings
Command: https://mcp.context7.com/mcp (http)
Tools: 2 tools
```

And when selecting **View tools** this appeared:

```
Tools for context7
(2 tools)

mcp__context7__query-docs
read-only, open-world, idempotent

mcp_context7_resolve-library-id
read-only, open-world, idempotent
```

This was a **very important step from a security standpoint**.

We do not simply assume Context7 was safe because someone said so on the Internet.

**We check what tools it was actually offering to Qwen.**

---

# What do those two tools mean?

## `resolve-library-id`

It is used to identify a library and find its corresponding identifier in Context7.

For example:

```
PyQt6
```

can resolve to a library available in Context7.

The official implementation describes this tool as a mechanism to resolve a library name to an identifier compatible with Context7. ([GitHub][2])

---

## `query-docs`

This is the tool that lets you query the documentation of the library found.

For example:

```
QGraphicsView coordinate mapping
```

The server returns relevant documentation and examples.

Context7's official implementation describes `query-docs` precisely as the tool for retrieving up-to-date documentation and code examples. ([GitHub][2])

---

# Something quite reassuring: they are read-only tools

In our test, Qwen identified them as:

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
Qwen
```

---

# Step 6: do a real test

Once Context7 is connected, we can test it with something simple:

```
Use Context7 to look up the current PyQt6 documentation and explain to me how QGraphicsView works. Do not modify any project file.
```

In our test, exactly what we expected happened.

Qwen first called:

```
resolve-library-id
```

Then it found the PyQt6 documentation from Riverbank Computing and called:

```
query-docs
```

Finally it used that information to explain `QGraphicsView`.

---

# Qwen asks for authorization before using the MCP

There is another interesting security feature.

The first time Qwen tried to use:

```
resolve-library-id
```

it showed:

```
Allow execution of MCP tool "resolve-library-id" from server "context7"?

1. Yes, allow once
2. Switch to Default Mode and allow once
3. No
```

Afterwards it did the same with:

```
query-docs
```

This lets the user **see which tool the agent wants to run before allowing it**.

In addition, Qwen can offer different authorization levels, including allowing a tool only once or allowing it later for the project or user.

---

# Is Context7 safe?

Here it is worth being precise.

There is no serious way to say:

> "This software is absolutely guaranteed to be virus-free."

That does not exist.

What we can do is **reduce risk through checks**.

In this case we found several favorable signs:

## 1. Origin

We used the official server:

```
https://mcp.context7.com/mcp
```

Context7's official documentation and repository publish that endpoint. ([GitHub][6])

## 2. Public code

Context7's official project is publicly published on GitHub under the Upstash organization. ([GitHub][7])

## 3. Limited tools

Our own Qwen showed only:

```
2 tools
```

and both were:

```
read-only
```

## 4. We did not install a local executable

In this tutorial we used:

```bash
qwen mcp add --transport http context7 https://mcp.context7.com/mcp
```

Therefore, Qwen connects to the remote server over HTTP.

We did not run:

```bash
npx @upstash/context7-mcp
```

on our machine.

The official documentation also offers a local mode via `npx`, but that is a different alternative. ([GitHub][4])

---

# So can Context7 read my files?

**Not through the two tools we checked.**

This is something worth explaining clearly.

Your Qwen agent may have its own tools to:

```
read files
search files
run Bash
use Git
```

But those capabilities belong to **Qwen Code**.

Context7 only added:

```
resolve-library-id
query-docs
```

We must not confuse the agent's capabilities with the MCP's capabilities.

---

# A VERY important precaution

Even though `query-docs` is read-only, **we must not send confidential information to an external service**.

Context7's official implementation expressly warns that queries sent to `resolve-library-id` and `query-docs` must not contain API keys, passwords, credentials, personal data, or proprietary code. ([GitHub][2])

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

# Do I need a Context7 API Key?

Currently Context7 recommends getting a free API Key to have higher usage limits, but the remote server can be used with basic access. ([GitHub][7])

So, to start with, we can try it without adding another credential.

If you later need more capacity, you can use a Context7 API Key.

---

# Does it only work with Qwen Code?

**No.**

MCP is a protocol, not a feature exclusive to Qwen.

The same Context7 server can be used from different clients/agents compatible with MCP.

Context7's official page currently shows configurations for multiple agents, including Claude Code, Cursor, Codex, OpenCode, and others. ([Context7][8])

Therefore, conceptually:

```
                  Context7
                     │
          ┌──────────┼──────────┐
          │          │          │
       Qwen Code   Cursor    other MCP
```

Each agent has its own way of configuring the server.

**In this tutorial we used Qwen Code because it is the agent we are configuring.**

---

# Where does it get installed?

In our case we used the user scope:

```bash
qwen mcp add --transport http context7 https://mcp.context7.com/mcp
```

Qwen registers the server in the user's configuration.

Qwen's documentation states that user MCP servers are stored in:

```
~/.qwen/settings.json
```

while a project-specific server can be configured in:

```
.qwen/settings.json
```

inside the project. ([Qwen][1])

---

# How to remove Context7

If you later want to remove it, you do not need to uninstall Qwen or delete files manually.

You can use:

```bash
qwen mcp remove context7
```

And then check:

```bash
qwen mcp list
```

You can also check it from:

```
/mcp
```

---

# What does it really add to a programming agent?

Without Context7:

```
User
   ↓
Qwen
   ↓
"According to what I know about PyQt6..."
   ↓
answer
```

With Context7:

```
User
   ↓
Qwen
   ↓
Context7
   ↓
current documentation
   ↓
Qwen
   ↓
answer based on documentation
```

This can be especially useful when we work with APIs that change frequently.

For example:

```
PyQt6
Qt
React
Next.js
FastAPI
Django
NumPy
Pandas
etc.
```

---

# Conclusion

MCP may seem complicated at first, but the fundamental concept is quite simple:

> **MCP lets you connect an AI agent with external tools in a standardized way.**

In this case we connected:

```
Linux
  │
  └── Qwen Code
        │
        ├── own tools
        │     ├── Bash
        │     ├── Git
        │     ├── files
        │     └── Ripgrep
        │
        └── MCP
              │
              └── Context7
                    ├── resolve-library-id
                    └── query-docs
```

And before trusting it we did something I recommend to any user:

**do not blindly trust an MCP just because it is popular.**

We checked its origin, used the official endpoint, verified that Qwen could connect, and, above all, opened `/mcp` to check **what tools it was really exposing**.

In our case only two tools appeared and both were identified by Qwen as **`read-only`**.

That is not an absolute security guarantee —no external software can offer one—, but it does provide a much more reasonable basis for deciding whether we want to use it.

And afterwards we did a real test with PyQt6: Qwen used `resolve-library-id`, found the corresponding documentation, and then used `query-docs` to query `QGraphicsView`. ([GitHub][2])

**That is the approach I recommend with any new MCP: first check what it is, where it comes from, and what tools it exposes; then give it minimal permissions; and only then use it in our projects.**

**Note:** Qwen Code supports MCP through `qwen mcp`, including remote HTTP servers, and Context7 officially publishes the `https://mcp.context7.com/mcp` endpoint and specific documentation for Qwen Code. ([Qwen][1])


[1]: https://qwenlm.github.io/qwen-code-docs/en/users/features/mcp/? "Connect Qwen Code to tools via MCP | Qwen Code Docs"
[2]: https://github.com/upstash/context7/blob/master/packages/mcp/src/index.ts? "context7/packages/mcp/src/index.ts at master · upstash/context7 · GitHub"
[3]: https://github.blog/security/investigating-unauthorized-access-to-githubs-internal-repositories/? "Investigation update: GitHub Enterprise Server signing key rotation - The GitHub Blog"
[4]: https://github.com/upstash/context7/blob/master/docs/resources/all-clients.mdx? "context7/docs/resources/all-clients.mdx at master · upstash/context7 · GitHub"
[5]: https://github.com/QwenLM/qwen-code/blob/main/docs/developers/tools/mcp-server.md? "qwen-code/docs/developers/tools/mcp-server.md at main · QwenLM/qwen-code · GitHub"
[6]: https://github.com/mcp/io.github.upstash/context7? "MCP Registry | Context7 · GitHub"
[7]: https://github.com/upstash/context7?pubDate=20260216& "GitHub - upstash/context7: Context7 Platform -- Up-to-date code documentation for LLMs and AI code editors · GitHub"
[8]: https://context7.com/install? "Install Context7 — One command for every coding agent | Context7"
