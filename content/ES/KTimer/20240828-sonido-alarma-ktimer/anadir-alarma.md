---
description: "Cómo configurar un sonido de alarma en KTimer usando Audacious y el paquete sound-theme-freedesktop, o con un audio personalizado."
tags:
  - ktimer
  - alarma
  - audacious
  - sound-theme-freedesktop
  - mx linux
alternate: EN/KTimer/20240828-sonido-alarma-ktimer/how-to-add-an-alarm-sound-in-ktimer
---
# Cómo añadir un sonido de alarma en Ktimer

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/03/como-anadir-un-sonido-de-alarma-en-Ktimer.html

---

KTimer es una buena alarma pero no trae sonido configurado, al menos en MX Linux 21. 

Nota: Este tutorial es bastante dificil, si usted quiere una alarma mejor [vea](https://facilitarelsoftwarelibre.blogspot.com/2024/03/instalar-alarm-clock-applet-en-mx-linux-21.html).

**Requerimientos:**  
- Ktimer  
- Audacious  
- ound-theme-freedesktop (debería estar instalado en muchos Linux)

    sudo apt install ktimer audacious

Para añadir un audio de una alarma preinstalada en MX Linux (en otros Linux también se debería poder) podemos añadir rápidamente un sonido que debería por defecto estar instalado gracias al paquete:

sound-theme-freedesktop 

ver en Synaptic instalado por defecto y el sonido que voy a usar:

![](images/image_001.webp)

**Nota**: Sino estuviera instalado lo instalamos.

## En Audacious aplastar el botón para reproducir la canción

Abrir audacious y aparece así:

![](images/image_002.webp)

clic al botón REP y debe de quedar así:

![](images/image_003.webp)

## Añadir el comando de la canción a KTimer 

Para poder reproducir ese sonido debemos añadirlo, clic en: 

**Nuevo**

![](images/image_004.webp)

y pegar el siguiente comando:

    audacious -p /usr/share/sounds/freedesktop/stereo/alarm-clock-elapsed.oga

en la:

**Línea de ordenes**

![](images/image_005.webp)

Editar la hora minuto y segundo y clic en play:

![](images/image_006.webp)

al dar clic en Play, después de acabado el tiempo se encenderá el sonido en Audacious

**Nota**: Debe ajustar el volumen del audio en el sistema y en audacious. Si quiere detener la alarma lo hace en audacious.

## Poniendo un audio personalizado

En el lugar donde tenga un audio, ejemplo yo estoy usando Thunar y le doy clic derecho:

![](images/image_007.webp)

y pego en Gedit:

![](images/image_008.webp)

a esa ruta la pongo entre comillas y la arreglo así:

    audacious -p "/home/wachin/Música/019 Zach Williams - No Longer Slaves (Live).mp3"

lo mismo puede hacer usted con cualquier audio  

**CONSULTAS**  

ktimer, how to play sound  
https://forums.opensuse.org/showthread.php/519277-ktimer-how-to-play-sound
