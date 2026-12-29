---
description: "Fix for mounting NTFS or exFAT partitions on antiX, Ubuntu and Debian without PolicyKit: install policykit-1-gnome and add it to startup."
tags:
  - policykit
  - ntfs
  - exfat
  - antix
  - window manager
alternate: ES/Linux-junto-a-Windows/20200901-error-al-montar-ntfs-exfat/falta-policykit-en-antix
---
# Cannot mount a Windows NTFS or exFAT partition in antiX, or if you use iceWM, fluxbox, openbox and other X11 window managers on Ubuntu, distributions based on Ubuntu, Debian, and distributions based on Debian, because PolicyKit is not installed

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/09/no-se-puede-montar-particion-exfat-o-ntfs-en-ubuntu-debian-o-bsados.html

---

On my computer I use Dual Boot and I have Linux and Windows installed. Since Windows is usually installed first and then Linux, on Windows 7 I created a large partition to store videos, audio, installers, executables and other heavy files there; I named this partition: "**Container** " and I created it with the exFAT format **

**Tip.-** In my tests an **exFAT** partition works better for me than an NTFS one because it does not give me an error with any type of file when accessing it from Linux or from Windows (since that is my goal). But in this tutorial it does not matter whether the format is exFAT or NTFS

## Who is this tutorial for?

To Linux operating systems where you have installed any of the following window managers:  

  * fluxbox
  * openbox
  * icewm
  * jwm
  * etc  

there, if you have installed any of those window managers yourself, most likely you will not be able to mount an NTFS or exFAT partition (except if you use a Linux operating system where one of those window managers comes properly configured)  

## Error messages 

The following image is from 64-bit antiX 19.3 (using iceWM) on an emachines desktop computer:

![](images/image_001.webp)

the operating system comes by default with the spacefm file manager; I do not use it, but that is the screenshot trying to access the partition

