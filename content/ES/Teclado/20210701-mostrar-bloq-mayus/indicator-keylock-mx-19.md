---
description: "Mostrar un indicador de Bloq Mayús en MX Linux 19 con indicator-keylock, disponible en los repositorios, y cómo lanzarlo desde la terminal."
tags:
  - indicator-keylock
  - bloq mayús
  - mx linux
  - teclado
alternate: EN/Keyboard/20210701-mostrar-bloq-mayus/show-caps-lock-on-mx-linux-19-with-indicator-keylock
---
# Cómo mostrar Bloq Mayús (tecla mayúscula o Caps Lock) en MX Linux 19 con indicator-keylock

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/07/ver-tecla-mayuscula-con-indicator-keylock.html

---

Puede ser necesario saber si la tecla de mayúsculas está activada o no, esto se puede visualizar con el indicator-keylock  

En los repositorios de Mx Linux viene disponible para instalar un indicador de Caps Lock, y se lo instala así:

## INSTALACIÓN DE INDICATOR-KEYLOCK

Poner en la terminal

    sudo apt install indicator-keylock

## Para Ubuntu

He visto que hay disponible un PPA en:

**Capslock (and other keys) indicator for Ubuntu 18.04 - Ask Ubuntu**  
<https://askubuntu.com/a/1159859/145772>

## Lanzar desde la terminal

Para lanzarlo desde la terminal poner:

    indicator-keylock

![](images/image_001.webp)

Pero deben saber que este programa instala ordenes para al momento de reiniciar el ordenador lanzarse automáticamente  
