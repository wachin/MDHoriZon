---
description: "I was using Cursor on MX Linux 23 (which is based on Debian 12), the XFCE version, and everything worked fine, but then I installed the window manager…"
tags:
  - debian
  - mx-linux
  - linux
  - fluxbox
alternate: ES/Inteligencia-Artificial/Cursor/20260423.1-Cursor-AI-no-arranca-no-funciona-en-Fluxbox/Cursor-AI-no-funciona-en-Fluxbox
---
# Cursor does not start, does not work in Fluxbox on MX Linux 23 XFCE

![](images/Cursor-no-arranca,-no-funciona-en-Fluxbox-en-MX-Linux-23-XFCE.webp)

I was using Cursor on MX Linux 23 (which is based on Debian 12), the XFCE version, and everything worked fine, but then I installed the Fluxbox window manager (by the way, MX Linux has a version with Fluxbox, but I do not like it, so I prefer to install and configure it myself to my liking), but it does not work

---

# Cursor problem

When opening Cursor the error shows:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgnzH5fJNd_GFOH-tBBEYIynUASfCNT1rpz4WkV9oK-F8NxG6A_TUsGBEF-B97hQzT-4W3do7ZeUvoYtIcR6AJ1D7_ECkml-hOygLAWoQc6fMCX9YHk9vmQnzY2CzQWgIEpVhT5oB2ylsQYiUIgJ-MDxU223Dk3CPbRGKKIcNznHa-gs1dHADQx4amE074/s493/Cursor%20no%20arranca%20en%20Fluxbox.png)

```
An OS keyring couldn't be identified for storing the
encryption related data in your current desktop
environment.
Open the troubleshooting guide to address this or you can use weaker
encryption that doesn't use the OS keyring.

Open troubleshooting guide

Use weaker encryption
```
whose translation is:

```
No se ha podido identificar un llavero del sistema operativo para almacenar los
datos relacionados con el cifrado en tu entorno de escritorio
actual.
Abre la guía de resolución de problemas para solucionar esto o puedes utilizar un cifrado más débil
que no utilice el llavero del sistema operativo.

Abrir la guía de resolución de problemas

Utilizar un cifrado más débil
```

and Cursor does not work in Fluxbox

---

# 🚀 Solution to the Keyring error

When using Cursor AI in Fluxbox (and the same may happen in JWM, Openbox, iceWM, etc), this error appears; this happens because:

* Fluxbox does not have a key manager (keyring)
* Cursor tries to use one to store credentials
* So it fails or uses weak encryption

---

# 🔧 DEFINITIVE SOLUTION

The solution is to force Cursor to use:

```
--password-store="gnome-libsecret"
```

Make sure you have installed:

```bash
sudo apt install libsecret-1-0 libsecret-tools
```

---

# METHOD 1: Modify the launcher (.desktop)

## 1. Copy the launcher

```bash
cp /usr/share/applications/cursor.desktop ~/.local/share/applications/
```

---

## 2. Edit it

```bash
gedit ~/.local/share/applications/cursor.desktop
```

its content is this:

```
[Desktop Entry]
Name=Cursor
Comment=The AI Code Editor.
GenericName=Text Editor
Exec=/usr/share/cursor/cursor %F
Icon=co.anysphere.cursor
Type=Application
StartupNotify=false
StartupWMClass=Cursor
Categories=TextEditor;Development;IDE;
MimeType=application/x-cursor-workspace;
Actions=new-empty-window;
Keywords=cursor;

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
Exec=/usr/share/cursor/cursor --new-window %F
Icon=co.anysphere.cursor
```

## 3. Find the `Exec=` line

Original example:

```
Exec=/usr/share/cursor/cursor %F
```

## 4. Change it to:

```
Exec=/usr/share/cursor/cursor --password-store="gnome-libsecret" %F
```

## 5. Also change this part:

Find:

```
[Desktop Action new-window]
```

And modify:

```
Exec=/usr/share/cursor/cursor --new-window %F
```

to:

```
Exec=/usr/share/cursor/cursor --password-store="gnome-libsecret" --new-window %F
```

---

✅ **Result:**

Now when opening Cursor it will work from:


**Why does it work?**.- It works because Linux uses priority:

  1. `~/.local/share/applications/`
  2. `/usr/share/applications/`

---

# METHOD 2: Terminal alias

If you use Cursor from the console:

```bash
gedit ~/.bashrc
```

Add at the end:

```bash
alias cursor='cursor --password-store="gnome-libsecret"'
```

Apply changes:

```bash
source ~/.bashrc
```

**Note:** This is so you do not have to log out and log back in.

✅ Now you can use from the terminal:

```bash
cursor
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
[exec] (Cursor AI Corregido) {cursor --password-store="gnome-libsecret"} </usr/share/pixmaps/co.anysphere.cursor.png>
```

As an example, in that section on my machine it looks like this:

```
   [workspaces] (Espacios de trabajo) </usr/share/icons/gnome/16x16/apps/xfwm4.png>
   [reconfig] (Reajustar Fluxbox) </usr/share/icons/gnome/16x16/status/media-playlist-repeat.png>
## No funciona:   [restart] (Reiniciar Fluxbox) </usr/share/icons/gnome/16x16/actions/reload.png>
   [exec] (Buscador de Aplicaciones)  {xfce4-appfinder} </usr/share/icons/gnome/16x16/actions/system-search.png>
   [exec] (VS Code Corregido) {code --password-store="gnome-libsecret"} </usr/share/pixmaps/vscode.png>
   [exec] (Cursor AI Corregido) {cursor --password-store="gnome-libsecret"} </usr/share/pixmaps/co.anysphere.cursor.png>
   [exec] (Actualizar menu de Apps) {xdgmenumaker -i -s16 -f fluxbox > ~/.fluxbox/xdg_menu} </usr/share/icons/gnome/16x16/actions/gtk-redo-ltr.png>
   [submenu] (Estilos) {} </usr/share/icons/gnome/16x16/apps/xfwm4.png>
      [stylesdir] (/usr/share/fluxbox/styles)
      [stylesdir] (~/.fluxbox/styles)
   [end]
```

Reload Fluxbox (that option should be there) or maybe it is not necessary:

Right-click → Restart

or Fluxbox can also be reloaded from the terminal with:

```bash
fluxbox-remote reconfig
```

It may already appear

---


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
