---
description: "Cómo hacer una copia de seguridad del diccionario personalizado de LibreOffice y restaurarla después de formatear la PC."
tags:
  - libreoffice
  - diccionario
  - copia de seguridad
  - wordbook
alternate: EN/LibreOffice/20140801-respaldo-del-diccionario-de-libreoffice/back-up-libreoffice-dictionary
---
# Cómo sacar respaldo del diccionario de LibreOffice

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2014/08/como-sacar-respaldo-del-diccionario-de_18.html

---

Alguna vez usted ha añadido una palabra no reconocida al diccionario de LibreOffice. Que pasaría si luego usted formatea la PC, se perderían todas esas palabras añadidas y luego abría que añadirlas otra vez. Esta es la solución para sacar un respaldo  

![](images/image_001.webp)  

Cuando uno añade una palabra eso se guarda en un diccionario  

Está guardado aquí:  

![](images/image_002.webp)

Según sea su administrador de archivos aplaste las teclas "Ctrl + H" para nautilus, nemo, thunar, o "Alt + ." para dolphin y busque esta dirección:  

.config/libreoffice/4/user/wordbook/  

![](images/image_003.webp)

Copie ese archivo y tengalo guardado si se va a formatear la PC, y luego de formateada vuélvalo a ponerlo en el mismo lugar (sobreescribirlo) 

**Nota:** Este archivo se puede abrir con gedit u otro editor de texto, si lo abre mostrará sólo las palabras que usted haya estado añadiendo
