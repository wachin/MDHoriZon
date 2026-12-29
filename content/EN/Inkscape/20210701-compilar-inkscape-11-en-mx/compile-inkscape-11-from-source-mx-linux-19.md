---
description: "Tutorial on building and installing Inkscape 1.1 from source on 32-bit MX Linux 19, with GCC 9.3.0 and its dependencies."
tags:
  - inkscape
  - compilation
  - mx linux
  - gcc
  - debian
alternate: ES/Inkscape/20210701-compilar-inkscape-11-en-mx/codigo-fuente
---
# Install (Compile) Inkscape 1.1 from source on MX Linux 19

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/07/instalar-inkscape-1.1-en-mx-linux-19.html

---

Update September 9, 2021.- The [Beta 2 of MX Linux 21 (in Testing)](https://sourceforge.net/projects/mx-linux/files/Testing/) (based on Debian 11 Bullseye) is now available; I am using it right now and there Inkscape 1.1 is available to install (the stable version will be ready soon and they will publish it on the [MX Linux](https://mxlinux.org/download-links/) page)

**Note:** Also [antiX 21](https://antixlinux.com/)(as of this date 20210909 in [Beta 2](https://sourceforge.net/projects/antix-linux/files/Testing/)) but I do not know whether Inkscape 1.1 can be installed there  

The following tutorial is for installing Inkscape 1.1 on 32-bit MX Linux 19, which is based on Debian 10 Buster, because there is no AppImage of version 1.1 for 32 bits   

**Note:** For 64-bit users who want to use version 1.1, they only have to download the AppImage from <https://inkscape.org/es/release/all/gnulinux/appimage/>)  

## THESE COMPILATION INSTRUCTIONS COULD WORK ON OTHER LINUX DISTRIBUTIONS

Since I am making this tutorial on 32-bit [MX Linux 19](https://mxlinux.org/) which is based on [Debian 10 Buster](https://facilitarelsoftwarelibre.blogspot.com/2019/12/donde-descargar-debian-10-buster.html), it could work on other operating systems based on it, such as: [Deepin](https://distrowatch.com/table.php?distribution=deepin), [Kali](https://distrowatch.com/table.php?distribution=kali), [Sparky](https://distrowatch.com/table.php?distribution=sparky), [Parrot](https://distrowatch.com/table.php?distribution=parrot), [Tails](https://distrowatch.com/table.php?distribution=tails), [Q4OS](https://distrowatch.com/table.php?distribution=q4os), [PureOS](https://distrowatch.com/table.php?distribution=pureos), [Voyager Live](https://distrowatch.com/table.php?distribution=voyager), [Volumio](https://distrowatch.com/table.php?distribution=volumio), [Raspbian](https://distrowatch.com/table.php?distribution=raspbian), [Whonix](https://distrowatch.com/table.php?distribution=whonix), [Slax](https://distrowatch.com/table.php?distribution=slax), [SteamOS](https://distrowatch.com/table.php?distribution=steamos), [AV Linux](https://distrowatch.com/table.php?distribution=avlinux), [SolydXK](https://distrowatch.com/table.php?distribution=solydxk), [Pardus](https://distrowatch.com/table.php?distribution=pardus), [Proxmox](https://distrowatch.com/table.php?distribution=proxmox), [Academic GNU/Linux](https://distrowatch.com/table.php?distribution=academix), [Univention Corporate Server](https://distrowatch.com/table.php?distribution=univention), [Debian Edu/Skolelinux](https://distrowatch.com/table.php?distribution=skolelinux), [antiX 19](https://antixlinux.com/), etc  

## INSTRUCTIONS

If you had Inkscape installed, uninstall it; type in a terminal:  

    sudo apt remove inkscape

### DEPENDENCIES FOR GCC 9.3.0 INKSCAPE 1.1  

Copy the following 18 lines into a terminal and run them with ENTER:  

    sudo apt-get install build-essential cmake intltool pkg-config libtool ccache \  
     doxygen git clang-format clang-tidy jq clang-tools libpotrace-dev libcdr-dev \  
     liblcms2-dev libwpg-dev libvisio-dev cython libgtest-dev wget python3-dev \  
     libart-2.0-dev libaspell-dev libblas3 liblapack3 libcdr-dev libdouble-conversion-dev \  
     libgc-dev libgdl-3-dev libglib2.0-dev libgtk-3-dev libgtkmm-3.0-dev libgspell-1-dev \  
     libgtkspell3-3-dev libhunspell-dev libjemalloc-dev liblcms2-dev libmagick++-dev \  
     libpango1.0-dev libpng-dev libpotrace-dev libreadline-dev librevenge-dev \  
     libsigc++-2.0-dev libsoup2.4-dev libvisio-dev libwpg-dev libxslt1-dev python-lxml \  
     zlib1g-dev google-mock fonts-dejavu jq python-yaml clang-tools software-properties-common \  
     libart-2.0-dev libaspell-dev libblas3 liblapack3 libboost-dev libboost-filesystem-dev \  
     libboost-python-dev libcdr-dev libdouble-conversion-dev libgdl-3-dev libglib2.0-dev \  
     libgsl-dev libgtk-3-dev libgtkmm-3.0-dev libgtkspell3-3-dev libhunspell-dev \  
     libjemalloc-dev liblcms2-dev libmagick++-dev libpango1.0-dev libpng-dev libpoppler-glib-dev \  
     libpoppler-private-dev libpotrace-dev libreadline-dev librevenge-dev libsigc++-2.0-dev \  
     libsoup2.4-dev libvisio-dev libwpg-dev libxml-parser-perl libxml2-dev libxslt1-dev \  
     zlib1g-dev google-mock fonts-dejavu aspell imagemagick libwmf-bin perlmagick \  
     python3-pip python3-numpy python3-pil python3-lxml python3-serial python3-scour \  
     adwaita-icon-theme

## INSTALL GCC 9.3.0

**1.)** It is necessary to compile Inkscape 1.1, download the source code from:  

<http://ftp.mirrorservice.org/sites/sourceware.org/pub/gcc/releases/gcc-9.3.0/>  

**Note:** This 9.3.0 is on the GitHub mirror <https://github.com/gcc-mirror/gcc/releases/tag/releases%2Fgcc-9.3.0>  

**2.) PREREQUISITES**  
then unzip the file and enter the directory in a terminal and type:  

    ./contrib/download_prerequisites

**3.)** **COMPILE**  
and after all the prerequisites are downloaded, type:  

    ./configure --disable-multilib --prefix=/usr  
    make -j 4  
    make install

