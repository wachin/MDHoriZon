---
description: "Por qué VLC deja de tener sonido al pausar y reanudar en UbuntuStudio y cómo solucionarlo cambiando la salida de audio a ALSA."
tags:
  - vlc
  - sonido
  - alsa
  - pulseaudio
  - ubuntustudio
alternate: EN/VLC/20160201-vlc-sin-sonido-despues-de-pausar/vlc-no-sound-after-pause-and-resume-ubuntustudio
---
# VLC no tiene sonido después de pausarlo y resumen (UbuntuStudio)

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2016/02/vlc-no-tiene-sonido-despues-de-pausarlo.html

---

**RESUMEN:**  
Para mi VLC es uno de los mejores reproductores de Video que hay. En UbuntuStudio desde la versión 14.04 (tal vez antes) cuando yo doy pausa y vuelvo a resumir el video deja de tener sonido. Este tutorial podría servir en Ubuntu y otros Linux  

**CAUSA:**  
Según esta traducción que he hecho:  

"Este error es un conflicto entre VLC-ALSA y el Pulseaudio que se ejecuta de fondo"  

**SOLUCIÓN:**  
La solución aquí para mi en UbuntuStudio 15.10 es poner en la salida del audio a ALSA, así:  

En VLC dar clic en Preferencias:  

![](images/image_001.webp)  

Allí en dar clic en la lista de los módulos de salida de audio:  

![](images/image_002.webp)  

y escoger ALSA:  

![](images/image_003.webp)  
Así me queda a mí:  

![](images/image_004.webp)  

Así he guardado la configuración, y después de cerrar VLC y volverlo a abrir desde allí no se vuelve a quedar sin sonido  

Fuente:  

# VLC stops playing audio after pause/resume or seek 

<https://bugs.launchpad.net/ubuntu/+source/vlc/+bug/696841>

"This "bug" is a conflict between VLC-ALSA and the PulseAudio daemon. More of a misconfigured VLC than a bug really.
