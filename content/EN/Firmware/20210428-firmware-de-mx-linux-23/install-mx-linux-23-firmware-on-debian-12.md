---
description: "How to install the firmware shipped with 32-bit MX Linux 23 XFCE on Debian 12 by adding the MX Linux repository when a driver is missing."
tags:
  - firmware
  - mx linux
  - debian 12
  - drivers
  - synaptic
alternate: ES/Firmware/20210428-firmware-de-mx-linux-23/instalar-en-debian-12
---
# Install the firmware installed in 32-bit MX Linux 23 XFCE on Debian 12 in case you are missing a driver

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/11/firmware-instalado-en-mx-linux-21-de-32.html

---

**Update 2025-07-25:** I explain that I wrote this entry before knowing that on Debian 12, if a driver is missing, you can install it from the MX Linux repositories and it is not necessary to install them all; please understand this when reading it, and below I explain and leave you an entry so you can see what is best to do.

If you use Debian (this tutorial is only for Debian users) and a proprietary driver is missing, I solve it by installing the MX Linux repositories and installing the firmware it uses, and with that the problem is solved. MX Linux includes a set of firmware packages that cover a wide variety of devices, which can help you solve hardware-related problems.  

## Firmware installed by MX Linux 23 as seen in Synaptic  

Once you have added the MX Linux repository, you can proceed to install the necessary firmware packages. These packages include drivers for a wide range of devices, such as graphics cards, wireless network cards, audio drivers and more.

I found the packages in Synaptic on MX Linux 23 XFCE by searching for the word:

firmware

Screenshot part 1

![](images/image_001.webp)

Screenshot part 2

![](images/image_002.webp)

before being able to install them you have to add the MX Linux repository; see the following entry:

**Installing the MX Linux repository on Debian 12, 11, 10 and Linux Operating Systems based on it**  
<https://facilitarelsoftwarelibre.blogspot.com/2023/11/como-anadir-el-repositorio-de-mx-linux-en-basados-en-debian.html>

once you have the repositories installed, I explain that I have made an installation list for the packages that are installed in MX Linux 23, which is this one (but don't do it, below I explain why):

**Installation command:**

    sudo apt install amd64-microcode atmel-firmware \
    	bluez-firmware firmware-amd-graphics firmware-ath9k-htc \
    	firmware-atheros firmware-bnx2 firmware-bnx2x \
    	firmware-brcm80211 firmware-intel-sound firmware-ipw2x00 \
    	firmware-iwlwifi firmware-libertas firmware-linux \
    	firmware-linux-free firmware-linux-nonfree \
    	firmware-misc-nonfree firmware-myricom firmware-netxen \
    	firmware-qlogic firmware-realtek firmware-sof-signed \
    	firmware-zd1211 intel-microcode

of these, the following ones, I put them separately:

    sudo apt install firmware-b43-installer b43-fwcutter \  
        firmware-b43legacy-installer mx-debian-firmware

The command will install a complete collection of firmware that should cover most common devices.  

**The packages as a list**

  * amd64-microcode
  * atmel-firmware
  * bluez-firmware
  * firmware-amd-graphics
  * firmware-ath9k-htc
  * firmware-atheros
  * firmware-bnx2
  * firmware-bnx2x
  * firmware-brcm80211
  * firmware-intel-sound
  * firmware-ipw2x00
  * firmware-iwlwifi
  * firmware-libertas
  * firmware-linux
  * firmware-linux-free
  * firmware-linux-nonfree
  * firmware-misc-nonfree
  * firmware-myricom
  * firmware-netxen
  * firmware-qlogic
  * firmware-realtek
  * firmware-sof-signed
  * firmware-zd1211
  * intel-microcode
  * firmware-b43-installer
  * b43-fwcutter
  * firmware-b43legacy-installer
  * mx-debian-firmware

As I was explaining, don't do it, because I have realized that you can ask ChatGPT which of these firmware packages to install so as not to have to install them all and thus the computer will be faster; see the following entry:

**Speed Up Linux by installing Debian 12 Netinstall CD, and I explain to Mazthertutoriales why the computer is faster**  
<https://facilitarelsoftwarelibre.blogspot.com/2025/07/carta-para-mazthertutoriales-que-ha-instalado-debian-netinstal-cd-y-xq-es-mas-rapido.html>

Also, if you wish, after installing the MX Linux Firmware or some other program, you can disable the repository from Synaptic so that when you update all the packages of your Linux operating system, packages from the Debian Operating System are not updated; this is just in case, I say, because I have read that there is a remote risk that something does not work entirely well since they were not made specifically for Debian but for MX Linux; these instructions are in the tutorial on how to install the MX repos.
