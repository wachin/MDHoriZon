---
description: "How to repair a Windows NTFS partition from Linux with Disks and ntfsfix when it does not allow renaming files or folders."
tags:
  - ntfs
  - windows
  - linux
  - ntfsfix
  - gnome-disk-utility
alternate: ES/Linux-junto-a-Windows/20210828-reparar-particion-ntfs/windows-en-linux
---
# Repair a Windows NTFS partition from Linux

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/03/reparar-particion-de-windows-ntfs-desde-linux.html

---

Yes, it is possible to repair a Windows drive from Linux using Disks, this in case at some point some NTFS partition gives you problems in Linux, for example that it does not let you rename some file or folder name or some other kind of problem  

This tutorial is for Ubuntu and official flavours and for Debian Operating Systems or based on it (others could be adapted to try to make it work)    

## Install Disks

On Ubuntu and Flavours you will only need to install Disks

But if you use a minimalist x11 window manager such as fluxbox, iceWM, openbox, etc. (or Operating Systems that use them such as antiX, MX Linux) you will need to install "**policykit-1-gnome** " (skip this step if you use Ubuntu or one of its flavours):

**Cannot mount NTFS or exFAT partition of Windows on antiX, or if you use iceWM, fluxbox, openbox and other x11 window managers on Ubuntu and based on it**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/09/no-se-puede-montar-particion-exfat-o-ntfs-en-ubuntu-debian-o-bsados.html>

![](images/image_001.webp)

Then if  

If you did not have Disks installed, install it like this in a terminal:

    sudo apt install gnome-disk-utility

this application is in the Ubuntu repositories since Xenial:

<https://packages.ubuntu.com/gnome-disk-utility>

and in Debian since Jessie:

<https://packages.debian.org/gnome-disk-utility>   

It can also be installed in synaptic by searching for the word

gnome disks

![](images/image_002.webp)

in the properties, the executable is called like this:  

![](images/image_003.webp)

once installed, to open it on antiX look for it in the installed programs:  

![](images/image_004.webp)

you can also search in the application launcher:  

![](images/image_005.webp)

with the name Disks:

![](images/image_006.webp)

on other operating systems look for it in a similar way

Also if you want to launch it from the terminal you can launch it like this:

    gnome-disks

and click on your partition, in my case like this:

![](images/image_007.webp)

now you have to make sure it is unmounted:

![](images/image_008.webp)

it should look like this:  

![](images/image_009.webp)

now right-click on the "Device" and copy the path:

![](images/image_010.webp)

now I must in my case write like this in the terminal:

    sudo ntfsfix /dev/sda8

and this in an image when executing it looks like this:

![](images/image_011.webp)

and that is all, now when opening the partition in the Thunar file manager you can already change folder names, files, copy, delete on that NTFS partition:

![](images/image_012.webp)

## REPAIR DRIVE ERRORS (IN WINDOWS)

If none of the above works, in Windows right-click on the Drive and there is an option to repair the errors, then restart and enter Linux again, it is very possible that this will fix it.

God bless you

**Based on:**

**Fix corrupt NTFS partition without Windows**  
<https://askubuntu.com/a/47711/145772>  
