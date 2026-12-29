---
description: "How to check which Java version is active and switch to another one from the terminal using update-alternatives."
tags:
  - java
  - openjdk
  - oracle java
  - update-alternatives
  - terminal
alternate: ES/Java/20160101-escoger-una-version-de-java-si-tiene/varias-versiones
---
# Choose a Java version if you have several versions installed from the terminal

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2016/01/escoger-una-version-de-java-si-usted.html

---

This tutorial is for the case where you have two different versions of Java installed on your Linux and you want your operating system to use one of them in particular using the terminal

**Note:** By the way, I made a post about using a program that makes this easier, see it here: 

**update-alternatives with galternatives, example OpenJDK Java runtime (JRE) on Linux** <https://facilitarelsoftwarelibre.blogspot.com/2021/08/update-alternatives-con-galternatives.html>  

Well, I have the ORACLE version of Java installed:

<http://facilitarelsoftwarelibre.blogspot.com/2016/01/como-instalar-manualmente-oracle-java.html>  

**STEPS TO SEE WHICH JAVA IS RUNNING:**  
1.- Check the Java alternatives with:  

    sudo update-alternatives --config java

the result for me is this:  

![](images/image_001.webp)  

Here this means the ORACLE version I installed is the one running.  

To choose "OpenJDK 7" I must choose number 1, type it in the terminal, it should look like this:  

![](images/image_002.webp)  

I press enter:  

![](images/image_003.webp)  

done, there it says OpenJDK is chosen  

You can verify it by typing in the terminal:  

    java -version

![](images/image_004.webp)  
