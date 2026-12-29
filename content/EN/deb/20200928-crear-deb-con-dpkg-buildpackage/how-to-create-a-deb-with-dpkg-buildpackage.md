---
description: "How to create a .deb package with dpkg-buildpackage -rfakeroot from a program compiled from source, using Inkscape 1.0 as an example."
tags:
  - dpkg-buildpackage
  - deb packages
  - inkscape
  - compilation
  - debian
alternate: ES/deb/20200928-crear-deb-con-dpkg-buildpackage/ejemplo-inkscape-1-0
---
# How to create a deb with dpkg-buildpackage -rfakeroot  (from a program previously compiled from source)(Inkscape 1.0 example)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/12/compilar-inkscape-1.0-deb-32-y-64-bits-mxlinux.html

---

Maybe you wonder what this is for? Well, 32-bit program versions are no longer being updated much (and they are even stopping compiling them), so this is the best way to keep the application up to date with the latest fixes and improvements** and by creating the deb one can install the program on several computers and even share it on the Internet 

**Note**: This tutorial also works for 64 bits.

### Add the Maintainer or Responsible name to your System so that it compiles with that name (Optional)

This is totally optional

To do this, type the following in a terminal (with Gedit installed):

    gedit ~/.bashrc 

there you must go to the bottom and press enter to leave a blank line::

![](images/image_001.webp)

and there you must put the following:

DEBEMAIL="your.email.address@example.org"  
DEBFULLNAME="Firstname Lastname"  
export DEBEMAIL DEBFULLNAME

and change it with your data; mine looks like this:   

![](images/image_002.webp)

now I close Gedit and restart the computer. With this, once you have created the deb, when you review it in Synaptic your name and email will be shown there in the description (Tab: Common / Responsible or Maintainer).   

### **Step** 1.- Compile the program beforehand

First, you must have compiled your program beforehand and make sure it works correctly. For this example I have compiled Inkscape from source in the following tutorial:

**Compile Inkscape 1.0 from source on MX Linux 19, antiX 19 32-bit (based on Debian 10 Buster)**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/05/compilar-inkscape-1-desde-codigo-fuente.html>

you can use that tutorial as an example to install some other program, although some programs may be different, still so you get an idea. I also tell you that after compiling it you must uninstall it to correctly test the generated deb (there in the tutorial at the end I explain).

I think that whenever you want to use "dpkg-buildpackage -rfakeroot" on a program you must have compiled it before, since it is easier to find missing dependencies.  

**Information about this installation:**

- Dell Inspiron 1750 laptop  
- MX Linux 19.3 32-bit  

![](images/image_003.webp)

## Build from source  

### **Step 2.-** Create GPG Key (Optional)  

The following step, if you wish, you can skip it. 

Type in the terminal:

    gpg --gen-key

this will appear in the terminal:

![](images/image_004.webp)

Enter your data; here I enter mine:  

![](images/image_005.webp)

next a window will appear where you have to write a password, **create it with uppercase and lowercase letters, numbers and some difficult character** but this window freezes the other windows, so I advise writing the password in a notebook and then typing it in the window:

![](images/image_006.webp)

and it will look like this:  

![](images/image_007.webp)

Remember to save your data because you will be asked for it later.

### Step 3.- Preparing the environment  

It is necessary to install the following packages _(this is necessary regardless of the program for which you are going to create the deb)_:

    sudo apt-get install build-essential autoconf automake \  
    autotools-dev dh-make debhelper devscripts fakeroot \  
    xutils lintian pbuilder  

### Step 4.- Get and prepare the source code  

Go to the following address to download the Inskcape source code:

<https://inkscape.org/es/release/all/source/archive/xz/>

![](images/image_008.webp)

**Note:** Over time more versions will appear

**Tip**.- Do not use the Dolphin file manager, because further down there is a moment when you are going to manipulate the source code, and the problem is that Dolphin creates a configuration file called:

.directory

which is hidden (it can be seen with Alt + .), and then if out of curiosity you enter the source code from Dolphin it will create the file and when you go to compile an error will appear telling you the following:

![](images/image_009.webp)

**Create the build folder**  

Create a folder in your HOME named build (lowercase), like this:

![](images/image_010.webp)

Go into it and put the source code there. 

**Steps to compile the source code without modifying it.-** The following steps are to compile the source code without modifying it; I say this because the command to use is for that, but in case you want to modify something in the source code, further down I tell you how.  

Now we have to extract it:

![](images/image_011.webp)

**Note:** Inside the build folder you will be able to put more folders of other programs and inside each program folder a folder with a corresponding version name   

it looks like this:

![](images/image_012.webp)

now to see things better in thunar I am going to set the "Details" view:

![](images/image_013.webp)

it is to see the file name properly; now delete the source code because that folder has a very long name and for the moment of compiling from the source code we are going to use a shorter name:  

