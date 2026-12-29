---
description: "How to compile the Linux Real Time 5.10 kernel for MX Linux 23 and Debian 12, configure the RT options and create the .deb packages."
tags:
  - linux kernel
  - real time
  - kernel compilation
  - mx-linux
  - debian
alternate: ES/Kernel/20240601-kernel-real-time-510/compilar-deb-mx-23
---
# How to compile the Linux Real Time 5.10 kernel for MX Linux 23, Debian 12 (create the deb packages)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/06/como-compilar-el-kernel-linux-real-time-para-mx-linux-23.html

---

**Warning:** Do not compile the kernel on a laptop; laptops are not made for this kind of rough work, since it will be running for many hours and could break down. Only use a desktop computer with good specifications, and preferably have its thermal paste replaced if it has not been done for years.

I use this “Real Time” kernel to make music; see the following entry:

**How to install and use Jack Audio Connection Kit (JACK) + Ardour and its plugins with a Real Time Kernel on MX Linux 21 (based on Debian 11)**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/10/instalar-realtime-kernel-en-mx-linux.html>

## Build requirements

  * 40 GB of disk space
  * Debian-based Linux, MX Linux, antiX, Ubuntu, Linux Mint, etc., that use the .deb packaging

### Applying system updates

Update the repositories:

    sudo apt update

Update the packages:

    sudo apt upgrade

### Installing the dependencies

Install:

    sudo apt-get install gcc build-essential libncurses5-dev fakeroot wget xz-utils \
        flex bison libssl-dev autoconf automake cmake dwarves openssl libelf-dev \
        libudev-dev libpci-dev libiberty-dev bc python3-sphinx lzop lzma \
        lzma-dev libmpc-dev u-boot-tools gettext rsync libncurses-dev \
        libelf-dev libudev-dev pkg-config

## Find an old but updated kernel

I need to download a kernel that is neither too old nor too new

**Longterm release kernels**  
<https://www.kernel.org/category/releases.html>

![Kernel 5.10](images/image_001.webp) Kernel 5.10

**Note:** You can modify these steps to compile another kernel version.

