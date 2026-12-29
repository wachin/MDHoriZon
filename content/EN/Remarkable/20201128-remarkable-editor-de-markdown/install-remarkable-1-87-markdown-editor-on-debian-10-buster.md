---
description: "Install Remarkable 1.87, a Markdown editor, on antiX and MX Linux with Debian 10 Buster, with its dependencies, spell checker and context menu."
tags:
  - remarkable
  - markdown
  - debian 10
  - spell checker
  - antix
alternate: ES/Remarkable/20201128-remarkable-editor-de-markdown/corrector-ortografico
---
# Install Remarkable 1.87 Markdown editor on Debian 10 Buster-based Linux systems (antiX, MX Linux) + Spell checker

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/04/como-instalar-remarkable-en-debian-10.html

---

This tutorial is for Remarkable 1.87 (as of 2020-10-04 this is the solution; later, when they update it, it may no longer be necessary to do this) on antiX and MX Linux based on Debian 10 Buster, so it should work on other Linux distributions based on it

**VIDEO:**  

[Watch video on YouTube](https://www.youtube.com/watch?v=gJ8JLK1pFDM)

**DOWNLOAD:**  
<https://remarkableapp.github.io/linux/download.html>

![](images/image_001.webp)

**Note:** Install it with gdebi; if you do not know how, see this [tutorial](https://facilitarelsoftwarelibre.blogspot.com/2016/09/instalar-paquetes-deb-con-gdebi.html).   

## **INSTALL DEPENDENCIES**

There are several dependencies; go to the following address:

[https://packages.debian.org](https://packages.debian.org/)  

in "Keyword" type:

gir1.2-webkit-3.0   

in the Distribution, any of them:

![](images/image_002.webp)  

and then click on "Search" and click on "stretch (oldstable)"  

![](images/image_003.webp)  

there choose according to the architecture you need:  

![](images/image_004.webp)  

in my case I chose the 32-bit one, which is i386  

![](images/image_005.webp)  

So here are the 5 necessary dependencies:

<https://packages.debian.org/stretch/libicu57>  

<https://packages.debian.org/stretch/libjavascriptcoregtk-3.0-0>  

<https://packages.debian.org/stretch/gir1.2-javascriptcoregtk-3.0>  

<https://packages.debian.org/stretch/libwebkitgtk-3.0-0>  

<https://packages.debian.org/stretch/gir1.2-webkit-3.0>

that is the installation order; you must use [gdebi](https://facilitarelsoftwarelibre.blogspot.com/2016/09/instalar-paquetes-deb-con-gdebi.html) to install each one  

and then, finally, install the Remarkable deb:  

![](images/image_006.webp)   

**SPELL CHECKER, SEVERAL LANGUAGES**   
To install the spell checker, install:  

    sudo apt install python3-gtkspellcheck

close the program if you had it open and then open it again, and if you misspell a word the option to correct it will appear:  

![](images/image_007.webp)  

if you want to choose another spell-checking language:   

![](images/image_008.webp)  

**How to make Remarkable appear on right-click**  
In version 1.87 of Remarkable, when you right-click a .md file, the icon to open it does not appear; that is because a file is missing two lines. We are going to use Gedit  

If you do not have Gedit installed, type in the terminal:  

    sudo apt install gedit 

now type:  

    sudo gedit /usr/share/applications/remarkable.desktop

you will see the following:  

![](images/image_009.webp)  

now copy the following two lines:  

MimeType=text/markdown;text/x-rst;  
Keywords=Text;Editor;Markdown;reStructuredText;  

and paste them there:  

![](images/image_010.webp)  

and save and close:  

![](images/image_011.webp)  

now close the file manager you use — in my case I use Dolphin — and when I right-click a .md file, now it does appear:  

![](images/image_012.webp)  

God bless you 
