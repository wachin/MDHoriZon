---
description: "If you have ever needed to take screenshots of LibreOffice Draw in English for a tutorial, an article, or simply because you prefer…"
tags:
  - libreoffice
  - terminal
  - languages
alternate: ES/LibreOffice/20261130-lanzar-LibreOffice-Draw-en-inglés-desde-la-terminal/libreoffice-en-inglés-comando
---
# How to Launch LibreOffice Draw in English from the Terminal (and Why It Will Be Useful to You)

![](images/Portada.webp)

If you have ever needed to take screenshots of LibreOffice Draw in English for a tutorial, an article, or simply because you prefer to work with the interface in another language, you have surely found that changing the language of the whole suite is a tedious process.

The good news is that **you do not need to change the global LibreOffice configuration**. You can launch Draw in English directly from the terminal with a single command.

## The Quick Solution

Open a terminal and run:

```bash
LANG=en_US.UTF-8 libreoffice --draw
```

Or, if you prefer to force the language regardless of the system configuration:

```bash
LC_ALL=en_US.UTF-8 libreoffice --draw
```

That's it. LibreOffice Draw will open with its menus, toolbars, and dialogs in English, while the rest of your system remains in Spanish.

---

## What Does Each Part of the Command Do?

| Part | Meaning |
|-------|-------------|
| `LANG=` or `LC_ALL=` | Environment variables that tell the program which language to use for this run only. |
| `en_US.UTF-8` | The United States English locale with UTF-8 encoding. |
| `libreoffice` | The executable of the office suite. |
| `--draw` | Tells it to open the **Draw** module (vector drawing) directly, skipping the start menu. |

---

## Other Useful Variants

### 1. Using `env` (more explicit)
```bash
env LANG=en_US.UTF-8 libreoffice --draw
```

### 2. With LibreOffice's internal option
In some versions you can also try:
```bash
libreoffice --draw -env:Lang=en-US
```

### 3. If `en_US.UTF-8` is not installed
Try:
```bash
LANG=en_US libreoffice --draw
```
Or even with the generic locale:
```bash
LANG=C libreoffice --draw
```

> **Tip:** To see which locales are available on your system, run:
> ```bash
> locale -a | grep en_US
> ```

---

## Practical Use Cases

### 📸 Tutorials and Screenshots
If you are writing a tutorial (like me, for example, documenting LibreOffice icons for a PyQt6 program), having the interface in English makes screenshots universal and easy to understand for an international audience.

### 🆘 Technical Support
When you need to follow an official LibreOffice guide that is in English, having the program in the same language makes it easier to find menus exactly as they appear in the documentation.

### 🧪 Development and Testing
If you develop extensions, macros, or scripts that interact with LibreOffice, launching the application in a specific language helps you test that everything works correctly without depending on the user's regional configuration.

---

## How to Make It Permanent (Optional)

If you always want LibreOffice to open in English, you can add this line to your `~/.bashrc` or `~/.profile`:

```bash
export LANG=en_US.UTF-8
```

Then restart the terminal or run:
```bash
source ~/.bashrc
```

Although personally I recommend using it only when you need it, so as not to affect other programs on the system.
