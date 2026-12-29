---
description: "How to install the antiX 4.9.326 Kernel on 32-bit MX Linux 21 from the package installer, and add exfat support from source."
tags:
  - kernel
  - antix
  - mx linux
  - exfat
  - "4.9"
alternate: ES/Kernel/20241028-kernel-49-antix/instalar-en-mx-21
---
# Installing the old 4.9 Kernel from antiX using the MX Linux 21 Package Installer

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/03/Instalando-kerne-4.9-antiguo-de-antiX-desde-el-Instalador-de-paquetes-de-MX-Linux.html

---

An old Kernel will be better optimized for old hardware; if you use MX Linux you can do the following, open:

MX Package Installer

![](images/image_001.webp)

as you can see in the image, that is on MX Linux 21 32-bit; there I installed the Kernel:

antiX 4.9.326 kernel, 32 bit pae

that Kernel works very well and fast, better than the one that comes by default; in addition, it can also be useful in case the Kernel that comes by default in MX Linux 21 makes something not work very well or makes the computer freeze at some point

### **exfat in the 4.9.326 antiX Kernel**

This Kernel does not have support for exfat partitions, but we can install it by downloading the source code from the following repository:

    wget https://github.com/arter97/exfat-linux/archive/refs/tags/2.2.0-3arter97.tar.gz

extract the contents of the tar.gz with right click and Extract Here

then go into the folder 

exfat-linux-2.2.0-3arter97

and inside open a terminal and type:

    make

and to install:

    sudo make install

and restart the computer. This exfat driver will be installed only for the Kernel on which we have installed it; this is because if you installed another Kernel and logged out and booted into the last Kernel you installed and that one did not have exfat support and you installed this driver, the driver would not work because you must install it on the Kernel that does not have support for exfat

After installing, close the window and open Synaptic and click on:

Settings --> Repositories

there check whether the antiX repository line has not been left added:

<http://la.mxrepo.com/antix/bullseye/>

if so, do not delete it, just uncheck it and reload the repositories. This is important to do because if that line were left enabled, some package from there, for example some driver, could be installed and break your system

**MIRROR DOWNLOAD**

I have created a copy of that Kernel in case the link goes down at some point; to download it, it is at:

<https://gitlab.com/wachin/mxrepo.com-antix-bullseye>

there in:

<https://gitlab.com/wachin/mxrepo.com-antix-bullseye/-/tree/main/l-linux-4.19-326-mx21>
