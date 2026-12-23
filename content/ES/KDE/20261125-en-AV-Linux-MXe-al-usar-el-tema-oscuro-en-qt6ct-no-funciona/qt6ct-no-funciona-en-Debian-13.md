---
description: "Al usar siempre funciona bien porque antes de poner ese comando cierro kate si estuviera abierto."
tags:
  - debian
  - mx-linux
  - av-linux
  - linux
alternate: EN/KDE/20261125-qt6ct-Does-Not-Work-with-Dark-Theme-in-AV-Linux-MXe/qt6ct-Does-Not-Work-in-Debian-13
---
# En AV Linux MXe, con el tema oscuro, qt6ct no funciona

![](images/Portada.webp)

Al usar `QT_QPA_PLATFORMTHEME=kde kate` siempre funciona bien porque antes de poner ese comando cierro kate si estuviera abierto. 

En este sistema operativo AV Linux MX3 (basado en Debian 13 con MX Linux 25) tengo el problema de que varios programas de KDE como lo son;

- Konsole
- Kate
- Dolphin
no reconocen el tema oscuro aún si yo en qt6ct y qt5ct he configurado en la pestaña apariencia el estilo `kvantum-dark`.

Pero hay algunos programas que si los reconocen como son:

- GwenView
- Krusader

y no se qué otras de KDE reconozcan que estoy configurando el tema oscuro.

