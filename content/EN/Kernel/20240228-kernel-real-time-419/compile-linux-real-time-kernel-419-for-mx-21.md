---
description: "Step-by-step guide to compile a Linux Real Time 4.19 kernel for MX Linux 21: patching, RT configuration and deb packages."
tags:
  - linux kernel
  - real time
  - mx linux
  - kernel compilation
  - exfat
alternate: ES/Kernel/20240228-kernel-real-time-419/compilar-para-mx-21
---
# How to compile the Linux Real Time 4.19 kernel for MX Linux 21

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/05/compilar-kernel-linux-real-time-en-mx.html

---

**Warning:** Do not compile the Kernel on a laptop, laptops are not made for this kind of hard work, since it will be running for many hours and could break down, only use a Desktop computer that has good performance, and preferably have its thermal paste changed if it has been years since you last did it.

This Real Time Kernel I use for making music, about that see the following post:

**How to install and use Jack Audio Connection Kit (JACK) + Ardour and its plugins with a Real Time Kernel on MX Linux 21 (based on Debian 11)**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/10/instalar-realtime-kernel-en-mx-linux.html>

**Note**: You can modify these steps to compile another Kernel version.

### Compilation requirements

40 GB of disk space

#### Updating the system

Update the repositories:

    sudo apt update

Update the packages: 

    sudo apt upgrade

### Installing the dependencies

Install:

    sudo apt-get install gcc build-essential libncurses5-dev fakeroot wget xz-utils \
    	flex bison libssl-dev autoconf automake cmake dwarves openssl libelf-dev \
    	libudev-dev libpci-dev libiberty-dev bc python3-sphinx lzop lzma \
    	lzma-dev libmpc-dev u-boot-tools gettext rsync

## Looking for an old but up-to-date Kernel

I need to download a Kernel as of this date 2024-05-02 and to see which is the oldest one and it is 4.19:

**Longterm release kernels**  
<https://www.kernel.org/category/releases.html>

Longterm release kernels

Version Maintainer Released Projected EOL

6.6 Greg Kroah-Hartman & Sasha Levin 2023-10-29 Dec, 2026

6.1 Greg Kroah-Hartman & Sasha Levin 2022-12-11 Dec, 2026

5.15 Greg Kroah-Hartman & Sasha Levin 2021-10-31 Dec, 2026

5.10 Greg Kroah-Hartman & Sasha Levin 2020-12-13 Dec, 2026

5.4 Greg Kroah-Hartman & Sasha Levin 2019-11-24 Dec, 2025

**4.19** Greg Kroah-Hartman & Sasha Levin **2018** -10-22 Dec, **2024**

![](images/image_001.webp)

### Why download an old Kernel to compile it?

Because you may have an old computer and want it to perform better, for example I have a computer that was bought in the year 2008 and I want to use MX Linux 21 as of this date when I make this tutorial May 2024, so I need the oldest Kernel that can be installed on this MX Linux 21 because you should know that what is important about a Kernel is that your computer's hardware works and that it is secure (up to date), **Note:** Kernels have a date when they will no longer receive support, and this Kernel 5.10 will also get the same, but I see it this way, as long as a person does not browse bad pages they will be safe even if they use a Kernel without the latest updates (I recommend in that case when support ends it is possible that I will keep using it and I will use: <https://www.mywot.com/download> or another similar one) besides you don't have to go around installing things that we are not sure are safe or not.

### Looking for a Real Time patch

I am going to download a Real Time patch from:

<https://mirrors.edge.kernel.org/pub/linux/kernel/projects/rt/>

I must know whether there is a 4.19 one:

![](images/image_002.webp)

If you are curious and want to know how I got this link, well it is from:

<https://www.kernel.org/>

![](images/image_003.webp)

that link is this one:

<https://www.kernel.org/pub/>

but when you click that link it becomes:

<https://mirrors.edge.kernel.org/pub/>

and there click on:

![](images/image_004.webp)

and there click on Kernel:

![](images/image_005.webp)

and there click on projects:

![](images/image_006.webp)

and there click on rt (Real Time):

![](images/image_007.webp)

and click on the version

4.19

![](images/image_008.webp)

if there is one and I go in there and as can be seen above with the date 2024, below too:

<https://mirrors.edge.kernel.org/pub/linux/kernel/projects/rt/4.19/>

![](images/image_009.webp)

and I copy the link of the patch:

<https://mirrors.edge.kernel.org/pub/linux/kernel/projects/rt/4.19/patch-4.19.307-rt133.patch.xz>

**Note:** This link over time is very likely to no longer be there because either they will have updated it or it will have gone out of support.

