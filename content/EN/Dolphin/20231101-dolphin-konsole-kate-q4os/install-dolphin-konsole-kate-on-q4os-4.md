---
description: "Install Dolphin, Konsole and Kate on Q4OS 4 (Debian 11 Bullseye base), with Dolphin Folder Color and how to fix Konsole's tiny fonts."
tags:
  - dolphin
  - konsole
  - kate
  - q4os
  - dolphin folder color
alternate: ES/Dolphin/20231101-dolphin-konsole-kate-q4os/instalar-en-q4os-4
---
# How to install Dolphin, Konsole, Kate on Q4OS 4

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2023/11/como-instalar-dolphin-konsole-kate-en-q4os.html

---

I installed Q4OS version 4 Gemini, which is based on Debian 11 Bullseye, and this desktop comes with some forks of Dolphin, Konsole, Kate but they do not work well for me, 

With Trinity Dolphin does not let me:

- see video previews
- I find it difficult to access my files

so I prefer to install the originals

To install all the dependencies so Dolphin works well, type:

    sudo apt install dolphin kde-baseapps konsole kde-cli-tools \  
         kio-extras kdegraphics-thumbnailers ffmpegthumbs engrampa \  
         kde-style-oxygen-qt5 kde-style-qtcurve-qt5 breeze \  
         papirus-icon-theme oxygen-icon-theme qt5-style-kvantum \  
         usb.ids mtp-tools qdbus-qt5 qt5ct kate

and I put the following dependency separately because I have found that it installs better this way:

    sudo apt install libkf5kdelibs4support5-bin

## Installing Dolphin Folder Color to change the color of folders (optional)

Copy all the following code (select it all at once) and paste it into a terminal:

    git clone https://github.com/wachin/dolphin-folder-color
    cd dolphin-folder-color
    sudo ./install.sh
    echo "Dios les bendiga" 

and a window may appear asking you to confirm the installation, Accept, or the window is similar to this one:

![](images/image_001.webp)

Accept  

**Restart Dolphin**

and open it again (so that it restarts), put in Konsole:

    /usr/bin/dolphin

and when you right-click on a folder the options to choose the folder colors you want will appear:

![](images/image_002.webp)

To see the change quickly, refresh the folders and files with:

F5

### **Konsole has very small letters and they cannot be seen well (in non-KDE environments)**

taken from:  

<https://facilitarelsoftwarelibre.blogspot.com/2020/02/konsole-tiene-letras-muy-pequenas-y-no.html>

This is how Konsole looks when you first install it (this is for Operating Systems not based on KDE):  

![](images/image_003.webp)  

so that they look better I like to configure it like this:  

click on "Preferences/Configure Konsole"  

![](images/image_004.webp)  

and then:  

![](images/image_005.webp)  

and I give the profile a name:  

![](images/image_006.webp)  

and by default it is like this:  

![](images/image_007.webp)  

generally a console is given monospaced fonts such as:

**Ubuntu Mono**

from the package: 

fonts-ubuntu-console  

**Liberation Mono**

from the package:  

fonts-liberation

**Dejavu Sans Mono**

from the package:  

fonts-dejavu

**IMB Plex Mono**  

from the package  

fonts-ibm-plex

There is also a very nice font called Iosevka:

**Iosevka Typeface**  
<https://facilitarelsoftwarelibre.blogspot.com/2022/08/fuente-tipografica-iosevka.html>  

**Note:** When you install a font, you must restart Konsole (close all instances and open it again) so that it becomes available  

and other fonts

for example I set it like this:  

![](images/image_008.webp)  

and I apply:  

![](images/image_009.webp)  

now I click on:  

![](images/image_010.webp)  

and click on ok:  

![](images/image_011.webp)  

now I must change the profile in:  

![](images/image_012.webp)  

and that's it:  

![](images/image_013.webp)  

and if you did not like the font type or size, you can edit it:  

![](images/image_014.webp)  

and there click on the tab: "Appearance"

#### Still does not work

Restart the computer and configure it again, and if it does not work restart the computer and configure it again. I have done this on:

**REFERENCES**

**Change colors in Dolphin folders (File Manager) on MX Linux 21, antiX 21 based on Debian 11 Bullseye, and Ubuntu 22.04 and others with "Dolphin Folder Color"**  
<https://facilitarelsoftwarelibre.blogspot.com/2022/05/cambiar-colores-en-carpetas-de-dolphin-con-dolphin-folder-color-en-debian-11-ubuntu-22.04.html>
