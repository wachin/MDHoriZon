---
description: "Añade los menús Extraer aquí y Comprimir con Engrampa a Dolphin en KDE 5 y Dolphin4, con dependencias, instalación y explicación de cada comando."
tags:
  - engrampa
  - dolphin
  - kde
  - menú contextual
  - compresión de archivos
alternate: EN/Engrampa/20190901-extraer-comprimir-con-engrampa/extract-here-and-compress-with-engrampa-dolphin
---
# Extraer aquí y Comprimir con Engrampa en español para Dolphin o Dolphin4 (Opcional)

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2019/09/extraer-aqui-y-comprimir-con-engrampa.html

---

Si bien es cierto se puede instalar [Ark](https://facilitarelsoftwarelibre.blogspot.com/2021/03/extraer-aqui-con-ark-en-dolphin-en-OS-no-KDE.html) para descomprimir o comprimir archivos y carpetas** me he dado cuenta que Ark no descomprime como se hace en Thunar, Nautilus, Caja, Nemo, y otros, pues ejemplo al descomprimir archivos .tar.gz me los descompríme en muchas subcarpetas y me parece que es una perdida de tiempo, así que mejor uso este Extraer aquí que he hecho que usa engrampa.

## Para saber qué versión de KDE estoy usando

Lo siguiente lo debo de explicar por un caso alguien quiera usar algún Linux antiguo de antes del 2019. Si usted usa un Linux despues del 2019 no necesitaría saber esto (omita la lectura de este título), pero por un caso lo pongo aquí, de clic en Dolphin en las cuatro rayas a la derecha arriba:

![](images/image_001.webp)

luego clic en

Ayuda / Acerca de Dolphin

![](images/image_002.webp)

y clic en la pestaña "Bibliotecas", allí se ve la versión de Qt

![](images/image_003.webp)

en este caso es la 5 o sea KDE 5 pues estoy tomando esta captura de pantalla en MX Linux 21 de 32 bits del [2021](https://mxlinux.org/blog/mx-21-wildflower-released/).  

## **INSTRUCCIONES para Dolphin KD5**

Para Linux que usen KDE 5 (o sea Qt5)  

#### Dependencias   

ponga en la terminal y ejecute:  

    sudo apt-get install dolphin engrampa rar unrar p7zip-full zip git

**Explicaciones:**  
**dolphin.-** El administrador de archivos  
**engrampa**.- Es un administrador de archivos para el entorno [MATE](https://mate-desktop.org/). Le permite crear y modificar archivos, ver el contenido de un archivo, ver un archivo contenido en un archivo y extraer archivos de un archivo. Engrampa es una bifurcación de [File Roller](http://fileroller.sourceforge.net/).   
**rar**.- Compresión RAR  
**unrar**.- Descompresión RAR  
**p7zip-full**.- Compresión y descompresión 7z  
**zip**.- Compresión zip  

### Instalación

Ahora poner en la terminal, cópielo todo, lo he preparado para que lo pueda copiar todo y se ejecute automáticamente :  

    mkdir -p ~/.local/share/kservices5/ServiceMenus
    cd /tmp
    git clone https://github.com/wachin/engrampa-kde-service
    cd engrampa-kde-service
    cp *.desktop ~/.local/share/kservices5/ServiceMenus
    cd && echo "Dios les bendiga"

Quedará una ultima linea en la terminal, dar Enter.  

**Explicaciones:**  
**mkdir -p ~/.local/share/kservices5/ServiceMenus/.-** Creamos la carpeta ServiceMenus si es que no está creada en esa ruta y si si está no pasa nada  
**cd /tmp.-** Nos colocamos en la carpeta temporal  
**git clone https://github.com/wachin/engrampa-kde-service.-** Descargamos el servicio KDE que he hecho  
**cd engrampa-kde-service.-** Nos ubicamos en el directorio donde están los archivos  
**cp *.desktop ~/.local/share/kservices5/ServiceMenus/ .-** Copiamos todos los archivos .desktop (sólo hay dos) y los pegamos al lugar donde deben estar los servicios de KDE 5 para que funcione  
**cd** Para que regrese al directorio principal  
**echo "Dios les bendiga".-** Es para terminar la ejecución de la última línea.   

Bien, ahora cierre Dolphin y vuelvalo a abrir. Le quedará así ejemplo extrayendo el contenido de un archivo:  

![](images/image_004.webp)

o comprimir carpetas, clic derecho a carpeta y comprimir con dolphin con engrampa:

![](images/image_005.webp)

Dolphin debería quedar instalado entre los otros programas instalados, ejemplo MX Linux 21 en Fluxbox con xfce4-appfinder:

![](images/image_006.webp)

otro ejemplo en antiX 9:  

![](images/image_007.webp)  

o se desea también lo puede lanzar desde la terminal así:  

    dolphin

## **INSTRUCCIONES** para Dolphin 4

Este programa Dolphin4 ya está dado de baja desde el 2019

Está presente en Ubuntu 18.04 bionic

<https://packages.ubuntu.com/bionic/dolphin4>

Está presente en Debian 9 stretch  

<https://packages.debian.org/stretch/dolphin4>

pero por un caso alguien lo quiera usar bien puede:

### Dependencias  

    sudo apt-get install dolphin4 engrampa rar unrar p7zip-full zip

**Explicaciones:**  
**dolphin4**.- El administrador de archivos  
**engrampa**.- Herramienta de caja para extraer o comprimir archivos   
**rar**.- Compresión RAR  
**unrar**.- Descompresión RAR  
**p7zip-full**.- Compresión y descompresión 7z  
**zip**.- Compresión zip

### Instalación  

ponga en la terminal :  

    mkdir -p ~/.kde/share/kde4/services/ServiceMenus
    cd /tmp
    git clone https://github.com/wachin/engrampa-kde-service
    cd engrampa-kde-service
    cp *.desktop ~/.kde/share/kde4/services/ServiceMenus
    echo "Dios les bendiga"

Quedará una ultima linea en la terminal, dar Enter, y funcionará.  

**Explicaciones:**  
**mkdir -p ~/.kde/share/kde4/services/ServiceMenus.-** Creamos la carpeta ServiceMenus si es que no está creada en esa ruta y si si está no pasa nada  
**cd /tmp.-** Nos colocamos en la carpeta temporal  
**git clone https://github.com/wachin/engrampa-kde-service.-** Descargamos el servicio KDE que hice   
**cd engrampa-kde-service.-** Nos ubicamos en el directorio donde están los archivos  
**cp *.desktop ~/.kde/share/kde4/services/ServiceMenus.-** Copiamos todos los archivos .desktop (sólo hay dos) y los pegamos al lugar donde deben estar los servicios de KDE 4 para que funcione  
**echo "Dios les bendiga".-** Es para terminar la ejecución de la última línea.   

Bien, ahora cierre Dolphin4 y vuelvalo a abrir. Le quedará así:  

![](images/image_008.webp)  

**Nota:** Dolphin4 no crea un icono entre todas sus aplicaciones instaladas por lo cual debe ejecutarlo desde la terminal así: dolphin4  

    dolphin4

## Sobre este trabajo

He podido hacer esto gracias al trabajo de otras personas, es un Fork de:

**Extract Here and Compress - File-roller**  
<https://www.kde-look.org/p/998273/>  
Por: LDCDC  
<https://store.kde.org/u/ldcdc>  

donde le cambié las opciones para que pueda funcionar con Engrampa.

Además añadí varios lenguajes basandome en:

**Extract And Compress KDE4**  
<https://store.kde.org/p/998466/>  
Por: painkiller101  
<https://store.kde.org/u/painkiller101>

**TUTORIAL APLICABLE A:**  
- [Ubuntu](https://distrowatch.com/table.php?distribution=ubuntu) y todos sus [sabores o derivados oficiales](https://www.ubuntu.com/about/about-ubuntu/flavours): [Kubuntu](https://www.kubuntu.org/), [Lubuntu](http://lubuntu.me/), [Ubuntu Budgie](https://ubuntubudgie.org/), [Ubuntu Kylin](http://www.ubuntukylin.com/), [Ubuntu MATE](https://ubuntu-mate.org/), [Ubuntu Studio](http://ubuntustudio.org/), [Xubuntu](https://xubuntu.org/) y no oficiales como: [Linux Mint](https://distrowatch.com/table.php?distribution=mint), [Trisquel](https://distrowatch.com/table.php?distribution=trisquel), [Elementary OS](https://distrowatch.com/table.php?distribution=elementary), [Zorin OS](https://distrowatch.com/table.php?distribution=zorin), [KDE Neon](https://distrowatch.com/table.php?distribution=kdeneon), [Pop!_OS](https://distrowatch.com/table.php?distribution=popos), [Linux Lite](https://distrowatch.com/table.php?distribution=lite), [Trisquel](https://trisquel.info/), etc y Sistemas Operativos basados en [Debian](https://distrowatch.com/table.php?distribution=debian) como son: [MX Linux](https://distrowatch.com/table.php?distribution=mx), [Deepin](https://distrowatch.com/table.php?distribution=deepin), [antiX](https://distrowatch.com/table.php?distribution=antix), [Kali](https://distrowatch.com/table.php?distribution=kali), [Sparky](https://distrowatch.com/table.php?distribution=sparky), [Parrot](https://distrowatch.com/table.php?distribution=parrot), [Tails](https://distrowatch.com/table.php?distribution=tails), [Q4OS](https://distrowatch.com/table.php?distribution=q4os), [PureOS](https://distrowatch.com/table.php?distribution=pureos), [Voyager Live](https://distrowatch.com/table.php?distribution=voyager), [Volumio](https://distrowatch.com/table.php?distribution=volumio), [Raspbian](https://distrowatch.com/table.php?distribution=raspbian), [Whonix](https://distrowatch.com/table.php?distribution=whonix), [Slax](https://distrowatch.com/table.php?distribution=slax), [SteamOS](https://distrowatch.com/table.php?distribution=steamos), [AV Linux](https://distrowatch.com/table.php?distribution=avlinux), [SolydXK](https://distrowatch.com/table.php?distribution=solydxk), [Pardus](https://distrowatch.com/table.php?distribution=pardus), [Proxmox](https://distrowatch.com/table.php?distribution=proxmox), [Academic GNU/Linux](https://distrowatch.com/table.php?distribution=academix), [Univention Corporate Server](https://distrowatch.com/table.php?distribution=univention), [Debian Edu/Skolelinux](https://distrowatch.com/table.php?distribution=skolelinux), etc, los cuales usan la administración de paquetes [DEB](https://es.wikipedia.org/wiki/Deb)  

**y debería de funcionar en:**  
distribuciones que usan la administración de paquetes [RPM](https://es.wikipedia.org/wiki/RPM_Package_Manager) como [Fedora](https://distrowatch.com/table.php?distribution=fedora), [Red Hat](https://distrowatch.com/table.php?distribution=redhat), [OpenSUSE](https://distrowatch.com/table.php?distribution=opensuse), [CentOS](https://distrowatch.com/table.php?distribution=centos), [Scientific](https://distrowatch.com/table.php?distribution=scientific), etc  
- Otros Linux basados en [Arch Linux](https://distrowatch.com/table.php?distribution=arch) como: [Antergos](https://distrowatch.com/table.php?distribution=antergos), [Manjaro](https://distrowatch.com/table.php?distribution=manjaro), [ArchBang](https://distrowatch.com/table.php?distribution=archbang)  
- y otras distribuciones independientes de Linux como: [Gentoo](https://distrowatch.com/table.php?distribution=gentoo), [Mageia](https://distrowatch.com/table.php?distribution=mageia), [Quirky](https://distrowatch.com/table.php?distribution=quirky), [Solus](https://distrowatch.com/table.php?distribution=solus), etc. ** _Pero allí se usan otros comandos para instalar aplicaciones los cuales usted deberá de buscar._**

Dios les bendiga, me escriben alguna consulta 