![](images/image_014.webp)

now I must rename the folder and it must have the name like this:

_**name-version**_

and as you saw in the image above the folder has a very long name but at the beginning it says: "inkscape-1.0.1" so I will rename it:

![](images/image_015.webp)

and I will leave it like this:

![](images/image_016.webp)

so it looks like this:

![](images/image_017.webp)

now compress that folder to .tar.gz like this:

![](images/image_018.webp)

make sure it is in tar.gz   

![](images/image_019.webp)

and mine looks like this:

![](images/image_020.webp)

Now create a folder with the name of your program, in lowercase, for this case: inkscape

![](images/image_021.webp)

go into the folder with the name of your program, in my case inkscape, and there create a folder with the version number, in this case for me:

![](images/image_022.webp)

and like this:

![](images/image_023.webp)

Well, now inside that folder you have to put the source code folder and the .tar.gz file that we created from the source code; if you wish you can open a tab to look for the files from there and do the procedure:

[View embedded content](https://www.blogger.com/video.g?token=AD6v5dx05kiFGt-LZ4EGyp7S9UTEopwlH36HnPZZTnnJPLdSI8_RokS9GfU7BM_zSvLp2k-O3FfQWiYDuS62f2mattbd903ALV5mMAqgu4K5JJR-8namgFy0ctCQE7-g7kVgZplPIclw&origin=facilitarelsoftwarelibre.blogspot.com)

here I leave you an image of how it looks for me:

![](images/image_024.webp)

Now I must enter the source code folder:

![](images/image_025.webp)

and open a terminal there:

![](images/image_026.webp)

and so I end up in the terminal:

![](images/image_027.webp)

now there I must type the following:

    dh_make -e wachin.id@gmail.com -f ../inkscape-1.0.1.tar.gz  

you must put your **email** and the **name of your program**:

dh_make -e **sucorreo@servidor.com** -f ../**suprograma-1.0.1.tar.gz**  

here I leave you an image of how it looks in my case:

![](images/image_028.webp)

and I press ENTER and it asks me:  

![](images/image_029.webp)

then:  

![](images/image_030.webp)

There is a message that says:

Currently there is not top level Makefile. This may require additional tuning Done. Please edit the files in the debian/ subdirectory now

the translation is:

Currently there is no top-level Makefile. This may require additional tuning. Please edit the files in the debian/ subdirectory now 

**Note:** That message does not mean something is wrong, just go ahead (be careful not to think it is an error message and decide not to continue with the tutorial).   

In our directory a new subdirectory called "**debian** " appeared, which contains the files necessary for a later assembly. Now we must edit the information about our package:

**control**  

![](images/image_031.webp)

the opened file looks like this:  

![](images/image_032.webp)

this file is a bit complicated; you must not touch the following:

![](images/image_033.webp)

If you want, do not edit it here (you can edit it after compiling).

Also in the same "**debian** " folder, you will find a "**copyright** " file that you need to edit and put the license type there.   

Make sure that the email address used in the following file is correct (it must be the same one used to generate the gpg keys):

**changelog**  

**Important:** I should tell you that the first time I edited the control file I edited it wrong and the program no longer wanted to compile, so I just left it as it was and edited it after compiling it.

Possible error.- Just in case, do not enter the folder   

### **Compile a modified source code (optional)**

In case you want to compile this Inkscape making some modification, for example you might want to change an icon for another, or another modification, the command you must use is:

dh_make -e su.email@serviciodemensajeria.com --createorig

this while in a terminal located in the folder where the source code is; also, the compressed source code, which may be in tar.gz or .tar.xz, located outside next to that folder, you must delete it because with this command another tar.gz or .tar.xz will be created which will have the changes you made (necessary for compilation).

### **Step 5. Compile the package**

Well, whether or not you have edited the indicated files you can still go ahead; now it is necessary to type in the terminal:

    dpkg-buildpackage -rfakeroot

here is an image:   

![](images/image_034.webp)

And it appears like this:

![](images/image_035.webp)

and if in some other program you are compiling it does not work like that, type 

    dpkg-buildpackage -rfakeroot -b -uc -us

Where:

**sudo:** Some programs need it for this process  
**dpkg-buildpackage**: command to create binary or source packages from sources.  
**-rfakeroot**: creates a fakeroot environment to simulate root privileges (to avoid ownership and permission problems).  
**-b**: compiles only the binary package.  
**-uc** - Does not cryptographically sign the changelog. That is, it does not sign the .buildinfo and .changes files  
**-us**: does not sign the source package.  

**Elapsed time**   

At 13H18 the compilation started on this Dell Inspiron 1750 laptop

At 15H32 the compilation ends. 

[subtracting that](https://es.calcprofi.com/suma-y-resta-de-tiempo.html) gives 2H12   

Well, I had left home; it seems a window should have appeared to enter the gpg password, but it doesn't matter:

![](images/image_036.webp)

there at the end there is a message that says: "failure"; actually I don't know what that is for, it would seem it is to send the deb over the internet to some server; well, what matters to me is that the .deb is generated in the directory one level above:

![](images/image_037.webp)

and there now are the generated files:

![](images/image_038.webp)

now I am going to set the details view:

![](images/image_039.webp)

### 6.- How to edit a .deb  

In case you ever need to edit a deb, it is possible; in the case of this deb I am going to copy the name:

![](images/image_040.webp)

and I paste it into some text editor:

inkscape_1.0.1-1_i386.deb  

now we open a terminal there in that path where the deb is:  

![](images/image_041.webp)

and to edit the **control** file I prepare the following text with the full name of the .deb like this:

    dpkg-deb -x inkscape_1.0.1-1_i386.deb tmpdir  
    dpkg-deb --control inkscape_1.0.1-1_i386.deb tmpdir/DEBIAN  
    gedit tmpdir/DEBIAN/control  
    dpkg -b tmpdir inkscape_1.0.1-1_i386_OK.deb

I copy all four lines and paste them there in the terminal:

![](images/image_042.webp)

and gedit will open with the **control** file open. For example, if the deb had no name you can give it one, or you can add some section <https://www.debian.org/doc/debian-policy/ch-archive.html#s-subsections>  

![](images/image_043.webp)

and as you see up there at the arrows I will only edit those parts; then I go back to the terminal and press enter on the fourth line that is not yet executed:  

![](images/image_044.webp)

and that's it, the changes will have been saved in the deb

I also explain that you can manually make any change to any file inside the folder: tmpdir  

![](images/image_045.webp)

**the following image is from when the change is already made:**

![](images/image_046.webp)

### **Examples of changes to make, add mime information**

If you wish, you can see how the original deb uploaded to the program's servers is built for whatever Linux operating system it is; for example, for this one it is MX Linux, so since it is built with debian I must look here:

<https://www.debian.org/distrib/packages>

![](images/image_047.webp)

there is inkscape:

<https://packages.debian.org/buster/inkscape>

there I can download the deb that they have built and I can see if I am missing some file, to take it from there and put it in mine  

For example the [Escuelas Linux](https://www.facebook.com/escuelas.linux/) team explained to me that my generated file was missing the mime file:

![](images/image_048.webp)

see about mime at:

**Creating new mime types in a shortcut Debian packaging | plashless**  
<https://plashless.wordpress.com/2013/08/29/creating-new-mime-types-in-a-shortcut-debian-packaging/>

and as you see, there is indeed a folder with that file which was not generated, but the deb from Debian Buster (it is extracted with right-click extract here) does have it:  

![](images/image_049.webp)

and I copy it to my project and, as I explain above, I put it in the tmpdir folder and then I pressed ENTER on the fourth line in the terminal and that's it, generated correctly.

You can also use the debs from

<https://packages.ubuntu.com/>

## INABILITY TO COMPILE BECAUSE OF THE RULES FILE (POSSIBLE SOLUTION)

I tried to create the deb of[ ffmpeg 4.2.4](http://ffmpeg.org/releases/) but this appears to me:

![](images/image_050.webp)

and what happens is that in this case the rules file is missing more instructions, which I researched and did not find   

But there is another way to create the deb without needing the rules file, but the tutorial I have made is quite extensive:

**Creating a deb package of the "VNote" Markdown editor on MX Linux 21 in the Alien style (this method could work to create the deb from any Qt program if it does not have the rules file or install_manifest.txt )**  
<https://facilitarelsoftwarelibre.blogspot.com/2022/11/creando-paquete-deb-de-vnote-en-mx-linux-21.html>

God bless you

**Based on:**

**How to create debian package from source (Example)**  
<https://coderwall.com/p/urkybq/how-to-create-debian-package-from-source?fbclid=IwAR0WUM-6L1ce7HtEPYWVH87irWQjvy19Vh1Pwa7oGvUZPj53X9KFfdxBdqY>

**Guide for Debian Maintainers**  
<https://www.debian.org/doc/manuals/debmake-doc/index.en.html>  
Chapter 3. Tool Setups  
<https://www.debian.org/doc/manuals/debmake-doc/ch03.en.html#email-setup>

3.1. Email address  
Various Debian maintenance tools recognize your email address and name to use by the shell environment variables $DEBEMAIL and $DEBFULLNAME.  
Let’s setup these packages by adding the following lines to ~/.bashrc [7].  

Add to the ~/.bashrc file.   

DEBEMAIL="your.email.address@example.org"  
DEBFULLNAME="Firstname Lastname"  
export DEBEMAIL DEBFULLNAME}   
