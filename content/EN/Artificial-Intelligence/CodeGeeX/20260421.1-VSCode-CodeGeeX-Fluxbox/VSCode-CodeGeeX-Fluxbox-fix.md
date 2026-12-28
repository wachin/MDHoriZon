---
description: "The following are the requirements for this tutorial:"
tags:
  - visual studio code
  - codegeex
  - fluxbox
alternate: ES/Inteligencia-Artificial/CodeGeex/20260421.1-VSCode-CodeGeeX-Fluxbox/VS-Code-fix-CodeGeeX-en-Fluxbox
---
# Visual Studio Code does not start, does not work with the CodeGeeX extension in Fluxbox

![](images/Portada.webp)

The following are the requirements for this tutorial:

- [Having VS Code installed on Linux](https://facilitarelsoftwarelibre.blogspot.com/2026/04/como-instalar-visual-studio-code-en-linux.html)
- [Having CodeGeeX installed in Visual Studio Code](https://facilitarelsoftwarelibre.blogspot.com/2026/04/como-instalar-codegeex-en-visual-studio-code.html)

## Introduction 

I was using Visual Studio Code on MX Linux 23, the XFCE version, with the [CodeGeeX](https://codegeex.cn/en-US) extension and everything worked fine, but then I installed the Fluxbox window manager (by the way, MX Linux has a version with Fluxbox, but I do not like it, so I prefer to install and configure it myself to my liking) and I added this at startup because I had no audio and I also added policykit and others:

```
# PolicyKit
/usr/lib/policykit-1-gnome/polkit-gnome-authentication-agent-1 &

nm-applet &
sleep 2; pnmixer &
numlockx on &
setxkbmap -layout es & # Teclado Español europeo

ksnip &
kate &
thunar &
xfce4-notes &
xfce4-terminal &
google-chrome-stable &
sleep 5; lxrandr &

# Audio (PipeWire)
pipewire &
pipewire-pulse &
wireplumber &
```

I thought that would help but as you can see in the screenshot image:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjlU1Smv0178ub79CCjdHU85EIp2tSRU74Dar94UuWyuOweLhUgiHu4UOO6Tt_kkhj8KAodofKhduUdcPs5u-86uOC_ONSCeeQ02210976OVgyQbHdhyphenhyphenkn3LgzRVM5GK8UIC_hPZAepEE-vdY5vChNMV0t_ZywBN1r9xxo_dlmPbXgbmsAAXZcuJXg6KnM/s457/An%20OS%20keyring%20couldn%20t%20be%20identified.png)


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

the VS Code extension called CodeGeeX does not work 

# Solution

There are three main ways to use this: from the terminal, creating a shortcut (icon) so that Thunar and the menu work well, or putting it in the Fluxbox menu.

Make sure you have installed:

```bash
sudo apt install libsecret-1-0 libsecret-tools gnome-keyring
```

**Note:** GNOME keyring will ask you to create a password; create it and save it in a safe place when it asks you to.

---

## Method 1: Modify the "Launcher" (the launcher that is among the other programs)

I use a Fluxbox customized my own way, I use the **xfce4-appfinder** launcher, which is an application finder created for the Xfce4 desktop environment but works well in others, and I have it configured in **keys**, which is the configuration file for keyboard shortcuts:

.fluxbox/keys  

with the shortcut "Ctrl + Alt + A"  

here I put what I have there:

```
# Abrir AppFinder con atajo de teclado
# Esto significa que la Tecla Ctrl (Control) y Alt (Mod1) y la tecla A activarán a xfce4-appfinder
# Ctrl + Alt + A lanza xfce4-appfinder
Control Mod1 a :Exec xfce4-appfinder
```

This is the best option to click an icon on the desktop and have it open correctly without the error. Let's create a custom `.desktop` file.

Install Gedit, which always works very well for terminal things:

```bash
sudo apt install gedit
```

1.  Open a terminal.
2.  Copy the original VS Code file to your personal applications folder (this prevents updates from erasing your change):

```bash
cp /usr/share/applications/code.desktop ~/.local/share/applications/
```
    
3.  Now edit that copy:  

```bash
gedit ~/.local/share/applications/code.desktop
```

4.  Look for the lines that start with `Exec=`. You will see several (one to open the normal window, another to open a new window, etc.).
    *   Look for this one:  
    
```
Exec=/usr/share/code/code --unity-launch %F
```  

   *   Change it to this one (adding your parameter):
  
```
Exec=/usr/share/code/code --password-store="gnome-libsecret" --unity-launch %F
```

5.  Look for the `Exec=` line that is under `[Desktop Action new-empty-window]` and do the same:

```
Exec=/usr/share/code/code --password-store="gnome-libsecret" --new-window %F
```
    
6.  Save and exit

**Result:** Now, if you search for VS Code in the Fluxbox menu or associate a file in Thunar, it will use this new command with the "patch" included.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEibcJ1F5e1p6dgdTzd450JIUEwZG71eqTYhSIZRnacZS52GTEA1RO6cxyLX9DX6l6bumBMbOuPHu2dpZ8chaZzqRUY3IIB2cayQ9x7RQecbDXh4hXIkFwzjONp44MnNVdPHnhNIXwu9_AB1aODC-ZS1kJieSh3peJOMaiEcb1DFVHcu7-LeJh3XNJ6wav8/s847/Lanzador%20de%20VS%20Code%20arreglado%20y%20visto%20en%20xfce4-appfinder.png)

On Linux (and specifically on systems that follow freedesktop.org standards, such as MX Linux), folders have a **priority order**:

1.  **`~/.local/share/applications/`** (Your user folder)  
2.  **`/usr/share/applications/`** (The global system folder)  

### How does the system work?

When you search for an application in the Fluxbox menu, jwm, xfce4-appfinder, or another

1.  The system looks first in your personal folder (`~/.local/...`).
2.  If it finds a file called `code.desktop` there, **it uses it and stops looking**.
3.  Only if it does *not* find it in your personal folder does it then fall back to the system folder (`/usr/share/...`).

### Why is it better to do it this way instead of editing the original?

If you edited the file directly in `/usr/share/applications/code.desktop`:

*   **Risk:** When you update Visual Studio Code (via `apt upgrade` or downloading the new version), the installer will overwrite that file. **You would lose your modification** and the error would appear again.
*   **Permissions:** Sometimes you need `sudo` to edit in `/usr/share`, which is more cumbersome.

By copying it to `~/.local/share/applications/`:

*   **Safety:** System updates do not erase files from your personal user folder. Your "patch" stays safe even if you update VS Code 10 times.
*   **Priority:** The system will always use yours because it is higher in the priority list.

So yes, by creating that local copy, you are telling the system: *"Hey, ignore the global launcher that the program installed, use **this other one** that I have customized"*.

It is a very clean and professional way to "overwrite" system configurations without touching the original files.

---

## Method 2: Create an "Alias" in the Terminal (To use it when you type and run)

If you want to be able to simply type `code` and have it apply the patch automatically without having to remember the long command:

1.  Open your terminal in Fluxbox.
2.  Edit your shell's (bash) configuration file:  

```bash
gedit ~/.bashrc
```

3.  Go to the end of the file and paste this line:  

```
alias code='code --password-store="gnome-libsecret"'
```

4.  Save (Ctrl+O), press Enter to write to the file and exit (Ctrl+X).
5.  For it to work in the current terminal without logging out, type:  

```bash
source ~/.bashrc
```

**Result:** Now, every time you open a terminal and type `code`, it will launch with the solution applied.

---

## Method 3: Add it to the Fluxbox menu

Since you use Fluxbox, the menu is a simple text file. You can add a specific entry to launch it with the correct command.

1.  Edit the Fluxbox menu file:  

```bash
gedit ~/.fluxbox/menu
```  
    
2.  Find where you want to put it (for example, inside the "Development" section) or add it at the end.
3.  Paste this line:  

```
[exec] (VS Code Corregido) {code --password-store="gnome-libsecret"} </usr/share/pixmaps/vscode.png>  
```  

**Note:** I found the path to that icon in Synaptic in the installed files of VS Code for Linux, in 2026.

below I put the whole section where I have it, so it is easier to understand how it is placed:

```
    [end]
   [workspaces] (Espacios de trabajo) </usr/share/icons/gnome/16x16/apps/xfwm4.png>
   [reconfig] (Reajustar Fluxbox) </usr/share/icons/gnome/16x16/status/media-playlist-repeat.png>
## No funciona:   [restart] (Reiniciar Fluxbox) </usr/share/icons/gnome/16x16/actions/reload.png>
   [exec] (Buscador de Aplicaciones)  {xfce4-appfinder} </usr/share/icons/gnome/16x16/actions/system-search.png>
   [exec] (VS Code Corregido) {code --password-store="gnome-libsecret"} </usr/share/pixmaps/vscode.png>
   [exec] (Actualizar menu de Apps) {xdgmenumaker -i -s16 -f fluxbox > ~/.fluxbox/xdg_menu} </usr/share/icons/gnome/16x16/actions/gtk-redo-ltr.png>
   [submenu] (Estilos) {} </usr/share/icons/gnome/16x16/apps/xfwm4.png>
      [stylesdir] (/usr/share/fluxbox/styles)
      [stylesdir] (~/.fluxbox/styles)
   [end]
```
    
4.  Save and exit.
5.  Reload the Fluxbox menu (by right-clicking on the desktop -> Restart) [there should be something like that configured]

or Fluxbox can also be reloaded from the terminal with:

```bash
fluxbox-remote reconfig
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiGmiy4jFGuml-Ljj0xia-ZKEQnJ4jyhR0ReZCy2e3w5Fg86bQSdzpePVFTgAxjb2icwlQZrtfSn8h_XctTtxbRZ6WOpyfL-BK0MpJ9QaNCMozE3HIVEQ6M4ieDZmT1b1LdlOBfb5WuH58VYcgNqUJTtmi7MfnJKrRBpEpeQUWGvxsii0RsHT3NuroCMLA/s1011/Extension%20CodeGeeX%20en%20VS%20Code%20funcionando%20bien%20otra%20vez%20en%20Fluxbox.png)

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

God bless you

---

### References

**Visual Studio Code - Command Line**  
[https://code.visualstudio.com/docs/editor/command-line](https://code.visualstudio.com/docs/editor/command-line)

**Arch Linux Wiki - Desktop entries (Application hierarchy)**  
[https://wiki.archlinux.org/title/desktop_entries](https://wiki.archlinux.org/title/desktop_entries)

**Freedesktop.org - Desktop entry specification**  
[https://specifications.freedesktop.org/desktop-entry-spec/latest/](https://specifications.freedesktop.org/desktop-entry-spec/latest/)

**Fluxbox - Startup file documentation**  
[http://fluxbox.org/documentation/startup.php](http://fluxbox.org/documentation/startup.php)
