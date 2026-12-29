---
description: "Add programs to startup (autostart) in Q4OS from the Control Center, using .desktop files, xinput-gui and the knotes launch path."
tags:
  - q4os
  - autostart
  - tde
  - xinput-gui
  - knotes
alternate: ES/Varios/20231101-programas-al-inicio-q4os/arranque-automatico
---
# How to add programs to startup (autostart) in Q4OS

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2023/11/como-anadir-programas-al-inicio-en-q4os.html

---

I have installed Q4OS version 4 Gemini (to try it):

<https://sourceforge.net/projects/q4os/files/oldstable/>

and I want to add applications that run when the operating system starts, these are the steps:

Click Start - Control Center

![](images/image_001.webp)

there click on:

click on TDE Components

![](images/image_002.webp)

and there click on:

Autostart

![](images/image_003.webp)

then click on:

Add

![](images/image_004.webp)

and in the following image I am adding Chromium:

![](images/image_005.webp)

as you can see:

![](images/image_006.webp)

if I click it will be added; this is because what I clicked on is a .desktop file that already has everything configured, so there is nothing else to do

## Adding a program that does not have a .desktop file to startup (xinput-gui example)

All the programs that have .desktop files to be launched in the system have their files in:

/usr/share/applications/

but sometimes there are applications that do not have them, for example xinput-gui:

**How to configure cursor speed for external devices or for X11 Window Managers on Linux with xinput-gui**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/07/no-funciona-la-velocidad-del-cursor-al.html>

since I know the path where the launcher program is, in this case:

/usr/local/bin/xinput-gui

I must add that whole line in the previous step, I will only have to copy and paste it there:

![](images/image_007.webp)

to this application I am going to write more data since it does not have them (it does not have them because it does not have a .desktop file), I click on the tab:

Application

![](images/image_008.webp)

and I leave it like this:

Name: xinput-gui

Description: A simple GUI for the Xorg Xinput tool

Comment: xinput lets you edit properties of devices such as keyboards, mice and touchpads

Command: /usr/local/bin/xinput-gui

![](images/image_009.webp)

and altogether I have added the following:

![](images/image_010.webp)

## Problem with knotes-trinity

Although it can be added from the menu:

Applications - Accessories - Utilities - Desktop - Knotes

![](images/image_011.webp)

it does not work, the entry is created like this:

![](images/image_012.webp)

To find out the whole path, we open synaptic and search for

Knotes

![](images/image_013.webp)

I copy the path, which is this:

/opt/trinity/bin/knotes

and I paste it:

![](images/image_014.webp)

and so I have the launch path of KNotes corrected

I click on **Apply** and **OK,** and now when the system starts again it will open correctly

All of these will run at startup

**Note:** It is possible that the most current version <https://sourceforge.net/projects/q4os/files/> is better than this one. It is lighter than KDE, for example Knotes uses fewer dependencies and that is the developers' point of view

God bless you
