---
description: "How to view installed RAM, its modules and the maximum capacity a laptop supports on Linux using lshw and dmidecode."
tags:
  - ram
  - lshw
  - dmidecode
  - hardware
alternate: ES/lshw/20180801-memoria-ram-instalada/capacidad-maxima-en-linux
---
# Information about installed RAM and its maximum capacity on Linux

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2018/08/informacion-de-la-memoria-ram-instalada.html

---

**How much RAM does it have?**  
To find out, let's install the lshw program; type in the terminal:  

    sudo apt-get install lshw lshw-gtk

once installed you can search for the name "lshw-gtk" where all your applications are, because it should appear there, and there you should click on refresh:  

![](images/image_001.webp)  

then double-click on the system memory:  

![](images/image_002.webp)  

and there the system memory appears:  

![](images/image_003.webp)  

as you can see it has two installed memory modules, each one with a speed of 800 MHz, therefore the total speed of the memory is 16 MHz  

**Detailed memory information**  
If you ever want to know what the maximum capacity of your computer's memory is, install the following program (although it could already be installed):  

    sudo apt-get install dmidecode

then put in the terminal like this:

    sudo dmidecode -t 16

and I get this result:  

![](images/image_004.webp)  

As important information, it says there that the maximum capacity I can put in this laptop is 8GB, so since it has two memory modules (Number Of Devices: 2) I could buy two 4 GB modules and replace the two that my Dell Inspiron 1750 Laptop has, and thus increase the memory up to 8GB  

but if you want more details about the memory put in the terminal like this:  

    sudo dmidecode -t 17

and it gives:

![](images/image_005.webp)

**Acknowledgements.-** To my friend Systems Engineer Christian Jacho for giving me the idea for the post and explaining the meanings of the numbers  

God bless you

**REFERENCES:**

How can I see in Lubuntu what RAM modules I have? - Ask Ubuntu

<https://askubuntu.com/questions/448518/how-can-i-see-in-lubuntu-what-ram-modules-i-have>

Linux / Unix: Find Out Maximum RAM Supported By The Server BIOS and Motherboard - nixCraft

<https://www.cyberciti.biz/faq/whatis-maximum-ram-supported-by-linux-server-computer-system/>
