---
description: "Cambiar la imagen de la pantalla de login en MX Linux 19.3 editando lightdm-gtk-greeter.conf, lo que también cambia el wallpaper de openbox."
tags:
  - mx linux
  - lightdm
  - pantalla de login
  - openbox
  - wallpaper
alternate: EN/LightDM/20210301-cambiar-pantalla-de-login/change-login-screen-in-mx-linux-19-3
---
# Cambiar la pantalla de Login en MX Linux 19.3 (esto cambia el wallpaper de openbox)

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/03/cambiar-imagen-de-login-en-mx-linux-19.html

---

Estaba buscando cómo hacer esto, encontré en Synaptic buscando login:

![](images/image_001.webp)

la solución es abrir ese archivo como super usuario con gedit (debe tenerlo instalado) así:

    sudo gedit /etc/lightdm/lightdm-gtk-greeter.conf

aparece así:

![](images/image_002.webp)

con Thunar copio la ruta de una imagen que tenga el tamaño para wallpaper, ejemplo tengo esta:

![](images/image_003.webp)

y pego esa ruta con cuidado en el Gedit:

![](images/image_004.webp)

**Nota:** Que la imagen siempre esté en una carpeta dentro de HOME (o carpeta personal) y núnca en una partición externa.   

después de guardar, cierro sesión y ya tendré la nueva imagen:

![](images/image_005.webp)

al hacer login en Openbox ya me aparece de wallpaper la imagen nueva que usé:

![](images/image_006.webp)

Además les cuento que encontré una entrada:

**MX18 How to change greeter background image**  
<https://www.linuxquestions.org/questions/antix-mx-linux-127/mx18-how-to-change-greeter-background-image-4175646087/>

allí dice que se puede poner en la terminal:

    cat /etc/X11/default-display-manager

para saber cuál es el administrador de pantalla que se está usando, a mi me da:

![](images/image_007.webp)

es un:

lightdm

así como se ve arriba en Synaptic.

Dios les bendiga
