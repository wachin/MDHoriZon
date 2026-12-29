---
description: "Build and install the RealTek RTS5229 SD card reader driver on Kernel 4.9 and earlier with dkms and make, and how to boot an older kernel."
tags:
  - realtek
  - rts5229
  - card reader
  - kernel
  - dkms
alternate: ES/Realtek/20211101-driver-realtek-rts5229-kernel-49/compilar-para-kernels-viejos
---
# Compiling the RealTek RTS5229 Card Reader Driver for Kernel 4.9 and earlier (example for a Dell Inspiron 1750 Laptop)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/11/compilando-el-driver-del-lector-de.html

---

(**Note**: This tutorial is for Kernel 4.9 and earlier; if you have a Kernel 5.3 or later see the following [entry](https://facilitarelsoftwarelibre.blogspot.com/2021/11/compilando-el-driver-lector-de-tarjetas-RealTeck-RTS5229-para-Kernel-5.3.html))

I have a Dell Inspiron 1750 Laptop and I have installed MX Linux 19, and although the SD Card Reader worked well at first, over time it stopped working, but by following these steps I was able to install the original Driver and it worked correctly again 

**Note:** Many laptops from different manufacturers use RealTek hardware for their card readers; if any of you on your computer need to install this driver, you can try it to see if it works for you (if the search you did led you here, it is because the model number could work). Also, if you don't find it (if this RealTek RTS5229 Driver is not it), search in English for your laptop's driver, since there is little in Spanish, for example: _"hp laptop modelo tal driver card reader linux"_  

## REQUIREMENTS

A Linux that has Kernel 4.9 (This tutorial works for Kernels up to before 5.3)  

and install git   

    sudo apt install git

## INSTRUCTIONS

Put these commands in the terminal one by one

    git clone https://github.com/Zibri/Realtek-rts5229-linux-driver.git  
    sudo mkdir /usr/src/rts5229-1.07  
    sudo cp Realtek-rts5229-linux-driver/* /usr/src/rts5229-1.07  
    cd /usr/src/rts5229-1.07

Then put the following:

    sudo su

Now put the following one by one:  

    dkms install -m rts5229 -v 1.07  
    make  
    make install  
    depmod 

Now you must:  

Restart

## Using the installed Kernel and Driver

This Driver that we have installed will be installed only in the Kernel you are using. To find out which kernel you are using, put:

    uname -r

on my system it appears like this:

![](images/image_001.webp)

Write down the Kernel you are using. If a Kernel update is later sent to you and you install it or it gets installed when updating the system, you will have to do this whole procedure again to install the Driver on the new Kernel

But if you wish, you can choose the previous Kernel:   

## Choosing a kernel older than the one when turning on the computer

It is also possible that if a new kernel has been sent and has been installed, you can choose the previous one (the one in which you installed the driver) when starting the computer by choosing the advanced option; for example, in MX Linux 19.3 when starting the computer by default the following appears:

![](images/image_002.webp)

**Note:** In these images I have two types of Linux and Windows installed on my computer.  

when clicking on advanced:

![](images/image_003.webp)

you can choose the previous or previously installed ones:

![](images/image_004.webp)

one of them may be the previous one in which your reader card worked well; for example, by choosing a previous version of the installed kernel:

![](images/image_005.webp)

## Using Grub-Customizer to use a previous Kernel

If you wish, you can use Grub-Customizer so you don't have to choose the kernel manually every time you start the computer. In 2021 Linux distributions, Grub-customizer should be available in the repositories, but if not, if it is Ubuntu and derivatives it can be installed from a PPA (some time ago I made a tutorial on how to do [that](https://facilitarelsoftwarelibre.blogspot.com/2018/10/instalar-grub-customizer-en-ubuntu-1604.html). But also by searching on Google you will find how to install it). 

Well, once installed you open it and there you select the Kernel you want to use; for example in MX Linux 21 it looks like this:

![](images/image_006.webp)

but:

![](images/image_007.webp)

you can move a kernel up (after selecting it) by clicking the up button several times:

![](images/image_008.webp)

and save the changes:

![](images/image_009.webp)

and wait until the configuration is updated  

when restarting it will appear like this (and just press enter or wait and it will boot with that Kernel we have chosen):

![](images/image_010.webp)

the only difficulty is that when another Kernel is installed in the future everything will get out of order and you will have to open grub-customizer again and order it again the way you want it to appear

God bless you  
