---
description: "Tutorial para instalar xdotool y obtener en la terminal las coordenadas x, y de la posición del mouse en la pantalla."
tags:
  - xdotool
  - posición del mouse
  - coordenadas de pantalla
  - terminal
alternate: EN/xdotool/20161228-encontrar-la-posicion-del-mouse/find-mouse-position-in-terminal
---
# Encontrar la posición del mouse (coordenadas x, y) en la terminal

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2016/07/encontrar-la-posicion-del-mouse.html

---

**RESUMEN**  
Necesito saber la posición en la pantalla del mouse para crear unos iconos en ese lugar (para el programa idesk)  

**INSTRUCCIONES**  
Instale xdotool  

    sudo apt-get install xdotool

Luego poner en la terminal  

    **xdotool getmouselocation**

![](images/image_001.webp)

Fuente:   
**[Solved] Finding mouse position in bash**  
<https://bbs.archlinux.org/viewtopic.php?id=55495>
