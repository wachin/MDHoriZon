---
description: "Steps to compile the AV Linux real-time kernel on MX Linux 21 (32-bit and 64-bit), including exFAT support, dependencies and Grub setup."
tags:
  - av-linux
  - mx-linux
  - kernel
  - real-time kernel
  - exfat
alternate: ES/AV-Linux/20220328-kernel-av-linux-mx-21/compilar-32-64-bits
---
# Compiling the AV Linux kernel in MX Linux 21 (32-bit and 64-bit)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2022/04/compilando-kernel-de-av-linux-en-mx.html

---

**Warning:** Do not compile the kernel on a laptop; laptops are not made for this kind of rough work, because it will run for many hours and could break down; only use a desktop computer with good specs, and preferably have its thermal paste replaced if it has not been done for years.

**Important requirement:**

You need 40 GB of free disk space

**Successfully compiled**

I was able to compile the following kernel correctly**:**

<https://github.com/wachin/linux-avl/releases/tag/v5.6.10-rt5-avl1>

this one has not frozen on me:

![](images/image_001.webp)

to install them, save them in some folder, open a terminal there and put:

    sudo dpkg -i *.deb

After it is installed, restart the computer and enter GRUB with that kernel, looking for it in the advanced kernel settings

I am testing it and so far it works well for me; the following are the steps I followed to compile it:

This AV Linux kernel works very well at low latencies and does not give me xruns (noise when recording under the conditions I use it in); for me it is better than the Ubuntu Studio kernel, and you can read the following post about this:

**xruns in Ubuntu Studio 18.04 with qjackctl at a 44100 sample rate, 128 frames per period for stereo mix**  
<https://facilitarelsoftwarelibre.blogspot.com/2022/04/xruns-en-ubuntustudio-con-qjackctl-a-44100-y-freq-muestreo-a-128-cuadros-por-periodo.html>

**Note:** As of 2022 I learned that a problem was found in Linux kernels from versions 5.10-rc1 to 5.14.15, and that is why development of the original AV Linux kernel developed by Trulan has been discontinued due to the difficulty of maintenance; you can read about it here:

**The AV Linux Kernel Repository has been discontinued (due to a vulnerability found and maintenance difficulties)**  
<https://facilitarelsoftwarelibre.blogspot.com/2022/04/se-ha-descontinuado-el-repositorio-del-kernel-de-avlinux.html>  

## What is the reason for compiling the AV Linux kernel?

For me it is because there is no 32-bit version and that kernel is very good at working at low latencies since it does not give me xruns (it does not produce noise at very low latencies), so these are the steps I followed, and they could be useful for you to compile it on some other Debian- or Ubuntu-based operating system and use it to see how it goes

**Note:** It can also be compiled in 64-bit.

## When you are going to compile the kernel, boot into the original kernel of the operating system

I write this heading because it may be possible that you have already compiled some kernel and are using it, or are using another one from somewhere else, but no: you must always use the kernel that came with your operating system. If you have not installed any kernel from somewhere else in your Linux operating system, skip this.  

## Dependencies

Now then, let's continue; we must install the following dependencies to be able to compile it:  

    sudo apt-get install gcc build-essential libncurses5-dev fakeroot wget xz-utils flex bison libssl-dev autoconf automake cmake dwarves openssl libelf-dev libudev-dev libpci-dev libiberty-dev bc python3-sphinx lzop lzma lzma-dev libmpc-dev u-boot-tools gettext

## Which Real-Time (RT) kernel source code to download?

As prior background for finding the source code at the GitHub address where the AV Linux Real Time kernel source codes are, we should know that the words kernel-rt and preempt-rt mean the same thing; we can read it in a Red Hat post:

**Working with the real-time kernel for Red Hat Enterprise Linux | Enable Sysadmin**  
<https://www.redhat.com/sysadmin/real-time-kernel>

![](images/image_002.webp)

which, translated, reads:

