---
description: "Convertir videos .av de cámaras de vigilancia a .mp4 con FFmulticonverter en antiX, MX Linux, Debian o Ubuntu, copiando los códecs sin recodificar."
tags:
  - ffmulticonverter
  - conversión de video
  - mp4
  - formato av
  - cámaras de vigilancia
alternate: EN/FFmulticonverter/20210101-convertir-videos-av-a-mp4/convert-av-to-mp4-with-ffmulticonverter
---
# Convertir videos en formato .av a .mp4 rapidamente con FFmulticonverter (antiX, MX Linux, Debian, Ubuntu, etc)

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/01/convertir-av-a-mp4-con-ffmulticonverter.html

---

La siguiente cámara de vigilancia:

![](images/image_001.webp)

guarda en una memoria SD los archivos de video como .av   

y una parte del manual (que linkea a [www.yoosee.co](http://www.yoosee.co)):

![](images/image_002.webp)

y ese formato .av es un formato que nunca había visto, y según investigué en la siguiente entrada:  

**Opening .av ip camera video files in Linux - Newbie - Linux Tips**  
<https://linux-tips.com/t/opening-av-ip-camera-video-files-in-linux/777>

el programa ffmpeg puede convertirlos a .mp4 con el comando:

    ffmpeg -i tuvideo.av -codec copy formatosalida.mp4

pero para hacer esto usted debe saber usar la terminal y sólo se puede hacer fácilmente un video a la vez, pero con FFmulticonverter se pueden convertir muchísimos videos que usted tenga (se ahorra muchísimo tiempo)

**CONVERTIR VIDEOS AV. A MP4 CON FFMULTICONVERTER**

Instale FFmulticonverter:

**Cómo instalar FFmulticonverter 1.8 en MX Linux 19, antiX 19 (Basados en Debian 10 Buster) - 32 y 64 bits**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/10/como-instalar-ffmulticonverter-18-en-mx.html>

**Instalar FFmulticonverter 1.7.2 en Ubuntu 16.04,18.04, 19.04, Linux Mint, y basados en Debian**  
<https://facilitarelsoftwarelibre.blogspot.com/2016/07/ffmulticonverter-172-en-ubuntu-1604.html>

**Cómo instalar FFmultconverter en Ubuntu 14.04 LTS**  
<https://facilitarelsoftwarelibre.blogspot.com/2014/11/como-instalar-ffmultconverter-en-ubuntu.html>

En la siguiente imagen le muestro un pendrive con muchos videos en .av en el administrador de archivos Nemo:  

![](images/image_003.webp)

Después que lo haya instalado a FFmulticonverter abra el programa y arrastre o cargue todos los videos .av

![](images/image_004.webp)

Donde:

  1. Añadir los videos
  2. Elegir MP4 (o también se puede algún otro formato de video)
  3. El codec de video ponerle "copy" (al poner copy no se va a procesar el video sino que lo copiará y sólo cambiará el formato por lo que no se demorará en pasarlos de .av a .mp4)  
  4. El codec de audio ponerle "copy"
  5. Buscar si lo desea una carpeta dóde guardar (sino marque a la izquierda "Grabar cada archivo en la misma carpeta que el original")

Debe de quedarle así:

![](images/image_005.webp)

y listo estarán convertidos por si los quiere usar con VLC:

![](images/image_006.webp)

Por cierto, si desea reproducir los videos .av sin tener que convertirlos use MPV, vea el siguiente tutorial:  

**Cómo reproducir videos .av en Linux con MPV (en Mint, Debian, Ubuntu, antiX, MX Linux, etc)**  
<https://facilitarelsoftwarelibre.blogspot.com/2021/01/reproducir-archivos-de-video-.av-en-linux.html>   

Dios les bendiga
