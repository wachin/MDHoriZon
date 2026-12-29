---
description: "Guía para instalar fuentes descargadas de Internet en Linux en la carpeta .fonts, con un análisis de las fuentes de Debian y Ubuntu."
tags:
  - fuentes tipográficas
  - linux
  - debian
  - ubuntu
  - fc-cache
alternate: EN/Fonts/20210101-instalar-fuentes-descargadas/how-to-install-downloaded-fonts-in-linux
---
# Cómo instalar fuentes tipográficas descargadas desde Internet en Linux + Análisis de las fuentes de los repositorios de Debian, Ubuntu: Ibm, Noto, Liberation, Dejavu, Bitstream Vera , Freefont

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/01/como-instalar-fuentes-tipograficas-en-linux.html

---

Existen muchos sitios en Internet de donde se pueden descargar fuentes, ejemplo:

**Colección de Fuentes de LibreOffice PortableApps.com**

<https://sourceforge.net/projects/portableapps/files/Fonts/>
**Google Fonts**  
<https://fonts.google.com/>  

**1001 Fonts ❤ Free Fonts Baby!**  
<https://www.1001fonts.com/>  

**DaFont - Descargar fuentes**  
<https://www.dafont.com>

**1001 Free Fonts | Download 60000 Fonts**
<https://www.1001freefonts.com/>

**Descargar Fuentes Gratis - Urban Fonts**
<https://www.urbanfonts.com/es>  

**Fuentes gratis - 100% gratis**  
<https://fontmeme.com/fuentes/fuentes-gratis/>

**100 de las mejores fuentes gratis para descargar (¡Sí GRATIS!)**
<https://www.canva.com/es_mx/aprende/100-fuentes-gratuitas/>

**TOP 10 TIPOGRAFÍAS GRATIS que debes tener en este 2021**  
<https://www.behance.net/gallery/87667103/Emberly-Free-Typeface-54-Styles>

**35 fuentes gratis para descargar**  
<https://vidaextrema.org/tipografias-gratuitas/>

**Fuentes Gratis**  

<https://www.creativefabrica.com/es/freebies/free-fonts/>   

el siguiente es un tutorial para que usted sepa la mejor manera de instalar las fuentes en Linux  

Activar el ver los archivos ocultos en Linux para la instalación de las fuentes en su usuario (en HOME)  

Yo hago siempre la instalación de fuentes tipográficas que busco en Internet en HOME para mi usuario, en Linux en su administrador de archivos favorito debe poder ver los archivos ocultos en su HOME (sea cual sea el tipo de Linux que use le servirá), ejemplos de atajos de teclado para algunos como:

Thunar **Ctrl + H**

Nemo **Ctrl + H**

Caja **Ctrl + H**  

Nautilus **Ctrl + H**

PCmanFM**Ctrl + H** **

Dolphin **Alt + .**

Krusader **Alt + .**   

Double Commander **Ctrl + .**  

## Poner las fuentes en .fonts

Después de descargadas las fuentes y ser descomprimidas (si es que hubo que descomprimirlas) ponerlas en este lugar

Si es la primera vez que usted instala algún Linux lo más seguro es que no aparezca esa carpeta por lo que usted deberá crearla, ejemplo con el administrador de archivos Caja:

![](images/image_001.webp)

le pongo el nombre .fonts  

![](images/image_002.webp)

dar Enter. Una vez creada usted debe entrar allí y le recomiendo que cree carpeta o carpetas con nombres para que describa sus diferentes fuentes. 

En la siguientes imágenes usted verá las carpetas que yo tengo:

![](images/image_003.webp)

y en vista de detalles:

![](images/image_004.webp)

y dentro de mi Carpeta "Mono Fonts" allí tengo sub-carpetas:  

![](images/image_005.webp)

así las he utilizado en Linux desde que recuerdo

### **Sobre el actualizar el chaché de las fuentes en HOME (para su usuario)**  

Si desea ponga en una terminal lo siguiente:

    fc-cache -fv 

aunque yo lo que hago siempre es cerrar el programa que esté usando, ejem: Inkscape, WPS Office, LibreOffice, Gimp, etc y volverlo a abrir y ya aparecen las fuentes. Ese comando lo podríamos poner en algún programa de notas para tenerlo allí a la mano por si en algún momento lo necesitemos

## Instalación de las fuentes en el sistema

Casi yo no instalo las fuentes en el sistema, porque como siempre ando revisando algo de las fuentes, haciendoles algun tutorial pequeño o algo pues no me conviene hacerlo, pero si ustedes necesitaran hacerlo, hay que ponerlas en la ruta:

/usr/share/fonts/truetype/

y eso hay que hacerlo como Super usuario, podrían instalar pcmanfm para lanzarlo como super usuario con sudo pcmanfm y usarlo para copiar las fuentes allí en alguna carpeta

y luego actualizar el cache de las fuentes:

    sudo fc-cache -fv 

Ese comando lo podríamos poner en algún programa de notas para tenerlo allí a la mano por si en algún momento lo necesitemos

## **Los tipos de fuentes**