So since I know that the Real Time patch exists, then now I do look for the corresponding Kernel, because it is obvious that if there is a patch for that Kernel then the Kernel will exist (that is why I do not search for the Kernel first and then for the patch, because it is possible that the patch does not exist for some Kernel version, so I would waste my time for nothing)

### Looking for the Kernel 4.19

Since I already have the Kernel link, I go to:

<https://mirrors.edge.kernel.org/pub/linux/kernel/>

I look there for a 4x one:

![](images/image_010.webp)

and I am going to search for the Kernel with the following words:

linux-4.19.

with 

Crtl + F

I will look for the most current one:

![](images/image_011.webp)

and I copy here the name and the description:

linux-4.19.309.tar.xz 06-Mar-2024 14:42 102M

version 309 is the most up-to-date with the date March 6, 2024 so that is the one I will use, I copy the link:

<https://mirrors.edge.kernel.org/pub/linux/kernel/v4.x/linux-4.19.309.tar.xz>

### DOWNLOAD BOTH

I put in the terminal:

    wget -c https://mirrors.edge.kernel.org/pub/linux/kernel/projects/rt/4.19/patch-4.19.307-rt133.patch.xz
    wget -c https://mirrors.edge.kernel.org/pub/linux/kernel/v4.x/linux-4.19.309.tar.xz

![](images/image_012.webp)

**Note:** I advise opening a terminal in a folder to have them there

### Extraction and patching of the Kernel

You can decompress the Kernel with right click and extract here, or also from the terminal with:

    tar xJvf linux-4.19.309.tar.xz

however you decompress the file it must end up like this:

![](images/image_013.webp)

I must go in there in a terminal with:

    cd linux-5.9.1

if you decompressed it from the terminal and with right click open terminal here, however you did it, you have to put the following:

    xzcat ../patch-4.19.307-rt133.patch.xz | patch -p1

`  
`

`**Note:** For another kernel you must edit this command (change the whole path up to the extension of the patch name)`

`  
`

![](images/image_014.webp)

Press Enter and it will be patched

### Add the Maintainer or Responsible person's name to your System so that it compiles with that name (Optional)

This is totally optional, it is not necessary to compile the Kernel

To do this put the following in a terminal (having Gedit or another editor installed, but you must change the name in the terminal):

    gedit ~/.bashrc 

there you must go all the way down and with enter make a space::

![](images/image_015.webp)

and there you must put the following:

DEBEMAIL="your.email.address@example.org"  
DEBFULLNAME="Firstname Lastname"  
export DEBEMAIL DEBFULLNAME

and change it with your data, mine ends up like this:  

![](images/image_016.webp)

now I close the text editor and:

**Log out (close session)**

and I log back in. To confirm your data put in a terminal:

    echo $DEBEMAIL  
    echo $DEBFULLNAME

and your data should appear. With this, once the Kernel is installed, when reviewing it in Synaptic your name and your email will be shown there in the packages.

and then right click to open a terminal in the source code directory:

![](images/image_017.webp)

and put:

    make menuconfig

`  
`

![](images/image_018.webp)

`and the menu will appear:`

`  
`

`  
`

![](images/image_019.webp)

**Note:** Make the terminal window longer so that the options appear properly  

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

**Note:** One of the important things it says is that to enter an option that has sub-options you press Enter, and to exit Esc twice.  

The advice I give you is not to use the "Space" key since that is for changing the options, and you could accidentally change something in the Kernel and then not know what you changed. Unless you know what you were doing.

## CONFIGURE REAL TIME

Verify the Real Time settings according to the tutorial:

**System configuration [Linux-Sound]**  
<https://wiki.linuxaudio.org/wiki/system_configuration#do_i_really_need_a_real-time_kernel>

You must check whether the following are checked to turn it into a Real Time Kernel:

    # Enabled CONFIG_HIGH_RES_TIMERS
     -> General setup
      -> Timers subsystem
       [*] High Resolution Timer Support  # Enabled CCONFIG_NO_HZ_IDLE
     -> General setup
      -> Timers subsystem
       -> Timer tick handling (Full dynticks system (tickless))
        (X) Idle dynticks system (tickless idle)  # Enabled CONFIG_PREEMPT_RT
     -> General setup  -> Preemption Model (Fully Preemptible Kernel (Real-Time))
       (X) Fully Preemptible Kernel (Real-Time) (Nota:los nombres pueden variar por la versión del Kernel)  # Enabled CONFIG_HZ_1000 
     -> Processor type and features
      -> Timer frequency (1000 HZ)
       (X) 1000 HZ

    # Enabled CPU_FREQ_DEFAULT_GOV_PERFORMANCE
     ->  Power management and ACPI options
      -> CPU Frequency scaling
        -> Default CPUFreq governor
         (X) performance

