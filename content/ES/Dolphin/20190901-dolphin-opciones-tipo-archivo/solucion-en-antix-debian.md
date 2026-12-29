---
description: "Arreglar la opción Opciones de tipo de archivo en las propiedades de Dolphin instalando kde-cli-tools en antiX y Debian."
tags:
  - dolphin
  - antix
  - debian
  - kde-cli-tools
  - administrador de archivos
alternate: EN/Dolphin/20190901-dolphin-opciones-tipo-archivo/fix-file-type-options-in-dolphin-antix-debian
---
# No funciona propiedades "Opciones de tipo de archivo"  en el administrador de archivos Dolphin - Solución para antiX, Debian

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2019/09/no-funcionan-en-propiedades-opciones-de.html

---

En antiX 17.4.1(basado en Debian 9 Stretch), y antiX 9 (basado en Debian 10 Buster) en Dolphin al darle clic derecho a un archivo de audio para elegir otra aplicación con qué abrirlo, no funciona esa opción:  

En una terminal poner:  

    sudo apt install kde-cli-tools

y listo. Si lo tenía abierto a Dolphin vuelvalo a abrir:  

![](images/image_001.webp)  

**Nota:** Como antix 17.4.1 está basado en Debian 9 Stretch podría funcionar allí la solución si alguien tenga este problema  

**Fuente:**  

**file type options under properties on dolphin does not work. Ubuntu 16.04**  
<https://askubuntu.com/a/1090085/145772>
