---
description: "Step-by-step guide to install e-Sword 12.2.0 on Linux with PlayOnLinux, Wine, its components, modules and fonts."
tags:
  - e-sword
  - playonlinux
  - wine
  - bible software
  - linux
alternate: ES/E-Sword/20190328-e-sword-1220-con-playonlinux/instalar-en-linux
---
# Install e-Sword 12.2.0 on Linux with PlayOnLinux

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/12/instalar-e-sword-en-linux-con-playonlinux.html

---

![](images/image_001.webp)

**REVIEWED 2024/07/26** Hello, I am Washington Indacochea Delgado, I am a user of a Linux Operating System, in my old days when I used Windows a lot I always had the e-Sword program installed which is a CompuBiblia and since I switched to Linux, searching, I found the way to install e-Sword on Linux and have it work well  

**TUTORIAL APPLICABLE TO:**  
- [Ubuntu](https://distrowatch.com/table.php?distribution=ubuntu) and all of its [official flavours or derivatives](https://www.ubuntu.com/about/about-ubuntu/flavours): [Lubuntu](http://lubuntu.me/), [Ubuntu Budgie](https://ubuntubudgie.org/), [Ubuntu Kylin](http://www.ubuntukylin.com/), [Ubuntu MATE](https://ubuntu-mate.org/), [Ubuntu Studio](http://ubuntustudio.org/), [Xubuntu](https://xubuntu.org/) and unofficial ones such as: [Linux Mint](https://distrowatch.com/table.php?distribution=mint), [Elementary OS](https://distrowatch.com/table.php?distribution=elementary), [Zorin OS](https://distrowatch.com/table.php?distribution=zorin), [KDE Neon](https://distrowatch.com/table.php?distribution=kdeneon), [Pop!_OS](https://distrowatch.com/table.php?distribution=popos), [Linux Lite](https://distrowatch.com/table.php?distribution=lite), [Trisquel](https://trisquel.info/), etc. and Operating Systems based on [Debian](https://distrowatch.com/table.php?distribution=debian) such as: [MX Linux](https://distrowatch.com/table.php?distribution=mx), [Deepin](https://distrowatch.com/table.php?distribution=deepin), [antiX](https://distrowatch.com/table.php?distribution=antix), [Kali](https://distrowatch.com/table.php?distribution=kali), [Sparky](https://distrowatch.com/table.php?distribution=sparky), [Parrot](https://distrowatch.com/table.php?distribution=parrot), [Tails](https://distrowatch.com/table.php?distribution=tails), [Q4OS](https://distrowatch.com/table.php?distribution=q4os), [PureOS](https://distrowatch.com/table.php?distribution=pureos), [Voyager Live](https://distrowatch.com/table.php?distribution=voyager), [Volumio](https://distrowatch.com/table.php?distribution=volumio), [Raspbian](https://distrowatch.com/table.php?distribution=raspbian), [Whonix](https://distrowatch.com/table.php?distribution=whonix), [Slax](https://distrowatch.com/table.php?distribution=slax), [SteamOS](https://distrowatch.com/table.php?distribution=steamos), [AV Linux](https://distrowatch.com/table.php?distribution=avlinux), [SolydXK](https://distrowatch.com/table.php?distribution=solydxk), [Pardus](https://distrowatch.com/table.php?distribution=pardus), [Proxmox](https://distrowatch.com/table.php?distribution=proxmox), [Academic GNU/Linux](https://distrowatch.com/table.php?distribution=academix), [Univention Corporate Server](https://distrowatch.com/table.php?distribution=univention), [Debian Edu/Skolelinux](https://distrowatch.com/table.php?distribution=skolelinux), etc., which use [DEB](https://es.wikipedia.org/wiki/Deb) package management  

**and it should work on:**  
distributions that use [RPM](https://es.wikipedia.org/wiki/RPM_Package_Manager) package management such as [Fedora](https://distrowatch.com/table.php?distribution=fedora), [Red Hat](https://distrowatch.com/table.php?distribution=redhat), [OpenSUSE](https://distrowatch.com/table.php?distribution=opensuse), [CentOS](https://distrowatch.com/table.php?distribution=centos), [Scientific](https://distrowatch.com/table.php?distribution=scientific), etc.  
- Other Linux distributions based on [Arch Linux](https://distrowatch.com/table.php?distribution=arch) such as: [Antergos](https://distrowatch.com/table.php?distribution=antergos), [Manjaro](https://distrowatch.com/table.php?distribution=manjaro), [ArchBang](https://distrowatch.com/table.php?distribution=archbang)  
- and other independent Linux distributions such as: [Gentoo](https://distrowatch.com/table.php?distribution=gentoo), [Mageia](https://distrowatch.com/table.php?distribution=mageia), [Quirky](https://distrowatch.com/table.php?distribution=quirky), [Solus](https://distrowatch.com/table.php?distribution=solus), etc. ** _But there, other commands are used to install applications, which you must look up._**  

**Note 1:** As of today, Monday, June 28, 2021, version 13.0.0 has already been out for some time at [e-Sword.net](http://e-Sword.net), and it can be installed but it requires the installation of Windows Media Player and I have only been able to install it with version 11 and making Wine imitate the Windows XP version but it does not play the Bible audios (which is what is new in [version 13](https://www.e-sword.net/changes.html) of e-Sword and only in some versions of Bibles with audio) so for this reason it is best to use e-Sword 12.2.0, for the moment until some new version comes out that can be installed and works well on Wine.  

**Note 2:** Do not skip the steps, here the order of the factors does affect the product. _If you skip the steps I do not know if e-Sword will work well for you_.   

    **MICRO SUMMARY**
    This is for someone who already understands how PlayOnLinux works:  
    - Install PlayOnLinux and there a version of Wine:  
      For Ubuntu 18.04 (comes with wine 3) and flavours, and Debian 10 Buster  
    (comes with wine 4) and derivatives of it, version 3.0.1 of Wine   
    works well  
      For Ubuntu 20.04 (comes with wine 5) and for Debian 11 Bullseye (comes with  
    wine 5) version 5 works well  
    As a general rule, in your Linux System a wine  
    package is installed, You can see the version in Synaptic and installing that one in   
    PlayOnLinux e-Sword should work well (and also somewhat older and newer   
    versions may work, that is by  
    trying).  
    - In PlayOnLinux use the 32-bit Virtual Drive type even   
    if you have a 64-bit O.S.   
    - Install e-Sword in a New Virtual Drive. In the Windows 
    version to imitate always choose Windows 7  
    - Copy e-Sword Extracted into the e-Sword folder in
      /home/Usuario/PlayOnLinux's virtual drives/esword1220winexx/drive_c/Program Files/e-Sword/
    - In the e-Sword Virtual Drive install the following components:
      mfc42
      msls31   
      wsh57
    - Set riched20 and oleaut32 as "native library, then builtin"  
    - Install modules for e-Sword  
    - Optionally install the component: FontsSmoothRGB if the letters do not look so sharp (e.g. Hebrew)

## 1.- Required downloads

**a) e-Sword 12.2.0 and e-Sword 12.2.0 Extracted**

<https://mega.nz/folder/ukNR1RDb#otYZm4_Uzn-c0n9A66Z1aQ>

**Note:** This link contains a collection of previous versions in case you want to use them.

download the .exe installer and the .tar.gz file which is a folder:

![](images/image_002.webp)  

extract the tar.gz with a right click

![](images/image_003.webp)

**Note:** The image above is with the Dolphin File Manager and with Ark to extract here.

I explain that the e-Sword Extracted .tar.gz folder is part of the content of the e-Sword .exe executable, extracted with [UniExtract](https://facilitarelsoftwarelibre.blogspot.com/2024/07/extrayendo-ejecutables-de-windows-exe-conuniextract-en-linux-en-playonlinux-o-wine.html) where I opened the e-Sword .exe and extracted it and I had to perform three extractions because it goes from one file format to another (if you extract it yourselves you will realize - I removed some repeated files). I tell you that it is possible to create an installer with that folder to make installation easier, so, if you wanted to, you could create one, I leave the instructions [here](https://youtu.be/Xkoh8e0l4BQ) (for advanced users, optional. Of course you could also create it with another type of program ).

**c) Modules**  

Install the ones I have compiled for teaching purposes (it contains the minimum necessary to be able to explain the most important features of the program):  

**Compilation of Bible, Commentary, and Dictionary Modules for e-Sword (WachoPack)**  
<https://facilitarelsoftwarelibre.blogspot.com/2018/02/biblias-para-e-sword-wachopack-2018.html>  

and the link is the same as the other one to download the modules I have compiled, only download them as a Zip because otherwise a huge number of files would be downloaded:

![](images/image_004.webp)

or  

the ones you already have  

## 2.- Install PlayOnLinux

Enter the following in a terminal for the Operating Systems below:  

### Ubuntu

The following commands are only for Ubuntu and Ubuntu flavours,

you must NOT use them on other Linux distributions:

    sudo apt-get install playonlinux

`

`Downloads:`

`

[Ubuntu](https://ubuntu.com/)

[Ubuntu flavours](https://ubuntu.com/download/flavours)  

### Linux Mint

The following commands are only for Linux Mint, I have tested it on

the version "Linux Mint 19.3 Cinnamon 64-bit" so it should work

on the other Linux Mint versions such as MATE and XFCE which are inside

each version whose "Package base" is Ubuntu.

The following commands for Linux Mint must NOT be used on other 

Linux distributions:

For 64-bit Linux Mint:

    sudo apt-get install playonlinux winehq-stable wine32:i386

For 32-bit Linux Mint

    sudo apt-get install playonlinux winehq-stable

**Note**: Linux Mint has a version based on Debian which is called

LMDE and at this moment they are on version 4 named Debbie, 

the commands above most likely will not work there, 

I have not tested it but it could work only with the commands for

Ubuntu.

**Note 2**: There will no longer be 32-bit in Linux Mint 20, but it is possible 

that the Linux Mint Debian version still has 32-bit.

**Downloads:**  
[Linux Mint 19.3 "Tricia" - Cinnamon (64-bit)](https://www.linuxmint.com/edition.php?id=274)  
[Linux Mint LMDE 4 Debbie](https://www.linuxmint.com/download_lmde.php)  
[Linux Mint Releases (inside XFCE, MATE versions)](https://www.linuxmint.com/download_all.php)  
other versions at: <https://www.linuxmint.com/>  

### antiX

The following commands are only for antiX

For 64-bit antiX 19 

    sudo apt-get install playonlinux wine wine32:i386

For 32-bit antiX 19 

    sudo apt-get install playonlinux wine

**Download** [antiX Linux:](https://antixlinux.com/download/)

[antiX 19](https://sourceforge.net/projects/antix-linux/files/Final/antiX-19/)  
[antiX 17](https://sourceforge.net/projects/antix-linux/files/Final/antiX-17.4/)  
[antiX Sourceforge Downloads](https://sourceforge.net/projects/antix-linux/files/)

### MX Linux

To install PlayOnLinux on MX Linux first install Wine, go to:

MX Install packages

![](images/image_005.webp)

and in MX Install packages click Misc and Wine:

![](images/image_006.webp)

in the image above I already have it installed, but you must click the Install button, and then enter in the terminal:

    sudo apt-get install playonlinux

Downloads:

[MX Linux]( https://mxlinux.org/ )

[MX Linux Sourceforge Downloads ](https://sourceforge.net/projects/mx-linux/files/)  

**Note:** For commands for other Linux Operating Systems you must consult Google  

#### DURING THE INSTALLATION

#### During the installation on Ubuntu this may appear:

![](images/image_007.webp)  

move with [arrow keys](https://es.wikipedia.org/wiki/Tecla_de_direcci%C3%B3n) and then confirm with the [space bar](https://es.wikipedia.org/wiki/Barra_espaciadora) so that it accepts the license and continues:  

![](images/image_008.webp)  

those are some Microsoft fonts  

### Microsoft fonts

In Ubuntu and Debian this package has the same name, but it could change in other Linux Operating Systems 

As we can see in Ubuntu the package is installed automatically:   

ttf-mscorefonts-installer  
<https://packages.ubuntu.com/ttf-mscorefonts-installer>  

![](images/image_009.webp)

but in derivatives of Debian such as antiX, MX Linux, Linux Mint Debian Edition etc. it may or may not be installed automatically, as in the following image on MX Linux 21:

![](images/image_010.webp)

you can search for the package there in Synaptic with that name and if it is not installed you must install it, or also from a terminal (Synaptic must be closed):  

    ttf-mscorefonts-installer

the package on the Debian page is at:

<https://packages.debian.org/ttf-mscorefonts-installer>  

this installs the fonts:  

      Andale Mono
      Arial Black
      Arial (Bold, Italic, Bold Italic)
      Comic Sans MS (Bold)
      Courier New (Bold, Italic, Bold Italic)
      Georgia (Bold, Italic, Bold Italic)
      Impact
      Times New Roman (Bold, Italic, Bold Italic)
      Trebuchet (Bold, Italic, Bold Italic)
      Verdana (Bold, Italic, Bold Italic)
      Webdings

e-Sword has a font option, there if one wanted to use others of those that come in e-Sword we could also use these from this list.

## **3.- INSTALL A VERSION OF WINE IN PLAYONLINUX**

It is necessary to install a version of Wine in PlayOnLinux:  

For Ubuntu 18.04 Bionic ([comes with wine 3](https://packages.ubuntu.com/bionic/wine-stable)) and flavours, and Debian 10 Buster  
([comes with wine 4](https://packages.debian.org/buster/wine)) and derivatives of it, version 3.0.1 of Wine   
works well

For Ubuntu 20.04 Focal ([comes with wine 5](https://packages.ubuntu.com/focal/wine)) and for Debian 11 Bullseye ([comes with wine 5](https://packages.debian.org/bullseye/wine)) so version 5 works well  

As a general rule, in your Linux System a package is available to install  
wine, You can see the version in Synaptic, for example in MX Linux 21 (based on Debian 11 Bullseye) it comes with wine 5, in the following image already installed:  

![](images/image_011.webp)

so, installing in PlayOnLinux a version of wine that is available for installation, e-Sword should work well

Somewhat older and newer versions may also work; that is by trying:

#### **Tests I have done with different versions of wine on different Linux:**

- Linux Operating Systems after 2018 can only correctly run in PlayOnLinux Wine versions from 2.16 onward _(in the tests I have done)_ and more precisely version 3.0.1 and later (do not use 3.0 because it does not put an icon on the application)  
- Linux Operating Systems before 2018 can run Wine versions 1.7, 1.8, 1.9, 2.0 in addition to the new versions 3.0.1, 3.15, etc. up to where they are available _(the newest versions of wine cannot be installed on Linux Operating Systems before 2018)_ in PlayOnLinux

and they can also, if they wish to do so, do their own tests.

#### **Instructions to install wine in PlayOnLinux**  

For this tutorial I will use version **Wine 3.0.1** because of what I did on 32-bit MX Linux 19 based on Debian 10 Buster (you must choose the one necessary for your Linux Operating System as we saw before)

**Note:** If you wanted to, you could use some of the subversions of that version, one of the reasons to do that is in case you, through the installation of some other program, needed a subversion of it such as **wine 3.1, 3.2, 3.3, etc.**  

In PlayOnLinux in the main window go to:  

**Tools** /**Manage Wine versions**

![](images/image_012.webp)  

By the way, if you have a **64-bit Linux Operating System** two tabs will appear like in the following image that I have obtained for you:   

![](images/image_013.webp)

by default the tab will be:

Wine versions (x86)   

I will install the wine version:

**3.0.1**

![](images/image_014.webp)  

do the same and the following window will appear, click next:  

![](images/image_015.webp)  

the download will start:  

![](images/image_016.webp)  

it should look like this:  

![](images/image_017.webp)  

close that window.  

## **4.- INSTALL E-SWORD**

In PlayOnLinux click the **+** and click: "**Install a non-listed program** ":  

![](images/image_018.webp)  

click **Next**, **Next**, **Next**:  

![](images/image_019.webp)  

and in "**Install a program in a new virtual drive** ":  

![](images/image_020.webp)  

and **Next**, and give it a name without spaces, for example:  

eSword1220wine301  

![](images/image_021.webp)

**Note:** If you were to use another version of wine, for example wine version 3.0.2, that is what you should write.  

choose to check the following two options:  

  * Use another version of wine
  * Configure wine

![](images/image_022.webp)

Click **Next**

In the next window, in the wine version choose the one we are referring to:  

![](images/image_023.webp)  

**Note:** If you use a 64-bit Linux operating system it will appear like this, leave it there as it is by default in the 32-bit one:  

![](images/image_024.webp)  

click **Next**.  

**Now,** it is possible that at this moment a message appears saying in summary that **wine-mono** cannot be found:  

![](images/image_025.webp)  

click the "Install" button:  

![](images/image_026.webp)  

If then another window appears saying that **wine-gecko** is not found, install it too (_this may take some time_)

In the following "**Wine Configuration** " window in the "**Graphics** " tab set "**Resolution 110**":  

![](images/image_027.webp)

In the version to imitate, if you install it on Debian 12 and based on it such as MX Linux 23 and others such as Ubuntu 24.04 LTS, set the version to imitate to Windows 7:

![](images/image_028.webp)  

If you wish you can try setting Windows 8 or Windows 10, but let's remember that e-Sword 12.2.0 is from 2020:

<https://www.e-sword.net/faq.html>

![](images/image_029.webp)  

The translation of what it says there is:

"Frequently Asked Questions  

I just installed e-Sword 14 and it does not start!  

e-Sword 14 requires Windows Media Player to be installed and enabled. Instructions for doing so are available here: Get Windows Media Player  

e-Sword 14 still does not start! Now what?  

If you cannot install Windows Media Player, you can download e-Sword 12.2 here:

e-Sword v12.2.0 - Installation - 56.9 MB, updated 08/28/2020**"**

**Apply and OK

Note: If later, when the e-Sword program is already installed and working, you do not like the font size, it can be changed to another resolution, for example: 100, or 120; further down I will leave an explanation.  

Click **Apply** and **OK**. Now click the "**Browse** " button:  

![](images/image_030.webp)  

and look for the installer, click "Open" and then click "Next":  

![](images/image_031.webp)

and install it:  

![](images/image_032.webp)

and at the end close the installation finish window (Finish).  

And a new window will appear, but if it does not appear it is possible that it has stayed hidden at the bottom in the "[Taskbar](https://es.wikipedia.org/wiki/Barra_de_tareas)":  

![](images/image_033.webp)  

click there so that it appears (it may take a little while to appear). 

But in case that window has frozen, close it and open it again in the PlayOnLinux settings in:

![](images/image_034.webp)

there, selecting the application we have installed, click:

 _Create a new shortcut for this virtual drive_

![](images/image_035.webp)

and it will appear again  

That window is used to create an e-Sword shortcut in PlayOnLinux. Click:  

e-Sword.exe  

![](images/image_036.webp)

click on Next:  

![](images/image_037.webp)

and give it a name with the wine version (_this is to differentiate in case you install more applications in PlayOnLinux_):  

e-Sword 12.2.0 (wine your version)  

![](images/image_038.webp)

Click **Next**. Then the window will appear again and click "**I don't want to make another shortcut** " and **Next:**  

![](images/image_039.webp)

#### 5.- INSTALL E-SWORD EXTRACTED

This is simply the same e-Sword but with its content extracted with "Universal Extractor" (three steps had to be done), and putting the content in a folder

To install, click in the main PlayOnLinux window on the program "**e-Sword** " that we have installed and right-click and click:

**"Open the application's directory"**

![](images/image_040.webp)

but if the directory does not open with the file manager you use, see the following post:

**How to change the Default Linux File Manager from the terminal**  
<https://facilitarelsoftwarelibre.blogspot.com/2024/07/como-cambiar-el-administrador-de-linux-desde-la-terminal.html>  

there read from the title:

**"Commands to switch to the following file managers"**

and enter in the terminal the command for the File Manager you use

and copy the contents of the folder:

![](images/image_041.webp)

and paste it there in the application directory 

#### **6.- INSTALL PLAYONLINUX COMPONENTS**

**To install this type of modules, click in the main PlayOnLinux window on the program "e-Sword** " that we have installed and click on the **nut (configure)**:  

![](images/image_042.webp)  

click on the "**Install components** " tab:  

![](images/image_043.webp)  

**Note**: If this or any image is not seen in full detail you can open it with a right click in a new tab and there you will be able to see it well.  

**List of components to install**  
Search for and install one by one these components (_you can help yourself by selecting and typing on the keyboard_):  

mfc42  
msls31  
wsh57

In the following image in the "**Install Components** " tab I am going to look for **mfc42**  

![](images/image_044.webp)  

When you click the "**Install** " button and wait until the window that has appeared closes by itself:  

![](images/image_045.webp)  

once it has closed it is already installed.  

In the following image I am going to look for **msls31**:  

![](images/image_046.webp)  

and finally I am going to look for **wsh57**

![](images/image_047.webp)

#### 7.- ADD AND CONFIGURE OLEAUT32 AND RICHED20

Now you have to configure **riched20** and **oleaut32** as "**native, then builtin** "  

Click in the "**PlayOnLinux configuration** " window on the "**Wine** " tab:  

![](images/image_048.webp)  

a window called "**Wine Configuration** " will appear, there click on the "**Libraries** " tab:  

![](images/image_049.webp)  

and there in "**New library override** " in the box write "**riched20** " (without quotes) and add it (click the "Add" button):  

![](images/image_050.webp)  

in the image above in arrow 3 that little down arrow, if you click it, it is to make sure you have chosen it correctly. Then do the same, look for **oleaut32** and add it and click "**Apply** " and "**OK** ":  

![](images/image_051.webp)  

By doing this they will be added automatically as "**native, then builtin library** " which is what is needed  

#### 8.- INSTALL MODULES FOR BIBLES, COMMENTARIES, AND OTHERS IN .EXE EXECUTABLES

To install this type of modules in the main PlayOnLinux window click on the program "**e-Sword . . . . .** " that we have installed and click on the **nut (Configure)**:  

![](images/image_052.webp)  

and click on the "**Miscellaneous** " tab and click "**Run a .exe file in this virtual drive** "

![](images/image_053.webp)  

and look for the place where you have the executable of your module installer or modules, install it as you would on Windows  

**Note**: In case PlayOnLinux freezes, close all the windows and open it again. Or restart the computer.  

#### 9.- INSTALL MODULES FOR BIBLES, COMMENTARIES, AND OTHERS IN CMTI, CMTX, DCTI, MAPX, REFX, ETC

When you want to install modules for Bibles, commentaries, dictionaries or others, for example from:  

**EQUIPO BIBLIOTECA HISPANA INT**  
New site:  
<https://www.bibliotecahispana.com/>  
Old site:  
<https://eswordbibliotecahispana.blogspot.com/>  

where lately they no longer come as .exe executable modules but come in .rar formats (if you have any trouble unzipping a .rar look for the solution [here](https://facilitarelsoftwarelibre.blogspot.com/search/label/WinRar)) and when you unzip them they appear like this:  

02BE_Macarthur.cmti  
03BE_Macarthur.dcti  
04BE_Macarthur.mapx  
05BE_Macarthur.refx  

these files must be copied to the program folder, to do so, in the main PlayOnLinux window (_close all the others_) you must right-click on the **e-Sword** program that we have installed and click "**Open the application's directory** ":  

![](images/image_054.webp)  

and the File Manager you are using will open at that location:  

![](images/image_055.webp)  

and there you must paste those modules. I advise you to press the "**Ctrl + T** " shortcut so that a tab opens next to it:  

![](images/image_056.webp)  

that tab will be a clone of the other one, from there look for your module files, I have them at the following path:  

/home/wachin/Ejecutables-Windows/e-Sword modulos/Biblioteca Hispana/  

![](images/image_057.webp)  

I click and there inside:  

![](images/image_058.webp)  

inside those folders there are several module folders, among them I have this one:  

![](images/image_059.webp)  

I select all those modules and copy them with right click copy:  

![](images/image_060.webp)  

and I click on the previous tab and paste them there  

![](images/image_061.webp)  

Close e-Sword and open it again, and after the program has restarted the new modules will become visible in their respective tabs or button (_depending on the type of module you have installed_).  

**Note:** If you delete any of the modules it will no longer be available in the application.  

### 9.1 HOW TO LAUNCH THE APPLICATION

Follow the following instructions:  

![](images/image_062.webp)

#### 9.2 HOW TO DISABLE MODULES FOR BIBLES, COMMENTARIES, DICTIONARIES +

If you do not want a module to appear, click on:

![](images/image_063.webp)

and there uncheck the ones you do not want to see:

![](images/image_064.webp)

**Note:** There are also the other tabs.  

#### 10. SET e-SWORD TO SPANISH

Click on:  

"**Options/Apps Language** "

and there below is **Spanish**:  

![](images/image_065.webp)  

and now the interface in Spanish:  

![](images/image_066.webp)  

#### **11.- CHANGING THE SIZE OF THE WINE FONTS**

If you do not like the font size, you can change it like this.  

In the main PlayOnLinux window click on the **e-Sword . . .** program that we have installed and click on the **nut (Configure)**:  

![](images/image_067.webp)  

there click on the "**Wine** " tab and click "**Configure Wine** ":  

![](images/image_068.webp)  

there in the "**Graphics** " tab change the resolution:  

![](images/image_069.webp)  

and click "**Apply** " and "**OK** ". Close e-Sword if you had it open and when you open it again you will see that the fonts have a different size.  

#### **12.- WHAT WORKS?**  

**Video:**

[Watch video on YouTube](https://www.youtube.com/watch?v=32HqKPp7quI)

I have tested the following important features and they work:  

- **Clicking on verses does not skip**:  

![](images/image_070.webp)  

- **Word search**. Click on the binoculars and choose the Bible in the language in which you are going to search for a word and likewise the version, and click on the binoculars on the right, it works:  

![](images/image_071.webp)

- **Extended search in Dictionaries**, click "Dictionary/Extended Search":  

![](images/image_072.webp)  

when selecting all the dictionaries:  

![](images/image_073.webp)  

and entering a word to search for (examples: bread, oil, fish) and clicking on the binoculars:

![](images/image_074.webp)

if all the dictionaries that one has selected appear (in this case all of them), as seen in the image above the PDT and Certeza dictionaries are shown (the others are further down)

**- Search in Hebrew and Greek books.-** Choose a Bible that uses Strong's numbers such as the LXX+ (Strong's Hebrew and Greek Dictionaries):

![](images/image_075.webp)

and click "Bible/Search" 

![](images/image_076.webp)

when typing for example G2316 and clicking on the binoculars it works:

![](images/image_077.webp)

**- Word search from the Bibles in the Dictionaries.- **This is by double-clicking on some important word in the Bible viewer and some "i" information icons should appear below in Dictionaries, there you click on the tab it has to see what it says, it works:

![](images/image_078.webp)

**- Reference Library.-** Click "Tools/Reference Library..." it works:

![](images/image_079.webp)

**- Daily Devotionals.-** Click "Tools/Daily Devotionals..." it works:

![](images/image_080.webp)

**- Graph Viewer.-** Click "Tools/Graph Viewer"... it works:

![](images/image_081.webp)

**- Download Bible modules.-** From the program itself:  

![](images/image_082.webp)

#### **13.- WHAT DOES NOT WORK?**

Changing the application themes does not work, by default it is in Blue (**Blue**):  

![](images/image_083.webp)  

If you try to change to **Silver** or **Black** the application freezes.  

#### 14.- FREQUENTLY ASKED QUESTIONS

**If I use Ubuntu 16.04 can I install Wine 1.7 in PlayOnLinux and install e-Sword 12.1.0?**  
Theoretically yes it can, but I have not tested it, but if you can do it and let us know  

**Can I install e-Sword on Wine without needing to use PlayOnLinux?**  
Yes, it can be done and use winetricks to install the components (libraries), the problem is that if you later install more programs it is very likely that the registry will get mixed up and then e-Sword will no longer work for you. For that reason PlayOnLinux was made to avoid that problem since one can install each application in a different virtual drive and even with a specific version of Wine so the registries do not mix and the application will not be damaged  

**In point "5" can I better install the components in point 4 since there is also the option to install components there?**  
You cannot do this because e-Sword registers its own components first and if you install the components before e-Sword registers its components, then when installing the components indicated here in this tutorial e-Sword will not work well for you, better follow the instructions   

**What do I do if I already had an application installed with Wine 3.0.1?**  
Uninstall that application and install e-Sword since version 3.0.1 of Wine is the best one I have found for it to work. But if you want to experiment you can do it  

**Is e-Sword Free Software?**  
Yes, it is. If you click on "**Help/About e-Sword . . .** ":  

![](images/image_084.webp)  

there it says:  

![](images/image_085.webp)  

### 15 Fonts for Hebrew

If you need to read Hebrew and the fonts for some reason do not look good, do the following, install:   

    sudo apt install fonts-sil-ezra

and select it in:

**Options > Font**

![](images/image_086.webp)

and you will see the font better. Seen in Synaptic:

![](images/image_087.webp)

whose translation says:

"Ezra SIL is the same typeface as SIL Ezra and is based on the square letter forms of the typeface of the Biblia Hebraica Stuttgartensia (BHS), a beautiful Old Testament volume familiar to biblical Hebrew scholars. The Ezra SIL font is a "smart" OpenType font.

In this version two fonts from this typeface family are included:

  * Ezra SIL version 2.51 (Contains the basic set of Unicode characters necessary for biblical Hebrew texts, following the typeface and traditions of the Biblia Hebraica Stuttgartensia).
  * Ezra SIL SR version 2.51 (Contains the same set of Unicode characters as the previous one, but with a different cantillation style).

See the change log (FONTLOG) for information about this and previous versions."

you can also use another font for Hebrew, for example:

**SBL Hebrew Font**

[https://www.sbl-site.org/educational/biblicalfonts_sblhebrew.aspx](https://www.sbl-site.org/educational/biblicalfonts_sblhebrew.aspx)

click where it says: 

**Font Download**

![](images/image_088.webp)

if you have not created the folder:

.fonts

![](images/image_089.webp)

create it in your user, see the hidden files with Ctrl + H and paste it there

![](images/image_090.webp)

it looks like this:   

![](images/image_091.webp)

You can also use the font

**Noto Sans Hebrew**

from the package:

    sudo apt install fonts-noto-core

which should already be installed:

![](images/image_092.webp)

and seen in e-Sword:

![](images/image_093.webp)

you can also try others such as:

[Culmus](https://culmus.sourceforge.io/download.html) [Culmus-fancy](https://culmus.sourceforge.io/taamim/index.html) which are installed like this along with others:

    sudo apt install culmus culmus-fancy

the culmus package seen in Synaptic:   

![](images/image_094.webp)

whose translation is:

"Hebrew TrueType and Type1 fonts for X11

14 Hebrew font families. They contain ASCII glyphs from various fonts.

These families provide a basic set of serif (Frank Ruehl), sans-serif (Nachlieli) and monospaced (Miriam Mono) fonts. Miriam, Drugulin, Aharoni, David, Hadasim, etc. are also included. Support for cantillation marks is available in Keter YG."

![](images/image_095.webp)

you should check them in e-Sword:

![](images/image_096.webp)

I have put some arrows pointing, but all the ones that appear in the Hebrew fonts can be used only some are too small, well there you can see one you like. The same for the culmus-fancy package.

### 16 Install FontsSmoothRGB if the letters do not look very sharp 

Install this package like this:

![](images/image_097.webp)

restart e-Sword (close it and also any instance of PlayOnLinux) and see how it looks. You can also increase the font size there in e-Sword or also as mentioned above in the Wine settings.  

### 17.- Acknowledgments

To God for having guided me to learn all the things necessary to be able to make e-Sword work and also to be able to teach other people how to install it on Linux.  

I also thank Arthur Goicochea Admin of Biblioteca Hispana Int. <https://www.bibliotecahispana.com/> or [https://eswordbibliotecahispana.blogspot.com](https://eswordbibliotecahispana.blogspot.com/)/ (where I am a collaborator) because he has motivated me to keep the tutorial for Linux up to date

### **18.- Questions**

**e-Sword**  
[https://appdb.winehq.org/objectManager.php?sClass=version&iId=31351](https://appdb.winehq.org/objectManager.php?sClass=version&iId=31351)  

**Problems with e-Sword 13 and Wine on Ubuntu - Tutorials - Bible Support**  
<http://www.biblesupport.com/topic/11288-problems-with-e-sword-13-and-wine-on-ubuntu/>

### **19.- Building installers**

It is possible to create installers for the e-Sword module folders and have them install like those installers that sometimes people make, here I leave some instructions with Install Creator Free:

**Creating the installer for e-Sword Extraído.exe to make eSword work on Linux with PlayOnLinux**

<https://youtu.be/UL_zRbr8Aio>

**Creating installer for e Sword 11.2.2**

<https://youtu.be/J5ZuTw7yHms>

Of course they can also be created with some other type of program

God bless you   
