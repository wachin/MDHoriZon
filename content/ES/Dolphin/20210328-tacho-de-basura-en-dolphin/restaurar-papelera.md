---
description: "Cómo recuperar el tacho de basura en el Administrador de Archivos Dolphin arrastrando la carpeta Trash al panel lateral."
tags:
  - dolphin
  - tacho de basura
  - kde
  - av linux
  - administrador de archivos
alternate: EN/Dolphin/20210328-tacho-de-basura-en-dolphin/dolphin-trash-can-does-not-appear
---
# No aparece el tacho de basura del Administrador de Archivos Dolphin

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/08/tacho-de-basura-no-aparece-en-dolphin.html

---

Esto nunca debería de suceder en Kubuntu, KDE Neon u otro Sistema Operativo Linux donde venga preconfigurado KDE, pero me ha pasado en AV Linux 2021 (basado en MX Linux 19) al instalar Dolphin:  

![](images/image_001.webp)

la solución es navegar hasta donde está la carpeta de los archivos del tacho de basura en:  

.local/share/Trash/  

Para ello debe activar el poder ver los archivos ocultos con:  

Alt + .  

![](images/image_002.webp)

y llegue hasta ese lugar:  

![](images/image_003.webp)

ahora hay que arrastrar al panel de la izquierda a la carpeta:  

Trash  

![](images/image_004.webp)

y así:  

![](images/image_005.webp)

ahora dele clic derecho:  

![](images/image_006.webp)

y luego:  

![](images/image_007.webp)

#### CÓMO BORRAR TODO

No aparece la opción de borrar todo al darle clic derecho pero se puede seleccionar todo manualmente y con:  

Shift + Del  

Borrar todo, o lo que uno quiera (seleccionando)  

Dios les bediga  

**BASADO EN**  

**[Solved] Deleted trash icon in dolphin, how to get it back?**  
<https://bbs.archlinux.org/viewtopic.php?pid=569313#p569313>  

**Where is the .Trash folder?**  
<https://askubuntu.com/questions/102099/where-is-the-trash-folder>  
