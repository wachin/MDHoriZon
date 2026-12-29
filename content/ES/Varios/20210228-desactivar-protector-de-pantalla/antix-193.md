---
description: "Desactivar el protector de pantalla y DPMS en antiX 19.3 con xset, de forma temporal y también permanente mediante .xinitrc."
tags:
  - antix
  - protector de pantalla
  - dpms
  - xset
  - xinitrc
alternate: EN/Miscellaneous/20210228-desactivar-protector-de-pantalla/disable-screensaver-in-antix-19-3
---
# Cómo desactivar el Screen Saver (Protector de pantalla) en antiX 19.3

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/04/desactivar-screensaver-en-antix-19.html

---

Al estar viendo películas se pone negra la pantalla después de algunos minutos

## Verificar DPMS  

Para ver si está activado el sistema [DPMS](https://wiki.archlinux.org/index.php/Display_Power_Management_Signaling) (Display Power Management Signaling = Señalización de gestión de energía de pantalla), poner en la terminal:

    xset q

mostrará:

![](images/image_001.webp)

allí dice que está Activado (Enabled)

## Desactivar DPMS   

Para desactivarlo poner en la terminal:

    xset -dpms

Si verificamos otra vez aparecerá así:

![](images/image_002.webp)

## Activar DPMS   

Para activarlo poner en la terminal:

    xset +dpms

**Visto en:**   

**Icewm: how to avoid the black screen to come after 15minutes?**  
<https://www.linuxquestions.org/questions/linux-general-1/icewm-how-to-avoid-the-black-screen-to-come-after-15minutes-668700/#post3282211>

## Desactivar permanentemente DPMS

Al archivo:  

.xinitrc

agregar lo siguiente:  

xset s off # don't activate screensaver  
xset -dpms # disable DPMS (Energy Star) features.  
xset s noblank # don't blank the video device

Al reiniciar el ordenador quedará desactivado.  

Si no está presente el archivo deberá crearlo usted  

**Visto en:**   

**How to stop the screen from blanking / blacking out?**  
h<ttps://unix.stackexchange.com/q/168763>   
