---
description: "Install Mp3tag on Linux with Wine and set up Foobar2000 as the audio player so the program does not freeze."
tags:
  - mp3tag
  - wine
  - linux-mint
  - foobar2000
  - playonlinux
alternate: ES/Mp3tag/20231001-mp3tag-con-wine/instalar-en-linux
---
# How to install Mp3tag on Linux with Wine

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2023/10/como-instalar-mp3tag-en-linux-con-wine.html

---

Mp3tag works very well on Linux with Wine; you can install it in the following two ways:

**- With Wine.-** The version of Wine that comes in the repositories of your Linux distribution; this has the advantage that when you right-click on an .exe, the option to install with Wine appears (on MX Linux and Ubuntu it should appear, since they are quite careful about making everything work), but since one can install many programs this way, there is a possibility that one of them could modify something in the registry and that this could affect one of the programs, making it not work properly, or not open; it is a rare possibility but it could happen, and that is unthinkable for a production program. If you install it with Wine, if you have nothing else installed it should work (if you have some other program installed, I do not know)  

**- With PlayOnLinux.-** which is a graphical interface for Wine that can install several versions of Wine; this has the advantage that it can install one or several programs in isolation, which will avoid the possibility that when installing some other Windows application it could modify something in the Windows registry and make it not work properly; in theory that could not happen because it is isolated. Another advantage is that you can install several versions of Wine and several versions of the program (you can even launch several versions of the program and have them open), and also, since Wine can emulate some versions of Windows, the variables are larger and there are more possibilities of making such and such a Windows program work, but as you can see, having many more variables means you have to learn much more. If you would like to install it with PlayOnLinux, click [here](https://facilitarelsoftwarelibre.blogspot.com/2022/02/como-instalar-mp3tag-en-linux-en-playonlinux-con-wine.html).   

In this tutorial we are going to install it with Wine.

## VIDEO

[Watch the video on YouTube](https://www.youtube.com/watch?v=hSPF60SOkFg)

## IMPORTANT (PLEASE READ)   

For this installation, let me explain: you have to install a Windows audio player so that mp3tag does not freeze; this is because when one accidentally double-clicks quickly on the name of an mp3, it can inadvertently open in the audio player, but since none is installed in Wine, it would freeze.

## DOWNLOADS

The following is required   

[mp3tag.de](http://mp3tag.de)

<https://www.mp3tag.de/download.html>

![](images/image_001.webp)

in the image above I show you that there are two downloads: if you use a [32-bit Linux](https://facilitarelsoftwarelibre.blogspot.com/2020/01/los-ultimos-linux-32bits.html), download the 32-bit one, and if you use 64-bit, the x64 one. Note: This screenshot could change over time

## Audio Player

I do this installation with foobar2000 (it could be done with some other one that works in Wine, but this is the one I use)  

**Foobar2000**

**<https://www.foobar2000.org/download>

![](images/image_002.webp)

in the image above I show you that there are two downloads:  

**Latest stable version** = latest stable 32-bit and 64-bit version

if you use a [32-bit Linux](https://facilitarelsoftwarelibre.blogspot.com/2020/01/los-ultimos-linux-32bits.html), download the 32-bit one, and if you use 64-bit, the 64-bit one. 

**Note**: If you do not like foobar2000, you could try:  

**Aimp**

<https://www.aimp.ru/?do=download>  

but I recommend Foobar2000 because it is lighter (and you will have to adapt this tutorial for Aimp)

**Note:** Always use the same architecture for both programs (Mp3tag and the audio player); that is, if you are going to use 32-bit, both programs must be 32-bit, and likewise if you use 64-bit.

**Tested on**

- Linux Mint 21 Vanessa 

## Wine installation   

If you are going to use Wine, I recommend that you install it from your distribution's software center

Example:

### **In [Linux Mint 21](https://linuxmint.com/)**

install Wine from the software center:

![](images/image_003.webp)

**Note**: If it does not appear as in the image above, there is a magnifying glass where you can type the name wine   

also follow the following tutorial:

**How to install Wine on Linux Mint 21 Vanessa, and enable the right-click Open with Wine in Nemo for .exe and .msi executables**  
<https://facilitarelsoftwarelibre.blogspot.com/2023/10/como-instalar-wine-en-linux-mint-21.html>  

which I think could also be useful for Ubuntu

#### During installation on Ubuntu, this may appear (if you use this tutorial for Ubuntu):

![](images/image_004.webp)   

move with the [arrow keys](https://es.wikipedia.org/wiki/Tecla_de_direcci%C3%B3n) and then confirm with the [spacebar](https://es.wikipedia.org/wiki/Barra_espaciadora) so that it accepts the license and continues:

![](images/image_005.webp)

### **To install Wine on [MX Linux](https://mxlinux.org/)** or [antiX](https://antixlinux.com/)

install it from the software center:

![](images/image_006.webp)

that image above is from the xfce4-appfinder application launcher, but the icon will look like that anyway 

once open, search in:

**Misc - Wine**  

and install it:  

![](images/image_007.webp)

in the image above it shows "Uninstall" for me, that is because I had already installed it; if you use MX Linux it will show "Install" for you, install it.

On some other Linux distribution you should investigate how to install Wine if it does not work well for you.   

### Configuring the Wine resolution

Click on:

click on Configure Wine

![](images/image_008.webp)

**Note**: In case the Wine configuration menu does not appear, put in the terminal:

    winecfg

once the window is open

In the following "**Wine Configuration**" window, in the "**Graphics**" tab, set "**Resolution 110**":

![](images/image_009.webp)

**Apply and OK  

Note: If later, when the program is already installed and working, you do not like the font size, you can change it to another resolution, for example: 100, 105, or 120   

now look for the installer and right-click it and open with Wine:

![](images/image_010.webp)

**Note:** If you use another Linux based on Debian or Ubuntu and Wine does not appear when you right-click a Windows .exe executable, see the following tutorial to fix it:

**Opening a .exe executable with right-click in the context menu does not appear in the Linux file manager** <https://facilitarelsoftwarelibre.blogspot.com/2021/06/asociar-ejecutable-exe-de-windows-con-clic-derecho-de-administradores-de-archivos.html>

and install mp3tag:

![](images/image_011.webp)

next, next:

![](images/image_012.webp)

next, install, and at the end close the end-of-installation window  

## I**NSTALL AUDIO PLAYER**

Right-click on Foobar2000:

![](images/image_013.webp)

and install it:  

![](images/image_014.webp)

next, next, install:  

![](images/image_015.webp)

if you wish, launch it:

![](images/image_016.webp)

but after testing it, close it.   

Well, now open mp3tag:

![](images/image_017.webp)

and open some mp3 files

![](images/image_018.webp)

now, I advise you to click on the root:

![](images/image_019.webp)

if you click on home there:

![](images/image_020.webp)

inside there is a folder with your user name, in my case it is:

![](images/image_021.webp)

when I go in there I find all my files:

![](images/image_022.webp)

but in my case I have the files on another partition (the partition must be mounted for it to appear; this is done by clicking on the partition in the file manager you use), so I close that window, repeat the process and go into media:

![](images/image_023.webp)

and there in my user and the folder:

![](images/image_024.webp)

in my case the next folder is, and click on Open:

![](images/image_025.webp)

and click on "Open":

![](images/image_026.webp)

and the mp3 files have been loaded:

![](images/image_027.webp)

## Configure mp3tag to open files with Foobar2000

Click on:

File / Options ...

![](images/image_028.webp)

or in earlier versions the option is in:

Tools / Options

![](images/image_029.webp)

there click on:

Tools / New

![](images/image_030.webp)

there click on the folder of the path:

![](images/image_031.webp)

then click on My PC:

![](images/image_032.webp)

and double-click on C:  

![](images/image_033.webp)

and double-click on:

**Program Files**

![](images/image_034.webp)

**Explanation.-** Since I am on a 64-bit Operating System called Linux Mint 21 Vanessa it appears like this, but if you did this installation on a 32-bit Linux Operating System such as MX Linux 21 32-bit, then it will appear like this for you:

![](images/image_035.webp)

either way, double-click on:

**foobar2000**

![](images/image_036.webp)

By the way, if you make a mistake you can go back to the previous directory with:   

![](images/image_037.webp)

and double-click the executable

**foobar2000.exe**

![](images/image_038.webp)

and a small window will open:

![](images/image_039.webp)

and set it like this:  

Name: Foobar2000  
Parameter: "%_path%"  
Check: for all selected files

The following is how it will look on a 64-bit Linux Operating System such as [Linux Mint 21 Vanessa](https://linuxmint.com/edition.php?id=299):

![](images/image_040.webp)

and OK and check it  

Use the special program on double click:

![](images/image_041.webp)

and choose:

Foobar2000

![](images/image_042.webp)

and **OK**

**Note:** If you forgot to click any of these options, you can go back to the menu and edit them and leave them as I ask.   

Now double-click any sound file (I say this because that is what made Mp3tag freeze on Linux under Wine, since sometimes you accidentally double-clicked one of the names of some audio):

![](images/image_043.webp)

and here is an image while it plays in Foobar2000

![](images/image_044.webp)

Ah, in case you wonder, right-clicking an mp3 inside mp3tag and opening does not work:

![](images/image_045.webp)

I do not know how to make it work so that it opens Foobar2000, but since we are on Linux we can also use as players:

- Audacious
- Rhythmbox
- Clementine, etc  

## Change the font size of the Mp3tag and Foobar2000 applications

It can be changed from:

![](images/image_046.webp)

and there change the values:

![](images/image_047.webp)

or you can put, for example:

105 

or others, you can try  

God bless you  

## REFERENCES   

Install e-Sword 12.2.0 on Linux with PlayOnLinux (wine 3.0.1)  
<https://facilitarelsoftwarelibre.blogspot.com/2019/12/instalar-e-sword-en-linux-con-playonlinux.html>

User-defined Tools - Howto / FAQ (Frequently Asked Questions) - Mp3tag Community  
<https://community.mp3tag.de/t/user-defined-tools/966/7>

Mac Audio Problem - Support - Mp3tag Community  
<https://community.mp3tag.de/t/mac-audio-problem/18350/7>

Mp3tag Help - Configuration > Tools  
<https://help.mp3tag.de/options_tools.html>

Wine  
<https://help.ubuntu.com/community/Wine>
