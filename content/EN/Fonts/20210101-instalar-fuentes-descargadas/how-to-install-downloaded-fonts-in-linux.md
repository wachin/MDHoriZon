---
description: "Guide to installing fonts downloaded from the Internet on Linux in the .fonts folder, with an analysis of Debian and Ubuntu repository fonts."
tags:
  - fonts
  - linux
  - debian
  - ubuntu
  - fc-cache
alternate: ES/Fuentes/20210101-instalar-fuentes-descargadas/analisis-de-fuentes-debian
---
# How to install fonts downloaded from the Internet on Linux + Analysis of the fonts in the Debian and Ubuntu repositories: IBM, Noto, Liberation, DejaVu, Bitstream Vera, Freefont

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/01/como-instalar-fuentes-tipograficas-en-linux.html

---

There are many sites on the Internet from which fonts can be downloaded, for example:

**LibreOffice PortableApps.com Font Collection**

<https://sourceforge.net/projects/portableapps/files/Fonts/>
**Google Fonts**  
<https://fonts.google.com/>  

**1001 Fonts ❤ Free Fonts Baby!**  
<https://www.1001fonts.com/>  

**DaFont - Download fonts**  
<https://www.dafont.com>

**1001 Free Fonts | Download 60000 Fonts**
<https://www.1001freefonts.com/>

**Download Free Fonts - Urban Fonts**
<https://www.urbanfonts.com/es>  

**Free fonts - 100% free**  
<https://fontmeme.com/fuentes/fuentes-gratis/>

**100 of the best free fonts to download (Yes, FREE!)**
<https://www.canva.com/es_mx/aprende/100-fuentes-gratuitas/>

**TOP 10 FREE FONTS you must have in 2021**  
<https://www.behance.net/gallery/87667103/Emberly-Free-Typeface-54-Styles>

**35 free fonts to download**  
<https://vidaextrema.org/tipografias-gratuitas/>

**Free Fonts**  

<https://www.creativefabrica.com/es/freebies/free-fonts/>   

the following is a tutorial so that you know the best way to install fonts on Linux  

Enable viewing hidden files on Linux for installing the fonts in your user account (in HOME)  

I always install the fonts I look for on the Internet in HOME for my user; on Linux, in your favorite file manager you must be able to see the hidden files in your HOME (whatever type of Linux you use, it will work for you), examples of keyboard shortcuts for some of them such as:

Thunar **Ctrl + H**

Nemo **Ctrl + H**

Caja **Ctrl + H**  

Nautilus **Ctrl + H**

PCmanFM**Ctrl + H** **

Dolphin **Alt + .**

Krusader **Alt + .**   

Double Commander **Ctrl + .**  

## Put the fonts in .fonts

After downloading the fonts and extracting them (if they had to be extracted), put them in this location

If this is the first time you install any Linux, most likely that folder will not appear, so you will have to create it, for example with the Caja file manager:

![](images/image_001.webp)

I name it .fonts  

![](images/image_002.webp)

press Enter. Once created, you must enter there and I recommend that you create a folder or folders with names that describe your different fonts. 

In the following images you will see the folders I have:

![](images/image_003.webp)

and in details view:

![](images/image_004.webp)

and inside my "Mono Fonts" folder I have subfolders:  

![](images/image_005.webp)

I have used them this way on Linux for as long as I can remember

### **About updating the font cache in HOME (for your user)**  

If you wish, put the following in a terminal:

    fc-cache -fv 

although what I always do is close the program I am using, e.g.: Inkscape, WPS Office, LibreOffice, Gimp, etc. and open it again and the fonts already appear. We could put that command in some notes program to have it there at hand in case we need it at some point

## Installing the fonts on the system

I almost never install fonts on the system, because since I am always checking something about fonts, making a small tutorial or something, it is not convenient for me to do so; but if you need to do it, you have to put them in the path:

/usr/share/fonts/truetype/

and that must be done as Super user; you could install pcmanfm to launch it as super user with sudo pcmanfm and use it to copy the fonts there into some folder

and then update the font cache:

    sudo fc-cache -fv 

We could put that command in some notes program to have it there at hand in case we need it at some point

## **The types of fonts**

