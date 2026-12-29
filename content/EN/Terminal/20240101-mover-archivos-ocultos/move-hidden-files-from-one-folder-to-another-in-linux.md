---
description: "How to move hidden files from one folder to another in Linux from the terminal with the mv command and a wildcard, as applied to Inkscape 1.3.2."
tags:
  - terminal
  - mv
  - hidden files
  - inkscape
  - linux
alternate: ES/Terminal/20240101-mover-archivos-ocultos/entre-carpetas
---
# How to move hidden files from one folder to another in Linux from the terminal?

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/01/como-mover-los-archivos-ocultos-de-una-carpeta-a-otra.html

---

It worked for me with the following example:  

    mv /tmp/home/rcook/.[!.]* /home/rcook/

from the following tutorial:  

How can I get mv (or the * wildcard) to move hidden files?  
<https://askubuntu.com/questions/259383/how-can-i-get-mv-or-the-wildcard-to-move-hidden-files>  
<https://askubuntu.com/a/259386/145772>

and I used it in a tutorial on how to install Inkscape 1.3.2

**Inkscape 1.3.2 for Debian**  
<https://gitlab.com/wachin/inkscape/-/releases/INKSCAPE_1_3_2>

![](images/image_001.webp)
