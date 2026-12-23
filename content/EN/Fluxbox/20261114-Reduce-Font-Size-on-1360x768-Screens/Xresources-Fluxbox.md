---
description: "If you use Fluxbox on monitors with resolutions like 1360x768 or 1366x768, it is very common to notice that both the window manager menus and the letters…"
tags:
  - linux
  - fluxbox
alternate: ES/Fluxbox/20261114-Reducir-tamaño-fuentes-pantalla-1360x768/Xresources-Fluxbox
---
# How to Reduce Font Size in Fluxbox (Ideal for 1360x768 Screens)

![](images/Portada.webp)

If you use **Fluxbox** on monitors with resolutions like **1360x768** or **1366x768**, it is very common to notice that both the window manager menus and the letters in applications look slightly large, taking away useful screen space.

Unlike full desktop environments, Fluxbox does not include a graphical panel for scaling the interface. However, we can adjust the global size of all typefaces cleanly and permanently by modifying the **DPI** value in the X11 graphics server through the `~/.Xresources` file.

### Step 1: Set the DPI value in `.Xresources`

Open a terminal and create or edit the `.Xresources` file in your home folder:

```bash
nano ~/.Xresources

```

Add the following line to the file:

```text
Xft.dpi: 84

```

> **Note about the values:** The standard value on most Linux systems is `96`. Lowering it to `84` or `80` proportionally reduces the size of all fonts without distorting them. You can try different numbers until you find the one that best suits your eyesight.

Save the changes in `nano` by pressing `Ctrl + O`, then `Enter`, and exit with `Ctrl + X`.

---

### Step 2: Apply the changes by closing the session

Log out and log back in to see the changes

---

### Step 3: Make the change permanent at login

Fluxbox does not always load the `~/.Xresources` file automatically at startup, so we must make sure to include it in its startup script.

Open Fluxbox's `startup` file:

```bash
nano ~/.fluxbox/startup

```

Look for the final line that says `exec fluxbox` and, **just before that line**, add the instruction `xrdb -merge ~/.Xresources &`. The end of the file should look like this:

```bash
# Load font and DPI configuration
xrdb -merge ~/.Xresources &

# Start Fluxbox
exec fluxbox

```

Save and close the editor (`Ctrl + O`, `Enter`, `Ctrl + X`).

---

### Step 4: Reload Fluxbox

Finally, right-click anywhere empty on the desktop to open the Fluxbox menu and select **Reconfigure** (or run `fluxbox-remote reconfigure` in the terminal).

Both Fluxbox's taskbar, clock, and window titles and your applications will now look much more compact and make better use of the screen.

---
