---
description: "xinput-gui lets you adjust mouse and touchpad cursor speed on Linux, including external devices and x11 window managers."
tags:
  - xinput-gui
  - cursor speed
  - mouse
  - touchpad
  - x11
alternate: ES/xinput-gui/20200701-xinput-gui-velocidad-cursor/dispositivos-externos-x11
---
# xinput-gui to configure cursor speed for external devices or x11 Window Managers on Linux

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/07/no-funciona-la-velocidad-del-cursor-al.html

---

It may happen at some point that you install some Linux, for example: Ubuntu, OpenSUSE, Linux Mint, Debian, etc., and the ability to adjust the cursor speed of your mouse or touchpad, or some similar device you have connected, does not work.

### Possible reasons why cursor speed does not work

1.- A [Kernel](https://facilitarelsoftwarelibre.blogspot.com/2018/04/teclado-logitech-k400-touchpad-para.html) update was sent to you and it stopped working. In the following image of a Kernel that was once sent to me, that Kernel, when installed while updating the whole system, made the Touchpad of my Logitech K400r Keyboard stop working:

![](images/image_001.webp)

and also the SD memory of my laptop (and I have a camcorder that uses SD, isn't that inconceivable?):

![](images/image_002.webp)  

2.- Maybe you installed and used some window manager for x11 such as: fluxbox, icewm, jwm, openbox, [etc](https://draft.blogger.com/#)  

3.- You connected an external mouse or an external touchpad or another similar external device and you cannot choose the cursor speed:

![](images/image_003.webp)

The following image is of an external Keyboard with touchpad Logitech k400r, but changing the speed does not work in MX Linux 21 using the Fluxbox Window Manager (look among the applications for: "Ratón y panel táctil"):  

![](images/image_004.webp)

### How does not being able to choose the cursor speed affect me?

Your finger or fingers could hurt a lot if you use a touchpad  

### Quick installation of xinput-gui on Linux

Update the repositories and install the updates:

    sudo apt update && sudo apt upgrade  

then install:

    sudo apt install xinput python3-setuptools  

and to install the program, copy the following five lines in one go:

    wget -c https://github.com/IvanFon/xinput-gui/archive/refs/tags/0.3.1.tar.gz  
    tar xf 0.3.1.tar.gz  
    cd xinput-gui-0.3.1  
    sudo python3 setup.py install  
    echo "Dios les bendiga"

it will ask you for your password, enter it

Done, it is now installed, but the installation leftovers remain; if you want to delete them, to remove the .tar.gz file and the extracted folder:

![](images/image_005.webp)

type:

    sudo rm -fr ~/xinput-gui-0.3.1 ~/0.3.1.tar.gz

**Note:** If you wish, before doing that you can go in and see what is there, since it is the source code.

That is all; to launch it put in the terminal:

    xinput-gui

![](images/image_006.webp)

## Adding xinput-gui to startup

I suggest you add it to the startup of your operating system so that it opens; you should research on Google how to do it for your specific Window Manager

For Fluxbox you can add it in the file: /.fluxbox/startup

If you wanted to put the full path, it would be like this:

/usr/local/bin/xinput-gui

**Note:** xinput-gui needs an application icon and a .desktop launcher so that it appears among the applications; I wrote to one of the developers asking how to put an icon on it, but in English; see the letter here:

<https://docs.google.com/document/d/1EHjFYIPr8QqfMdZV-5Dw7D5etp3X7riVnxzMfrH5izs/edit?usp=sharing>

There at the end he sends me a link to learn python, but I don't know if I'll ever be able to. If any of you know how, put an icon on it and let me know if you do.

## What I use this tutorial for

I use [Fluxbox](https://facilitarelsoftwarelibre.blogspot.com/2018/10/proyecto-risenpc-fluxbox.html) and I use it to configure the touchpad of my Dell Inspiron 1750 laptop:

![](images/image_007.webp)

I also frequently use my external Logitech K400r Keyboard:

![](images/image_008.webp)

and there I configure it

you should see the following tutorial to learn how to use it:

## When a peripheral changes, update the device in xinput-gui

I was using a vertical wireless mouse when its battery ran out, so I put it to recharge and used a keyboard that has a touchpad included, the logitech k400r, but when doing this the configuration did not appear in xinput-gui; the solution is to update:

![](images/image_009.webp)

and the device should appear in:

Virtual Core Pointer

![](images/image_010.webp)

**Based on:**  

xinput-gui: Simple Graphical Tool To Configure X Input Devices | UbuntuHandbook  
<http://ubuntuhandbook.org/index.php/2019/07/xinput-gui-graphical-tool-configure-x-input-devices/>  
