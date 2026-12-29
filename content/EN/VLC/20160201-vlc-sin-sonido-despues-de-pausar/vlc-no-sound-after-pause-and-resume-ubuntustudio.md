---
description: "Why VLC loses sound after pausing and resuming in UbuntuStudio and how to fix it by switching the audio output to ALSA."
tags:
  - vlc
  - sound
  - alsa
  - pulseaudio
  - ubuntustudio
alternate: ES/VLC/20160201-vlc-sin-sonido-despues-de-pausar/ubuntustudio
---
# VLC Has No Sound After Pausing and Resuming (UbuntuStudio)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2016/02/vlc-no-tiene-sonido-despues-de-pausarlo.html

---

**SUMMARY:**  
For me VLC is one of the best video players there is. In UbuntuStudio since version 14.04 (maybe earlier), when I pause and then resume the video it stops having sound. This tutorial could be useful on Ubuntu and other Linux systems  

**CAUSE:**  
According to this translation I have made:  

"This error is a conflict between VLC-ALSA and the PulseAudio that runs in the background"  

**SOLUTION:**  
The solution here for me on UbuntuStudio 15.10 is to set the audio output to ALSA, like this:  

In VLC click on Preferences:  

![](images/image_001.webp)  

There click on the list of audio output modules:  

![](images/image_002.webp)  

and choose ALSA:  

![](images/image_003.webp)  
This is how it ends up for me:  

![](images/image_004.webp)  

That is how I saved the configuration, and after closing VLC and opening it again, from then on it no longer loses sound  

Source:  

# VLC stops playing audio after pause/resume or seek 

<https://bugs.launchpad.net/ubuntu/+source/vlc/+bug/696841>

"This "bug" is a conflict between VLC-ALSA and the PulseAudio daemon. More of a misconfigured VLC than a bug really.
