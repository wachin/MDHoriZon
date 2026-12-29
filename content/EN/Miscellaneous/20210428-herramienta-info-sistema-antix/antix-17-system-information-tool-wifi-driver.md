---
description: "Use the antiX 17 system information tool to see network devices and find the Broadcom Wi-Fi driver with b43-fwcutter and broadcom-sta-dkms."
tags:
  - antix
  - system information
  - wifi
  - broadcom
  - drivers
alternate: ES/Varios/20210428-herramienta-info-sistema-antix/wifi-y-driver
---
# In antiX 17 there is a very complete system information tool (for example, see the Wi-Fi one and find the driver)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/11/en-antix-17-hay-una-herramienta-de-informacion-del-sistema.html

---

**Note:** This tutorial is only for antiX   

I have antiX 17 installed on my Dell Inspiron 1750 laptop 

Go   

in the "**Control Center** ":  

![](images/image_001.webp)  

and there in "**Hardware** " and **"System Information"**  

![](images/image_002.webp)  

and for example there see the Network information:  

![](images/image_003.webp)  

and in my case it says like this:  

![](images/image_004.webp)  

that text information can be copied, for example here I put it:  

>   
>  Network: **Device-1**: Marvell 88E8040 PCI-E Fast Ethernet driver: sky2   
>  IF: eth0 state: up speed: 100 Mbps duplex: full mac: <filter>   
>  **Device-2**: Broadcom Limited BCM4312 802.11b/g LP-PHY driver: wl   
>  IF: wlan0 state: down mac: <filter>

There in the Network section there are two network card devices on this Dell Inspiron 1750 laptop and they are described as Device-1 and Device-2. To understand what the information they give means, it is necessary to know the following  

[Ethernet](https://www.ionos.es/digitalguide/servidores/know-how/ethernet-ieee-8023/) = wired Internet  
[Wlan](https://definicion.de/wlan/) = wireless Internet  

If I wanted to know which is the Wi-Fi controller, it is the second one, in my case it is the one that says Broadcom, so if I search in synaptic for the word:  

broadcom

it appears:

![](images/image_005.webp)

that package:  

b43-fwcutter  

which I already have installed, says:  

![](images/image_006.webp)

> This package provides a tool for extracting BCM43xx wireless chip  
> firmware from Broadcom's proprietary driver files.  
>   
> It is used by the firmware-b43(legacy)-installer packages as part of  
> the automated process of downloading and installing firmware.

which means:

> This package provides a tool for extracting the BCM43xx wireless chip firmware from Broadcom's proprietary driver files.  
>   
> It is used by the firmware-b43(legacy)-installer packages as part of  
> the automated process of downloading and installing firmware.

and also the other package:

broadcom-sta-dkms

says:

![](images/image_007.webp)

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

![](images/image_008.webp)
