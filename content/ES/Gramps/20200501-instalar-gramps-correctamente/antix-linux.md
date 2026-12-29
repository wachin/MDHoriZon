---
description: "Instalar Gramps en antiX 19 con los paquetes que faltan (osmgpsmap, gexiv2, bsddb3 e ICU) para evitar errores al abrirlo."
tags:
  - gramps
  - antix linux
  - genealogía
  - debian
  - dependencias
alternate: EN/Gramps/20200501-instalar-gramps-correctamente/install-gramps-correctly-on-antix-linux
---
# Cómo instalar correctamente Gramps en antiX Linux

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/05/como-instalar-correctamente-gramps-en.html

---

![](images/image_001.webp)  

[antiX Linux ](https://antixlinux.com/)está basado en Debian y por tal razón no es como Ubuntu que uno instala un paquete y se instalan todos los demás que hacen falta, así que cuando uno tenga algún error al instalar debe uno de buscar en internet cuáles son los demás paquetes que faltan  

Para instalar todo lo necesario poner  

Para antiX 19:  

    sudo apt install gramps gir1.2-osmgpsmap-1.0 gir1.2-gexiv2-0.10 python3-bsddb3 python3-icu

Con esto se solucionan los siguientes problemas:  

**Gramps da error al abrir: "osmGpsMap module not loaded, Geography functionality will not be available"**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/05/gramps-da-error-al-abrir-osmgpsmap.html>  

**Gramps da error al abrir: "gexiv2 module not loaded image metadata functionality will not be available" SOLUCIÓN**<https://facilitarelsoftwarelibre.blogspot.com/2020/05/gramps-da-error-al-abrir-gexiv2-module.html>  

**Gramps error al abrir: "gramps.gen.utils.grampslocale.WARNING: ICU not loaded because No module named 'PyICU'. Localization will be impaired. Use your package manager to install PyICU" SOLUCIÓN** <https://facilitarelsoftwarelibre.blogspot.com/2020/05/gramps-error-al-abrir.html>
