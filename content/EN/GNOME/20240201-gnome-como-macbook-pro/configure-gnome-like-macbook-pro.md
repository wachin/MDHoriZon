---
description: "Configure Gnome on a MacBook Pro to look like macOS: Dash to Dock, extensions, icon themes, Touchegg and Broadcom Wi-Fi."
tags:
  - gnome
  - macbook pro
  - gnome extensions
  - touchegg
  - broadcom wi-fi
alternate: ES/GNOME/20240201-gnome-como-macbook-pro/interfaz-de-macos
---
# How to set up Gnome to look like a MacBook Pro interface

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/02/como-configurar-gnome-como-si-fuera-la.html

---

Some time ago I installed Gnome on a MacBook Pro and configured it to look like the MAC system, ending up like this:

![](images/image_001.webp)

**Note:** This tutorial is not very detailed; I could only note down the following things on the fly, I don't know if it might be useful to someone  

First we must download Gnome Debian 11

<https://cdimage.debian.org/cdimage/unofficial/non-free/cd-including-firmware/11.1.0-live+nonfree/i386/iso-hybrid/>

direct link:

<https://cdimage.debian.org/cdimage/unofficial/non-free/cd-including-firmware/11.1.0-live+nonfree/i386/iso-hybrid/debian-live-11.1.0-i386-gnome+nonfree.iso>

There install the following

`sudo apt install vlc gthumb`

`gnome-tweak-tool`

## DASH TO DOCK

On Debian 11 Gnome you have to install all the Gnome extensions stuff and then enable it in:

<https://extensions.gnome.org/extension/307/dash-to-dock/>

Install this package like this:

`sudo apt install gnome-shell-extension-dashtodock`

this one has to be enabled in gnome-tweak-tool and configured

## SHOW THE DESKTOP

<https://extensions.gnome.org/extension/1194/show-desktop-button/>

## KEYBOARD SHORTCUTS

This extension is very important because it teaches how to manage the system:

sudo apt install gnome-shell-extension-shortcuts

## MORE GNOME EXTENSIONS

in synaptic more extensions can be found by searching like this:

gnome-shell-extensions

* * *

## ICON AND GTK THEME

* * *

**How to Make GNOME Desktop Look Like MacOS Big Sur** <https://www.youtube.com/watch?v=jT1RnyGJRMU>

This video shown step by step how to make GNOME Desktop Look Like MacOS Big Sur. In this video, I use Ubuntu for implementing the theme look like mac big sur. This tutorial also work on Linux Distribution which using GNOME Desktop such as Fedora Workstation, Pop_OS, Zorin OS, Manjaro GNOME edition, Mageia GNOME Edition, Debian with GNOME Desktop, Solus OS GNOME Edition and Arch with GNOME Desktop.

(00:00) - Intro

(00:16) - Final Result

(01:51) - Install And Enable Theme Download Theme WhiteSur : <https://www.pling.com/p/1403328/>

(05:48) - Install And Enable Icon Theme Download BigSur Icon Theme : <https://www.pling.com/p/1399044/>

(07:22) - Install And Enable Cursors Download McMojave Cursors : <https://www.pling.com/p/1355701/>

(09:27) - Install And Configure Cairo-dock sudo apt install cairo-dock Theme Cairo Dock : <https://www.pling.com/p/1401527/>

(13:59) - Install And Configure Albert-launcher Install Albert-Launcher : <https://albertlauncher.github.io/docs>...

Command Launchpad Cairo-dock : <https://docs.google.com/document/d/1T>...

(16:16) - Change Login Screen Background sudo apt install git libglib2.0-dev git clone <https://github.com/PRATAP-KUMAR/focal>... sudo ./focalgdm3/focalgdm3 --set

(17:53) - Change Wallpaper, Lock Screen And Additional Settings Wallpaper : <https://www.pling.com/p/1399346>

* * *

review

* * *

<https://askubuntu.com/questions/1281943/ubuntu-20-04-themes-and-icon-are-not-expected>

# How to install Gnome extensions

Open the Firefox web browser and go to <https://extensions.gnome.org>

Click on the link text "click here to install the browser extension" and follow the pop-ups to install the browser extension:

shell browser extension

  2. After that, refresh the web page; if you receive an error message indicating that the "native host connector" was not detected,

then open the terminal using Ctrl + Alt + T and run the command:

`sudo apt install chrome-gnome-shell`

gnome shell extension

  3. Finally go to

<https://extensions.gnome.org/extension/19/user-themes/>

Click the switch to turn it on and then select install the Gnome Shell extension

User themes extension

After all that, restart Gnome Tweak Tool and you will see the Shell theme drop-down enabled after enabling the User Themes extension.

shell theme enabled

`sudo apt-get install gnome-shell gnome-shell-extensions`

To avoid errors

`sudo add-apt-repository ppa:gnome-shell-extensions/ppa` `sudo apt-get update` `sudo apt-get install gnome-shell-extensions`

Then if you install the gestures

<https://extensions.gnome.org/extension/4033/x11-gestures/>

**REFERENCES**