### Why download a somewhat old kernel to compile it?

  1. Because you may have an old computer and want it to perform better; for example, I have a computer that was bought in 2008 and I want to use MX Linux 23 at the date I am writing this tutorial, June 2024, so I need the oldest kernel that can be installed on this MX Linux 23, because you should know that what matters about a kernel is that it makes your computer's hardware work and that it is secure (updated). **Note:** Kernels have a date after which they are no longer supported, but old does not mean useless; it means it will not be updated for some vulnerability that may be found in the future.
  2. If you ever have some hardware that only works with an old version of the Linux kernel, you will have to look for an old Linux that works even though it no longer receives updates, but that can be used and have its packages downloaded, and there compile an old kernel that can be compiled there, so that old hardware works, even if that kernel is not very secure; but I see it this way: as long as a person does not browse bad websites, they will be safe even if they use a kernel without the latest updates (I recommend, in that case, when support ends it is possible that I will keep using it and I will use: <https://www.mywot.com/download> or something similar), plus you should not go around installing things that we are not sure are safe or not.
  3. Another reason to compile this kernel is that sometimes it could happen (it has happened; once they shipped one like that in the updates) that they do not compile the kernel properly and it does not work well, so the best thing is to compile it yourself.

### Considerations to keep in mind?

It is possible that the generated kernel debs, after some time, do not work on the same machine or on another one; this is because over time they may make some major change in the system and the kernel, the way it was created, may not fit those modifications of the packages that were later installed by the updates that were shipped, so you will have to look on kernel.org for some other, more current kernel that does match the whole environment of your Linux. That is, if you compile a kernel, you must stay up to date, you must compile it with some frequency; it is as if you were the one maintaining the system who at some point ships a new kernel, and it is up to you to verify that everything works well with the kernel.

### Before downloading the kernel, first look for a Real Time patch

First it is necessary to know whether the patch exists, because otherwise downloading the kernel will be useless. I am going to look for and download a “Real Time” patch from:

<https://mirrors.edge.kernel.org/pub/linux/kernel/projects/rt/>

I must find out whether there is a 5.10 one:

![5.10 patch](images/image_002.webp) 5.10 patch

If you are curious and want to know how I got this link, it is from:

<https://www.kernel.org/>

![](images/image_003.webp)

that link is this:

<https://www.kernel.org/pub/>

but when you click that link it becomes:

<https://mirrors.edge.kernel.org/pub/>

and there click on:

![link to the linux kernel](images/image_004.webp) link to the linux kernel

and there click on Kernel:

![](images/image_005.webp)

and there click on projects:

![](images/image_006.webp)

and there click on rt (Real Time):

![](images/image_007.webp)

and click on version 5.10 and I see that there is one, and I go in there:

<https://mirrors.edge.kernel.org/pub/linux/kernel/projects/rt/5.10/>

![](images/image_008.webp)

**Note:** In the RT patch repository for Linux, the `patch` file contains **all the changes in a single patch**, ideal to apply quickly and compile the kernel with _real-time_ support. On the other hand, `patches` is a package with **several individual patches**, useful if you want to review or apply changes selectively. For a standard build, the most practical thing is to use the single `patch`.

and I copy the link of the patch:

<https://mirrors.edge.kernel.org/pub/linux/kernel/projects/rt/5.10/patch-5.10.218-rt110.patch.xz>

**Note:** Over time it is very possible that this link will no longer be there because either they will have updated it or it will have gone out of support.

So since I know that the Real Time patch exists, now I look for the corresponding kernel, because it is obvious that if there is a patch for that kernel then the kernel will be there (that is why I do not search for the kernel first and then the patch, because it is possible that the patch does not exist for some kernel version, in which case I would waste my time for nothing)

### Looking for the 5.10 kernel

Since I already have the kernel link, I go into:

<https://mirrors.edge.kernel.org/pub/linux/kernel/>

I look there for a 5.x one

![](images/image_009.webp)

and I am going to look for the kernel with the following words: `linux-5.10.` with `Crtl + F` I will search for the most current one:

![](images/image_010.webp)

and I copy the name and description here:

`linux-5.10.220.tar.xz` 21-Jun-2024 13:03 115M

**Note:** version 220 is the most updated one as of June 24, 2024, so I will use that one; I copy the link:

<https://mirrors.edge.kernel.org/pub/linux/kernel/v5.x/linux-5.10.220.tar.xz>

## Downloading both from the terminal (Optional)

However you download the files, I recommend keeping them inside a folder, in this case with some name that identifies it; in my case I do it in the path I have created: `/home/wachin/Dev/kernel5.10/`, and inside there I put in the terminal:

    wget -c https://mirrors.edge.kernel.org/pub/linux/kernel/projects/rt/5.10/patch-5.10.218-rt110.patch.xz
    wget -c https://mirrors.edge.kernel.org/pub/linux/kernel/v5.x/linux-5.10.220.tar.xz

to download them:

![](images/image_011.webp)

## Extracting and patching the kernel

You can decompress the kernel with right-click and extract here:

![extract here](images/image_012.webp) extract here

or also from the terminal with:

    tar xJvf linux-5.10.220.tar.xz

however you decompress the file, it must be left like this:

![](images/image_013.webp)

if you wish, you can enter from a terminal, for example:

    cd linux-5.10.220

or you can also do it with right-click and open terminal here

whether you decompressed it from the terminal and opened a terminal here with right-click, or however you did it, you have to put the following:

    xzcat ../patch-5.10.218-rt110.patch.xz | patch -p1

For another kernel you must edit this command; you must put the correct patch name

![](images/image_014.webp)

Press Enter and it will be patched

![](images/image_015.webp)

## Add the maintainer's or owner's name to your system so it compiles with that name (Optional)

This is completely optional; it is not necessary to compile the kernel. To do this, put the following in a terminal (having Gedit or another editor installed, but you must change the name in the terminal):

    gedit ~/.bashrc

there you must go to the bottom and press Enter to make a space:

![](images/image_016.webp)

and there you must put the following:

    DEBEMAIL="your.email.address@example.org"
    DEBFULLNAME="Firstname Lastname"
    export DEBEMAIL DEBFULLNAME

and change it with your data; for me it looks like this:

![](images/image_017.webp)

now I close the text editor and:

**Log out (close session)**

and I log back in. To confirm your data, put in a terminal:

    echo $DEBEMAIL
    echo $DEBFULLNAME

and your data should appear. With this, once the kernel is installed, when you review it in Synaptic, your name and email will be shown there in the packages.

## Before continuing, make the terminal window bigger

If you do not make the terminal window bigger, the following error will appear:

    HOSTLD  scripts/kconfig/mconf
    #
    # using defaults found in /boot/config-6.1.0-37-686-pae
    #
    /boot/config-6.1.0-37-686-pae:5594:warning: symbol value 'm' invalid for RADIO_ADAPTERS
    /boot/config-6.1.0-37-686-pae:6216:warning: symbol value 'm' invalid for DRM_GEM_SHMEM_HELPER
    /boot/config-6.1.0-37-686-pae:6860:warning: symbol value 'm' invalid for SND_SOC_SOF_DEBUG_PROBES
    /boot/config-6.1.0-37-686-pae:6897:warning: symbol value 'm' invalid for SND_SOC_SOF_HDA_PROBES
    Your display is too small to run Menuconfig!
    It must be at least 19 lines by 80 columns.
    make[1]: *** [scripts/kconfig/Makefile:29: menuconfig] Error 1
    make: *** [Makefile:614: menuconfig] Error 2

this error means:

**Main error:**

    Your display is too small to run Menuconfig!
    It must be at least 19 lines by 80 columns.

This is **clear and direct**: your terminal does not have enough rows (lines) or columns for `menuconfig` to display correctly. To solve it, simply make your terminal bigger, and then there yes

put:

    make menuconfig

so that the menu opens:

![](images/image_018.webp)

and the menu will appear:

![](images/image_019.webp)

**Note:** In the image above I already made the window bigger, but if you have a computer with a good screen, make it taller.

**Help explanation.-** There it says in English:

    Arrow keys navigate the menu.  <Enter> selects submenus ---> (or empty submenus ----).  
    Highlighted letters are hotkeys.  Pressing <Y> includes, <N> excludes, <M> modularizes features.  
    Press <Esc><Esc> to exit, <?> for Help, </> for Search.  Legend: [*] built-in  [ ] excluded  
    <M> module  < > module capable

Which **means**:

    The arrow keys are used to navigate the menu. <Enter> selects submenus ---> (or empty submenus ----).  
    The highlighted letters are hotkeys. Pressing <Y> includes, <N> excludes, <M> modularizes features.  
    Press <Esc><Esc> to exit, <?> for Help, </> for Search. Legend: [*] built-in  [ ] excluded  
    <M> module  < > module capable

**Explanation:**

### 1. Menu navigation

The `menuconfig` tool presents a text-based interface to configure the kernel options. Here are the key instructions on how to navigate:

  * **Arrow keys**: 
    * Use the **up** and **down** arrow keys to move through the menu options.  
    * Use the **left** and **right** arrow keys to move between actions (such as “Exit” or “Save”).
  * **`Enter`**:  
Pressing the `Enter` key on an option: 
    * If it is a **submenu**, it takes you to a deeper level of the menu to configure related options. Example: “Network drivers”.
    * If it is an option that has no submenu, you can change its state (enabled, disabled, or modular, depending on what it supports). Always be very careful about how many times you press Enter

### 2. Option configuration

Each kernel option can be in one of the following states:

  * **(Yes):  
The feature is **included directly** in the kernel as part of the core.  
Represented as `[ * ]`.

  * **(No):  
The feature is **completely excluded** from the kernel.  
Represented as `[ ]`.

  * **(Module):  
The feature is compiled as an **external module** that can be loaded or unloaded dynamically in the system.  
Represented as `<M>`.

  * **< >** (Module-capable):  
Some options have the `< >` indicator to show that they can be configured as modules. If you select “modular”, `<M>` will appear.

### 3. Quick access

The interface has quick shortcuts to make configuration easier:

  * **Highlighted letters**:  
Each option has highlighted letters (usually uppercase). You can press that letter to quickly select that option.

  * **`Esc Esc`**:  
Press `Esc` twice in a row to exit the menu or a submenu.

  * **<?>**:  
Press `?` to see help information about the option you have selected. This is useful if you do not know what a feature does or how it will affect your system.

  * **< />**:  
Press `/` to search for a specific option by name. For example, if you search for “EXT4”, you can quickly find the options related to this file system.

### 4. Legend

The legend explains the symbols you see in the menu and their meaning:

  * `[ * ]`: The option is enabled and included as part of the kernel.
  * `[ ]`: The option is disabled and will not be in the kernel.
  * `<M>`: The option is enabled as a module and will be compiled separately.
  * `< >`: The option is module-capable, but is not currently enabled.
* * *

### Practical example

Suppose you are configuring support for the **EXT4** file system:

  1. Search for “EXT4” by pressing `/` and typing “ext4”.
  2. You will see the options related to EXT4. You can: 
     * Press `<Y>` to include the support directly in the kernel (it will always load).
     * Press `<M>` so that it is compiled as a module (you can load/unload it later).
     * Press `<N>` to exclude it if you do not need it.

**Note:** When you close menuconfig, if something went wrong in the terminal some information will appear; you must read or translate it to understand what it says, because there it will say whether some module configuration, or whether a feature included directly in the kernel, is not supported (but this is in case someone makes some configuration of that type; well, I do not make those configurations, but in case of some error).

### So

`menuconfig` is a powerful tool but it requires care. Remember that including too many things in the kernel () can make it heavy, while using modules () gives you more flexibility. Always read the help (`?`) if you are not sure what an option does.

### Tips

The advice I give you is to use the “Space” key very carefully; do not press it for no reason, since it is used to change options, and you could unintentionally change something in the kernel and then not know what changed.

## CONFIGURE REAL TIME

Verify the Real Time settings according to the tutorial:

You must see whether the following are checked to turn it into a Real Time kernel; **the following are all the instructions in text, below are the same ones to which I have added some screenshots so you can see them in images**:

    # CCONFIG_NO_HZ_IDLE enabled
     -> General setup
      -> Timers subsystem
       -> Timer tick handling (Full dynticks system (tickless))
        (X) Idle dynticks system (tickless idle)

    # CONFIG_HIGH_RES_TIMERS enabled
     -> General setup
      -> Timers subsystem
       [*] High Resolution Timer Support

    # CONFIG_PREEMPT_RT enabled
     -> General setup
      -> Preemption Model (Fully Preemptible Kernel (Real-Time))
       (X) Fully Preemptible Kernel (Real-Time)

    # CONFIG_HZ_1000 enabled 
     -> Processor type and features
      -> Timer frequency (1000 HZ)
       (X) 1000 HZ

    # CPU_FREQ_DEFAULT_GOV_PERFORMANCE enabled
     ->  Power management and ACPI options
      -> CPU Frequency scaling
        -> Default CPUFreq governor
         (X) performance

    # Check support for exFAT, NTFS partitions
     -> File systems
       -> DOS/FAT/EXFAT/NT Filesystems

**Note:** The names may vary depending on the kernel version

About these settings, the following is a table with information:

    Configuration in .config
    | Description

    ---|---  

    [CONFIG_NO_HZ_IDLE](https://cateee.net/lkddb/web-lkddb/NO_HZ_IDLE.html)
    | This option enables a signal-free idle system: timer
    interrupts will only be triggered as needed when the system is
    idle. This is usually interesting for power
    saving.

    [CONFIG_HIGH_RES_TIMERS](https://cateee.net/lkddb/web-lkddb/HIGH_RES_TIMERS.html)
    | This option enables support for the high resolution timer. If your
    hardware is not compatible, this option only increases the
    size of the kernel image.

    [CONFIG_PREEMPT_RT](https://rt.wiki.kernel.org/index.php/CONFIG_PREEMPT_RT_Patch)
    | The [CONFIG_PREEMPT_RT](http://www.kernel.org/pub/linux/kernel/projects/rt/)
    patch set is maintained by a small group of core developers headed
    by Ingo Molnar. This patch allows preempting almost the entire kernel,
    with the exception of a few very small code regions
    (“raw_spinlock critical regions”). This is done by replacing most
    of the kernel's spinlocks with mutexes that support [priority
    inheritance](https://rt.wiki.kernel.org/index.php/Priority_inheritance), as well as moving all interrupts and
    softirqs to the kernel
    threads.  

    You can find a detailed [RT_PREEMPT_HOWTO](https://rt.wiki.kernel.org/index.php/RT_PREEMPT_HOWTO)
    on this page.  

    Paul McKenney has written a good [overview of
    CONFIG_PREEMPT_RT](http://lwn.net/Articles/146861/) that is a good introduction to the changes
    introduced in the kernel by the CONFIG_PREEMPT_RT patch.  

    [Here](http://osadl.org/RT) an
    overview of the various components of the CONFIG_PREEMPT_RT patch
    and their merge status in the mainline kernel
    is available.

    [CONFIG_HZ_1000](https://cateee.net/lkddb/web-lkddb/HZ_1000.html)
    | 1000 Hz is the preferred option for desktop systems and other
    systems that require fast interactive responses to events.

    [CPU_FREQ_DEFAULT_GOV_PERFORMANCE](https://www.linuxtopia.org/online_books/linux_kernel/kernel_configuration/re168.html)
    | This statically sets the frequency to the highest
    frequency supported by the CPU

That .config file is the one that has the settings; it is a file that can be viewed with Ctrl + H, since once it has been created it will be hidden in the main kernel folder.

Now then, from here down, to make it easier to understand what is done, I will add some screenshots, but some screenshots are from other tutorials of mine, just in case:

### # CONFIG_HIGH_RES_TIMERS enabled

**High-resolution timers** are **essential** to ensure that real-time audio tasks are handled correctly, since they allow greater precision in process execution; it is crucial to achieve a low-latency audio system:

–> General setup

![Image 101: General setup](images/image_020.webp) Image 101: General setup

–> Timers subsystem - [*] High Resolution Timer Support

![Image 102: High Resolution Timer Support](images/image_021.webp) Image 102: High Resolution Timer Support

### # CCONFIG_NO_HZ_IDLE enabled

The **“tickless system”** helps reduce interrupts when the system is idle. This is useful to prevent the kernel from wasting CPU cycles during idle times and, in this way, the overall latency is improved. Since your system will be used for audio production, the **tickless** system is highly recommended:

–> General setup –> Timers subsystem

![Image 104: Timers subsystem](images/image_022.webp) Image 104: Timers subsystem

and press Enter on:

– Timer tick handling (Idle dynticks system (tickless idle)) —>

![Image 106: Timer tick handling](images/image_023.webp) Image 106: Timer tick handling

it appears like this:

![Image 107: Idle dynticks system](images/image_024.webp) Image 107: Idle dynticks system

and I press the down arrow and press the spacebar to set:

– (X) Idle dynticks system (tickless idle)

and it automatically exits to the previous window, but the change was applied; if you want to see it, go in there again and you will see that it is already checked:

![Image 107: Idle dynticks system checked](images/image_025.webp) Image 107: Idle dynticks system checked

**Note:** The name could vary somewhat in other kernels, but the meaning should be similar.

### # CONFIG_PREEMPT_RT enabled

The `CONFIG_PREEMPT_RT` option (enabled by the RT patch) is **essential** for audio production. These options ensure that kernel tasks can aggressively interrupt other tasks, which is crucial when you need low latency and real-time preemption.

–> General setup –> Preemption Model (Voluntary Kernel Preemption (Desktop)) —>

![Image 108: Preemption Model](images/image_026.webp) Image 108: Preemption Model

when entering with Enter it is in Voluntary Kernel Preemption or in some similar option if you use another kernel version:

![Image 109: Voluntary Kernel Preemption](images/image_027.webp) Image 109: Voluntary Kernel Preemption

you must leave it at:

– (X) Fully Preemptible Kernel (Real-Time)

![Image 110: Fully Preemptible Kernel](images/image_028.webp) Image 110: Fully Preemptible Kernel

and since the previous option is set automatically, when you go back in you can see that this option is already active

### # CONFIG_HZ_1000 enabled

The **1000 Hz** value is ideal for audio production, since it guarantees a higher timing frequency and, therefore, greater precision in handling interrupts. This reduces system latency and allows audio processes to run faster:

–> Processor type and features –> Timer frequency

![Image 110: Timer frequency](images/image_029.webp) Image 110: Timer frequency

it is set to 250 Hz by default (in this kernel); it must be left at 1000

–> Timer frequency (1000 HZ)

press Enter, and with the down arrow select it and press the spacebar

exit

and that is how it is left:

![Image 112: Timer frequency (1000 HZ) enabled](images/image_030.webp) Image 112: Timer frequency (1000 HZ) enabled

### # CPU_FREQ_DEFAULT_GOV_PERFORMANCE enabled

**CPU frequency scaling** (`CONFIG_SCHED_CPUFREQ`) can cause fluctuations in CPU frequency, which can lead to **unpredictable latencies**. In an audio production system, it is crucial that the CPU frequency does not fluctuate, so you need to **force the CPU “governor” to maximum performance (performance)**:

–> Power management and ACPI options –> CPU Frequency scaling –> Default CPUFreq governor

![Image 113: Default CPUFreq governor](images/image_031.webp) Image 113: Default CPUFreq governor

leave it at:

– (X) performance

## OPTIONAL

### Configure the kernel to enable PAE for 32-bit Linux Operating Systems

If you have a computer that only supports 32-bit, or if you just want to use 32-bit even though it supports 64-bit because it becomes very slow, if you had a computer with 4 GB of RAM it is most likely that it is only recognizing 3.44 GiB of the 4 GB of RAM if you do not use a PAE kernel; this is expected behavior on 32-bit operating systems due to the limitations inherent to this architecture. This happens because 32-bit systems can address a maximum of 4 GB of total memory space, which includes both RAM and other hardware resources, such as memory dedicated to the graphics card and other I/O devices (“I/O” stands for Input/Output. In computing, it refers to the communication between a computer system and the outside world, which can be with hardware devices “peripheral devices” or with other systems.). Therefore, part of the memory cannot be used for RAM. The solution is to enable PAE (Physical Address Extension), which is a technology that allows 32-bit operating systems to access more than 4 GB of RAM (up to 64 GB). Debian 12 has support for PAE, but you must make sure you are using a PAE kernel

Navigate to the section:

–> Processor type and features

and enable the option (it may already be enabled by default):

– [*] PAE (Physical Address Extension) Support

### Disable support features for virtual machines “Linux Guest Support” and “Virtualization”

If you want to disable the virtual machine support features when compiling the Linux kernel, you can do it when configuring the kernel before compilation. To do this, you must follow these steps: look for the options related to virtualization; I have disabled:

–> Processor type and features -> [ ] Linux Guest Support — –> [ ] Virtualization —

Before, there were asterisks * there, but I unchecked them with the Tab key

Because I am not going to install any virtual machine, nor am I going to create a Linux Operating System which I will later install inside a virtual machine (Guest Support)

### Press ESC until you reach the beginning.

If while following this tutorial you accidentally end up leaving the window by pressing ESC several times:

![Image 201](images/image_032.webp) Image 201

there it says:

“Do you wish to save your new configuration?  
(Press  to continue kernel configuration.)”

which translated is:

“Do you wish to save your new configuration? (Press  to continue with the kernel configuration).”

press Enter, since there it says **YES**

and it tells me that the settings have been written to the file:

.config

### Verify CONFIG_SYSTEM_TRUSTED_KEYS

Open the .config file (it is hidden; to see it use Ctrl + C) with some text editor and look for the following (you can use the Ctrl + F shortcut or the menu options):

`CONFIG_SYSTEM_TRUSTED_KEYS=`

it must end at the end of the equals sign with two quotes, and if not, you must leave it like this:

`CONFIG_SYSTEM_TRUSTED_KEYS=""`

because if it has some text between the quotes it will not be able to compile. If you had to edit it and leave it as I explain, save and close the file, and continue.

In case you want to review something, you must put the command:

    make menuconfig

**Note:** Also, if some kernel does not have exFAT support, in the following [tutorial](https://facilitarelsoftwarelibre.blogspot.com/2024/05/compilar-kernel-linux-real-time-en-mx.html) look for the part on how I added exFAT support in kernel source trees that do not have it.

### Verifying that the options are correct

When you exit menuconfig after making the modifications, you should see something like this in the terminal:

    $ make menuconfig
      HOSTCC  scripts/kconfig/mconf.o
      HOSTCC  scripts/kconfig/lxdialog/checklist.o
      HOSTCC  scripts/kconfig/lxdialog/inputbox.o
      HOSTCC  scripts/kconfig/lxdialog/menubox.o
      HOSTCC  scripts/kconfig/lxdialog/textbox.o
      HOSTCC  scripts/kconfig/lxdialog/util.o
      HOSTCC  scripts/kconfig/lxdialog/yesno.o
      HOSTCC  scripts/kconfig/confdata.o
      HOSTCC  scripts/kconfig/expr.o
      LEX     scripts/kconfig/lexer.lex.c
      YACC    scripts/kconfig/parser.tab.[ch]
      HOSTCC  scripts/kconfig/lexer.lex.o
      HOSTCC  scripts/kconfig/menu.o
      HOSTCC  scripts/kconfig/parser.tab.o
      HOSTCC  scripts/kconfig/preprocess.o
      HOSTCC  scripts/kconfig/symbol.o
      HOSTCC  scripts/kconfig/util.o
      HOSTLD  scripts/kconfig/mconf
    *** End of the configuration.
    *** Execute 'make' to start the build or try 'make help'.

there is no error message at the end, but there could be one; for example, saying in English:

    .config:5593:warning: symbol value 'm' invalid for RADIO_ADAPTERS
    .config:6215:warning: symbol value 'm' invalid for DRM_GEM_SHMEM_HELPER
    .config:6859:warning: symbol value 'm' invalid for SND_SOC_SOF_DEBUG_PROBES
    .config:6896:warning: symbol value 'm' invalid for SND_SOC_SOF_HDA_PROBES

this type of error is due to the fact that in the .config configuration file there are invalid values for some options you have selected, specifically the ‘m’ option (which indicates that the module should be compiled as a module, instead of being compiled directly into the kernel). This type of warning can occur when options are selected that are not compatible with the value you have configured (for example, modules that should not be modules or that have dependencies that must be resolved); that could only happen if you accidentally changed something, so if that is the case, the best thing is to delete the kernel folder and decompress it again to start from scratch.

### Compiling the kernel with a label to create the .deb packages

It is possible to compile the kernel and put a label as a description in the generated debs. In the following example, in LOCALVERSION= there is the debian12 label:

    make deb-pkg LOCALVERSION=-debian12 KDEB_PKGVERSION=$(make kernelversion)-1

if you put that in the terminal with that label, the kernel will be compiled and that will appear in the deb

I am going to set it like this **(it must have no spaces and you must not use uppercase letters, strange characters, or this character “_“)** so I know it was compiled on Debian 12, and I do not worry about it being a Real Time kernel because the compilation adds that automatically.

**Note:** If you enable PAE, this will also be added automatically to the compilation. But if you disable virtualization it would be good to put it like this: “debian12-novm” to know that virtualization is disabled; these are examples, and you can also, if you wish, write something else in the label such as pae: “debian12-novm-pae”; it can be your nickname or another.

and press ENTER

and now wait a good while until the compilation finishes; it can take hours

when the debs have been generated automatically, they will be in the directory above where we compiled it:

![](images/image_033.webp)

and to install them I suggest doing the following:

## INSTALLING THE KERNEL DEB PACKAGES

We only need two, the ones that have headers and image in the name, except for the file that contains dbg and the one that contains libc-dev, so the best thing is to take those two and put them inside another folder, and when we have them there, install them with:

    sudo dpkg -i *.deb

## Requirements to install on another freshly installed Linux

If you want to install these debs on another Linux, you must install the gcc package:

    sudo apt install gcc dkms

because otherwise it will not be possible to install

then **restart**

## Choosing the RT kernel when starting the computer

When starting the Operating System, when GRUB appears, press the down arrow on the Advanced option and there choose the kernel we have compiled

## Testing whether it detects my SD card

I wanted to test both, since my Dell Inspiron 1750 laptop has an SD memory card reader and it works well, which is good (sometimes that card reader does not work in some kernel, and without it I cannot use it and for me it is essential)

I am testing it and so far it works well for me. But if at some point it does not work, there will be no choice but to buy a good card reader (I had to buy two, since the first one was not very fast; the second one does work well)

God bless you

## REFERENCES

**Cannot mount exFAT partition on some type of Linux because the kernel or another one does not have support**  
<https://facilitarelsoftwarelibre.blogspot.com/2023/02/no-se-puede-montar-particion-exfat-en-kernel-linux.html>

**Compiling the AV Linux kernel on MX Linux 21 (32-bit and 64-bit)**  
<https://facilitarelsoftwarelibre.blogspot.com/2022/04/compilando-kernel-de-av-linux-en-mx.html>

**Debian build fail due debian/certs/debian-uefi-certs.pem #54**  
<https://github.com/Frogging-Family/linux-tkg/issues/54>

**What is Kernel-PAE in Linux ?**  
<https://www.golinuxhub.com/2014/02/understanding-kernel-pae-in-linux/>

**PuppyLinux : PAE**  
<https://www.wikka.puppylinux.com/PAE>

**System configuration [Linux-Sound]**  
<https://wiki.linuxaudio.org/wiki/system_configuration#do_i_really_need_a_real-time_kernel>
