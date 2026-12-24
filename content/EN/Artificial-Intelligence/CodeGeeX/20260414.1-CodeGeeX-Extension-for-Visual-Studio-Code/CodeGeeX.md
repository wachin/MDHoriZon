---
description: "CodeGeeX is an artificial intelligence programming assistant that:"
tags:
  - linux
  - kde
  - fluxbox
  - gnome
alternate: ES/Inteligencia-Artificial/CodeGeex/20260414.1-CodeGeeX-extension-Visual-Studio-Code/CodeGeeX
---
# How to install CodeGeeX in Visual Studio Code (Windows, Linux, MAC)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhfJ7ZdhRumeuJ3cR7ESdV0QMlaTk1vd413dM3jaSubzE-nvBkjda7nRx_WdZfnmRE0DKwJSGd2TD2m9MwMEkbD8lyxBvPqWeCF7qbXSHnItCJ6r-X-pJbp3FiBlHWpLZ84ygqX9IljG8VeyfIwqHC_m_gxzY6vtqrdLlGj6l4g0hpM3uOAQKf5pg6bVjo/s1536/Portada.jpg)

## What is CodeGeeX?

**CodeGeeX** is an artificial intelligence programming assistant that:

* Completes functions while you type
* Translates code between languages
* Explains code
* Generates unit tests
* Fixes errors (bugs)

**CodeGeeX in Agent Mode **

* Generates code automatically (it can create one or several files inside the project folder as needed)
* Edits code in a folder that you have previously given permission to edit
* Can analyze all the files that are in a project folder, and ask it to make changes

👉 It supports **more than 100 languages** and works in VS Code and other IDEs 

**But**: It is not good for large tasks, and it expires very quickly

---

## Requirements

Before starting you need:

