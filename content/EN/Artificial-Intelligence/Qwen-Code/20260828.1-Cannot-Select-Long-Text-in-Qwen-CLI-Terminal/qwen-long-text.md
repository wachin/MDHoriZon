---
description: "If you use Qwen Code CLI from a terminal on Linux, you may have encountered a very annoying problem: when Qwen generates a response that takes up…"
tags:
  - linux
  - konsole
  - python
  - github
alternate: ES/Inteligencia-Artificial/Qwen-Code/20260828.1-en-Qwen-CLI-no-puedo-seleccionar-texto-extenso-en-la-terminal/qwen-texto-largo
---
# How to fix the long text selection problem in Qwen Code CLI on Linux

![](images/Designer.webp)

If you use **Qwen Code CLI** from a terminal on Linux, you may have encountered a very annoying problem: when Qwen generates a response that takes up many lines, **you cannot select it completely with the mouse by clicking at the beginning and dragging down**.

The problem becomes especially noticeable when the response is much longer than the visible area of the terminal.

In a normal terminal, such as **Konsole**, you can start selecting text, hold down the left mouse button, and move the cursor to the bottom edge. The terminal *autoscrolls* automatically and lets you continue selecting as it goes down through the content.

However, when running Qwen Code, this behavior may disappear.

The result is quite frustrating: you can only select the visible part of the response. If you want to copy a complete long response, you end up having to copy it **in several pieces**, scroll down manually, and repeat the process.

That means a considerable waste of time.

The good news is that we can fix this behavior by changing two Qwen Code options.

---

## The problem

Suppose Qwen generates a response like this:

```text
Línea 1
Línea 2
Línea 3
...
Línea 100
...
Línea 200
...
Línea 300
```

The response is much longer than the screen.

Normally, in Konsole we could do:

1. Put the mouse at the beginning of the response.
2. Hold down the left button.
3. Drag down.
4. Reach the bottom edge of the window.
5. Konsole starts scrolling automatically.
6. We keep dragging and select all the content.

But Qwen Code can use its own display system and capture mouse events.

This means **Qwen handles the selection instead of letting the terminal handle it directly**.

As a consequence, selection can be limited to the visible area.

---

# Before changing anything: check that the problem is Qwen

It is very easy to check.

In the same terminal where you normally run Qwen, run:

```bash
seq 1 500
```

This command simply prints the numbers from 1 to 500.

Now try to select from a line near the beginning to the end:

* click at the beginning;
* hold down the left button;
* drag down;
* let the terminal *autoscroll*.

If you can reach number 500 and copy everything correctly, then **your terminal's selection function is working perfectly**.

The problem is related to the way Qwen Code is handling the terminal.

---

# The solution

Qwen Code has options related to the terminal buffer and mouse event capture.

The two options we are interested in are:

```json
"useTerminalBuffer": false,
"mouseTracking": false
```

The first one makes Qwen not use its internal buffer/viewport to display the history.

The second one makes Qwen stop capturing mouse events.

This way, the terminal takes charge of text selection again.

In a terminal such as Konsole, this lets you recover the normal selection and *autoscroll* behavior.

---

# 1. Locate the Qwen Code configuration

On Linux, the global Qwen Code configuration is normally found at:

```text
~/.qwen/settings.json
```

You can check that the file exists by running:

```bash
ls -l ~/.qwen/settings.json
```

You can also locate it with:

```bash
find ~/.config ~/.qwen -name settings.json -print 2>/dev/null
```

In our case, the relevant file was:

```text
/home/wachin/.qwen/settings.json
```

---

# 2. Make a backup

Before modifying the file, it is advisable to make a copy:

```bash
cp ~/.qwen/settings.json ~/.qwen/settings.json.backup
```

That way we can easily restore it if we make a mistake.

---

# 3. Open the file

You can use any text editor.

For example:

```bash
nano ~/.qwen/settings.json
```

Look for the section:

```json
"ui": {
```

You may have other options inside it.

For example:

```json
"ui": {
  "autoModeAcknowledged": true,
  "feedbackLastShownTimestamp": 1787593571911
},
```

You do not need to delete those options.

We simply add the two new ones.

The result will be:

```json
"ui": {
  "autoModeAcknowledged": true,
  "feedbackLastShownTimestamp": 1787593571911,
  "useTerminalBuffer": false,
  "mouseTracking": false
},
```

## ⚠️ Important: be careful with API keys

Before sharing your `~/.qwen/settings.json` file to ask for help, **review it carefully**.

Qwen Code can store API keys directly inside this file, for example inside the section:

```json
"env": {
  "QWEN_CUSTOM_API_KEY_...": "TU_CLAVE_API"
}
```

These keys can provide access to artificial intelligence services and, depending on the provider, could generate **consumption or charges on the associated account**.

### Never publish your API keys

You must not publicly copy and paste the full content of:

```text
~/.qwen/settings.json
```

on:

* GitHub
* GitLab
* forums
* Reddit
* blogs
* screenshots
* videos
* public chats
* bug reports

Nor should you include them when asking for help to solve a Qwen Code problem.

If you need to show your configuration, first replace the keys with something like:

```json
"env": {
  "QWEN_CUSTOM_API_KEY_EXAMPLE": "REDACTED"
}
```

or:

```text
"QWEN_CUSTOM_API_KEY_...": "********"
```

### What to do if you already published a key?

If you accidentally published an API key, **it is not enough to delete it from the file or delete the message**.

You must go to the corresponding provider's panel and:

