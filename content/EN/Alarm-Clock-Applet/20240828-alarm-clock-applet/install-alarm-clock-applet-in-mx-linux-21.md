---
description: "Compile, install and use the alarm-clock-applet alarm clock in MX Linux 21 (32 or 64 bit), with its dependencies, the deb package and sound tips."
tags:
  - alarm-clock-applet
  - mx linux
  - alarm
  - alarm clock
  - debian
alternate: ES/Alarm-Clock-Applet/20240828-alarm-clock-applet/instalar-en-mx-21
---
# How to install the alarm-clock-applet alarm clock in MX Linux 21 (32 or 64 bit), and how to use it

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/03/instalar-alarm-clock-applet-en-mx-linux-21.html

---

**Update 2024-08-12** This program is finally in the Debian 12 repositories

I need a good alarm with sound and this is the best one. At the moment the way to install it is to compile it from source, and it does not take long

**Install the dependencies**

All the dependencies of a Debian system can be installed with:

    sudo apt install build-essential cmake libgconf2-dev libxml2-dev libgtk-3-dev libgstreamer1.0-dev libnotify-dev libayatana-appindicator3-dev gettext gnome-icon-theme perl gzip

**Building and installing**

I recommend you create a folder so that inside it you can do this, for example:

mkdir Dev

cd Dev

and inside it download and extract the source code with:

`

    wget --content-disposition https://github.com/alarm-clock-applet/alarm-clock/archive/refs/tags/0.4.1.tar.gz
    tar zxvf alarm-clock-0.4.1.tar.gz
    cd alarm-clock-0.4.1

`  
`

`and compile and install:`

`  
`

`

    mkdir build && cd build
    cmake .. -DCMAKE_BUILD_TYPE=Release
    make
    sudo make install

`

`  
`

`

`and now look for it among your applications:`

`  
`

`Alarm Clock`

![](images/image_001.webp)

`

### `Creating the deb package`

`If you want to create the deb, install:`

`  
`

`

`

    sudo apt install devscripts libdistro-info-perl

**Note:** I installed the libdistro-info-perl package for myself, but it seems it is not necessary, but just in case it is, I put it here.

`

`

`now go to the root of the source code, because since we were in the build folder we must go back:`

`  
`

`

    cd ..

`

`  
`

`however, as long as it stays in the root, and there put:`

`  
`

`

    debuild

`

`  
`

and press Enter:

`  
`

![](images/image_002.webp)

`wait for it to compile`

`  
`

`The package will be created in the folder above where the source code is:`

`  
`

![](images/image_003.webp)

## Verify the sound-theme-freedesktop package 

The package should be installed by default:

sound-theme-freedesktop 

in MX Linux 21 it is installed, see in Synaptic installed by default, and the sound that alarm-clock-applet will load by default (the first sound that is in the stereo folder):

`  
`

`[![](images/image_004.webp)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjdQ8g0iKEmN66loQ0-PpZWk9yMlBQ9Zy1VEWLOaguDUN5LIVQi5PXhw44h3gtJ3T5IXqmG3gqKEli6JlrfRN-PGD4biy0wwFzMBvgP5m-6eBib6SPPKGi_j1zMzaQ4gwUV7MXxuTTJxFLbsGoTwG_dBGYuS0SGlpjiXoGRYhDUUQc3R6LQQP16G69C19Y/s629/20240308-195416%20alarm-clock-elapsed.oga.png)`

**Note:** In case it is not installed on your Linux operating system, install it

## `How to use alarm-clock-applet to add an Alarm Clock`

`First we must add a timer, `click on the plus to add an alarm

![](images/image_005.webp)

the alarm appears by default in Alarm Clock

![](images/image_006.webp)

click on Timer:

`  
`

![](images/image_007.webp)

`  
`

now you only have to set the hour, minute, seconds

and if you want to test the alarm click on:

**Play**

and close the window:

![](images/image_008.webp)

when you close the window the alarm will start on its own:

![](images/image_009.webp)

when it sounds the "Stop" button will be enabled so you can stop it

**Note:** To use it as an alarm clock you would have to use the other option and leave the computer on so that it sounds the next day.

### The developer's page

You can also see the instructions the developer has left at:

<https://github.com/alarm-clock-applet/alarm-clock>

the releases:

<https://github.com/alarm-clock-applet/alarm-clock/releases>

### Tips

Make sure your computer is playing audio, that is, for example imagine that you have a speaker turned off and the alarm cannot be heard and then something burns up; this must not happen. Test the computer's sound with some mp3 with some sound player

`  
`

`

God bless you

`

`  
`

`  
`

`**QUERIES:**`

`  
`

`**Alarm Clock - Build from source**`

`<https://alarm-clock-applet.github.io/#build-from-source>`

`  
`

`
