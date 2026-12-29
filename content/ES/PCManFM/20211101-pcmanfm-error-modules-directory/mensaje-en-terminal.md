---
description: "Solucionar el error de pcmanfm «modules directory is not accessible» en MX Linux 21 de 32 bits instalando libfm-modules y libfm-tools."
tags:
  - pcmanfm
  - libfm
  - mx linux
  - debian
alternate: EN/PCManFM/20211101-pcmanfm-error-modules-directory/pcmanfm-modules-directory-is-not-accessible
---
# pcmanfm mensaje desde la terminal: modules directory is not accessible

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/11/pcmanfm-dice-modules-directory-is-not-accessible.html

---

Esto en MX Linux 21 de 32 bits y lo mismo podría pasar en otros Linux basados en Debian:  

![](images/image_001.webp)

la solución es instalar lo siguiente:

    sudo apt install libfm-modules libfm-tools

**CONSULTAS**

Types_of_plugins_supported_by_LibFM  
<https://wiki.lxde.org/en/Extension_modules_for_LibFM#Types_of_plugins_supported_by_LibFM>  
