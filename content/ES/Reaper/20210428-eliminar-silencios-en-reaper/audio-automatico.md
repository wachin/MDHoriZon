---
description: "Cómo eliminar automáticamente los silencios de un audio en Reaper con Auto trim/slip items y ajustar Threshold y Hysteresis."
tags:
  - reaper
  - edición de audio
  - silencios
  - audio
alternate: EN/Reaper/20210428-eliminar-silencios-en-reaper/automatically-remove-silences-from-audio-in-reaper
---
# Cómo eliminar automáticamente los silencios de un audio en Reaper

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/11/como-eliminar-automaticamente-los.html

---

El siguiente tutorial es siguiendo las instrucciones de:

**Cómo eliminar automáticamente los silencios de un vídeo**  
<https://youtu.be/GzMy0q6A-XE>  

![](images/image_001.webp)

lo cual me sirve a mi porque tengo el siguiente audio de una predica **_(el video está hecho para un vídeo pero es igual también se puede hacer para un audio y no es necesario instalar lo de ffmpeg)_** que tiene muchos espacios en blanco donde no se dice nada, no hay sonido allí, y estos son los pasos en imágenes

## INSTRUCCIONES

Tener cargado el audio en Reaper, si no sabe cómo, en la opcion

insert / Media

allí buscará el audio y debe quedarle algo así:  

![](images/image_002.webp)

haga zoom con las herramientas:

![](images/image_003.webp)

ahora lo que hay que hacer es dar clic en:

[Actions / Show action list... ](https://youtu.be/GzMy0q6A-XE?t=254)  

![](images/image_004.webp)

y allí escribir 

auto trim

así:

![](images/image_005.webp)

y elegir el item:

Auto trim/slip items (remove silence)...

![](images/image_006.webp)

debe desmarcar:

Preserve timing of non-silent areas  

luego en el video le da clic en 

Process  

![](images/image_007.webp)

pero el audio al escucharlo queda con los cortes demasiado cerca:

![](images/image_008.webp)

no queda como yo deseo así que doy 

Ctrl + z

para desacer lo que hice.

Y allí en el video en youtube el youtuber explica que uno le puede variar a los valores, así que le vario lo siguiente y para mi lo mejor es así: 

Threshold -25  
Hysteresis -38  

![](images/image_009.webp)

después que está procesado hay que exportarlo así:

File / Consolidate/Export tracks  

![](images/image_010.webp)

y allí si desea le puede cambiar los parámetros:

![](images/image_011.webp)

El audio original tenía 48:30 minutos y gracias a Reaper quedó en 38:29   

Dios les bendiga
