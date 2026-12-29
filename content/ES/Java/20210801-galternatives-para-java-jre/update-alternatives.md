---
description: "Elegir entre varias versiones de Java con la interfaz gráfica galternatives, instalando y cambiando entre OpenJDK 8 y 11."
tags:
  - update-alternatives
  - galternatives
  - java
  - openjdk
  - jre
alternate: EN/Java/20210801-galternatives-para-java-jre/update-alternatives-with-galternatives-openjdk-jre
---
# update-alternatives con galternatives, ejemplo OpenJDK Java runtime (JRE) en Linux

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/08/update-alternatives-con-galternatives.html

---

Sabía que para elegir entre varias instalaciones de algún programa existe un programa llamado:

update-alternatives  

un ejemplo de uso es el siguiente:  

**Como Instalar manualmente ORACLE Java JRE en Ubuntu 14.04, 16.04, 18.04**  
<https://facilitarelsoftwarelibre.blogspot.com/2016/01/como-instalar-manualmente-oracle-java.html>  

pero no sabía que hay una interfaz de usuario para usarlo, se llama galternatives, se instala así:

    sudo apt-get install galternatives

![](images/image_001.webp)

Ejemplo de uso OpenJDK JRE  
Primero sólo engo instalado en AV Linux (basado en MX Linux 19) el siguiente paquete:  

    sudo apt-get install openjdk-11-jre

y al abrir galternatives aparece en Java así:  

![](images/image_002.webp)

y al momento de instalar la versión 8 del Java abierto para Linux:  

    sudo apt-get install openjdk-8-jre

ahora aparece así (imagen con Synaptic de fondo para comparar):  

![](images/image_003.webp)

Si le doy clic al otro Java versión 8 me pedirá contraseña:  

![](images/image_004.webp)

y estaré usando la versión 8, que en este caso se puede ver en LibreOffice:  

![](images/image_005.webp)

**What exactly does `update-alternatives` do?**  
<https://askubuntu.com/a/1229525>  
