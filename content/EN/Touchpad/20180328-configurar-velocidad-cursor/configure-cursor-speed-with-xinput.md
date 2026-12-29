---
description: "How to set the cursor speed with xinput on Ubuntu, Linux Mint, Debian, MX Linux and other distributions, with values and a script."
tags:
  - xinput
  - cursor speed
  - touchpad
  - ubuntu
  - x11
alternate: ES/Touchpad/20180328-configurar-velocidad-cursor/xinput-en-ubuntu
---
# xinput to set the cursor speed when it does not work on Ubuntu 16.04, 18.04, OpenSUSE, Linux Mint, Debian, antiX, MX Linux, etc

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2017/11/ubuntu-1704-no-funciona-la-velocidad.html

---

xinput is a command-line utility on Linux used to configure and manage input devices such as keyboards, mice, touchpads, graphics tablets, and other similar devices.

**What is xinput for?**

  * List input devices: With the xinput list command, you can see all the input devices connected to your system, including their IDs, which are needed to carry out specific configurations.
  * Configure device properties: xinput lets you modify device properties such as mouse sensitivity, touchpad scroll speed, button configuration, etc. For example, you can adjust the cursor speed or the acceleration of a mouse.
  * Enable or disable devices: You can turn specific devices on or off. This is useful, for example, if you want to disable the touchpad while you are typing to avoid accidental cursor movements.
  * Calibrate devices: It is possible to calibrate devices such as touch screens or graphics tablets to improve their accuracy.
  * Test devices: You can use xinput to send test events to input devices and see how they respond, which is useful for debugging problems or setting up key mappings.

## Requirements

You need the following: install xinput

    sudo apt install xinput

You need to know which Kernel is installed on your system, with:

    uname -r

this is because if you are sent a very large Kernel update — for example, you have Kernel version 4.x.x.x and then you are sent a 5.x.x.x — very possibly that will make what you are about to configure stop working and you will have to configure it again to get the new numbers of the devices. 

## xinput for the command line

It is possible that at some point you install some Linux — it could be Ubuntu 16.04, Ubuntu 18.04, OpenSUSE, Linux Mint, Debian, MX, etc. — and if you cannot adjust the cursor speed, it is very likely the Kernel version.  

It is also possible that the cursor speed did work for you until you were sent a Kernel update and it stopped working.  

