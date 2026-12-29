---
description: "Fix the black borders around GNOME application windows such as Nautilus and Gedit when using x11 window managers like Fluxbox or Openbox."
tags:
  - themes
  - gnome
  - noobslab
  - fluxbox
  - openbox
alternate: ES/Temas/20190828-bordes-negros-ventanas-gnome/solucion-noobslab-themes
---
# Black borders around GNOME application windows such as Nautilus and Gedit in x11 Window Managers (Fluxbox, JWM, Openbox, etc.) SOLUTION: noobslab themes

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/01/bordes-negros-alrededor-de-ventanas-de.html

---

On Ubuntu 18.04, if you install other Window Managers or Administrators (WM = Window Manager) such as Fluxbox, iceWM, JWM and others, in GNOME applications such as Gedit, GNOME System Monitor, dconf-editor, Nautilus, etc., a black border will appear around the program  

**Example of malfunction, Black Border in Nautilus:**  

![](images/image_001.webp)  

**Black border in Gedit:**  

![](images/image_002.webp)  

the solution is what they say [here](https://unix.stackexchange.com/questions/419969/some-gtk-apps-have-black-border-in-plasma). They say this is also caused by some themes, and what you have to do is see which themes work and which themes do not work.  

**INSTALL NOOBSLAB THEMES**  
Here there are many nice themes, most of them work well, install them like this:  

    sudo apt-get install synaptic
    sudo add-apt-repository ppa:noobslab/themes
    sudo apt-get update

then open synaptic, which will be installed among your applications, enter your password and in "Origin" look for the noobslab PPA at the top, like this:  

![](images/image_003.webp)  

there install all of them. As you will see in the image above, the two at the bottom did not install for me; a message appeared saying they were not compatible  

**CHANGE THEMES IN X11 WM**  
To change themes in x11 Window Manager you must have the package installed (or you can look for it there in synaptic, but if you are going to use the terminal you must close synaptic):  

    sudo apt-get install lxappearance

once installed, you can launch it from the terminal like this:  

    lxappearance

although it should also be among your applications.  

Once launched, in the "Control" tab are the themes; here see which ones cause problems and which ones do not.   

In my opinion, from the list below the best ones are these:  

05.3 Canta (modern SOLUTION)  
06 Flat-Remix-GTK-Darker (modern SOLUTION)  
10 Stylish (SOLUTION)  
13 vimix (SOLUTION)  

Look for them in the following images:  
04.1 Telinkrin-Buttons-Left (PROBLEM)  
![](images/image_004.webp)  

04.2 Thinlce (PROBLEM)  
![](images/image_005.webp)  

04.3 Arrongin-Buttons (PROBLEM)  
![](images/image_006.webp)  

**Note:** This is the one from the first photo  

05.1 Adwaita (no contrast on the borders)  
![](images/image_007.webp)  

05.2 Breeze (no contrast on the borders)  
![](images/image_008.webp)  

05.3 Canta (modern SOLUTION)  
![](images/image_009.webp)  

05.4 Clearlooks (no contrast on the borders)  
![](images/image_010.webp)  

06 Flat-Remix-GTK-Darker (modern SOLUTION)  
![](images/image_011.webp)  

07 Materia (no contrast on the borders)  
![](images/image_012.webp)  

08 Plane (no contrast on the borders)  
![](images/image_013.webp)  

09 Qogir (no contrast on the borders)  
![](images/image_014.webp)  

10 Stylish (SOLUTION)  
![](images/image_015.webp)  

11 Seet-Ambar (no contrast on the borders)  
![](images/image_016.webp)  

12 Ultimate (no contrast on the borders)  
![](images/image_017.webp)  

13 vimix (SOLUTION)  
![](images/image_018.webp)  

14 vimix-light (no contrast on the borders)  
![](images/image_019.webp)  

**ANOTHER SOLUTION**  
Read the following:**  

**Nice themes for IceWM, Fluxbox, Openbox, JWM and others for GNOME applications (GTK3) - SOLUTION: gnome-look.org**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/05/temas-bonitos-para-x11-wm-en-gnome-apps.html>  

God bless you  
