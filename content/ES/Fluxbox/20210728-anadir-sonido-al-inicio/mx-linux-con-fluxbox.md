---
description: "Cómo añadir un sonido al inicio de sesión en MX Linux con Fluxbox editando el archivo .fluxbox/startup y usando el comando play."
tags:
  - fluxbox
  - mx linux
  - sonido de inicio
  - startup
  - audacity
alternate: EN/Fluxbox/20210728-anadir-sonido-al-inicio/add-a-startup-sound-in-mx-linux-with-fluxbox
---
# Cómo añadir un sonido al inicio en MX Linux con Fluxbox

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/10/como-anadir-un-sonido-al-inicio-en-mx.html

---

Hay que tener un archivo de audio listo que sea corto, yo he usado uno en .ogg que lo he puesto en la carpeta Música, el archivo se llama:

Todopoderoso.ogg   

![](images/image_001.webp)

si lo quieren escuchar es de Danilo Montero:

[Ver contenido embebido](https://drive.google.com/file/d/1psDpV6fEgFKidKqZtSXHwyl9U8GCWg3p/preview)

lo edité con Audacity (lo dejé en mono y a sólo segundos):  

![](images/image_002.webp)

ahora poner en la terminal:

geany .fluxbox/startup  

o con gedit u algún otro editor de texto:  

    geany .fluxbox/startup

o

    gedit .fluxbox/startup

añadir la siguiente línea:  

play /home/wachin/Música/Todopoderoso.ogg &   

![](images/image_003.webp)

guardar y cerrar  

Cerrar Sesión y volver a hacer Login y lo escuchará  

**CONSULTA:**

Startup and logout sounds problem - MX Linux Forum  
<https://forum.mxlinux.org/viewtopic.php?t=39661>
