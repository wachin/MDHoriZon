---
description: "How to compile the RealTek RTS5229 card reader driver for Linux Kernel 5.3 up to 5.10.0-9, with steps for MX Linux 21 and Grub-Customizer."
tags:
  - realtek
  - rts5229
  - linux kernel
  - card reader
  - dkms
alternate: ES/Realtek/20211101-driver-realtek-rts5229-kernel-53/compilar-hasta-510
---
# Compiling the RealTek RTS5229 Card Reader Driver (example for a Dell Inspiron 1750 Laptop) for Linux Kernel 5.3 up to 5.10.0-9

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/11/compilando-el-driver-lector-de-tarjetas-RealTeck-RTS5229-para-Kernel-5.3.html

---

I have a Dell Inspiron 1750 Laptop and I have installed MX Linux 21 which comes with Kernel 5.10 as of this date **2021**:

    uname -r

it gives me:

5.10.0-9

## BEFORE CONTINUING

I explain to whoever is reading this that in order to install the driver I have made a fork or branch of Zibri's repository:

<https://github.com/Zibri/Realtek-rts5229-linux-driver>

which you can check at:

<https://www.virustotal.com/>

it gives me as a result:

![](images/image_001.webp)

which by the way we must understand: we are looking for viruses on Linux and there are antivirus programs that do not dedicate themselves to that; I say this because in the search I do not find, for example, Avast

And I see in the results well-known antivirus programs such as:

ESET

Kaspersky

![](images/image_002.webp)

personally I trust those antivirus programs and I reach the personal conclusion that it is a false positive from Antiy-AVL. Please, reader, understand this: do not go marking this Blogger entry on Google with some virus warning; if it were so, better not read this entry. I am not responsible for that code; the only thing I have done is fix it so that it works on the Kernel I am using.

I also tell you that there are laptops from different manufacturers that use RealTek hardware for their card readers; if any of you need to install this driver on your computer, you can try it to see if it works. Also, if you do not find it (if this RealTek RTS5229 Driver is not the one), search in English for your laptop's driver because in Spanish there are few results, example: _"hp laptop modelo tal driver card reader linux"_

## REQUIREMENTS

- A Linux that has Kernel 5.10.0-9 or later, but I do not know until when it will work  
- Install git   

    sudo apt install git dkms

