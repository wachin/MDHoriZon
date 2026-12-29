---
description: "Solución para que Dolphin muestre la vista previa de vídeos en antiX y Debian 9 (Stretch): instalar el paquete ffmpegthumbs."
tags:
  - dolphin
  - antix
  - debian 9
  - ffmpegthumbs
  - vista previa de vídeo
alternate: EN/Dolphin/20190928-dolphin-sin-vista-previa-video/dolphin-no-video-preview-antix-debian-9
---
# Dolphin Administrador de Archivos no tiene vista previa de videos en antiX y Debian 9 (Stretch) - SOLUCIÓN

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2019/08/dolphin-administrador-de-archivos-no.html

---

Yo estoy usando [antiX](https://antixlinux.com/) 17.4.1 el cual está basado en debian 9 y tengo este problema que no hay vista previa para los vídeos en Dolphin, y la solución es la siguiente, instalar el siguiente paquete:  

    sudo apt-get install ffmpegthumbs

Y como está basado en debian le puse ese título.  

Ahora si hay vista previa:  

![](images/image_001.webp)  

Esto cierto se configura aquí:  

![](images/image_002.webp)  
y luego:  

![](images/image_003.webp)  

Consulta:  

**[SOLVED] Debian 9 Stretch KDE: no video preview**  
<https://www.linuxquestions.org/questions/debian-26/debian-9-stretch-kde-no-video-preview-4175638588/>
