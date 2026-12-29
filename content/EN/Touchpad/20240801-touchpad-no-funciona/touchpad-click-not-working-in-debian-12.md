---
description: "How to make tap-to-click work on a laptop touchpad in Debian 12 with LXQt, XFCE or KDE, and in Q4OS 4 Gemini or Trinity."
tags:
  - touchpad
  - debian 12
  - libinput
  - lxqt
  - q4os
alternate: ES/Touchpad/20240801-touchpad-no-funciona/clic-en-debian-12
---
# Clicking or double-clicking on a laptop touchpad does not work in Debian 11, 12 (LXQT, XFCE, KDE) (Q4OS 4 Gemini, Trinity)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/08/no-funciona-doble-clic-en-touchpad-dell-inspiron-1750-en-debian-12.html

---

If you install or try a [Debian](https://facilitarelsoftwarelibre.blogspot.com/search/label/Descargar%20Debian) Operating System such as:

  * Debian 12 LXQT
  * Debian 12 XFCE
  * Debian 12 LXDE
  * Debian 12 GNOME
  * Debian 12 KDE
  * Debian 12 Mate 
  * Debian 12 Cinnamon

or an Operating System based on it such as:   

  * Q4OS 4 Gemini
  * Q4OS Trinity)

Tapping on the touchpad does not work by default on the laptops I have tested:

  * Dell Inspiron 14 3481
  * Dell Inspiron 1750   
  * HP G62-144DX

it happens that Debian 12 comes with the xserver-xorg-input-libinput server and somehow for this reason it is no longer configured by default  

## Solution 1: Configure the touchpad manager  

In **LXQT**, in the menu, open:

**"Preferences → LXQT Settings → Monitor Settings"**

![](images/image_001.webp)

** and there click on

**"Mouse and Touchpad"**  

and in Device select your laptop's Touchpad

and check:

**"Tap to click"**

as seen in the following image:

![](images/image_002.webp)

**with this it will now work

similarly (but there there will be other programs) for:

LXDE

GNOME

XFCE

KDE

## Solution 2: modify the 40-libinput.conf file

What you are going to do is **modify the file `/usr/share/X11/xorg.conf.d/40-libinput.conf`** so that it enables _tap-to-click_ permanently and for all users, then it will also work for minimalist window managers like fluxbox, openbox, jwm and others that do not have it or are difficult to configure.

The file already has the section responsible for the touchpad:

![](images/image_003.webp)

    Section "InputClass"  
        Identifier "libinput touchpad catchall"  
        MatchIsTouchpad "on"  
        MatchDevicePath "/dev/input/event*"  
        Driver "libinput"  
    EndSection  

You only need to add the line:

    Option "Tapping" "on"

so that it looks like this:  

![](images/image_004.webp)

To do it easily we will use gedit (you install it with sudo apt install gedit):

    sudo gedit /usr/share/X11/xorg.conf.d/40-libinput.conf

Look for this section:

    Section "InputClass"  
        Identifier "libinput touchpad catchall"  
        MatchIsTouchpad "on"  
        MatchDevicePath "/dev/input/event*"  
        Driver "libinput"  
    EndSection

Add just before EndSection:

        Option "Tapping" "on"

Save and close (Ctrl + O, Enter, then Ctrl + X).

**Important note about the file format**

When you edit the `40-libinput.conf` file, **respect the format and structure of each line**.

  * Each block starts with `Section "InputClass"` and ends with `EndSection`.
  * The lines inside the section must start with a **tab or some spaces** (usually four).
  * Do not delete or move keywords such as `Identifier`, `Driver`, `Option`, etc.

An extra or missing space or tab **usually does not break the configuration** (Xorg is flexible with leading spaces), but if you write the keyword, the quotes or the syntax wrong, the file will not work. If you do not respect the syntax, the graphical server may **ignore your configuration** or, in the worst case, prevent the graphical environment from starting.   

### **Then, restart your graphical session**

You can restart the computer or simply log out and log back into your LXQt session for the changes to be applied.   

### Verify that it works

After the restart, try touching the touchpad with one finger: if it left-clicks, then it worked correctly.

God bless you   
