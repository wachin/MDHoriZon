---
description: "Solución al error «Not authorized to perform operation (udisks-error-quark, 4)» de gnome-disk-utility al montar una partición NTFS."
tags:
  - ntfs
  - gnome-disk-utility
  - udisks
  - policykit
  - antix
alternate: EN/Linux-next-to-Windows/20200301-error-udisks-al-montar-ntfs/fix-not-authorized-udisks-error-ntfs-partition
---
# Solución: No puedo acceder(montar el sistema de archivos) a una partición NTFS. gnome-disk-utility(Discos) dice: "Not authorized to perform operation (udisks-error-quark, 4)"

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/03/no-puedo-acceder-a-una-particion-ntfs.html

---

Si al querer acceder a un Disco o una partición NTFS al abrirla con Discos  

Discos se instala así:  

    sudo apt install gnome-disk-utility

le sale en la terminal:  

![](images/image_001.webp)  

es porque está usando en antiX, MX Linux u algún Ubuntu o sabor de Ubuntu algún Gestor de ventanas x11 como son fluxbox, openbox, iceWM y otros. Para solucionar este problema:  

**INSTRUCCIONES**  
Ponga en la terminal:  

    sudo apt install policykit-1-gnome

Este paquete está en Sistemas Operativos Linux basados en Debian como MX Linux, y también en Ubuntu, lo pueden constatar en:

<https://packages.debian.org/policykit-1-gnome>

<https://packages.ubuntu.com/policykit-1-gnome>  

luego poner en la terminal:  

    /usr/lib/policykit-1-gnome/polkit-gnome-authentication-agent-1

aquí pongo una imágen de cómo queda:  

![](images/image_002.webp)  

y cierre Discos si lo tenía abierto y vuelvalo a abrir y continué con lo que estaba haciendo y verá que en algún momento le aparecerá una ventana que le pregutará su contraseña:  

![](images/image_003.webp)  

pongala y funciona

Luego debe añadir esta linea:

/usr/lib/policykit-1-gnome/polkit-gnome-authentication-agent-1

a los programas que se lanzan al inicio del arranque del sistema, en cada Administrador o Gestor de ventanas es diferente, ejemplo: Fluxbox, JWM, OpenBox, iceWM, etc así que usted debe de buscar cómo hacerlo

También le recomiendo la siguiente entrada:

**No se puede montar partición NTFS o exFAT de Windows en antiX, o si usa iceWM, fluxbox, openbox y otros x11 window manager en Ubuntu y basados en este**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/09/no-se-puede-montar-particion-exfat-o-ntfs-en-ubuntu-debian-o-bsados.html>  
