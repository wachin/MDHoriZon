---
description: "Install Gramps on antiX 19 with the missing packages (osmgpsmap, gexiv2, bsddb3 and ICU) to avoid errors when opening it."
tags:
  - gramps
  - antix linux
  - genealogy
  - debian
  - dependencies
alternate: ES/Gramps/20200501-instalar-gramps-correctamente/antix-linux
---
# How to correctly install Gramps on antiX Linux

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/05/como-instalar-correctamente-gramps-en.html

---

![](images/image_001.webp)  

[antiX Linux ](https://antixlinux.com/)is based on Debian and for that reason it is not like Ubuntu where you install one package and all the others you need are installed too, so when you get an error while installing you must search the internet for the other missing packages  

To install everything needed run  

For antiX 19:  

    sudo apt install gramps gir1.2-osmgpsmap-1.0 gir1.2-gexiv2-0.10 python3-bsddb3 python3-icu

With this the following problems are solved:  

**Gramps shows an error on opening: "osmGpsMap module not loaded, Geography functionality will not be available"**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/05/gramps-da-error-al-abrir-osmgpsmap.html>  

**Gramps shows an error on opening: "gexiv2 module not loaded image metadata functionality will not be available" SOLUTION**<https://facilitarelsoftwarelibre.blogspot.com/2020/05/gramps-da-error-al-abrir-gexiv2-module.html>  

**Gramps error on opening: "gramps.gen.utils.grampslocale.WARNING: ICU not loaded because No module named 'PyICU'. Localization will be impaired. Use your package manager to install PyICU" SOLUTION** <https://facilitarelsoftwarelibre.blogspot.com/2020/05/gramps-error-al-abrir.html>
