---
description: "Add the path of an alternative installation on Linux, such as easyjoin, to the PATH so the system recognizes the executables."
tags:
  - path
  - easyjoin
  - bashrc
  - environment variables
  - bash
alternate: ES/Terminal/20240101-ruta-de-instalacion-alternativa/easyjoin-al-path
---
# How to add the path of an alternative installation on Linux, for example easyjoin, to the PATH so the executables are recognized by the system

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/01/como-anadir-la-ruta-de-una-instalacion-al-PATH.html

---

If at some point on Linux you need to add the path of an executable to the PATH, here is an example:  

## Installing EasyJoin   

I have downloaded easyjoin for Linux from:

<https://easyjoin.net/linux.html>

![](images/image_001.webp)

(previously I installed everything the program needs, following the page's instructions) and I downloaded the executable to a folder where I usually keep Linux programs:

AppsLinux/

and there I extracted it

![](images/image_002.webp)

### Adding the executable to the PATH

I want the operating system to recognize the place where the executable is located so I can launch it from the terminal from any location in the terminal without having to go there, that is, as if it were any other installed program that can be launched from the terminal; to do so I need to add the following path to the PATH (in my case; in yours it is another path):

/home/wachin/AppsLinux/easyjoin-linux-v2_0/  

that way, to run it by only typing in the terminal:  

EasyJoin.exe  

because that is the executable that is inside that folder:

![](images/image_003.webp)

now, I must, with some text editor, open in HOME the hidden file:

.bashrc 

![](images/image_004.webp)

**Note:** To see hidden files, Ctrl + H  

and copy there at the end the following line:

    export PATH=$PATH:/home/wachin/AppsLinux/easyjoin-linux-v2_0/ 

and paste it at the end of the .bashrc file and **Save** and **close**

![](images/image_005.webp)   

then I must log out of the operating system

**Note**: This is so that the line is executed when you log in. Although I should explain that you can put that line manually in a terminal and run it without needing to log out and it will work too; it is just that so that when you log in again it runs automatically, that is why I explain it this way so that it starts every time you turn on the computer (what we do by putting the line in .bashrc is the same as doing it manually from a terminal, or you can also add the line to the .profile file and it will work; the important thing is that it runs at startup)  

and to see that the system already recognizes it, type in a terminal:

    printenv PATH

in the following image you can see it:

![](images/image_006.webp)

**REFERENCES:**

**How to set your $PATH variable in Linux**  
<https://opensource.com/article/17/6/set-path-linux>

**How to remove a path from system path(`$PATH`) using terminal commands?**  
<https://askubuntu.com/questions/433329/how-to-remove-a-path-from-system-pathpath-using-terminal-commands>   