**Explanation**.- There is something important to explain here about why I have configured the installation to /usr: that is because if that line "--prefix=/usr" is not included, the installation would be done in /usr/local and there the executable would be installed in /usr/local/bin, and since in the operating system we have a gcc installed by default and its executable is in /usr/bin, then the gcc 0.9.3 will not work but rather the one installed in your operating system; that is the reason (that is because we can never uninstall the gcc that comes installed). When the installation is done the way I have configured it, the gcc executable will be replaced by the one we are compiling.  

**Note:** This compilation can take 4,5,6,7,8,9 hours or more, depending on your computer's processor. I advise you to leave it running overnight instead, so that by the next day it is already compiled. I also tell you that by setting the prefix to usr, this installation will delete the files of the gcc that comes installed by default in the Operating System  

**4.) CHECK IF IT WAS INSTALLED**  
and to see this version that from now on should be the one in use in the system:  

    gcc --version

**5.) EXPLANATION OF THE SYMBOLIC LINK TO LIBSTDC++.SO.6**  
gcc 9.3.0 (specifically this version) installs a library that, after Inkscape 1.1 is compiled and installed, it needs in order to be launched; it installs it in:   

/usr/lib/libstdc++.so.6.0.28  

On 32-bit MX Linux 19 the library link installed by default is:  

/usr/lib/i386-linux-gnu/libstdc++.so.6  

which leads to:  

/usr/lib/i386-linux-gnu/libstdc++.so.6.0.25  

This is because in the 32-bit MX Linux 19 operating system based on Debian 10 Buster, the file: libstdc++.so.6 is actually a link that leads to libstdc++.so.6.0.25  

**6.) SOLUTION FOR THE CORRECT SYMBOLIC LINK TO LIBSTDC++.SO.6**  
To solve this and make Inkscape work, we must disable the link /usr/lib/i386-linux-gnu/libstdc++.so.6 by creating a backup  

    sudo mv /usr/lib/i386-linux-gnu/libstdc++.so.6 /usr/lib/i386-linux-gnu/libstdc++.so.6.back

and then linking the gcc 9.3.0 library libstdc++.so.6.0.28 to the name of the library we need: libstdc++.so.6  

type in the terminal, only for gcc 9.3.0, the following:  

    sudo ln -s /usr/lib/libstdc++.so.6.0.28 /usr/lib/i386-linux-gnu/libstdc++.so.6

**Note for 64 bits:** If anyone wants to compile this on 64 bits, there the path is /usr/lib/x86_64-linux-gnu/ and for /usr/lib/ you may have to use /usr/lib64; that you must test, because I have not done it.  

