---
description: "Cómo instalar el Kernel 4.9.326 de antiX en MX Linux 21 de 32 bits desde el instalador de paquetes, y añadir soporte exfat con código fuente."
tags:
  - kernel
  - antix
  - mx linux
  - exfat
  - "4.9"
alternate: EN/Kernel/20241028-kernel-49-antix/installing-old-antix-kernel-4-9-on-mx-linux-21
---
# Instalando el Kernel 4.9 (antiguo) de antiX desde el Instalador de paquetes de MX Linux 21

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/03/Instalando-kerne-4.9-antiguo-de-antiX-desde-el-Instalador-de-paquetes-de-MX-Linux.html

---

Un Kernel antiguo estará más optimizado para hardware viejo, si usted usa MX Linux puede hacer lo siguiente, abra:

MX Instalar paquetes

![](images/image_001.webp)

así como ve en la imagen eso es en MX Linux 21 de 32 bit, allí yo instalé el Kernel:

antiX 4.9.326 kernel, 32 bit pae

ese Kernel va muy bien y rapido mejor que el que trae por defecto, además también puede servir en el caso de que el Kernel que viene por defecto en MX Linux 21 haga que algo no funcione muy bien o que el ordenador se cuelgue en algún momento

### **exfat en el Kernel 4.9.326 antiX**

Este Kernel no tiene soporte para particiones exfat pero la podemos instalar así descargando el codigo fuente del siguiente repositorio:

    wget https://github.com/arter97/exfat-linux/archive/refs/tags/2.2.0-3arter97.tar.gz

extraigan el contenido del tar.gz con clic derecho y extraer aquí

luego entren en la carpeta 

exfat-linux-2.2.0-3arter97

y dentro abran una terminal y pongan:

    make

y para instalar:

    sudo make install

y reinicien el ordenador. Este Driver exfat quedará instalado sólo para el Kernel en el cual lo hemos instalado, esto pues si usted instalara otro Kernel y cerrara sesión y entrara en el ultimo Kernel que instaló y ese no tuviera la funciona exfat y usted instalara este driver no le funcionará el driver porque debe instalarlo en el Kernel que no tenga soporte para exfat

Después de instalar, cerrar la ventana y abrir Synaptic y dar clic en:

Configuración --> Repositorios

allí ver si no ha quedado añadida la línea del repositorio de antiX:

<http://la.mxrepo.com/antix/bullseye/>

si fuera así no la borren sólo desmárquenla y recarguen los repositorios. Esto es importante hacer porque si esa línea quedara habilitada se podría instalar algún paquete de allí ejemplo algún driver y romperle su sistema

**DESCARGA ESPEJO**

He creado una copia de ese Kernel por si en algún momento se cae el link, para descargarlo está en:

<https://gitlab.com/wachin/mxrepo.com-antix-bullseye>

allí en:

<https://gitlab.com/wachin/mxrepo.com-antix-bullseye/-/tree/main/l-linux-4.19-326-mx21>
