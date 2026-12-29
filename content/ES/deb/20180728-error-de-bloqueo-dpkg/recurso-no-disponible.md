---
description: "Solución al error de bloqueo de /var/lib/dpkg/lock en Ubuntu: libera el bloqueo con fuser y reconfigura dpkg para poder instalar paquetes."
tags:
  - dpkg
  - apt
  - ubuntu 18.04
  - fuser
alternate: EN/deb/20180728-error-de-bloqueo-dpkg/fix-dpkg-lock-error
---
# No se pudo bloquear /var/lib/dpkg/lock - open (Recurso no disponible temporalmente)

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2018/08/no-se-pudo-bloquear-varlibdpkglock-open.html

---

Si alguien tiene este problema alguna vez instalando algo:  

![](images/image_001.webp)  

**wachin@VirtualBox:~$ sudo apt-get install default-jre**  
**E: No se pudo bloquear /var/lib/dpkg/lock - open (11: Recurso no disponible temporalmente)**  
**E: No se pudo bloquear el directorio de administración (/var/lib/dpkg/), ¿quizás haya algún otro proceso utilizándolo?**  

**SOLUCIÓN:**  
La solución es la [siguiente](https://wylnux.wordpress.com/2016/11/10/como-solucionar-no-se-pudo-bloquear-varlibdpkglock/), ponga en su terminal uno por uno estos cuatro comandos ejecutandolos con Enter y siguiendo sus instrucciones:  

    sudo fuser -vki  /var/lib/dpkg/lock
    sudo rm -f /var/lib/dpkg/lock
    sudo dpkg --configure -a
    sudo apt-get autoremove

**Nota:** Al poner el primer comando es posible le aparezca este mensaje:  

![](images/image_002.webp)  
escriba: y  

y siga con los tres comandos más.  

### **Si no funciona**

Me apareció este problema en Ubuntu 18.04 y no funcionaba, pero vi uno de los comentarios y allí estaba la solución:  

![](images/image_003.webp)  

ponga en su terminal uno por uno estos cuatro comandos ejecutandolos con Enter:  

    sudo fuser -vki /var/lib/dpkg/lock-frontend
    sudo rm -f /var/lib/dpkg/lock
    sudo dpkg --configure -a
    sudo apt-get autoremove

y funciona:  

![](images/image_004.webp)  

(Gracias usuario mapachepunk)  
