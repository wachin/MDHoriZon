---
description: "How to add a startup sound in MX Linux with Fluxbox by editing the .fluxbox/startup file and using the play command."
tags:
  - fluxbox
  - mx linux
  - startup sound
  - startup
  - audacity
alternate: ES/Fluxbox/20210728-anadir-sonido-al-inicio/mx-linux-con-fluxbox
---
# How to add a startup sound in MX Linux with Fluxbox

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/10/como-anadir-un-sonido-al-inicio-en-mx.html

---

You need to have a short audio file ready; I used one in .ogg that I put in the Music folder, the file is called:

Todopoderoso.ogg   

![](images/image_001.webp)

if you want to listen to it, it's by Danilo Montero:

[View embedded content](https://drive.google.com/file/d/1psDpV6fEgFKidKqZtSXHwyl9U8GCWg3p/preview)

I edited it with Audacity (I left it in mono and only a few seconds long):  

![](images/image_002.webp)

now type in the terminal:

geany .fluxbox/startup  

or with gedit or some other text editor:  

    geany .fluxbox/startup

or

    gedit .fluxbox/startup

add the following line:  

play /home/wachin/Música/Todopoderoso.ogg &   

![](images/image_003.webp)

save and close  

Log out and log back in and you will hear it  

**REFERENCE:**

Startup and logout sounds problem - MX Linux Forum  
<https://forum.mxlinux.org/viewtopic.php?t=39661>
