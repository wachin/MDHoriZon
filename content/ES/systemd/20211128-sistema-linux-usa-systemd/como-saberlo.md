---
description: "Cómo comprobar si su Linux usa Systemd como sistema de inicio y qué distribuciones, como Ubuntu, MX Linux o antiX, lo tienen disponible."
tags:
  - systemd
  - systemctl
  - mx linux
  - antix
  - distrowatch
alternate: EN/systemd/20211128-sistema-linux-usa-systemd/how-to-tell-if-your-linux-system-uses-systemd
---
# Cómo saber si su Sistema Operativo Linux usa Systemd o no

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/10/como-saber-si-su-sistema-operativo-usa-systemd-o-no.html

---

Si usted estuviera usando Systemd en MX Linux y AV Linux u otro Linux, al poner en una terminal:

systemctl

les devolverá:

![](images/image_001.webp)

si NO estuvieran usando Systemd en MX Linux y AV Linux u otro Linux al poner en una terminal:

systemctl

les devolverá:

System has not been booted with systemd as init system (PID 1). Can't operate.

Failed to connect to bus: El `host' no está operativo

![](images/image_002.webp)

lo cual significa:

El sistema no se ha iniciado con systemd como sistema de inicio (PID 1). No puedo operar.

No se pudo conectar al bus: El `host 'no está operativo

#### Qué Sistemas Operativos usan o tienen disponible Systemd

Cuando usted va a iniciar su ordenador con Linux puede alternativamente ver si el Sistema Operativo tiene la opción en su Kernel de brindarle Systemd y otro Software de Inicio. Algunos Linux como Ubuntu sólo tienen Systemd hasta esta fecha del 2021, si son curiosos pueden entrar en Distrowatch para ver qué software de inicio usan lo diferentes Linux:

[https://distrowatch.com/](https://draft.blogger.com/#)

ejemplo Ubuntu:

![](images/image_003.webp)

allí abajo en Software de Inicio:

![](images/image_004.webp)

sólo usa Systemd, pero hay otros Linux que tiene disponibles dos:

Pero ejemplo MX Linux

![](images/image_005.webp)

brinda dos opciones: systemd y SysV, esto lo podemos constatar en las siguientes imagenes de MX Linux beta 2

![](images/image_006.webp)

![](images/image_007.webp)

![](images/image_008.webp)

![](images/image_009.webp)

![](images/image_010.webp)

el Kernel me brinda la opción de iniciar con Systemd, y así lo he hecho, al poner en la terminal:

systemctl

me devuelve:

![](images/image_011.webp)

pero en cambio antiX no tiene disponible Systemd:

![](images/image_012.webp)

sólo tiene disponible: runit y SysV  

### Qué podría dañar la disponibilidad de dos Software de Inicio

Les cuento que en MX Linux 21 de 32 bits estuve instalando Qemu y lo dañó y sólo me deja usar Systemd. Y bueno todo para darme cuenta de que Qemu al menos aquí en MX Linux 21 de 32 bits no funciona, bueno ha de ser porque está en Beta a esta fecha 2021-10-11 que escribo esto  
