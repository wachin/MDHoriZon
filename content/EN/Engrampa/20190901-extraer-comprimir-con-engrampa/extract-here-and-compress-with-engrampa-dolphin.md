---
description: "Add the Extract Here and Compress with Engrampa actions to Dolphin in KDE 5 and Dolphin4, with dependencies, installation and command explanations."
tags:
  - engrampa
  - dolphin
  - kde
  - context menu
  - file compression
alternate: ES/Engrampa/20190901-extraer-comprimir-con-engrampa/menu-en-espanol-dolphin
---
# Extract Here and Compress with Engrampa in Spanish for Dolphin or Dolphin4 (Optional)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/09/extraer-aqui-y-comprimir-con-engrampa.html

---

Although it is true that you can install [Ark](https://facilitarelsoftwarelibre.blogspot.com/2021/03/extraer-aqui-con-ark-en-dolphin-en-OS-no-KDE.html) to decompress or compress files and folders** I have realized that Ark does not decompress the way it is done in Thunar, Nautilus, Caja, Nemo, and others, because for example when decompressing .tar.gz files it decompresses them into many subfolders and it seems to me that it is a waste of time, so I better use this Extract Here that I have made that uses engrampa.

## To find out which version of KDE I am using

The following I must explain in case someone wants to use an old Linux from before 2019. If you use a Linux after 2019 you would not need to know this (skip reading this heading), but just in case I put it here, click on Dolphin in the four lines at the top right:

![](images/image_001.webp)

then click on

Help / About Dolphin

![](images/image_002.webp)

and click on the "Libraries" tab, there you can see the Qt version

![](images/image_003.webp)

in this case it is 5, that is, KDE 5, since I am taking this screenshot on MX Linux 21 32-bit from [2021](https://mxlinux.org/blog/mx-21-wildflower-released/).  

## **INSTRUCTIONS for Dolphin KD5**

For Linux systems that use KDE 5 (that is, Qt5)  

#### Dependencies   

type in the terminal and run:  

    sudo apt-get install dolphin engrampa rar unrar p7zip-full zip git

**Explanations:**  
**dolphin.-** The file manager  
**engrampa**.- It is a file manager for the [MATE](https://mate-desktop.org/) environment. It allows you to create and modify files, view the contents of an archive, view a file contained in an archive and extract files from an archive. Engrampa is a fork of [File Roller](http://fileroller.sourceforge.net/).   
**rar**.- RAR compression  
**unrar**.- RAR decompression  
**p7zip-full**.- 7z compression and decompression  
**zip**.- zip compression  

### Installation

Now put in the terminal, copy it all; I have prepared it so you can copy everything and it runs automatically:  

    mkdir -p ~/.local/share/kservices5/ServiceMenus
    cd /tmp
    git clone https://github.com/wachin/engrampa-kde-service
    cd engrampa-kde-service
    cp *.desktop ~/.local/share/kservices5/ServiceMenus
    cd && echo "Dios les bendiga"

A last line will remain in the terminal, press Enter.  

**Explanations:**  
**mkdir -p ~/.local/share/kservices5/ServiceMenus/.-** We create the ServiceMenus folder if it is not created on that path, and if it is, nothing happens  
**cd /tmp.-** We move to the temporary folder  
**git clone https://github.com/wachin/engrampa-kde-service.-** We download the KDE service I have made  
**cd engrampa-kde-service.-** We go to the directory where the files are  
**cp *.desktop ~/.local/share/kservices5/ServiceMenus/ .-** We copy all the .desktop files (there are only two) and paste them where the KDE 5 services must be for it to work  
**cd** To go back to the main directory  
**echo "Dios les bendiga".-** It is to finish the execution of the last line.   

Good, now close Dolphin and open it again. It will look like this, for example when extracting the contents of a file:  

![](images/image_004.webp)

or compress folders, right-click on a folder and compress with dolphin using engrampa:

![](images/image_005.webp)

Dolphin should show up installed among the other installed programs, for example MX Linux 21 in Fluxbox with xfce4-appfinder:

![](images/image_006.webp)

another example on antiX 9:  

![](images/image_007.webp)  

or if you want you can also launch it from the terminal like this:  

    dolphin

## **INSTRUCTIONS** for Dolphin 4

This Dolphin4 program has been discontinued since 2019

It is present in Ubuntu 18.04 bionic

<https://packages.ubuntu.com/bionic/dolphin4>

It is present in Debian 9 stretch  

<https://packages.debian.org/stretch/dolphin4>

but just in case someone wants to use it, they can:

### Dependencies  

    sudo apt-get install dolphin4 engrampa rar unrar p7zip-full zip

**Explanations:**  
**dolphin4**.- The file manager  
**engrampa**.- Archive tool to extract or compress files   
**rar**.- RAR compression  
**unrar**.- RAR decompression  
**p7zip-full**.- 7z compression and decompression  
**zip**.- zip compression

### Installation  

type in the terminal:  

    mkdir -p ~/.kde/share/kde4/services/ServiceMenus
    cd /tmp
    git clone https://github.com/wachin/engrampa-kde-service
    cd engrampa-kde-service
    cp *.desktop ~/.kde/share/kde4/services/ServiceMenus
    echo "Dios les bendiga"

A last line will remain in the terminal, press Enter, and it will work.  

**Explanations:**  
**mkdir -p ~/.kde/share/kde4/services/ServiceMenus.-** We create the ServiceMenus folder if it is not created on that path, and if it is, nothing happens  
**cd /tmp.-** We move to the temporary folder  
**git clone https://github.com/wachin/engrampa-kde-service.-** We download the KDE service I made   
**cd engrampa-kde-service.-** We go to the directory where the files are  
**cp *.desktop ~/.kde/share/kde4/services/ServiceMenus.-** We copy all the .desktop files (there are only two) and paste them where the KDE 4 services must be for it to work  
**echo "Dios les bendiga".-** It is to finish the execution of the last line.   

Good, now close Dolphin4 and open it again. It will look like this:  

![](images/image_008.webp)  

**Note:** Dolphin4 does not create an icon among all its installed applications, so you must run it from the terminal like this: dolphin4  

    dolphin4

## About this work

I was able to do this thanks to the work of other people; it is a fork of:

**Extract Here and Compress - File-roller**  
<https://www.kde-look.org/p/998273/>  
By: LDCDC  
<https://store.kde.org/u/ldcdc>  

where I changed the options so it can work with Engrampa.

I also added several languages based on:

**Extract And Compress KDE4**  
<https://store.kde.org/p/998466/>  
By: painkiller101  
<https://store.kde.org/u/painkiller101>

**TUTORIAL APPLICABLE TO:**  
- [Ubuntu](https://distrowatch.com/table.php?distribution=ubuntu) and all its [official flavours or derivatives](https://www.ubuntu.com/about/about-ubuntu/flavours): [Kubuntu](https://www.kubuntu.org/), [Lubuntu](http://lubuntu.me/), [Ubuntu Budgie](https://ubuntubudgie.org/), [Ubuntu Kylin](http://www.ubuntukylin.com/), [Ubuntu MATE](https://ubuntu-mate.org/), [Ubuntu Studio](http://ubuntustudio.org/), [Xubuntu](https://xubuntu.org/) and unofficial ones such as: [Linux Mint](https://distrowatch.com/table.php?distribution=mint), [Trisquel](https://distrowatch.com/table.php?distribution=trisquel), [Elementary OS](https://distrowatch.com/table.php?distribution=elementary), [Zorin OS](https://distrowatch.com/table.php?distribution=zorin), [KDE Neon](https://distrowatch.com/table.php?distribution=kdeneon), [Pop!_OS](https://distrowatch.com/table.php?distribution=popos), [Linux Lite](https://distrowatch.com/table.php?distribution=lite), [Trisquel](https://trisquel.info/), etc., and Operating Systems based on [Debian](https://distrowatch.com/table.php?distribution=debian) such as: [MX Linux](https://distrowatch.com/table.php?distribution=mx), [Deepin](https://distrowatch.com/table.php?distribution=deepin), [antiX](https://distrowatch.com/table.php?distribution=antix), [Kali](https://distrowatch.com/table.php?distribution=kali), [Sparky](https://distrowatch.com/table.php?distribution=sparky), [Parrot](https://distrowatch.com/table.php?distribution=parrot), [Tails](https://distrowatch.com/table.php?distribution=tails), [Q4OS](https://distrowatch.com/table.php?distribution=q4os), [PureOS](https://distrowatch.com/table.php?distribution=pureos), [Voyager Live](https://distrowatch.com/table.php?distribution=voyager), [Volumio](https://distrowatch.com/table.php?distribution=volumio), [Raspbian](https://distrowatch.com/table.php?distribution=raspbian), [Whonix](https://distrowatch.com/table.php?distribution=whonix), [Slax](https://distrowatch.com/table.php?distribution=slax), [SteamOS](https://distrowatch.com/table.php?distribution=steamos), [AV Linux](https://distrowatch.com/table.php?distribution=avlinux), [SolydXK](https://distrowatch.com/table.php?distribution=solydxk), [Pardus](https://distrowatch.com/table.php?distribution=pardus), [Proxmox](https://distrowatch.com/table.php?distribution=proxmox), [Academic GNU/Linux](https://distrowatch.com/table.php?distribution=academix), [Univention Corporate Server](https://distrowatch.com/table.php?distribution=univention), [Debian Edu/Skolelinux](https://distrowatch.com/table.php?distribution=skolelinux), etc., which use [DEB](https://es.wikipedia.org/wiki/Deb) package management  

**and it should work on:**  
distributions that use [RPM](https://es.wikipedia.org/wiki/RPM_Package_Manager) package management such as [Fedora](https://distrowatch.com/table.php?distribution=fedora), [Red Hat](https://distrowatch.com/table.php?distribution=redhat), [OpenSUSE](https://distrowatch.com/table.php?distribution=opensuse), [CentOS](https://distrowatch.com/table.php?distribution=centos), [Scientific](https://distrowatch.com/table.php?distribution=scientific), etc  
- Other Linux systems based on [Arch Linux](https://distrowatch.com/table.php?distribution=arch) such as: [Antergos](https://distrowatch.com/table.php?distribution=antergos), [Manjaro](https://distrowatch.com/table.php?distribution=manjaro), [ArchBang](https://distrowatch.com/table.php?distribution=archbang)  
- and other independent Linux distributions such as: [Gentoo](https://distrowatch.com/table.php?distribution=gentoo), [Mageia](https://distrowatch.com/table.php?distribution=mageia), [Quirky](https://distrowatch.com/table.php?distribution=quirky), [Solus](https://distrowatch.com/table.php?distribution=solus), etc. ** _But there, other commands are used to install applications, which you will have to search for._**

God bless you, write to me with any question 
