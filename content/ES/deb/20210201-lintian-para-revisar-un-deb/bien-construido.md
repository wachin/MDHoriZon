---
description: "Uso de lintian para comprobar si un paquete deb está bien construido y detectar los errores que hay que corregir."
tags:
  - lintian
  - deb
  - paquetes debian
  - empaquetado
alternate: EN/deb/20210201-lintian-para-revisar-un-deb/lintian-to-check-if-a-deb-is-well-built
---
# lintian para saber si un deb está bien construido

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/02/lintian-para-reconocer-errores-en-deb.html

---

Tengo un paquete deb que estoy armando y para saber si está bien construido debo poner así:

    lintian nombre_del_paquete.deb

ejemplo:  

![](images/image_001.webp)

entonces allí veo que hay unos errores que debo corregir.  

**CONSULTA:**

**Debian Package Creation HowTo – Linux Hint**  
<https://linuxhint.com/debian-package-creation-howto/>  
