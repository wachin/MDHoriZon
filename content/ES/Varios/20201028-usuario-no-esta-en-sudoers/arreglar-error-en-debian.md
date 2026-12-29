---
description: "Cómo añadir un usuario al grupo sudo en Debian cuando aparece el error «Username Is Not In The Sudoers File. This Incident Will Be Reported»."
tags:
  - sudo
  - sudoers
  - debian
  - permisos
  - usermod
alternate: EN/Miscellaneous/20201028-usuario-no-esta-en-sudoers/fix-username-not-in-sudoers-file-debian
---
# Fix `Username Is Not In The Sudoers File. This Incident Will Be Reported` On Debian

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/04/fix-username-is-not-in-sudoers-file.html

---

Si usted instala algún Sistema Operativo Debian:

<https://www.debian.org/>

Revisen la siguiente url para ver cómo descargar:   

<https://facilitarelsoftwarelibre.blogspot.com/search/label/Descargar%20Debian>   

sea:

  * LXDE
  * LXQT
  * GNOME
  * KDE
  * Mate
  * Cinnamon
  * Standard
  * XFCE 

no vendrá configurado para elevar los permisos con:

sudo

esto es así porque es un sistema operativo dirigido a usuarios avanzados, y por otras razones está configurado así.   

En la siguiente imagen está Debian XLQT 10 visto desde la máquina virtual:  

![](images/image_001.webp)  

y la cosa es que sin eso no se puede actualizar el repositorio de los programas.

**SOLUCIÓN**

Ponga en la terminal:   

    su -

y ponga su contraseña de super usuario, la que usó cuando instaló el Sistema Operativo (no me refiero a la contraseña de usuario)  

Y luego, como se ve en el siguiente comando, debe cambiar "usuario" por su usuario:  

    usermod -aG sudo usuario

Si no sabe cual es el nombre usuario, le explico que:  

![](images/image_002.webp)  

en mi caso me debe quedar así:  

    su -
    usermod -aG sudo wachin

ejecutar y luego:  

**reiniciar**

la PC y cuando vuelva a poner sudo en la terminal para ejecutar algún comando ejemplo:

sudo apt update

ya le funcionará  

**Nota:** Si no reinicia no funciona aunque haga lo que haga.  
Dios le bendiga  
