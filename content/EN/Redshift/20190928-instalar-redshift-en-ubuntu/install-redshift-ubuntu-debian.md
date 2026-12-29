---
description: "Install RedShift on Ubuntu and Debian to adjust screen color temperature and avoid eye strain and blue light at night."
tags:
  - redshift
  - blue light
  - eye strain
  - ubuntu
  - debian
alternate: ES/Redshift/20190928-instalar-redshift-en-ubuntu/luz-azul-al-dormir
---
# How to install RedShift to avoid eye strain and blue light at night (so you can sleep well), on Ubuntu and Debian

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/08/como-instalar-redshift-para-evitar-el.html

---

On their page:  

<http://jonls.dk/redshift/>  

it says in English:  

> ["Jon Lund Steffensen](http://jonls.dk/about/)  
>    
>  Redshift adjusts the color temperature of your screen according to your surroundings. This may help your eyes hurt less if you are working in front of the screen at night. This program is inspired by [f.lux](http://www.stereopsis.com/flux/) (please see [this post](http://jonls.dk/2009/12/flux-for-linux/) for the reason why I started this project).  
> 
> 
> ##  Project description
> 
> Redshift adjusts the [color temperature](http://en.wikipedia.org/wiki/Color_temperature) according to the position of the sun. A different color temperature is set during night and daytime. During twilight and early morning, the color temperature transitions smoothly from night to daytime temperature to allow your eyes to slowly adapt. At night the color temperature should be set to match the lamps in your room. This is typically a low temperature at around 3000K-4000K (default is 3700K). During the day, the color temperature should match the light from outside, typically around 5500K-6500K (default is 5500K). The light has a higher temperature on an overcast day."

and the translation is:  

> "Jon Lund Steffensen  
>    
>  Redshift adjusts the color temperature of your screen according to your surroundings. This may help your eyes hurt less if you are working in front of the screen at night. This program is inspired by f.lux (see this post for the reason why I started this project).  
>    
> Project Description  
>    
>  Redshift adjusts the color temperature according to the position of the sun. A different color temperature is set during the night and during the day. During twilight and early morning, the color temperature transitions smoothly from night to daytime temperature to allow your eyes to slowly adapt. At night the color temperature should be set to match the lamps in your room. This is typically a low temperature around 3000K-4000K (the default is 3700K). During the day, the color temperature should match the light from outside, typically around 5500K-6500K (the default is 5500K). The light has a higher temperature on an overcast day". 

**Note:** "K" stands for Kelvin.  

This tutorial works to install it on Ubuntu, Linux Mint and other Linux distributions such as Debian and those based on it such as [antiX](https://antixlinux.com/)  

**INSTALLATION**  
Type in the terminal:  

    sudo apt-get install geoclue-2.0 redshift-gtk redshift

After installing it, so that Redshift connects to the Geoclue service and automatically provides the time, type in the terminal:  

    touch ~/.config/redshift.conf

and then type the following command:  

    redshift -p

in this step you must wait a few minutes until it appears in the terminal like this:  

![](images/image_001.webp)  

at the end it should say: "Brightness", then go ahead and launch the program by typing the following command in the terminal:  

    redshift-gtk &

And the following is an image where I explain those last two steps, so you don't make a mistake:  

![](images/image_002.webp)  

and then it appears correctly:  

![](images/image_003.webp)  

and the screen changed color at night.  

**To start it automatically on Ubuntu**  

Well, right now I don't have Ubuntu at hand, but the program creates in the path:  

.config/autostart/  

the following entry:  

![](images/image_004.webp)  

this means that when you turn off and turn on the PC again, the program should start automatically and work.  

**Note:** If you want, you can right-click that file, open it in a text editor and see what it says inside:  

![](images/image_005.webp)  
That command you see there is for launching it.   

**To make it start automatically on antiX**  
antiX** is a Debian-based operating system; by default antiX (version 17.4.1) uses iceWM by default. And to add it to startup you must open the control panel:  

![](images/image_006.webp)  

and there click on the iceWM settings:  

![](images/image_007.webp)  

and there in the startup tab:  

![](images/image_008.webp)  

type:  

redshift-gtk &  

it should look like this:  

![](images/image_009.webp)  

and save, reboot the PC and you will see how it starts.  

**And if you want, it can also be added to session startup.-** Instead of as I explain above, it can be added to antiX autostart from the session; the advantage is that if you use fluxbox or another of the window managers that come installed in antiX, it will also open at startup; for that click here:  

![](images/image_010.webp)  

and follow the same procedure as above, like this:  

![](images/image_011.webp)  

but only use one of the two ways, otherwise two instances of the Redshift program will open for you.  

**Note:** About f.lux I made an entry on how to install and configure it, and there I also explain more things to read; I would like you to read that entry. But it can't be installed on Debian and therefore neither on antiX, since it is based on Debian (that's why I make this Redshift tutorial, because it can be installed there)  

Read:  

**How to install f.lux / fluxgui (the software that makes your life better) on Ubuntu and Debian 9, 10 to avoid eye strain and blue light**  
<https://facilitarelsoftwarelibre.blogspot.com/2019/09/como-instalar-flux-fluxgui-para-evitar-luz-azul.html>  

**Reference:**  

**How to Install and Use Redshift Ubuntu 16.04**  
https://itsfoss.com/install-redshift-linux-mint/  

**Recommended Reading:**  
Symptoms of Computer Vision Syndrome (CVS)  
[http://somosoptometristas.com/sintomas-del-sindrome-visual-informatico-digital-svi-d/](http://somosoptometristas.com/sintomas-del-sindrome-visual-informatico-digital-svi-d/)  
Computer Vision Syndrome (CVS) | Eyezen™  
[https://eyezen.es/sindrome-visual-informatico/](https://eyezen.es/sindrome-visual-informatico/)  
Computer vision syndrome - Wikipedia, the free encyclopedia  
[https://es.wikipedia.org/wiki/S%C3%ADndrome_visual_inform%C3%A1tico](https://es.wikipedia.org/wiki/S%C3%ADndrome_visual_inform%C3%A1tico)  
Computer vision syndrome - Wikipedia  
[https://en.wikipedia.org/wiki/Computer_vision_syndrome](https://en.wikipedia.org/wiki/Computer_vision_syndrome)  
10 Tips for Computer Eye Strain Relief - AllAboutVision.com  
[http://www.allaboutvision.com/cvs/irritated.htm](http://www.allaboutvision.com/cvs/irritated.htm)  
