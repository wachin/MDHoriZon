---
description: "Codex is OpenAI's coding agent that works directly inside your code editor, helping you write, understand, fix and…"
tags:
  - codex
  - openai
  - windows
  - linux
  - macos
alternate: ES/Inteligencia-Artificial/Open-AI/20260422.3-instalar-Codex-en-VS-Code-en-Win-Linux-MAC/CODEX-en-VS-Code
---
# Complete Guide: How to install and use OpenAI Codex (Windows, Linux and macOS)

![](images/Portada.webp)

Codex is **OpenAI's coding agent** that works directly inside your code editor, helping you write, understand, fix and automate development tasks.

- The best part: it works inside **Visual Studio Code and compatible editors**, such as Cursor or Windsurf.

---

# What is Codex?

Codex is an **intelligent coding agent** capable of:

* Reading and understanding your code
* Editing it automatically
* Running commands
* Generating code from instructions
* Working in the cloud or locally

Codex can *read, edit and run code*, helping you develop faster and understand complex projects 

---

# Requirements

Before starting, you need:

* To have installed:

  * Visual Studio Code [https://code.visualstudio.com/download](https://code.visualstudio.com/download) for: Linux, Microsoft, MAC OS ([See my tutorial for Linux](https://facilitarelsoftwarelibre.blogspot.com/2026/04/como-instalar-visual-studio-code-en-linux.html))
  * or Cursor / Windsurf
* To have a ChatGPT account (Plus or higher)
* Internet connection

---

# 📥 Installing Codex (Step by step)

## 🔎 Step 1: Find the extension


1. Open Visual Studio Code
2. Go to **Extensions** (blocks icon or `Ctrl+Shift+X`)
3. Type: `Codex`
4. Select: **Codex - OpenAI's coding agent**

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj2GLwC2gUq9-kYeyEuF8RBj8mCB_LNEcv9GTSFEJPbWDYSJGB27SSrdNI2BP3KxEFpzokywuV3pmHnysGHdn06eD4upWbvThb8Vy6NqyGtM7KieoutKVWpwCG6v5qnJ_uDQZ2BPMvhiMQPIaPnNY119Mi0Ho_FGFXICwOBrL-Q_oSqfQO_6fMiPsdJwjk/s1054/CODEX%20en%20extensiones%20de%20VS%20Code.png =780x)

---

## Step 2: Install

1. Click on **Install**
2. Wait a few seconds

---

## Step 3: Sign in

After installing:

1. Open the Codex panel (right side)
2. Click on:

👉 **Sign in with ChatGPT**

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgVG5Ohfj_KPK-JlK9zOYhF-mzLEVFk8c-Gp2SOMmhEYJGGWsCDCW4sIyVcdmF6fNC9DyFnG8reOsRMWLmx_PC-dPrt2ULvboJ9zceU_EdZRReIsFbwqFR1zg8uRhI_KCeQVu41LscKSbRkCZ6BPslMXq_MKNHK9StmLxk1I-w3o3rOHfCR-9DJtOs-u4I/s1014/Sign%20in%20in%20CODEX%20with%20ChatGPT.png =780x)

You can also use:

* API Key 

---

### Two ways to use Codex (very important)

### Using your ChatGPT account (Sign in with ChatGPT)

👉 **You do not pay extra directly for each use**

* Included in plans such as:

  * Plus
  * Pro
  * Business
  * You already have an **included usage limit**

📌 According to the documentation:

* Usage comes included with your ChatGPT plan. For a normal user, ChatGPT Plus is enough.

### In this mode:

* You do not need an API Key
* You are not charged per request
* But there are limits (tokens, speed, etc.)

---

### Using API Key

👉 **Here you do pay per use**

* Each request consumes:

  * tokens
  * processing
  * It is billed according to usage

💰 Example:

* Generating long code
* Using "Agent (Full Access)"
* Running tasks in the cloud

👉 All of that consumes API

### Important advice

> If you use Codex by signing in with your ChatGPT account, you normally will not pay extra, since it is included in your plan.
> But if you use an API Key, usage is billed separately according to consumption.

---

# Where does Codex appear?

* It opens in the **right panel of the editor**
* You can move it if you want

📌 If it does not appear:

* Restart VS Code
* Or look for the Codex icon in the sidebar

---

# First use of Codex

When it is already installed, open the folder where you have a program, for example a GitHub repository, there you can:

### Write instructions such as:

```
Analyze the file I have open and its README.md, and update README.md with the new features and characteristics
```

```
Review the code of this file "ejemplo.py" and tell me what we can improve 
```

```
Explain this code to me
```

```
Optimize this script
```

etc

---

# Main features of Codex

## 1. Assisted programming

* You write in natural language
* Codex generates code automatically

---

## 2. Intelligent context

You can use open or selected files:

Example:

```
Use @app.py to create a new function
```

📌 Codex uses files as context automatically 

---

## 3. Work modes

Codex has 3 modes:

* **Chat** conversation only
* **Agent** modifies code automatically in a folder where you have several files that can be edited
* **Agent (Full Access)** — full access (use with care)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh73_exXPeeJGhPvGLwE8GxBFcG1xeTBwvYPUuIVnpOTzUSFktFaeVXSD2eUtje9zURZ8KF0mOFVVBA1fFf2cZ_qu2NnimM7IKgQ_HVRoAto2msFXvpEe1BafAsm9z4Oggv9cHw4ej3qmmVVI3-WkmeWmXEwjUVgC9QX6WqQg7KyENScjAXdhM2HLDD_84/s336/CODEX%20Full%20Access.png)

📌 This defines how much control Codex has 

---

## 4. Cloud execution

You can tell it:

👉 “Run this in the cloud

Codex can:

* Process heavy tasks
* Return results without blocking your PC

📌 It lets you delegate large jobs 

---

## 5. Image generation

Yes, Codex can also:

* Create UI images
* Generate assets
* Edit images, e.g.: "can you generate an svg logo for the program I have open?"

---

# Important commands

From the palette (`Ctrl+Shift+P`):

* Create new chat
* Add file to context
* Open Codex panel

📌 Example:

* `chatgpt.newChat`
* `chatgpt.openSidebar`

---

# Keyboard shortcuts

You can configure custom shortcuts:

1. `Ctrl+Shift+P`
2. Search: **Keyboard Shortcuts**
3. Type: Codex
4. Assign keys

---

# Compatibility with other IDEs

Codex also works in:

* Cursor
* Windsurf
* JetBrains (IntelliJ, PyCharm, others)

📌 It has official integration for several environments 

---

# 🔥 PRO Tips

* Use open files as context
* Start with simple prompts
* Use Agent mode to automate
* Use cloud for heavy tasks
* Adjust the “reasoning level according to complexity

📌 You can choose between low, medium and high effort 

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgyCHVYn2FJTPTVmi0K3iOLlI96F1N8v6obC8YPFzMDtL2Pr3x2AdK10Qa5fOWhJjb0-pYM1SztWezd8fs5dIGEvMpVNJE0pd1MyEouN0R0zNA968Ez6XheuOzsnGi8d5rDnvpNlB4930XX6aYQygIaLwjdxc5DowDtD0wLkfIfP1ra3HnpdIz3ba1fpFg/s314/Razonamientos%20disponibles%20de%20CODEX.png)

---

# 🎯 Conclusion

Codex is not just an extension. It is an **intelligent programmer inside your editor**.

💡 If you program in:

* Python
* C++
* JavaScript
* Bash
* PyQt6

👉 Codex can help you **speed up your entire workflow**

---

# Queries:


**Codex**  
[https://developers.openai.com/codex/ide](https://developers.openai.com/codex/ide)
