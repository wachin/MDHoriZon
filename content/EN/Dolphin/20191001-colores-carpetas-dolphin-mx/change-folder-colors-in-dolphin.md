---
description: "How to install Dolphin and Dolphin Folder Color to change folder colors on MX Linux 19, antiX 19 and Ubuntu 18.04/16.04."
tags:
  - dolphin
  - dolphin folder color
  - mx linux
  - antix
  - kde
alternate: ES/Dolphin/20191001-colores-carpetas-dolphin-mx/dolphin-folder-color
---
# Change folder colors in Dolphin (file manager) on MX Linux 19, antiX 19 based on Debian 10 Buster or 9, and Ubuntu 18.04, 16.04 with "Dolphin Folder Color"

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/10/cambiar-colores-en-carpetas-de.html

---

![](images/image_001.webp)  

## Tutorial works on Debian 10, 9, Ubuntu 18.04, 16.04 based systems

This tutorial is only for Linux Operating Systems based on Debian 10 and I also remember that it works for Debian 9 based ones, also Ubuntu 18.04 based ones and you can try it on Ubuntu 16.04 based ones

## Tutorial does not work on Debian 11, Ubuntu 22.04

This tutorial is not for Debian 11 and based on it, or Ubuntu 22.04 and based on it (I do not know if it works on Ubuntu 20.04. If someone tests it let me know please)  

## Tutorial intended for Linux, not KDE   

This tutorial is intended for Linux Distributions that are NOT based on KDE (such as Kubuntu, KDE Neon, etc.) since there all the dependencies come installed for Dolphin to work properly. This tutorial is so that you can use Dolphin Folder Color on other Linux Distributions where it does not work for you  

## Installing Dolphin

For Dolphin to work correctly on non-KDE Linux Operating Systems, enter these commands in a terminal at the same time:

    sudo apt install dolphin kde-baseapps konsole kde-cli-tools \
         kio-extras kdegraphics-thumbnailers ffmpegthumbs engrampa \
         kde-style-oxygen-qt5 kde-style-qtcurve-qt5 breeze \
         qt5-style-kvantum papirus-icon-theme oxygen-icon-theme

