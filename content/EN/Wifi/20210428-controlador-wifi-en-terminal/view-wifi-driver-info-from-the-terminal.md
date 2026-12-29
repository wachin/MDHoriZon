---
description: "Find the name of the Wi-Fi card and its driver from the Linux terminal with lspci and lsusb, and look up the Broadcom packages in Synaptic."
tags:
  - wifi
  - driver
  - broadcom
  - terminal
  - lspci
alternate: ES/Wifi/20210428-controlador-wifi-en-terminal/comandos-linux
---
# How to view the information of the Wi-Fi wireless controller from the Terminal in Linux

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/11/como-ver-la-informacion-del-wi-fi-desde-una-terminal.html

---

This tutorial was made on MX Linux 21, but the commands should work on other Linux distributions

This would help to know which one to look for to install  

## To find the name of the Wireless Card   

put in the terminal:

    lspci -v | grep Wireless

in my case on my Dell Inspiron 1750 laptop it returns this:

![](images/image_001.webp)

## If your computer has a Wi-Fi USB Adapter

put:

    lsusb -v | grep Wireless

## To find the name of the Driver  

put:

    lspci -nn | grep Network

in my case it returns:

![](images/image_002.webp)

you can copy that text information, for example here I put it:

0c:00.0 Network controller [0280]: Broadcom Inc. and subsidiaries BCM4312 802.11b/g LP-PHY [14e4:4315] (rev 01)  

from that, what is very useful to me is:

Broadcom BCM4312

so if I search in synaptic for the word:  

broadcom

it shows me:

![](images/image_003.webp)

that package:  

b43-fwcutter  

which I already have installed, it says:  

![](images/image_004.webp)

> This package provides a tool for extracting BCM43xx wireless chip  
> firmware from Broadcom's proprietary driver files.  
>   
> It is used by the firmware-b43(legacy)-installer packages as part of  
> the automated process of downloading and installing firmware.

which means:

> This package provides a tool for extracting the BCM43xx wireless chip firmware from Broadcom's proprietary driver files.  
>   
> It is used by the firmware-b43 (legacy) installer packages as part of  
> the automated process of downloading and installing firmware.

and also the other package:

broadcom-sta-dkms

it says:

![](images/image_005.webp)

> **dkms source for the Broadcom STA Wireless driver**  
>    
> Broadcom STA is a binary-only device driver to support the following IEEE  
> 802.11a/b/g/n wireless network cards: BCM4311-, BCM4312-, BCM4313-,  
> BCM4321-, BCM4322-, BCM43142-, BCM43224-, BCM43225-, BCM43227-, BCM43228-,  
> BCM4331-, BCM4360-, and BCM4352-based hardware.  
>   
> This package provides the source code for the wl kernel modules and makes use  
> of the DKMS build utility to install them for the running kernel. The  
> alternative package broadcom-sta-source can be used instead in case of build  
> problems.  
>   
> The wireless-tools package is also required in order to make use of these  
> modules. Kernel source or headers are required to compile these modules.

which translated is:

> **dkms source for the Broadcom STA Wireless driver**  
>    
> Broadcom STA is a binary-only device driver to support the following IEEE  
> 802.11a/b/g/n wireless network cards: BCM4311-, BCM4312-, BCM4313-,  
> BCM4321-, BCM4322-, BCM43142-, BCM43224-, BCM43225-, BCM43227-, BCM43228-,  
> BCM4331-, BCM4360-, and BCM4352-based hardware.  
>   
> This package provides the source code for the wl kernel modules and makes use  
> of the DKMS build utility to install them for the running kernel. The  
> alternative package broadcom-sta-source can be used instead in case of build  
> problems.  
>   
> The wireless-tools package is also required in order to make use of these  
> modules. Kernel source or headers are required to compile these modules.

and as you can see, there is the driver I need:

![](images/image_006.webp)

**Note:** Although it is true that in MX Linux 21 those packages are already installed and Wi-Fi works, this research could be useful for other Linux distributions, for example Debian Gnome or another version where the Wi-Fi of some Laptop or PC may not work

**REFERENCE:**

**How to Install MacBook Pro Wifi Driver on MX Linux • Installing • tutorialforlinux.com**  
<https://tutorialforlinux.com/2020/10/17/how-to-install-macbook-pro-wifi-driver-on-mx-linux/2/>  