La mayoría de los tipos de fuentes que generalmente encuentro cuando busco han sido .ttf ([True Tipe Font](https://es.wikipedia.org/wiki/TrueType)) y .otf ([Open Type Font](https://es.wikipedia.org/wiki/OpenType)). Si tal vez ustedes alguna vez se encuentran con que no saben cuál de los dos tipos usar pues sólo copien así como viene y peguenlan en .fonts   

## Análisis de las fuentes de los repositorios de Debian, Ubuntu

Las siguientes son como ejemplo fuentes famosas. Les pongo estas como ejemplos para que sepan cómo van instaladas en el Sistema Operativo y sus formatos. Se pueden instalar en la mayoría de los Sistemas Operativos Linux, las he instalado en UbuntuStudio, Ubuntu, Kubuntu, Deian Gnome, MX Linux 19, MX Linux 21

Se las puede instalar todas de un sólo copiando todas estas lineas y poniendolas en una terminal y dando Enter:  

    sudo apt install fonts-ubuntu fonts-ibm-plex fonts-noto-core \  
         fonts-liberation fonts-dejavu-core ttf-bitstream-vera \  
         fonts-freefont-ttf

### En el siguiente análisis usaremos Synaptic

Si no lo tiene instalado instálelo:   

    sudo apt install synaptic

y también pondré los enlaces a los paquetes de las paginas de Debian, Ubuntu

La fuente de [Ubuntu](https://design.ubuntu.com/font/):  

<https://packages.debian.org/fonts-ubuntu>  

<https://packages.ubuntu.com/fonts-ubuntu>

![](images/image_006.webp)

La fuente de [IBM](https://www.ibm.com/plex/) trae woff2 ([Web Open Font Format](https://es.wikipedia.org/wiki/Web_Open_Font_Format)) y ttf:

<https://packages.debian.org/fonts-ibm-plex>  

<https://packages.ubuntu.com/fonts-ibm-plex>  

![](images/image_007.webp)

Las fuentes [Noto](https://www.google.com/get/noto/) de Google aquí están sólo en ttf:

<https://packages.debian.org/fonts-noto-core>  

<https://packages.ubuntu.com/fonts-noto-core>  

![](images/image_008.webp)

Las [Liberation](https://www.redhat.com/es/blog/liberation-fonts) de Red Hat también:

<https://packages.debian.org/fonts-liberation>  

<https://packages.ubuntu.com/fonts-liberation>  

![](images/image_009.webp)

Así mismo [Dejavu](https://dejavu-fonts.org/):

<https://packages.debian.org/fonts-dejavu-core>  

<https://packages.ubuntu.com/fonts-dejavu-core>  

![](images/image_010.webp)

[  
Bitstream](https://en.wikipedia.org/wiki/Bitstream_Inc.) Vera también:  

<https://packages.debian.org/ttf-bitstream-vera>  

<https://packages.ubuntu.com/ttf-bitstream-vera>  

![](images/image_011.webp)

FreeFont también:

<https://packages.debian.org/fonts-freefont-ttf>  

<https://packages.ubuntu.com/fonts-freefont-ttf>  

![](images/image_012.webp)

Así que si alguna vez consigue una fuente que le venga en varios formatos, pongalas en .fonts tal como les vienen, ya que el sistema operativo hará el resto, no se preocupe.  

## Ejemplo de instalación, fuente Emberly  

El Youtuber [Marco Creativo](https://www.youtube.com/channel/UCVRfMlEbVj5kTwDfl1JQW6w) hizo un video sobre "[TOP 10 TIPOGRAFÍAS GRATIS que debes tener en este 2021](https://youtu.be/tGgoRgsA1Co)" sobre esto hize [un tutorial](https://facilitarelsoftwarelibre.blogspot.com/2021/01/top-10-fuentes-tipograficas-gratis.html) (porque yo no podía descargar una de esas fuentes), allí hay una fuente interesante que viene en varios formatos:

<https://www.behance.net/gallery/87667103/Emberly-Free-Typeface-54-Styles>

![](images/image_013.webp)

y en vista detalles:

![](images/image_014.webp)

así que como ven así la he colocado dentro de .fonts 

por todo la ruta es (en mi caso):

.fonts/10 tipografias Marco Creativo/Emberly v1.3

## Instalando una fuente de la CreativeFabrica

De:   

<https://www.creativefabrica.com/es/product/new-pose/>  

la descargo y la extraigo en una carpeta que le puse ese mismo nombre:

![](images/image_015.webp)

y vista en Inkscape:

![](images/image_016.webp)

**Nota:** Esta fuente New Pose no funciona en WPS Office  

### Dios les bendiga

**CONSULTAS:**

**FontForge - Wikipedia**  
<https://en.wikipedia.org/wiki/FontForge>

**OpenType - Wikipedia, la enciclopedia libre**  
<https://es.wikipedia.org/wiki/OpenType>

**TrueType - Wikipedia**  
<https://en.wikipedia.org/wiki/TrueType>   

**The Web Open Font Format (WOFF) - Developer guides | MDN**  
<https://developer.mozilla.org/en-US/docs/Web/Guide/WOFF>  

**Adding New Fonts to Your System**  
<https://community.linuxmint.com/tutorial/view/29>

![](images/image_017.webp)