1. **Revoke or delete the exposed key.**
2. Create a new key if you still need to use that service.
3. Update the Qwen Code configuration with the new key.
4. Check the account's recent consumption or activity in case the key was used by someone else.

### Also pay attention to other files

Keys do not necessarily have to be only in `settings.json`. Depending on how you configured Qwen Code, there may be environment variables, `.env` files, or other configuration files that contain credentials.

That is why, as a general rule:

> **An API key must be treated like a password: never publish it or share it.**

For this tutorial we only need to modify the `"ui"` section of `settings.json`. **It is not necessary to share the `env`, provider, authentication, or any other section that contains private information.**


### Watch out for the comma!

This point is important.

The following line:

```json
"feedbackLastShownTimestamp": 1787593571911,
```

needs a comma because other properties come after it.

This would be **incorrect**:

```json
"feedbackLastShownTimestamp": 1787593571911
"useTerminalBuffer": false,
```

because the comma is missing.

It must be:

```json
"feedbackLastShownTimestamp": 1787593571911,
"useTerminalBuffer": false,
```

---

# 4. Do not use `#` comments inside JSON

Another important thing is that `settings.json` uses JSON format.

Therefore, we must not put things like:

```json
# resto del código
```

or:

```json
// resto del código
```

inside the file.

Comments are not part of standard JSON.

---

# 5. Check the JSON before starting Qwen

This is a good practice and can save us problems.

Run:

```bash
python3 -m json.tool ~/.qwen/settings.json >/dev/null && echo "JSON OK"
```

If everything is correct, the following will appear:

```text
JSON OK
```

If there is any syntax error, Python will indicate it.

This is especially useful because a small error, such as forgetting a comma, can make Qwen reject the file.

---

# 6. Restart Qwen Code

Close Qwen Code completely and start it again.

For example:

```bash
qwen
```

The new options will be loaded when starting Qwen.

---

# 7. Test the selection

Now generate or wait for a response long enough to exceed several screens.

Then:

1. Put the mouse at the beginning of the response.
2. Hold down the left button.
3. Drag down.
4. When you reach the bottom edge, keep dragging.
5. The terminal should scroll automatically.
6. Continue until you reach the end.
7. Release the button.
8. Copy with `Ctrl+C` or through the terminal's context menu.
9. Paste the content into a text editor.

In our case, after applying these two options we were able to select **a complete long Qwen response**, scrolling automatically to the bottom, and then paste it complete into a text editor.

---

# What exactly do these two options do?

## `useTerminalBuffer`

```json
"useTerminalBuffer": false
```

Qwen Code can use its own buffer/viewport to handle the display of its history.

By setting:

```json
"useTerminalBuffer": false
```

we tell it not to use that behavior and allow the terminal to handle its own *scrollback*.

This is important because we want **Konsole** to be the one controlling text selection and scrolling.

---

## `mouseTracking`

```json
"mouseTracking": false
```

This option prevents Qwen from capturing mouse events.

Instead of Qwen handling mouse dragging, the terminal can receive those events directly.

That is why we can use Konsole's normal selection functions again.

---

# Why doesn't `Shift + drag` always solve the problem?

Qwen Code's documentation contemplates using `Shift` to access the terminal's native selection.

However, in certain combinations of Qwen Code version, terminal, and configuration, that method may not provide the expected behavior.

In our specific test with Konsole:

```text
Shift + drag
```

did not solve the problem.

Instead:

```json
"useTerminalBuffer": false,
"mouseTracking": false
```

did solve it completely.

That is why this configuration is more practical for those who prefer **the terminal to be responsible for text selection**.

---

# What is lost by disabling these options?

There is a small trade-off.

By disabling mouse capture, some specific Qwen features related to mouse interaction may stop working as before.

For example, certain navigation or interaction functions with Qwen's content may depend on Qwen receiving mouse events.

But if your priority is to be able to **select and copy long responses easily**, especially when working with code, documentation, or extensive AI agent responses, recovering the terminal's native selection can be much more useful.

---

# Restore the original configuration

If you want to go back, you can restore the backup you made:

```bash
cp ~/.qwen/settings.json.backup ~/.qwen/settings.json
```

Then restart Qwen Code.

---

# A simple solution for a very annoying problem

This problem may seem small, but when we regularly work with AI agents from the terminal, it can become a huge annoyance.

A Qwen response can contain:

* hundreds of lines of code;
* build logs;
* test results;
* instructions;
* documentation;
* diffs;
* long analyses;
* terminal commands.

Having to select and copy everything **in small fragments**, advance manually through the terminal, and repeat the process is unnecessarily slow.

With:

```json
"useTerminalBuffer": false,
"mouseTracking": false
```

we can give control of selection back to the terminal.

In our case, this allowed us to return to the behavior we expected from a terminal such as Konsole:

**select → drag to the bottom → autoscroll → copy everything.**

And the best part is that we do not need to change any Konsole setting or install additional software.

---

## Final configuration

The relevant part of `~/.qwen/settings.json` should look like this:

```json
"ui": {
  "autoModeAcknowledged": true,
  "feedbackLastShownTimestamp": 1787593571911,
  "useTerminalBuffer": false,
  "mouseTracking": false
},
```

The other Qwen Code settings —models, providers, API, permissions, MCP, etc.— can remain as they were.

**Important:** do not copy the personal options that may appear in a `settings.json` example; only add the two terminal-related options to your own configuration.

---

## Result

After applying the change, Qwen Code can continue working normally as an AI agent, but text selection is back under the terminal's control.

That way we can copy a complete response even if it takes up many screens, without having to turn a simple copy-and-paste task into a several-minute manual process.
