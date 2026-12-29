---
description: "Instala Media Downloader y yt-dlp en MX Linux, Ubuntu y Debian para descargar audio en mp3 y vídeo en mp4 de YouTube y otras plataformas."
tags:
  - media downloader
  - yt-dlp
  - youtube
  - mp3
  - mp4
alternate: EN/Media-Downloader/20240101-media-downloader-yt-dlp/install-media-downloader-yt-dlp-youtube-mp3-mp4
---
# Instalar "Media Downloader" y "yt-dlp" para descarga audios (en mp3) y videos (mp4) de youtube con en MX Linux, Ubuntu, Linux Mint, otros

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/01/descarga-videos-y-audios-de-youtube-con-media-downloader-en-mx-linux.html

---

Media Downloader es una interfaz gráfica que usa yt-dlp (es un programa de línea de comandos) para descargar videos, audios, desde Youtube, Facebook, Instagram, Tiktok, Twitter, y diferentes sitios. Con este tutorial tendrás la información necesaria para instalar:

  * Media Downloader
  * yt-dlp

### Instalando la ultima versión de yt-dlp en Ubuntu

Instálelo desde el:

    sudo add-apt-repository ppa:tomtomtom/yt-dlp
    sudo apt update
    sudo apt install yt-dlp

con esto lo tendrá instalado, si desea puede revisar los paquetes en:

<https://launchpad.net/~tomtomtom/+archive/ubuntu/yt-dlp>

![](images/image_001.webp)

