---
description: "Apply the Windsurf keyring fix in Fluxbox on MX Linux 23 XFCE with gnome-libsecret by editing the .desktop launcher, a terminal alias or the menu."
tags:
  - windsurf
  - fluxbox
  - keyring
  - mx linux
  - gnome-libsecret
alternate: ES/Inteligencia-Artificial/20260501-windsurf-en-fluxbox/fix-keyring-mx-23
---
# Windsurf in Fluxbox: how to apply the keyring fix on MX Linux 23 XFCE (Debian 12)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2026/05/windsurf-en-fluxbox-como-aplicar-el-fix-del-keyring-en-mx-linux-23.html

---

![](images/image_001.webp)

## Windsurf in Fluxbox: how to apply the keyring fix on MX Linux 23 XFCE (Debian 12)

I installed Windsurf on MX Linux 23 (based on Debian 12) and it opens, but since it is based on VS Code, it might need the same keyring fix in Fluxbox.

* * *

# 🔧 DEFINITIVE SOLUTION

The solution is to force Windsurf to use:

Copy

    --password-store="gnome-libsecret"

Make sure you have installed:

Copy

    sudo apt install libsecret-1-0 libsecret-tools gedit gnome-keyring

* * *

# METHOD 1: Modify the launcher (.desktop)

## 1. Copy the launcher

Copy

    cp /usr/share/applications/windsurf.desktop ~/.local/share/applications/

* * *

## 2. Edit it

Copy

    gedit ~/.local/share/applications/windsurf.desktop

* * *

## 3. Change the main `Exec=` line

Look for:

Copy

    Exec=/usr/share/windsurf/windsurf %F

Change it to:

Copy

    Exec=/usr/share/windsurf/windsurf --password-store="gnome-libsecret" %F

* * *

## 4. Also change the “New Empty Window” action

Look for this part:

Copy

    [Desktop Action new-empty-window]

And change:

Copy

    Exec=/usr/share/windsurf/windsurf --new-window %F

to:

Copy

    Exec=/usr/share/windsurf/windsurf --password-store="gnome-libsecret" --new-window %F

* * *

# Final content of the file

Copy

    [Desktop Entry]
    Name=Windsurf
    Comment=Tomorrow's Editor, Today.
    GenericName=Text Editor
    Exec=/usr/share/windsurf/windsurf --password-store="gnome-libsecret" %F
    Icon=windsurf
    Type=Application
    StartupNotify=false
    StartupWMClass=Windsurf
    Categories=TextEditor;Development;IDE;
    MimeType=application/x-windsurf-workspace;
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
    Exec=/usr/share/windsurf/windsurf --password-store="gnome-libsecret" --new-window %F
    Icon=windsurf

* * *

# METHOD 2: Terminal alias

Copy

    gedit ~/.bashrc

Add at the end:

Copy

    alias windsurf='/usr/share/windsurf/windsurf --password-store="gnome-libsecret"'

Apply the changes:

Copy

    source ~/.bashrc

Now you can open it with:

Copy

    windsurf

* * *

# METHOD 3: Fluxbox menu

Edit:

Copy

    gedit ~/.fluxbox/menu

Add:

Copy

    [exec] (Windsurf Corregido) {/usr/share/windsurf/windsurf --password-store="gnome-libsecret"} </usr/share/pixmaps/windsurf.png>

Reload Fluxbox:

Copy

    fluxbox-remote reconfig

or from the menu:

Right-click → Restart

* * *

# ✅ Conclusion

Windsurf, like Cursor, Kiro and VS Code, may need proper access to the keyring on lightweight desktops such as Fluxbox.

Since Fluxbox does not include a built-in key manager, it can be forced manually with:

Copy

    --password-store="gnome-libsecret"

God bless you
