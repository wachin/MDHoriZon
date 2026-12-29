---
description: "Tutorial to install Loquendo voices and Balabolka on Linux with PlayOnLinux and Wine 3.0.1, including MSXML3 and Hunspell."
tags:
  - balabolka
  - loquendo
  - text to speech
  - playonlinux
  - wine
alternate: ES/Balabolka/20200301-texto-a-voz-con-balabolka/loquendo-en-playonlinux
---
# Text to Speech with Balabolka and Loquendo on PlayOnLinux (Wine 3.0.1)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/03/texto-voz-con-balabolka-y-voces.html

---

How to install Loquendo voices on Linux  

TUTORIAL APPLICABLE TO:

- [Ubuntu](https://distrowatch.com/table.php?distribution=ubuntu) and all its [official flavours or derivatives](https://www.ubuntu.com/about/about-ubuntu/flavours): [Kubuntu](https://www.kubuntu.org/), [Lubuntu](http://lubuntu.me/), [Ubuntu Budgie](https://ubuntubudgie.org/), [Ubuntu Kylin](http://www.ubuntukylin.com/), [Ubuntu MATE](https://ubuntu-mate.org/), [Ubuntu Studio](http://ubuntustudio.org/), [Xubuntu](https://xubuntu.org/) and unofficial ones such as: [Linux Mint](https://distrowatch.com/table.php?distribution=mint), [Elementary OS](https://distrowatch.com/table.php?distribution=elementary), [Zorin OS](https://distrowatch.com/table.php?distribution=zorin), [KDE Neon](https://distrowatch.com/table.php?distribution=kdeneon), [Pop!_OS](https://distrowatch.com/table.php?distribution=popos), [Linux Lite](https://distrowatch.com/table.php?distribution=lite), [Trisquel](https://trisquel.info/), etc. and Operating Systems based on [Debian](https://distrowatch.com/table.php?distribution=debian) such as: [MX Linux](https://distrowatch.com/table.php?distribution=mx), [Deepin](https://distrowatch.com/table.php?distribution=deepin), [antiX](https://distrowatch.com/table.php?distribution=antix), [Kali](https://distrowatch.com/table.php?distribution=kali), [Sparky](https://distrowatch.com/table.php?distribution=sparky), [Parrot](https://distrowatch.com/table.php?distribution=parrot), [Tails](https://distrowatch.com/table.php?distribution=tails), [Q4OS](https://distrowatch.com/table.php?distribution=q4os), [PureOS](https://distrowatch.com/table.php?distribution=pureos), [Voyager Live](https://distrowatch.com/table.php?distribution=voyager), [Volumio](https://distrowatch.com/table.php?distribution=volumio), [Raspbian](https://distrowatch.com/table.php?distribution=raspbian), [Whonix](https://distrowatch.com/table.php?distribution=whonix), [Slax](https://distrowatch.com/table.php?distribution=slax), [SteamOS](https://distrowatch.com/table.php?distribution=steamos), [AV Linux](https://distrowatch.com/table.php?distribution=avlinux), [SolydXK](https://distrowatch.com/table.php?distribution=solydxk), [Pardus](https://distrowatch.com/table.php?distribution=pardus), [Proxmox](https://distrowatch.com/table.php?distribution=proxmox), [Academic GNU/Linux](https://distrowatch.com/table.php?distribution=academix), [Univention Corporate Server](https://distrowatch.com/table.php?distribution=univention), [Debian Edu/Skolelinux](https://distrowatch.com/table.php?distribution=skolelinux), etc., which use [DEB](https://es.wikipedia.org/wiki/Deb) package management

and it should work on:

distributions that use the [RPM](https://es.wikipedia.org/wiki/RPM_Package_Manager) package management system such as [Fedora](https://distrowatch.com/table.php?distribution=fedora), [Red Hat](https://distrowatch.com/table.php?distribution=redhat), [OpenSUSE](https://distrowatch.com/table.php?distribution=opensuse), [CentOS](https://distrowatch.com/table.php?distribution=centos), [Scientific](https://distrowatch.com/table.php?distribution=scientific), etc

- Other Linux distributions based on [Arch Linux](https://distrowatch.com/table.php?distribution=arch) such as: [Antergos](https://distrowatch.com/table.php?distribution=antergos), [Manjaro](https://distrowatch.com/table.php?distribution=manjaro), [ArchBang](https://distrowatch.com/table.php?distribution=archbang)
- and other independent Linux distributions such as: [Gentoo](https://distrowatch.com/table.php?distribution=gentoo), [Mageia](https://distrowatch.com/table.php?distribution=mageia), [Quirky](https://distrowatch.com/table.php?distribution=quirky), [Solus](https://distrowatch.com/table.php?distribution=solus), etc.  _But there, other commands are used to install applications, which you will have to look up._

_For 64 bits_

Before continuing, I leave you a video tutorial for 64-bit Linux Mint 19.3 that I made for Raul Cruz Icaza   

![](images/image_001.webp)  

because he could not install it:  

[View embedded content](https://mega.nz/embed#!ilcH2KIB!rk_XVGsk-oqs1YxENyNTWnT4AnnAiqo7grtUZQgidiI)

**Note:** In the video I install Loquendo Director; that one can also be installed on 32 and 64 bits (except that people prefer Balabolka because the other one does not have as many options). Also, at the end of the video I realize that antiX 19 does not have pulseaudio installed (it does not use it - but the vast majority of Linux does use it-) which is necessary for the VirtualBox virtual machine, so I had to install it to be able to hear sound inside it.   

You can download the video tutorial from here:  
<https://mega.nz/#F!HwElDCpY!cPifuHZloqHpfQheXkVixQ>  

**Now here is the _tutorial made on 32-bit antiX 19_**  

**1.- Necessary Downloads (they work for 32 and 64 bits):**

**DOWNLOAD LOQUENDO 2019 - [ SPANISH ] Speak what you write | ( ALL THE VOICES ) - YouTube**  
<https://www.youtube.com/watch?v=-Kyli6r1ppw>  

![](images/image_002.webp)  

**Note:** When you download .exe or .msi installers, keep them inside one or two folders; do not put them inside folders and other folders inside other folders, because then the path will become very long and it is possible you will not be able to install it.  

**Download Balabolka** from:  

<http://www.cross-plus-a.com/es/balabolka.htm>  

![](images/image_003.webp)  

once downloaded, unzip the zip  

![](images/image_004.webp)  

#### 2.- Install PlayOnLinux

#### Enter the following in a terminal to:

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

**MESSAGE DURING INSTALLATION**  
During installation this may appear:  

![](images/image_005.webp)  

move with the [arrow keys](https://es.wikipedia.org/wiki/Tecla_de_direcci%C3%B3n) and then confirm with the [spacebar](https://es.wikipedia.org/wiki/Barra_espaciadora) so that it accepts the license and continues:  

![](images/image_006.webp)  

these are some Microsoft fonts that it is necessary to install.  

**Note:** The installation command mentioned above is for Ubuntu and Debian derivatives. For other Linux operating systems, check on the Internet.  

#### **3.- INSTALL A VERSION OF WINE 3 ON PLAYONLINUX**

**Important Note:**  

- Linux operating systems after 2018 can only correctly run in PlayOnLinux versions of Wine from 2.16  _(in the tests I have done)_ and more precisely version 3.0.1 onward (do not use 3.0 because that one does not put an icon on the application)  
- Linux operating systems before 2018 can run versions of Wine 1.7, 1.8, 1.9, 2.0 in addition to the new versions 3.0.1, 3.15, etc. as far as they are available  _(the newer versions cannot be installed on Linux operating systems before 2018)_ in PlayOnLinux.  

For this tutorial we will use version **Wine 3.0.1** because in this version e-Sword works well in all the tests I have done  _(_ on Linux before 2018 and after 2018).  

In PlayOnLinux, in the main window go to:  

**Tools** /**Manage Wine versions**  

![](images/image_007.webp)  

By the way, if you use a **64-bit Linux operating system** two tabs will appear, **install there as it appears by default** (that is, in the x86 one):  

![](images/image_008.webp)  

In my case I am using a 32-bit Linux operating system and only one tab appears, to install it:  

![](images/image_009.webp)  

in the image above I am going to install version **3.0.3** since I have some installed and I do not have 3.0.1 available  

A window will appear and click Next, then the next progress window:  

![](images/image_010.webp)  

**Note:** I ask you to install this version because the program works well here, but make sure that version is not being used by another program you have installed (because when you have installed some programs in PlayOnLinux, the versions we have used must not be used again):  

![](images/image_011.webp)  

**Note:** The padlock only appears in modern versions of PlayOnLinux  

**4.- INSTALL BALABOLKA**  

In PlayOnLinux click on the + and click on: "Install a non-listed program", **Next, Next, Next** and on "**Install a program in a new virtual drive** " and give it a name, for example:  

**balabolka2wine3**  

choose:  

**-Use another version of wine**  
**-Configure wine**  

In wine version choose the 3.x.x you installed  

in the "**Wine Configuration** " window click on the "**Graphics** " tab and set "**Resolution 120** (or the best for your monitor), and click **Apply** and **OK**  

click on the "**Browse** " button and look for the **setup.exe** installer, click "**Next** " and install it, and at the end close the installation completion window. **When installation finishes** uncheck the option to run after installing  

When the following window appears, create the shortcut for:  

**balabolka.exe**  

Give it the name:  

**Balabolka (wine 3.0.3)**  

then when the window appears again, tell it:  

**"I do not want to create another shortcut"**  

and **next**  

[View embedded content](https://draft.blogger.com/video.g?token=AD6v5dysW3OMsEoeu6XjHhb_5wu3ECOXc5r8-tBem6Ld08BMtnnSUE5EikBLRI8q_I5Rw5nN6shUivD0WKNCjcxCPX6p_pNAftca3a5l1sTfxXBZ3WAFVi7XaLb4oOe3zKmC423xWGGd&origin=facilitarelsoftwarelibre.blogspot.com)

**5.- INSTALL LOQUENDO VOICES**  

To install the program we have downloaded, in PlayOnLinux click on the nut and click on the "**Miscellaneous** " tab and click on "**Run a .exe file on this drive** " and look for the file and follow the instructions in the following video:  

[View embedded content](https://draft.blogger.com/video.g?token=AD6v5dx9zkGfoPcEd4JSu00PohoNkDhX1uFuz02SV2wwSvctB5_yZiiCJcFD4RwKAwLTOtINhbw4GMKW0fHpY79BCF0PZ7Id7xAsCjWGriWGq9eyjMkVoBTrF6vhIHfJPX33CZFXPrks&origin=facilitarelsoftwarelibre.blogspot.com)

Note: In the video I name it "balabolka (Wine 3.0.3)", but I should have given it a nicer name such as:  

**Balabolka + Loquendo Voices (Wine 3.0.3)**  

**But yes, it is possible to change the name of the virtual drive like this:  

![](images/image_012.webp)  

and write the name we want:  

![](images/image_013.webp)  

and now yes:  

![](images/image_014.webp)  

**6.- INSTALL THE MSXML3 COMPONENT**  

In the "Install Components" tab look for msxml3 and install it:  

[View embedded content](https://draft.blogger.com/video.g?token=AD6v5dw1NoTIEQ5WCdaNXAs6rSBG2F1Oa1XNU4mJAckrHgFc9Mlr25Si8q61jupgUGVZsuqOmar6kkLQWm8hp7DnbKjVq-PPj7lpFCnAOSDZSMyU1KOnnuU4p9quYOBdGEyxtGIeywPq&origin=facilitarelsoftwarelibre.blogspot.com)

**Thank-you Note:** Indirect thanks to whoever answered the message about [OLE error 80004001 ](https://ubuntuforums.org/showthread.php?t=1727499) which, although it was not for Balabolka, worked (there it says that msxml3 must be installed)  

**7.- INSTALL HUNSPELL**  

Look for hunspell at:  

<http://www.cross-plus-a.com/es/balabolka.htm>  

This is necessary in order to correct spelling; it is at the end of the page, there you must look for the language you need, for example I need Spanish and English:  

![](images/image_015.webp)  

click on it so that the .zip file can be downloaded, then unzip it so that you can have the executable  

Install it right there in "**Miscellaneous** ", in:  

"**Run a .exe file on this drive** "  

and look for the executable you need and install it:  

[View embedded content](https://draft.blogger.com/video.g?token=AD6v5dyKqMD4fA4_S2ITm_ImI7owc9wDHlqoy4K6m09tRaSAltswWEcNEo6ag0S1jc2Xdy6_s9sKMc-GQ_5Dn5uyBTepX3iPYii5HF4RTAWrNAFG4bQKoetbhgj55vxvZs5bz5S0fYw&origin=facilitarelsoftwarelibre.blogspot.com)

**8.- INSTRUCTIONS FOR USE**  

Open Balabolka this way:  

![](images/image_016.webp)  

wait until it opens, and look in the SAPI 4 tab and there they are:  

![](images/image_017.webp)  

The best quality ones are the "44100L" ones, and click on the "Read aloud" button (this with some text you have written or pasted):  

![](images/image_018.webp)  

**9.- HOW TO HIGHLIGHT WORDS WITH ERRORS**  
It can be configured so that words we write incorrectly can be distinguished; do this:  

![](images/image_019.webp)  

then check where I indicate with the arrows:  

![](images/image_020.webp)  

and afterwards the wrong words will appear like this:  

![](images/image_021.webp)  

**Note:** When you close Balabolka do not be scared if it does not appear afterwards; it will be saved here:  

![](images/image_022.webp)  

and the following video so you can see that it works for me on 32-bit antiX 19 (it is based on Debian 10 Buster):  

[View embedded content](https://draft.blogger.com/video.g?token=AD6v5dyvhkZ33l_D1DE5AG8UUy8xWNoySHHOhha2b8VKjzUG-SFzxiB8Jl9Z0WHGLA9p8eX7Hq_KfbpA4NNuwdnXP_6CqW_d8rYWfQLec_tFFE9rpFpww5rApCNmN30dT6tonTrjyXM_&origin=facilitarelsoftwarelibre.blogspot.com)

And to close the program do like this:  

![](images/image_023.webp)  

Because otherwise it stays hidden as an icon.  

**TO CONVERT THE TEXT TO MP3**  
Click on this icon:  

![](images/image_024.webp)  

Let me know any questions  

God bless you
