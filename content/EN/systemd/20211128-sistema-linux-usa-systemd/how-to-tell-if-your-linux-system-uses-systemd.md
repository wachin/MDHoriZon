---
description: "How to check whether your Linux uses Systemd as init system and which distributions, such as Ubuntu, MX Linux or antiX, have it available."
tags:
  - systemd
  - systemctl
  - mx linux
  - antix
  - distrowatch
alternate: ES/systemd/20211128-sistema-linux-usa-systemd/como-saberlo
---
# How to tell whether your Linux operating system uses Systemd or not

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/10/como-saber-si-su-sistema-operativo-usa-systemd-o-no.html

---

If you were using Systemd on MX Linux and AV Linux or another Linux, when you type in a terminal:

systemctl

it will return:

![](images/image_001.webp)

if you were NOT using Systemd on MX Linux and AV Linux or another Linux, when you type in a terminal:

systemctl

it will return:

System has not been booted with systemd as init system (PID 1). Can't operate.

Failed to connect to bus: El `host' no está operativo

![](images/image_002.webp)

which means:

The system has not been booted with systemd as init system (PID 1). Can't operate.

Could not connect to the bus: The `host' is not operational

#### Which operating systems use or have Systemd available

When you are going to boot your computer with Linux, you can alternatively see whether the operating system has the option in its Kernel to provide Systemd and other Boot Software. Some Linux distributions like Ubuntu only have Systemd as of this date in 2021; if you are curious, you can go to Distrowatch to see which boot software the different Linux distributions use:

[https://distrowatch.com/](https://draft.blogger.com/#)

example Ubuntu:

![](images/image_003.webp)

down there under Boot Software:

![](images/image_004.webp)

it only uses Systemd, but there are other Linux distributions that have two available:

For example MX Linux

![](images/image_005.webp)

it offers two options: systemd and SysV; we can verify this in the following images of MX Linux beta 2

![](images/image_006.webp)

![](images/image_007.webp)

![](images/image_008.webp)

![](images/image_009.webp)

![](images/image_010.webp)

the Kernel gives me the option to boot with Systemd, and that is what I have done; when I type in the terminal:

systemctl

it returns:

![](images/image_011.webp)

but on the other hand antiX does not have Systemd available:

![](images/image_012.webp)

it only has available: runit and SysV  

### What could damage the availability of two Boot Software options

I tell you that on MX Linux 21 32-bit I was installing Qemu and it broke it and now it only lets me use Systemd. And well, all of that to realize that Qemu, at least here on MX Linux 21 32-bit, does not work; well, it must be because it is in Beta as of this date 2021-10-11 when I write this  