> A real-time kernel is not necessarily superior or better than a standard kernel. Instead, it meets different business or system requirements. It is an optimized kernel designed to maintain low latency, consistent response time, and determinism. For comparison, a standard RHEL kernel focuses on performance-oriented operations and fair scheduling of tasks. The real-time kernel is also known as kernel-rt or preempt-rt.  
>   
> The simplest way to identify a real-time kernel is to run the uname -r command in the terminal and then look for the keyword rt in the kernel version. If rt is missing, then the system uses the standard kernel.  
>   
> The following output is an example:  
>   
> #uname -r  
> 3.10.0-1127.10.1.rt56.1106.el7  
> 

### Download

Download the source code from (there, look for any of the many versions we want to install):  

<https://github.com/musical-chairs/linux/tags>

![](images/image_003.webp)

In this tutorial I used the following source code v5.0.21-rt16-avl4, which I compiled on MX Linux 19 (which is based on Debian 10 Buster):

<https://github.com/musical-chairs/linux/releases/tag/v5.0.21-rt16-avl4>

![](images/image_004.webp)

and I downloaded the MX Linux 19 version from:  

<https://sourceforge.net/projects/mx-linux/files/Old/>

and the exact MX Linux 19.4 version I downloaded came with kernel 4.19, so I think the kernel version to compile should be one as close as possible to that one for this operating system version; it could also be:

![](images/image_005.webp)

**Note:** I have also compiled the AV Linux kernel version v4.16.12-rt5-avl1 with these same instructions:  

<https://github.com/musical-chairs/linux/releases/tag/v4.16.12-rt5-avl1>

![](images/image_006.webp)

after downloading it, you have to extract it:

![](images/image_007.webp)

and open a terminal inside the source code  

**Note:** I have compiled several of those kernels and a couple of them did not have support for exFAT partitions (and I use two partitions like that), but the kernels indicated here do have support for exFAT.

### Add the Maintainer or Responsible Person's name to your System so it compiles with that name (Optional)

This is completely optional; it is not necessary to compile the kernel

To do this, put the following in a terminal (with Gedit or another editor installed, but you must change the name in the terminal):

    gedit ~/.bashrc 

there you must go to the bottom and, with Enter, make a space::

![](images/image_008.webp)

and there you must put the following:

DEBEMAIL="your.email.address@example.org"  
DEBFULLNAME="Firstname Lastname"  
export DEBEMAIL DEBFULLNAME

and change them to your data; for me it looks like this:   

![](images/image_009.webp)

now I close Gedit and restart the computer. With this, once the kernel is installed, when you check it in Synaptic your name and email will appear there.  

### Copy the AV Linux Kernel configuration to our Build  

