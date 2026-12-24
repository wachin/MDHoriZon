---
description: "I installed Kiro on MX Linux 23 (based on Debian 12) and it opens, but since it is based on VS Code as well as Cursor and on the latter I had to apply a fix:"
tags:
  - debian
  - mx-linux
  - linux
  - fluxbox
alternate: ES/Inteligencia-Artificial/Kiro/20260429.2-Kiro-Keyring/Aplico-fixes-a-Kiro
---
# Kiro in Fluxbox: how to apply the keyring fix on MX Linux 23 XFCE (Debian 12)

![](images/Kiro-Keyring.webp)

I installed Kiro on MX Linux 23 (based on Debian 12) and it opens, but since it is based on VS Code as well as Cursor and on the latter I had to apply a fix:

**Cursor does not start, does not work in Fluxbox on MX Linux 23 XFCE (Debian 12) - An OS keyring couldn't be identified for storing the encryption related data in your current desktop environment**  
[https://facilitarelsoftwarelibre.blogspot.com/2026/04/cursor-no-arranca-no-funciona-en-fluxbox-en-mx-linux-23-xce-debian12.html](https://facilitarelsoftwarelibre.blogspot.com/2026/04/cursor-no-arranca-no-funciona-en-fluxbox-en-mx-linux-23-xce-debian12.html)  

so better I apply it right away, but later I installed the Fluxbox window manager (same as in the Cursor case)

---

# Why could that happen?

When using Kiro in Fluxbox (and it can also happen in Openbox, JWM, IceWM, etc):

* Fluxbox does not have a key manager (keyring)
* Kiro could use one to store credentials
* So it could fail or use weak encryption

---

# 🔧 DEFINITIVE SOLUTION

The solution is to force Kiro to use:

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
cp /usr/share/applications/kiro.desktop ~/.local/share/applications/
```

---

## 2. Edit it

```bash
gedit ~/.local/share/applications/kiro.desktop
```

its content is this:

```ini
[Desktop Entry]
Name=Kiro
Comment=Alongside you from concept to production.
GenericName=Text Editor
Exec=/usr/share/kiro/kiro %F
Icon=code-oss
Type=Application
StartupNotify=false
StartupWMClass=Kiro
Categories=TextEditor;Development;IDE;AI;
MimeType=application/x-kiro-workspace;
Actions=new-empty-window;
Keywords=kiro;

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
Exec=/usr/share/kiro/kiro --new-window %F
Icon=code-oss
```

---

## 3. Find the `Exec=` line

Original example:

```
Exec=/usr/share/kiro/kiro %F
```

---

## 4. Change it to:

```
Exec=/usr/share/kiro/kiro --password-store="gnome-libsecret" %F
```

---

## 5. Also change this part:

Find:

```
[Desktop Action new-empty-window]
```

And modify:

```
Exec=/usr/share/kiro/kiro --new-window %F
```

to:

```
Exec=/usr/share/kiro/kiro --password-store="gnome-libsecret" --new-window %F
```

---

✅ **Result:**

Now when you open Kiro it will work correctly in Fluxbox.

---

## Why does it work?

Linux uses priority in launchers:

1. `~/.local/share/applications/`
2. `/usr/share/applications/`

That is why it is not necessary to modify the system one (besides, if the program is updated, what we did there will be erased).

---

# METHOD 2: Terminal alias

If you use Kiro from the console:

```bash
gedit ~/.bashrc
```

Add at the end:

```bash
alias kiro='/usr/share/kiro/kiro --password-store="gnome-libsecret"'
```

Apply changes:

```bash
source ~/.bashrc
```

---

✅ Now you can use:

```bash
kiro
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
[exec] (Kiro Corregido) {/usr/share/kiro/kiro --password-store="gnome-libsecret"} </usr/share/pixmaps/code-oss.png>
```

---

Reload Fluxbox (although it may not be necessary to do this and it may already appear):

```bash
fluxbox-remote reconfig
```

or from the menu:

👉 Right-click → Restart

---

# ✅ Conclusion

Kiro, like Cursor AI and VS Code, depends on the keyring system.

Since Fluxbox does not have one, you have to force it manually with:

```
--password-store="gnome-libsecret"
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

---

God bless you

---
