---
description: "Use xdotool and wmctrl in iceWM to detect the current desktop and move applications to another workspace automatically at startup."
tags:
  - icewm
  - xdotool
  - wmctrl
  - workspaces
  - window manager
alternate: ES/IceWM/20170601-mover-aplicaciones-a-otro-escritorio/icewm
---
# Move applications to another workspace automatically on Linux in iceWM

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2017/06/como-mover-aplicaciones-otro-espacio-de.html

---

**SUMMARY:**  
When I boot the Linux operating system using the iceWM window manager, where I have some workspaces, also called Workspaces or Desktops, I want some applications to be on workspace two. This is useful to me so as not to have so many applications on workspace one where I am  

**APPLIES TO:**  
Any Linux distribution that uses workspaces, also called Workspaces or Desktops  

**DOES NOT APPLY TO:**  
Ubuntu with Unity, since it uses Compiz and that has its own tools for this  
Note: I do not know whether there is any other one that is not compatible  

**INSTRUCTIONS:**  
Install a few applications:  

    sudo apt-get install xdotool wmctrl

To find out which desktop you are on in your Linux, type in the terminal  

    xdotool get_desktop

For me, below the command when I pressed Enter, a zero appeared:  

![](images/image_001.webp)  

but I am on workspace one, this means that:  

Desktop 0 = Workspace 1  

so I now know that I must use the number one with wmctrl to be able to send the application to desktop two:  

wmctrl -r pluma -t 1  

Now that this is understood, the script has to be made:  

    **#!/bin/bash
    alarm-clock-applet &
    dolphin4 &
    chromium &
    gimp &
    xfce4-terminal &
    sleep 15

    wmctrl -r Alarmas -t 1
    wmctrl -r "Programa de manipulación de imágenes de GNU" -t 1
    wmctrl -r Terminal -t 1

    #foco en la aplicación Dolphin
    wmctrl -a Dolphin **

**Usage help, in this example**  
I only want to send three applications to desktop two  
For the Alarmas command I put Alarmas instead of alarm-clock-applet  
because although that is the name used to launch that application from  
the terminal, the wmctrl program does not recognize it, only the name  
that appears in the program's window; also to move Gimp to  
workspace 2 I must type gimp in the terminal  
so that it loads at operating system startup, but  
in wmctrl like this "Programa de manipulación de imágenes de GNU"  
because that is the name that appears in the window  
The same happens with xfce4-terminal, Terminal is the correct name  
Note: I am using Gimp from a PPA and it appears with that  
long name, I think I remember that the Gimp that comes by default  
has a shorter name.  

And last, to give focus to a specific application  
that -a command of wmctrl is so that one stays in that application  
and can work there; you can change the application  
I put Dolphin, if you wish you can delete it and put  
Chromium, and if you do not want any to appear, put the  
sign # at the beginning to disable it, like this:  
#wmctrl -a Dolphin  

And last, do distinguish well that in the first commands, which  
are for launching the applications, this symbol & goes at the end  
but wmctrl does not use it  

**Note 1:** The wmctrl program only detects one window; if you have two instances of the same application on two different workspaces the program will not work   

**Note 2:** You should know how to save the script in your home and add it to the programs that load at startup; depending on your distribution you will find different options  

Do not forget to see the following post, necessary to give it more accuracy   

**Place an application at a specific place on the screen with wmctrl**  
<https://facilitarelsoftwarelibre.blogspot.com/2017/06/colocar-una-aplicacion-en-determinado.html>   

QUERIES  
To learn how to find the desktop you are on  
<https://askubuntu.com/questions/41093/is-there-a-command-to-go-a-specific-workspace>  

To learn how to use wmctrl, how to create a script so that it starts at boot  
<https://unix.stackexchange.com/questions/27050/how-to-start-an-application-on-a-different-workspace>
