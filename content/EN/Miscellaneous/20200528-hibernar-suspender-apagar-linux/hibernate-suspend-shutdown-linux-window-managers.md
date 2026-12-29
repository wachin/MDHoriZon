---
description: "Guide to hibernate, suspend or shut down a Linux computer with window managers such as Fluxbox, IceWM, Openbox or JWM, using pm-utils and uswsusp."
tags:
  - hibernation
  - suspend
  - window managers
  - pm-utils
  - uswsusp
alternate: ES/Varios/20200528-hibernar-suspender-apagar-linux/gestores-ventanas-x11
---
# Hibernate / Suspend / Shut Down a Computer on Linux Using a Window Manager: Fluxbox, IceWM, Openbox, JWM, (x11 WM) etc

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/11/como-hibernar-en-mxlinux-en-icewm.html

---

The following tutorial is for an operating system in which Fluxbox, IceWM, Openbox, JWM, etc. are not preconfigured, because if a developer had preconfigured them, they should have added some button to hibernate or suspend it from there. 

This tutorial is for anyone using one of these minimalist Window Managers that has no button to do this  

The following are explanations with my own translations and additions. I should also mention that when I suspend and press the power button to wake my laptop, the Wi-Fi no longer wants to connect automatically, so I use the network cable (I don't know if the same happens to you, and I don't know if it's convenient for you)  

## 1st option: pm-utils

In your operating system the package should be installed by default, but if it is not, install it like this:  

    sudo apt install pm-utils

you could also install it from synaptic (or search in synaptic to see if it is installed)  

Package availability

In Ubuntu it is available from Ubuntu 18.04 Bionic onwards  

<https://packages.ubuntu.com/pm-utils>  

In Debian it is available only up to Debian 9 Stretch  

<https://packages.debian.org/pm-utils>

**pm-suspend.-** To suspend your computer, type in the terminal:  

    sudo pm-suspend

enter your password and press ENTER; when you run this command, most devices turn off and the system state is saved in RAM. The system still requires power in this state. Most modern systems take 3 to 5 seconds to enter and leave suspend, and most laptops can stay in suspend mode for 1 to 3 days before draining their battery.  
**Note:** I personally only use this one.  

**pm-hibernar.-** To hibernate your computer, type in the terminal:  

    sudo pm-hibernar

during hibernation the system turns off completely and the system state is saved to disk. The system does not require power and can remain in hibernation mode indefinitely. Most modern systems take 15 to 45 seconds to enter and leave hibernation, and entering and resuming hibernation takes longer when you have more memory.  

**pm-suspend-hybrid.-** To use hybrid suspend on your computer, type in the terminal:  

    sudo pm-suspend-hybrid

Hybrid suspend is the process in which the system does everything it needs to do to hibernate, but suspends instead of shutting down. This means your computer can wake up faster than with normal hibernation if it does not run out of power, and can resume even if you run out of power (if it has batteries)  

**REFERENCE:**  

**Ubuntu Manpage: pm-action - Suspend or Hibernate your computer**  
**<http://manpages.ubuntu.com/manpages/bionic/man8/pm-action.8.html>**  

2nd option: s2ram

You need the program called uswsusp, install it like this:  

    sudo apt install uswsusp

or search for it in synaptic and install it there; there you can also see the executables, which are: s2ram, s2disk, s2both  

**Package availability**

In Ubuntu it is available only up to Ubuntu 18.04 and 20.04  

<https://packages.ubuntu.com/uswsusp>

In Debian it is available only up to Debian 10 Buster   

<https://packages.debian.org/uswsusp>
**Note:** It seems it will be discontinued.  

**s2ram.-** To suspend your computer to RAM, type in a terminal:  

    sudo s2ram

here I leave you an image:

![](images/image_001.webp)

s2ram is a program that will suspend your system to RAM (in S3 mode). This means the system is in a lower power consumption mode, so it will wake up quickly. However, if the system runs out of power completely, you will lose the data. That is why using s2both is recommended

**s2disk.-** To hibernate your computer to disk, type in the terminal:

    sudo s2disk

s2disk is a program that will save the state of the whole system to disk and shut down the system. After rebooting your system, it will return to the exact state of the system where you left it (this is sometimes called hibernation).  

**s2both.-** To hibernate your computer to disk with s2both, type in the terminal :

    sudo s2both

s2both will do exactly the same as s2disk except that it will not shut down the system, but will suspend it to RAM (putting the system in S3 mode). This has the advantage that it resumes faster, with the disadvantage that it still uses battery power. If the batteries have run out, the system state is still saved on the disk and it can resume without data loss  

The s2both command also inherits all the command-line arguments of s2ram. You will need to set up an initramfs that calls the resume program for this to work. If you use a package distributed with your Linux distribution, the kernel package that was built with the --initrd option and uses mkinitramfs-tools, this package must include the necessary parts in its initramfs. The uswsusp system supports encryption of the image written to disk and offers a feature, see [uswsusp.conf](http://manpages.ubuntu.com/manpages/bionic/man5/uswsusp.conf.5.html) for more information.  

God bless you

## REFERENCES:

**The manual briefly documents the s2ram command**  
<http://manpages.ubuntu.com/manpages/bionic/man8/s2ram.8.html>

**The manual briefly documents the s2disk commands**  
<http://manpages.ubuntu.com/manpages/bionic/man8/s2disk.8.html>

**The manual briefly documents the s2both commands**
<http://manpages.ubuntu.com/manpages/bionic/man8/s2disk.8.html>  
[  
](http://manpages.ubuntu.com/manpages/bionic/man8/s2disk.8.html)**Linux Command: Put Laptop / Netbook In Hibernate / Suspend Mode - nixCraft**  
<https://www.cyberciti.biz/faq/linux-command-to-suspend-hibernate-laptop-netbook-pc/>  