In MX Linux 21, in XFCE's xfce4-terminal, the following four lines accept being copied all at once and pasted there, but I do not know if that can be done in all terminals; otherwise, you can copy them one by one and execute each line:

    git clone https://github.com/Zibri/Realtek-rts5229-linux-driver  
    sudo mkdir /usr/src/rts5229-1.07  
    sudo cp Realtek-rts5229-linux-driver/* /usr/src/rts5229-1.07  
    cd /usr/src/rts5229-1.07

Explanation of each of these commands:

  1. **`git clone https://github.com/Zibri/Realtek-rts5229-linux-driver`**:

  * This command uses `git` to clone a repository from GitHub.
  * The specified URL (`https://github.com/Zibri/Realtek-rts5229-linux-driver`) is the address of the repository you want to clone.
  * The command will download all the content of the repository into a local directory called `Realtek-rts5229-linux-driver`.

  2. **`sudo mkdir /usr/src/rts5229-1.07`**:

  * `sudo` is a command that allows executing commands with superuser or administrator privileges.
  * `mkdir` is the command that creates a new directory.
  * `/usr/src/rts5229-1.07` is the path and name of the new directory that will be created.
  * This command creates a new directory in `/usr/src` called `rts5229-1.07`.

  3. **`sudo cp Realtek-rts5229-linux-driver/* /usr/src/rts5229-1.07`**:

  * `sudo` allows executing the command with superuser privileges.
  * `cp` is the command that copies files and directories.
  * `Realtek-rts5229-linux-driver/*` specifies all the files in the `Realtek-rts5229-linux-driver` directory (the directory cloned in the first step).
  * `/usr/src/rts5229-1.07` is the destination where these files will be copied.
  * This command copies all the files from the cloned repository to the new directory created in `/usr/src`.

  4. **`cd /usr/src/rts5229-1.07`**:

  * `cd` is the command that changes the current working directory.
  * `/usr/src/rts5229-1.07` is the directory you want to change to.
  * This command moves you to the directory `/usr/src/rts5229-1.07`

In summary, these commands clone a GitHub repository, create a new directory in `/usr/src`, copy the files of the cloned repository to that new directory and then change the working directory to that new directory where we are going to put the following

Then put the following:

    sudo su

Now put the following one by one:

    dkms install -m rts5229 -v 1.07  
    make  
    make install  
    depmod 

Then you must:

**Restart**

## Use the installed Kernel and Driver

This Driver that we have installed will be installed only in the Kernel you are using. To find out which kernel you are using, put:

    uname -r

it appears to me like this:

![](images/image_003.webp)

Note down the Kernel you are using. If later they send you some Kernel update and you install it, or it gets installed when updating the system, you will have to do this whole procedure again to install the Driver on the new Kernel

But if you wish, you can choose the previous Kernel:   

## Choose a previous kernel when turning on the computer

It is also possible that if a new kernel has been sent and installed, you can choose the previous one (the one in which you installed the driver) when starting the computer by choosing the advanced option, for example in MX Linux 19.3 when starting the computer by default it appears:

![](images/image_004.webp)

**Note:** In these images I have two types of Linux and Windows installed on my computer.  

when clicking on advanced:

![](images/image_005.webp)

you can choose the previous one or the previously installed ones:

![](images/image_006.webp)

one of them can be the previous one in which your card reader worked well, for example choosing a previous version of the installed kernel:

![](images/image_007.webp)

## Using Grub-Customizer to use a previous Kernel

If you wish, you can use Grub-Customizer so you do not have to choose the kernel manually every time you start the computer. In 2021 Linux distributions, Grub-customizer should be available in the repositories, but if not, if it is Ubuntu and derivatives, it can be installed from a PPA (a while ago I made a tutorial on how to do [that](https://facilitarelsoftwarelibre.blogspot.com/2018/10/instalar-grub-customizer-en-ubuntu-1604.html). But also by searching Google you will find how to install it). 

Well, once installed, you open it and there you select the Kernel you want to use, for example in MX Linux 21 it looks like this:

![](images/image_008.webp)

but:

![](images/image_009.webp)

you can move a kernel up (after selecting it) by clicking several times on the up button:

![](images/image_010.webp)

and save the changes:

![](images/image_011.webp)

and wait until the configuration is updated  

when restarting it will appear like this (and just press enter or wait and it will boot with that Kernel we have chosen):

![](images/image_012.webp)

the only difficulty is that when another Kernel is installed in the future everything will get out of order and you will have to open grub-customizer again and order it again as you want it to appear

## **REFERENCES**  

The solution for Kernel 5.3 seen in:  

Announcement of SUBDIRS removal after kernel 5.3 · Issue #187 · MEN-Mikro-Elektronik/13MD05-90  
<https://github.com/MEN-Mikro-Elektronik/13MD05-90/issues/187>

Following the previous steps from there. It did not work, and this error appeared to me:

![](images/image_013.webp)

and investigating I found the solution in:

**Announcement of SUBDIRS removal after kernel 5.3 · Issue #187 · MEN-Mikro-Elektronik/13MD05-90**  
<https://github.com/MEN-Mikro-Elektronik/13MD05-90/issues/187>

down there it sends me to:

<https://github.com/MEN-Mikro-Elektronik/13MD05-90/commit/0ae7b7ebb32a74e3c2673e5fdd87c192de3adf55>  

![](images/image_014.webp)

and that is what I did and I added it to a Fork I made:

**wachin/Realtek-rts5229-linux-driver: Realtek card reader driver for kernel >5.3.x (ubuntu >20.04.x, Debian 11 like MX Linux >21, have broken driver and all kernels from 5.3)**  
<https://github.com/wachin/Realtek-rts5229-linux-driver>   

and there it already works when running make:  

![](images/image_015.webp)

and it continues to the end:

![](images/image_016.webp)

2024-07-22 the latest solution to the problem I get when trying to install it on MX Linux 21 with Kernel 5.10.0-22, I am reviewing it from:

**rts5227-dkms driver fails to build module on 5.16 kernel**  
<https://bbs.archlinux.org/viewtopic.php?id=273422>  

<https://bbs.archlinux.org/viewtopic.php?pid=2017456#p2017456>

![](images/image_017.webp)

https://aur.archlinux.org/packages/rts5227-dkms

God bless you
