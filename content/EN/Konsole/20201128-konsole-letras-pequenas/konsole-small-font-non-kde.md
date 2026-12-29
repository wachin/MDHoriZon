---
description: "How to make Konsole text larger in non-KDE environments by creating a profile with a bigger monospaced font and selecting it as the default."
tags:
  - konsole
  - fonts
  - terminal
  - non-kde environments
alternate: ES/Konsole/20201128-konsole-letras-pequenas/aumentar-tamano-fuente
---
# Konsole has very small letters that cannot be seen well (in non-KDE environments)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/02/konsole-tiene-letras-muy-pequenas-y-no.html

---

This is how Konsole appears when you just install it (this is for non-KDE-based Operating Systems):  

![](images/image_001.webp)  

so that they look better, I like to configure it like this:  

click on "Preferences/Configure Konsole"  

![](images/image_002.webp)  

and then:  

![](images/image_003.webp)  

and I give the profile a name:  

![](images/image_004.webp)  

and by default it is like this:  

![](images/image_005.webp)  

and I set it like this:  

![](images/image_006.webp)  

and I apply:  

![](images/image_007.webp)  

generally a console is given monospaced fonts such as:

**Ubuntu Mono**

from the package: 

fonts-ubuntu-console

**Liberation Mono**

from the package:   

fonts-liberation

**Dejavu Sans Mono**

from the package:  

fonts-dejavu

**IBM Plex Mono**  

from the package

fonts-ibm-plex

**Note:** When you install a font, you must restart Konsole (close all instances and open it again) so that they appear as available  

and other fonts

for example I set it like this:  

![](images/image_008.webp)  

and click ok:  

![](images/image_009.webp)  

now I must change the profile in:  

![](images/image_010.webp)  

and that's it:  

![](images/image_011.webp)  

and if you did not like the font type or size, you can edit it:  

![](images/image_012.webp)  

and there click on the tab: "Appearance"

#### Even so, it does not work

Restart the computer and configure it again, and if it does not work, restart the computer and configure it again. I have done this on:

antiX 19, MX Linux 19 based on Debian 10 Buster  
antiX 21, MX Linux 21 based on Debian 11 Bullseye

and it always works for me (at some point the settings will stick).   

If you have any question, tell me  

God bless you  
