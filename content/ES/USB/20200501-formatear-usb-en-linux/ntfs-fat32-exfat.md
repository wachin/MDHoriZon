---
description: "Tutorial para formatear un pendrive USB en Linux con Gnome Discos en NTFS, FAT32, exFAT u otros formatos, con capturas de cada paso."
tags:
  - formateo usb
  - gnome disks
  - ntfs
  - fat32
  - exfat
alternate: EN/USB/20200501-formatear-usb-en-linux/format-usb-drive-ntfs-fat32-exfat
---
# Cómo formatear (NTFS, FAT32, exFAT, otros) un Pendrive/USB en Linux con Discos

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/05/como-formatear-un-pendrive-usb-en-ubuntu.html

---

Con lo que vamos a hacer vamos a borrar todo lo que está en la memoria USB o Pendrive, recuerden siempre que deben estar seguros de que lo que está en el pendrive luego ya no lo necesitarán, o saquen respaldo antes de continuar

.   

En Ubuntu es más fácil hacer esto  

Este tutorial es sólo para ser usado en [Ubuntu](https://distrowatch.com/table.php?distribution=ubuntu) y todos sus [sabores o derivados oficiales](https://www.ubuntu.com/about/about-ubuntu/flavours): [Kubuntu](https://www.kubuntu.org/), [Lubuntu](http://lubuntu.me/), [Ubuntu Budgie](https://ubuntubudgie.org/), [Ubuntu Kylin](http://www.ubuntukylin.com/), [Ubuntu MATE](https://ubuntu-mate.org/), [Ubuntu Studio](http://ubuntustudio.org/), [Xubuntu](https://xubuntu.org/) y posiblemente en [Linux Mint](https://linuxmint.com/)

porque   

Si está usando antiX o MX Linux o en Ubuntu o sabor de Ubuntu algún Gestor de Ventanas x11 en algún otro Sistema Operativo como Debian o basado en él, vea la siguiente entrada en la sección:

**No se puede montar partición NTFS o exFAT de Windows en antiX, o si usa iceWM, fluxbox, openbox y otros x11 window manager en Ubuntu y basados en este**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/09/no-se-puede-montar-particion-exfat-o-ntfs-en-ubuntu-debian-o-bsados.html>

![](images/image_001.webp)

eso es necesario para que funcione Discos o también llamado Gnome Disk   

**INSTRUCCIONES**  

**1.- Instale[Gnome Disk](https://wiki.gnome.org/Apps/Disks)**  
Ponga en la terminal e instale:  

    sudo apt install gnome-disk-utility

Este paquete está en los repositorios de Ubuntu y está presente con ese nombre desde Xenial hasta el más último, puede revisar en:  

<https://packages.ubuntu.com/gnome-disk-utility>

y en Debian desde Jessie

<https://packages.debian.org/gnome-disk-utility>  

### **2.- Abrir Gnome Discos**

luego, para lanzarlo puede hacerlo desde el buscador de aplicaciones de su distribución:  

![](images/image_002.webp)  

Esa de arriba es una imagen de xfce4-appfinder buscando en la sección accesorios  

o buscarlo con el nombre  

Discos  

o sino aparece así, con el nombre  

gnome-disks  

![](images/image_003.webp)  

**Nota:** El procedimiento de busqueda es semejante en los diferentes Sistemas operativos  

y aquí está abierto:  

![](images/image_004.webp)  

o lo puede abrir desde la terminal así:

    gnome-disks

Ahora debe seguir los siguientes pasos:  

### **3.- Poner el pendrive en su ordenador**

y ahora en Discos me aparece mi pendrive, le doy clic (se que es el mío porque apareció una nueva unidad):  

![](images/image_005.webp)  

es posible que dependiendo de su sistema operativo aparezca montado o no  

En la imagen de abajo, dice:  

Contenido FAT versión de 32 bit - Sin Montar  

![](images/image_006.webp)  
eso significa que no está montado el Pendrive, le doy clic en el **Play** para montarlo.  

al dar clic en Play ahora me aparece así:  

![](images/image_007.webp)  

como ve en la imagen mi Pendrive esta lleno casi a la mitad  

### 3.- Desmontar el Pendrive

Como les explicaba, al poner un Pendrive en su Sistema Operativo con Ubuntu o basado en Ubuntu, al abrir Gnome Discos el Pendrive puede estar montado o desmontado, sea como sea debe estar desmontado  

Siguiendo las imagenes de arriba, estamos con el Pendrive montado, debemos desmontarlo, clic en el botón cuadrado que significa Desmontar:  

![](images/image_008.webp)  

ahora dar clic en el botón de las tuercas y clic en "**Formatear partición...** ":  

![](images/image_009.webp)  

ahora es necesario poner nombre, borrar , elegir el formato deseado:  

![](images/image_010.webp)  

aparecen estos formatos disponibles:  

Ext4  
NTFS  
FAT  

## NTFS

En mi caso lo voy a dejar con el formato NTFS pues con frecuencia pongo en mi Pendrive archivos más grandes de 4GB y esos entran con el formato NTFS (también se podría usar exFAT -tengo un amigo que sus pendrives los formatea así-):  

![](images/image_011.webp)  

**Advertencia.-** Allí arriba le puse Opcional a **Borrar**, pero sea que lo marquen o no igual les borrará todo (si lo marcan se demorará más). Sea como sea si no están seguros de que lo que está en el Pendrive no lo necesitan saquen un respaldo, y si luego se acuerdan que allí estaba algo que necesitaban lo encontrarán en su respaldo.  

Ahora si doy clic en Siguiente:  

![](images/image_012.webp)  

luego de formateado hay que montar el pendrive para poder tener accceso a los archivos:  

![](images/image_013.webp)  

y ya está.

## FAT

Si quería el formato Fat32 sólo bebía escoger ese antes y proseguir así semejante que con NTFS  

## **OTROS FORMATOS DISPONIBLES**

Para ver otros formatos, antes de formatear, en el **Tipo** de Formato de clic en "**Otro** " y clic **Siguiente**:  

![](images/image_014.webp)  

estos aparecen:  

![](images/image_015.webp)  

aquí hago una lista:  

XFS  
SWAP  
Btrfs  
F2FS  
exFAT  

De todos ellos uno de los formatos que podrían necesitar es exFAT  

## **exFAT**

Puede leer más de este formato aquí:  

**Formatear un pendrive USB: Qué formatos o sistemas de archivo elegir**  
<https://www.adslzone.net/como-se-hace/usb/formatos-pendrive-usb/>  

bien, es posible que, en algún sabor de Ubuntu no esté disponible exFAT, para habilitarlo deben estar instalados los siguientes [dos paquetes](https://askubuntu.com/a/374627/145772), y si no están instálelos:  

    sudo apt-get install exfat-utils exfat-fuse

después de instalado cierre Gnome Discos y vuelvalo a abrir y siga los pasos y verá que aparecerá exFAT  

luego si dar siguiente, hasta que aparece "Formato"  
![](images/image_016.webp)  

y después formateado hay que montarlo:  

![](images/image_017.webp)  

allí en Contenido dice exFAT:  

![](images/image_018.webp)  

y ahora lo veo en Nautilus:  

![](images/image_019.webp)  

y se ve que está vacío:  

![](images/image_020.webp)  

listo para poner los archivos  

Bueno, espero les haya gustado este tutorial, estos son los formatos que más se usan, espero que les sirva, pues a mi me sirve. Alguna consulta me escriben   

Dios les bendiga  
