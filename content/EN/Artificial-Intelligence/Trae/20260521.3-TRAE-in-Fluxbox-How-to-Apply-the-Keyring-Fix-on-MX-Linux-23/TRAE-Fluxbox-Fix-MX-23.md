---
description: "TRAE means “The Real AI Engineer” and is a modern fork of Visual Studio Code focused on AI-assisted development."
tags:
  - trae
  - fluxbox
  - mx-linux
  - keyring
alternate: ES/Inteligencia-Artificial/Trae/20260521.3-TRAE-en-Fluxbox,-cómo-aplicar-el-fix-del-keyring-en-MX-Linux-23/TRAE-fix-Fluxbox-MX-23
---
# TRAE on Fluxbox: how to apply the keyring fix on MX Linux

![](images/Portada.webp)

[TRAE AI IDE](https://www.trae.ai/) is a code editor with artificial intelligence developed by the Chinese company ByteDance, known worldwide for creating TikTok.

TRAE means **“The Real AI Engineer”** and is a modern fork of Visual Studio Code focused on AI-assisted development. It is based on Code OSS / VS Code and adds advanced tools such as:

* Integrated AI chat
* Automatic code generation
* Intelligent refactoring
* Error explanation
* Editing assisted by AI agents
* Integration with models such as Claude and DeepSeek
* Support for VS Code-compatible extensions

The project aims to compete with tools such as:

* [Cursor](https://www.cursor.com/)
* [Windsurf](https://windsurf.com/)
* [Visual Studio Code](https://code.visualstudio.com/)

Official download site:

**Download TRAE for Linux**  
[https://www.trae.ai/download#solo-download](https://www.trae.ai/download#solo-download)

TRAE can be used for:

* Python development
* C++ development
* Web development
* AI applications
* Open Source projects
* Task automation
* Cross-platform development
* AI-assisted programming on Linux

According to public documentation and tech media, TRAE is built on Electron and VS Code OSS. ([Trae][1])

---

# 🔧 PROBLEM ON FLUXBOX

Like Cursor, Kiro, Windsurf and other VS Code forks, TRAE can have problems with credential storage (keyring) when used on lightweight desktops like Fluxbox.

The solution is to force the use of GNOME Keyring through:

```bash
--password-store="gnome-libsecret"
```

---

# 🔧 DEFINITIVE SOLUTION

First install the necessary packages:

```bash
sudo apt install libsecret-1-0 libsecret-tools gedit
```

---

# METHOD 1: Modify the launcher (.desktop)

## 1. Copy the launcher

```bash
cp /usr/share/applications/trae.desktop ~/.local/share/applications/
```

---

## 2. Edit it

```bash
gedit ~/.local/share/applications/trae.desktop
```

---

## 3. Change the main `Exec=` line

Look for:

```ini
Exec=/usr/share/trae/trae %F
```

Change it to:

```ini
Exec=/usr/share/trae/trae --password-store="gnome-libsecret" %F
```

---

## 4. Also change the “New Empty Window” action

Look for:

```ini
[Desktop Action new-empty-window]
```

And change:

```ini
Exec=/usr/share/trae/trae --new-window %F
```

to:

```ini
Exec=/usr/share/trae/trae --password-store="gnome-libsecret" --new-window %F
```

save and close

---

# Final result of the file

```ini
[Desktop Entry]
Name=Trae
Comment=Code Editing. Redefined.
GenericName=Text Editor
Exec=/usr/share/trae/trae --password-store="gnome-libsecret" %F
Icon=trae
Type=Application
StartupNotify=false
StartupWMClass=Trae
Categories=TextEditor;Development;IDE;
MimeType=application/x-trae-workspace;
Actions=new-empty-window;
Keywords=trae;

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
Exec=/usr/share/trae/trae --password-store="gnome-libsecret" --new-window %F
Icon=trae
```

---

# METHOD 2: Terminal alias

Edit your `.bashrc`:

```bash
gedit ~/.bashrc
```

Add at the end:

```bash
alias trae='/usr/share/trae/trae --password-store="gnome-libsecret"'
```

Apply changes:

```bash
source ~/.bashrc
```

Now you will be able to open TRAE simply by typing:

```bash
trae
```

---

# METHOD 3: Fluxbox menu

Edit:

```bash
gedit ~/.fluxbox/menu
```

Add this line:

```bash
[exec] (TRAE Corregido) {/usr/share/trae/trae --password-store="gnome-libsecret"} </usr/share/pixmaps/trae.png>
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

Fluxbox is an extremely lightweight environment and normally does not automatically start:

* GNOME Keyring
* KWallet

Modern editors based on Electron and VS Code need a secure system to save:

* Tokens
* Sessions
* APIs
* Credentials
* AI service login

That is why tools such as:

* [Cursor](https://www.cursor.com/)
* [Windsurf](https://windsurf.com/)
* [TRAE](https://www.trae.ai/)
* [Visual Studio Code](https://code.visualstudio.com/)

can show errors related to the keyring on Fluxbox.

The parameter:

```bash
--password-store="gnome-libsecret"
```

usually solves the problem completely.

---

# ⚠️ Note on privacy and telemetry

Some developers have expressed concerns about telemetry and data collection in TRAE. There are public reports indicating that certain network connections continue even with telemetry options disabled. ([Windows Central][2])

As happens with many modern AI tools, especially those connected to cloud services, it is advisable to:

* Review the privacy settings
* Avoid opening sensitive projects
* Use firewalls or network monitoring if more control is desired
* Read the provider's privacy policies

---

# ✅ Conclusion

TRAE is one of the most interesting new code editors with AI that have appeared recently and shows how technology companies are bringing AI agents directly into the IDE.

On MX Linux 23 with Fluxbox, the most effective fix is still:

```bash
--password-store="gnome-libsecret"
```

allowing TRAE to work correctly with the keyring even on lightweight desktops.

God bless you 🙏

[1]: https://www.trae.ai/ "TRAE - Collaborate with Intelligence"
[2]: https://www.windowscentral.com/software-apps/tiktoks-owner-forked-microsofts-visual-studio-code-and-there-are-concerns "ByteDance clarifies concerns over Trae, its fork of Microsoft's Visual Studio Code"