In this tutorial I am using Dolphin; if you want to install it on antiX or MX Linux, see this [post](https://facilitarelsoftwarelibre.blogspot.com/2019/11/instalar-correctamente-dolphin-en-entornos-no-kde.html). 

The following image shows the partition I cannot access:

![](images/image_002.webp)

and when I click on it:

![](images/image_003.webp)

**Note:** In the file managers:

- Nemo  
- Caja  
- Thunar

the partition name does not appear, which is why I show Dolphin, since it does appear there.

## SOLUTION: Install policykit-1-gnome

This package comes installed by default in [Ubuntu](https://ubuntu.com/) and its [official flavours](https://ubuntu.com/download/flavours); click on the following link:

<https://packages.ubuntu.com/policykit-1-gnome>

you must install it if you use Ubuntu or any flavour or derivative of it or any Debian operating system  

To install it from the terminal, like this:

    sudo apt install policykit-1-gnome

or to install it from synaptic, search for it like this:

![](images/image_004.webp)

once installed we can see in the description:

![](images/image_005.webp)

these words:

> PolicyKit-gnome provides a D-Bus session bus service that is used to  
> bring up authentication dialogs used for obtaining privileges.

whose translation is:

> PolicyKit-gnome provides a D-Bus session bus service that is used to bring up authentication dialogs used for obtaining privileges.

so in order to open the Windows partition we need this service to be running in the background; for that we need to run a line from there:

![](images/image_006.webp)

the line is this:  

    /usr/lib/policykit-1-gnome/polkit-gnome-authentication-agent-1

another example of use:

the name of this list has been unchanged from Xenial to the date of making this tutorial, and they are developing Hirsute  

### For Debian

You can check on the Debian packages website:

<https://packages.debian.org/policykit-1-gnome>

there click on the package for any Debian release and then click on:

![](images/image_007.webp)

In Synaptic, in the installed files you will also find the line:

/usr/lib/policykit-1-gnome/polkit-gnome-authentication-agent-1  

the same as in Ubuntu, so all Debian-based operating systems will also be able to run it if they need to, as in this case.

## Enabling the authentication dialog

Put that line in the terminal:

![](images/image_008.webp)

now, when trying to access it again:

![](images/image_009.webp)

and I enter my password

in antiX it is the normal user password

in MX Linux it asks me for the Root password

in Ubuntu-based systems it should ask for the normal password

![](images/image_010.webp)

### Besides policykit-1-gnome there are others

For other desktop environments such as KDE, LXQT they have developed:

![](images/image_011.webp)

## Install Disks

GNOME Disks will work after entering the line explained above; partitions can be mounted with Disks (this program is used to manage partitions, I sometimes use it)  

it is installed with:

    sudo apt install gnome-disk-utility

this application is in the Ubuntu repositories:

<https://packages.ubuntu.com/gnome-disk-utility>

and in Debian from:

<https://packages.debian.org/gnome-disk-utility>   

It can also be installed in synaptic by searching for the word

gnome disks

![](images/image_012.webp)

in the properties, the executable is called like this:

![](images/image_013.webp)

once installed, to open it in antiX look for it in the installed programs:

![](images/image_014.webp)

it can also be searched for in the application launcher:

![](images/image_015.webp)

under the name Disks:

![](images/image_016.webp)

on other operating systems look for it in a similar way

Also, if you want to launch it from the terminal, you can launch it like this:

    gnome-disks

and click on your partition, in my case like this:

![](images/image_017.webp)

and it shows me the authentication dialog:

![](images/image_018.webp)

I enter my password and that's it, I can see it in the file managers:

Thunar:

![](images/image_019.webp)

Nemo:

![](images/image_020.webp)

Caja:

![](images/image_021.webp)

etc.

## Adding the policykit-1-gnome service launcher to the startup of the x11 wm  

Well, here comes something complicated: in the x11 window managers (in English x11 window manager) such as [iceWM](http://www.icewm.org/) ([antiX](https://antixlinux.com/) uses it by default), [fluxbox](http://fluxbox.org/) (it comes pre-installed and configured in[ MX Linux](https://mxlinux.org/)), and others such as: 

[Sawfish](http://sawfish.wikia.com/), [wm2](http://www.all-day-breakfast.com/wm2), [StumpWM](http://www.nongnu.org/stumpwm/), [Waimea](http://www.freedesktop.org/Software/waimea), [xmonad](http://xmonad.org/), [Window Maker](http://www.windowmaker.info/), [9wm](http://unauthorised.org/dhog/9wm.html), [awesome](http://awesome.naquadah.org/), [AfterStep](http://www.afterstep.org/), [Scwm](http://scwm.sourceforge.net/), [Blackbox](http://blackboxwm.sourceforge.net/), [Fluxbox](http://fluxbox.org/), [dwm](http://www.suckless.org/wiki/dwm), [FVWM](http://fvwm.org/), [JWM](http://www.joewing.net/programs/jwm/), [wmii](http://www.suckless.org/wmii/), [Openbox](http://www.icculus.org/openbox/), [WindowLab](http://nickgravgaard.com/windowlab/)

and others, see:

**Comparison of X window managers - Wikipedia**  
<https://en.wikipedia.org/wiki/Comparison_of_X_window_managers>

there is also an interesting reading at (you only have to register to read it all, but the first page is enough):

**X11 Window Manager - Book Report - JoseHyuk**  
<https://www.clubensayos.com/Tecnolog%C3%ADa/Gestor-De-Ventanas-X11/371928.html>   

adding a program so that it loads at startup so you do not have to load it manually (putting the command in a terminal and running it) is somewhat complicated because in each of those window managers it is different

### **Adding policykit-1-gnome to the startup of iceWM**

 _**Note:** The only operating system I know so far where it comes pre-installed is antiX, where it is already configured and in the system settings it is easy to add programs to startup._

But if you do not use antiX and you want to install it, put in the terminal:

    sudo apt install icewm

once you have installed it, check whether the folder is created:

.icewm

to see hidden files in the following file managers press the following keyboard shortcuts:  

Thunar **Ctrl + H**

Nemo **Ctrl + H**

Caja **Ctrl + H**  

Nautilus **Ctrl + H**

PCmanFM**Ctrl + H** **

Dolphin **Alt + .**

Krusader **Alt + .**   

Double Commander **Ctrl + .**

You can use any of those. In my case, using MX Linux 19.3, the folder does appear:

![](images/image_022.webp)

that is because I have a special one with settings I like, but if that folder is not there, in the terminal put [the following](https://wiki.archlinux.org/index.php/IceWM_(Espa%C3%B1ol)#Configuraci%C3%B3n):

    mkdir ~/.icewm/  
    cp -R /usr/share/icewm/* ~/.icewm/

![](images/image_023.webp)

Those commands will copy the example configuration files and paste them into your Home Folder (also called HOME), and now you can enter the folder

.icewm   

**Startup file.-** To create this file put in the terminal:

    touch ~/.icewm/startup  
    chmod +x ~/.icewm/startup

![](images/image_024.webp)

since it is blank, the easiest thing is to drag it into a text editor, for example Gedit:

![](images/image_025.webp)

and once open, put the line there and at the end an [&](https://es.wikipedia.org/wiki/%26) sign like this:

/usr/lib/policykit-1-gnome/polkit-gnome-authentication-agent-1 &  

and it should look like this:

![](images/image_026.webp)  

and save

Now, the next time you turn on your computer, that program will automatically start running without you seeing it. 

You can also add more programs there, as I explain below at the end with Fluxbox:   

### **Adding policykit-1-gnome to the startup of fluxbox**

It is similar to iceWM; well, in MX Linux 19.3 everything already comes configured, you only have to enter:

![](images/image_027.webp)

there open the startup file with a right click and a text editor:

![](images/image_028.webp)

although in MX Linux 19.3 that line already comes included:

![](images/image_029.webp)

and well, the difficult part is if someone wants to configure it from scratch

## Using Fluxbox from scratch, adding polkit   

after having installed fluxbox

sudo apt install fluxbox

restart the computer and log into fluxbox (unfortunately on different operating systems the way to enter is different) and once inside, log out and log in again; the folder should have been created

.fluxbox

in your HOME, and inside it there should be the startup folder, but if not  

I set out to check an Arch Linux tutorial:

**Fluxbox (Spanish) - ArchWiki**  
<https://wiki.archlinux.org/index.php/Fluxbox_(Espa%C3%B1ol)>

![](images/image_030.webp)

there it says that the configuration files are in:

/usr/share/fluxbox

and checking the package in Ubuntu:

<https://packages.ubuntu.com/fluxbox>

and looking at the list of files:

<https://packages.ubuntu.com/bionic/fluxbox>  

![](images/image_031.webp)

<https://packages.ubuntu.com/bionic/i386/fluxbox/filelist>

it says they are in:

/etc/X11/fluxbox/  

![](images/image_032.webp)

the one that would be missing is:

.fluxbox/startup

but it could be created like in iceWM or even manually with some text editor.

**Note:** If you use MX Linux, in that location the files are not there but instead in the mx-fluxbox-data package in /etc/skel/.fluxbox/  

Well, configuring Fluxbox from scratch must be difficult; I prefer to use it on MX Linux

**Programs I have added to Fluxbox's startup.-** So far I have added these: 

![](images/image_033.webp)

And here I give you the description:   

**ksnip.-** Screenshot capture tool  
**xfce4-notes.-** For taking notes, it is installed with: sudo apt install xfce4-notes  
**numlockx.-** It is for activating the numeric keypad built into my Dell Inspiron 1750 laptop, it is installed with: sudo apt install numlockx  
**xinput-gui.-** It is for configuring different mice or touchpads connected to my computer, it is installed with [this tutorial](https://facilitarelsoftwarelibre.blogspot.com/2020/07/no-funciona-la-velocidad-del-cursor-al.html)  
**xfce4-terminal.-** It is the XFCE terminal**,** it is installed with: sudo apt install numlockx

**Note:** It is possible that you cannot mount a partition because the kernel does not have support; see the following post:

**Cannot mount an exFAT partition on some type of Linux because the Kernel does not have support**  
<https://facilitarelsoftwarelibre.blogspot.com/2023/02/no-se-puede-montar-particion-exfat-en-kernel-linux.html>

God bless you  
