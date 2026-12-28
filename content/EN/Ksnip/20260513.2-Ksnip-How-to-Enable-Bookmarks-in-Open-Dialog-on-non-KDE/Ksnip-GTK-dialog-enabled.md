---
description: "If you use Ksnip on Linux that is not KDE or KDE-based, you may have wondered:"
tags:
  - ksnip
  - file dialog
  - bookmarks
  - xfce
alternate: ES/Ksnip/20260513.2-Ksnip,-cómo-habilitar-marcadores-en-diálogo-“Abrir”-en-no-KDE/Ksnip-habilitado-dialogo-GTK
---
## Ksnip, how to enable bookmarks and file search in the “Open” dialog on non-KDE desktops (XFCE, Fluxbox, etc.)

![](images/Portada.webp)

If you use Ksnip on Linux that is not KDE or KDE-based, you may have wondered:

> “Why can't I drag folders to favorites?”
> “Why is the sidebar empty?”
> “Why can't I search for files?”

I myself have been using Linux for years and had never clearly heard the term:

> **“file dialog”**

until I researched Ksnip's source code.

---

# What is a “file dialog”?

A **file dialog** is the window that appears when you click:

* Open
* Save
* Export
* Select folder

That is, the typical window where you see:

* folders
* files
* sidebar
* favorites/bookmarks
* search

Example:

* “Open image”
* “Save screenshot”
* “Export file”

---

# The big detail almost nobody explains

Many Linux applications **do NOT create their own window to open files**.

They actually use the one provided by:

* Qt
* GTK
* KDE
* the operating system
* the desktop environment

And that is where the problem lies.

---

# Ksnip uses Qt's file dialog

Qt is the framework Ksnip is made with.

By default, Ksnip uses Qt's file dialog.

On KDE desktops that normally works very well.

But on lightweight desktops such as:

* XFCE
* Fluxbox
* Openbox
* JWM

problems can occur such as:

* empty sidebar
* no bookmarks
* no search
* poor integration

And that makes many people think:

> “Ksnip is broken”

but the real problem is the file dialog Qt decided to use.

---

# Why does it work on KDE?

Because KDE uses Qt/KDE technologies natively.

So Ksnip automatically inherits:

* favorites
* places
* bookmarks
* search
* full integration

That is why many KDE users never notice the problem.

---

# The solution: force the GTK3 dialog

The solution is incredibly simple.

Make Qt use the GTK3 system for the file dialog:

```bash
QT_QPA_PLATFORMTHEME=gtk3 ksnip
```

---

# What changes with that?

Automatically, you get:

✔ Bookmarks
✔ Favorites
✔ File search
✔ Better integration with XFCE
✔ Better integration with Fluxbox
✔ Functional sidebar

It even works very well in minimalist X11 window managers. I tested it myself on:

* XFCE
* Fluxbox

and it works perfectly.

---

# How to make it permanent (RECOMMENDED)

Do NOT modify the original system file.

The best practice on Linux is to copy the launcher to the local user.

---

# 1. Copy the Ksnip launcher

Run:

```bash
cp /usr/share/applications/org.ksnip.ksnip.desktop ~/.local/share/applications/
```

This way, if the system updates Ksnip, you won't lose the changes.

---

# 2. Edit the launcher

**Note:** Make sure you have Gedit installed.

Open the file:

```bash
gedit ~/.local/share/applications/org.ksnip.ksnip.desktop
```

Find this line:

```ini
Exec=ksnip
```

and change it to:

```ini
Exec=env QT_QPA_PLATFORMTHEME=gtk3 ksnip
```

---

# 3. Optional: also fix the shortcuts

Further down you will see:

```ini
Exec=ksnip -r -c
Exec=ksnip -l -c
Exec=ksnip -m -c
Exec=ksnip -a -c
```

You can change them too.

Example:

```ini
Exec=env QT_QPA_PLATFORMTHEME=gtk3 ksnip -r -c
```

Do the same with the other lines.

---

# Fixed file (example)

```ini
[Desktop Entry]
Type=Application
Exec=env QT_QPA_PLATFORMTHEME=gtk3 ksnip
Icon=ksnip
Terminal=false
StartupNotify=false
Name=ksnip
GenericName=ksnip Screenshot Tool
Categories=Utility;

[Desktop Action Area]
Exec=env QT_QPA_PLATFORMTHEME=gtk3 ksnip -r -c

[Desktop Action LastArea]
Exec=env QT_QPA_PLATFORMTHEME=gtk3 ksnip -l -c

[Desktop Action FullScreen]
Exec=env QT_QPA_PLATFORMTHEME=gtk3 ksnip -m -c

[Desktop Action Window]
Exec=env QT_QPA_PLATFORMTHEME=gtk3 ksnip -a -c
```

---

# Alias to use it from the terminal

If you want it to ALWAYS run fixed from the terminal:

Open:

```bash
gedit ~/.bashrc
```

and add:

```bash
alias ksnip='QT_QPA_PLATFORMTHEME=gtk3 ksnip'
```

Then reload:

```bash
source ~/.bashrc
```

---

# How to make it start automatically in minimalist window managers, for example Fluxbox

in the file

.fluxbox/startup

place this line there:

QT_QPA_PLATFORMTHEME=gtk3 ksnip &

save and close

**Note:** In that file, commands must always go at the end with "&", otherwise everything that should run below it will not be executed
