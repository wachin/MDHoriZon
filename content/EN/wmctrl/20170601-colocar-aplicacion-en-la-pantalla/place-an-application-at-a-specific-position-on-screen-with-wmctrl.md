---
description: "Use wmctrl on Linux to place an application at a specific position and size on screen and move it to another workspace."
tags:
  - wmctrl
  - window management
  - icewm
  - xdotool
  - command line
alternate: ES/wmctrl/20170601-colocar-aplicacion-en-la-pantalla/wmctrl
---
# Place an application at a specific position on the screen with wmctrl

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2017/06/colocar-una-aplicacion-en-determinado.html

---

**SUMMARY:**  
The command-line program wmctrl can place any application you want at a specific position on the screen and also give it the size you want. For me this is important when sending an application to another workspace in iceWM, as I explain in the previous manual I made:  

### Move applications to another workspace automatically in Linux

<https://facilitarelsoftwarelibre.blogspot.com/2017/06/como-mover-aplicaciones-otro-espacio-de.html>  

**COMMAND -e:**  
It is important to first understand what this command is; here is an example:  

wmctrl -r Terminal -e 0,00,00,800,600  

**Where:**  
(0,) gravity, I do not know what it is for  
(0,0) are the X,Y axes; in this example wmctrl will move the application window to the top left of the screen, because the top-left corner of the screen is 0,0 on the X,Y axes  
(800,600) in this example is the width and height it will resize the window to, 800×600 pixels  

**THE VALUE OF X, Y**  
I want the terminal window to be not so high or so far to the left but further away, so I will set 90:  

wmctrl -r Terminal -e 0,90,90,800,600  

![](images/image_001.webp)  

For the coordinates you must run in a terminal (the command to install xdotool, if you do not have it installed, is in the previous tutorial)  

    xdotool getmouselocation

and place the mouse wherever you want (but you must know that the application starts from that point to the right and down) and press Enter, and the values will appear in the terminal, for example  

![](images/image_002.webp)  
but since they are close to 85 and 92, I prefer to round them to x:90 and y:90  

**Note:** Look carefully at where the mouse is located.  

**THE VALUE OF WIDTH AND HEIGHT**  
To know this you must have the program installed  

On-screen ruler (Screen Ruler)  

    sudo apt-get install screenruler

you can find it under that name  

![](images/image_003.webp)  

The program is in English; I use it to know the size in pixels  

![](images/image_004.webp)  

the program can be set horizontal or vertical, in cm, pixels, etc.  

![](images/image_005.webp)  

**SCRIPT**  
Now then, for the script, I want in this example to send the programs alarm-clock-applet and xfce4-terminal to workspace 2, and then place them at the position on the screen that I have chosen, so there will be two commands on each line (a semicolon is used to separate them), like this:  

    **#!/bin/bash
    sleep 15
    wmctrl -r Alarmas -t 1; wmctrl -r Alarmas -e 0,600,400,450,300
    wmctrl -r Terminal -t 1; wmctrl -r Terminal -e 0,90,90,800,600**

**Note 1:** To understand this well you must have seen the previous tutorial  

**Note 2:** The wmctrl program only detects one window; if you have two instances of the same application on two different workspaces, the program will not work   

**Note 3:** You will notice that this second tutorial has more commands; that is because I could not explain all of this in a single one, it was better this way, part by part. Now you will be able to understand it better and use it according to your needs. Remember that these are examples that you can adapt  

Reference:  
<https://www.freedesktop.org/wiki/Software/wmctrl/>
