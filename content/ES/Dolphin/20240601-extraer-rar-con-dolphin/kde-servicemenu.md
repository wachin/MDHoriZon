---
description: "Cómo extraer un archivo .rar de WinRar (y .zip) en Debian y MX Linux con Dolphin usando kde-servicemenu-extract-and-compress."
tags:
  - dolphin
  - kde-servicemenu-extract-and-compress
  - archivos rar
  - mx linux
alternate: EN/Dolphin/20240601-extraer-rar-con-dolphin/extract-rar-with-dolphin-kde-servicemenu
---
# Cómo extraer un archivo .rar de WinRar (incluso .zip y otros) en Debian, MX Linux con Dolphin con kde-servicemenu-extract-and-compress

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/06/no-puedo-extraer-un-archivo-rar-de-WinRar-en-Linux-Debian.html

---

Hay unos archivos .rar que no se pueden extrar así nomás con "Extraer aquí" de los administradores de archivos

**Nota:** También se pueden descromprimir con el programa [WinRar de Windows con Wine o PlayOnLinux](https://facilitarelsoftwarelibre.blogspot.com/2024/07/como-instalar-winrar-en-debian-mx-linux.html) en caso de que este método no funcione, debido a que algunos archvios .zip .rar y otros sólo se pueden descomprimir con WinRar.  

### kde-servicemenu-extract-and-compress en MX Linux

En MX Linux solo ponga:

    sudo apt install kde-servicemenu-extract-and-compress

este es un paquete de los repositorios de MX Linux y es para Dolphin, una vez instalado, el archivo .rar que no podía descomprimir ahora se puede así:

![](images/image_001.webp)

y en este ejemplo de un archivo de audios multipistas descomprimiendo el archivo .rar veo que hay 6 pistas:

![](images/image_002.webp)

Las siguientes entradas puede que las necesite alguien si no tiene instalado Dolphin:

**Instalar correctamente Dolphin (Administrador de archivos) en MX Linux, antiX basados en Debian en entornos no KDE (tal vez basados en Ubuntu también)**  
<https://facilitarelsoftwarelibre.blogspot.com/2019/11/instalar-correctamente-dolphin-en-entornos-no-kde.html>

### Para Debian 

Si usan Debian o algún derivado necesitarán instalar los repositorios de MX Linux:

**Cómo añadir el repositorio de MX Linux a Sistemas Operativos Linux basados en Debian 12, 11, 10**  
<https://facilitarelsoftwarelibre.blogspot.com/2023/11/como-anadir-el-repositorio-de-mx-linux-en-basados-en-debian.html>

Dios les bendiga
