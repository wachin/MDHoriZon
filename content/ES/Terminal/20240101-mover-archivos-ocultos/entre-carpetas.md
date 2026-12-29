---
description: "Cómo mover archivos ocultos de una carpeta a otra en Linux desde la terminal con el comando mv y un comodín, aplicado a Inkscape 1.3.2."
tags:
  - terminal
  - mv
  - archivos ocultos
  - inkscape
  - linux
alternate: EN/Terminal/20240101-mover-archivos-ocultos/move-hidden-files-from-one-folder-to-another-in-linux
---
# Como mover los archivos ocultos de una carpeta a otra en Linux desde la terminal?

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/01/como-mover-los-archivos-ocultos-de-una-carpeta-a-otra.html

---

A mi me funcionó con el siguiente ejemplo:  

    mv /tmp/home/rcook/.[!.]* /home/rcook/

del siguiente tutorial:  

How can I get mv (or the * wildcard) to move hidden files?  
<https://askubuntu.com/questions/259383/how-can-i-get-mv-or-the-wildcard-to-move-hidden-files>  
<https://askubuntu.com/a/259386/145772>

y lo usé en un tutorial de cómo instalar Inkscape 1.3.2

**Inkscape 1.3.2 for Debian**  
<https://gitlab.com/wachin/inkscape/-/releases/INKSCAPE_1_3_2>

![](images/image_001.webp)
