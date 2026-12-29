---
description: "How to remove spaces from folders and subfolders and replace them with an underscore using find."
tags:
  - find
  - bash
  - terminal
  - renaming files
alternate: ES/Varios/20200428-eliminar-espacios-en-carpetas/reemplazar-por-guion-bajo
---
# How to remove spaces from folders and subfolders and replace them with _

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/01/como-eliminar-los-espacios-en-blanco-de.html

---

![](images/image_001.webp)  

    find . -depth -name "* *" -execdir bash -c 'for f; do mv -v "$f" "${f// /_}"; done' _ {} +

but this removes all spaces in the middle, and at the end of all files and folders as well

[ubuntu] How to rename Folder [space]

<https://ubuntuforums.org/showthread.php?p=8895890>
