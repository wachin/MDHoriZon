---
description: "Correctly install PlayOnLinux on Ubuntu, Linux Mint and antiX Linux 32-bit and 64-bit with the right commands for each distribution."
tags:
  - playonlinux
  - wine
  - ubuntu
  - linux mint
  - antix
alternate: ES/PlayOnLinux/20200728-instalar-playonlinux-correctamente/ubuntu-mint-antix-32-64
---
# How to correctly install PlayOnLinux on Ubuntu, Linux Mint, antiX 32 and 64-bit

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/04/como-instalar-correctamente-playonlinux.html

---

    ****Ubuntu**
    The following commands are only for Ubuntu and Ubuntu flavours,
    you must NOT use them on other Linux distributions.

    For 64-bit Ubuntu 14.04, 16.04, 18.04, 20.04 **
    sudo apt-get install playonlinux
    **For 32-bit Ubuntu 14.04, 16.04**
    sudo apt-get install playonlinux
    **Note: You realize that in Ubuntu for 64 and 32 bits only
    one command is used, yes, that is the good thing about Ubuntu, it is made to
    make things easy, yes, like no other Linux distribution,
    too bad they no longer make the 32-bit distribution**

**Downloads:**  
[Ubuntu](https://ubuntu.com/)  
[Ubuntu flavours](https://ubuntu.com/download/flavours)  

    ****Linux Mint**
    The following commands are only for Linux Mint, I have tested it on
    the version "Linux Mint 19.3 Cinnamon 64-bit" so it should work
    on the other Linux Mint versions such as MATE and XFCE, which are inside
    each version whose "Package base" is Ubuntu.

    The following commands for Linux Mint must NOT be used on other 
    Linux distributions:

    For 64-bit Linux Mint **
    sudo apt-get install playonlinux winehq-stable wine32:i386
    **For 32-bit Linux Mint**
    sudo apt-get install playonlinux winehq-stable
    **Note: Linux Mint has a version based on Debian which is called
    LMDE and at this moment they are on version 4 named Debbie, 
    the commands above most likely will not work there.

    Note 2: There will no longer be 32 bits in Linux Mint 20, but it is possible 
    that the Linux Mint Debian version still has 32 bits.**

**Downloads:**  
[Linux Mint 19.3 "Tricia" - Cinnamon (64-bit)](https://www.linuxmint.com/edition.php?id=274)  
[Linux Mint LMDE 4 Debbie](https://www.linuxmint.com/download_lmde.php)  
[Linux Mint Releases (inside XFCE, MATE versions)](https://www.linuxmint.com/download_all.php)  

    ****antiX Linux**
    The following commands are only for antiX Linux, I have tested them
    on 32-bit antiX 17 and 64- and 32-bit antiX 19 and you must NOT use them on 
    other Linux distributions

    For 64-bit antiX 17 and 19 **
    sudo apt-get install playonlinux wine wine32:i386

    **For 32-bit antiX 17 and 19**
    sudo apt-get install playonlinux wine

    **Note: As of this date, April 8, 2020, antiX 17 (which is based on Debian 9 Stretch)
    has been archived, the same as Debian 9 Stretch, but even so it can still be obtained, only
    that it does not have the most current programs and for me the antiX 19 interface is better**

**Download** [antiX Linux:](https://antixlinux.com/download/)   
[antiX 19](https://sourceforge.net/projects/antix-linux/files/Final/antiX-19/)  
[antiX 17](https://sourceforge.net/projects/antix-linux/files/Final/antiX-17.4/)  
[Downloads root](https://sourceforge.net/projects/antix-linux/files/)  

Note: If you liked the design of my little boxes, they are publicly available on [my Sólo Learn profile](https://www.sololearn.com/Profile/5585489); you can see the code separately at:  

How to correctly install PlayOnLinux on Ubuntu  
<https://code.sololearn.com/WJd859ZLBetf>  

How to correctly install PlayOnLinux on Linux Mint  
<https://code.sololearn.com/WEEyt1ND6FZS>  

How to correctly install PlayOnLinux on antiX  
<https://code.sololearn.com/W8eHz0h5ZeHM>  
