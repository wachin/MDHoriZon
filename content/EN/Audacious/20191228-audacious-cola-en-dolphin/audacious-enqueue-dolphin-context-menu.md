---
description: "Add Audacious enqueue (play queue) to the Dolphin context menu on Linux with a KDE service menu and installation commands."
tags:
  - audacious
  - dolphin
  - context menu
  - kde
alternate: ES/Audacious/20191228-audacious-cola-en-dolphin/menu-contextual
---
# Audacious: Add enqueue (play queue) to the context menu of the Dolphin file manager

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/11/audacious-anadir-enqueue-cola-de.html

---

On Linux, the Dolphin file manager has no way to add to the Playlist, which is why I made this post  

**TUTORIAL APPLICABLE TO:**  
- [Ubuntu](https://distrowatch.com/table.php?distribution=ubuntu) and all its [official flavors or derivatives](https://www.ubuntu.com/about/about-ubuntu/flavours): [Lubuntu](http://lubuntu.me/), [Ubuntu Budgie](https://ubuntubudgie.org/), [Ubuntu Kylin](http://www.ubuntukylin.com/), [Ubuntu MATE](https://ubuntu-mate.org/), [Ubuntu Studio](http://ubuntustudio.org/), [Xubuntu](https://xubuntu.org/) and unofficial ones such as: [Linux Mint](https://distrowatch.com/table.php?distribution=mint), [Trisquel](https://distrowatch.com/table.php?distribution=trisquel), [Elementary OS](https://distrowatch.com/table.php?distribution=elementary), [Zorin OS](https://distrowatch.com/table.php?distribution=zorin), [KDE Neon](https://distrowatch.com/table.php?distribution=kdeneon), [Pop!_OS](https://distrowatch.com/table.php?distribution=popos), [Linux Lite](https://distrowatch.com/table.php?distribution=lite), [Trisquel](https://trisquel.info/), etc., and operating systems based on [Debian](https://distrowatch.com/table.php?distribution=debian) such as: [MX Linux](https://distrowatch.com/table.php?distribution=mx), [Deepin](https://distrowatch.com/table.php?distribution=deepin), [antiX](https://distrowatch.com/table.php?distribution=antix), [Kali](https://distrowatch.com/table.php?distribution=kali), [Sparky](https://distrowatch.com/table.php?distribution=sparky), [Parrot](https://distrowatch.com/table.php?distribution=parrot), [Tails](https://distrowatch.com/table.php?distribution=tails), [Q4OS](https://distrowatch.com/table.php?distribution=q4os), [PureOS](https://distrowatch.com/table.php?distribution=pureos), [Voyager Live](https://distrowatch.com/table.php?distribution=voyager), [Volumio](https://distrowatch.com/table.php?distribution=volumio), [Raspbian](https://distrowatch.com/table.php?distribution=raspbian), [Whonix](https://distrowatch.com/table.php?distribution=whonix), [Slax](https://distrowatch.com/table.php?distribution=slax), [SteamOS](https://distrowatch.com/table.php?distribution=steamos), [AV Linux](https://distrowatch.com/table.php?distribution=avlinux), [SolydXK](https://distrowatch.com/table.php?distribution=solydxk), [Pardus](https://distrowatch.com/table.php?distribution=pardus), [Proxmox](https://distrowatch.com/table.php?distribution=proxmox), [Academic GNU/Linux](https://distrowatch.com/table.php?distribution=academix), [Univention Corporate Server](https://distrowatch.com/table.php?distribution=univention), [Debian Edu/Skolelinux](https://distrowatch.com/table.php?distribution=skolelinux), etc., which use the [DEB](https://es.wikipedia.org/wiki/Deb) package management  

**and it should work on:**  
distributions that use the [RPM](https://es.wikipedia.org/wiki/RPM_Package_Manager) such as [Fedora](https://distrowatch.com/table.php?distribution=fedora), [Red Hat](https://distrowatch.com/table.php?distribution=redhat), [OpenSUSE](https://distrowatch.com/table.php?distribution=opensuse), [CentOS](https://distrowatch.com/table.php?distribution=centos), [Scientific](https://distrowatch.com/table.php?distribution=scientific), etc  
- Other Linux distributions based on [Arch Linux](https://distrowatch.com/table.php?distribution=arch) such as: [Antergos](https://distrowatch.com/table.php?distribution=antergos), [Manjaro](https://distrowatch.com/table.php?distribution=manjaro), [ArchBang](https://distrowatch.com/table.php?distribution=archbang)  
- and other independent Linux distributions such as: [Gentoo](https://distrowatch.com/table.php?distribution=gentoo), [Mageia](https://distrowatch.com/table.php?distribution=mageia), [Quirky](https://distrowatch.com/table.php?distribution=quirky), [Solus](https://distrowatch.com/table.php?distribution=solus), etc. ** _But other commands are used there to install applications, which you will have to look up._**  

You must have git installed; if not, install it by putting this in a terminal:  

    sudo apt-get install git

Then copy all the following code, paste it into the terminal and run it:  

    mkdir -p ~/.local/share/kservices5/ServiceMenus
    cd /tmp
    git clone https://github.com/wachin/audacious-kde-service
    cd audacious-kde-service
    cp *.desktop ~/.local/share/kservices5/ServiceMenus
    echo "Dios les bendiga"

At the end press ENTER.  

Here is an image of it working:  

![](images/image_001.webp)  

I recommend you read the following post:  

**How to correctly install Dolphin (file manager) on Ubuntu, Linux Mint and Debian-based systems in non-KDE environments**  
<https://facilitarelsoftwarelibre.blogspot.com/2019/11/instalar-correctamente-dolphin-en-entornos-no-kde.html>  

God bless you  
