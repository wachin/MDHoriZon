---
description: "Comprobar si Java está instalado en Ubuntu, Debian y antiX con java -version, e instalar default-jre si falta."
tags:
  - java
  - ubuntu
  - debian
  - antix
  - terminal
alternate: EN/Java/20200101-saber-si-java-esta-instalado/how-to-check-if-java-is-installed-ubuntu-debian-antix
---
# Cómo saber si Java está instalado en Ubuntu, Debian, antiX

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/01/como-saber-si-java-esta-instalado-en.html

---

Poner en la terminal:  

    java -version

si aparece así:  

![](images/image_001.webp)  

significa que no está instalado y habría que instalarlo, recomiendo la primera opción:  

    sudo apt install default-jre

y si aparece así es que está instalado:  

![](images/image_002.webp)  

**Fuente:**  

**Comprobar la versión de Java en un servidor Linux**  
<https://www.linuxito.com/gnu-linux/nivel-basico/775-comprobar-la-version-de-java-en-un-servidor-linux>  
