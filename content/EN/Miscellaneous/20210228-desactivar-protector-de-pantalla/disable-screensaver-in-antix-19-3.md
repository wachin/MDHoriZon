---
description: "Disable the screensaver and DPMS in antiX 19.3 with xset, both temporarily and permanently via .xinitrc."
tags:
  - antix
  - screensaver
  - dpms
  - xset
  - xinitrc
alternate: ES/Varios/20210228-desactivar-protector-de-pantalla/antix-193
---
# How to disable the Screen Saver in antiX 19.3

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/04/desactivar-screensaver-en-antix-19.html

---

When watching movies the screen goes black after a few minutes

## Check DPMS  

To see if the [DPMS](https://wiki.archlinux.org/index.php/Display_Power_Management_Signaling) system is enabled (Display Power Management Signaling), put in the terminal:

    xset q

it will show:

![](images/image_001.webp)

there it says it is Enabled

## Disable DPMS   

To disable it put in the terminal:

    xset -dpms

If we check again it will appear like this:

![](images/image_002.webp)

## Enable DPMS   

To enable it put in the terminal:

    xset +dpms

**Seen in:**   

**Icewm: how to avoid the black screen to come after 15minutes?**  
<https://www.linuxquestions.org/questions/linux-general-1/icewm-how-to-avoid-the-black-screen-to-come-after-15minutes-668700/#post3282211>

## Permanently disable DPMS

To the file:  

.xinitrc

add the following:  

xset s off # don't activate screensaver  
xset -dpms # disable DPMS (Energy Star) features.  
xset s noblank # don't blank the video device

When you restart the computer it will be disabled.  

If the file is not present you should create it  

**Seen in:**   

**How to stop the screen from blanking / blacking out?**  
h<ttps://unix.stackexchange.com/q/168763>   
