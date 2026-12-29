---
description: "Change Dolphin folder colors on non-KDE Linux with Dolphin Folder Color, Qt5ct and a dark theme."
tags:
  - dolphin
  - dolphin folder color
  - folder colors
  - qt5ct
  - dark theme
alternate: ES/Dolphin/20221128-colores-en-carpetas-dolphin/dolphin-folder-color
---
# Change folder colors in Dolphin (File Manager) on MX Linux 21, antiX 21 based on Debian 12, 11, Ubuntu 22.04 and others with "Dolphin Folder Color"

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2022/05/cambiar-colores-en-carpetas-de-dolphin-con-dolphin-folder-color-en-debian-11-ubuntu-22.04.html

---

![](images/image_001.webp)

# Dolphin Color Folder, Debian 12, 11, Ubuntu 22.04

This tutorial is only for Linux operating systems based on Debian 11, and also based on Ubuntu 22.04; you can try it on those based on Ubuntu 20.04 and let me know if it works

# Tutorial intended for non-KDE Linux

It is intended for Linux distributions that are NOT based on KDE (such as Kubuntu, KDE Neon, etc.), since there all the dependencies for Dolphin to work properly are already installed. This tutorial is so you can use Dolphin Color Folder on other Linux distributions where it does not work

# Installing Dolphin

To make Dolphin work correctly on non-KDE Linux operating systems, put these commands in a terminal all at once:

    sudo apt install dolphin kde-baseapps konsole kde-cli-tools \  
         kio-extras kdegraphics-thumbnailers ffmpegthumbs ark \  
         kde-style-oxygen-qt5 kde-style-qtcurve-qt5 breeze \  
         papirus-icon-theme oxygen-icon-theme qt5-style-kvantum \  
         usb.ids mtp-tools qdbus-qt5 qt5ct

and then the following one (I put it separately because I don't know why it doesn't want to install together with the others above):

    sudo apt install libkf5kdelibs4support5-bin qt5ct

Once installed, it will be among all your applications, for example:

![](images/image_002.webp)

but if not, you can launch it from the terminal like this:

    dolphin

Installing Dolphin Folder Color

Copy all the following code (select it all at once) and paste it into a terminal:

    git clone https://github.com/wachin/dolphin-folder-color
    cd dolphin-folder-color
    sudo ./install.sh
    echo "Dios les bendiga" 

and a window may appear asking you to confirm the installation, Accept; the window is similar to this one (this is a screenshot of an earlier version of MX)  

![](images/image_003.webp)

and then the following window will appear:

![](images/image_004.webp)

**Restart Dolphin**

there, as you can see, you have to click Accept and close Dolphin and open it again (to restart it)

and when you right-click on any folder, the options to choose the folder colors you want will appear:

![](images/image_005.webp)

To see the change quickly, refresh the folders and files with:

F5  

Now you need to see the following tutorial to solve problems with KDE programs in non-KDE environments:

**Qt5ct does not configure my KDE Qt5 applications, e.g. the Dolphin File Manager, Kdenlive, Kate, Ksnip, etc.**  
<https://facilitarelsoftwarelibre.blogspot.com/2021/09/qt5ct-no-configura-mis-aplicaciones-kde-en-mx-linux.html>

Open Qt5Ct once fixed; if you have it installed you can launch it from the terminal like this:  

    qt5ct

or it is also among your applications

![](images/image_006.webp)

and you will see that it works; there you can choose, for example, the theme

Papirus

![](images/image_007.webp)

you can also use:

Breeze  
Oxygen  

since these are also compatible with Dolphin Folder Color

### **Dark Theme (Dark Mode) for Dolphin**  

The package:  

**qt5-style-kvantum**

![](images/image_008.webp)

**it is necessary to be able to put a dark theme on Dolphin and have it display well; it is chosen in qt5ct, which, since we already installed it, we can search for among all the applications

once open, to set the dark theme, in the default "Appearance" tab click on:

**Style / kvantum-dark**

![](images/image_009.webp)

and click **Apply** and **Accept**; the interface will turn dark:

![](images/image_010.webp)

it is also necessary, in the tab:

**Icon theme**

to choose a dark theme, which can be:

![](images/image_011.webp)

**_Breeze Dark_**

or:  

**_Papirus-Dark_**  

these two are compatible with changing the folder colors with "Dolphin Folder Color", now:   

**Restart Dolphin** (if you had Dolphin open, close it and open it again)

Dolphin with dark theme in icon view:  

![](images/image_012.webp)

Dolphin with dark theme in list view:

![](images/image_013.webp)

that is the only theme I know that works well in dark mode in Dolphin with the Breeze Dark or Papirus Dark icon themes. If any of you know another compatible icon theme, let me know  

# Icon themes compatible with Dolphin Folder color

Not all icon themes are compatible; the ones I know to be compatible are:

**Breeze Icon Theme.-** Which we already installed when we installed the Breeze package, and it also has icons to use with the dark theme (Dark Mode)  

**Oxygen Icon Theme.-** As far as I know, this icon theme comes installed by default on KDE Linux operating systems, but it can be installed like this:

    sudo apt install oxygen-icon-theme