To do the following you must be located in a terminal in the place where the source code of the extracted kernel folder is. We need to put the .config file from the AV Linux operating system, and for this I have copied important files from AV Linux and created a repository on Github, and one of them is the [kernel configuration file](https://github.com/wachin/AV-Linux-archivos-importantes/tree/master/AVL-MXE-2021.05.22-xfce4-openbox-i386.iso/usr/src/linux-headers-5.9.1-rt19avl1). Put the following in the terminal:   

    wget -c https://github.com/wachin/AV-Linux-archivos-importantes/raw/master/AVL-MXE-2021.05.22-xfce4-openbox-i386.iso/usr/src/linux-headers-5.9.1-rt19avl1/.config

here is an image:

![](images/image_010.webp)

and if we enable showing hidden files, for example in Thunar with Ctrl + H, we now see the file:

![](images/image_011.webp)

now put the following right there:   

    make menuconfig

it appears like this:  

![](images/image_012.webp)

**Explanation of the help.-** There it says in English:

> Arrow keys navigate the menu. <Enter> selects submenus ---> (or empty submenus ----).   
> Highlighted letters are hotkeys. Pressing <Y> includes, <N> excludes, <M> modularizes features.  
> Press <Esc><Esc> to exit, <?> for Help, </> for Search. Legend: [*] built-in [ ] excluded  
> <M> module < > module capable

Whose translation **means**:

> The arrow keys are used to navigate the menu. <Enter> selects submenus ---> (or empty submenus ----).  
> The highlighted letters are hotkeys. Pressing <Y> includes, <N> excludes, <M> modularizes features.  
> Press <Esc><Esc> to exit, <?> for Help, </> for Search. Legend: [*] built-in [ ] excluded  
> <M> module < > module capable

**Note:** One of the important things it says is that to enter an option that has sub-options you press Enter, and to exit you press Esc twice.  

The advice I give you is not to use the "Space" key, because that one is for changing the options, and you could accidentally change something in the kernel and then not know what changed. Unless you know what you were doing.  

## Verify the Kernel configurations  

Let's verify that everything is correct, since we will have loaded the AV Linux kernel configuration:  

**Verify the Real Time configurations**

You should check whether the following are marked to turn it into a Real Time kernel:

    # Enabled CCONFIG_NO_HZ_IDLE
     -> General setup
      -> Timers subsystem
       -> Timer tick handling (Full dynticks system (tickless))
        (X) Idle dynticks system (tickless idle)

    # Enabled CONFIG_HIGH_RES_TIMERS
     -> General setup
      -> Timers subsystem
       [*] High Resolution Timer Support

    # Enabled CONFIG_PREEMPT_RT
     -> General setup  -> Preemption Model (Fully Preemptible Kernel (Real-Time))
       (X) Fully Preemptible Kernel (Real-Time) o (depende de la versión del Kernel):  # Enabled CONFIG_PREEMPT_RT
     -> Processor type and features
      -> Preemption Model (Fully Preemptible Kernel (Real-Time))
       (X) Fully Preemptible Kernel (Real-Time)  # Enabled CONFIG_HZ_1000 
     -> Processor type and features
      -> Timer frequency (1000 HZ)
       (X) 1000 HZ

    # Enabled CPU_FREQ_DEFAULT_GOV_PERFORMANCE
     ->  Power management and ACPI options
      -> CPU Frequency scaling
        -> Default CPUFreq governor
         (X) performance

To make it easier to understand what is being done, I include some screenshots:

Verifying 

# Enabled CCONFIG_NO_HZ_IDLE   

![](images/image_013.webp)

Verifying 

# Enabled CONFIG_PREEMPT_RT

this option is one of the most important ones; as you can see in this kernel 5.0.10 to which the screenshot belongs, the option "Full Preemptible Kernel (RT)" is available but is not marked, so you have to mark it with the space bar key:

![](images/image_014.webp)

likewise you must verify the others. If any of them is not correct, there you should use the Space key to mark it; once the Space key is pressed it will automatically go to the previous option, but you can enter again to verify, and to exit you have to press Esc twice.  

About these configurations I provide the following information:

Configuration in .config| Description  
---|---
[CONFIG_NO_HZ_IDLE](https://cateee.net/lkddb/web-lkddb/NO_HZ_IDLE.html)| This option enables a signal-free idle system: timer interrupts will only be activated as needed when the system is idle. This is usually interesting for power saving.  
[CONFIG_HIGH_RES_TIMERS](https://cateee.net/lkddb/web-lkddb/HIGH_RES_TIMERS.html)| This option enables support for the high-resolution timer. If your hardware does not support it, this option only increases the kernel image size.  
[CONFIG_PREEMPT_RT](https://rt.wiki.kernel.org/index.php/CONFIG_PREEMPT_RT_Patch)| The [CONFIG_PREEMPT_RT](http://www.kernel.org/pub/linux/kernel/projects/rt/) patch set is maintained by a small group of core developers headed by Ingo Molnar. This patch allows almost the entire kernel to be preempted, with the exception of a few very small code regions ("raw_spinlock critical regions"). This is done by replacing most of the kernel's spinlocks with mutexes that support [priority inheritance](https://rt.wiki.kernel.org/index.php/Priority_inheritance), as well as moving all interrupts and softirqs to kernel threads.  

You can find a detailed [RT_PREEMPT_HOWTO](https://rt.wiki.kernel.org/index.php/RT_PREEMPT_HOWTO) on this page.  

Paul McKenney has written a good [overview of CONFIG_PREEMPT_RT](http://lwn.net/Articles/146861/) that is a good introduction to the changes introduced in the kernel by the CONFIG_PREEMPT_RT patch.  

[Here](http://osadl.org/RT) you can find an overview of the various components of the CONFIG_PREEMPT_RT patch and their merge status into the mainline kernel.  
[CONFIG_HZ_1000](https://cateee.net/lkddb/web-lkddb/HZ_1000.html)| 1000 Hz is the preferred option for desktop systems and other systems that require fast interactive responses to events.  
[CPU_FREQ_DEFAULT_GOV_PERFORMANCE](https://www.linuxtopia.org/online_books/linux_kernel/kernel_configuration/re168.html)| This statically sets the frequency to the highest frequency supported by the CPU  

**Note:** Some of these options may not appear in some kernel versions, or may not appear with the same name.

## **Verify exFAT support, and add it if it does not have it**  

We can verify whether or not it has support for the exFAT file system, which in my case I use partitions with that format to share files between Windows and Linux since I have dual boot   

As an example, in the following kernel:

**v4.16.12-rt5-avl1**  
<https://github.com/musical-chairs/linux/releases/tag/v4.16.12-rt5-avl1>

Let's verify like this (the steps to get here are indicated above); we press Enter on:

File systems

![](images/image_015.webp)

and we search quite far down; it should say:

DOS/FAT/EXFAT/NT Filesystems

but it does not say that; instead it says:

DOS/FAT/NT Filesystems

![](images/image_016.webp)

in this case that kernel does not have support for exFAT

This can also be seen when extracting the contents:

![](images/image_017.webp)

and looking in the folder:

fs

which means file system, and there look for the folder:

exfat

which in this case is not there:

![](images/image_018.webp)

**Kernels that also do not have exFAT support:**

The following:

**v5.0.10-rt7avl2**

<https://github.com/musical-chairs/linux/releases/tag/v5.0.10-rt7avl2>

**v5.0.10-rt7avl2**

<https://github.com/musical-chairs/linux/releases/tag/v5.0.10-rt7avl2>

**v5.0.19-rt11-avl2**

<https://github.com/musical-chairs/linux/releases/tag/v5.0.19-rt11-avl2>

## **Adding exFAT support to a Kernel 5.0**

Following these instructions:

**exfat-linux.-** exFAT filesystem module for Linux kernel   

<https://github.com/arter97/exfat-linux>

**Note**: For an older kernel, for example a Kernel 4.9.326 that as of March 12, 2024 is still in the "MX Instalador Paquetes" of MX Linux:

![](images/image_019.webp)

you would have to look for an earlier version of the file system driver, which is at:

<https://github.com/arter97/exfat-linux/releases>

there you would have to try one of the ones developed earlier; it is more or less about thinking on what date both (the kernel and the driver) were developed for it to work.

### Adding exFAT file system support to a Kernel 5.0.x

**Note**: If you want to add exFAT support to an old kernel, see the [following post](https://facilitarelsoftwarelibre.blogspot.com/2023/02/no-se-puede-montar-particion-exfat-en-kernel-linux.html).

To add exFAT support, clone into the "fs" folder that is inside the kernel source code; open a terminal:  

cd fs

here I leave a screenshot to understand it better: 

![](images/image_020.webp)

there put:

    git clone https://github.com/arter97/exfat-linux exfat

Now, from our File Manager, enter the folder we cloned inside the fs folder, that is, enter:

exfat

and inside it delete the folder:

debian

go back one directory before exfat and be in the fs folder  

and modify the file:  

fs/Kconfig

open it with some text editor:

![](images/image_021.webp)

and edit:  

menu "DOS/FAT/NT Filesystems"  

adding and leaving it like this:

menu "DOS/FAT/EXFAT/NT Filesystems"  

and in  

source "fs/fat/Kconfig"  
source "fs/ntfs/Kconfig"  

add, and it should be like this:

source "fs/fat/Kconfig"   

source "fs/exfat/Kconfig"

source "fs/ntfs/Kconfig"

as the following folder shows:

![](images/image_022.webp)

save and close   

and modify the file:

fs/Makefile

open with a text editor and in:

obj-$(CONFIG_FAT_FS) += fat/  
obj-$(CONFIG_BFS_FS) += bfs/

**Note:** So that you can easily find that part, just search for: "obj-$(CONFIG_FAT_FS)"   

add, and it should be like this:   

obj-$(CONFIG_FAT_FS) += fat/

obj-$(CONFIG_EXFAT_FS) += exfat/  
obj-$(CONFIG_BFS_FS) += bfs/

as shown in the following screenshot:

![](images/image_023.webp)

save and close

If you were in:

make menuconfig

exit from there by pressing Esc twice to go to the previous option, and so on until you exit  

now put it again (do not put this command in the fs directory because it does not work there):

    make menuconfig

Verify in :

File systems --> DOS/FAT/NT Filesystems --> exFAT filesystems support  

below I leave some explanations with images:   

![](images/image_024.webp)

when marking exFAT as a module, other options will appear automatically

**Let's continue with the tutorial**

Now then, let's continue with Kernel 5.0.21 (if you were using another one, continue with yours); we will press the Tab key or the right arrow to position ourselves on the Load menu:

![](images/image_025.webp)

and it appears like this, and press Enter:

![](images/image_026.webp)

Now with Tab or the right arrow, get to Exit:

![](images/image_027.webp)

and press Enter and repeat several times until this appears:

![](images/image_028.webp)

**Note:** It can also be done faster with Esc several times   

and now it appears like this in the terminal:

![](images/image_029.webp)

## CHOOSE THE COMPILATION SPEED (OPTIONAL)

This step is optional; we can export the concurrency level for the compilation *(Concurrency is the action of several events or things occurring in the same place or time)*; for this there are the following options depending on the number of processors you have; for this there is a rule: add the number one to the number of cores your processor has, for example:

If you have 2 cores you must put  
export CONCURRENCY_LEVEL=3

If you have 4 cores you must put  
export CONCURRENCY_LEVEL=5

So my laptop is a Dell Inspiron 1750 and it has two cores, so I must put it like this:

    export CONCURRENCY_LEVEL=3

for example it ended up like this:

![](images/image_030.webp)

this is so that the compilation does not take too long

#### Compiling the Kernel and tagging it

It is possible to compile the kernel and put a tag as a description. In the following example, in LOCALVERSION= is the tag avlinux:  

    make deb-pkg LOCALVERSION=-avlinux KDEB_PKGVERSION=$(make kernelversion)-1

if you put that in the terminal with that tag, the kernel will be compiled and that will appear in the deb. 

But I want my Nick Name or nickname to appear; for that I will put it like this:

    make deb-pkg LOCALVERSION=-wachin KDEB_PKGVERSION=$(make kernelversion)-1

It must be with no spaces.  

now I put an image of what comes out when putting the command:

![](images/image_031.webp)

and now yes, wait a good while until the compilation finishes; it can be hours  

Well, it has now compiled; perhaps it took about 5 hours to compile

![](images/image_032.webp)

the debs have already been generated automatically, and to install them I suggest doing the following

## INSTALLING THE KERNEL DEBS

Four debs were generated, and for installation we only need two, so the best thing is to take those two and put them aside

In the file manager, in this case I am using Thunar, go back (since I was inside the source code folder):

![](images/image_033.webp)

there select the following three debs and cut them:

![](images/image_034.webp)

**Note**: There is an error in the explanation of the image above; it is not three, but two

like this:

![](images/image_035.webp)

and paste them into another folder  

![](images/image_036.webp)  
---  

like this:

![](images/image_037.webp)

and there, with a right click, open a terminal and install them:

    sudo dpkg -i *.deb

![](images/image_038.webp)

during installation some messages appear, at least here in MX Linux 19, but nothing happens

## Requirements in a freshly installed MX Linux 21

When you have just installed MX Linux 21 on a computer you must install:

    sudo apto install gcc

to be able to install the kernel from the debs that have been compiled, because otherwise it cannot be installed

## Update Grub

Now it is necessary to update Grub because if you do not, the kernel will not appear available when starting the computer 

    sudo update-grub

then **restart**

## **Choosing the RT Kernel**

At boot, select the kernel; for that, choose the Advanced Option:  

![](images/image_039.webp)

there is the compiled kernel:

![](images/image_040.webp)

besides, below you can see the other one that I compiled and installed:  

![](images/image_041.webp)

I wanted to test both since my Dell Inspiron 1750 laptop has an SD memory card reader and you know it works well in both kernels, which is good (it's just that sometimes that card reader does not work in some kernel and without it I cannot use it and for me it is essential)

## Report on compiled Kernels 

**In MX Linux 21**

**I could not compile:**

<https://github.com/musical-chairs/linux/releases/tag/v4.16.12-rt5-avl1>

<https://github.com/musical-chairs/linux/releases/tag/v5.0.7-rt5avl1>

<https://github.com/musical-chairs/linux/releases/tag/v5.0.10-rt7avl2>

**Successfully compiled**

I was able to compile the following kernel correctly**:**

<https://github.com/wachin/linux-avl/releases/tag/v5.6.10-rt5-avl1>

this one works better for me; it has not frozen on me:

![](images/image_042.webp)

save them in some folder, open a terminal there and put:

    sudo dpkg -i *.deb

After it is installed, restart the computer and enter GRUB with that kernel, looking for it in the advanced kernel settings

I am testing it and so far it works well for me

God bless you  

## BASED ON:   

**8.10. Compiling a Kernel**  
<https://debian-handbook.info/browse/stable/sect.kernel-compilation.htm>  

**Linux Kernel compilation – Phoenix**  
<https://nongin.wordpress.com/tag/linux-kernel-compilation/>

**module - How to fix: fatal error: openssl/opensslv.h: No such file or directory in RedHat 7 - Stack Overflow**  
<https://stackoverflow.com/questions/46008624/how-to-fix-fatal-error-openssl-opensslv-h-no-such-file-or-directory-in-redhat>

**"Fatal error: openssl / opensslv.h: no such file or directory" compiling mitmproxy**  
<https://qastack.mx/ubuntu/797351/fatal-error-openssl-opensslv-h-no-such-file-or-directory-compiling-mitmproxy>

**Compiling the kernel 5.11.11 - Ask Ubuntu**  
<https://askubuntu.com/questions/1329538/compiling-the-kernel-5-11-11>  
<https://askubuntu.com/a/1329625/145772>  
that was to avoid the error:

![](images/image_043.webp)

Guide for Debian Maintainers  
<https://www.debian.org/doc/manuals/debmake-doc/index.en.html>  
Chapter 3. Tool Setups  
<https://www.debian.org/doc/manuals/debmake-doc/ch03.en.html#email-setup>  

3.1. Email address  
Various Debian maintenance tools recognize your email address and name to use by the shell environment variables $DEBEMAIL and $DEBFULLNAME.  
Let's setup these packages by adding the following lines to ~/.bashrc [7].  

Add to the ~/.bashrc file.   

DEBEMAIL="your.email.address@example.org"  
DEBFULLNAME="Firstname Lastname"  
export DEBEMAIL DEBFULLNAME}

**BuildYourOwnKernel**  
<https://wiki.ubuntu.com/Kernel/BuildYourOwnKernel>   