and then the following (I put it separately because I don't know why it does not want to install along with the others above):

    sudo apt install qt5ct

Once installed, it will be among all your applications, for example in antiX Linux:

![](images/image_002.webp)

but if not you can launch it from the terminal like this:

    qt5ct

## **Installing Dolphin Folder Color**

Copy all the following code (select it all at once) and paste it into a terminal:

    wget https://github.com/mefsaal/dolphin-folder-color/archive/refs/tags/v1.9.tar.gz
    tar xf v1.9.tar.gz
    cd dolphin-folder-color-1.9
    sudo ./install.sh
    echo "Dios les bendiga"

and the following window will appear:

![](images/image_003.webp)  

there as you can see you have to click OK, then this window will appear:  

![](images/image_004.webp)  

click OK, press Enter in the terminal and Restart Dolphin (close it if you had it open and open it again)

and when you right-click on a folder the options to choose the folder colors you want will appear:

![](images/image_005.webp)  

For the change to be displayed quickly refresh the folders and files with: F5

Now you need to see the following tutorial to solve problems with KDE programs in non-KDE environments:

**Qt5ct does not configure my KDE Qt5 applications e.g. the Dolphin File Manager, Kdenlive, Kate, Ksnip, etc.**  
<https://facilitarelsoftwarelibre.blogspot.com/2021/09/qt5ct-no-configura-mis-aplicaciones-kde-en-mx-linux.html>

Open Qt5Ct after fixing it, you can launch it if you have it installed from the terminal like this:

    qt5ct

or it is also among your applications

![](images/image_006.webp)

and you will see that it works, there you can choose for example the theme

Papirus

![](images/image_007.webp)

you can also use:

Breeze  
Oxygen  

since these are also compatible with Dolphin Folder Color

**Dark Mode for Dolphin**

This is as information, in MX Linux 21 there is a package called:  

**qt5-style-kvantum**

that is a theme to put Dolphin in dark mode, you can see about this at:

<https://facilitarelsoftwarelibre.blogspot.com/2022/05/cambiar-colores-en-carpetas-de-dolphin-con-dolphin-folder-color-en-debian-11-ubuntu-22.04.html>

# Icon themes compatible with Dolphin Folder Color

Not all icon themes are compatible, the ones I know are compatible are:

**Breeze Icon Theme.-** Which we already installed when we installed the Breeze package, and it also has icons to use with the dark theme (Dark Mode)  

**Oxygen Icon Theme.-** This icon theme as far as it comes by default installed on KDE Linux Operating Systems but it can be installed like this:

    sudo apt install oxygen-icon-theme

**Nuvola Orange Icon Theme.-** Which is a Fork that I made of the Nuvola theme, the installation instructions are at:

<https://facilitarelsoftwarelibre.blogspot.com/2020/06/tema-de-iconos-nuvola-color-naranja.html>

only that my theme is not entirely complete, I put the missing colors of some folders in order to use it with Dolphin Folder Color, if you want you can try it

**papirus-icon-theme.-** and it also has icons to use with the dark theme (Dark Mode)

**vimix-icon-theme.-** It may also work:

<https://github.com/vinceliuice/vimix-icon-theme>

but I have not tested it.

**KDE Store Full Icon Themes**.- There are many KDE icon themes at:

[https://store.kde.org/browse?cat=132&order=latest](https://store.kde.org/browse?cat=132&order=latest)

![](images/image_008.webp)

some of them could be compatible and have the necessary color folders, but it is necessary to test, let me know if you find any

**TUTORIAL APPLICABLE TO:**  
- [Ubuntu](https://distrowatch.com/table.php?distribution=ubuntu) 18.04, 16.04 and all of its [official flavours or derivatives](https://www.ubuntu.com/about/about-ubuntu/flavours): [Lubuntu](http://lubuntu.me/), [Ubuntu Budgie](https://ubuntubudgie.org/), [Ubuntu Kylin](http://www.ubuntukylin.com/), [Ubuntu MATE](https://ubuntu-mate.org/), [Ubuntu Studio](http://ubuntustudio.org/), [Xubuntu](https://xubuntu.org/) and unofficial ones such as: [Linux Mint](https://distrowatch.com/table.php?distribution=mint), [Trisquel](https://distrowatch.com/table.php?distribution=trisquel), [Elementary OS](https://distrowatch.com/table.php?distribution=elementary), [Zorin OS](https://distrowatch.com/table.php?distribution=zorin), [KDE Neon](https://distrowatch.com/table.php?distribution=kdeneon), [Pop!_OS](https://distrowatch.com/table.php?distribution=popos), [Linux Lite](https://distrowatch.com/table.php?distribution=lite), [Trisquel](https://trisquel.info/), etc. and Operating Systems based on [Debian](https://distrowatch.com/table.php?distribution=debian) 10, 9 such as: [MX Linux](https://distrowatch.com/table.php?distribution=mx), [Deepin](https://distrowatch.com/table.php?distribution=deepin), [antiX](https://distrowatch.com/table.php?distribution=antix), [Kali](https://distrowatch.com/table.php?distribution=kali), [Sparky](https://distrowatch.com/table.php?distribution=sparky), [Parrot](https://distrowatch.com/table.php?distribution=parrot), [Tails](https://distrowatch.com/table.php?distribution=tails), [Q4OS](https://distrowatch.com/table.php?distribution=q4os), [PureOS](https://distrowatch.com/table.php?distribution=pureos), [Voyager Live](https://distrowatch.com/table.php?distribution=voyager), [Volumio](https://distrowatch.com/table.php?distribution=volumio), [Raspbian](https://distrowatch.com/table.php?distribution=raspbian), [Whonix](https://distrowatch.com/table.php?distribution=whonix), [Slax](https://distrowatch.com/table.php?distribution=slax), [SteamOS](https://distrowatch.com/table.php?distribution=steamos), [AV Linux](https://distrowatch.com/table.php?distribution=avlinux), [SolydXK](https://distrowatch.com/table.php?distribution=solydxk), [Pardus](https://distrowatch.com/table.php?distribution=pardus), [Proxmox](https://distrowatch.com/table.php?distribution=proxmox), [Academic GNU/Linux](https://distrowatch.com/table.php?distribution=academix), [Univention Corporate Server](https://distrowatch.com/table.php?distribution=univention), [Debian Edu/Skolelinux](https://distrowatch.com/table.php?distribution=skolelinux), etc., which use [DEB](https://es.wikipedia.org/wiki/Deb) package management  

**and it should work on:**  
distributions that use [RPM](https://es.wikipedia.org/wiki/RPM_Package_Manager) package management such as [Fedora](https://distrowatch.com/table.php?distribution=fedora), [Red Hat](https://distrowatch.com/table.php?distribution=redhat), [OpenSUSE](https://distrowatch.com/table.php?distribution=opensuse), [CentOS](https://distrowatch.com/table.php?distribution=centos), [Scientific](https://distrowatch.com/table.php?distribution=scientific), etc.  
- Other Linux distributions based on [Arch Linux](https://distrowatch.com/table.php?distribution=arch) such as: [Antergos](https://distrowatch.com/table.php?distribution=antergos), [Manjaro](https://distrowatch.com/table.php?distribution=manjaro), [ArchBang](https://distrowatch.com/table.php?distribution=archbang)  
- and other independent Linux distributions such as: [Gentoo](https://distrowatch.com/table.php?distribution=gentoo), [Mageia](https://distrowatch.com/table.php?distribution=mageia), [Quirky](https://distrowatch.com/table.php?distribution=quirky), [Solus](https://distrowatch.com/table.php?distribution=solus), etc. ** _But there, other commands are used to install applications, which you must look up and they should be from 2018 or before 2020._**  

God bless you  

If you have any question tell me  
