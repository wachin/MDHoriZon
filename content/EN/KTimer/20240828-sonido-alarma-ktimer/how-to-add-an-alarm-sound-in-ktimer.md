---
description: "How to set up an alarm sound in KTimer using Audacious and the sound-theme-freedesktop package, or with a custom audio file."
tags:
  - ktimer
  - alarm
  - audacious
  - sound-theme-freedesktop
  - mx linux
alternate: ES/KTimer/20240828-sonido-alarma-ktimer/anadir-alarma
---
# How to add an alarm sound in Ktimer

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/03/como-anadir-un-sonido-de-alarma-en-Ktimer.html

---

KTimer is a good alarm but it does not come with sound configured, at least on MX Linux 21. 

Note: This tutorial is quite difficult; if you want a better alarm [see](https://facilitarelsoftwarelibre.blogspot.com/2024/03/instalar-alarm-clock-applet-en-mx-linux-21.html).

**Requirements:**  
- Ktimer  
- Audacious  
- ound-theme-freedesktop (it should be installed on many Linux distributions)

    sudo apt install ktimer audacious

To add an audio from an alarm preinstalled on MX Linux (on other Linux distributions it should also be possible), we can quickly add a sound that should be installed by default thanks to the package:

sound-theme-freedesktop 

see in Synaptic that it is installed by default and the sound I am going to use:

![](images/image_001.webp)

**Note**: If it were not installed, we install it.

## In Audacious press the button to play the song

Open audacious and it appears like this:

![](images/image_002.webp)

click the REP button and it should look like this:

![](images/image_003.webp)

## Add the song command to KTimer 

To be able to play that sound we must add it, click on: 

**New**

![](images/image_004.webp)

and paste the following command:

    audacious -p /usr/share/sounds/freedesktop/stereo/alarm-clock-elapsed.oga

in the:

**Command line**

![](images/image_005.webp)

Edit the hour, minute and second and click on play:

![](images/image_006.webp)

when you click Play, after the time is up the sound will be triggered in Audacious

**Note**: You must adjust the audio volume in the system and in audacious. If you want to stop the alarm you do it in audacious.

## Setting a custom audio

In the place where you have an audio file, for example I am using Thunar and I right-click on it:

![](images/image_007.webp)

and paste it into Gedit:

![](images/image_008.webp)

I put that path in quotes and fix it like this:

    audacious -p "/home/wachin/Música/019 Zach Williams - No Longer Slaves (Live).mp3"

you can do the same with any audio  

**REFERENCES**  

ktimer, how to play sound  
https://forums.opensuse.org/showthread.php/519277-ktimer-how-to-play-sound
