---
description: "How to see the instructions each winetricks component contains, using speechsdk as an example: download the script and search for the name."
tags:
  - winetricks
  - wine
  - speechsdk
  - command line
alternate: ES/Winetricks/20200428-winetricks-saber-que-contiene/ejemplo-speechsdk
---
# winetricks: how to find out what it contains, speechsdk example

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/04/winetricks-como-saber-que-tiene-dentro.html

---

Wine has an add-on called winetricks, which can install many Windows components to make certain Windows applications work. This time I am curious to know what instructions each component has, and to find out you have to do this:  

**Download winetricks**  
Put in the terminal:  

    wget  https://raw.githubusercontent.com/Winetricks/winetricks/master/src/winetricks

this will download it to your HOME, open it with a right click with some text editor, for example:  

![](images/image_001.webp)  

there, in my case I searched for the name of the script, which is:  

speechsdk  

like this:  

![](images/image_002.webp)  

and as you can see, I found it   

**REFERENCES:**  

<https://wiki.winehq.org/Winetricks>  

<https://forum.winehq.org/viewtopic.php?t=30711>  
