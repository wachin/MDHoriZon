---
description: "How to add the Open Terminal Here option in Nautilus, Dolphin, Caja, Nemo, Krusader, Double Commander, PCmanFM and Thunar with Debian packages."
tags:
  - terminal
  - file managers
  - nautilus
  - dolphin
  - thunar
alternate: ES/Varios/20201128-abrir-terminal-en-administradores/nautilus-dolphin-caja-nemo
---
# Open terminal here with file managers: Nautilus, Dolphin, Caja, Nemo, Krusader, Double Commander, PCmanFM, Thunar

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/02/abrir-terminal-aqui-con-administradores.html

---

To make using the terminal easier on Linux, the developers of the different File Managers have added the possibility of opening a terminal here  

**Open terminal here for Nautilus**  
We must install the following package:  

    sudo apt install nautilus nautilus-extension-gnome-terminal

and it works by right-clicking on an empty place:  

![](images/image_001.webp)  

and the Gnome terminal opens:  

![](images/image_002.webp)  

If you don't like the white colour of the Gnome terminal (it would be in Debian 10), in the preferences you can change it and leave the background black and the letters white if you wanted:  

![](images/image_003.webp)  

as of date 20200209 this package is available from [bionic](https://packages.ubuntu.com/nautilus-extension-gnome-terminal)(18.04) up to focal. On Debian [Buster](https://packages.debian.org/nautilus-extension-gnome-terminal) too  

**Open terminal here for Dolphin**  
On Linux Operating Systems made with KDE such as Kubuntu, KDE Neon, etc., there is no need to do anything since everything necessary is already installed there, but on Linux Operating Systems that are not based on KDE it is necessary to do it. Put in the terminal:  

    sudo apt install dolphin konsole

configure Dolphin like this:  

![](images/image_004.webp)  

there add the terminal:  

![](images/image_005.webp)  

**Note:** You can also place it on the left or right; the up and down arrows are used for that   

and, being located in the place where you need to open the terminal, click on:  

![](images/image_006.webp)  

**Set a good font size for Konsole**  
By default I don't like how Konsole looks, so I customize its appearance; you can see how to do it [here](https://facilitarelsoftwarelibre.blogspot.com/2020/02/konsole-tiene-letras-muy-pequenas-y-no.html).  

**Install all the packages needed for Konsole**  
In addition, it is necessary to install several [more](https://facilitarelsoftwarelibre.blogspot.com/2019/11/instalar-correctamente-dolphin-en-entornos-no-kde.html) packages so that everything works well.  

**Open here for Caja**  
Put the following command in the terminal:  

    sudo apt install caja caja-open-terminal mate-terminal

![](images/image_007.webp)  

and the Mate terminal will open:  

![](images/image_008.webp)  

as of date 20200209 it is available from [xenial](https://packages.ubuntu.com/caja-open-terminal) (16.04) up to focal. And on Debian from [jessie](https://packages.debian.org/caja-open-terminal) to the most recent.  

**Reference:**  
caja-open-terminal extension not working · Issue #32 · mate-desktop/caja-extensions  
<https://github.com/mate-desktop/caja-extensions/issues/32>  

**Open terminal here in Nemo**  
By default that option comes integrated, but it needs gnome-terminal:  

    sudo apt install nemo gnome-terminal

and to open the terminal here, enter some directory and right-click on an empty place:  

![](images/image_009.webp)  

**Open terminal here for Krusader**  
Put in the terminal  

    sudo apt install krusader konsole

and it is used like this:  

![](images/image_010.webp)  

**Open terminal here for Double Commander**  
Put in the terminal  

    sudo apt install doublecmd-gtk

and this is how to open the terminal here:  

![](images/image_011.webp)  

and the option is integrated, and on my system it opens the Roxterm terminal, but I am using [antiX19](https://antixlinux.com/) in this tutorial and that terminal emulator is installed here by default, which leads me to the conclusion that Double Commander will open the default Terminal of your Linux operating system  

**Open terminal here for PCmanFM**  
Put in the terminal  

    sudo apt install pcmanfm

and this is how to open the terminal here:  

![](images/image_012.webp)  

and on my system it opens the Roxterm terminal, which leads me to the conclusion that PCmanFM, like the previous one, will open the default Terminal of your Linux operating system  

**Open terminal here in Thunar**  

Put in the terminal  

    sudo apt install thunar xfce4-terminal

and this is how it opens:  

![](images/image_013.webp)  

and on my system it opens the Roxterm terminal, which leads me to the conclusion that PCmanFM, like the previous one, will open the default Terminal of your Linux operating system. But I tell you to install the XFCE terminal since Thunar is from [XFCE](https://docs.xfce.org/xfce/thunar/the-file-manager-window)

God bless you  
