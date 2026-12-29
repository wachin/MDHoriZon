---
description: "Create a new user in Debian 12 with gnome-system-tools and check its user privileges like those of the first user."
tags:
  - debian
  - gnome-system-tools
  - users
  - permissions
  - debian 12
alternate: ES/gnome-system-tools/20261128-nuevo-usuario-en-debian/gnome-system-tools
---
# How to create a new user in Debian with gnome-system-tools

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2026/02/como-crear-un-nuevo-usuario-en-debian-gnome-system-tools.html

---

I have Debian 12 Netinstall CD installed, and the tool it comes with is not easy for me to use to create a new user; for example, right now it has only one user called wachin, and I want to create another one called bryan, so the easiest thing is to install Gnome System Tools, like this:

    sudo apt install gnome-system-tools 

and after it is installed I look for it:

![](images/image_001.webp)  

enter the password and follow the steps. 

Important, in "**Advanced Settings**" under the "**User Privileges**" tab: 

![](images/image_002.webp)

You must check these permissions that the first user had:

  * Access external storage devices automatically
  * Connect to the Internet with a modem
  * Connect to a wireless network and other ethernet networks
  * Configure printers
  * Use sound devices
  * Use video devices
  * Use floppy drives
  * Use scanners
  * Use CD-ROM drives

so that it works properly

This could then be useful for another Linux operating system in which the Users and Groups tool is not very easy to use

Tips.- In some Linux operating systems, when logging in, no easy-to-use user selector appears, so you should write down the user and password in a note so that you can enter them manually
