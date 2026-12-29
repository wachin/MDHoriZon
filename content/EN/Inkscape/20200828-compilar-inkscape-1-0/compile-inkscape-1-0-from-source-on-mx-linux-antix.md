---
description: "Steps to compile Inkscape 1.0 from source code on 32-bit MX Linux 19 and antiX 19, with dependencies, cmake, make and uninstallation."
tags:
  - inkscape
  - compilation
  - source code
  - mx linux
  - antix
alternate: ES/Inkscape/20200828-compilar-inkscape-1-0/mx-linux-antix-19
---
# Compile Inkscape 1.0 from source code on MX Linux 19, antiX 19 32-bit (or 64-bit) based on Debian 10 Buster)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/05/compilar-inkscape-1-desde-codigo-fuente.html

---

These are the steps I followed to compile Inkscape 1.0 from source code for Linux 32-bit (it also works for 64-bit). The reason for compiling it is that they are taking a long time to update the latest versions of 32-bit applications 

**Note:** Since I am going to compile the source code from a 32-bit Linux operating system, the result will be 32-bit program code which will be installed on the operating system but you will not be able to see it as installed in Synaptic or in any software installation manager, but at the end I tell you how to uninstall it.  

In addition, you can use this as an example for similar source code (for some other program you want to compile) 

**Installation done on:**

- MX Linux 19.3 32-bit  

**INSTRUCTION VIDEO:**

[Watch video on YouTube](https://www.youtube.com/watch?v=Q8bv5b9JRgA)

**Inkscape 1.0**  

I made this tutorial with the following **1.0 source code** from:  

<https://inkscape.org/release/inkscape-1.0/source/archive/xz/dl/>

**Inkscape New Versions**   

New updates keep coming out, or later another new version. You can download the source code from here:

<https://inkscape.org/es/release/all/source/archive/xz/>

![](images/image_001.webp)

**Uninstall the previous version if you had it installed**  
It is necessary to uninstall the previous version if you had it installed. Enter in the terminal  

    sudo apt-get remove inkscape

**Install Build Tools**  
Copy all four following lines and paste them at the same time into a terminal and execute them with ENTER:   

    sudo apt-get install build-essential intltool libfreetype6-dev liblcms2-dev \
    libgc-dev libglibmm-2.4-dev libgsl0-dev libxml2-dev libxslt1-dev libcairo2-dev \
    libcairomm-1.0-dev libpangomm-1.4-dev libpango1.0-dev libpangoft2-1.0-0 \
    libgtkmm-2.4-dev libboost-dev libpopt-dev 

enter your password and wait until everything is installed.  

I found the list of build tools here:  

**Compiling Inkscape 0.91 on Linux Mint Debian Edition (LMDE) 2**  
<https://gist.github.com/jeffkayser/4637089d3c11546e6d4f>

![](images/image_002.webp)

**Install Dependencies**  
Copy and enter the following line in the terminal and execute it:   

    sudo apt install libgc1c2 libgc-dev libsigc++-2.0-dev libgtkmm-3.0-dev cmake ninja-build libsoup2.4-dev libdouble-conversion-dev libpotrace-dev libgdl-3-dev libmagick++-6.q16-dev libgraphicsmagick++1-dev libwpg-dev libpoppler-dev libgtkspell3-3-dev libpoppler-glib-dev libvisio-dev aspell-es libcdr-dev libaspell-dev dictionaries-common-dev libmodbus-dev libpoppler-private-dev

wait until everything is installed.  

**How did I get this list?**

I looked for this list of dependencies in several places and I don't remember where all the searches I did are, but there is a list where some of the dependencies are (they are not all of them):

<https://gitlab.com/inkscape/inkscape-ci-docker/-/raw/master/install_dependencies.sh>

seen in:

<https://inkscape.org/es/desarrollo/primeros-pasos/>  

I found the rest of the dependencies in the error messages I got in the terminal and by searching their names on Google.

**Compile Inkscape**  
In the folder where you have the source code, decompress the source code with a right click:  

![](images/image_003.webp)  

and open a terminal inside that folder; in my case it is like this:  

cd /home/wachin/Instaladores-Linux/Inkscape/source/inkscape-1.0_2020-05-01_4035a4fb49/  

here is an image:  

![](images/image_004.webp)  

Inside there, enter in the terminal **one by one** the following commands, executing them:   

    mkdir build
    cd build
    cmake ..
    make
    sudo make install
    exit

wait (it could take an hour or so, depending on your computer) and it will be installed on your system

**Optional:** The program can be built with a cmake prefix pointing to /usr, in case you want to use the created files to assemble a deb by hand — it is something very complicated, but I include this information just in case —; to do that, instead of:   

cmake ..  

you enter:

cmake -DCMAKE_INSTALL_PREFIX:PATH=/usr ..

**Error messages**

Since this compilation was done on 32-bit MX Linux 19.3, it is possible that if you use this list on some other Operating System you are missing some dependency package; for example, I was testing this list of dependencies on 64-bit antiX 19.3 and when I entered "cmake .." a message came up saying I was missing a dependency:

![](images/image_005.webp)

as you can see in the error message:  

_CMake Warning at CMakeLists.txt:187 (message):_

_No gtest found! Disabling testing..._

_Consider installing it via package manager (install 'libgtest-dev' or equivalent)._  

whose translation is:  

 _CMake Warning at CMakeLists.txt: 187 (message):_

_No gtest found! Disabling testing..._

_Consider installing it via package manager (install 'libgtest-dev' or equivalent)._  

and searching for that name in synaptic:

![](images/image_006.webp)

when marking it for installation it will install another package for me:

![](images/image_007.webp)

but I also tell you that in the message above the package name may not be the same but similar; in that case you will have to try installing some to see which one it is. And yes, that is how I have found all the dependencies; it is somewhat hard work because then another missing one appears and so on until you find them all.

**Where did I find the compilation instructions?**

The commands for this installation are in the source code:  

![](images/image_008.webp)

**Note:** There at the end it says: "make install" but in the command I have put "sudo make install"; that is because otherwise an error appears. What happens is that by elevating the permissions as superuser with sudo, the files are installed on the system and no error appears.   

After installation, in the folder we created with mkdir build, inside there is the uninstall command:  

![](images/image_009.webp)

and here is Inkscape opened:  

![](images/image_010.webp)

**Note:** In case it does not open from the terminal (in case you want to open the program from the terminal), when you enter "inkscape" close that terminal and open a new one.

### How to uninstall inkscape compiled from source code

Enter in the terminal:

    sudo make uninstall

that command has to be entered in a terminal while inside the build folder:  

![](images/image_011.webp)

and here I put an image of the uninstallation:  

![](images/image_012.webp)

Ah, and I also tell you what happens during the installation when entering sudo make install: what happens is that this command causes each of the installed files listed in the following to be deleted from the system:  

![](images/image_013.webp)

Uninstallation is very, very important so that later, when you compile a new version of Inkscape, it does not leave any file residue, and the same is important when you build the deb for Inkscape or any other program:  

**How to create a deb with dpkg-buildpackage -rfakeroot (from a program previously compiled from source code)(Inkscape 1.0 example)**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/12/compilar-inkscape-1.0-deb-32-y-64-bits-mxlinux.html>  

God bless you  

**REFERENCES**  

compile ajunta: No package gdl-3.0 found  
<https://ubuntuforums.org/showthread.php?t=1906039>  

Bug #1764184 “cmake build error POPPLER_INCLUDE_DIR” : Bugs : Inkscape  
<https://bugs.launchpad.net/inkscape/+bug/1764184>
