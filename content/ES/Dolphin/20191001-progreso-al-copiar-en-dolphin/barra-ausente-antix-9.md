---
description: "Solución para que vuelva a aparecer la barra de progreso al copiar archivos en Dolphin en antiX 9, instalando kuiserver con kde-runtime."
tags:
  - dolphin
  - antix 9
  - kuiserver
  - kde-runtime
  - barra de progreso
alternate: EN/Dolphin/20191001-progreso-al-copiar-en-dolphin/dolphin-progress-bar-missing-antix-9
---
# No aparece la barra (ventanita) de progreso de los archivos copiandose en dolphin en antiX 9

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2019/10/no-aparece-progreso-de-los-archivos.html

---

Encontré la solución a esto aquí:  

<https://forum.mxlinux.org/viewtopic.php?t=48118>  

"The kuiserver daemon is required for KDE applications to be able to show progress dialogs"  

"Se requiere kuiserver daemon para que las aplicaciones de KDE puedan mostrar diálogos de progreso"   

Hay que poner en la terminal:   

    sudo apt-get install kde-runtime

Cerrar dolphin si estaba abierto y volverlo a abrir y ya funcionará como siempre:  

![](images/image_001.webp)
