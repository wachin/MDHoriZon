---
description: "Cómo instalar Dolphin y Dolphin Folder Color para cambiar el color de las carpetas en MX Linux 19, antiX 19 y Ubuntu 18.04/16.04."
tags:
  - dolphin
  - dolphin folder color
  - mx linux
  - antix
  - kde
alternate: EN/Dolphin/20191001-colores-carpetas-dolphin-mx/change-folder-colors-in-dolphin
---
# Cambiar colores en carpetas de Dolphin (Administrador de archivos) en MX Linux 19, antiX 19 basados en Debian 10 Buster o 9, y Ubuntu 18.04, 16.04 con "Dolphin Folder Color"

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2019/10/cambiar-colores-en-carpetas-de.html

---

![](images/image_001.webp)  

## Tutorial funciona para basados en Debian 10, 9, Ubuntu 18.04, 16.04

Este tutorial es sólo para Sistemas Operativos Linux basados en Debian 10 y también recuerdo que funciona para basados en Debian 9, además basados en Ubuntu 18.04 y pueden probarlo en basados en Ubuntu 16.04

## Tutorial no funciona para Debian 11, Ubuntu 22.04

Este tutorial no es para Debian 11 y basados en él, o Ubuntu 22.04 y basados en él (no se si funciona en Ubuntu 20.04. Si alguien lo prueba me avise por favor)  

## Tutorial pensado para Linux no KDE   

Este turorial está pensado en Distribuciones Linux que NO son basadas en KDE (como Kubuntu, KDE Neon, etc) ya que allí vienen instaladas todas las dependencias para que funcione bien Dolphin. Este tutorial es para que puedan usar Dolphin Color Folder en otras Distribuciones Linux en las que no les funcione  

## Instalación de Dolphin

Para que pueda funcionar correctamente Dolphin en Sistemas Operativos Linux no KDE ponga estos comandos en una terminal al mismo tiempo:

    sudo apt install dolphin kde-baseapps konsole kde-cli-tools \
         kio-extras kdegraphics-thumbnailers ffmpegthumbs engrampa \
         kde-style-oxygen-qt5 kde-style-qtcurve-qt5 breeze \
         qt5-style-kvantum papirus-icon-theme oxygen-icon-theme

y luego el siguiente (lo pongo a parte porque no se porqué no se quiere instalar junto a los demás de arriba):

    sudo apt install qt5ct

Una vez instalado, estará entre todas sus aplicaciones, ejemplo en antiX Linux:

![](images/image_002.webp)

pero sino puede lanzarlo desde la terminal así:

    qt5ct

## **Instalación de Dolphin Folder Color**

Copie todo el siguiente código (seleccionelo todo de una sola vez) y peguelo en una terminal:

    wget https://github.com/mefsaal/dolphin-folder-color/archive/refs/tags/v1.9.tar.gz
    tar xf v1.9.tar.gz
    cd dolphin-folder-color-1.9
    sudo ./install.sh
    echo "Dios les bendiga"

y aparecerá la siguiente ventana:

![](images/image_003.webp)  

allí como se ve hay que dar clic en OK, luego le aparecerá esta ventana:  

![](images/image_004.webp)  

de clic en OK, de Enter en la terminal y Reinicie Dolphin(cierrelo si lo tenía abierto y vuelvalo a abrir)

y al dar clic derecho en alguna carpeta le aparecerán las opciones para escoger los colores de carpetas que usted desee:

![](images/image_005.webp)  

Para que se visualize rapido el cambio actualice las carpetas y archivos con: F5

Ahora necesita ver el siguiente tutorial para resolver problemas con programas KDE en entornos No KDE:

**Qt5ct no configura mis aplicaciones Qt5 de KDE ejem el Administrador de Archivos Dolphin, Kdenlive, Kate, Ksnip, etc**  
<https://facilitarelsoftwarelibre.blogspot.com/2021/09/qt5ct-no-configura-mis-aplicaciones-kde-en-mx-linux.html>

Abra Qt5Ct después de arreglado, lo puede lanzar si lo tiene instalado desde la terminal así:

    qt5ct

o también está entre sus aplicaciones

![](images/image_006.webp)

y verá que funciona, allí puede elegir ejemplo el tema

Papirus

![](images/image_007.webp)

también pueden usar:

Brisa  
Oxygeno  

pues estos además son compatibles con Dolphin Folder Color

**Tema Oscuro (Dark Mode) para Dolphin**

Esto es como información, en MX Linix 21 hay un paquete llamado:  

**qt5-style-kvantum**

ese es un tema para poner a Dolphin en modo oscuro, puede ver sobre esto en:

<https://facilitarelsoftwarelibre.blogspot.com/2022/05/cambiar-colores-en-carpetas-de-dolphin-con-dolphin-folder-color-en-debian-11-ubuntu-22.04.html>

# Temas de iconos compatibles con Dolphin Folder color

No todos los temas de iconos son compatibles, los que conozco que son compatibles son:

**Breeze Icon Theme.-** Que ya lo instalamos cuando instalamos el paquete Breeze, y también tiene iconos para usar con el tema oscuro (Dark Mode)  

**Oxygen Icon Theme.-** Este tema de iconos hasta donde se viene por defecto instalado en Sistemas Operativos Linux KDE pero se lo puede instalar así:

    sudo apt install oxygen-icon-theme

**Nuvola Orange Icon Theme.-** El cual es un Fork que yo hice del tema Nuvola, las instrucciones de instalación están en:

