---
description: "Add the vboxsf group to your user to access VirtualBox shared folders from a Linux virtual machine, and learn the Host and Guest concepts."
tags:
  - virtualbox
  - shared folders
  - virtual machine
  - linux
  - vboxsf
alternate: ES/VirtualBox/20180701-carpetas-compartidas-en-virtualbox/acceder-en-maquina-linux
---
# Access "Shared Folders" in a Linux Virtual Machine on VirtualBox

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2018/07/acceder-carpetas-compartidas-en-maquina.html

---

Do you have Linux installed inside VirtualBox and have added a shared folder and configured it, but you cannot access it? Example:  

![](images/image_001.webp)  
**Note:** This must be done with the virtual machine turned off.  

- Video:  

[Watch video on YouTube](https://www.youtube.com/watch?v=hVHNsv389g4)

**IMPORTANT CONCEPTS WHEN USING VIRTUALBOX**  

**Host** = Host (your physical PC, brand Dell, HP, Toshiba, etc. with Windows or Linux)

**Guest** = Guest (the operating system you have or are going to install in VirtualBox with Windows or Linux)

**Three possible scenarios**  
---  

**| **Host  

![](images/image_002.webp)* | Guest  

![](images/image_003.webp)*  
1 | Windows | Linux  
**2** | **Linux** | **Linux**  
**3** | **MAC OS X** | Linux  

|   
[  
](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjtAK7lrnINQlZHkNlHIVwcjtDm8xsd5F0P7JgVweIIl6TLtZzvvtWWOPnsKC8DJaYtoiMfqv0NZPIco_T3yzwuG4kY2A5PdtBuzFMvRgP_iXmblipHbQpWRYBUUvse1qGkRdMwIAiWfbs/s1600/terminal+poner+los+comandos+aqu%25C3%25AD.png) | Cannot access from  
the virtual machine with Linux  
the shared folders  

![](images/image_004.webp)  

**Software used in this tutorial (the situation I am in):**

**Host** = 32-bit Windows 7

**Guest** = 32-bit Lubuntu 16.04  

**Applicable to Guest: Any Linux installed inside the Virtual Machine: Ubuntu, Kubuntu, Gnome Ubuntu, Linux Mint, Deepin Linux, Fedora, Red Hat, Manjaro, etc.**  

**INSTRUCTIONS**

In the following folder, notice which folder I have added in order to share it; I named it "Compartido a Linux":  

![](images/image_005.webp)  

This is how I must configure it:  

![](images/image_006.webp)  

**Note:** If "Make Permanent" does not appear for you, do not worry (it appeared for me because I had it turned on at the time of making the tutorial. The thing is, I had already done those steps and, to save time, I had it turned on; you should turn it off when doing this).  

Pay attention to what the folder will be called in Linux: "Compartido_a_Linux"  

Now I try to open it in the virtual machine and I cannot:  

![](images/image_007.webp)  

Permission denied:  

![](images/image_008.webp)  

the solution is to add the vboxsf group to your user with the following command (_**remember this command is to be run inside the virtual machine**_):  

    sudo usermod -a -G vboxsf username

where you must change "username" to your "user name"; in my case it is like this:  

![](images/image_009.webp)  

you can see what your user name is in the terminal by looking at what is written to the left of the at sign:  

![](images/image_010.webp)  

like this:  

![](images/image_011.webp)  

so for me it is like this, because my user name is like this:  

    sudo usermod -a -G vboxsf wachin

that is all; restart the virtual machine and you will be able to access the shared folders  

**Note:** This tutorial was made on Windows 7 using [ShareX ](https://getsharex.com/)to capture the screen.  

God bless you  

**Design credit for the girl with the laptop explaining Host.-** Original character Salma by Emma Gunnarsson, used with permission:  
<https://www.facebook.com/emma.gunnarsson1/>
