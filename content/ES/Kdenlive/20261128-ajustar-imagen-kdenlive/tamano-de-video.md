---
description: "Cómo ajustar una imagen pequeña al tamaño del vídeo 1080p en Kdenlive con el efecto Posición y ampliación y la opción Distort."
tags:
  - kdenlive
  - edición de vídeo
  - imagen
  - 1080p
alternate: EN/Kdenlive/20261128-ajustar-imagen-kdenlive/fit-a-small-image-to-video-size-in-kdenlive
---
# Cómo ajustar una imagen pequeña al tamaño del vídeo en Kdenlive

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2026/02/como-ajustar-una-imagen-pequena-al-tamano-del-video-en-kdenlive.html

---

**El problema![](images/image_001.webp)

Al trabajar en Kdenlive con un proyecto de vídeo en resolución **1080p (1920x1080 píxeles)** e insertar una imagen con una resolución menor, como **1536x1024 píxeles**, nos encontramos con que la imagen no encaja completamente en el cuadro del vídeo. Al visualizarla en el "Monitor del proyecto", aparece más pequeña que el área de trabajo, dejando espacios vacíos alrededor.

Esto ocurre porque la imagen tiene dimensiones diferentes a las del proyecto, y Kdenlive por defecto respeta las proporciones originales de la imagen sin estirarla automáticamente.

## La solución en Kdenlive 25.04.3 (Windows 10)

Para solucionar este problema y hacer que la imagen ocupe todo el espacio del vídeo, sigue estos pasos:

### 1. Añade la imagen a la línea de tiempo

Arrastra tu imagen desde el panel de clips hacia una pista en la línea de tiempo.

### 2. Aplica el efecto "Posición y ampliación"

  * Ve al panel de **Efectos**
  * Navega a (está por orden alfabético): Transformación, distorsión y perspectiva > Posición y ampliación  

![](images/image_002.webp)

y así:  

![](images/image_003.webp)

  * Arrastra este efecto sobre el clip de video o imagen en la línea de tiempo (en mi caso yo tenía una imagen a la que agrandado el tiempo para que ocupe todo el tamaño del audio que tenía debajo)

### 3. Activa la opción "Distort"

  * Una vez aplicado el efecto, dirígete al panel **"Opciones de efectos/composición"**
  * Busca la casilla **"Distort"** (por defecto está desmarcada)
  * **Marca esta opción**

![](images/image_004.webp)

Al activar "**Distort** ", la imagen se estirará y se ajustará automáticamente al tamaño completo del vídeo (1920x1080), ocupando todo el espacio disponible en el monitor del proyecto.

## Nota importante

La opción "**Distort** " estira la imagen para que encaje en las dimensiones del proyecto, lo que puede alterar ligeramente las proporciones originales si la relación de aspecto de la imagen difiere de la del vídeo (16:9). En este caso específico, la imagen de 1536x1024 tiene una relación de aspecto de 3:2, mientras que el vídeo 1080p es 16:9, por lo que habrá un pequeño estiramiento horizontal.

* * *

**Versión utilizada:** Kdenlive 25.04.3 en Windows 10  
**Resolución del proyecto:** 1920x1080 (1080p)  
**Resolución de la imagen:** 1536x1024 píxeles

**Nota**: Si ordenador tiene poca potencia lo mejor sería usar 720p
