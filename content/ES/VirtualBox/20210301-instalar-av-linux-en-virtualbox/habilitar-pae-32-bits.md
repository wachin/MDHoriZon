---
description: "Habilitar PAE en VirtualBox para poder instalar la versión de 32 bits de AV Linux MXE 2020.12.07 Openbox i386."
tags:
  - virtualbox
  - av linux
  - pae
  - 32 bits
  - máquina virtual
alternate: EN/VirtualBox/20210301-instalar-av-linux-en-virtualbox/enable-pae-to-install-32-bit-av-linux-in-virtualbox
---
# Para poder instalar en VirtualBox a AV Linux MXE 2020.12.07 Openbox i386 (32 bits) hay que habilitar PAE

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/03/instalar-mx-linux-32bits-en-virtualbox-con-pae.html

---

Este tutorial fue hecho en:

- antiX 19.3 de 64 bits  
- VirtualBox 6.1.18  

Estaba tratando de Instalar la versión de 32 bits de AV Linux:

<http://www.bandshed.net/avlinux>

y me apareció esto:

![](images/image_001.webp)  
---  

lo que dice allí es:

> This kernel requieres the following features not present on the CPU:   
> pae  
> Unable to boot - please use a kernel appropiate for your CPU

y la traducción es:

> Este kernel requiere las siguientes características que no están presentes en la CPU:  
> pae  
> No se puede arrancar: use un kernel apropiado para su CPU

Cerrar a la fuerza a la Maquina Virtual:

![](images/image_002.webp)

y habilitar PAE en:

Sistema / Procesador  

![](images/image_003.webp)

y otra vez darle play

![](images/image_004.webp)

y listo:

![](images/image_005.webp)

Dios les bendiga  
