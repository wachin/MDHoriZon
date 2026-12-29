---
description: "Create a multiboot USB pendrive with Ventoy on Linux to boot several Live CD/DVD ISO files, with download, safety warnings and formatting steps."
tags:
  - ventoy
  - usb pendrive
  - multiboot
  - live cd
  - iso
alternate: ES/Ventoy/20211201-pendrive-usb-multiboot-con-ventoy/live-cd-y-dvd
---
# Creating a Multiboot USB Pendrive (to boot Linux Live CD / DVD) with Ventoy from Linux

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/12/creando-pendrive-usb-multiboot-con-ventoy-desde-linux.html

---

Creating a Multiboot pendrive with Ventoy has the advantage that two partitions will be created: one hidden one that you will not be able to see, which will hold all the files Ventoy needs to boot (this way we avoid deleting them without meaning to), and another partition where all you have to do is copy there the ISO files of any operating system you need so you can then boot them  

**VIDEO:**

[Watch the video on YouTube](https://www.youtube.com/watch?v=chaQXEH7PfA)

## Download Ventoy:

<https://github.com/ventoy/Ventoy/releases>

there where it says:

ventoy-x.x.xx-linux.tar.gz   

![](images/image_001.webp)

download and unzip:

![](images/image_002.webp)

and enter the folder:

![](images/image_003.webp)

there open a terminal here or copy the path and type cd and paste the path, for example:

![](images/image_004.webp)

and I show you an image from another version where I explain with an arrow which is the script file we will run:

![](images/image_005.webp)

Either way, enter the terminal at that path, and there paste this command:

    sudo ./VentoyWeb.sh

and there press ENTER and copy the number that appears, for example I get this one:

![](images/image_006.webp)

and paste it into Firefox and press Enter:  

![](images/image_007.webp)

## DANGER

Keep in mind that if you have more than two pendrives plugged in, or any SD Card, they will also be mounted there and there is a chance of making a mistake and accidentally formatting the drive with everything on it, so check carefully. In the following image I have an SD Card plugged in:

![](images/image_008.webp)

the problem with SD cards or memories, or micro SD cards inserted in an SD adapter, is that we can forget that we had one plugged in, so be careful whenever you use this program

To refresh the drives that are plugged into the computer or laptop:

![](images/image_009.webp)

**Note**: In case you plug in pendrives and remove them and they do not show up correctly after refreshing, close the Firefox window and repeat the process from scratch:

![](images/image_010.webp)

But if you have deleted them, see the following tutorial:

**How to recover deleted files (images, audio, videos, documents, etc.) from micro SD, Pendrive, External Hard Drive (partitions) with testdisk on Linux**  
<https://facilitarelsoftwarelibre.blogspot.com/2021/11/como-recuperar-datos-archivos-imagenes.html>  

the Device will be formatted and all files will be lost; if you had anything important there, make a backup. In the following image I have correctly selected the pendrive, which is:  

![](images/image_011.webp)

and it will be formatted

![](images/image_012.webp)

and that's it:

![](images/image_013.webp)

now the pendrive will be mounted with the name "Ventoy" and all you have to do is copy the ISO files of your operating systems to boot there:  

![](images/image_014.webp)

restart the computer and choose to boot from the Pendrive (check Google for that topic, since whether you can do it or not depends on your computer)

**Note:** ISO files must not have blank spaces in their names, for example:

**Wrong**:

Win7 32 bits.iso

**Right:**

Win7-32-bits.iso

If you have an ISO file whose name has blank spaces, rename the file and add characters to fill the blank spaces.  

## Based on:

**Create A Bootable USB Drive By Simply Copying The ISO To The USB With Ventoy (Linux And Windows) - Linux Uprising Blog**  
<https://www.linuxuprising.com/2020/06/create-bootable-usb-drive-by-simply.html>  