**Note for a case in the future:** If some day an update for gcc were sent and, when updating your operating system, it got installed, it would delete the one we have made, so to solve that you have to enter from a terminal the folder build that we created inside the gcc 0.9.3 source code and type there:   
sudo make install  
then use the steps of "**6.) SOLUTION FOR THE CORRECT SYMBOLIC LINK TO LIBSTDC++.SO.6** "  
and likewise, in case at some point Inkscape does not work, launch it from the terminal with:  
inkscape  
and then if it does not start, type:  
gcc -version  
to see which version is installed and if it is not the one we installed, 0.9.3, repeat: "**6.) SOLUTION FOR THE CORRECT SYMBOLIC LINK TO LIBSTDC++.SO.6** "  

#### Uninstall gcc 0.3.9

As I read in the help file that comes inside the source code:  

/gcc/gcc-9.3.0/INSTALL/index.html  

"Please note that GCC does not support ‘make uninstall’ and probably won’t do so in the near future as this would open a can of worms. Instead, we suggest that you install GCC into a directory of its own and simply remove that directory when you do not need that specific version of GCC any longer, and, if shared libraries are installed there as well, no more binaries exist that use them. "  

it has no uninstall command.  

## COMPILING INKSCAPE  

Download the Inkscape 1.1 source code from:  

<https://inkscape.org/es/release/all/source/archive/xz/>

the file name is:

inkscape-1.1.tar.xz

unzip it and you get:  

inkscape-1.1_2021-05-24_c4e8f9ed74  

**Note:** If you wish, you can rename it, since it is very long.  

and from a terminal enter that folder and type **one by one** the following five lines:  

    mkdir build  
    cd build  
    cmake -DCMAKE_INSTALL_PREFIX:PATH=/usr ..  
    make -j 4  
    sudo make install

Approximate compilation time: two hours or so, depending on the processor  

#### Uninstallation

It can be uninstalled by typing:  

    sudo make uninstall

this from the build directory that we created inside the Inkscape source code folder.  

## APPLICATION WORKING

After installing it, we can look for it among the applications or launch it from a terminal by typing   

inkscape

In the following image it is open:  

![](images/image_001.webp)

and the following image is of the version:  

![](images/image_002.webp)

## ABOUT THE DEB INSTALLER

I tried to create the deb of gcc 0.9.3 and of Inkscape 1.1 following these steps:  

<https://facilitarelsoftwarelibre.blogspot.com/2020/12/compilar-inkscape-1.0-deb-32-y-64-bits-mxlinux.html>  

but I could not, because it asks me for a rules file that I do not know how to create; if any of you knows how to do it, let me know, or if you make a post about how to do it  

## REFERENCES:

Solution: Error: /lib64/libstdc++.so.6: version `GLIBCXX_3.4.20′ not found  
<https://omarcerecedo.wordpress.com/2018/10/12/solucion-error-lib64-libstdc-so-6-version-glibcxx_3-4-20-not-found/>  

Solve the problem of version GLIBCXX_3.4.26 not found when CentOS uses gmake  
<https://www.programmersought.com/article/94854139306/>  

libstdc++.so.6: version `GLIBCXX_3.4.20' not found  
<https://stackoverflow.com/questions/44773296/libstdc-so-6-version-glibcxx-3-4-20-not-found/45161307>  

Issue with libstdc++.so.6  
<https://www.mathworks.com/matlabcentral/answers/329796-issue-with-libstdc-so-6>  

GLIBCXX_3.4.26 not found running cross-complied program on BeagleBone  
<https://stackoverflow.com/questions/63190229/glibcxx-3-4-26-not-found-running-cross-complied-program-on-beaglebone>  
Solution for the error message when launching Inkscape from the terminal:  
/lib/i386-linux-gnu/libstdc++.so.6: version `GLIBCXX_3.4.26' not found (required by /home/wachin/Developer/source/inkscape-1.1/build/lib/libinkscape_base.so)  

No package 'bdw-gc' found  
./configure: bdw-gc not found when building Inkscape from source - Super User  
<https://superuser.com/a/1063074/989620>  

Install dependencies Inkscape script  
<https://gitlab.com/inkscape/inkscape-ci-docker/-/raw/master/install_dependencies.sh>  

No package 'lcms2' found  
package lcms2 was not found in the pkg-config search path  
<https://www.gimp-forum.net/Thread-package-lcms2-was-not-found-in-the-pkg-config-search-path?pid=15598#pid15598>  

Could NOT find DoubleConversion (missing: DoubleConversion_LIBRARY  
cmake fails to find DoubleConversion when building on ChromeOS (#645) · Issues · Inkscape / inkscape · GitLab  
<https://gitlab.com/inkscape/inkscape/-/issues/645#note_267766355>  

Compiling Inkscape on Windows with MSYS2 - Inkscape Wiki  
<https://wiki.inkscape.org/wiki/Compiling_Inkscape_on_Windows_with_MSYS2>  
