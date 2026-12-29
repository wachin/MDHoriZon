---
description: "How to install the Dolphin file manager with its KDE dependencies on MX Linux, antiX and Debian/Ubuntu systems, remove GVFS and set up dark mode."
tags:
  - dolphin
  - file manager
  - kde
  - mx linux
  - gvfs
alternate: ES/Dolphin/20190228-dolphin-en-entornos-no-kde/instalar-en-mx-y-antix
---
# Correctly install the Dolphin file manager on MX Linux, antiX and Debian-based systems in non-KDE environments (maybe Ubuntu-based ones too)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/11/instalar-correctamente-dolphin-en-entornos-no-kde.html

---

**Edited: 2025/07/9** When I switched from Windows to Linux I realized that the best file manager I could use instead of Windows Explorer is Dolphin; it is very complete and configurable. If you use Kubuntu, KDE Neon or some KDE-based Linux, everything will work for you, but I do not use them because my computer has few resources (it will also help you if you want to install KDE on top of a non-KDE Linux operating system).

This tutorial is meant to be applied on MX Linux, antiX and other Debian-based Linux operating systems, or Ubuntu flavours in non-KDE environments, or Linux Mint

**Note:** Installing Dolphin will install many KDE dependencies and they will take quite a few MB, but look at it this way: if, for example, you use the video editor Kdenlive ([or another KDE application](https://apps.kde.org/es/)), installing it will also install all of them.

**Note 2:** The [LXQT](https://lxqt-project.org/) desktop environment exists (you can search for distros that have it available on [Distrowatch](https://distrowatch.com/search-mobile.php?desktop=LXQt) ), for example [Lubuntu](https://lubuntu.me/), [Debian](https://facilitarelsoftwarelibre.blogspot.com/search/label/Descargar%20Debian) , or others use it, and in that environment there is no GVFS, so you do not have to uninstall it because it is written in Qt, the same as KDE and programs such as Kdenlive, Dolphin, Kate, etc., etc.

#### **Uninstall GVFS**

On Linux the following file managers: nautilus, thunar, caja, nemo, pcmanfm (or even pcmanfm-qt), xfe, use GVFS (GNOME Virtual File System). In the following image you can see their packages in the Task Manager of MX Linux 21 XFCE:

![](images/image_001.webp)

GVFS plays an important role in managing removable devices such as flash drives, as well as in accessing network resources and other types of file systems. Here in more detail:

1. Automatic mounting: GVFS makes it easy to automatically mount USB devices such as flash drives when you plug them into the computer.
2. Device access: It allows easy access to the files on these devices through the file manager.
3. Network protocol support: GVFS also handles protocols such as FTP, SFTP, WebDAV, allowing network resources to be accessed as if they were local folders.
4. Trash: It manages the trash functionality in GNOME systems.
5. Application integration: Many GNOME and GTK+ applications use GVFS to access files and devices.

**Conflict.-** Dolphin is the default file manager of KDE, and if, for example, whatever operating system you use already has a system to handle device mounting, installing Dolphin will install another one, from KDE, so the best thing is to uninstall GVFS so as not to have that system using resources for nothing, because it is important to know that:

1. KDE uses KIO (KDE Input/Output) instead of GVFS for similar functions.
2. Dolphin uses KIO to handle device mounting and access to network resources.
3. Uninstalling GVFS will not affect Dolphin's functionality for mounting flash drives or accessing network resources.

**However,** before uninstalling GVFS, consider the following:

1. Other installed applications: Some non-KDE applications might depend on GVFS for certain functionality, such as the file managers mentioned above, which would have to be uninstalled
2. Desktop environment: If your system uses GNOME components or another environment that depends on GVFS, you could lose some functionality.
3. Compatibility: Some applications might have problems accessing certain types of resources if GVFS is not present, but there are KDE programs you can look for so as not to use those applications

Let's continue with the tutorial to install Dolphin, and further down I explain how to uninstall GVFS

## **Dependencies for Debian 11, 12 and based on**  

The following dependencies will work for:

antiX 21, 23

<https://sourceforge.net/projects/antix-linux/files/>

and Debian 11, 12 bookworm

<https://facilitarelsoftwarelibre.blogspot.com/search/label/Descargar%20Debian>

MX Linux 21, 23

<https://sourceforge.net/projects/mx-linux/>

Install the dependencies; copy all of the following lines at once and press Enter:

    sudo apt install dolphin kde-baseapps konsole kde-cli-tools \  
         kio-extras kdegraphics-thumbnailers ffmpegthumbs ark \  
         kde-style-oxygen-qt5 kde-style-qtcurve-qt5 breeze \  
         papirus-icon-theme oxygen-icon-theme qt5-style-kvantum \  
         usb.ids mtp-tools qdbus-qt5 qt5ct  

and I put the following dependency separately because I have found that it installs better this way:

    sudo apt install libkf5kdelibs4support5-bin

and put them in a terminal and press ENTER

**Note:** This installation could serve as a basis for the LMDE 5 packages   

[Linux Mint Debian Edition 5](https://linuxmint.com/rel_elsie.php) (LMDE 5)

which is based on Debian 11

### Extra Applications / Programs for MX Linux 21 

Below I share some extra programs for Dolphin:

**Extra Applications / Programs for MX Linux 21 (based on Debian 11 Bullseye)**  
<https://facilitarelsoftwarelibre.blogspot.com/2022/08/aplicaciones-programas-extras-de-mx-linux.html>

of them, the most important for me and the ones I use:

**kde-servicemenu-checkhash-installdebs**.- To install deb  
**kde-servicemenu-kim4**.- To edit and compress images  

explanations in the post.   

## **Dependencies for Debian 10 and based on**

For Linux systems based on [Debian 10](https://www.debian.org/releases/buster/) ("buster"), e.g.:

[antiX 19](https://sourceforge.net/projects/antix-linux/files/old/antiX-19.4/)  
[MX Linux 19](https://sourceforge.net/projects/mx-linux/files/Old/MX-19.4/)

Install the dependencies; copy all of the following lines at once and press Enter:

    sudo apt install dolphin kde-baseapps konsole kde-cli-tools \  
         kio-extras kdegraphics-thumbnailers ffmpegthumbs ark \  
         kde-style-oxygen-qt5 kde-style-qtcurve-qt5 breeze \  
         papirus-icon-theme oxygen-icon-theme qt5-style-kvantum \  
         usb.ids mtp-tools kde-runtime qdbus-qt5 qt5ct

and I put the following dependency separately because I have found that it installs better this way:

    sudo apt install libkf5kdelibs4support5-bin

Of these dependencies** the following:  

**kde-runtime**  
It is necessary for Linux systems based on **Debian 10 buster**, e.g. in antiX 19, MX Linux 19, and it is used to see the progress of the files you are copying; you can check at: <https://packages.debian.org/kde-runtime>

I clarify that **Debian 11 bullseye** does not need that package:

![](images/image_002.webp)  

**Note:** Debian 9 stretch also needs it, but that one is very old and I do not know if anyone uses it.  

### Package names in Debian

I put the following here because you should know that on Linux operating systems they sometimes remove packages or add others for the different releases, so you will know from which operating system this tutorial will work, from where to where it can be used:

<https://packages.debian.org/kde-baseapps> Debian **9**,**10,11** to sid  
<https://packages.debian.org/konsole> Debian **9**,**10,11** to sid  
<https://packages.debian.org/kde-cli-tools> Debian 9,**10,11** to sid  
<https://packages.debian.org/kio-extras> Debian **9**,**10,11** to sid  
<https://packages.debian.org/kdegraphics-thumbnailers> Debian **9**,**10,11** to sid  
<https://packages.debian.org/ffmpegthumbs> Debian **9**,**10,11** to sid  
<https://packages.debian.org/kde-style-oxygen-qt5> Debian **9**,**10,11** to sid  
<https://packages.debian.org/kde-style-qtcurve-qt5> Debian **9**,**10,11** to sid  
<https://packages.debian.org/ark> Debian **9**,**10,11** to sid[  
https://packages.debian.org/qt5-style-kvantum](https://packages.debian.org/qt5-style-kvantum) Debian **10,11** to sid  
<https://packages.debian.org/papirus-icon-theme> Debian **10,11** to sid  
<https://packages.debian.org/qt5ct> Debian **10,11** to sid  
<https://packages.debian.org/libkf5kdelibs4support5-bin> Debian **9**,**10,11** to sid  
<https://packages.debian.org/usb.ids> Debian **10, 11** to sid  
<https://packages.debian.org/gnome-clocks> Debian **9**,**10,11** to sid[  
https://packages.debian.org/qdbus-qt5 ](https://packages.debian.org/qdbus-qt5)Debian **9**,**10,11** to sid[  
https://packages.debian.org/qt5ct](https://packages.debian.org/qt5ct) Debian **10,11** to sid

## Use F5 to refresh Dolphin  

Sooner or later you will have to use the F5 key at some point to reload Dolphin so that some document, image or file that you have copied or downloaded in some way, and that some program has created, becomes visible; for example a screenshot made by Ksnip, or another program (this is how it works in a non-KDE environment, but we can adapt)

## **Dependencies for Ubuntu focal 20.04, jammy 22.04**

    sudo apt install dolphin kde-baseapps konsole kde-cli-tools \  
         kio-extras kdegraphics-thumbnailers ffmpegthumbs ark \  
         kde-style-oxygen-qt5 kde-style-qtcurve-qt5 breeze \  
         papirus-icon-theme oxygen-icon-theme libkf5kdelibs4support5-bi \  
         usb.ids mtp-tools qt5-style-kvantum qt5ct

**Extra packages:**

**usb.ids**

It is used to mount Android devices

**qt5-style-kvantum**

This package is new and is used for the Dark Theme when it is enabled with qt5ct, which is present in the repositories since 20.04   

## **Dependencies for Ubuntu 18.04**  

The following dependencies will work for and are based on the [releases of ](https://releases.ubuntu.com/)[Ubuntu](https://releases.ubuntu.com/) such as:

Ubuntu bionic 18.04

Copy all of the following lines at once:

    sudo apt install dolphin kde-baseapps konsole kde-cli-tools \  
         kio-extras kdegraphics-thumbnailers ffmpegthumbs ark \  
         kde-style-oxygen-qt5 kde-style-qtcurve-qt5 breeze \  
         papirus-icon-theme oxygen-icon-theme libkf5kdelibs4support5-bin \  
         mtp-tools kde-runtime qt5ct  

### Package names in Ubuntu

If you install Dolphin on Kubuntu you will have no problems, because there it would work well, but it might not work on other non-KDE distributions.  
As an example, I list the package names as they are in the Ubuntu repositories (the + means from there onwards):

<https://packages.ubuntu.com/kde-baseapps> bionic (18.04)+  
<https://packages.ubuntu.com/konsole> bionic (18.04)+  
<https://packages.ubuntu.com/kde-cli-tools> bionic (18.04)+  
<https://packages.ubuntu.com/kio-extras> bionic (18.04)+  
<https://packages.ubuntu.com/kdegraphics-thumbnailers> bionic (18.04)+  
<https://packages.ubuntu.com/ffmpegthumbs> bionic (18.04)+  
<https://packages.ubuntu.com/kde-style-oxygen-qt5> bionic (18.04)+  
<https://packages.ubuntu.com/kde-style-qtcurve-qt5> bionic (18.04)+  
<https://packages.ubuntu.com/ark> bionic (18.04)+  
<https://packages.ubuntu.com/papirus-icon-theme> bionic (18.04)+[  
](https://packages.ubuntu.com/papirus-icon-theme)<https://packages.ubuntu.com/qt5ct> bionic (18.04)+  
<https://packages.ubuntu.com/libkf5kdelibs4support5-bin> bionic (18.04)+  
<https://packages.ubuntu.com/mtp-tools> bionic (18.04)+   
<https://packages.ubuntu.com/qdbus-qt5> bionic (18.04)+  
<https://packages.ubuntu.com/usb.ids> **focal** (20.04) +  
**<https://packages.ubuntu.com/qt5-style-kvantum> focal (20.04)+**  
<https://packages.ubuntu.com/qt5ct>** bionic (18.04)+

**Note for kde-runtime**  
This package is only necessary for:

Xenial (16.04)  
Bionic (18.04)

it is used to see the progress of the files you are copying; install it only for them:  

    sudo apt install kde-runtime

you can check at:  

<https://packages.ubuntu.com/kde-runtime>  

![](images/image_003.webp)

it is not available for Ubuntu 20.04 packages and it is not needed.

**Note for Qt5ct on Ubuntu 16.04.-** You must install it from a PPA; search on Google.  

### Uninstall GVFS

Once Dolphin is installed, if you are sure that your system does not need GVFS for any other application or function — in my case I do not need any application that uses GVFS because I always use replacements in KDE applications — if that is the case, you can proceed with the uninstallation; look for it in Synaptic:

![](images/image_004.webp)

and uninstall it:

![](images/image_005.webp)

**Note:** If it does not work the first time, try again; it will work.  

also all the dependencies:

![](images/image_006.webp)

Also remove Thunar, but only the Thunar package, because otherwise it uninstalls desktop things; it should look like this:

![](images/image_007.webp)

if you have another file manager that depends on gvfs, uninstall it too if you can; for example, in LXQT the pcmanfm-qt package, which is the file manager, also removes the desktop when you try to remove it, so just leave it.  

Now **reboot** the computer.

## Possibility that an Android phone fails to mount when connecting if GVFS is not uninstalled

If you do not uninstall GVFS, for example when connecting an Android phone "Redmi Note 11" to my Dell Inspiron 1750 laptop with 32-bit MX Linux 21 XFCE version, it does not connect at first; the following image is from the Dolphin file manager:

![](images/image_008.webp)

To solve this if you do not uninstall GVFS: 

- you must close Dolphin and close other file managers, and open Dolphin again, and only use Dolphin as the file manager (others may be installed, but only have this one open), so the best thing is to only use Dolphin and uninstall any other file manager that depends on GVFS. By the way, PCmanFM has a QT version: pcmanfm-qt, which does not depend on GVFS and is compatible with KDE; there you just have to search in Symaptic for a file manager and, when marking it for installation, observe which dependencies are marked

In the following image only Dolphin is open, and my Android phone is correctly mounted:

![](images/image_009.webp)

Also, in the image you can see the name "disk", which is a 64 GB external memory that I put in my phone 

### **The following tutorial on using Ark may be to your liking:**

**Extract here with Ark in Dolphin on non-KDE Linux operating systems**  
<https://facilitarelsoftwarelibre.blogspot.com/2021/03/extraer-aqui-con-ark-en-dolphin-en-OS-no-KDE.html>  

Now you need to see the following tutorial to solve problems with KDE programs in non-KDE environments:

**Qt5ct does not configure my KDE Qt5 applications, e.g. the Dolphin File Manager, Kdenlive, Kate, Ksnip, etc.**  
<https://facilitarelsoftwarelibre.blogspot.com/2021/09/qt5ct-no-configura-mis-aplicaciones-kde-en-mx-linux.html>

Open Qt5Ct after it is fixed; you can launch it if you have it installed from the terminal like this:

Open Qt5Ct; you can launch it if you have it installed from the terminal like this:  

    qt5ct

or it is also among your applications

![](images/image_010.webp)

and you will see that it works; there you can choose, for example, the theme:

Papirus

![](images/image_011.webp)

you can also use:

Breeze  
Oxygen  

because these are also compatible with Dolphin Folder Color

### **Dark Theme (Dark Mode) for Dolphin**  

The package:  

**qt5-style-kvantum**

![](images/image_012.webp)

**is necessary to be able to set a dark theme on Dolphin and have it display properly; this is chosen in qt5ct, which, since we already installed it, we can search for among all the applications

once it is open, to set the dark theme, in the default "Appearance" tab click on:

**Style / kvantum-dark**

![](images/image_013.webp)

and click **Apply** and **OK**; the interface will turn dark:

![](images/image_014.webp)

it is also necessary in the tab:

**Icon theme**

to choose a dark theme, which can be:

![](images/image_015.webp)

**_Breeze Dark_**

or:  

**_Papirus-Dark_**  

both of these are compatible with changing folder colors with "Dolphin Folder Color"; now:   

**Restart Dolphin** (If you had Dolphin open, close it and open it again)

Dolphin with dark theme in icon view:   

![](images/image_016.webp)

Dolphin with dark theme in list view:

![](images/image_017.webp)

that is the only theme I know that works well in dark mode in Dolphin with the Breeze Dark or Papirus Dark icon themes. If any of you knows another compatible icon theme, let me know  

## Folder Colors with "Dolphin Folder Color"  

If you use:

MX Linux 21 (based on Debian 11)  
antiX 21 (based on Debian 11)

or Linux systems based on Debian 11

see the following post:

**Change folder colors in Dolphin (File Manager) on MX Linux 21, antiX 21 based on Debian 11 Bullseye, and Ubuntu 22.04 with "Dolphin Folder Color"**  

<https://facilitarelsoftwarelibre.blogspot.com/2022/05/cambiar-colores-en-carpetas-de-dolphin-con-dolphin-folder-color-en-debian-11-ubuntu-22.04.html>

If you use:

MX Linux 19 (based on Debian 10)  
antiX 19 (based on Debian 10)

or Linux systems based on Debian 10

see the following post:

**Change folder colors in Dolphin (File Manager) on MX Linux 19, antiX 19 based on Debian 10 or Debian 9, Ubuntu 18.04, 16.04 "Dolphin Folder Color"**  
<https://facilitarelsoftwarelibre.blogspot.com/2019/10/cambiar-colores-en-carpetas-de.html>

### **Konsole has very small letters and they cannot be seen well (in non-KDE environments)**

taken from:  

<https://facilitarelsoftwarelibre.blogspot.com/2020/02/konsole-tiene-letras-muy-pequenas-y-no.html>

This is how Konsole appears when you first install it (this is for operating systems not based on KDE):  

![](images/image_018.webp)  

so that they can be seen better, I like to configure it like this:  

click on "Preferences/Configure Konsole"  

![](images/image_019.webp)  

and then:  

![](images/image_020.webp)  

and I give the profile a name:  

![](images/image_021.webp)  

and by default it is like this:  

![](images/image_022.webp)  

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

**Note:** When you install a font, you must restart Konsole (close all instances and open it again) for them to appear as available   

and other fonts

for example I set it like this:  

![](images/image_023.webp)  

and I apply:  

![](images/image_024.webp)  

now I click on:  

![](images/image_025.webp)  

and click on OK:  

![](images/image_026.webp)  

now I must change the profile in:  

![](images/image_027.webp)  

and that's it:  

![](images/image_028.webp)  

and if you did not like the font type or size, you can edit it:  

![](images/image_029.webp)  

and there click on the tab: "Appearance"

#### It still does not work

Restart the computer and configure it again, and if it does not work, restart the computer and configure it again. I have done this on:

antiX 19, MX Linux 19 based on Debian 10 Buster  
antiX 21, MX Linux 21 based on Debian 11 Bullseye

and it always works for me (and if not, at some point the settings become fixed, but they do get fixed. If anyone knew how to make it permanent in one go, let me know).   

### **Open terminal here with Dolphin**

**Taken from:**

<https://facilitarelsoftwarelibre.blogspot.com/2020/02/abrir-terminal-aqui-con-administradores.html>

configure Dolphin like this:  

![](images/image_030.webp)  

there add the terminal:  

![](images/image_031.webp)  

**Note:** You can also place it on the left or right; the up and down arrows are used for that 

and once located in the place where you need to open the terminal, click on:  

![](images/image_032.webp)  

**Note:** For the letters to be seen well, you must configure a custom profile in Konsole

I also advise you to add the Refresh button, or what would be the same, F5

![](images/image_033.webp)

**How to enable the preview of LibreOffice ODT (Open Document) documents in the Dolphin or Dolphin4 file manager on Ubuntu and Debian-based systems**  
Maybe on Debian 10 or 9 you may need to use this (on Debian 11 bullseye-based systems such as antiX 21, MX Linux 21 it is not necessary):  

<https://facilitarelsoftwarelibre.blogspot.com/2019/11/como-activar-la-vista-previa-de.html>

## Other tutorials you may need

**Add an option/menu to Dolphin to run Python scripts (Debian 12)**

<https://facilitarelsoftwarelibre.blogspot.com/2024/08/anadir-dolphin-una-opcion-para-ejecutar-scrpts-en-python.html>

![](images/image_034.webp)

**How to create a new Document in the Dolphin menu, for example: Markdown .md**

<https://facilitarelsoftwarelibre.blogspot.com/2024/11/como-se-crea-un-documento-nuevo-en-el-menu-de-dolphin-en-linux.html>

![](images/image_035.webp)

## Queries 

With the above, the following problems have been solved in Dolphin on non-KDE Linux operating systems:  

In the Dolphin file manager, properties "File type options" do not work - Solution for antiX, Debian 

<https://facilitarelsoftwarelibre.blogspot.com/2019/09/no-funcionan-en-propiedades-opciones-de.html>  

In Preferences, Dolphin preview options do not appear in antiX 9   
<https://facilitarelsoftwarelibre.blogspot.com/2019/10/en-preferencias-no-aparecen-las.html>  

The progress bar (little window) for files being copied does not appear in Dolphin in antiX 9   
<https://facilitarelsoftwarelibre.blogspot.com/2019/10/no-aparece-progreso-de-los-archivos.html>  

Dolphin File Manager has no video preview in antiX and Debian 9 (Stretch) - SOLUTION  
<https://facilitarelsoftwarelibre.blogspot.com/2019/08/dolphin-administrador-de-archivos-no.html>  

Dolphin file manager has no preview for PDF on Ubuntu, Debian, Linux Mint   
<https://facilitarelsoftwarelibre.blogspot.com/2019/11/administrador-de-archivos-dolphin-no.html>  

God bless you  
