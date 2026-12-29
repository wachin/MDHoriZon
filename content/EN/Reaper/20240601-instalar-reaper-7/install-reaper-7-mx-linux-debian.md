---
description: "How to install Reaper 7 on MX Linux and Debian, translate its interface into Spanish and load a multitrack into separate tracks."
tags:
  - reaper
  - audio
  - daw
  - mx linux
  - debian
alternate: ES/Reaper/20240601-instalar-reaper-7/cargar-multitrack
---
# How to install Reaper 7 on MX Linux, Debian (and an example of use loading a Multitrack)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/06/como-instalar-reaper-en-debian--mx-linux.html

---

Reaper (Rapid Environment for Audio Production, Engineering, and Recording) is a digital audio workstation (DAW) developed by [Cockos](https://www.cockos.com/). It is a powerful and flexible tool used for audio recording, editing, mixing and mastering. Below are some of the main features and functionalities of Reaper:

## Main Features

  1. **Audio Recording and Editing**:

     * Supports professional-quality multitrack audio recording.
     * Ability to record and edit MIDI.
     * Non-destructive, real-time editing.
  2. **Compatibility and Flexibility**:

     * Compatible with a wide variety of audio and MIDI file formats.
     * Support for VST, VST3, AU, and DirectX plugins.
     * Works on Windows and macOS operating systems.
  3. **Customizable Interface**:

     * The user interface is highly customizable, allowing users to tailor the working environment to their specific needs.
     * Support for custom themes.
  4. **Efficiency and Performance**:

     * Optimized for efficient performance, allowing work with multiple tracks and effects without overloading the system.
     * Support for 64-bit and multiprocessor audio processing.
  5. **Automation and Control**:

     * Advanced automation capabilities for precise parameter control.
     * Compatible with control surfaces and MIDI controllers.
  6. **Mixing and Mastering**:

     * Professional mixing tools, including mix buses and insert effects.
     * Flexible routing capabilities for complex mixing setups.
  7. **Support and Community**:

     * Extensive documentation and tutorials available.
     * Active user community sharing resources, scripts, and extensions.

## Using Reaper

Reaper is widely used in different contexts, including professional recording studios, home music production, audio post-production for video, and more. Its versatility and accessibility make it a popular choice for both beginners and professionals.

Reaper is cross-platform (Windows, MAC OS, Linux)

### Requirements for Linux

I recommend using a Linux for Audio:

**Ubuntu Studio**  
<https://ubuntustudio.org/>

**AV Linux**  
<https://www.bandshed.net/>

**Note:** AV Linux can also use Carla <https://kx.studio/Applications:Carla>

or you can configure your Linux with JACK to use QjackCtl. See the following tutorial I made for Debian 11, which does not use PipeWire:

**How to install and use Jack Audio Connection Kit (JACK) + Ardour and its plugins with a Real-Time Kernel on MX Linux (based on Debian)**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/10/instalar-realtime-kernel-en-mx-linux.html>

### Downloading it

from:

<https://www.reaper.fm/download.php>

![](images/image_001.webp)

I am going to install it on 32-bit Debian 12; I unzip the file with a right click, Extract Here:

![](images/image_002.webp)

and inside the unzipped folder there is a text file:

![](images/image_003.webp)

and I read the instructions:

![](images/image_004.webp)

From these instructions I take the following list, which will serve well for Debian 11, Debian 12 and the respective MX Linux versions such as MX Linux 21 and MX Linux 23

    sudo apt install libc6 gcc libmp3lame0 ffmpeg vlc

Pulseaudio should already be installed, and the libstdc++ library should also be installed, only that on Debian it has a number:

On Debian 12 bookworm it is called:

    sudo apt install libstdc++6

On Debian 11 Bullseye I will check the name in synaptic later.

About the library: libSwell, which is mentioned there; well, I will explain that one comes there:

![](images/image_005.webp)

the program can be launched without installing it; I, after having verified that the executable:

reaper

is marked as executable (it already comes marked):

![](images/image_006.webp)

### To launch Reaper Portable with JACK on Linux, example with QjackCtl and then REAPER

On Debian 11 and operating systems based on it such as MX Linux 21, QjackCtl is used to activate JACK, and I use it as follows: before launching Reaper, JACK must have been started with QjackCtl - I open it and press Play, and then if I double-click the “reaper” file so that it runs, it opens, as seen in the following image:

![](images/image_007.webp)

**Note:** On Debian 12 and operating systems based on it such as MX Linux 23, PipeWire is being used and QjackCtl is no longer used; instead qpwgraph is used, which serves to control PipeWire and is also used in a different way; you must look into that carefully (I still use it with Pulseaudio and JACK)

### How to translate it into Spanish

At the following link it is available for this version 7:

<https://www.reaperespa.com/descargar-reaper-en-espanol/>

![](images/image_008.webp)

download the translation from there

**Note:** You must have opened Reaper at least once for the files to appear in the hidden folder.

and unzip it:

![](images/image_009.webp)

(Image in Thunar)

and copy the file:

**es_ES.ReaperLangPack**

![](images/image_010.webp)

and in your file manager, showing the hidden files with Ctrl + H, go to:

.config/REAPER/LangPack/

and paste it there:

![](images/image_011.webp)

(This image is from the Dolphin file manager)

![](images/image_012.webp)

(Image in Thunar)

then open Reaper (if you had it open, close it and open it again) and choose:

![](images/image_013.webp)

And you can choose one of the two languages, since now there is one more:

![](images/image_014.webp)

you know, it seems to me that it is better to always do it this way, because there are tutorials on the Internet that are in English and the best way to understand them well is to use the interface in English

### Installing Reaper on the system

To install it on the system, open a terminal inside the unzipped program folder and type:

    ./install-reaper.sh

the following image is of the 32-bit version, but it is the same on 32 or 64 bit:

![](images/image_015.webp)

**Explanation, the Relative Path:** “**./** ” indicates that the **install-reaper.sh** script is in the current directory. On Linux, “**.** ” represents the current directory, and “**./** ” is used to run a file that is in that directory. This is important because, by default, the Linux shell _(Command-Line Interface: The shell provides an environment where users can type and run commands directly. This contrasts with a graphical user interface GUI, which uses icons and menus.)_ does not look in the current directory to run commands, unless explicitly specified.

And I show you a screenshot when pressing Enter:

![](images/image_016.webp)

there on the option:

i

it says:

> 
>     [I]nstall REAPER (you will be prompted for various options)  
>        This install script can put the REAPER program into /opt  
>        or ~/opt, or a path of your choice, and optionally set  
>        up desktop integration (menu items, file associations).

whose translation is:

> 
>     [I]nstale REAPER (you will be prompted for various options)  
>     
>     This install script can put the REAPER program into /opt  
>     or ~/opt, or a path of your choice, and optionally set up  
>     desktop integration (menu items, file associations).

type:

i

and press Enter:

and it asks:

> 
>     Install REAPER  
>      [1] Install to /opt (in /opt/REAPER) [will require sudo password entry]  
>      [2] Install to /home/wachin/opt (in ~/opt/REAPER)  
>        
>      Or, enter a path starting with / or ~/ to install to that path  
>      (e.g. /foo to install into /foo/REAPER, or ~/foo to install into ~/foo/REAPER)  
>        
>      Path to install [1,2, or whatever]:

whose translation is:

> 
>     Install REAPER  
>     [1] Install to /opt (in /opt/REAPER) [will require sudo password entry]  
>     [2] Install to /home/wachin/opt (in ~/opt/REAPER)  
>     
>     Or, enter a path starting with / or ~/ to install to that path  
>     (e.g. /foo to install into /foo/REAPER, or ~/foo to install into ~/foo/REAPER)  
>     
>     Path to install [1, 2, or whatever]:

type one:

1

that will install Reaper in /opt/ and press Enter

and it asks a few things, type

y

and it asks:

> 
>     **Would you like to add desktop integration for this install [Y/N]?:**

which translated is:

> 
>     **Would you like to add desktop integration for this install [Y/N]?:**

and answer yes:

y

and press ENTER

then it asks:

> 
>     **Would you like to symlink /usr/local/bin/reaper to /opt/REAPER/reaper [Y/N]?:**

which translated is:

> 
>     **Would you like to create a symbolic link /usr/local/bin/reaper to /opt/REAPER/reaper [Y/N]?:**

answer yes: “y” because if not it does not work

then it asks:

> 
>     Confirm:
>     Copy files to: /opt/REAPER
>     + Perform desktop integration for /opt/REAPER/reaper
>     + Symlink /usr/local/bin/reaper to /opt/REAPER/reaper
>     
>     Proceed with installation [Y/N]?:

whose translation is:

> 
>     Confirm:
>      Copy files to: /opt/REAPER
>      + Perform desktop integration for /opt/REAPER/reaper
>      + Symlink /usr/local/bin/reaper to /opt/REAPER/reaper
>     
>     Proceed with installation [Y/N]?:

enter “y” and your password and press Enter to integrate Reaper into your Linux system.

And well, maybe you wonder why the developer does not create a deb or an AppImage; well, I think that the developer maybe develops it on a MAC or on Windows and from there ports it to the other operating systems, and thank God it is on Linux, and what he has provided is a basic installation method for Linux

![](images/image_017.webp)

**And to launch it**, well you already know that first you have to open QJackCtl and press Play and then open Reaper

### Loading a Multitrack

I am going to load the worship multitrack:

La Niña de tus ojos

In the following example I have six tracks:

![](images/image_018.webp)

and I click on:

Insert - File

![](images/image_019.webp)

there look for the files and select one and hold down the “Shift” key and then with the keyboard arrow down or up (depending on where you are going to take them from) select them all:

![](images/image_020.webp)

and click Open and I will insert them separately:

![](images/image_021.webp)

and it imports them:

![](images/image_022.webp)

and click Play

What I did is that I wanted to listen to the bass well, so I turned down the sound of the rest.

God bless you

**References**

**How to Import a Set of Multitracks into Reaper**  
<https://www.youtube.com/watch?v=4ITD76c331I>