It is also possible that the cursor speed does not work for you in some distribution with some window manager for x11 such as fluxbox, icewm, jwm, [etc](https://en.wikipedia.org/wiki/Comparison_of_X_window_managers).  

With this tutorial it will work for you.   

The following is an example on UbuntuStudio 17.04, Xubuntu 16.04, Xubuntu 18.04:

![](images/image_001.webp)  

**Tip:** Since this solution is somewhat complicated, let me give you a piece of advice: think the steps through carefully, do not skip any, remember well the values, the numbers, whether there are spaces or not, the names and to whom they belong, because you can get confused. 

**STEPS FOR MY LOGITECH K400r EXTERNAL KEYBOARD:**  

![](images/image_002.webp)  

in the image above is the keyboard I use, the Logitech [k400r](https://www.logitech.com/en-us/product/wireless-touch-keyboard-k400r) keyboard, and it has a built-in touchpad  

I must type the following in the terminal to find the identification:  

    xinput --list

**Note:** I recommend that you memorize the command above, because it happens that when you plug in several mice, or mice and keyboards that include a touchpad, the id of the keyboard in "Virtual core pointer" changes, but if you learn that command you can type it at any moment to see what the id is.

I get:

![](images/image_003.webp)

I have obtained id=10 for my Logitech K400r keyboard.  

**Note 1:** In the image above, on my Dell Inspiron 1750 laptop, only the following appear:

**Logitech K400**.- Which is the Logitech K400r external keyboard

**SynPS/2 Synaptics TouchPad.-** Which is the touchpad built into the laptop 

**Note 2:** Do not confuse it with “Virtual core keyboard”; those are values for the keys. For the touchpad of the Logitech K400r keyboard it is "Virtual core pointer"

![](images/image_004.webp)

now I must type the following with the value found:

     xinput list-props 10 

**Note:** It would be good if you memorize that command.

and I get:  

![](images/image_005.webp)  

there I have highlighted the number 139, which is the coordinate of the Transformation Matrix (in my case; in yours it must be a different one, most likely)  

Since we already know that the ID of the virtual core pointer is 10 and that "Coordinate Transformation Matrix" is 139, now we can try several cursor speeds; in the following examples I start with a high speed of 2.6 and then reduce it. Try them all with your own ID and Coordinate Transformation Matrix:

**SPEED 2.6**  

    xinput set-prop 10 139 2.600000, 0.000000, 0.000000, 0.000000, 2.600000, 0.000000, 0.000000, 0.000000, 1.000000

**SPEED 2.4**  

    xinput set-prop 10 139 2.400000, 0.000000, 0.000000, 0.000000, 2.400000, 0.000000, 0.000000, 0.000000, 1.000000

**SPEED 2.0**  

    xinput set-prop 10 139 2.000000, 0.000000, 0.000000, 0.000000, 2.000000, 0.000000, 0.000000, 0.000000, 1.000000

**SPEED 1.8**  

    xinput set-prop 10 139 1.800000, 0.000000, 0.000000, 0.000000, 1.800000, 0.000000, 0.000000, 0.000000, 1.000000

**SPEED 1.7**  

    xinput set-prop 10 139 1.700000, 0.000000, 0.000000, 0.000000, 1.700000, 0.000000, 0.000000, 0.000000, 1.000000

**SPEED 1.6**  

    xinput set-prop 10 139 1.600000, 0.000000, 0.000000, 0.000000, 1.600000, 0.000000, 0.000000, 0.000000, 1.000000

**SPEED 1.3**  

    xinput set-prop 10 139 1.300000, 0.000000, 0.000000, 0.000000, 1.300000, 0.000000, 0.000000, 0.000000, 1.000000

**TIP:** It is also obvious that, knowing you must change those three values, you can make your own speeds.  

**WARNING**  
Do not use the number 3 (300000); it is too fast and the cursor shoots off to the edges of the screen (it is useless); also do not use 2.9 (2.900000) because it is very fast too. I have gone as far as 2.6  

**SCRIPT**  
So as not to have to keep typing the command in the terminal every time, I created a script.  
In a file in Gedit paste this:  

    **#! /bin/bash

    xinput set-prop 10 139 2.600000, 0.000000, 0.000000, 0.000000, 2.600000, 0.000000, 0.000000, 0.000000, 1.000000**

save it with a name like this, for example:  

Script Activar Velocidad cursor Logitech-K400r Ubuntu 17.04.sh  

Right-click it and give it execution permissions:  

![](images/image_006.webp)  

**Download the script**  
The following is the script already prepared **(but you must edit it and put in the values that come up for you. Remember that the value 2.6 is a very high speed; you must change it)**  

_https://drive.google.com/file/d/1ApYKU2bz7l8I3iUKa9HyfKy6ZCRiTFqc/view?usp=sharing_  

**What is this script for?.-** I use it by double-clicking it so that it activates, rather than having to type the command in the terminal every time (what happens is that I take turns; I use the laptop connected to the Logitech keyboard more)  

To run the script with a right click, bash must be installed, but I think that is somewhat complicated; I hope to be able to make a video on how to make the script and how to run it, and, in this case I have to run one of the two, depending on whether I am going to use my laptop's touchpad or whether I am going to use the external keyboard with a built-in touchpad (I do not use a mouse; if you do use one, it is the same, you only have to put in the value for the mouse).

Another example:  

**STEPS FOR THE [DELL INSPIRON 1750](http://www.dell.com/us/dfh/p/inspiron-17/pd) TOUCHPAD**  

![](images/image_007.webp)  

This is the laptop I use; it is already somewhat old  

I must type in the terminal:  

    xinput --list

![](images/image_008.webp)  

Since I already know that "Coordinate Transformation Matrix" is 139, I only have to change the ID, which is **12 for my laptop's touchpad:**  

**SPEED 2.6**  

    xinput set-prop **12** 139 2.600000, 0.000000, 0.000000, 0.000000, 2.600000, 0.000000, 0.000000, 0.000000, 1.000000

**SPEED 2.4**  

    xinput set-prop 12 139 2.400000, 0.000000, 0.000000, 0.000000, 2.400000, 0.000000, 0.000000, 0.000000, 1.000000

**SPEED 2.0**  

    xinput set-prop 12 139 2.000000, 0.000000, 0.000000, 0.000000, 2.000000, 0.000000, 0.000000, 0.000000, 1.000000

**SPEED 1.8**  

    xinput set-prop 12 139 1.800000, 0.000000, 0.000000, 0.000000, 1.800000, 0.000000, 0.000000, 0.000000, 1.000000

**SPEED 1.7**  

    xinput set-prop 12 139 1.700000, 0.000000, 0.000000, 0.000000, 1.700000, 0.000000, 0.000000, 0.000000, 1.000000

**SPEED 1.6**  

    xinput set-prop 12 139 1.600000, 0.000000, 0.000000, 0.000000, 1.600000, 0.000000, 0.000000, 0.000000, 1.000000

**SPEED 1.3**  

    xinput set-prop 12 139 1.300000, 0.000000, 0.000000, 0.000000, 1.300000, 0.000000, 0.000000, 0.000000, 1.000000

**Download the script**  
The following is the script already prepared  

<https://drive.google.com/file/d/1ZjoRjx_tpEXj-2Y_QAIo4Tz5OYCj3HuC/view?usp=sharing>  

**Note 1:** I do not use a mouse because I had a [wrist problem caused by using one](https://www.microsoft.com/accessories/es-xl/support/ergonomic-comfort), but the steps are the same so that you can make the script for the mouse.  

**Note 2:** Right now the idea comes to mind of whether it would be possible to make a single script that runs the two commands for both touchpads (in my case), the laptop's and the external Logitech keyboard's, and thus this could be added to the UbuntuStudio startup so that it activates when the laptop is turned on; well, I do not know, but for the moment I will just leave it like this, because what happens is that for it to recognize it, it must be connected (and for this the script must not have spaces in its name)  

**Note 3:** If you change your [Window Manager](https://wiki.archlinux.org/index.php/Window_manager_(Espa%C3%B1ol)), for example if you are using Ubuntu and from there you install lxde, or iceWM, or XFCE or another of the many window managers for Linux, it is possible that the device id numbers will change, so you should check whether the command that activates the cursor speed stops working at some point.  

God bless you

**REFERENCES:**

**_Bug #1682193 “Mouse acceleration significantly reduced after upg...”_**

<https://bugs.launchpad.net/ubuntu/+source/xorg/+bug/1682193>

**Touchpad Synaptics**  
<https://wiki.archlinux.org/title/Touchpad_Synaptics>

** _How to disable mouse acceleration in Ubuntu 16.04 - Ask Ubuntu_**

<https://askubuntu.com/questions/794185/how-to-disable-mouse-acceleration-in-ubuntu-16-04>

 _**x11 - How can I set mouse sensitivity, not just mouse acceleration? - Unix & Linux Stack Exchange**_  
[https://unix.stackexchange.com/questions/90572/how-can-i-set-mouse-sensitivity-not-just-mouse-acceleration](https://unix.stackexchange.com/questions/90572/how-can-i-set-mouse-sensitivity-not-just-mouse-acceleration)

![](images/image_009.webp)
