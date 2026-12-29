---
description: "Check whether Java is installed on Ubuntu, Debian and antiX with java -version, and install default-jre if it is missing."
tags:
  - java
  - ubuntu
  - debian
  - antix
  - terminal
alternate: ES/Java/20200101-saber-si-java-esta-instalado/ubuntu-debian-antix
---
# How to check if Java is installed on Ubuntu, Debian, antiX

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/01/como-saber-si-java-esta-instalado-en.html

---

Type in the terminal:  

    java -version

if it appears like this:  

![](images/image_001.webp)  

it means it is not installed and you would have to install it, I recommend the first option:  

    sudo apt install default-jre

and if it appears like this, it means it is installed:  

![](images/image_002.webp)  

**Source:**  

**Check the Java version on a Linux server**  
<https://www.linuxito.com/gnu-linux/nivel-basico/775-comprobar-la-version-de-java-en-un-servidor-linux>  
