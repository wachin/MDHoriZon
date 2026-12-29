---
description: "Solución al error de Gramps al abrir por no tener PyICU: instalar python3-bsddb3 y python3-icu en antiX 19 o Debian 10 Buster."
tags:
  - gramps
  - pyicu
  - antix
  - debian
  - genealogía
alternate: EN/Gramps/20200501-gramps-error-pyicu/gramps-error-icu-not-loaded-solution
---
# Gramps error al abrir: "gramps.gen.utils.grampslocale.WARNING: ICU not loaded because No module named 'PyICU'. Localization will be impaired. Use your package manager to install PyICU" SOLUCIÓN

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/05/gramps-error-al-abrir.html

---

Instalé Gramps en antiX 19 que está basado en Debian 10 Buster y me salió ese error del título, la solución es instalar estos paquetes:  

    sudo apt-get install python3-bsddb3 python3-icu

** GRAMPS - User - Gramps install problem on clean Ubuntu 15.04**  

[http://gramps.1791082.n4.nabble.com/Gramps-install-problem-on-clean-Ubuntu-15-04-td4670970.html](http://gramps.1791082.n4.nabble.com/Gramps-install-problem-on-clean-Ubuntu-15-04-td4670970.html)  

Además para resolver todos los problemas vea:  

**Cómo instalar correctamente Gramps en antiX Linux**<https://facilitarelsoftwarelibre.blogspot.com/2020/05/como-instalar-correctamente-gramps-en.html>   
