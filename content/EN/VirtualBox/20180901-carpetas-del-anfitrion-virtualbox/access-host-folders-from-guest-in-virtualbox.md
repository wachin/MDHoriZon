---
description: "Tutorial to create direct links to the host's HOME folders and access them from the guest system in VirtualBox."
tags:
  - virtualbox
  - virtual machines
  - shared folders
  - direct links
  - linux
alternate: ES/VirtualBox/20180901-carpetas-del-anfitrion-virtualbox/acceder-como-invitado
---
# Access the Host's Mis Documentos, Música, Descargas, Escritorio and Imágenes folders from the Guest with Direct Links in VirtualBox

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2018/09/acceder-archivos-y-carpetas-home-del.html

---

**PREREQUISITE.-** First you need to have done this:  

**How to access "Shared Folders" in a Linux Virtual Machine on VirtualBox**  
<https://facilitarelsoftwarelibre.blogspot.com/2018/07/acceder-carpetas-compartidas-en-maquina.html>  

**IMPORTANT CONCEPTS WHEN USING VIRTUALBOX**  

**Host** = Host machine (your physical PC, brand Dell, HP, Toshiba, etc. with Windows or Linux)  
**Guest** = Guest machine (the operating system you have installed or are going to install in VirtualBox with Windows or Linux)  

**Three possible scenarios**  
---  

**| **Host  

![](images/image_001.webp)* | Guest  

![](images/image_002.webp)*  
| |   
**1** | **Linux** | **Windows**  
2| Windows  | Windows  

| We must create some direct  
links to the most important folders  
and put them in the shared folder of  
VirtualBox:  

![](images/image_003.webp)  
[  
](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjtAK7lrnINQlZHkNlHIVwcjtDm8xsd5F0P7JgVweIIl6TLtZzvvtWWOPnsKC8DJaYtoiMfqv0NZPIco_T3yzwuG4kY2A5PdtBuzFMvRgP_iXmblipHbQpWRYBUUvse1qGkRdMwIAiWfbs/s1600/terminal+poner+los+comandos+aqu%25C3%25AD.png) | so we can access from the   
virtualized operating system  
those folders:  

![](images/image_004.webp)  

On Linux, to access the files and folders in HOME from VirtualBox, we need to create direct links to the folders, for example:  

Descargas  
Documentos  
Imágenes  
Música  
Vídeos  

**TUTORIAL APPLICABLE TO:**  
- [Ubuntu](https://distrowatch.com/table.php?distribution=ubuntu) and all its [flavours or official derivatives](https://www.ubuntu.com/about/about-ubuntu/flavours): [Kubuntu](https://www.kubuntu.org/), [Lubuntu](http://lubuntu.me/), [Ubuntu Budgie](https://ubuntubudgie.org/), [Ubuntu Kylin](http://www.ubuntukylin.com/), [Ubuntu MATE](https://ubuntu-mate.org/), [Ubuntu Studio](http://ubuntustudio.org/), [Xubuntu](https://xubuntu.org/) and unofficial ones such as: [Linux Mint](https://distrowatch.com/table.php?distribution=mint), [Trisquel](https://distrowatch.com/table.php?distribution=trisquel), [Elementary OS](https://distrowatch.com/table.php?distribution=elementary), [Zorin OS](https://distrowatch.com/table.php?distribution=zorin), [KDE Neon](https://distrowatch.com/table.php?distribution=kdeneon), [Pop!_OS](https://distrowatch.com/table.php?distribution=popos), [Linux Lite](https://distrowatch.com/table.php?distribution=lite), [Trisquel](https://trisquel.info/), etc., and operating systems based on [Debian](https://distrowatch.com/table.php?distribution=debian) such as: [MX Linux](https://distrowatch.com/table.php?distribution=mx), [Deepin](https://distrowatch.com/table.php?distribution=deepin), [antiX](https://distrowatch.com/table.php?distribution=antix), [Kali](https://distrowatch.com/table.php?distribution=kali), [Sparky](https://distrowatch.com/table.php?distribution=sparky), [Parrot](https://distrowatch.com/table.php?distribution=parrot), [Tails](https://distrowatch.com/table.php?distribution=tails), [Q4OS](https://distrowatch.com/table.php?distribution=q4os), [PureOS](https://distrowatch.com/table.php?distribution=pureos), [Voyager Live](https://distrowatch.com/table.php?distribution=voyager), [Volumio](https://distrowatch.com/table.php?distribution=volumio), [Raspbian](https://distrowatch.com/table.php?distribution=raspbian), [Whonix](https://distrowatch.com/table.php?distribution=whonix), [Slax](https://distrowatch.com/table.php?distribution=slax), [SteamOS](https://distrowatch.com/table.php?distribution=steamos), [AV Linux](https://distrowatch.com/table.php?distribution=avlinux), [SolydXK](https://distrowatch.com/table.php?distribution=solydxk), [Pardus](https://distrowatch.com/table.php?distribution=pardus), [Proxmox](https://distrowatch.com/table.php?distribution=proxmox), [Academic GNU/Linux](https://distrowatch.com/table.php?distribution=academix), [Univention Corporate Server](https://distrowatch.com/table.php?distribution=univention), [Debian Edu/Skolelinux](https://distrowatch.com/table.php?distribution=skolelinux), etc., which use [DEB](https://es.wikipedia.org/wiki/Deb) package management  
**and it should work on:**  
distributions that use [RPM](https://es.wikipedia.org/wiki/RPM_Package_Manager) package management such as [Fedora](https://distrowatch.com/table.php?distribution=fedora), [Red Hat](https://distrowatch.com/table.php?distribution=redhat), [OpenSUSE](https://distrowatch.com/table.php?distribution=opensuse), [CentOS](https://distrowatch.com/table.php?distribution=centos), [Scientific](https://distrowatch.com/table.php?distribution=scientific), etc  
- Other Linux distributions based on [Arch Linux](https://distrowatch.com/table.php?distribution=arch) such as: [Antergos](https://distrowatch.com/table.php?distribution=antergos), [Manjaro](https://distrowatch.com/table.php?distribution=manjaro), [ArchBang](https://distrowatch.com/table.php?distribution=archbang)  
- and other independent Linux distributions such as: [Gentoo](https://distrowatch.com/table.php?distribution=gentoo), [Mageia](https://distrowatch.com/table.php?distribution=mageia), [Quirky](https://distrowatch.com/table.php?distribution=quirky), [Solus](https://distrowatch.com/table.php?distribution=solus), etc. ** _But there, other commands are used to install applications, which you will have to look up_**  

_**And Windows XP, 7,10  

**INSTRUCTIONS:** To access the HOME folders I recommend using the Caja file manager:  

    sudo apt-get install caja

Open it and create direct links to those folders and any others you want to access by right-clicking and creating a link:  

![](images/image_005.webp)  

**Note:** I am missing images in this tutorial showing how to create direct links on a Windows 7 or 10 Host (I don't include XP because I think nobody uses it installed on any computer anymore)  

once created, move them to the shared folder of your operating system in VirtualBox  

Example:  

![](images/image_006.webp)  

**VIDEO:**  

[Watch video on YouTube](https://www.youtube.com/watch?v=COsRUMZANEg)

**Note**: In the video, Linux as Host and MAC OS X as Guest are not shown in the table because I added them later.  

God bless you  

**Info on the design of the girl with the laptop explaining Host.-** Original character Salma by Emma Gunnarsson, used with permission:  

<https://www.facebook.com/emma.gunnarsson1/>  
