---
description: "How to install Guest Additions in a Linux virtual machine on VirtualBox so the screen fills the whole space and displays correctly."
tags:
  - virtualbox
  - guest additions
  - virtual machine
  - linux
  - graphics drivers
alternate: ES/VirtualBox/20180128-virtualbox-guest-additions/instalar-en-maquina-linux
---
# Install Guest Additions in a Linux Virtual Machine on VirtualBox so the screen displays properly

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2018/06/instalar-guest-addition-en-maquina.html

---

Have you ever installed a Linux operating system in VirtualBox and found the screen tiny:  

![](images/image_001.webp)  

and you can't see the letters properly and there is no way to maximize the screen so it takes up all the space, and you almost go blind trying to read such small letters. Well, that's because you haven't installed the graphics drivers for VirtualBox. 

Below is a translation I made of the [Virtuabox](https://www.virtualbox.org/manual/ch04.html#idm1873) page:  

"The Guest Additions CD contains additions designed to be installed inside a virtual machine after the guest operating system has been installed. They consist of device drivers and system applications that optimize the guest operating system for better performance and usability."  

Installing that is the solution, and here I show you an image of how it looks afterwards.  

![](images/image_002.webp)  

as you can see, there the virtual machine now does take up the whole space.  

- Installation video tutorial on Ubuntu Studio 14.04:  

[Watch the video on YouTube](https://www.youtube.com/watch?v=5MXreOesmGA)

Dedicated to my cousin Paco

**IMPORTANT CONCEPTS IN USING VIRTUALBOX**

**Host** = Host (your physical PC, brand Dell, HP, Toshiba, etc. with Windows, Linux or MAC OSX)

**Guest** = Guest (the operating system you have installed or are going to install in VirtualBox with Windows or Linux)

**Three possible scenarios**  
---  

**| **Host  

![](images/image_003.webp)* | Guest  

![](images/image_004.webp)*  
1 | Windows | Linux  
**2** | **Linux** | **Linux**  
**3** | **MAC OS X** | **Linux**  

|   
[  
](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjtAK7lrnINQlZHkNlHIVwcjtDm8xsd5F0P7JgVweIIl6TLtZzvvtWWOPnsKC8DJaYtoiMfqv0NZPIco_T3yzwuG4kY2A5PdtBuzFMvRgP_iXmblipHbQpWRYBUUvse1qGkRdMwIAiWfbs/s1600/terminal+poner+los+comandos+aqu%25C3%25AD.png) | The operating system cannot be maximized once  
installed, and the elements of the programs/Applications  
look too small  

[![](images/image_005.webp)  

**This tutorial applies to a Linux Guest.-** to any Linux installed inside the virtual machine based on Debian: Ubuntu, Kubuntu, Gnome Ubuntu, Linux Mint, Deepin Linux, etc. And also theoretically to other Linux distributions such as Fedora, Red Hat, which use RPM (but there the commands vary, so you should investigate)  

**In this tutorial:**  

In my case I am making this tutorial from two Linux systems: the one installed on my computer is a Linux, Ubuntu Studio 14.04, and in the virtual machine I have installed the same Linux operating system, Ubuntu Studio 14.04

**Host** = Ubuntu Studio 14.04 32-bit

**Guest** = Ubuntu Studio 14.04 32-bit  

**Note:** Since on the Host I am using the same operating system as on the Guest, it might be somewhat confusing, so I made the following video with a Windows 7 Host and a Lubuntu 16.04 Guest:  

[Watch the video on YouTube](https://www.youtube.com/watch?v=H7t1ifHi4JM)

**REQUIREMENT:**  
**On your desktop computer or laptop** where you have VirtualBox installed, whether it runs Windows, MAC or Linux, you must never forget to **Install the Extension Pack** after installing VirtualBox:  

<https://www.virtualbox.org/wiki/Downloads>  

![](images/image_006.webp)  

**INSTALLATION NEEDED INSIDE THE VIRTUAL MACHINE**

To avoid problems when installing Guest Additions, **inside the virtual machine** type these commands in the terminal one by one:

    sudo apt-get update

then:

    sudo apt-get upgrade

**Note:** Be patient while the packages are downloaded and installed; it can take a long time. Then:

    sudo apt-get install dkms

and then:

    sudo apt-get install build-essential

then reboot Linux.

**Mounting the Guest Additions CD and Installing**

Once you have some Linux installed in the virtual machine, whether your PC or laptop runs Linux or Windows, click on “Devices-Insert Guest Additions CD image”, as shown in image 1:  

![](images/image_007.webp)  

It may take a while, depending on your computer; wait, it should look like this on your desktop, image 2:  

![](images/image_008.webp)  

Right-click the CD and open it, image 3:  

![](images/image_009.webp)  

Wait a moment and it will appear as shown below, image 4:  

![](images/image_010.webp)

Well, now that the CD is mounted, go into your HOME; the following explains it, image 5:

![](images/image_011.webp)

As the image shows, create a new folder and name it:

GuestAdditions

Or another name, but with no spaces. As shown in the following image 6:

![](images/image_012.webp)

Note: The number “1” points to HOME; well, in this case mine, which is called “wachin-vbox”, I put it to emphasize that the folder has to be created there (if you don't do this, it doesn't work).

It should look like this, image 7:

![](images/image_013.webp)

Now go back to the CD folder, image 8:

![](images/image_014.webp)

Now select all the files, image 9:

![](images/image_015.webp)

It will look like this, image 10:

![](images/image_016.webp)

Right-click and click on “Copy”, image 11:

![](images/image_017.webp)

Now look for the “GuestAdditions” folder you created, go into it, right-click and paste the files there, image 12:

![](images/image_018.webp)

Like this, image 13:

![](images/image_019.webp)

Now press the keyboard shortcut: “Ctrl + L” to select the path, like this, image 14:

![](images/image_020.webp)

Right-click and copy it, image 15:

![](images/image_021.webp)

Open a terminal and type “CD”, then a space, and then paste the path, like this, image 16:

![](images/image_022.webp)

It should look like this, image 17:

![](images/image_023.webp)

Then press Enter

**Note:** It shouldn't happen, but supposing it does: if, when you paste the command into the terminal and press Enter, something gets executed, just wait calmly; then a window will appear asking for your password, enter it and wait until it installs. This could happen because the automatic installation might run. But it shouldn't happen; if it doesn't, just carry on with this tutorial:

It should look like this, image 18:

![](images/image_024.webp)

And there type this command:

    sudo sh ./VBoxLinuxAdditions.run

Press Enter, enter your password and wait.

**Tips:**

To type the command, outside VirtualBox I arranged a text editor program (install in the virtual machine: gedit, or geany, etc.) where I could look at the command, image 19:

![](images/image_025.webp)

I typed it there; make sure you type it completely. Well, do it however you like, but it should look like this: image 20:

![](images/image_026.webp)

The file ends in “.run”. Now after pressing **Enter** it will ask for your password; enter it and press Enter. Here is an image after I did that, image 21:

![](images/image_027.webp)

Now it's time to wait. When the terminal is empty and you can type again, it's done:  

![](images/image_028.webp)  
Note: If you know English and read what it says there, you will notice that it says:  

Running kernel modules will not be replaced until the system is restarted  

this means:  

The kernel modules that are running will not be replaced until you restart the system  

**Reboot**  

After rebooting you can now maximize the virtual machine by pressing **"Right Ctrl + F"** on the keyboard, and it will take up the full screen size and you will see everything large.  

**If you are curious**

If you would like to know why you have to type that command in the terminal, well, it is the name of one of the files; see this image, image 22:

![](images/image_029.webp)

That file is the one that installs Guest Additions, whether 32- or 64-bit  

**Note:** If you are ever reinstalling or installing the Guest Additions CD and this message appears in the terminal:  

![](images/image_030.webp)

There the translation says "you might need to reboot"; do not reboot, instead wait a long while, then it will continue; this could happen to you at some point  

Any question, just let me know

**Queries:**

Failed to set up service vboxadd, please………

[http://informatica.deinteres.es/2016/11/01/failed-to-set-up-service-vboxadd-please/](http://informatica.deinteres.es/2016/11/01/failed-to-set-up-service-vboxadd-please/)

Virtualbox

[https://wiki.archlinux.org/index.php/VirtualBox](https://wiki.archlinux.org/index.php/VirtualBox)

God bless you  

**Design credit for the girl with the laptop explaining the Host.-** Original character Salma by Emma Gunnarsson, used with permission:  
<https://www.facebook.com/emma.gunnarsson1/>
