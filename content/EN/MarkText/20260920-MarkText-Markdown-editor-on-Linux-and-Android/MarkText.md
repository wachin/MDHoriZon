---
description: "I found MarkText, and the surprise was big: on my machine it runs as smoothly as Obsidian. I notice no difference."
tags:
  - marktext
  - markdown
  - linux
  - android
  - obsidian
alternate: ES/MarkText/20260920-MarkText-editor-markdown-en-Linux-y-Android/MarkText
---
# MarkText, a Markdown editor that runs as fast as Obsidian on Linux (and that also lives on Android)

![](images/Designer.webp)

I found **MarkText**, and the surprise was big: on my machine it runs **as smoothly as Obsidian**. I notice no difference. And the best part came later: there is an **Android fork** that I tried for several hours in a row a few weeks ago, and it works so well that it is now my editor on my phone.

---

## What is MarkText

|                 |                                                                         |
| --------------- | ----------------------------------------------------------------------- |
| **What it is**  | A simple and elegant Markdown editor, with **live preview**             |
| **License**     | **MIT** (truly open source, use it however you want)                    |
| **Platforms**   | Linux, macOS, and Windows                                               |
| **Popularity**  | More than **61,000 stars** on GitHub                                    |
| **Repository**  | <https://github.com/marktext/marktext>                                  |

### What it includes

- **Full CommonMark + GFM**: tables, task lists, strikethrough, autolinks.
- **Live preview**: it is not a panel on the side; the document _looks formatted while you type_, and the
  Markdown syntax appears when you put the cursor over it. It is the same concept as Obsidian's "Live Preview".
- **Math with KaTeX**, **diagrams with Mermaid**, charts with **Vega/Vega-Lite**, **PlantUML** diagrams.
- **Code highlighting with Prism** and optional line numbers.
- **Footnotes** (`[^1]`), YAML **frontmatter**, **reference links**.
- **Search and replace with regular expressions**.
- **Tabs**, light/dark themes, and **11 languages** — including **Spanish**.
- **Export to PDF and styled HTML** with `Ctrl + Alt + E`.

---

### Honest comparison

This is **my personal experience**, not a scientific measurement:

| Criterion | MarkText | Obsidian | VNote |
| --- | --- | --- | --- |
| Smoothness with large files and several tabs | ✅ Excellent, with several tabs open | ✅ Excellent, with several tabs open | A bit heavy with several tabs open |
| License | **MIT** (open) | Closed source (free for personal use) | LGPL-3.0 (open) |
| Live preview | ✅ | ✅ | ✅ |
| Android application | ✅ (fork of the same engine, see below) | ✅ (official app) | ❌ |
| Native or web | Electron | Electron | **Native C++** |
| Ideal for | Writing Markdown and publishing it | Linked notes and knowledge bases | Notes and notebooks |

**Watch out for a prejudice:** the fact that VNote is native (C++) and MarkText is Electron does not automatically mean VNote is faster. On _my_ machine the opposite happened. Architecture is not performance.

---

## Install MarkText on Linux (step by step)

### 1. Download the package

Go to the downloads page: <https://github.com/marktext/marktext/releases>

You will find, among others:

| File                            | Size    | For whom                                                                  |
| ------------------------------- | ------- | ------------------------------------------------------------------------- |
| `marktext-linux-x.y.z.AppImage` | ~150 MB | Any distribution, without installing anything (just give it execute permissions) |
| `marktext-linux-x.y.z.deb`      | ~115 MB | Debian, Ubuntu, Mint, Pop!\_OS…                                           |

**Two important notices:**

1. The **0.20.0 branch is in _release candidate_** (RC): it is the one that brings the new engine and it is the one I use.
   If you prefer something more conservative, the **latest stable version is 0.19.1** (June 2026). You can install it from the same page by looking for that tag.
2. The project is **active**: new versions come out regularly.

### 2A. Install the .deb (what I did)

```bash
cd ~/Descargas
sudo apt install ./marktext-linux-*.deb
```

It installs to `/opt/marktext` and creates the launcher in the applications menu.

### 2B. Or use the AppImage (without installing)

If you do not want to use the terminal, just right-click it, mark it as executable in the properties tab, then close it and double-click it and it opens

And if you want to do it from the terminal, for example:

```bash
cd ~/Descargas
chmod +x marktext-linux-*.AppImage
./marktext-linux-*.AppImage
```

If you like it that way, move the file to a fixed folder (`~/Apps`, for example).

**An AppImage is not installed**: by design it is a portable file that does not create a menu entry, icon, or
file association. That is an advantage (you carry it on a flash drive and it works), but if you want it in the menu
you have two paths:

1. **By hand** (without installing anything): create `~/.local/share/applications/marktext.desktop` with this:

   ```ini
   [Desktop Entry]
   Type=Application
   Name=MarkText
   Exec=/home/TU_USUARIO/Apps/marktext.AppImage %U
   Icon=/home/TU_USUARIO/Apps/marktext.png
   Terminal=false
   Categories=Office;TextEditor;
   MimeType=text/markdown;
   ```

You can extract the icon from the AppImage itself with `./marktext.AppImage --appimage-extract`, and copy the PNG that appears in `squashfs-root/`.

2. **With a tool**: [AppImageLauncher](https://github.com/TheAssassin/AppImageLauncher) moves the
   AppImage to `~/Applications`, extracts the icon, and creates the entry automatically. Note: **it is not in the
   Debian or Ubuntu repositories** (you have to download its `.deb` from its releases page, and the current version
   is a *beta*). **Gear Lever**, which is in Flathub, does the same.

**If you use the `.deb` package, none of this is needed**: the package already leaves the menu entry, the icon, and
the `.md` file association. That is the route I used.

### 3. First settings I recommend

1. **Theme**: Preferences → _Theme_. Dark is comfortable for long sessions.
2. **Typography and size**: increase the font size a little and choose a monospaced font for code.
3. **Open a whole folder**, not loose files: `File → Open Folder`. That way you have the document tree on the
   left and you navigate as in any project editor.
4. **Look at the shortcuts**: they are in _Preferences → Keybindings_, almost all of them can be changed. The one I use most:
   `Ctrl + Alt + E` to **export to PDF**.
5. **Focus**: if you get distracted, enable focus mode to dim the rest of the text.

---

## MarkText on Android: the fork that made it possible

MarkText is for desktop. But the editing engine (**Muya**) is an independent web component, and someone
built an Android app on top of it:

|                    |                                                |
| ------------------ | ---------------------------------------------- |
| **Repository**     | <https://github.com/Renakoni/marktext-android> |
| **License**        | **MIT**                                        |
| **Latest version** | v0.2.1 (August 2026)                           |
| **Download**       | `marktext-android-v0.2.1.apk` — **only 7 MB**  |
| **Technology**     | Vue 3 + **Capacitor**                          |

### How to install it

1. Go to the **releases** page: <https://github.com/Renakoni/marktext-android/releases>
2. Download the `.apk` and, if you want, its `.sha256` to check the integrity.
3. On Android, allow **installing applications from unknown sources** for your browser or file manager.
4. Open the APK and install it.

### My experience

I tried it for **several hours in a row** with real documents: opening, editing, moving through the text, changing documents. **Perfect.** No stutters, no crashes, no keyboard getting stuck. For writing Markdown on the phone it is the best I have tried.

**Two honest notes:** it is a fork by an independent developer with ~130 stars, so it does not have Obsidian's backing; and it is not "full MarkText" on the phone, but the same editing approach adapted to a touch screen. Even so, it works.

---
