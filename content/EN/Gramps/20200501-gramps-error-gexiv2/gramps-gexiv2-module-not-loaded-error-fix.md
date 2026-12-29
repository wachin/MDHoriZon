---
description: "Fix the Gramps gexiv2 module not loaded error on antiX 19 based on Debian 10 Buster by installing the gir1.2-gexiv2-0.10 package."
tags:
  - gramps
  - gexiv2
  - antix
  - debian
  - image metadata
alternate: ES/Gramps/20200501-gramps-error-gexiv2/metadatos-no-cargados
---
# Gramps gives an error when opening: "gexiv2 module not loaded image metadata functionality will not be available" SOLUTION

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/05/gramps-da-error-al-abrir-gexiv2-module.html

---

![](images/image_001.webp)   

This happened to me on antiX 19, which is based on Debian 10 Buster; the solution is to install:  

    sudo apt install gir1.2-gexiv2-0.10

**REFERENCE:**  

**Gramps "GExiv2 Module Not Loaded" Error Fix - Linux - YouTube**  
<https://www.youtube.com/watch?v=MJ_gPWE6Iis>  

Also, to solve all the problems see:  

**How to install Gramps correctly on antiX Linux**<https://facilitarelsoftwarelibre.blogspot.com/2020/05/como-instalar-correctamente-gramps-en.html>   
