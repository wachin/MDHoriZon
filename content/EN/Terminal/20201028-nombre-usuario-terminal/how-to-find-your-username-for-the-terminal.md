---
description: "How to find your username to use it in the terminal, with the example of a usermod command for VirtualBox and vboxusers."
tags:
  - terminal
  - username
  - virtualbox
  - vboxusers
  - usermod
alternate: ES/Terminal/20201028-nombre-usuario-terminal/ejemplo-en-virtualbox
---
# How to find your username to use it in the terminal, example for VirtualBox

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/04/como-saber-el-nombre-de-usuario-para.html

---

If you happen not to know what your username is, in order to put it in the terminal, I'll use this example from when I needed to put my username in the terminal in the tutorial:  

**Enable USB device input (camera, webcam, printer, scanner, cell phone) in VirtualBox + Extension Pack + adding the vboxusers group**   
<https://facilitarelsoftwarelibre.blogspot.com/2019/12/activar-entrada-de-dispositivos-usb.html>   

![](images/image_001.webp)  

here I explain that:  

![](images/image_002.webp)  

the tutorial asks me to put my username instead of "**usuario** ":  

    sudo usermod -a -G vboxusers usuario

so in my case I have to put it like this:  

    sudo usermod -a -G vboxusers wachin

which looks like this:  

![](images/image_003.webp)  

and run it  

God bless you   
