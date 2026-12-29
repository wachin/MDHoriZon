---
description: "Cómo descomprimir una ISO de Linux, montar su archivo Squashfs con mount y copiar su contenido desde la terminal."
tags:
  - iso
  - squashfs
  - terminal
  - linux
alternate: EN/Terminal/20220428-descomprimir-iso-de-linux/extract-linux-iso-and-squashfs-contents
---
# Cómo descomprimir ISO de Sistemas Operativos Linux y extraer el contenido del archivo Squashfs

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2022/04/como-descomprimir-iso-y-el-contenido-del-archivo-squashfs.html

---

Cuando usted haya descargado alguna ISO de algún Sistema Operativo Linux como ejemplo AV Linux descomprima la ISO con clic derecho:

![](images/image_001.webp)

En seguida copie toda la ruta y el nombre del archivo squashfs, en este ejemplo la ruta es:  

/media/wachin/homeMX/Dev/AVL-MXE-2021.05.22-xfce4-openbox-i386/antiX/

y el nombre de archivo es:  

linuxfs  

aquí les pongo una captura de pantalla para facil entendimiento (esto entrando en las carpetas):

![](images/image_002.webp)

y unidos los dos son:  

/media/wachin/homeMX/Dev/AVL-MXE-2021.05.22-xfce4-openbox-i386/antiX/linuxfs  

Ahora hay que montar el archivo squashfs desde la terminal con el siguiente comando:  

    sudo mount -t squashfs ruta-y-nombre/donde/esta/el-archivo-squashfs /mnt

donde hay que reemplazar por los valores que tenemos así en este ejemplo quedará así:  

    sudo mount -t squashfs /media/wachin/homeMX/Dev/AVL-MXE-2021.05.22-xfce4-openbox-i386/antiX/linuxfs /mnt

![](images/image_003.webp)  

al dar Enter hay que poner la contraseña. 

Ahora entrar en el directorio que hemos montado, así (esa captura de pantalla es en Thunar con la Vista de lista):

![](images/image_004.webp)

allí está toda la estructura de la ISO de Linux (la siguiente imagen es con la vista de iconos):

![](images/image_005.webp)

si desea algun archivo de allí puede copiarlo o copiar alguna carpeta. Pero hay carpetas que no se dejan copiar las que son accesos directos.  

**BASADO EN:**  

Extract A Squashfs To An Existing Directory  
<https://askubuntu.com/a/437883/145772>  

Falta el tomar en cuenta la opción:  

Unmount the squashfs FILE.SQUASHFS :  

sudo umount /mnt  

eso es para desmontar, pero para no enrredarnos más simplemente reiniciar el ordenador.  

Dios les bendiga  
