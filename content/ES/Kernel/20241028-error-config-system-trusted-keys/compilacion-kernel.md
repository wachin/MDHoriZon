---
description: "Corregir el error que impide compilar el Kernel Linux editando la línea CONFIG_SYSTEM_TRUSTED_KEYS del archivo .config y dejando vacías las comillas."
tags:
  - kernel linux
  - compilación de kernel
  - config_system_trusted_keys
  - gedit
alternate: EN/Kernel/20241028-error-config-system-trusted-keys/cannot-compile-kernel-config-system-trusted-keys
---
# No puedo compilar el Kernel Linux pues hay una línea de texto en CONFIG_SYSTEM_TRUSTED_KEYS que no lo permite

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/03/No-puedo-compilar-el-Kernel-Linux-pues-hay-una-linea-de-texto-en-CONFIGSYSTEMTRUSTEDKEYS-que-no-lo-permite.html

---

Tengo un par de entradas sobre como compilar un [Kernel](https://facilitarelsoftwarelibre.blogspot.com/search/label/Kernel), si ustedes están compilando uno y les pasa esto sigan leyendo

En la carpeta del codigo fuente del Kernel mostrar los archivos ocultos en su administrador de archivos y abrir el archivo:

.config

con un editor de texto como Gedit y buscar la línea:

CONFIG_SYSTEM_TRUSTED_KEYS

así:   

![](images/image_001.webp)

y borrar lo que está a la derecha dentro de las comillas y debe quedar así:

![](images/image_002.webp)

y Guardar el archivo y cerrar el editor de texto, y seguir con la compilación  
