---
description: "Cómo eliminar los espacios en blanco de carpetas y subcarpetas y reemplazarlos por un guion bajo con find."
tags:
  - find
  - bash
  - terminal
  - renombrar archivos
alternate: EN/Miscellaneous/20200428-eliminar-espacios-en-carpetas/remove-spaces-from-folders-and-subfolders
---
# Cómo eliminar los espacios en blanco de carpetas y subcarpetas y reemplazarlos por _

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/01/como-eliminar-los-espacios-en-blanco-de.html

---

![](images/image_001.webp)  

    find . -depth -name "* *" -execdir bash -c 'for f; do mv -v "$f" "${f// /_}"; done' _ {} +

pero esto elimina todos los espacios en medio y si hay al final al final de todos los archivos y carpetas

[ubuntu] How to rename Folder [space]

<https://ubuntuforums.org/showthread.php?p=8895890>