To make it easier to understand what is being done I include some screenshots, besides that the options may vary depending on the Kernel version:

### # Enabled CCONFIG_NO_HZ_IDLE

-> General setup

![](images/image_020.webp)

-> Timers subsystem

![](images/image_021.webp)

Timer tick handling (Idle dynticks system (tickless idle)) --->

![](images/image_022.webp)

and I see that it is as the tutorial says it should be:

(X) Idle dynticks system (tickless idle)

![](images/image_023.webp)

And likewise with the other options, for the next one I just have to go back with Esc twice and if it is fine:

### # Enabled CONFIG_HIGH_RES_TIMERS

-> General setup

-> Timers subsystem

[*] High Resolution Timer Support

![](images/image_024.webp)

by default it is fine.

### # Enabled CONFIG_PREEMPT_RT

-> General setup

-> Preemption Model (Voluntary Kernel Preemption (Desktop)) --->

![](images/image_025.webp)

when entering with Enter it is at Voluntary Kernel Preemption:

![](images/image_026.webp)

I must leave it at:

(X) Fully Preemptible Kernel (Real-Time)

![](images/image_027.webp)

and since it automatically goes to the previous option you can see that that option is already active:

![](images/image_028.webp)

For the next one I go back pressing ESC ESC, ESC ESC

### # Enabled CONFIG_HZ_1000 

-> Processor type and features

![](images/image_029.webp)

-> Timer frequency (1000 HZ)

![](images/image_030.webp)

it must be set to 1000

(X) 1000 HZ

![](images/image_031.webp)

and it ends up like this:

![](images/image_032.webp)

### # Enabled CPU_FREQ_DEFAULT_GOV_PERFORMANCE

-> Power management and ACPI options

![](images/image_033.webp)

-> CPU Frequency scaling

![](images/image_034.webp)

-> Default CPUFreq governor

![](images/image_035.webp)

leave it at:

(X) performance

![](images/image_036.webp)

correct:

![](images/image_037.webp)

Press ESC until you reach the beginning. 

If you accidentally go as far as exiting:

![](images/image_038.webp)

there it says:

Do you wish to save your new configuration? │ 

│ (Press <ESC><ESC> to continue kernel configuration.) 

which translated is:

Do you wish to save your new configuration? │

│ (Press <ESC><ESC> to continue the kernel configuration).

I press Enter since it is on **YES**

![](images/image_039.webp)

and it tells me that the configurations have been written to the file:

.config

and then put the command again: 

make menuconfig

### Check whether it has exFAT support

This Kernel does have support in:

--> File Systems 

![](images/image_040.webp)

---> DOS/FAT/exFAT 

![](images/image_041.webp)

### Adding exFAT file system support to a Kernel 4.x

**Note**: If you do not need exFAT support or if the Kernel you are going to compile does have it, skip this step

To add exFAT support you have to put in the "fs" folder 

![](images/image_042.webp)

the support from:

<https://github.com/arter97/exfat-linux>

there look in Releases:

<https://github.com/arter97/exfat-linux/releases>

For Kernel 4 a version from 2019 has worked for me, let's look for version 2.2.0-3arter97:

![](images/image_043.webp)

after downloading, cut the tar.gz file and paste it in the folder:

fs

and there decompress:

![](images/image_044.webp)

and there look for the extracted folder 

exfat-linux-2.2.0-3arter97

![](images/image_045.webp)

and rename it:

exfat

and inside delete the folder:

debian

go back one directory before exfat and be in the fs folder  

and there modify the file:  

Kconfig

open it with some text editor:

![](images/image_046.webp)

and edit:  

menu "DOS/FAT/NT Filesystems"  

![](images/image_047.webp)

adding and it should end up like this:

menu "DOS/FAT/EXFAT/NT Filesystems"  

![](images/image_048.webp)

and in  

source "fs/fat/Kconfig"

source "fs/ntfs/Kconfig"  

![](images/image_049.webp)

add and it must end up like this:

source "fs/fat/Kconfig"  

source "fs/exfat/Kconfig"

source "fs/ntfs/Kconfig"

![](images/image_050.webp)

save and close   

and modify the file inside the folder:

fs

called:

Makefile

![](images/image_051.webp)

open with a text editor and look for the following text:

obj-$(CONFIG_FAT_FS)

in:

obj-$(CONFIG_FAT_FS) += fat/  
obj-$(CONFIG_BFS_FS) += bfs/

![](images/image_052.webp)

add and it must end up like this:  

obj-$(CONFIG_FAT_FS) += fat/

obj-$(CONFIG_EXFAT_FS) += exfat/

obj-$(CONFIG_BFS_FS) += bfs/

![](images/image_053.webp)

save and close

If you were in:

make menuconfig

