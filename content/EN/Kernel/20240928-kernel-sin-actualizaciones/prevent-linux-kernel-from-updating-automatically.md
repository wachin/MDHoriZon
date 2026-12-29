---
description: "Prevent the Linux kernel from updating automatically with the linux-image and linux-headers packages, and how to uninstall them."
tags:
  - kernel
  - automatic updates
  - grub
  - debian
  - linux-image
alternate: ES/Kernel/20240928-kernel-sin-actualizaciones/evitar-upgrade
---
# How to prevent the Linux kernel from updating automatically

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/08/como-evitar-que-el-kernel-de-linux-se-actualice-automaticamente.html

---

The Linux **kernel** is the heart of the operating system, acting as a bridge between hardware and applications. **Kernel updates** are fundamental for system security and performance. Here are some reasons why it updates automatically :

  1. **Security patches**: Kernel updates include fixes for known vulnerabilities. [Unpatched, these vulnerabilities could be exploited by malicious actors](https://tuxcare.com/es/blog/the-2023-deep-dive-to-linux-kernel-updates/)[1](https://tuxcare.com/es/blog/the-2023-deep-dive-to-linux-kernel-updates/).
  2. **Performance improvements**: Updates can optimize system performance by fixing bugs or improving efficiency.
  3. **Hardware compatibility**: New kernel versions add support for more recent hardware (but some devices such as SD card readers or others on older hardware might stop working)
  4. **Additional functionality**: Updates can introduce new features and improvements to the kernel.

But I use a [custom Kernel](https://facilitarelsoftwarelibre.blogspot.com/search/label/Compilar%20Kernel%20Linux) so it does not suit me to use the system feature that makes packages update automatically. For that there are two packages that do this:

**For 32-bit:**

linux-image-686-pae 

linux-headers-686-pae

<https://packages.debian.org/linux-image-686-pae>

<https://packages.debian.org/linux-headers-686-pae>

**For 64-bit:**

linux-image-amd64 

linux-headers-amd64

<https://packages.debian.org/linux-image-amd64>

<https://packages.debian.org/linux-headers-amd64>

these packages make it so that when a new kernel update is released and you apply all the system updates, the latest kernel version is automatically downloaded and installed, and also made available first in the Grub menu; as for uninstalling them (do not worry, the kernels you already have will not be uninstalled), but it might not suit you to have these packages because on some machine you use Windows and do not want Linux to be put first without your consent — for example, if you installed Linux on a computer but left Windows first so that someone in your family who never uses Linux can use it, and you want it to always stay that way, which will not happen if Linux updates when you apply all the System updates in Linux, so you would have to fix the boot order again with grub-customizer, or if you have some other reason

**To uninstall them**

For 32-bit:

    sudo apt-get remove linux-image-686-pae linux-headers-686-pae

![](images/image_001.webp)  

For 64-bit:

    sudo apt-get remove linux-image-amd64 linux-headers-amd64

I state again that this does not uninstall any Kernel, it only prevents the Kernel from updating automatically when applying updates

God bless you
