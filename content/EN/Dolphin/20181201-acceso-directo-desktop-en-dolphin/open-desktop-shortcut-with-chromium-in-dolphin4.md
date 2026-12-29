---
description: "How to open a .desktop Internet shortcut in Dolphin4 and how to choose Chromium, Chrome or Opera as the default browser."
tags:
  - dolphin
  - kde
  - chromium
  - desktop shortcuts
  - kdeglobals
alternate: ES/Dolphin/20181201-acceso-directo-desktop-en-dolphin/abrir-con-chromium
---
# How to open a Linux ".desktop" Internet shortcut (created by "Save as Shortcut") with the Chromium or Google Chrome browser in Dolphin4

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2018/12/como-abrir-un-archivo-de-acceso-directo.html

---

When I do a search and want to save it in my Library _(made up of Folders on my Computer)_ I save it as a Linux Internet shortcut file which has the ".desktop" extension _(doing this is better for me than saving the search as an HTML file because that takes up a lot of space, whereas a link weighs less space, ugh almost nothing)_  

I create these files with the extension:  

**Save as Shortcut - Chrome Web Store**  
<https://chrome.google.com/webstore/detail/save-as-shortcut/flehofiklehmnnolpjcamplcnmhgcbkk>  

That extension works for the Chromium or Google Chrome or Firefox Web Browsers and creates Internet shortcut files for Windows, MAC and Linux. But in this post I will limit myself to Linux  

**Web browser that opens ".desktop" files by default in the Nautilus, Caja, Nemo file managers**  
The browser you have by default in your operating system will be the one that, when you double-click a .desktop file, opens it in Nautilus, Caja or Nemo. For example, in the following image I have two direct links to Internet pages seen from the Nautilus file manager:  

![](images/image_001.webp)  

when I click and press ENTER on one of them it will open, in my case, Chromium since I have it selected in my Linux operating system as my Default Web browser. See the following posts:  

**Set Google Chrome or Chromium as the Default Web Browser**  
<https://facilitarelsoftwarelibre.blogspot.com/2018/10/poner-google-chrome-o-chromium-como.html>  

**How to set Firefox as the default Web Browser (Default))**  
<https://facilitarelsoftwarelibre.blogspot.com/2018/10/como-poner-firefox-como-predeterminado.html>  

**The problem**  
It happens that I do not use the Kubuntu or KDE Neon operating systems or any operating system based on KDE, so when I configure my default Web browser this configuration does not reach Dolphin4 because it is not integrated into the operating system, and the same happens with other [official derivatives](https://www.ubuntu.com/about/about-ubuntu/flavours): [Lubuntu](http://lubuntu.me/), [Ubuntu Budgie](https://ubuntubudgie.org/), [Ubuntu Kylin](http://www.ubuntukylin.com/), [Ubuntu MATE](https://ubuntu-mate.org/), [Ubuntu Studio](http://ubuntustudio.org/), etc, so the only way to configure Dolphin 4 so that it opens by default the Web Browser I want when I click and press ENTER (or double-click) on a ".desktop" Internet shortcut is by editing the "kdeglobals" file. To do so type in the terminal (if you do not have gedit installed, install it) the following:  

    gedit ~/.kde/share/config/kdeglobals

there add this line for Chromium:  

    **[General]
    BrowserApplication[$e]=!chromium-browser**

or this one so that Google Chrome opens:  

    **[General]
    BrowserApplication[$e]=!google-chrome-stable**

or this one so that Opera opens:

    **[General]
    BrowserApplication[$e]=!opera**

**Example**  
here I put the following image for Chromium, so you can see the before:  
![](images/image_002.webp)  
and here the after:  

![](images/image_003.webp)  

Do not forget to save, then close Dolphin4 and open it again and test it.  

**Note:** This line can be added because it is assumed that you are not using Kubuntu, nor KDE Neon, nor have you installed the "plasma-desktop" package.  

**Final Note:** If you want to know which is the launcher file of your Web browser application, with your file manager go to the following path:  

/usr/bin  

if you use nautilus, in Ubuntu 18.04 the version in the repositories is 3.26.4, in this version I get there like this:  
![](images/image_004.webp)  
then:  
![](images/image_005.webp)  
then:  
![](images/image_006.webp)  
there press "Ctrl + F" and type the name of your browser and you will find its launcher  
![](images/image_007.webp)  
if you have any questions, let me know  

God bless you  
