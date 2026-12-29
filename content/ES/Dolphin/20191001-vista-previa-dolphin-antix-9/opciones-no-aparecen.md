---
description: "Solución para cuando no aparecen las opciones de vista previa de Dolphin en las Preferencias de antiX 9: instalar kio-extras y reiniciar Dolphin."
tags:
  - dolphin
  - antix 9
  - vista previa de vídeo
  - kio-extras
  - preferencias
alternate: EN/Dolphin/20191001-vista-previa-dolphin-antix-9/dolphin-preview-options-missing-in-antix-9
---
# En Preferencias no aparecen las opciones de vista previa de Dolphin en antiX 9

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2019/10/en-preferencias-no-aparecen-las.html

---

Iba a activar las vistas previas de los videos en las preferencias de vistas previas y no me aparecía esta opción:  

![](images/image_001.webp)  

la solución es instalar lo siguiente en la terminal:  

    sudo apt-get install kio-extras

y reiniciar dolphin (cerrarlo y volverlo a abrir) y funciona  

**Visto en:**  

**Dolphin under Gnome doesn't display any thumbnail, how to fix?**  
<https://askubuntu.com/a/1170825/145772>  
