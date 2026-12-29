---
description: "Instala Audacity 2.4.2 estable desde los repositorios de Debian en MX Linux 21 y 23, bloqueando la versión 2.3.5 que se cuelga."
tags:
  - audacity
  - mx linux 21
  - mx linux 23
  - synaptic
  - apt-mark
alternate: EN/Audacity/20240301-audacity-242-estable/install-stable-audacity-2-4-2-mx-linux-21-23
---
# Instalar versión estable audacity 2.4.2 en MX Linux 21, 23 porque la que viene de los repositorios se cuelga

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/03/instalar-version-estable-audacity-242-en-mx-linux-21-bloqueando-la-325.html

---

A esta fecha 13 de marzo del 2024 está en los repositorios de MX Linux 21 la versión 2.3.5 (además de la que viene en MX Linux 23) la cual la instalé como se verá en la siguiente imagen:

![](images/image_001.webp)

pero esta versión al utilizarla se me cuelga en [MX Linux 21 de 32 bit](https://sourceforge.net/projects/mx-linux/files/Old/), por eso voy a instalar la anterior

### Desabilitar los repositorios de MX en Synaptic

Para hacerlo, allí en Synaptic dar clic en:

**Configuración - Repositorios**

allí desmarcar el repo

![](images/image_002.webp)

debe quedar así:

![](images/image_003.webp)

y recargar los repositorios y desinstalar Audacity, los paquetes:

audacity

audacity-data

![](images/image_004.webp)

en caso de que no aparezcan los dos paquetes cerrar Audacity y volverlo a abrir y búsque:

audacity

e instálelo, es la versión estable de los [repositorios de debian](https://packages.debian.org/bullseye/audacity) no de [MX Linux](https://mxrepo.com/mx/repo/pool/main/a/audacity/):

![](images/image_005.webp)

después de instalada, seleccione allí los dos paquetes (si no aparecen cierre Synaptic y vuelvalo a abrir y buelva a buscar audacity) y bloquee la versión 2.4.2:

![](images/image_006.webp)

la versión debe quedar bloqueada así:

![](images/image_007.webp)

ahora cierre Synaptic

### **Bloquear la versión de audacity en apt**

Ahora debemos bloquear la versión de audacity en apt, esto lo hacemos así **(cierre Synaptic si lo tenía abierto):**

     sudo apt-mark hold audacity audacity-data

con lo cual queda bloqueada o fijada:

![](images/image_008.webp)

y bienvenido otra vez audacity 2.4.2 totalmente estable que no se anda colgando:

![](images/image_009.webp)

### Restaurar los repositorios de MX en Synaptic

Abra Synaptic, los repositorios deMXx en Synaptic debe dejarlos como estaban:

![](images/image_010.webp)

y recargar

### Para ver todos los paquetes que están retenidos

Si desea ver los paquetes retenidos o bloqueados poner en la terminal:

    sudo apt-mark showhold

Esto es si queremos ver cuales son para dejarlos como estaban.

### Desbloquear versión en Apt

Si en el futuro la necesita desbloquear, para dejar como estaba y que se actualice el programa ponga esto en la terminal:  

    sudo apt-mark unhold audacity audacity-data

luego actualice los repositorios y prosiga normalmente

Dios les bendiga