Most of the font types I usually find when searching have been .ttf ([True Type Font](https://es.wikipedia.org/wiki/TrueType)) and .otf ([Open Type Font](https://es.wikipedia.org/wiki/OpenType)). If perhaps you ever find that you do not know which of the two types to use, just copy them as they come and paste them into .fonts   

## Analysis of the fonts in the Debian and Ubuntu repositories

The following are famous fonts as examples. I give you these as examples so you know how they are installed in the Operating System and their formats. They can be installed in most Linux Operating Systems; I have installed them in UbuntuStudio, Ubuntu, Kubuntu, Debian Gnome, MX Linux 19, MX Linux 21

You can install all of them at once by copying all these lines and pasting them into a terminal and pressing Enter:  

    sudo apt install fonts-ubuntu fonts-ibm-plex fonts-noto-core \  
         fonts-liberation fonts-dejavu-core ttf-bitstream-vera \  
         fonts-freefont-ttf

### In the following analysis we will use Synaptic

If you do not have it installed, install it:   

    sudo apt install synaptic

and I will also put the links to the packages from the Debian and Ubuntu pages

The [Ubuntu](https://design.ubuntu.com/font/) font:  

<https://packages.debian.org/fonts-ubuntu>  

<https://packages.ubuntu.com/fonts-ubuntu>

![](images/image_006.webp)

The [IBM](https://www.ibm.com/plex/) font comes with woff2 ([Web Open Font Format](https://es.wikipedia.org/wiki/Web_Open_Font_Format)) and ttf:

<https://packages.debian.org/fonts-ibm-plex>  

<https://packages.ubuntu.com/fonts-ibm-plex>  

![](images/image_007.webp)

Google's [Noto](https://www.google.com/get/noto/) fonts here are only in ttf:

<https://packages.debian.org/fonts-noto-core>  

<https://packages.ubuntu.com/fonts-noto-core>  

![](images/image_008.webp)

Red Hat's [Liberation](https://www.redhat.com/es/blog/liberation-fonts) too:

<https://packages.debian.org/fonts-liberation>  

<https://packages.ubuntu.com/fonts-liberation>  

![](images/image_009.webp)

Likewise [DejaVu](https://dejavu-fonts.org/):

<https://packages.debian.org/fonts-dejavu-core>  

<https://packages.ubuntu.com/fonts-dejavu-core>  

![](images/image_010.webp)

[  
Bitstream](https://en.wikipedia.org/wiki/Bitstream_Inc.) Vera also:  

<https://packages.debian.org/ttf-bitstream-vera>  

<https://packages.ubuntu.com/ttf-bitstream-vera>  

![](images/image_011.webp)

FreeFont too:

<https://packages.debian.org/fonts-freefont-ttf>  

<https://packages.ubuntu.com/fonts-freefont-ttf>  

![](images/image_012.webp)

So if you ever get a font that comes in several formats, put them in .fonts just as they come, since the operating system will do the rest, do not worry.  

## Installation example, Emberly font  

The YouTuber [Marco Creativo](https://www.youtube.com/channel/UCVRfMlEbVj5kTwDfl1JQW6w) made a video about "[TOP 10 FREE FONTS you must have in 2021](https://youtu.be/tGgoRgsA1Co)"; about this I made [a tutorial](https://facilitarelsoftwarelibre.blogspot.com/2021/01/top-10-fuentes-tipograficas-gratis.html) (because I could not download one of those fonts), there is an interesting font that comes in several formats:

<https://www.behance.net/gallery/87667103/Emberly-Free-Typeface-54-Styles>

![](images/image_013.webp)

and in details view:

![](images/image_014.webp)

so as you can see, that is how I have placed it inside .fonts 

so the whole path is (in my case):

.fonts/10 tipografias Marco Creativo/Emberly v1.3

## Installing a font from CreativeFabrica

From:   

<https://www.creativefabrica.com/es/product/new-pose/>  

I download it and extract it into a folder that I gave that same name:

![](images/image_015.webp)

and view in Inkscape:

![](images/image_016.webp)

**Note:** This New Pose font does not work in WPS Office  

### God bless you

**REFERENCES:**

**FontForge - Wikipedia**  
<https://en.wikipedia.org/wiki/FontForge>

**OpenType - Wikipedia, the free encyclopedia**  
<https://es.wikipedia.org/wiki/OpenType>

**TrueType - Wikipedia**  
<https://en.wikipedia.org/wiki/TrueType>   

**The Web Open Font Format (WOFF) - Developer guides | MDN**  
<https://developer.mozilla.org/en-US/docs/Web/Guide/WOFF>  

**Adding New Fonts to Your System**  
<https://community.linuxmint.com/tutorial/view/29>

![](images/image_017.webp)
