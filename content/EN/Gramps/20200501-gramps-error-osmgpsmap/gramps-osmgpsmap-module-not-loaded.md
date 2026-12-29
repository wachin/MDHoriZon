---
description: "Fix for the Gramps error osmGpsMap module not loaded on antiX 19 (Debian 10 Buster), by installing the gir1.2-osmgpsmap-1.0 package."
tags:
  - gramps
  - antix 19
  - osmgpsmap
  - genealogy
  - debian
alternate: ES/Gramps/20200501-gramps-error-osmgpsmap/geografia-no-cargada
---
# Gramps shows an error on opening: "osmGpsMap module not loaded, Geography functionality will not be available"

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/05/gramps-da-error-al-abrir-osmgpsmap.html

---

![](images/image_001.webp)  

This happened to me on antiX 19, which is based on Debian 10 Buster, the solution is to install:  

    sudo apt install gir1.2-osmgpsmap-1.0

**REFERENCE:**  

**[solved] Gramps two modules not loaded - SolydXK Community Forums**  
<https://forums.solydxk.com/viewtopic.php?t=3648>  

Also, to solve all the problems see:  

**How to correctly install Gramps on antiX Linux**<https://facilitarelsoftwarelibre.blogspot.com/2020/05/como-instalar-correctamente-gramps-en.html>   
