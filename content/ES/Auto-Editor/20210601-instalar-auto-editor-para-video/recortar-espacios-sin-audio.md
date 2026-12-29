---
description: "Instala auto-editor en Linux de 64 y 32 bits para recortar automáticamente los espacios sin audio de un video, con pip3 y ffmpeg."
tags:
  - auto-editor
  - edición de video
  - ffmpeg
  - línea de comandos
alternate: EN/Auto-Editor/20210601-instalar-auto-editor-para-video/install-auto-editor-to-cut-silent-spaces
---
# Cómo instalar auto-editor para recortar los espacios donde no hay audio en un video - 64 y 32 bits

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/06/como-instalar-auto-editor-para-recortar.html

---

La siguiente es una traducción de la [descripción del programa](https://github.com/WyattBlue/auto-editor) en:

![](images/image_001.webp)

> Auto-Editor es una aplicación de línea de comandos para editar automáticamente video y audio al analizar dónde están las secciones silenciosas y cortarlas.
> 
> Antes de realizar la edición real, primero recorta el "espacio muerto" que normalmente es solo silencio. Esto se conoce normalmente como "primer paso". Cortar todos estos espacios muertos es una tarea aburrida, especialmente si el video dura 15 minutos, 30 minutos o incluso una hora.

## VIDEO TUTORIAL  

[Ver video en YouTube](https://www.youtube.com/watch?v=QyJAnW1Q58w)

## auto-editor para 64bits:

Probado en antiX 19 de 64bits  

## Instalación Dependencias  

Ponga en la terminal:

    sudo apt install python3-pip libavformat-dev ffmpeg

luego poner:

    pip3 install --upgrade pip

y luego 

**Instalación**  

     pip3 install auto-editor

y eso instalará el programa en:

.local/bin/

Si en algún momento lo desea desinstalar ponga así:

**Desinstalación**

Ponga en la terminal:**  

     pip3 uninstall auto-editor

## Prueba de funcionamiento

Para hacerlo funcionar puede usted descargar el video de demostración:

<https://github.com/WyattBlue/auto-editor/blob/master/example.mp4>

luego donde haya descargado el video entre en esa ruta en una terminal y ponga:

    python3 -m auto_editor example.mp4 --frame_margin 7

y se creará otro video modificado el cual pesa menos y donde han sido recortados todos los espacios que no tenían audio

y para hacer lo propio con su video sólo cambie el nombre example.mp4 por el nombre de su video. Si su video tiene espacios en blanco en los extremos pongale comillas ejemplo "mi video a procesar.mp4"   

## auto-editor para 32 bits

Probado en MX Linux 19 de 32bits, pero en un Sistema Operativo de 32 bits no se pueden convertir videos de gran tamaño.

Para la versión de 32 bits debe usted instalar:

    sudo apt-get install libavformat-dev ffmpeg

Hay una versión de auto-editor que probé que me funcionó bien en 32 bits (puede que haya otra allí que funcione), debe descargar el código fuente desde:

<https://github.com/WyattBlue/auto-editor/releases/tag/20w53a>  

descomprima el código fuente y entre** desde la terminal en al ruta dentro de la carpeta y ponga el código del ejemplo:

    python3 -m auto_editor example.mp4 --frame_margin 7

y para hacer lo propio con su video sólo cambie el nombre example.mp4 por el nombre de su video. Si su video tiene espacios en blanco en los extremos pongale comillas ejemplo "mi video a procesar.mp4" 

**Nota:** En antiX y MX Linux viene instalado por defecto Python 3

**Basado en:**

**auto-editor/installing.md at master · WyattBlue/auto-editor · GitHub**  
<https://github.com/WyattBlue/auto-editor/blob/master/articles/installing.md>
