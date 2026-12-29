---
description: "How to boot an ISO or Live DVD from the hard drive on Ubuntu using grml-rescueboot and update-grub."
tags:
  - grub
  - booting
  - iso
  - live dvd
  - ubuntu
alternate: ES/GRUB/20180901-iso-de-disco-duro/botear-en-ubuntu
---
# How to Boot an ISO (e.g. a Live DVD) from the Hard Drive on Ubuntu

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2018/09/como-botear-una-iso-ejem-live-dvd-desde.html

---

**Requirements:**  
-You must have a Linux such as Ubuntu, Debian, Linux Mint, Deepin Linux installed  

**Steps:**  
**1.-** Install the following program in a terminal:  

    sudo apt install grml-rescueboot

**2.-** Now manually move or copy the ISO you want to use; you must move it to the following directory:  

/boot/grml/  

for this you can use whichever file manager you use, but launching it from the terminal as root. I will now give you these examples, choose one of those you use:  

sudo nautilus  

sudo thunar  

sudo nemo  

sudo dolphin  

**Note:** Be careful when moving the files; be careful not to delete a system folder and damage your operating system  

**3.-** Update grub:  

    sudo update-grub

Note: Repeat steps 2 and 3 when necessary. Do not forget to delete obsolete ISOs  

**Steps seen in:**  

How do I boot an ISO file from my drive using grub2 on UEFI machines? - Ask Ubuntu  
<https://askubuntu.com/questions/1025656/how-do-i-boot-an-iso-file-from-my-drive-using-grub2-on-uefi-machines>  

![](images/image_001.webp)  
