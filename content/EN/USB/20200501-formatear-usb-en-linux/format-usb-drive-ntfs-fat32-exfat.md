---
description: "Tutorial to format a USB flash drive in Linux with GNOME Disks in NTFS, FAT32, exFAT or other formats, with screenshots of each step."
tags:
  - usb formatting
  - gnome disks
  - ntfs
  - fat32
  - exfat
alternate: ES/USB/20200501-formatear-usb-en-linux/ntfs-fat32-exfat
---
# How to format a USB flash drive (NTFS, FAT32, exFAT, others) in Linux with Disks

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/05/como-formatear-un-pendrive-usb-en-ubuntu.html

---

With what we are going to do, we will erase everything on the USB memory or Pendrive; remember that you must always be sure that what is on the pendrive will no longer be needed afterwards, or make a backup before continuing

.   

In Ubuntu it is easier to do this  

This tutorial is only to be used on [Ubuntu](https://distrowatch.com/table.php?distribution=ubuntu) and all its [official flavors or derivatives](https://www.ubuntu.com/about/about-ubuntu/flavours): [Kubuntu](https://www.kubuntu.org/), [Lubuntu](http://lubuntu.me/), [Ubuntu Budgie](https://ubuntubudgie.org/), [Ubuntu Kylin](http://www.ubuntukylin.com/), [Ubuntu MATE](https://ubuntu-mate.org/), [Ubuntu Studio](http://ubuntustudio.org/), [Xubuntu](https://xubuntu.org/) and possibly on [Linux Mint](https://linuxmint.com/)

because   

If you are using antiX or MX Linux, or on Ubuntu or an Ubuntu flavor with some X11 window manager, or on some other operating system such as Debian or based on it, see the following post in the section:

**You cannot mount a Windows NTFS or exFAT partition in antiX, or if you use iceWM, fluxbox, openbox and other x11 window managers on Ubuntu and based on it**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/09/no-se-puede-montar-particion-exfat-o-ntfs-en-ubuntu-debian-o-bsados.html>

![](images/image_001.webp)

that is necessary for Disks, also called Gnome Disk, to work   

**INSTRUCTIONS**  

**1.- Install [Gnome Disk](https://wiki.gnome.org/Apps/Disks)**  
Put in the terminal and install:  

    sudo apt install gnome-disk-utility

This package is in the Ubuntu repositories and has been present with that name from Xenial up to the latest, you can check at:  

<https://packages.ubuntu.com/gnome-disk-utility>

and in Debian since Jessie

<https://packages.debian.org/gnome-disk-utility>  

### **2.- Open Gnome Disks**

then, to launch it you can do it from your distribution's application search:  

![](images/image_002.webp)  

The one above is an image of xfce4-appfinder searching in the accessories section  

or search for it by the name  

Disks  

or if it doesn't show up like that, with the name  

gnome-disks  

![](images/image_003.webp)  

**Note:** The search procedure is similar in the different operating systems  

and here it is open:  

![](images/image_004.webp)  

or you can open it from the terminal like this:

    gnome-disks

Now you must follow these steps:  

### **3.- Put the pendrive in your computer**

and now in Disks my pendrive appears, I click on it (I know it's mine because a new drive appeared):  

![](images/image_005.webp)  

it is possible that depending on your operating system it appears mounted or not  

In the image below, it says:  

FAT content 32-bit version - Not Mounted  

![](images/image_006.webp)  
that means the Pendrive is not mounted, I click on **Play** to mount it.  

when I click on Play it now appears like this:  

![](images/image_007.webp)  

as you can see in the image my Pendrive is almost half full  

### 3.- Unmount the Pendrive

As I was explaining, when you put a Pendrive in your operating system with Ubuntu or based on Ubuntu, when you open Gnome Disks the Pendrive may be mounted or unmounted, either way it must be unmounted  

Following the images above, we have the Pendrive mounted, we must unmount it, click on the square button that means Unmount:  

![](images/image_008.webp)  

now click on the nut button and click on "**Format partition...**":  

![](images/image_009.webp)  

now it is necessary to set a name, erase, choose the desired format:  

![](images/image_010.webp)  

these formats appear as available:  

Ext4  
NTFS  
FAT  

## NTFS

In my case I am going to leave it in NTFS format since I frequently put files larger than 4GB on my Pendrive and those fit with the NTFS format (exFAT could also be used - I have a friend who formats his pendrives that way):  

![](images/image_011.webp)  

**Warning.-** Above I set **Erase** as Optional, but whether you check it or not it will erase everything anyway (if you check it, it will take longer). Either way, if you are not sure that what is on the Pendrive is no longer needed, make a backup, and if later you remember that something you needed was there, you will find it in your backup.  

Now if I click on Next:  

![](images/image_012.webp)  

after formatting you have to mount the pendrive to be able to access the files:  

![](images/image_013.webp)  

and that's it.

## FAT

If I wanted the Fat32 format I just had to choose that one before and proceed similarly to NTFS  

## **OTHER FORMATS AVAILABLE**

To see other formats, before formatting, in the **Format Type** click on "**Other**" and click **Next**:  

![](images/image_014.webp)  

these appear:  

![](images/image_015.webp)  

here I make a list:  

XFS  
SWAP  
Btrfs  
F2FS  
exFAT  

Of all of them, one of the formats you might need is exFAT  

## **exFAT**

You can read more about this format here:  

**Formatting a USB pendrive: What formats or file systems to choose**  
<https://www.adslzone.net/como-se-hace/usb/formatos-pendrive-usb/>  

well, it is possible that in some Ubuntu flavor exFAT is not available; to enable it the following [two packages](https://askubuntu.com/a/374627/145772) must be installed, and if they are not, install them:  

    sudo apt-get install exfat-utils exfat-fuse

after installing, close Gnome Disks and open it again and follow the steps and you will see that exFAT appears  

then if you click next, until "Format" appears  
![](images/image_016.webp)  

and after formatting you have to mount it:  

![](images/image_017.webp)  

there in Content it says exFAT:  

![](images/image_018.webp)  

and now I see it in Nautilus:  

![](images/image_019.webp)  

and you can see that it is empty:  

![](images/image_020.webp)  

ready to put the files in  

Well, I hope you liked this tutorial, these are the most used formats, I hope it is useful to you, since it is useful to me. If you have any questions write to me   

God bless you  