Source: <https://www.enmimaquinafunciona.com/pregunta/180117/no-se-pueden-descargar-las-actualizaciones-de-extensionsgnomeorg>

Updates cannot be downloaded from extensions.gnome.org source/shell-extensions failed to download <https://qastack.mx/ubuntu/1032770/unable-to-download-updates-from-extensions-gnome-org>

# How to install touchegg (to control a MAC touchpad)

<https://itsfoss.com/three-finger-swipe-gnome/>

`sudo add-apt-repository ppa:touchegg/stable` `sudo apt update` `sudo apt install touchegg`

With that done, you should go ahead and install the X11 Gestures extension. Install and enable X11 Gestures GNOME extension

I have written in detail about how to use GNOME extensions, so I am not going to repeat the steps here.

Go to the extension page and enable it: x11 gestures gnome extensionX11 Gestures gnome extension

<https://itsfoss.com/gnome-shell-extensions/>

Go to the extension page and enable it:

<https://extensions.gnome.org/extension/4033/x11-gestures/>

<https://itsfoss.com/three-finger-swipe-gnome/>

# How to reverse the direction of two-finger touchpad scrolling in Gnome

Install gnome-control-center than open it.

Select Devices from the side Navigation bar than select Mouse & Touchpad.

There you will find the option to toggle Natural Scrolling

debian - How to reverse the direction of Touchpad two-finger scrolling in Wayland Gnome? - Unix & Linux Stack Exchange <https://unix.stackexchange.com/questions/397445/how-to-reverse-the-direction-of-touchpad-two-finger-scrolling-in-wayland-gnome> <https://unix.stackexchange.com/a/397455>

# How to view Wi-Fi wireless controller information from the Terminal on Linux

System Information · Wi-Fi <https://facilitarelsoftwarelibre.blogspot.com/2021/11/como-ver-la-informacion-del-wi-fi-desde-una-terminal.html>

This tutorial was made on MX Linux 21, but the commands should work on other Linux distributions

This would be useful to know which one to look for to install. To find the name of the Wireless Card

type in the terminal:

lspci -v | grep Wireless

in my case on my Dell Inspiron 1750 laptop it returns this:

If your computer has any USB Wi-Fi Adapter

type:

lsusb -v | grep Wireless

To find out the driver name

type:

lspci -nn | grep Network

in my case it returns:

that text information can be copied; for example, here I put it:

0c:00.0 Network controller [0280]: Broadcom Inc. and subsidiaries BCM4312 802.11b/g LP-PHY [14e4:4315] (rev 01)

of that, what is very useful to me is:

Broadcom BCM4312

so if I search in synaptic for the word:

broadcom

I get:

that package:

b43-fwcutter

which I already have installed, it says:

    This package provides a tool for extracting BCM43xx wireless chip
    firmware from Broadcom's proprietary driver files.

    It is used by the firmware-b43(legacy)-installer packages as part of
    the automated process of downloading and installing firmware.

which means:

    This package provides a tool for extracting the BCM43xx wireless chip firmware from Broadcom's proprietary driver files.

    It is used by the firmware-b43(legacy)-installer packages as part of
    the automated process of downloading and installing firmware.

and also the other package:

broadcom-sta-dkms

it says:

    dkms source for the Broadcom STA Wireless driver

    Broadcom STA is a binary-only device driver to support the following IEEE
    802.11a/b/g/n wireless network cards: BCM4311-, BCM4312-, BCM4313-,
    BCM4321-, BCM4322-, BCM43142-, BCM43224-, BCM43225-, BCM43227-, BCM43228-,
    BCM4331-, BCM4360-, and BCM4352-based hardware.

    This package provides the source code for the wl kernel modules and makes use
    of the DKMS build utility to install them for the running kernel. The
    alternative package broadcom-sta-source can be used instead in case of build
    problems.

    The wireless-tools package is also required in order to make use of these
    modules. Kernel source or headers are required to compile these modules.

which translated is:

    dkms source for the Broadcom STA Wireless driver

    Broadcom STA is a binary-only device driver to support the following IEEE
    802.11a/b/g/n wireless network cards: BCM4311-, BCM4312-, BCM4313-,
    BCM4321-, BCM4322-, BCM43142-, BCM43224-, BCM43225-, BCM43227-, BCM43228-,
    BCM4331-, BCM4360-, and BCM4352-based hardware.

    This package provides the source code for the wl kernel modules and uses
    the DKMS build utility to install them for the running kernel. The
    alternative package broadcom-sta-source can be used instead in case of build
    problems.

    The wireless-tools package is also required in order to make use of these
    modules. Kernel source or headers are required to compile these modules.

and as you can see, there is the driver I need:

Note: Although it is true that on MX Linux 21 those packages are already installed and Wi-Fi works, this research could be useful for other Linux distributions, for example Debian Gnome or another version where the Wi-Fi on some laptop or PC may not work

# Extension to switch to night light (low blue light)

Toggle Night Light <https://extensions.gnome.org/extension/3933/toggle-night-light/>

**REPOSITORY WITH FILES**

I created a repository where I put some things I used:

<https://github.com/wachin/Gnome-like-MacBook-Pro>  
