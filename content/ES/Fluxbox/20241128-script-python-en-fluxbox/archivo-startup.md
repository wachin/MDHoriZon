---
description: "Ejecutar un script de Python al iniciar el ordenador con Fluxbox añadiendo su ruta completa al archivo .fluxbox/startup."
tags:
  - fluxbox
  - python
  - startup
  - scripts
alternate: EN/Fluxbox/20241128-script-python-en-fluxbox/run-python-script-at-fluxbox-startup
---
# Ejecutar script python al inicio de Fluxbox en archivo startup

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/09/ejecutar-script-python-al-inicio-de-fluxbox.html

---

Imaginese el siguiente entorno:

#### Problema Inicial

Un usuario había creado un script en Python ubicado en la ruta **/home/wachin/Dev-python/xsct_gui/xsct_gui.py**. Cuando abría una terminal, ingresaba al directorio donde estaba el script y lo ejecutaba con:

    cd /home/wachin/Dev-python/xsct_gui
    python3 xsct_gui.py

Esto funcionaba perfectamente. Sin embargo, el usuario deseaba que este script se ejecutara automáticamente al iniciar el ordenador utilizando Fluxbox como gestor de ventanas

**Solución**

Colocar en el archivo startup de Fluxbox ubicado en:

.fluxbox/startup

en este ejemplo lo siguiente:

    python3 /home/wachin/Dev-python/xsct_gui/xsct_gui.py

con esto se iniciará en el siguiente ingreso.

es decir hay que colocar toda la ruta donde está el archivo

Transform

success!
