---
description: "Evitar que el kernel de Linux se actualice automáticamente con los paquetes linux-image y linux-headers, y cómo desinstalarlos en 32 y 64 bits."
tags:
  - kernel
  - actualizaciones automáticas
  - grub
  - debian
  - linux-image
alternate: EN/Kernel/20240928-kernel-sin-actualizaciones/prevent-linux-kernel-from-updating-automatically
---
# Como evitar que el Kernel de Linux se actualice automáicamente

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/08/como-evitar-que-el-kernel-de-linux-se-actualice-automaticamente.html

---

El **kernel** de Linux es el corazón del sistema operativo, actuando como un puente entre el hardware y las aplicaciones. Las **actualizaciones del kernel** son fundamentales para la seguridad y el rendimiento del sistema. Aquí tienes algunas razones por las que se actualiza automáticamente :

  1. **Parches de seguridad**: Las actualizaciones del kernel incluyen correcciones para vulnerabilidades conocidas. [Sin parchear, estas vulnerabilidades podrían ser explotadas por actores maliciosos](https://tuxcare.com/es/blog/the-2023-deep-dive-to-linux-kernel-updates/)[1](https://tuxcare.com/es/blog/the-2023-deep-dive-to-linux-kernel-updates/).
  2. **Mejoras de rendimiento**: Las actualizaciones pueden optimizar el rendimiento del sistema, corrigiendo errores o mejorando la eficiencia.
  3. **Compatibilidad con hardware**: Las nuevas versiones del kernel agregan soporte para hardware más reciente (pero podrían dejar de funcionar algunos dispositivos como lectores de memorias SD u otros en hardware antiguo)
  4. **Funcionalidad adicional**: Las actualizaciones pueden introducir nuevas características y mejoras en el kernel.

Pero yo utilizo un [Kernel personalizado](https://facilitarelsoftwarelibre.blogspot.com/search/label/Compilar%20Kernel%20Linux) así que no me conviene usar la caracteristica del sistema que hace que los paquetes se actualicen automáticamente. Para ello hay dos paquetes que hacen esto:

**Para 32 bit:**

linux-image-686-pae 

linux-headers-686-pae

<https://packages.debian.org/linux-image-686-pae>

<https://packages.debian.org/linux-headers-686-pae>

**Para 64 bit:**

linux-image-amd64 

linux-headers-amd64

<https://packages.debian.org/linux-image-amd64>

<https://packages.debian.org/linux-headers-amd64>

estos paquetes sirven para que cuando envien una nueva actualización del Kernel y usted aplique todas las actualizaciones del sistema se descargue e instale automáticamente la ultima versión del Kernel y además que esté disponible en primer orden en el Grub, para desinstalar (no se preocupe no se desinstalaran los Kernel que ya tiene), pero esto podría no convenirle tener esos paquetes porque en alguna maquina usted use Window y no quiere que se le ponga en primer lugar Linux sin su consentimiento ejemplo si usted ha instalado en un ordenador Linux pero dejó en primer orden a Windows para que lo use alguien de su familia que nunca usa Linux y usted quiere que siempre así esté lo cual no sucederá si se actualiza Linux al usted aplicar en Linux todas las actualizaciones del Sistema con lo cual tendría que arreglar otra vez con grub-customizer el orden de arranque, o que tenga alguna otra razón 

**Para desinstalarlos**

Para 32 bit:

    sudo apt-get remove linux-image-686-pae linux-headers-686-pae

![](images/image_001.webp)  

Para 64 bit:

    sudo apt-get remove linux-image-amd64 linux-headers-amd64

Otra vez indico que esto no desinstala ningún Kernel sino solamente evita que se actualize automáticamente el Kernel al aplicar las actualizaciones

Dios les bendiga