exit there pressing Esc twice to go to the previous option, and so on, until exiting completely:  

![](images/image_054.webp)

now then put the command again:

make menuconfig

do not put this command in the fs directory because it does not work there, but in the root of the source code as we put it before, check in 

File Systems

![](images/image_055.webp)

and now exFAT support does appear as available and I go in there:

![](images/image_056.webp)

and I mark it with the Spacebar twice until the asterisk * appears:

![](images/image_057.webp)

I also add the new uevent feature because I researched it in the following post:

**exFAT micro SD not detected Ubuntu 18.04.1**  
<https://askubuntu.com/questions/1116264/exfat-micro-sd-not-detected-ubuntu-18-04-1>

![](images/image_058.webp)

and it seems to me that it could help to mount memories with that format

I also enable NTFS support myself, so everything ends up like this:

![](images/image_059.webp)

and I click 6 times Esc until it asks me:

![](images/image_060.webp)

Do you wish to save your new configuration? │ 

│ (Press <ESC><ESC> to continue kernel configuration.) 

which translated is:

Do you wish to save your new configuration? │

│ (Press <ESC><ESC> to continue the kernel configuration).

I press Enter since it is on YES

![](images/image_061.webp)

and it tells me that the configurations have been written to the file:

.config

Well, I am building this tutorial, the following steps are adapted from:

### **Let's continue with the tutorial**

### CHOOSING THE COMPILATION SPEED (OPTIONAL)

This step is optional, we can export the concurrency level for the compilation *(Concurrency is the action of different events or things occurring in the same place or time)*, for this there are the following options depending on the number of processors you have, for this there is a rule: add the number one to the number of cores your processor has, example:

If you have 2 cores you must put  
export CONCURRENCY_LEVEL=3

If you have 4 cores you must put  
export CONCURRENCY_LEVEL=5

So my laptop is a Dell Inspiron 1750 and it has two cores so I must put it like this:

    export CONCURRENCY_LEVEL=3

this is so that the compilation does not take too long

Avoid the error dpkg-buildpackage: fallo: debian/rules build subprocess returned exit status 2

Look in the hidden .config file, to see it put in Thunar the keyboard shortcut:

Ctrl + H

and open it with some text editor:

![](images/image_062.webp)

and search for:

debian-uefi-certs.pem

and delete:

debian/certs/debian-uefi-certs.pem

![](images/image_063.webp)

and it should end up like this:

![](images/image_064.webp)

save and close.

#### Compiling the Kernel and tagging it

It is possible to compile the Kernel and give it a tag as a description. In the following example in LOCALVERSION= the tag is debian11:  

    make deb-pkg LOCALVERSION=-debian11rt KDEB_PKGVERSION=$(make kernelversion)-1

if you put that in the terminal the Kernel will be compiled with that tag and that will appear in the deb

I am going to put it like this (it must be without any space) to know that it was compiled on Debian 11 and that it is a Real Time Kernel

and I press ENTER

![](images/image_065.webp)

and now wait a good while until the compilation finishes, it can be hours  

when the debs have already been generated automatically:

![](images/image_066.webp)

and to install them I suggest doing the following: 

## INSTALLING THE KERNEL DEBS

Four debs were generated in the previous directory:

![](images/image_067.webp)

we only need two, the ones that have headers and image in the name, except the file that ends in debg and the one that contains libc-dev, so the best thing is to take those two and put them aside:

![](images/image_068.webp)

and when we have them in a separate folder, install them with:

    sudo dpkg -i *.deb

![](images/image_069.webp)

## Requirements to install on another freshly installed Linux

If you want to install these debs on another Linux you must install the gcc package:

    sudo apto install gcc dkms

because otherwise it cannot be installed

then **restart**

## **Choosing the RT Kernel**

When starting the Operating System click on the Advanced option of Grub and there choose the kernel that we have compiled

## Testing whether it detects my SD card

I wanted to test both since my Dell Inspiron 1750 laptop has an SD memory card reader and it works fine, good (it is that sometimes that card reader does not work in some Kernel and without it I cannot use it and for me it is essential)

I am testing it and so far it works well for me

God bless you

### **QUERIES**

**You cannot mount an exFAT partition on some type of Linux because the Kernel or another does not have support**  
<https://facilitarelsoftwarelibre.blogspot.com/2023/02/no-se-puede-montar-particion-exfat-en-kernel-linux.html>

**Compiling the AV Linux Kernel on MX Linux 21 (32-bit and 64-bit)**  
<https://facilitarelsoftwarelibre.blogspot.com/2022/04/compilando-kernel-de-av-linux-en-mx.html>

**Debian build fail due debian/certs/debian-uefi-certs.pem #54**  
<https://github.com/Frogging-Family/linux-tkg/issues/54>
