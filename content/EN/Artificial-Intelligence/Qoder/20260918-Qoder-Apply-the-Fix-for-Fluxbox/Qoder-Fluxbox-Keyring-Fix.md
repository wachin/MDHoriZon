---
description: "I installed Qoder IDE on MX Linux 23 (based on Debian 12) and it opens, but since this one is based on VS Code: like Cursor and Kiro, in the latter I had to…"
tags:
  - qoder
  - fluxbox
  - mx-linux
  - keyring
alternate: ES/Inteligencia-Artificial/Qoder/20260918-Qoder-apliacar-el-fix-para-Fluxbox/Qoder_Fluxbox_Fix_Keyring
---
# Qoder on Fluxbox: how to apply the keyring fix on MX Linux 23 XFCE (Debian 12)

![](images/Portada.webp)

I installed Qoder IDE on MX Linux 23 (based on Debian 12) and it opens, but since this one is based on VS Code: like Cursor and Kiro, in the latter I had to apply a fix:

**Cursor does not start, does not work on Fluxbox on MX Linux 23 XFCE (Debian 12) - An OS keyring couldn't be identified for storing the encryption related data in your current desktop environment**  
[https://facilitarelsoftwarelibre.blogspot.com/2026/04/cursor-no-arranca-no-funciona-en-fluxbox-en-mx-linux-23-xce-debian12.html](https://facilitarelsoftwarelibre.blogspot.com/2026/04/cursor-no-arranca-no-funciona-en-fluxbox-en-mx-linux-23-xce-debian12.html)

So I better apply it from now on, but then I installed the Fluxbox window manager (same as in the case of Cursor and Kiro).

---

# Why could that happen?

When using Qoder on Fluxbox (and it can also happen on Openbox, JWM, IceWM, etc.):

* Fluxbox does not have a key manager (keyring)
* Qoder might use one to save credentials
* So it might fail or use weak encryption

---

# 🔧 DEFINITIVE SOLUTION

The solution is to force Qoder to use:

```
--password-store="gnome-libsecret"
```

Make sure you have installed:

```bash
sudo apt install libsecret-1-0 libsecret-tools gedit
```

**Note:** We will use Gedit to open files.

---

# METHOD 1: Modify the launcher (.desktop)

## 1. Copy the launcher

```bash
cp /usr/share/applications/qoder.desktop ~/.local/share/applications/
```

---

## 2. Edit it

```bash
gedit ~/.local/share/applications/qoder.desktop
```

Its content is this:

```ini
[Desktop Entry]
Name=Qoder IDE
Comment=Agentic Coding Platform for Real Software
GenericName=Code Editor
Exec=/usr/share/qoder/qoder %F
Icon=Qoder
Type=Application
StartupNotify=false
StartupWMClass=qoder
Categories=Development;IDE;
MimeType=application/x-qoder-workspace;
Actions=new-empty-window;
Keywords=qoder;

[Desktop Action new-empty-window]
Name=New Empty Window
Name[cs]=Nové prázdné okno
Name[de]=Neues leeres Fenster
Name[es]=Nueva ventana vacía
Name[fr]=Nouvelle fenêtre vide
Name[it]=Nuova finestra vuota
Name[ja]=新しい空のウィンドウ
Name[ko]=새 빈 창
Name[ru]=Новое пустое окно
Name[zh_CN]=新建空窗口
Name[zh_TW]=開新空視窗
Exec=/usr/share/qoder/qoder --new-window %F
Icon=Qoder
```

---

## 3. Find the `Exec=` line

Original example:

```
Exec=/usr/share/qoder/qoder %F
```

---

## 4. Change it to:

```
Exec=/usr/share/qoder/qoder --password-store="gnome-libsecret" %F
```

---

## 5. Also change this part:

Look for:

```
[Desktop Action new-empty-window]
```

And modify:

```
Exec=/usr/share/qoder/qoder --new-window %F
```

to:

```
Exec=/usr/share/qoder/qoder --password-store="gnome-libsecret" --new-window %F
```

---

✅ **Result:**

Now when opening Qoder it will work correctly on Fluxbox.

---

## Why does it work?

Linux uses priority in launchers:

1. `~/.local/share/applications/`
2. `/usr/share/applications/`

That is why it is not necessary to modify the system one (besides, if the program updates it will erase what we did there).

---

# METHOD 2: Terminal alias

If you use Qoder from the console:

```bash
gedit ~/.bashrc
```

Add at the end:

```bash
alias qoder='/usr/share/qoder/qoder --password-store="gnome-libsecret"'
```

Apply changes:

```bash
source ~/.bashrc
```

---

✅ Now you can use:

```bash
qoder
```

without error.

---

# METHOD 3: Fluxbox menu

Edit:

```bash
gedit ~/.fluxbox/menu
```

Add:

```bash
[exec] (Qoder Fixed) {/usr/share/qoder/qoder --password-store="gnome-libsecret"} </usr/share/pixmaps/Qoder.png>
```

---

Reload Fluxbox (although it may not be necessary to do this and it already appears):

```bash
fluxbox-remote reconfig
```

or from the menu:

👉 Right click → Restart

---

# ✅ Conclusion

Qoder, like Cursor AI, Kiro, and VS Code:, depends on the keyring system.

Since Fluxbox does not have one, you have to force it manually with:

```
--password-store="gnome-libsecret"
```

---

# Start the Keyring service for VS Code:

I have also added to the file:

`.fluxbox/startup`

the following content, in the middle, where the other programs that can be added to start at boot are:

```
# --- ADDED SOLUTION: Start the Keyring service for VS Code: ---
# This resolves the error "An OS keyring couldn't be identified"
eval $(gnome-keyring-daemon --start --components=secrets) &
# -----------------------------------------------------------------------------
```

---

God bless you

---
