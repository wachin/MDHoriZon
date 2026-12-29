---
description: "Solución al aviso de firmware faltante rtl8168d-1.fw para el módulo r8169 en Debian 12 instalando el paquete r8169 desde synaptic."
tags:
  - firmware
  - r8169
  - rtl8168d
  - debian 12
  - synaptic
alternate: EN/Firmware/20240601-firmware-faltante-rtl8168d/missing-firmware-rtl8168d-r8169
---
# Possible missing firmware /lib/firmware/rtl_nic/rtl8168d-1.fw for module r8169

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/06/Possible-missing-firmware-libfirmwarertlnicrtl8168d-1.fw-for-module-r8169.html

---

He instalado Debian 12 desde NetInstall CD:

<https://www.debian.org/CD/netinst/>

en un Pendrive en un ordenador de escritorio y todo bien lo instalé en un ordenador que tengo, pero luego otro día lo puse en otro ordenador para bootearlo desde allí y me puse a compilar un Kernel Real Time:

**Cómo compilar el kernel Linux Real Time 5.10 para MX Linux 23**  
<https://facilitarelsoftwarelibre.blogspot.com/2024/06/como-compilar-el-kernel-linux-real-time-para-mx-linux-23.html>

y después de compilarlo y crear el deb y al instalarlo me aparece este mensaje:

Possible missing firmware /lib/firmware/rtl_nic/rtl8168d-1.fw for module r8169

![](images/image_001.webp)

esto significa que como estoy arrancando el Pendrive como mi Linux Portable Debian 12 desde otro ordenador en el que no fue instalado pues no tiene un driver para este ordenador. Bueno aclaro que esto solo pasa porque en el Debian NetInstall CD yo no instalé ningún Gestor de ventanas, ni la de Debian, ni Gnome, ni KDE, nada, sólo para que quede funcionando desde la línea de comandos, como si fuera un servidor sin interfaz gráfica y por eso solo se instalaron los drivers para el ordenador en el cual lo instalé. Bueno, busco en synaptic el nombre:

r8169

y encuentro:

![](images/image_002.webp)

y lo instalo, y me aparece que necesita instalar dkms junto a una parte de un kernel y otros, y le pongo que si
