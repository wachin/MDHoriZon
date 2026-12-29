---
description: "Cómo reparar desde Linux una partición NTFS de Windows con Discos y ntfsfix si no permite renombrar archivos o carpetas."
tags:
  - ntfs
  - windows
  - linux
  - ntfsfix
  - gnome-disk-utility
alternate: EN/Linux-next-to-Windows/20210828-reparar-particion-ntfs/repair-windows-ntfs-partition-from-linux
---
# Reparar partición de Windows NTFS desde Linux

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/03/reparar-particion-de-windows-ntfs-desde-linux.html

---

Si se puede reparar una unidad de Windows desde Linux usando Discos, esto en caso de que alguna vez alguna partición NTFS le problemas en Linux, ejemplo que no deje renombrar algún nombre de archivo o carpeta u otro tipo de problema  

Este tutorial es para Ubuntu y sabores oficiales y para Sistemas Operativos Debian o basados en (otros se podría adaptar para tratar de hacer funcionar)    

## Instalar Discos

En Ubuntu y Sabores sólo se necesitará instalar Discos

Pero si usan algún gestor de ventanas minimalista x11 como fluxbox, iceWM, openbox, etc (o Sistemas Operativos que los usan como antiX, MX Linux) necesitará instalar "**policykit-1-gnome** " (salte este paso si usa Ubuntu o alguno de sus sabores):

**No se puede montar partición NTFS o exFAT de Windows en antiX, o si usa iceWM, fluxbox, openbox y otros x11 window manager en Ubuntu y basados en este**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/09/no-se-puede-montar-particion-exfat-o-ntfs-en-ubuntu-debian-o-bsados.html>

![](images/image_001.webp)

Luego si  

Si no tenía instalado Discos instalelo así en una terminal:

    sudo apt install gnome-disk-utility

esta aplicación está en los repositorios de Ubuntu desde Xenial:

<https://packages.ubuntu.com/gnome-disk-utility>

y en Debian desde Jessie:

<https://packages.debian.org/gnome-disk-utility>   

Se puede instalar también en synaptic buscando la palabra

gnome disks

![](images/image_002.webp)

en las propiedades, el ejecutable se llama así:  

![](images/image_003.webp)

una vez instalado,para abrirlo en antiX búsquelo en los programas instalados:  

![](images/image_004.webp)

también se puede buscar en el lanzador de aplicaciones:  

![](images/image_005.webp)

con el nombre Discos:

![](images/image_006.webp)

en otros sistemas operativos búsquelo de manera semejante

También si desea lanzarlo desde la terminal lo puede lanzar así:

    gnome-disks

y de clic en su partición, en mi caso así:

![](images/image_007.webp)

ahora hay que asegurarse que esté desmontada:

![](images/image_008.webp)

así debe de quedar:  

![](images/image_009.webp)

ahora dele clic derecho al "Dispositivo" y copie la ruta:

![](images/image_010.webp)

ahora debo yo en mi caso escribir así en la terminal:

    sudo ntfsfix /dev/sda8

y esto en imagen al ejecutarlo se ve así:

![](images/image_011.webp)

y eso es todo, ahora al abrir la partición en el administrador de archivos Thunar ya se puede cambiar nombres de carpetas, archivos, copiar, borrar en esa partición NTFS:

![](images/image_012.webp)

## REPARAR ERRORES DE UNIDAD (EN WINDOWS)

Si nada de lo anterior funciona, en Windows usted de clic derecho en la Unidad y allí hay una opción para reparar los errores, luego reinicie y entre otra vez a Linux, es muy posible que eso lo arregle.

Dios les bendiga

**Basado en:**

**Fix corrupt NTFS partition without Windows**  
<https://askubuntu.com/a/47711/145772>  