**Revisando el deb por seguridad.-** Navega hasta encontrar el archivo deb de su versión de Ubuntu, y descargarlo, y desde un Navegador Web entre en [www.virustotal.com](http://www.virustotal.com) e inicie sesión y si no tiene una cree una, y suba el archivo.   

### Instalando yt-dlp en MX Linux, antiX o basados en Debian con este repositorio instalado

A la fecha Mayo 2025 hay en los repositoros de MX Linux 23 (base Debian 12) una versión actualizada de este mismo año, instalarla así:

    sudo apt install yt-dlp

para los que usen algún Sistema Operativo Debian pueden instalar el Repositorio de MX así:

**Instalar el repositorio de MX Linux en Debian 12, 11, 10 y Sistemas Operativos Linux basados en el** <https://facilitarelsoftwarelibre.blogspot.com/2023/11/como-anadir-el-repositorio-de-mx-linux-en-basados-en-debian.html>

lean esa entrada, allí hay explicaciones de que yt-dlp puede estar en los repositorios de prueba y luego pasar a los estables (ahí se la podrá encontrar en Synaptic), incluso se puede encontrar una versión actualizada en Backports de Debian, todo es depende de dónde esté disponible la última versión la podrán instalar.

**Actualizar en MX Linux y basados en el con antiX, AV Linux MXe.-** Actualice así:

    **yt-dlp --update  
    **

**Nota:** En caso de que alguien sólo quiera usar yt-dlp desde la terminal vea [este tutorial](https://facilitarelsoftwarelibre.blogspot.com/2025/04/como-instalar-yt-dlp-en-termux-para-descargar-vieos-audios-de-youtube-y-otros-sitios.html). (pues también se puede descargar videos, audios sólo usando la terminal)

### Instalando Media Downloader

Media Downloader está disponible para varias Distribuciones Linux, en el siguiente enlace del Software de OpenSUSE:

[https://software.opensuse.org//download.html?project=home%3Aobs_mhogomchungu&package=media-downloader](https://software.opensuse.org//download.html?project=home%3Aobs_mhogomchungu&package=media-downloader)

![](images/image_002.webp)

se ve en la lista: Debian, Fedora. openSUSE, Raspbian

Este tutorial lo he probado en:

  * MX Linux 21 (basado en Debian 11)
  * MX Linux 23 (basado en Debian 12)
  * Debian 12 versión LXQt

## Instalar a Media Downloader desde Software OpenSuse

Buscar según sea su distribución, sigan las instrucciones e instalarlo, ejemplo lo voy a instalar en Debian 12:

![](images/image_003.webp)

Ahora hay que abrir a Media Downloader, búsquenlo con el siguiente nombre:

**media downloader**

o

**Descargador de medios**

y entre sus aplicaciones ábralo:

![](images/image_004.webp) **Nota**: La imagen de arriba es de xfe4-appfinder en MX Linux 21 donde instalé el administrador ventanas Fluxbox.

Cuando se abra el programa, éste chequeará los otros programas que necesita, en la imagen de abajo ven que tengo instalado aria2 pero ese es opcional, pues se supone que uno lo puede usar en vez de yt-dlp para descargar cosas, en la parte de abajo de el tutorial les he puesto unas explicaciones de cómo instalarlo:

![](images/image_005.webp)

**Nota:** **Media Downloader** siempre al iniciar verificará, y por defecto en “**Engine Name** ” estará el que necesitamos “**yt-dlp** ” (y según he leído se supone que se puede usar otro motor (engine) como aria2, pero no lo uso).

### Cómo descargar un video de youtube?

Peguenlen un enlace de algún video de Youtube y clic en Descargar:

![](images/image_006.webp)

se descargará el video por defecto en HOME (pero pueden dar clic en la carpeta y buscar otro lugar donde descargar)

![](images/image_007.webp)

También, al programa se lo puede poner en español allí, en:

-> Configurar > Seleccionar Idioma

![](images/image_008.webp)

En la imagen de abajo se ve un vídeo descargado en HOME que es la ruta por defecto:

![](images/image_009.webp)

**Nota:** Puede usted ver en la imagen de arriba que el archivo termina en:

**.webm**

eso es porque ese video estaba disponible para descargarse así, otros videos de podrán descargar con otra extensión, pero si usted desea que siempre los videos que descargue el programa estén en mp4:

## Descargar otras resoluciones de Video siempre en mp4

Lo siguiente quiero poder explicarles de la mejor manera, sucede que hay videos que han sido subidos a Youtube con diferentes resoluciones, eso depende de la persona que los subió (del equipo que tenía), ejemplo, imaginensen que yo subí un video desde mi filmadora en la resolución 720p, éste, desde Youtube se podrá descargar en esa resolución y en Media Downloader también a esa resolución, además de en las resoluciones más bajas a esa, es decir:

144p 240p 360p 480p

![](images/image_010.webp)

las resoluciones más altas yo no las habría subido, así que no tiene sentido usarlas, epsero me comprendan lo que quiero decir. Así ,que esto hay que tenerlo en cuenta, y eso se puede ver en Youtube en:

![](images/image_011.webp)

**Nota:** La captura de pantalla de la imagen de arriba es del 21 de enero de 2024, esto explico porque las configuraciones cambian con el paso del tiempo.

Les explico mas a fondo con flechas en la siguiente imagen:

![](images/image_012.webp)

como ven en la imagen de arriba, del video:

**Ultimo Live de Jaime Murrell (Un llamado a la Reconciliación) ENERO 2021** <https://www.youtube.com/watch?v=Uahg2piJ7y0>

tiene disponible tres calidades o resoluciones:

360p 240p 114p

cualquiera de ellas se las puede elegir en Media Downloader:

![](images/image_013.webp)

pero no tiene sentido usar las más altas. Cuando le de clic empezará la descarga.

## Descarga por lotes

Uno puede añadir varios enlaces de videos, ejemplo:

**Cristo Reina** <https://youtu.be/E5Nsi0Cf7uE?si=eGP-rdXkC1swbEbC>

etc

se las podemos añadir al programa una por una en la pestaña:

**Descarga por lotes**

![](images/image_014.webp)

debemos de añadir la url:

![](images/image_015.webp)

**Nota:** Podemos añadir la opción de descarga que necesitemos, sino dejar en Default

En la siguiente imagen ya he añadido las tres url:

![](images/image_016.webp)

## Cómo descargar audios mp3 con Media Downloader

Si usted ya tenía puesto un enlace, dar clic en:

**Options - Best-audio**

![](images/image_017.webp)

y se descargará automaticamente el audio:

![](images/image_018.webp)

y como ustedes ven en la imagen de arriba el video que antes estaba ha desaparecido y ahora está como mp3, o sea el programa borró automáticamente el archivo anterior y lo reemplazó por el mp3

## Cuando ustedes abran por primera vez el programa y quieran descargar desde youtube un mp3

el programa Media Downloader estará en:

**Enter - Options**

por defecto en:

**Default**

![](images/image_019.webp)

de clic así mismo en:

**Options - Best-audio**

![](images/image_020.webp)

y peque algún enlace de youtube:

![](images/image_021.webp)

y clic en Descargar

**Download**

Para volverlo a dejar como estaba en Options le dan clic en **Enter Options** en:

**Default**

y el programa descargará los videos otra vez

## Cómo usar aria2 para descargar archivos

Aria2 se puede descargar archivos, y para poderlo usar debemos configurarlo, dar clic en:

![](images/image_022.webp)

y debemos pegar la url del archivo, ejemplo voy a descargar una ISO desde:

<https://sourceforge.net/projects/mx-linux/files/Final/Xfce/>

allí hay la siguiente iso

![](images/image_023.webp)

el enlace que copié es este:

<https://sourceforge.net/projects/mx-linux/files/Final/Xfce/MX-23.2_386.iso/download>

el cual lo pegué:

![](images/image_024.webp)

y ya descargado la iso

![](images/image_025.webp)

descargada:

![](images/image_026.webp)

**Nota:** No se olvide de dejar como estaba la opción si luego va a utilizar el programa por defecto

## Descargando lista de reproducción

El programa tiene la opción, pero no me ha funcionado

## Cómo actualizar a yt-dlp

Con el paso del tiempo Youtube hace algún cambio y es posible que no llegue a funcionar Media Downloader puesto que este solo es una interfaz grafica para yt-dlp, por esta razón con el paso de varios meses deben buscar otra vez dónde esté la versión más actual, puede que esté en los repositorios de prueba o en Backports de Debian o luego puede que lo pasen a los repositorios estables de MX Linux y lo puedan encontrar en Synaptic o también instalarlo desde la terminal.

### Instalar aria2 (opcional)

si desean lo pueden instalar, a la fecha 28 de abril de 2025 la ultima versión ya está en los repositorios estables:

aria2

la pueden instalar desde synaptic o con:

    sudo apt install aria2

**Nota:** Yo no lo uso, pero se supone que se puede hacer que Meida Downloader lo use en vez de yt-dlp para descargar cosas. Abría que configurarlo pero no lo he hecho, [revisar](https://github.com/mhogomchungu/media-downloader/wiki/Extensions).

## Extensiones para Media Downloader

El programa tiene la capacidad de poder usar otros motores así como lo puede hacer con aria2, eso está explicado en:

<https://github.com/mhogomchungu/media-downloader/wiki/Extensions>

todavía yo no he instalado alguno de allí

## F.A.Q

Las preguntas frecuentes están en inglés:

<https://github.com/mhogomchungu/media-downloader/wiki/Frequently-Asked-Questions>

El código fuente de Media Downloader está en continuo desarrollo en [github](https://github.com/mhogomchungu/media-downloader) y lo veo disponible para Windows también. Y el de yt-dlp [aquí](https://github.com/yt-dlp/yt-dlp) y dice que también se puede instalar en Android con [Termux](https://github.com/yt-dlp/yt-dlp/wiki/Installation#android).

Dios les bendiga

### CONSULTAS

**MEDIA-DOWNLOADER**

<https://github.com/mhogomchungu/media-downloader?tab=readme-ov-file>

![](images/image_027.webp)

**Problema con ‘yt-dlp’, actualización** <https://forums.linuxmint.com/viewtopic.php?t=417452>

Dios les bendiga   
