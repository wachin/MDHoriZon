---
description: "Check with lsmod and modinfo whether VirtualBox Guest Additions is installed in your Linux virtual machine (Ubuntu, Debian, Linux Mint, antiX)."
tags:
  - virtualbox
  - guest additions
  - virtual machine
  - antix
  - linux
alternate: ES/VirtualBox/20181001-guest-additions-en-virtualbox/saber-si-esta-instalado
---
# How to know if VirtualBox Guest Additions is installed in a Linux virtual machine (Ubuntu, Debian, Linux Mint, antiX, others)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2018/10/como-saber-si-virtualbox-guest.html

---

I installed in VirtualBox a Linux operating system called antiX, which is based on Debian and is very lightweight, and I installed Guest Additions following this[ ](https://facilitarelsoftwarelibre.blogspot.com/2018/06/instalar-guest-addition-en-virtualbox.html)tutorial:  

**Install Guest Addition in a Virtual Machine with Linux on VirtualBox to see the screen properly**  
<https://facilitarelsoftwarelibre.blogspot.com/2018/06/instalar-guest-addition-en-virtualbox.html>  

and I wanted to know whether they are working.

IMPORTANT CONCEPTS IN THE USE OF VIRTUALBOX

Host = Host (Your physical PC, brand Dell, HP, Toshiba, etc. with Windows or Linux or MAC OS X)

Guest = Guest (The operating system that you have or are going to install in VirtualBox with Windows or Linux)

**Three possible scenarios**  
---  

**| **Host  

![](images/image_001.webp)* | Guest  

![](images/image_002.webp)*  
1 | Windows | Linux  
**2** | **Linux** | **Linux**  
**3** | **MAC OS X** | **Linux**  

|   
[  
](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjtAK7lrnINQlZHkNlHIVwcjtDm8xsd5F0P7JgVweIIl6TLtZzvvtWWOPnsKC8DJaYtoiMfqv0NZPIco_T3yzwuG4kY2A5PdtBuzFMvRgP_iXmblipHbQpWRYBUUvse1qGkRdMwIAiWfbs/s1600/terminal+poner+los+comandos+aqu%25C3%25AD.png) | I want to know whether Guest Additions is installed or not  

![](images/image_003.webp)  

**INSTRUCTIONS:**  
To know if it is installed, type in the terminal:  

    lsmod | grep -i vbox

**[Help with the pipe symbol](https://facilitarelsoftwarelibre.blogspot.com/2018/01/como-insertar-caracteres-ascii.html) | .-** This symbol is typed with the keyboard shortcut:

Ctrl + Shift + u + 7C

**BEFORE**  
Before having Guest Additions installed in Ubuntu Studio 16.04, it returns three lines of information to me:  

![](images/image_004.webp)  

**AFTER**  
After having Guest Additions installed  

![](images/image_005.webp)  

with this I know that it is installed.  

You can also type the following command, which gives other information:  

    modinfo vboxguest

there it says the description:

![](images/image_006.webp)

God bless you  

**SOURCE:**  

**[SOLVED] how to check version of virtualbox guest additions currently installed in guest syste**  
<https://www.linuxquestions.org/questions/linux-virtualization-and-cloud-90/how-to-check-version-of-virtualbox-guest-additions-currently-installed-in-guest-syste-946053/>  

God bless you  

**Info about the design of the girl with the laptop explaining Host.-** Original character Salma by Emma Gunnarsson, used with permission:  
<https://www.facebook.com/emma.gunnarsson1/>
