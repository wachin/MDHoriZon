---
description: "How to back up the custom LibreOffice dictionary and restore it after formatting the PC."
tags:
  - libreoffice
  - dictionary
  - backup
  - wordbook
alternate: ES/LibreOffice/20140801-respaldo-del-diccionario-de-libreoffice/respaldar-diccionario
---
# How to back up the LibreOffice dictionary

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2014/08/como-sacar-respaldo-del-diccionario-de_18.html

---

Have you ever added a word that LibreOffice did not recognize to its dictionary? What would happen if you later formatted the PC: all those added words would be lost and then you would have to add them again. This is the solution to make a backup  

![](images/image_001.webp)  

When you add a word, it is saved in a dictionary  

It is stored here:  

![](images/image_002.webp)

Depending on your file manager, press the "Ctrl + H" keys for nautilus, nemo, thunar, or "Alt + ." for dolphin and go to this location:  

.config/libreoffice/4/user/wordbook/  

![](images/image_003.webp)

Copy that file and keep it safe if you are going to format the PC, and after formatting put it back in the same place (overwrite it) 

**Note:** This file can be opened with gedit or another text editor; if you open it, it will show only the words you have been adding
