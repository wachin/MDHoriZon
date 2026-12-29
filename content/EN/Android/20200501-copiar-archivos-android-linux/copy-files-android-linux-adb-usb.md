---
description: "How to use adb over a USB cable to copy folders and files from an Android phone to a Linux PC and vice versa."
tags:
  - adb
  - android
  - linux
  - file transfer
  - command line
alternate: ES/Android/20200501-copiar-archivos-android-linux/adb-por-cable-usb
---
# Copy/Transfer folders/files from Android to Linux and from Linux to Android with adb over a USB cable

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/05/como-copiar-carpetaarchivo-desde.html

---

![](images/image_001.webp)

I have a serious problem: when I connect the cable to my Android phone and to my Linux PC _(antiX 19 32-bit based on Debian 10 Buster)_, with the Dolphin file manager the phone's storage does not appear, so I cannot transfer some large videos from the phone to my PC. For that reason I researched this topic and was able to make this tutorial to use adb to do that

**Note 1:** I know that KDE Connect can be used to transfer files, but it is not advisable for large files (like videos) because it takes too long, and sometimes it hangs on me  

**Note 2:** adb can be used on Windows, Linux, MAC OS X. But this tutorial will cover only Linux and Android. For Windows I saw [one](https://www.androidrecovery.com/blog/install-use-adb-windows.html) tutorial and [another](https://www.xda-developers.com/install-adb-windows-macos-linux/) on the Web, but they are in English. There must be one for MAC OS X somewhere else.  

**TUTORIAL APPLICABLE TO:**  
- [Ubuntu](https://distrowatch.com/table.php?distribution=ubuntu) and all its [flavours or official derivatives](https://www.ubuntu.com/about/about-ubuntu/flavours): [Kubuntu](https://www.kubuntu.org/), [Lubuntu](http://lubuntu.me/), [Ubuntu Budgie](https://ubuntubudgie.org/), [Ubuntu Kylin](http://www.ubuntukylin.com/), [Ubuntu MATE](https://ubuntu-mate.org/), [Ubuntu Studio](http://ubuntustudio.org/), [Xubuntu](https://xubuntu.org/) and unofficial ones such as: [Linux Mint](https://distrowatch.com/table.php?distribution=mint), [Elementary OS](https://distrowatch.com/table.php?distribution=elementary), [Zorin OS](https://distrowatch.com/table.php?distribution=zorin), [KDE Neon](https://distrowatch.com/table.php?distribution=kdeneon), [Pop!_OS](https://distrowatch.com/table.php?distribution=popos), [Linux Lite](https://distrowatch.com/table.php?distribution=lite), [Trisquel](https://trisquel.info/), etc. and operating systems based on [Debian](https://distrowatch.com/table.php?distribution=debian) such as: [MX Linux](https://distrowatch.com/table.php?distribution=mx), [Deepin](https://distrowatch.com/table.php?distribution=deepin), [antiX](https://distrowatch.com/table.php?distribution=antix), [Kali](https://distrowatch.com/table.php?distribution=kali), [Sparky](https://distrowatch.com/table.php?distribution=sparky), [Parrot](https://distrowatch.com/table.php?distribution=parrot), [Tails](https://distrowatch.com/table.php?distribution=tails), [Q4OS](https://distrowatch.com/table.php?distribution=q4os), [PureOS](https://distrowatch.com/table.php?distribution=pureos), [Voyager Live](https://distrowatch.com/table.php?distribution=voyager), [Volumio](https://distrowatch.com/table.php?distribution=volumio), [Raspbian](https://distrowatch.com/table.php?distribution=raspbian), [Whonix](https://distrowatch.com/table.php?distribution=whonix), [Slax](https://distrowatch.com/table.php?distribution=slax), [SteamOS](https://distrowatch.com/table.php?distribution=steamos), [AV Linux](https://distrowatch.com/table.php?distribution=avlinux), [SolydXK](https://distrowatch.com/table.php?distribution=solydxk), [Pardus](https://distrowatch.com/table.php?distribution=pardus), [Proxmox](https://distrowatch.com/table.php?distribution=proxmox), [Academic GNU/Linux](https://distrowatch.com/table.php?distribution=academix), [Univention Corporate Server](https://distrowatch.com/table.php?distribution=univention), [Debian Edu/Skolelinux](https://distrowatch.com/table.php?distribution=skolelinux), etc., which use [DEB](https://es.wikipedia.org/wiki/Deb) package management  
**and it should work on:**  
distributions that use [RPM](https://es.wikipedia.org/wiki/RPM_Package_Manager) package management such as [Fedora](https://distrowatch.com/table.php?distribution=fedora), [Red Hat](https://distrowatch.com/table.php?distribution=redhat), [OpenSUSE](https://distrowatch.com/table.php?distribution=opensuse), [CentOS](https://distrowatch.com/table.php?distribution=centos), [Scientific](https://distrowatch.com/table.php?distribution=scientific), etc  
- Other Linux distributions based on [Arch Linux](https://distrowatch.com/table.php?distribution=arch) such as: [Antergos](https://distrowatch.com/table.php?distribution=antergos), [Manjaro](https://distrowatch.com/table.php?distribution=manjaro), [ArchBang](https://distrowatch.com/table.php?distribution=archbang)  
- and other independent Linux distributions such as: [Gentoo](https://distrowatch.com/table.php?distribution=gentoo), [Mageia](https://distrowatch.com/table.php?distribution=mageia), [Quirky](https://distrowatch.com/table.php?distribution=quirky), [Solus](https://distrowatch.com/table.php?distribution=solus), etc. ** _But there other commands are used to install applications, which you will have to look up._**  

**Install adb**  
The following command is for installing adb on Linux systems that use the [DEB](https://es.wikipedia.org/wiki/Deb) package management system  

I put in a terminal:  

    sudo apt install adb 

For other Linux systems you must look up the commands  

**Install Total Commander on Android**  
This program is very important because it shows the path where you are located. To install it, search on your phone in Google Play:

Total Commander   

so that you can install it, but here I also leave you the address:  

[https://play.google.com/store/apps/details?id=com.ghisler.android.TotalCommander&hl=en_US](https://play.google.com/store/apps/details?id=com.ghisler.android.TotalCommander&hl=en_US)  

**Note:** It could also be another file manager, but the path must be easy to see (I do not know if there is another one like this)  

### **Instructions**

**- Connect the USB cable to the PC and to the Android phone.**  

- **On your phone make sure USB debugging is enabled**; for this you have to enable the developer options, this is quite a procedure and it is different on each model or Android version, so I leave you this compilation of queries:  

[How to enable Android USB debugging - iMobie Inc.](https://www.imobie.com/es/trucos-android/habilitar-usb-android.htm)  
[How to enable USB debugging on an Android device](https://www.fonedog.com/es/android-data-recovery/enable-use-debugging-on-android.html)  
[[Solved] How to enable USB debugging on an Android mobile phone](https://www.apeaksoft.com/es/tips/enable-usb-debugging-for-android.html)  
[What is USB debugging? | AndroidPIT](https://www.androidpit.es/que-es-la-depuracion-usb)  
[How is USB debugging enabled? -](https://www.apowersoft.es/faq/usb-debugging.html)  
[How to configure developer options on the device](https://developer.android.com/studio/debug/dev-options?hl=es-419)  
[[Solved] Enable Android USB debugging with a broken screen](https://www.fonepaw.es/tutorial/activar-depuracion-usb-android-pantalla-rota.html)  
[How to enable USB Debugging mode on Android](https://elandroidelibre.elespanol.com/2015/01/como-activar-el-modo-depuracion-usb-en-android.html)

**Caution.-** If you are going to leave home with your phone, disable USB debugging, because in a very, very remote case if it is stolen and some cybercriminal tried to access your phone and tried to get in with adb, there would be a possibility that they could get in; if that happened, this possible event becomes a security hole.  

**Open a terminal in the Linux operating system, usage**

Here I explain that we will always use a Terminal in Linux to transfer the files from Android to Linux and from Linux to Android   

Open a terminal and put:  

    adb devices

the first time you put it, it appears like this:  

![](images/image_002.webp)  

this is so that adb is activated; then if you want you can put again: adb devices  

and something like this should appear:  

![](images/image_003.webp)  

in my case this number appears:

c65b6866

which means that the device is connected through adb   

But if even after configuring your phone with USB debugging it appears like this:  

![](images/image_004.webp)  

it means that the phone is configured only for charging the phone (the options depend on the phone):  

![](images/image_005.webp)  

to fix it I click on it, open it and check "**File transfer** " :  

![](images/image_006.webp)  

it is possible that another window appears with a checkbox at the end; you must check it, and that window will be asking you to accept some numbers; accept  

and then yes:  

![](images/image_007.webp)  

Well, let's continue

### **Copy a folder (with its files) from Android to a specific folder on the computer with Linux**

I have been thinking a lot about how to simplify this and make it not so complicated; imagine that you have some photos and videos on your phone that you want to transfer to your Linux, for that we are going to use the "pull" command, which means:  

**adb pull** = Pull/bring content (folder/files) from the mobile device (remote) to the computer (local)  

Usage:  

adb pull <remote source path (phone)> <local destination path (Linux PC)>

the following is an image for better understanding:   

![](images/image_008.webp)

that is:   

adb pull** = Will be used to send/copy files from the mobile device to the Linux computer  

where (you can click on the links for more information):  

**adb** = [Adndroid Debug Bridge](https://elandroidelibre.elespanol.com/2018/04/que-es-adb-android-para-que-se-utiliza.html)  
**Phone** = [Mobile device with Android](https://www.android.com/intl/es_es/)  
**PC** = [acronym for the English words **Personal Computer**, that is, a **personal computer**](https://sistemas.com/pc.php)  

Now open with Total Commander on the phone the place where the folder with the files you want to share is; in my case I want to transfer all the files of the photos and videos that the phone's camera saves  

When you open Total Commander for the first time it appears like this:  

![](images/image_009.webp)  

the location I need is inside where it says photos; I go in there:  

![](images/image_010.webp)  

and there is the folder I need: "**Camera** "  

![](images/image_011.webp)  

when I go in there it appears like this:  

![](images/image_012.webp)  

now you have to write that path in Linux, it can be in a text editor like Gedit, or some note-taking program:  

storage/emulated/0/DCIM/Camera

to this we add "adb pull" at the beginning and it will look like this:

adb pull storage/emulated/0/DCIM/Camera

the following image is in Gedit where after Camera I have left a space:   

![](images/image_013.webp)

In my case it is that path; in yours it could be another one for that folder.   

and I put it in the note-taking program called xfce4-notes

![](images/image_014.webp)

Now in Linux I open some file manager, such as Thunar, and create a folder  

![](images/image_015.webp)

with the name:

Android-adb

![](images/image_016.webp)

**Note**: It can be another name, but I ask that it be this one so that we all have the same understanding and do not get confused, and so that it can be learned by heart  

and I copy the path:

![](images/image_017.webp)

in my case it is this:

/home/wachin/Android-adb/  

Now, let's put it all together according to the usage:  

adb pull <remote source path (phone)> <local destination path (Linux PC)>

it will be as follows, leaving a space after the remote source path of the phone:

    adb pull storage/emulated/0/DCIM/Camera /home/wachin/Android-adb/

remember that you can put this in a text editor like Gedit:

![](images/image_018.webp)  

or in the note-taking program called xfce4-notes (this program can create groups of several notes):

![](images/image_019.webp)

**Note**: The good thing about a note-taking program is that they stay saved there and we can use them later  

and now here I put an image with many explanations:

![](images/image_020.webp)

**Tip:** You must always put everything exactly, lowercase or uppercase, spaces or no spaces, for it to work 

If I go into that folder I will see the files:

![](images/image_021.webp)

#### Dragging folders from the Linux file manager to the terminal to paste the path

You should also know that you can drag a folder to the terminal and the path will be pasted, for example:

While in the terminal, having pasted the following (in my case it is what I had written in the text editor or note block):

adb pull storage/emulated/0/DCIM/Camera

![](images/image_022.webp)

in the file manager, in the following case Thunar, I drag the folder:

Android-adb

to the terminal:

![](images/image_023.webp)

and it becomes like this:

![](images/image_024.webp)

and I press enter and it will run. Knowing this can save us time.  

another example:

### **Copy a folder (with its files) from Android to a specific folder on the computer with Linux**

On Android I open Total Commander and I go to the folder from which I want to copy all its content; in this other example the name of that folder is:

Downloads  

in the following image I explain that, since in Total Commander it had stayed in the "Camera" folder, I must click on the "HOME" house to go to the beginning:  

![](images/image_025.webp)  

**Note**: From HOME (Home) I can search in any other directory/path.   

now if I click on Downloads  

![](images/image_026.webp)  

and once inside:  

![](images/image_027.webp)  

I write/note down the path in my Linux operating system in some text editor or note block. The path is this:  

/storage/emulated/0/Download

and before it I put adb pull 

adb pull /storage/emulated/0/Download

the following image is of the xfce4-notes note block:

![](images/image_028.webp)

and in Linux, in the Nautilus file manager (or you can use any other one), I have created a folder with the name:  

Galaxy-J5  

![](images/image_029.webp)  

**Note**: That is the model of my phone   

but as you can see the name must not have spaces

Now:  

![](images/image_030.webp)  

and I copy the path:  

![](images/image_031.webp)  

and I paste it into the text editor or note block, leaving a space on the line as shown in the following image:  

![](images/image_032.webp)

that is adb pull according to the usage:  

adb pull <remote source path (phone)> <local destination path (PC)>  

what I must put in the terminal is this:  

    adb pull /storage/emulated/0/Download /home/wachin/Galaxy-J5

See in the following image the copy percentage:  

![](images/image_033.webp)  

and it was copied from the mobile device:  

![](images/image_034.webp)  

and when I go into the folder I find all my files that were on Android:  

![](images/image_035.webp)  

Well then I ask you to visualize that, to avoid confusion in Linux, in short I think the best thing is that there should always be a folder with a single name where the files brought from the Android phone are put

### **Copy a folder (with its content) from the computer with Linux to an Android phone**

We will use the following adb push command:   

**adb push** = Carry/push/send content (folder/files) from the computer (local) to the mobile device (remote)

Usage:  

adb push <local source path (Linux PC)> <remote destination path (phone)>   

![](images/image_036.webp)

I have the following folder on my computer:  

![](images/image_037.webp)  

I go in there and show the path with "Ctrl + L" and copy that path:  

![](images/image_038.webp)  

the path is this:  

/home/wachin/especial  

**now on my phone** I go to the place where I want to copy some folder; in my case it will be like this:  

![](images/image_039.webp)  

now I go into the "Pictures" folder  

![](images/image_040.webp)  

and then into "Screenshots"  

![](images/image_041.webp)  

and there is the path and I note it down manually in some text editor  

![](images/image_042.webp)   

the path is this:  

/storage/emulated/0/Pictures/Screenshots

then according to the usage:   

adb push <local source path (PC)> <remote destination path (phone)>  

I must put in the terminal:  

    adb push /home/wachin/especial /storage/emulated/0/Pictures/Screenshots

and that's it, I press Enter and send:  

![](images/image_043.webp)  

### Copying a single file from the computer (Linux) to Android

The following is for copying a single file from the computer to the Android phone. We will use the adb push command:  

**adb push** = Carry/push/send content (folder/files) from the computer (local) to the mobile device (remote)  

Usage:  

adb push <local source path (PC)> <remote destination path (phone)>

![](images/image_044.webp)

This step is somewhat more complicated and actually writing it all by hand does not seem best to me, because you have to be much more careful to copy the uppercase or lowercase letters and numbers correctly (for me it is better to copy a folder)

In the following example I am going to transfer an image from Linux to the Android Downloads folder; the commands are the following  

    adb push /home/wachin/Picture/20200514-225902.png /storage/emulated/0/Download

and here is a design for you to understand better:  

![](images/image_045.webp)  

well, let's go with another example:  

### Copy a specific file from Android to the computer (Linux)

We are going to use the "pull" command, which means:  

**adb pull** = Pull/bring content (folder/files) from the mobile device (remote) to the computer (local)  

according to the usage:  

adb pull <remote source path (phone)> <local destination path (PC)>

![](images/image_046.webp)

you must observe the path in Total Commander and the file name:

![](images/image_047.webp)

and join them; you can write them in Linux in a note-taking program or some text editor; in my case it is:

/storage/emulated/0/DCIM/Camera

and  

20220412_124257.jpg  

and to be able to use them I must put them like this:

"/storage/emulated/0/DCIM/Camera/20220412_124257.jpg"

Note that to join them I put the sign: [Slash](https://es.wikipedia.org/wiki/Barra_(tipograf%C3%ADa)) between the two  

and you must have the path in your Linux where you are going to put the files, for example in Downloads:

![](images/image_048.webp)

the path is:

/home/wachin/Descargas/  

now I join them:  

    adb pull /storage/emulated/0/DCIM/Camera/20220412_124257.jpg /home/wachin/Descargas/

In the following design the jpg image brought from Android to Linux with adb is already pasted:

![](images/image_049.webp)

God bless you  

**QUERIES/RESOURCES USED**  

**Graphic designs:**  

**Touch screen mobile phone (svg)**  
<https://openclipart.org/detail/275373/touchscreenmobilephone>  
**EGO Man - Openclipart**  
<https://openclipart.org/detail/202238/ego-man>  
**Man push - Openclipart**  
<https://openclipart.org/detail/74761/man-push>  
**A gray laptop - Openclipart**  
<https://openclipart.org/detail/27649/a-gray-laptop>   

**Queries:**  

**android - How to copy all files to my PC using ADB tool? - Stack Overflow**  
<https://stackoverflow.com/a/39138771/10648253>   
**no permissions (user in plugdev group; are your udev rules wrong?)**  
<https://stackoverflow.com/a/49216677/10648253>   
**How to Install and Use ADB, the Android Debug Bridge Utility**  
<https://www.howtogeek.com/125769/how-to-install-and-use-abd-the-android-debug-bridge-utility/>  
**How to Copy a File from the Computer to Android with ADB Push?**  
<https://www.androidexplained.com/adb-push-copy-file/>  
**ADB Push and Pull - Push and Pull Files on Android Using Commands**  
<https://www.droidviews.com/push-pull-files-android-using-adb-commands/>  
**git push | Atlassian Git Tutorial**  
<https://www.atlassian.com/es/git/tutorials/syncing/git-push>  
**git pull | Atlassian Git Tutorial**  
<https://www.atlassian.com/es/git/tutorials/syncing/git-pull>   
