---
description: "How to fix the antiX application menu in iceWM, jwm and Fluxbox when the icons of a newly installed program do not appear."
tags:
  - antix
  - icewm
  - jwm
  - fluxbox
  - application menu
alternate: ES/IceWM/20190901-menu-antix-no-refresca-iconos/programa-nuevo-en-icewm
---
# Application menu in antiX no longer reloads the icons if I install a new program (icewm)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/09/menu-de-apps-antix-no-recarga-iconos.html

---

If you have installed the Linux Operating System [antiX](http://antixlinux.com/) and use the iceWM window manager by default, it may happen that when you install a new application and click the menu refresh icon so that it appears visible among all the installed applications, it does not work for you:  

![](images/image_001.webp)  

The terminal command to check that it is working is this one:  

    desktop-menu --write-out-global

and here is a screenshot of the error:  

![](images/image_002.webp)  
**But** I already solved the problem. In the following image you will see that the error only appears for the jwm window manager:  

![](images/image_003.webp)  

that is because I already solved it for iceWM, but I have found the way to solve it for all of them, it is the following:  

**For iceWM**  

    sudo chmod -R 777 /usr/share/desktop-menu//.icewm/menu-applications
    sudo chown -R $USER:$USER /usr/share/desktop-menu//.icewm/menu-applications

**For jwm**  

    sudo chmod -R 777 /usr/share/desktop-menu//.jwm/menu-applications
    sudo chown -R $USER:$USER /usr/share/desktop-menu//.jwm/menu-applications

**For Fluxbox**  

    sudo chmod -R 777 /usr/share/desktop-menu//.fluxbox/menu-applications
    sudo chown -R $USER:$USER /usr/share/desktop-menu//.fluxbox/menu-applications

**APPLY THE SOLUTION QUICKLY FOR ICEWM, JWM, FLUXBOX**  
Also, if you want to solve the problem for all of them in one go, copy the following six lines and put them in a terminal and run them:  

    sudo chmod -R 777 /usr/share/desktop-menu//.icewm/menu-applications
    sudo chown -R $USER:$USER /usr/share/desktop-menu//.icewm/menu-applications
    sudo chmod -R 777 /usr/share/desktop-menu//.jwm/menu-applications
    sudo chown -R $USER:$USER /usr/share/desktop-menu//.jwm/menu-applications
    sudo chmod -R 777 /usr/share/desktop-menu//.fluxbox/menu-applications
    sudo chown -R $USER:$USER /usr/share/desktop-menu//.fluxbox/menu-applications

**Note**: If the last one is not executed, press ENTER at the end.  

And now, when I run the command again:  

    desktop-menu --write-out-global

and it now appears correctly:  

![](images/image_004.webp)  

**Note:** I think this error happened when trying to install a .deb with gdebi-gtk from the caja file manager by right-clicking (there is a problem in antiX with gdebi-gtk), so now whenever I am going to install something with gdebi-gtk I better open it as super administrator with "sudo gdebi-gtk" and from there in open file I look for the deb. But it has also happened after some other installations I have done and I do not know well what the cause will be, it seems to be a Bug.  

God bless you  

**Adapted from:**  

How can I become the owner of a file/folder that root owns?  
<https://askubuntu.com/a/40854/145772>  

How to change permissions from root user to all users?  
<https://unix.stackexchange.com/a/307914/312968>  
