---
description: "Install WinRAR on Debian and MX Linux with PlayOnLinux or Wine to extract .rar, .zip and other archives."
tags:
  - winrar
  - playonlinux
  - wine
  - debian
  - mx linux
alternate: ES/WinRAR/20240701-instalar-winrar-con-wine/descomprimir-rar-zip
---
# How to install WinRar on Debian, MX Linux with PlayOnLinux or Wine to extract .rar or even .zip and others

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/07/como-instalar-winrar-en-debian-mx-linux.html

---

Sometimes there are .rar files that cannot be extracted with right click and "Extract here" in file managers; in that case you can use WinRAR by installing it from Wine or POL

**Note:** I have also been able to extract those files with [kde-servicemenu-extract-and-compress](https://facilitarelsoftwarelibre.blogspot.com/2024/06/no-puedo-extraer-un-archivo-rar-de-WinRar-en-Linux-Debian.html)

Download WinRar from:

<https://www.winrar.es/descargas>

on the left side are the 64-bit versions and on the right the 32-bit ones

![](images/image_001.webp)

### Step 1: Install PlayOnLinux

First, you need to install PlayOnLinux. Open a terminal and run the following commands:

    sudo apt update  
    sudo apt install playonlinux

But in any case, check in some search engine how to install it for your Linux

### Step 2: Configure PlayOnLinux

Open PlayOnLinux from the applications menu or using the following command in the terminal:

    playonlinux

or look for it in your applications

### Step 3: Install a version of Wine inside PlayOnLinux

On your Linux operating system you must install a version of Wine; to find out which one, for example use Synaptic and there look for the version of Wine the system has installed (installing PlayOnLinux also installs Wine, but only one version for the operating system) and depending on that version install a version of Wine in PlayOnLinux

In PlayOnLinux in the main window go to:

**Tools / Manage Wine versions**

and there install one, be it 32 or 64-bit

### Step 4: Install WinRAR

1.) In the PlayOnLinux window, click on **"Install a program"**. 2.) In the new window, click on **"Install a non-listed program"** at the bottom left. 3.) Select **"Install a program in a new virtual drive"** and follow the on-screen instructions, since there you must choose and check between two options: **"Use another version of wine"** and choose the one you installed, and also check **"Configure Wine"** 4.) When asked to choose an installation file, browse to the WinRAR .exe file you downloaded earlier and select it. 5.) Now, it is possible that at this moment a message appears saying in summary that **wine-mono** cannot be found; click on the **"Install"** button: If another window then appears saying that **wine-gecko** is not found, install it too (this may take some time) 6.) In the following "Wine Configuration" window, in the "Graphics" tab, put "Resolution 110". Apply and OK

**Note:** If later on, when the program is already installed and working, you do not like the font size, yes it can be changed to another resolution, for example: 100, or 120 

### Step 5: Run WinRAR

Once installed, you will be able to find WinRAR in the list of installed programs in PlayOnLinux. Simply select it and click "Run".

### To install WinRAR with Wine

install Wine by searching the internet for how to install it on your Linux distribution, and if your Linux distribution has it well integrated it will be enough to right-click the WinRar executable and open it with Wine and follow the installation instructions, but if not, type the word wine in a terminal leaving a space and then drag the WinRar executable you downloaded there and press Enter and install it

God bless you
