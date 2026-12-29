---
description: "Enable PAE in VirtualBox so you can install the 32-bit version of AV Linux MXE 2020.12.07 Openbox i386."
tags:
  - virtualbox
  - av linux
  - pae
  - 32-bit
  - virtual machine
alternate: ES/VirtualBox/20210301-instalar-av-linux-en-virtualbox/habilitar-pae-32-bits
---
# To install AV Linux MXE 2020.12.07 Openbox i386 (32-bit) in VirtualBox you have to enable PAE

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/03/instalar-mx-linux-32bits-en-virtualbox-con-pae.html

---

This tutorial was made on:

- antiX 19.3 64-bit  
- VirtualBox 6.1.18  

I was trying to install the 32-bit version of AV Linux:

<http://www.bandshed.net/avlinux>

and this appeared:

![](images/image_001.webp)  
---  

what it says there is:

> This kernel requieres the following features not present on the CPU:   
> pae  
> Unable to boot - please use a kernel appropiate for your CPU

and the translation is:

> This kernel requires the following features not present on the CPU:  
> pae  
> Unable to boot - please use a kernel appropriate for your CPU

Force close the Virtual Machine:

![](images/image_002.webp)

and enable PAE in:

System / Processor  

![](images/image_003.webp)

and press play again

![](images/image_004.webp)

and that's it:

![](images/image_005.webp)

God bless you  
