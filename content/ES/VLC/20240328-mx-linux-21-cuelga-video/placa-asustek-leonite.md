---
description: "Solucionar los cuelgues de MX Linux 21 al reproducir video en una placa ASUSTek LEONITE cambiando la salida de video de VLC a X11 (XCB)."
tags:
  - mx linux 21
  - vlc
  - cuelgues
  - salida de video
  - x11
alternate: EN/VLC/20240328-mx-linux-21-cuelga-video/mx-linux-21-freezes-when-playing-video-asustek-leonite
---
# MX Linux 21 se cuelga ( falla, hace crash) al reproducir video en un ordenador con tarjeta madre ASUSTek Computer INC. LEONITE Version: 5.00 Serial Number: MS1C6CS29109829

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/04/mx-linux-21-se-cuelga-falla-hace-crash-al-reproducir-video.html

---

Estoy usando MX Linux 21 en un ordenador de escritorio que armé con la tarjeta (placa) madre que me regaló mi primo Paco. Para ver la información de la misma la cual se puede conocer poniendo en una terminal:

    sudo dmidecode -t 2

y me da:

![](images/image_001.webp)

con lo cual sé que es una:

ASUSTek Computer INC. LEONITE Version: 5.00 Serial Number: MS1C6CS29109829

**Nota**: Este ordenador es muy viejo

Bien, cuando quiero reproducir un vieo el ordenador se cuelga, hace crash

He probado con los siguientes reproductores:

- VLC
- QMPlayer2
- Haruna
- Dragon Player

y con todos pasa lo mismo, el ordenador de cuelga

Y buscando la solución en Ask Ubuntu la encontré:

![](images/image_002.webp)

**Videos app makes the system crash after trying to play a video - Ubuntu 22.04**  
<https://askubuntu.com/a/1458522/145772>

entonces lo que tengo que hacer es eso:

Ir a Herramientas > Preferencias > Video

![](images/image_003.webp)

y seleccionar en:

Salida: Salida de video X11 (XCB)

![](images/image_004.webp).png)

y Guardar

y ahora abrir un video con VLC y ya no se cuelga sino que se reproduce bien

**Nota:** Yo he desinstalado los otros reproductores de video

Dios les bendiga
