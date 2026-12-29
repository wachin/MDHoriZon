---
description: "Crear un nuevo usuario en Debian 12 con gnome-system-tools y marcar sus privilegios de usuario como los del primer usuario."
tags:
  - debian
  - gnome-system-tools
  - usuarios
  - permisos
  - debian 12
alternate: EN/gnome-system-tools/20261128-nuevo-usuario-en-debian/create-new-user-in-debian-with-gnome-system-tools
---
# Cómo crear un nuevo usuario en Debian con gnome-system-tools

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2026/02/como-crear-un-nuevo-usuario-en-debian-gnome-system-tools.html

---

Tengo instalado Debian 12 Netinstall CD, y la herramienta que trae de no me es facil de usar para crear un nuevo usuario, ejemplo por el momento tiene un solo usuario que se llama wachin, y quiero crear otro que se llame bryan, entonces lo más fácil es instalar Gnome System Tools, así:

    sudo apt install gnome-system-tools 

y después de instalado lo busco:

![](images/image_001.webp)  

poner la contraseña y seguir los pasos. 

Importante, en "**Ajustes Avanzados** " en la pestaña "**Privilegios de usuario** ": 

![](images/image_002.webp)

Debes marcar estos permisos que tenía el primer usuario:

  * Acceder automáticamente a dispositivos de almacenamiento externo
  * Conectar a Internet con un módem
  * Conectar con una red inalámbrica y otras redes ethernet
  * Configurar impresoras
  * Usar dispositivos de sonido
  * Usar dispositivos de vídeo
  * Usar disqueteras
  * Usar escáneres
  * Usar unidades de CD-ROM

para que funcione bien

Esto entonces podría servir para otro Sistema Operativo Linux en el cual la herramienta para Usuarios y Grupos no sea muy fácil de usar

Consejos.- En algunos Sistemas Operativos Linux al hacer login no aparece algún seleccionador de usuarios que sea facil de usar, por lo cual debe anotar en alguna nota el usuario y la contraseña para que las pueda poner manualmente
