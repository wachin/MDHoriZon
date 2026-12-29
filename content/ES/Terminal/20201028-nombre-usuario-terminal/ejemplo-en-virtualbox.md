---
description: "Cómo saber tu nombre de usuario para usarlo en la terminal, con el ejemplo de un comando usermod para VirtualBox y vboxusers."
tags:
  - terminal
  - nombre de usuario
  - virtualbox
  - vboxusers
  - usermod
alternate: EN/Terminal/20201028-nombre-usuario-terminal/how-to-find-your-username-for-the-terminal
---
# ¿Cómo saber el nombre de usuario? para usarlo en la terminal, ejemplo para VirtualBox

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/04/como-saber-el-nombre-de-usuario-para.html

---

Si tal vez usted no sabe cuál es su nombre de usuario, para ponerlo en la terminal, tomare este ejemplo de cuando necesitaba poner mi nombre de usuario en la terminal en el tutorial:  

**Activar entrada de dispositivos USB(cámara,Webcam,Impresora,Escaner,celular) en VirtualBox + Extension Pack + añadiendo el grupo vboxusers**   
<https://facilitarelsoftwarelibre.blogspot.com/2019/12/activar-entrada-de-dispositivos-usb.html>   

![](images/image_001.webp)  

aquí le explico que:  

![](images/image_002.webp)  

el tutorial me pide que ponga mi nombre de usuario en vez de "**usuario** ":  

    sudo usermod -a -G vboxusers usuario

entonces en mi caso yo debo poner así:  

    sudo usermod -a -G vboxusers wachin

lo cual se ve así:  

![](images/image_003.webp)  

y ejecutarlo  

Dios les bendiga   
