---
description: "Tutorial to install Ark on non-KDE Linux and extract or compress files, even with a password, from Dolphin."
tags:
  - ark
  - dolphin
  - file compression
  - kde
alternate: ES/Ark/20210301-extraer-y-comprimir-con-ark/dolphin-linux-no-kde
---
# Extract Here and Compress with Ark in Dolphin on Non-KDE Linux Operating Systems

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/03/extraer-aqui-con-ark-en-dolphin-en-OS-no-KDE.html

---

This tutorial is for non-KDE Linux operating systems, since on Kubuntu or KDE Neon or other KDE-based systems it is already installed by default.

**INSTALLING ARK**  

Enter in the terminal:

    sudo apt install ark p7zip-full rar unrar unzip zip

## USAGE

### Extract here

The following image is from Dolphin on Debian 12:

![](images/image_001.webp)

I advise you to use the option:

**" Extract compressed file here, auto-detect subfolder"**

### To compress a folder with files inside

(The following image is on MX Linux 21) In the Dolphin file manager, right-click on a folder:

![](images/image_002.webp)

If you want, you can compress as ZIP, but I told you to click on:

Compress to...

so that you see the other options, a menu will appear

### To compress to RAR, Zip, 7-zip and set a password  

If you want to compress to RAR, Zip or 7z to set a password, look for that type like this:

![](images/image_003.webp)

there in the drop-down menu:

![](images/image_004.webp)

there you will find:

7z  
RAR  
Zip

and there follow the steps to set the password, for example for RAR:

![](images/image_005.webp)

## Configure Ark

Maybe someday you will want to configure it; to do so you can look for it among the installed applications, well that depends on which operating system you are using and which window manager, at the moment I am using OpenBox as the window manager and here I will show you with xfce4-appfinder:

![](images/image_006.webp)

Ark options:

![](images/image_007.webp)

and click on:

"Configure Ark"

## UNINSTALL

In case you need to uninstall Ark, enter   

    sudo apt remove ark

Close Dolphin and open it again   

God bless you  
