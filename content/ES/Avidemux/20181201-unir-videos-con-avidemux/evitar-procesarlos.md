---
description: "Cómo unir varios videos rápidamente con Avidemux sin procesarlos ni recodificarlos, y cómo instalar Avidemux en Windows, Linux y Flatpak."
tags:
  - avidemux
  - unir vídeos
  - edición de vídeo
  - flatpak
alternate: EN/Avidemux/20181201-unir-videos-con-avidemux/join-videos-with-avidemux-without-rendering
---
# Cómo unir videos rápidamente con Avidemux sin necesidad de procesarlos, redenderizarlos

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2018/12/como-unir-videos-rapidamente-con.html

---

**Actualización 20210909.-** Creé esta entrada porque instalando Avidemux o MP4Joiner se pueden unir videos sin recodificarlos pero se instalan otras dependencias y se actualizan librerías lo cual tal vez en algún caso muy remoto podría causar algo de inestabilidad al Sistema pero no tengo que verme obligado a hacer esto pues encontré la forma de unir videos con FFmpeg sin tener que recodificarlos [aquí](https://facilitarelsoftwarelibre.blogspot.com/2021/09/unir-combinar-videos-mp4-u-otro-formato.html).  

Avidemux es un editor de videos ligero, el cual también tiene la capacidad para unir videos rapidamente sin necesidad de tener que procesarlos primero(esto es importante porque procesar videos grandes puede demorar 8 o más horas y en ordenadores con poca capacidad (la mía es una laptop Dell Inspiron 1750 con un procesador Intel Pentium por lo cual es de muy poca potencia) es más tiempo aún y el ordenador se pone muy lento)  

## **INSTALACIÓN DE AVIDEMUX**

Este programa es multiplataforma, se puede instalar en Windows, MAC, Linux  

**Para Windows XP, 7, 10, o MAC OS X**  
Entrar en la siguiente dirección y allí están los instaladores:  

<https://www.fosshub.com/Avidemux.html>  

![](images/image_001.webp)  

**Para Windows XP, 7, 10 la versión Portable**  
Para descargar la versión portable para Windows entre en:  

<https://portableapps.com/apps/music_video/avidemux-portable>  

**Para Linux**  
Son pocas las distribuciones Linux que lo tienen en sus repositorios. Las siguientes son las instrucciones para Ubuntu:  

**Cómo instalar Avidemux 2.7 en Ubuntu 16.04, 18.04, 20.04**  
<https://facilitarelsoftwarelibre.blogspot.com/2017/11/como-instalar-avidemux-26-en-ubuntu.html>  

y para Sistemas Operativos Linux Basados en Debian:  

**Instalar repositorio deb-multimedia.org en MX Linux 19, antiX 19 para instalar ejem: Avidemux, MP4Joiner, MP4Splitter, mp4tools**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/07/como-instalar-el-repisitorio-de.html>  

**Desde Flatpak**  
Avidemux en Flatpak está disponible para instalarlo en muchos tipos de Linux:  
<https://flathub.org/apps/details/org.avidemux.Avidemux>  
Guíese en la siguiente instalación de un programa llamado de [edición de video](https://facilitarelsoftwarelibre.blogspot.com/2018/09/como-instalar-kdenlive-18081-en-ubuntu.html) (sólo la parte de la instalación), vea el video también:  

**Requisitos para unir sin necesidad de procesar**  
Se debe cumplir con que los videos sean iguales, ejemplos de comparación:  

**CAMCORDER SAMSUNG HMX-F90** = No son iguales  
<https://www.samsung.com/us/support/owners/product/camcorder-hmx-f90-series>  

**SAMSUNG GALAXY J5** = Si son iguales  
<https://www.samsung.com/es/smartphones/galaxy-j5-j500fn/SM-J500FZWAPHE/>  

**Cómo unir videos en dispositivos que los crean iguales**  
Si su dispositivo es como mi SAMSUNG GALAXY J5 y crea los videos iguales, abra uno de esos videos en Avidemux  

![](images/image_002.webp)Si necesita cortarle alguna parte puede hacerlo(editarlo).  

Luego dar clic en "**File/Anexar** "(esa opción sólo aparece después que usted ha cargado un video)  

![](images/image_003.webp)  

Allí en **Video Output** dejarle así como está en "**Copy** " y en **Audio Output** dejarle así como está en "**Copy** " y si quiere en **Output Format** para que la salida sea como MP4  

![](images/image_004.webp)  
pongale **MP4 Muxer**  

![](images/image_005.webp)  
y luego  

![](images/image_006.webp)  

Guardar en algún lado con el nombre que usted quiera ponerle:  

![](images/image_007.webp)  

**Y para los dispositivos que no crean los videos iguales**  
Si su dispositivo es como mi filmadora SAMSUNG HMX-F90 que no crea(o guarda, o graba) los videos iguales, yo los subo a Youtube y luego los descargo con [Jdownloader](https://facilitarelsoftwarelibre.blogspot.com/2016/07/como-instalar-jdownloader-en-linux.html) y allí si sigo el procedimiento de arriba.  

**Vídeos necesarios para entender más:**  

**Cómo unir videos rápidamente con Avidemux sin necesidad de procesarlos, redenderizarlos**  

[Ver video en YouTube](https://www.youtube.com/watch?v=GTxqiTzeRP8)

**Uniendo varios videos con Avidemux sin necesidad de procesarlos previamente**  

[Ver video en YouTube](https://www.youtube.com/watch?v=a9OhqesVYsE)

**Ejemplo de compresión**  
Filmé en mi celular un video de 33 minutos:  

![](images/image_008.webp)  

y como ven en la imagen tiene 2,8GB  

Este mismo subiéndolo a Youtube desde otro celular (el cual lo dejé en casa por un día y medio), y luego descargándolo con Jdownloader, tiene:  

![](images/image_009.webp)  

tiene 625,42MB lo cual es muy poco comparado con el original, éste vídeo será fácil de subir a Facebook dado que allí sólo se permite subir videos de menos de 1GB. Es decir me ahorro el estar procesando el video en mi pobre laptop, la cual se pone muy caliente y me da miedo se vaya a dañar de tanto video (hay computadoras que si fueron creadas para tales propósitos, pero la mía no).  

Dios les bendiga  
