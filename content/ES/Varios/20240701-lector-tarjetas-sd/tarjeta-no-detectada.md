---
description: "Un lector de tarjetas de escritorio no detecta tarjetas SD en Windows ni Linux aunque sí lee pendrives; se muestra dmesg y una consulta en el foro."
tags:
  - lector de tarjetas
  - tarjetas sd
  - dmesg
  - linux mint
alternate: EN/Miscellaneous/20240701-lector-tarjetas-sd/sd-card-reader-does-not-detect-sd-cards
---
# Lector de Tarjetas SD (Card Reader) no detecta tarjetas SD

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/07/lector-de-tarjetas-sd-card-reader-no.html

---

Le compré a mi ordenador de escritorio un lector de tarjetas pero no funciona ni en Windows ni en Linux en este ordenador, bueno, lo que si lee es el Pendrive mas que sea:

![](images/image_001.webp)

estoy buscando la solución. Por el momento encuentro lo siguiente:

Poniendo en una terminal:

sudo dmesg -T | tail -n15

me aparece lo siguiente:

![](images/image_002.webp)

quizá lo que pase es que no esté bien conectada, ya la haré revisar

**Consultas**

**SD Card Reader not detecting SD cards**  
<https://forums.linuxmint.com/viewtopic.php?t=384178>
