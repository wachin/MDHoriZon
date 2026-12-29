---
description: "Change the login screen image in MX Linux 19.3 by editing lightdm-gtk-greeter.conf, which also changes the openbox wallpaper."
tags:
  - mx linux
  - lightdm
  - login screen
  - openbox
  - wallpaper
alternate: ES/LightDM/20210301-cambiar-pantalla-de-login/mx-linux-193-openbox
---
# Change the Login screen in MX Linux 19.3 (this changes the openbox wallpaper)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/03/cambiar-imagen-de-login-en-mx-linux-19.html

---

I was looking for how to do this; I found it in Synaptic by searching for login:

![](images/image_001.webp)

the solution is to open that file as superuser with gedit (you must have it installed) like this:

    sudo gedit /etc/lightdm/lightdm-gtk-greeter.conf

it appears like this:

![](images/image_002.webp)

with Thunar I copy the path of an image that has the right size for a wallpaper, for example I have this one:

![](images/image_003.webp)

and I paste that path carefully into Gedit:

![](images/image_004.webp)

**Note:** Make sure the image is always in a folder inside HOME (or your home folder) and never on an external partition.   

after saving, I log out and I already have the new image:

![](images/image_005.webp)

when I log in to Openbox the new image I used already appears as my wallpaper:

![](images/image_006.webp)

Also, I'll tell you that I found a post:

**MX18 How to change greeter background image**  
<https://www.linuxquestions.org/questions/antix-mx-linux-127/mx18-how-to-change-greeter-background-image-4175646087/>

there it says you can put in the terminal:

    cat /etc/X11/default-display-manager

to find out which display manager is being used; for me it gives:

![](images/image_007.webp)

it is a:

lightdm

just as seen above in Synaptic.

God bless you