<https://facilitarelsoftwarelibre.blogspot.com/2020/06/tema-de-iconos-nuvola-color-naranja.html>

solo que mi tema no está del todo completo, yo le puse los colores faltantes de algunas carpetas para poder usarlo con Dolphin Folder Color, si desean lo pueden probar

**papirus-icon-theme.-** y también tiene iconos para usar con el tema oscuro (Dark Mode)

**vimix-icon-theme.-** Puede que también funcione:

<https://github.com/vinceliuice/vimix-icon-theme>

pero no lo he testeado.

**KDE Store Full Icon Themes**.- Hay muchos temas de iconos KDE en:

[https://store.kde.org/browse?cat=132&order=latest](https://store.kde.org/browse?cat=132&order=latest)

![](images/image_008.webp)

algunos de ellos podrían ser compatibles y tener las carpetas de colores necesarias, pero es necesario probar, me avisan si encuentran algunas

**TUTORIAL APLICABLE A:**  
- [Ubuntu](https://distrowatch.com/table.php?distribution=ubuntu) 18.04, 16.04 y todos sus [sabores o derivados oficiales](https://www.ubuntu.com/about/about-ubuntu/flavours): [Lubuntu](http://lubuntu.me/), [Ubuntu Budgie](https://ubuntubudgie.org/), [Ubuntu Kylin](http://www.ubuntukylin.com/), [Ubuntu MATE](https://ubuntu-mate.org/), [Ubuntu Studio](http://ubuntustudio.org/), [Xubuntu](https://xubuntu.org/) y no oficiales como: [Linux Mint](https://distrowatch.com/table.php?distribution=mint), [Trisquel](https://distrowatch.com/table.php?distribution=trisquel), [Elementary OS](https://distrowatch.com/table.php?distribution=elementary), [Zorin OS](https://distrowatch.com/table.php?distribution=zorin), [KDE Neon](https://distrowatch.com/table.php?distribution=kdeneon), [Pop!_OS](https://distrowatch.com/table.php?distribution=popos), [Linux Lite](https://distrowatch.com/table.php?distribution=lite), [Trisquel](https://trisquel.info/), etc y Sistemas Operativos basados en [Debian](https://distrowatch.com/table.php?distribution=debian) 10, 9 como son: [MX Linux](https://distrowatch.com/table.php?distribution=mx), [Deepin](https://distrowatch.com/table.php?distribution=deepin), [antiX](https://distrowatch.com/table.php?distribution=antix), [Kali](https://distrowatch.com/table.php?distribution=kali), [Sparky](https://distrowatch.com/table.php?distribution=sparky), [Parrot](https://distrowatch.com/table.php?distribution=parrot), [Tails](https://distrowatch.com/table.php?distribution=tails), [Q4OS](https://distrowatch.com/table.php?distribution=q4os), [PureOS](https://distrowatch.com/table.php?distribution=pureos), [Voyager Live](https://distrowatch.com/table.php?distribution=voyager), [Volumio](https://distrowatch.com/table.php?distribution=volumio), [Raspbian](https://distrowatch.com/table.php?distribution=raspbian), [Whonix](https://distrowatch.com/table.php?distribution=whonix), [Slax](https://distrowatch.com/table.php?distribution=slax), [SteamOS](https://distrowatch.com/table.php?distribution=steamos), [AV Linux](https://distrowatch.com/table.php?distribution=avlinux), [SolydXK](https://distrowatch.com/table.php?distribution=solydxk), [Pardus](https://distrowatch.com/table.php?distribution=pardus), [Proxmox](https://distrowatch.com/table.php?distribution=proxmox), [Academic GNU/Linux](https://distrowatch.com/table.php?distribution=academix), [Univention Corporate Server](https://distrowatch.com/table.php?distribution=univention), [Debian Edu/Skolelinux](https://distrowatch.com/table.php?distribution=skolelinux), etc, los cuales usan la administración de paquetes [DEB](https://es.wikipedia.org/wiki/Deb)  

**y debería de funcionar en:**  
distribuciones que usan la administración de paquetes [RPM](https://es.wikipedia.org/wiki/RPM_Package_Manager) como [Fedora](https://distrowatch.com/table.php?distribution=fedora), [Red Hat](https://distrowatch.com/table.php?distribution=redhat), [OpenSUSE](https://distrowatch.com/table.php?distribution=opensuse), [CentOS](https://distrowatch.com/table.php?distribution=centos), [Scientific](https://distrowatch.com/table.php?distribution=scientific), etc  
- Otros Linux basados en [Arch Linux](https://distrowatch.com/table.php?distribution=arch) como: [Antergos](https://distrowatch.com/table.php?distribution=antergos), [Manjaro](https://distrowatch.com/table.php?distribution=manjaro), [ArchBang](https://distrowatch.com/table.php?distribution=archbang)  
- y otras distribuciones independientes de Linux como: [Gentoo](https://distrowatch.com/table.php?distribution=gentoo), [Mageia](https://distrowatch.com/table.php?distribution=mageia), [Quirky](https://distrowatch.com/table.php?distribution=quirky), [Solus](https://distrowatch.com/table.php?distribution=solus), etc. ** _Pero allí se usan otros comandos para instalar aplicaciones los cuales usted deberá de buscar y deberán ser del 2018 o antes del 2020._**

Que Dios les bendiga  

Alguna pregunta me dicen  
