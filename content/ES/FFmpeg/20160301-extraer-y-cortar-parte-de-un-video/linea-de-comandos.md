---
description: "Tutorial para extraer o cortar una parte de un video con FFmpeg desde la línea de comandos, con o sin recodificación, y un ejemplo práctico."
tags:
  - ffmpeg
  - edición de video
  - línea de comandos
  - recortar video
alternate: EN/FFmpeg/20160301-extraer-y-cortar-parte-de-un-video/extract-part-of-a-video-command-line
---
# Extraer(Cortar) rapidamente parte de un video usando la linea de comandos

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2016/03/extraercortar-parte-de-un-video-usando.html

---

**RESUMEN:**  
Si tu necesitas cortar un video sin recodificar(esto cortarlo rápido) o con recodificar(se demora bastante). Bueno yo hice este tutorial porque necesitaba cortar un video rapidamente, esto también es muy util cuando el video es muy grande, ejemplo que pese Megas. estos son los pasos:  

**NECESITAS:**

Saber usar la linea de comandos para nevegar hasta donde esté el video.

**ENTENDIMIENTO:**

ffmpeg -i ["archivo de entrada.extension"] -ss [segundos de inicio] -t [segundos de fin] ["archivo de salida.extension"]

1.- Usar FFmpeg para cortar un video sin recodificar (en este ejemplo un mp4)

    ffmpeg -i "el nombre de su video.mp4" -ss 00:00:00 -t 00:00:00 -c copy "el nombre de su video salida.mp4"

2.- Usar FFmpeg para cortar un video con recodificar

    ffmpeg -i "el nombre de su video.mp4" -ss 00:00:00 -t 00:00:00 -c copy "el nombre de su video salida.mp4"

**Nota 1:** Las son para que puedas compiar el nombre de un video que por ejemplo hayas descargado de youtube los cuales tienen espacios entre el nombre (si pones sin comillas no reconocerá la linea de comandos el nombre del video) 

**Nota 2:** Tu puedes poner como archivo de entrada un video con extensión .mp4 y ponerle al de salida .avi u otra extensión, ffmpeg lo convertirá

**EJEMPLO 1:**

Tengo un archivo de video que descargué de youtube con el nombre:

_Cómo eliminar ruido estático en grabaciones Audacity.mp4_  

Quiero cortarlo rápido (sin recodificar) desde el tiempo 2:01 hasta que termine.  

Para ver la duración del video uso VLC, el video dura 02:39 (esto quiere decir minutos). Yo quiero cortarlo y que empieze desde 2:01 minutos a 02:39. Esto es lo que debo poner en la terminal (para poder usarlo en la linea de comandos le pongo las comillas):

    ffmpeg -i "Cómo eliminar ruido estático en grabaciones Audacity.mp4" -ss 00:02:01 -t 00:02:39 -c copy "Cómo eliminar ruido estático en grabaciones Audacity OK.mp4"

**Nota:** Si el video tiene caracteres extraños como: #, $, &, borraselos

Captura de pantalla:

![](images/image_001.webp)

Adaptación de:

Extract part of a video with a one-line command - Ask Ubuntu

<https://askubuntu.com/questions/59383/extract-part-of-a-video-with-a-one-line-command/716634>
