---
description: "Disable the GRUB splash screen with Grub Customizer so you see only the Kernel and the boot text when starting the computer."
tags:
  - grub
  - grub customizer
  - splash screen
  - kernel
  - xubuntu
alternate: ES/GRUB/20190101-quitar-pantalla-de-inicio/ver-kernel-y-arranque
---
# How do I disable the splash screen and show only the Kernel and the boot text?

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/01/como-deshabilito-la-pantalla-de-inicio.html

---

**Install Grub Customizer**  

To install it, enter these three commands one by one in the terminal:  

    sudo add-apt-repository ppa:danielrichter2007/grub-customizer
    sudo apt-get update
    sudo apt-get install grub-customizer

once installed, look for "Grub Customizer" among your applications and open it; in my case, on Xubuntu 16.04 it is at:  

![](images/image_001.webp)  
it will ask you to enter your password, so enter it. You have to click on the tab: "General settings"  

![](images/image_002.webp)  

There you have to delete the following line:  

![](images/image_003.webp)  

It should look like this:  

![](images/image_004.webp)  
and you have to save, close and then restart  
