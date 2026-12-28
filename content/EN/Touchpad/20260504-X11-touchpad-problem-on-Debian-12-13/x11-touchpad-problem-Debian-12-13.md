---
description: "It has happened to all of us: we install Linux on a laptop and, by default, the touchpad does not let us click by tapping it lightly (tap-to-click)…"
tags:
  - touchpad
  - debian
  - x11
  - escuelas linux
alternate: ES/Touchpad/20260504-Tutorial-x11-touchpad-problema-en-Debian-12-13/x11-touchpad-problema-Debian-12,-13
---
# Enable double-tap (Tap-to-click) on Debian 13 under X11: The Escuelas Linux case

![](images/Portada.webp)

It has happened to all of us: we install Linux on a laptop and, by default, the touchpad does not let us click by tapping it lightly (tap-to-click), forcing us to physically use the buttons below. 

If you look for the solution on the internet, the most widespread guide will tell you to open a terminal and modify this file:

`sudo gedit /usr/share/X11/xorg.conf.d/40-libinput.conf`

However, there are a couple of vital warnings about that solution that very few articles mention, especially if we are in 2026 and you use distributions based on Debian 13.

### The Wayland vs X11 trap

That solution **only works if you are using the X11 graphical server**. 

Starting with Debian 12 (and by default in Debian 13), the graphical system that is installed is **Wayland**. If you are on Wayland, editing the Xorg file will do absolutely nothing. On Wayland the configuration is managed differently (normally via `gsettings` if you use GNOME). 

*"But if Debian 13 ships Wayland, why are we talking about X11?"*

### The current context (May 2026): Escuelas Linux and 32-bit Debian 13

As of May 2026, the **Escuelas Linux** project is the only notable living effort that has managed to bring Debian 13 (Trixie) to the **32-bit** architecture. This is a huge feat, since the official Debian team abandoned 32-bit support for its standard installation images several years ago.

For compatibility reasons with old hardware (such as the classic Dell Inspiron, machines with old processors, etc.), the 32-bit version of Escuelas Linux based on Debian 13 **comes configured with X11 by default**, not Wayland. 

Therefore, if you are using this distribution on your old machine, **the solution of editing the libinput file will work for you**... but you must do it right.

### The mistake of modifying `/usr/share/...` (And how to do it so it is NOT deleted in the future)

The traditional guide tells you to edit the file inside `/usr/share/X11/xorg.conf.d/`. That is a serious administrative practice mistake. 

The `/usr/share/` folder is owned by the package system. If in the future you update the system and the `xserver-xorg-input-libinput` package is updated, **your modified file will be replaced by the original and you will lose double-tap on your touchpad**.

For your configuration to be permanent and **not be deleted in the future**, custom X11 configuration files must go in `/etc/X11/xorg.conf.d/`. The files you put in `/etc/` have priority over those in `/usr/share/` and system updates never touch them.

### The right way to do it (Without rebooting and safe against updates)

Open your terminal and apply these two simple steps:

**1. Create the file in the safe path (`/etc/...`):**
First, we make sure the folder exists and then we create the file:

```bash
sudo mkdir -p /etc/X11/xorg.conf.d
sudo nano /etc/X11/xorg.conf.d/40-libinput.conf
```
Paste the following text block inside nano:

```text
Section "InputClass"
    Identifier "libinput touchpad catchall"
    MatchIsTouchpad "on"
    MatchDevicePath "/dev/input/event*"
    Driver "libinput"
    Option "Tapping" "on"
EndSection
```
*Save with `Ctrl + O`, press `Enter`, and exit with `Ctrl + X`.*

With this, the next time you turn on your machine, double-tap will already be active and it will be safe from future updates.

**2. Apply the change RIGHT NOW (Without rebooting or logging out):**
Since we just created a system file, X11 will not read it until the next boot. To activate it in the current session without rebooting, we will use `xinput`.

First, find out what your touchpad is called:

```bash
xinput list
```
Look for the line containing the word "Touchpad" (e.g. *SynPS/2 Synaptics TouchPad*). Then, run the activation command using that exact name in quotes:

```bash
xinput set-prop "AQUÍ_EL_NOMBRE_EXACTO_DE_TU_TOUCHPAD" "libinput Tapping Enabled" 1
```

And done! You now have double-tap working right away, with the peace of mind that when you update your Escuelas Linux in the future, the configuration will remain intact in your `/etc/` folder.
