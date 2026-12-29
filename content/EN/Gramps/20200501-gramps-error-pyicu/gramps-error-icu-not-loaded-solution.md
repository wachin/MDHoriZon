---
description: "Fix for the Gramps error when opening due to missing PyICU: install python3-bsddb3 and python3-icu on antiX 19 or Debian 10 Buster."
tags:
  - gramps
  - pyicu
  - antix
  - debian
  - genealogy
alternate: ES/Gramps/20200501-gramps-error-pyicu/localizacion-no-cargada
---
# Gramps error when opening: "gramps.gen.utils.grampslocale.WARNING: ICU not loaded because No module named 'PyICU'. Localization will be impaired. Use your package manager to install PyICU" SOLUTION

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/05/gramps-error-al-abrir.html

---

I installed Gramps on antiX 19, which is based on Debian 10 Buster, and that error from the title came up; the solution is to install these packages:  

    sudo apt-get install python3-bsddb3 python3-icu

** GRAMPS - User - Gramps install problem on clean Ubuntu 15.04**  

[http://gramps.1791082.n4.nabble.com/Gramps-install-problem-on-clean-Ubuntu-15-04-td4670970.html](http://gramps.1791082.n4.nabble.com/Gramps-install-problem-on-clean-Ubuntu-15-04-td4670970.html)  

Also, to solve all the problems see:  

**How to correctly install Gramps on antiX Linux**<https://facilitarelsoftwarelibre.blogspot.com/2020/05/como-instalar-correctamente-gramps-en.html>   
