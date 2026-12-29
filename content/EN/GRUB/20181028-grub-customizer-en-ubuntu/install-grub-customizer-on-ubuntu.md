---
description: "How to install Grub Customizer on Ubuntu 16.04 and 18.04 from its PPA and use it to change the boot order of kernels and Windows."
tags:
  - grub
  - grub customizer
  - ubuntu 16.04
  - boot manager
alternate: ES/GRUB/20181028-grub-customizer-en-ubuntu/instalar-con-ppa
---
# Install Grub Customizer on Ubuntu 16.04, 18.04

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2018/10/instalar-grub-customizer-en-ubuntu-1604.html

---

install by entering these three commands in the terminal one by one:  

    sudo add-apt-repository ppa:danielrichter2007/grub-customizer
    sudo apt-get update
    sudo apt-get install grub-customizer

once installed, look for "Grub Customizer" among your applications and open it; in my case, with Xubuntu 16.04 it is in:  

![](images/image_001.webp)  
it will ask you for your password, enter it  

you can see an example of how to use Grub Customizer here:  

**Install and Configure JACK Audio Connection Kit on Linux (Ubuntu, Linux Mint, Debian, etc)**  
<https://facilitarelsoftwarelibre.blogspot.com/2018/05/instalar-y-configurar-jack-audio.html>  

here I include a section from that post that is an example of how to use Grub-Customizer to move the order of a Kernel. Likewise, for example, you will be able to move the order of Windows and put it first, for example

**STEPS:**  
Grub-Customizer will ask you for your password, enter it. Here in this example I am choosing a low-latency kernel that I had installed following the steps in the tutorial link above. See this image:  

![](images/image_002.webp)  

in that example I click on the low-latency kernel (check mark) and, with the up arrows, move it up and put it first, and save it (it will update) and restart your computer  

![](images/image_003.webp)  
---  
Gif.- If it does not display, open it in a new tab.  
When restarting, it now appears like this in the Grub:  

**Low Latency Kernel added to the start of Grub**  
![](images/image_004.webp)  

Likewise, you could for example set the boot order for Windows 7 as in this example and make it come first