* VS Code installed (Linux, Microsoft, MAC OS) ([see my tutorial for Linux](https://facilitarelsoftwarelibre.blogspot.com/2026/04/como-instalar-visual-studio-code-en-linux.html))
* Internet connection
* Free account at Z [https://chat.z.ai/](https://chat.z.ai/)

---

### Is it cheaper than ChatGPT or Claude?

**Yes, and in fact, for you right now it is FREE.**

*   **ChatGPT (OpenAI):** If you want the powerful version (GPT-4) inside an application or using it a lot, they charge you a monthly subscription (approx. $20 USD or more).
*   **Claude (Anthropic):** Same, its most powerful version (Claude 3 Opus) is paid (approx. $20 USD).
*   **CodeGeeX:** It is free. You do not have a strict daily question limit like in the free versions of ChatGPT web.

### Is it "more powerful" if you pay?
This is nuanced. CodeGeeX is a model developed by Tsinghua University (China) and it is very competent, **but** in independent benchmarks (performance tests):

*   **ChatGPT (GPT-4)** and **Claude 3.5 Sonnet** are usually still considered the smartest and most capable models for very complex code.
*   **CodeGeeX** is incredibly powerful **for being free**, but it rarely surpasses GPT-4 in extremely difficult logical reasoning.

### 3. Where do you have to pay?

As an individual user of the extension in VS Code, **you should not pay**.

However, if you are a developer and want to create your own application using CodeGeeX's brain (integrate it into your own software), then yes you pay for the **API**. The official site is that of the parent company (Zhipu AI):

*   **Website:** [https://open.bigmodel.cn/](https://open.bigmodel.cn/) (Everything is in English and Chinese).
*   That is where you would buy "tokens" for business use.

### Do not pay anything yet, if

1.  Use the extension in VS Code as it is (free).
2.  Only consider paying for the **ChatGPT Plus ($20/month)** plan if you need the best level of intelligence possible. CodeGeeX is a fantastic and free tool, but it usually does not surpass ChatGPT's "top" model.

**In short:** Enjoy the free extension in VS Code, it is one of the best advantages of CodeGeeX over the other models that force you to pull out your credit card much earlier.

### Will CodeGeeX ever be powerful enough to develop code by editing a project inside VS Code?

That is the "end goal" of all programming AIs today, and the short answer is: **Yes, CodeGeeX (and its competitors) will reach that point, and in fact, they are already starting to do so.**

However, there is a huge difference between "writing a function" and "editing an entire project":

### 1. The current challenge: "Memory" (Context)

Today, CodeGeeX is excellent at looking at files you have open on the screen. But a real project has 100 or 1000 connected files.

*   **The problem:** If you ask it to rename a variable in VS Code, CodeGeeX (in its current free version) usually only looks at the current file. It does not know that this variable is used in 100+ other files and could break them.
*   **The solution (Future/Advanced present):** The AI needs to have the structure of **the whole project** in its memory (this is called increasing the "Context Window").

### 2. Will CodeGeeX achieve it?

**Yes.** CodeGeeX is evolving very fast (they are already on version 4, recently launched in China).

*   New versions of CodeGeeX are specifically designed to have a larger "memory", allowing it to read multiple files at once and understand how they connect.
*   This means that eventually you will be able to tell it: *"Change the color of the 'Login' button throughout the application"* and the AI will go to the HTML file, the CSS and the JS and change it in all three places automatically.

### 3. What can you do TODAY to simulate that future?

Even though the free version is not yet an "automaton" that controls your entire project, you can already use CodeGeeX inside VS Code to edit large parts of your code by following these advanced steps:

*   **Use "Chat" in CodeGeeX's "Agent Mode":**.- More indications below

### 4. The competitor to watch: Cursor

Although we are talking about CodeGeeX, I must mention that there is another editor based on VS Code called **Cursor**.

*   Cursor uses AI (Claude or GPT-4) and already lets you press `Ctrl + K` in a file and say *"Refactor this to make it faster"* and you edit the whole project.
*   **CodeGeeX wants to reach that level of integration inside VS Code.**

---

## Step 1: Install Visual Studio Code (if you don't have it)

Download it from the website:

[https://code.visualstudio.com/download](https://code.visualstudio.com/download)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh1ezQ0eoaAYDzML0eoAHOf627LHqpz_s4BkEw8Vo9y9QAKv2qIcDQJhMyuqbEHLjTT0IHOsySGGYcEqPqYGsFuIy6FeR9G_MwNdRXbu_ivWp0NDjM2pjUcGGuVlRQauthV4E_AdTXjp6Qf1xHzWPg7893vN91k2TMjU7r4Oxw3eVyxUNUoYMqCKt35sXo/s962/Descargar%20VS%20Code.png)

It is available for:

- Windows
- Linux
- Mac

On Linux, if you don't know how to install a deb, see this tutorial:

**How to install deb packages with gdebi kde-servicemenu-checkhash-installdebs qapt-deb-installer deb-installer**  
[https://facilitarelsoftwarelibre.blogspot.com/2016/09/instalar-paquetes-deb-con-gdebi.html](https://facilitarelsoftwarelibre.blogspot.com/2016/09/instalar-paquetes-deb-con-gdebi.html)  

---

## Step 2: Install the CodeGeeX extension

### ✔ Graphical method (recommended)

1. Open VS Code
2. Go to **Extensions (Ctrl + Shift + X)**
3. Search:

```
CodeGeeX
```

See also installation by command (if needed):

[https://marketplace.visualstudio.com/items?itemName=aminer.codegeex](https://marketplace.visualstudio.com/items?itemName=aminer.codegeex)

---

## Step 3: Start CodeGeeX and configure it

After installing:

1. You will see the CodeGeeX icon in the sidebar
2. Click there
3. The panel will open:

👉 **“Ask CodeGeeX”**

and to use **Agent Mode**, wait a little for it to load and that tab will appear available:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiULj6UJIISBm74_3mvfbWGzyy7JAPWU6nZLJj8bTb09UatsXWw7OffyeGmpg6FeXyvoBvR-cCO2KQlXIXvzxbWcE7Hbnp8cCW1A8SkgUnkyG-irit6F2Xlfhv6s6oMhxaG4co920dOfz7Tc3DUO87WXbz4lmfyqUtAHVGJdPXM-WpW8m2Kg4fvA_3kJWs/s991/CodeGeeX%20instalado.png)

### Move the panel to the right

I use this panel by moving it to the right panel, so that on the left side I keep the Explorer. To do this you simply right-click and click on "**Move to**" and "**Secondary Side Bar**" 

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhfoyZ33-8N3sSlqQhtCVr0GWneDqFhpbRbwRBPfnop3n85YB5eslWPRvIGj1Z26DZe1sb3zmWp3S-iYO9J2IEHcGka7L6uv_VQcwfamuK1Dtcp7u0-GdViS9_pCAi_wEck1LCb8Lk33j_1zdklFMJPhG1PGD_k08tRFex4cQAY8Bax5KGELCAYhRQfyJY/s994/Mover%20CodeGeeX%20a%20la%20barra%20secundaria.png)

and we will have CodeGeeX in the secondary panel, in **Agent Mode**:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjn6Z9YjqEAqe-442pNAjLZThQekIqXmmzVVXGFjF_wGGVj-IeU4H8EVfJl58_yN7endnqAuz_2jiVDNYsAARMdE-XNPCf-NaUlV2QrSwOk-l4RE3A3JX_hKEgkwxHquypvizW4-MAl9fQRb1Hc4xwSiTP43msWlIZ1vHIj9cxN7j4B0ame0nIpKMY85sI/s1115/CodeGeeX%20en%20el%20panel%20secundario,%20en%20Modo%20Agente.png)

there I am asking it something very important:

"Review this whole project and tell me what we can do to improve it"

or questions such as:

"How do I optimize this code?"

---

## Solution in lightweight environments (Fluxbox, Openbox, etc.)

If you use environments such as:

* Fluxbox
* Openbox
* JWM

This error may appear:

```
An OS keyring couldn't be identified
```

### Solution:

Run VS Code like this:

```bash
code --password-store="gnome-libsecret"
```

Or apply your permanent solution (launcher, alias, etc. 👍) as explained in the following entry:

**Visual Studio Code does not start, does not work with the CodeGeeX extension in Fluxbox**  
[https://facilitarelsoftwarelibre.blogspot.com/2026/04/visual-studio-code-no-arranca-no-funciona-con-la-extension-codegeex-en-fluxbox.html](https://facilitarelsoftwarelibre.blogspot.com/2026/04/visual-studio-code-no-arranca-no-funciona-con-la-extension-codegeex-en-fluxbox.html)

---

# Tips for using CodeGeeX

## 1. Intelligent autocomplete

* Start typing code
* Press **TAB** to accept suggestions 

---

## 2. Generate code from comments, the "Enter" trick

CodeGeeX does not always write the code immediately after writing the comment. Usually, you must tell it that you have finished writing.

1.  Write your comment: `# function that adds two numbers`
2.  **Press the `Enter` key** to go down to the next line.
3.  Wait a second (you will see text appear in a **gray**, faint color).
4.  If the gray text appears, press the **`Tab`** key to accept it.

### Check the file type

If it does not work, make sure your Visual Studio Code file has the correct extension.

*   If you are programming in Python, the file must be called `mi_script.py`.
*   If you are in a plain text file (`mi_script.txt`), CodeGeeX might not understand that it should write Python code and generate nothing.

### Check the extension status

Look at the bottom right corner of VS Code.

*   Do you see the CodeGeeX icon?
*   Sometimes it is necessary to click on it and **log in** for code generation to work, since it uses the cloud to process the request.

**Example**

Write this in a `.py` file:

```python
    # function that adds two numbers
```

Now, go down to the line below and press and wait a moment, and the code will appear (follow the previous steps)

---

### 3. Explain code

* Select code
* Right-click → CodeGeeX → “Explain”

Or use:

```
/explain
```

---

### 4. Add comments automatically

* Select code
* Right-click → CodeGeeX → “Add Comment”

---

### 5. Generate unit tests

* Select function
* Right-click → CodeGeeX → “Generate Tests”

Or use:

```
/test
```

---

### 6. Fix errors (bugs)

```
/fixbug
```
---

### 7. Inline Chat (inside the code)

Shortcut:

```
Ctrl + I
```

👉 It allows interacting directly in the code

---

### 8. Questions about repositories (@Repo)

You can ask about complete projects, while in a git repository:

```
@repo How does this module work?
```


# Start the Keyring service for VS Code

I have also added to the file:

.fluxbox/startup

the following content, in the middle, where the other programs that can be added to start at boot are:

```
# --- SOLUCIÓN AÑADIDA: Iniciar el servicio Keyring para VS Code ---
# Esto resuelve el error "An OS keyring couldn't be identified"
eval $(gnome-keyring-daemon --start --components=secrets) &
# -----------------------------------------------------------------------------
```

God bless you

---

# Queries

**CodeGeeX: AI Coding Assistant**  
[https://marketplace.visualstudio.com/items?itemName=aminer.codegeex](https://marketplace.visualstudio.com/items?itemName=aminer.codegeex)  

**CodeGeeX**  
[https://codegeex.cn/en-US](https://codegeex.cn/en-US)  
