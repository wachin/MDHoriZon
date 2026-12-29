---
description: "Compile sfizz, a free engine for SFZ virtual instruments, from source code on Ubuntu and Debian and integrate it as an LV2 or VST3 plugin in Ardour."
tags:
  - sfizz
  - sfz
  - virtual instruments
  - ardour
  - debian
alternate: ES/sfizz/20240901-compilar-sfizz-sfz/instrumentos-virtuales
---
# Compiling sfizz (for playing SFZ virtual instruments) on Ubuntu and Debian from source code

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/09/instalando-sfizz-en-ubuntu-debian.html

---

Sfizz is an open-source sound engine designed to play virtual instruments based on the SFZ format, a standard for creating and distributing sound banks. It is especially useful for musicians, composers and producers who want to use SFZ sound libraries in their DAW or music software. Sfizz is lightweight and compatible with different platforms, such as Linux, macOS and Windows, and can be integrated as a VST or LV2 plugin into music production programs.

SFizz can be used as a plugin in digital audio workstations (DAWs) such as Ardour, in formats such as LV2 or VST3. It is also compatible with Linux-based systems. To use it in Ardour, you should follow these steps:

**1. Installation**

For 32-bit Debian 12 (and Linux operating systems based on it, for example MX Linux 23, etc.) I followed these steps:

here it says you have to install the following dependencies:

    sudo apt install cmake libcairo2-dev libfontconfig1-dev libfreetype6-dev \  
        libglib2.0-dev libpango1.0-dev libx11-dev libx11-xcb-dev \  
        libxcb-cursor-dev libxcb-keysyms1-dev libxcb-util-dev libxcb-xkb-dev \  
        libxkbcommon-dev libxkbcommon-x11-dev zenity libjack-jackd2-dev

you also have to install the **Qt5** development packages so that `cmake` can find `Qt5Config.cmake`

    sudo apt install qtbase5-dev qt5-qmake qtbase5-dev-tools  

I typed in the terminal, in a place where I keep source code for several programs:

    git clone --recursive https://github.com/sfztools/sfizz-ui.git

with this the repository and all the necessary submodules are downloaded:

![](images/image_001.webp)  

then we must enter the repository:

    cd sfizz-ui

then according to the tutorial:

![](images/image_002.webp)

I type:

    mkdir build && cd build
    cmake ..
    make

I wait, and when it is ready to install I type:

    sudo make install

the following image shows how the installation turned out:

![](images/image_003.webp)

to uninstall, I see there is an uninstall file:

![](images/image_004.webp)

when those files to uninstall the program exist, you type:

    sudo make uninstall

that in case you later want to uninstall it

**2. Loading in Ardour:** Open Ardour and create a MIDI track. Then, in the plugins section, look for SFizz (LV2 or VST3) and insert it on the track. From there, you will be able to load SFZ files into the plugin to play virtual instruments.

**3. SFZ instruments:** There are several free and commercial instruments in SFZ format that you can use. You can find them on sites such as <https://sfzinstruments.github.io> or <http://freepats.zenvoid.org>

The following piano sounds very nice:

<https://github.com/sfzinstruments/SalamanderGrandPiano>

SFizz is a powerful and versatile synthesizer that lets you use instruments in SFZ format inside Ardour

### REFERENCES

**Linux Build**

<https://sfztools.github.io/sfizz/development/build/linux/>

![](images/image_005.webp)

after installing them I followed these steps:

**BUILD SFTOOLS**

<https://sfztools.github.io/sfizz/development/build/>

![](images/image_006.webp)
