---
description: "How to enable access to USB devices (camera, webcam, printer, scanner, phone) in VirtualBox with the Extension Pack and the vboxusers group."
tags:
  - virtualbox
  - usb
  - extension pack
  - vboxusers
alternate: ES/VirtualBox/20191201-activar-usb-en-virtualbox/extension-pack-vboxusers
---
# Enable USB device support (camera, webcam, printer, scanner, phone) in VirtualBox + Extension Pack + adding the vboxusers group

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/12/activar-entrada-de-dispositivos-usb.html

---

If you install a Windows, Linux or Mac OS X operating system in VirtualBox on a computer that has a Linux operating system, you will not be able to access any USB device connected to the computer with a USB cable _(such as a camera, webcam, printer, scanner, phone/mobile, etc)_. This is because Linux is more secure than Windows and by default it is difficult for cyber attackers to access it even from VirtualBox, and that is why you have to give it special permissions to be able to do so  

IMPORTANT CONCEPTS WHEN USING VIRTUALBOX

Host = Host machine (your physical PC, brand Dell, HP, Toshiba, etc. with Windows, Linux or Mac OS X)

Guest = Guest (the operating system you have installed or are going to install in VirtualBox with Windows or Linux)

**Three possible scenarios**  
---  

**| **Host  

![](images/image_001.webp)* | Guest  

![](images/image_002.webp)*  
1 | Linux | Linux  
**2** | **Linux** | **Windows**  
**3** | **Linux** | **MAC OS X**  

|   
![](images/image_003.webp) | Enable the ability   
to connect devices  
USB such as webcam,  
printer, scanner,  
phone, etc  

**PREREQUISITE:**  
After installing VirtualBox you must install**Extension Pack**  

If the operating system is 64-bit and you installed VirtualBox from the official page, the Extension Pack is right there on Oracle's page:  

<https://www.virtualbox.org/wiki/Downloads>  

![](images/image_004.webp)  

If you installed VirtualBox from your distribution's repositories, you must also install the Extension Pack package from there; for example, for Ubuntu you must do it following these instructions:  

**Install VirtualBox from the Ubuntu 16.04, 18.04, 19.04, 19.10 repositories**  
<https://facilitarelsoftwarelibre.blogspot.com/2018/06/como-instalar-virtualbox-de-los.html>  

**Note:** If you installed VirtualBox from the repositories of a Linux distribution other than Ubuntu, I don't know the installation commands; you will have to look them up, since package names often change and so do the commands.  

and lastly, if you installed the **32-bit** VirtualBox from my tutorials, there is how to install the Extension Pack:  

**Install 32-bit VirtualBox 5.2 on Linux Mint, Ubuntu 16.04, 18.04, Debian and derivatives, etc., with a .run executable**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/03/instalar-virtualbox-52-de-32-bits-en.html>  

**Install 32-bit VirtualBox 6.0.0 RC1 on Ubuntu 16.04, 18.04, Debian and derivatives, etc., with a .run executable**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/03/instalar-virtualbox-600-rc1-de-32-bits.html>  

**INSTRUCTIONS**  
You have to put the following command in a terminal _**(remember this is for after installing the Extension Pack)**_, also remember the graphic table I made above, **the following command is to be put in the Host Operating System, on your physical PC, where you are sitting** (don't put it inside the virtual machine because it doesn't work):  

    sudo usermod -a -G vboxusers usuario

where "usuario" is where you must put your own username  

**How to find out the username?.-** If maybe you don't know it, look at this image:  

![](images/image_005.webp)  

here I explain that:  

![](images/image_006.webp)  

so in my case I must put it like this:  

    sudo usermod -a -G vboxusers wachin

which looks like this:  

![](images/image_007.webp)  

and there run it; enter your password.  

Now it is necessary to do two things:  

**1.- Shut down the Virtual Machine**  
**2.- Restart the computer (PC or laptop)**  

and when you enter the virtual machine, there you will be able to access the USB devices. Here is an image of VirtualBox running Windows XP and I have plugged a USB flash drive into the computer and, as you can see, it already appears:  

![](images/image_008.webp)  

There you have to click on the USB device you want to be mounted; here I already clicked on it:  

![](images/image_009.webp)  

and look at the following image, the flash drive is already mounted and I can already access it:  

![](images/image_010.webp)  

**Warning**.- If you use Windows in the virtual machine and access the USB, you must install an antivirus because if it has viruses it will become infected.  

Now I will add another image; in VirtualBox I have installed 32-bit Lubuntu 16.04, and the Canon MP250 printer appears:  

![](images/image_011.webp)  

and I can add it to configure that printer:  

![](images/image_012.webp)  

and I already added it:  

![](images/image_013.webp)  

The webcam even appears:  

![](images/image_014.webp)  

and here I see myself:  

![](images/image_015.webp)  

use the following script to open the webcam from the terminal:  

    mplayer tv:// -tv driver=v4l2:width=640:height=480:device=/dev/video0

God bless you  

**Info about the design of the girl with the laptop explaining Host.-** Original character Salma by Emma Gunnarsson, used with permission:  
<https://www.facebook.com/emma.gunnarsson1/>  
