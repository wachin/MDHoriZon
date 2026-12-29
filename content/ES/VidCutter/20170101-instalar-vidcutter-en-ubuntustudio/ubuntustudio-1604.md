---
description: "Instalar VidCutter en UbuntuStudio 16.04 desde su PPA, porque los métodos comunes fallan por falta de gstreamer0.10-ffmpeg, y recortar video."
tags:
  - vidcutter
  - ubuntustudio
  - gstreamer
  - ppa
  - edición de vídeo
alternate: EN/VidCutter/20170101-instalar-vidcutter-en-ubuntustudio/how-to-install-vidcutter-on-ubuntustudio-1604
---
# Cómo instalar VidCutter en UbuntuStudio 16.04

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2017/01/como-instalar-vidcutter-en-ubuntustudio.html

---

![](images/image_001.webp)  

**RESUMEN:**  
He visto varias formas de instalar VidCutter en Ubuntu 16.04 pero yo uso UbuntuStudio 16.04 y ninguna de esas formas funciona porque le falta gstreamer0.10-ffmpeg  

![](images/image_002.webp)  

Así que busqué el PPA del mismo y allí si funciona. Todo al 100%  

**INSTRUCCIONES**  
Ponga en la terminal una por una estas lineas y ejecutelas. Siga las instrucciones  

    sudo add-apt-repository ppa:ozmartian/apps
    sudo add-apt-repository ppa:mc3man/gstffmpeg-keep
    sudo apt-get update
    sudo apt-get install vidcutter

**FUNCIONAMIENTO**  
Sólo arrastre su video al programa, elija el lugar de inicio y final con los controles  

**Nota:** No hay conflicto con el PPA de gstreamer0.10-ffmpeg y otros PPA que usted pueda tener porque sólo hay ese ffmpeg, no hay más paquetes en el [PPA](https://launchpad.net/~mc3man/+archive/ubuntu/gstffmpeg-keep/)  

**Nota 2:** Este programa es multiplataforma, también hay la versión para Windows y MAC  

**Fuente:**  
<http://vidcutter.ozmartians.com/>  
