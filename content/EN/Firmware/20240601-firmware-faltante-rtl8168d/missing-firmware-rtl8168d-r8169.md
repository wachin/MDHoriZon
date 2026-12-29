---
description: "Fix the possible missing firmware rtl8168d-1.fw message for the r8169 module on Debian 12 by installing the r8169 package from synaptic."
tags:
  - firmware
  - r8169
  - rtl8168d
  - debian 12
  - synaptic
alternate: ES/Firmware/20240601-firmware-faltante-rtl8168d/modulo-r8169
---
# Possible missing firmware /lib/firmware/rtl_nic/rtl8168d-1.fw for module r8169

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/06/Possible-missing-firmware-libfirmwarertlnicrtl8168d-1.fw-for-module-r8169.html

---

I have installed Debian 12 from the NetInstall CD:

<https://www.debian.org/CD/netinst/>

on a Pendrive on a desktop computer and everything was fine, I installed it on a computer I have, but then another day I put it in another computer to boot it from there and I started compiling a Real Time Kernel:

**How to compile the Linux Real Time kernel 5.10 for MX Linux 23**  
<https://facilitarelsoftwarelibre.blogspot.com/2024/06/como-compilar-el-kernel-linux-real-time-para-mx-linux-23.html>

and after compiling it and creating the deb and installing it, this message appears:

Possible missing firmware /lib/firmware/rtl_nic/rtl8168d-1.fw for module r8169

![](images/image_001.webp)

this means that since I am booting the Pendrive as my portable Debian 12 Linux from another computer where it was not installed, it doesn't have a driver for this computer. Well, let me clarify that this only happens because in the Debian NetInstall CD I did not install any window manager, neither Debian's, nor Gnome, nor KDE, nothing, only so that it works from the command line, as if it were a server without a graphical interface, and that is why only the drivers for the computer on which I installed it were installed. Well, I search in synaptic for the name:

r8169

and I find:

![](images/image_002.webp)

and I install it, and it tells me that it needs to install dkms along with a part of a kernel and others, and I tell it yes
