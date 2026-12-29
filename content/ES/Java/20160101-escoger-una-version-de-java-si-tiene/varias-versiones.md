---
description: "Cómo ver y cambiar la versión de Java activa desde la terminal con update-alternatives cuando hay varias instaladas."
tags:
  - java
  - openjdk
  - oracle java
  - update-alternatives
  - terminal
alternate: EN/Java/20160101-escoger-una-version-de-java-si-tiene/choose-a-java-version-from-the-terminal
---
# Escoger una versión de java si usted tiene instaladas varias versiones desde la terminal

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2016/01/escoger-una-version-de-java-si-usted.html

---

Este tutorial es en el caso que usted tenga dos versiones diferentes de java instaladas en su Linux y quiera que su sistema operativo use uno de ellos en especial usando la terminal

**Nota:** Por cierto he hecho una entrada para usar un programa lo cual facilita hacer esto, vealo aquí: 

**update-alternatives con galternatives, ejemplo OpenJDK Java runtime (JRE) en Linux** <https://facilitarelsoftwarelibre.blogspot.com/2021/08/update-alternatives-con-galternatives.html>  

Bien tengo yo instalada la version Java de ORACLE:

<http://facilitarelsoftwarelibre.blogspot.com/2016/01/como-instalar-manualmente-oracle-java.html>  

**PASOS PARA VER CUAL JAVA ESTA EN FUNCIONAMIENTO:**  
1.- Verifique las alternativas de Java con:  

    sudo update-alternatives --config java

el resultado para mi es este:  

![](images/image_001.webp)  

Aquí esto significa que está funcionando la versión de ORACLE que instalé.  

Para escojer "OpenJDK 7" debo escojer la numero 1, esto escribirlo en la terminal, así debe quedar:  

![](images/image_002.webp)  

doy enter:  

![](images/image_003.webp)  

listo, allí dice que está escojida OpenJDK  

Se puede verificar poniendo en la terminal:  

    java -version

![](images/image_004.webp)  
