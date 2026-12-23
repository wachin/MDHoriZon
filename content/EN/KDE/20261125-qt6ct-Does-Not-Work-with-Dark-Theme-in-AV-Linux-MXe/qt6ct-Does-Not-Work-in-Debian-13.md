---
description: "It always works well when used because before entering that command I close Kate if it is open."
tags:
  - debian
  - mx-linux
  - av-linux
  - linux
alternate: ES/KDE/20261125-en-AV-Linux-MXe-al-usar-el-tema-oscuro-en-qt6ct-no-funciona/qt6ct-no-funciona-en-Debian-13
---
# In AV Linux MXe, with the dark theme, qt6ct does not work

![](images/Portada.webp)

It always works well when using `QT_QPA_PLATFORMTHEME=kde kate` because before entering that command I close Kate if it is open. 

In this AV Linux MX3 operating system (based on Debian 13 with MX Linux 25) I have the problem that several KDE programs such as:

- Konsole
- Kate
- Dolphin
do not recognize the dark theme even if I have configured the `kvantum-dark` style in the appearance tab in qt6ct and qt5ct.

But there are some programs that do recognize it, such as:

- GwenView
- Krusader

and I don't know which other KDE ones recognize that I am configuring the dark theme.
