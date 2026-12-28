---
description: "I installed Antigravity (from Google) on MX Linux 23 (based on Debian 12) and, like Windsurf, Cursor, Kiro and other VS Code forks, it may have…"
tags:
  - antigravity
  - fluxbox
  - mx-linux
  - keyring
alternate: ES/Inteligencia-Artificial/Antigravity/20260521.1-Antigravity-Keyring/Antigravity-en-fluxbox
---
# Antigravity in Fluxbox: how to apply the keyring fix on MX Linux

![](images/Portada.webp)

I installed [Antigravity](https://antigravity.google/download/linux) (from Google) on MX Linux 23 (based on Debian 12) and, like Windsurf, Cursor, Kiro and other VS Code forks, it can have problems with credential storage (keyring) when used in Fluxbox.

Thanks to Antigravity being based on Visual Studio Code, the exact same fix can be applied using:

```bash
--password-store="gnome-libsecret"
```

Taking as a reference the tutorial “Windsurf en Fluxbox, fix.md” and adapting it to Antigravity.

---

# 🔧 DEFINITIVE SOLUTION

The solution consists of forcing Antigravity to use the GNOME Keyring backend:

```bash
--password-store="gnome-libsecret"
```

First, make sure you have these packages installed:

```bash
sudo apt install libsecret-1-0 libsecret-tools gedit
```

---

# METHOD 1: Modify the launcher (.desktop)

## 1. Copy the launcher

```bash
cp /usr/share/applications/antigravity.desktop ~/.local/share/applications/
```

---

## 2. Edit it

```bash
gedit ~/.local/share/applications/antigravity.desktop
```

---

## 3. Change the main `Exec=` line

Find:

```ini
Exec=/usr/share/antigravity/antigravity %F
```

Change it to:

```ini
Exec=/usr/share/antigravity/antigravity --password-store="gnome-libsecret" %F
```

---

## 4. Also change the “New Empty Window” action

Find this section:

```ini
[Desktop Action new-empty-window]
```

And change:

```ini
Exec=/usr/share/antigravity/antigravity --new-window %F
```

to:

```ini
Exec=/usr/share/antigravity/antigravity --password-store="gnome-libsecret" --new-window %F
```

Save and close

---

# Final file result

```ini
[Desktop Entry]
Name=Antigravity
Comment=Experience liftoff
GenericName=Text Editor
Exec=/usr/share/antigravity/antigravity --password-store="gnome-libsecret" %F
Icon=antigravity
Type=Application
StartupNotify=false
StartupWMClass=Antigravity
Categories=TextEditor;Development;IDE;
MimeType=application/x-antigravity-workspace;
Actions=new-empty-window;
Keywords=vscode;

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
Exec=/usr/share/antigravity/antigravity --password-store="gnome-libsecret" --new-window %F
Icon=antigravity
```

---

# METHOD 2: Terminal alias

Edit your `.bashrc` file:

```bash
gedit ~/.bashrc
```

Add at the end:

```bash
alias antigravity='/usr/share/antigravity/antigravity --password-store="gnome-libsecret"'
```

Apply the changes:

```bash
source ~/.bashrc
```

Now you can open Antigravity by typing:

```bash
antigravity
```

---

# METHOD 3: Fluxbox menu

Edit:

```bash
gedit ~/.fluxbox/menu
```

Add this line:

```bash
[exec] (Antigravity Corregido) {/usr/share/antigravity/antigravity --password-store="gnome-libsecret"} </usr/share/pixmaps/antigravity.png>
```

Reload Fluxbox:

```bash
fluxbox-remote reconfig
```

or from the menu:

```text
Right-click → Restart
```

---

# 🔍 Why does this problem happen?

Electron- and Visual Studio Code-based programs usually store tokens, sessions and credentials using a “password store”.

On full desktops such as KDE Plasma or GNOME this works automatically because they include:

* KWallet
* GNOME Keyring

But Fluxbox is an extremely lightweight environment and normally does not start either of those services automatically.

That is why applications such as:

* [Visual Studio Code](https://code.visualstudio.com/)
* [Cursor](https://www.cursor.com/)
* [Windsurf](https://windsurf.com/)
* [Kiro](https://kiro.dev/)
* Antigravity

may have trouble remembering sessions or show errors related to credentials.

The parameter:

```bash
--password-store="gnome-libsecret"
```

forces the use of GNOME Keyring and usually solves the problem completely.

---

# ✅ Conclusion

Antigravity inherits a large part of Visual Studio Code's internal behavior, including the credential storage system.

On MX Linux 23 with Fluxbox, the most effective fix is to force:

```bash
--password-store="gnome-libsecret"
```

This allows Antigravity to work correctly with the keyring even on lightweight desktops.

God bless you