**Nuvola Orange Icon Theme.-** Which is a fork I made of the Nuvola theme; the installation instructions are at:

<https://facilitarelsoftwarelibre.blogspot.com/2020/06/tema-de-iconos-nuvola-color-naranja.html>

only that my theme is not entirely complete; I added the missing colors for some folders so it could be used with Dolphin Folder Color; if you want, you can try it 

**papirus-icon-theme.-** and it also has icons to use with the dark theme (Dark Mode)

**vimix-icon-theme.-** It may also work:

<https://github.com/vinceliuice/vimix-icon-theme>

but I have not tested it.

**KDE Store Full Icon Themes**.- There are many KDE icon themes at:

[https://store.kde.org/browse?cat=132&order=latest](https://store.kde.org/browse?cat=132&order=latest)

![](images/image_014.webp)

some of them could be compatible and have the necessary colored folders, but testing is needed; let me know if you find any

**TUTORIAL APPLICABLE TO:**  
- [Ubuntu](https://distrowatch.com/table.php?distribution=ubuntu) 22.04 (let me know if it works on 20.04) and all its [official flavors or derivatives](https://www.ubuntu.com/about/about-ubuntu/flavours): [Lubuntu](http://lubuntu.me/), [Ubuntu Budgie](https://ubuntubudgie.org/), [Ubuntu Kylin](http://www.ubuntukylin.com/), [Ubuntu MATE](https://ubuntu-mate.org/), [Ubuntu Studio](http://ubuntustudio.org/), [Xubuntu](https://xubuntu.org/) and unofficial ones such as: [Linux Mint](https://distrowatch.com/table.php?distribution=mint), [Trisquel](https://distrowatch.com/table.php?distribution=trisquel), [Elementary OS](https://distrowatch.com/table.php?distribution=elementary), [Zorin OS](https://distrowatch.com/table.php?distribution=zorin), [KDE Neon](https://distrowatch.com/table.php?distribution=kdeneon), [Pop!_OS](https://distrowatch.com/table.php?distribution=popos), [Linux Lite](https://distrowatch.com/table.php?distribution=lite), [Trisquel](https://trisquel.info/), etc. and operating systems based on [Debian](https://distrowatch.com/table.php?distribution=debian) 11 such as: [MX Linux](https://distrowatch.com/table.php?distribution=mx), [Deepin](https://distrowatch.com/table.php?distribution=deepin), [antiX](https://distrowatch.com/table.php?distribution=antix), [Kali](https://distrowatch.com/table.php?distribution=kali), [Sparky](https://distrowatch.com/table.php?distribution=sparky), [Parrot](https://distrowatch.com/table.php?distribution=parrot), [Tails](https://distrowatch.com/table.php?distribution=tails), [Q4OS](https://distrowatch.com/table.php?distribution=q4os), [PureOS](https://distrowatch.com/table.php?distribution=pureos), [Voyager Live](https://distrowatch.com/table.php?distribution=voyager), [Volumio](https://distrowatch.com/table.php?distribution=volumio), [Raspbian](https://distrowatch.com/table.php?distribution=raspbian), [Whonix](https://distrowatch.com/table.php?distribution=whonix), [Slax](https://distrowatch.com/table.php?distribution=slax), [SteamOS](https://distrowatch.com/table.php?distribution=steamos), [AV Linux](https://distrowatch.com/table.php?distribution=avlinux), [SolydXK](https://distrowatch.com/table.php?distribution=solydxk), [Pardus](https://distrowatch.com/table.php?distribution=pardus), [Proxmox](https://distrowatch.com/table.php?distribution=proxmox), [Academic GNU/Linux](https://distrowatch.com/table.php?distribution=academix), [Univention Corporate Server](https://distrowatch.com/table.php?distribution=univention), [Debian Edu/Skolelinux](https://distrowatch.com/table.php?distribution=skolelinux), etc., which use [DEB](https://es.wikipedia.org/wiki/Deb) package management  

**and it should work on:**  
distributions that use [RPM](https://es.wikipedia.org/wiki/RPM_Package_Manager) package management such as [Fedora](https://distrowatch.com/table.php?distribution=fedora), [Red Hat](https://distrowatch.com/table.php?distribution=redhat), [OpenSUSE](https://distrowatch.com/table.php?distribution=opensuse), [CentOS](https://distrowatch.com/table.php?distribution=centos), [Scientific](https://distrowatch.com/table.php?distribution=scientific), etc.  
- Other Linux distributions based on [Arch Linux](https://distrowatch.com/table.php?distribution=arch) such as: [Antergos](https://distrowatch.com/table.php?distribution=antergos), [Manjaro](https://distrowatch.com/table.php?distribution=manjaro), [ArchBang](https://distrowatch.com/table.php?distribution=archbang)  
- and other independent Linux distributions such as: [Gentoo](https://distrowatch.com/table.php?distribution=gentoo), [Mageia](https://distrowatch.com/table.php?distribution=mageia), [Quirky](https://distrowatch.com/table.php?distribution=quirky), [Solus](https://distrowatch.com/table.php?distribution=solus), etc. ** _But other commands are used there to install applications, which you will have to look up. Possibly in distributions after 2020_**

God bless you** __**  
