---
description: "Show a Caps Lock indicator on MX Linux 19 with indicator-keylock, available in the repositories, and how to launch it from the terminal."
tags:
  - indicator-keylock
  - caps lock
  - mx linux
  - keyboard
alternate: ES/Teclado/20210701-mostrar-bloq-mayus/indicator-keylock-mx-19
---
# How to show Caps Lock (the uppercase key or Caps Lock) on MX Linux 19 with indicator-keylock

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/07/ver-tecla-mayuscula-con-indicator-keylock.html

---

It may be necessary to know whether the uppercase key is enabled or not; this can be displayed with indicator-keylock  

In the MX Linux repositories there is a Caps Lock indicator available to install, and it is installed like this:

## INSTALLING INDICATOR-KEYLOCK

Put in the terminal

    sudo apt install indicator-keylock

## For Ubuntu

I have seen that there is a PPA available at:

**Capslock (and other keys) indicator for Ubuntu 18.04 - Ask Ubuntu**  
<https://askubuntu.com/a/1159859/145772>

## Launch from the terminal

To launch it from the terminal put:

    indicator-keylock

![](images/image_001.webp)

But you should know that this program installs entries so that it launches automatically when the computer restarts  
