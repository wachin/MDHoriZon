---
description: "Choose between several Java versions with the galternatives graphical interface, installing and switching between OpenJDK 8 and 11."
tags:
  - update-alternatives
  - galternatives
  - java
  - openjdk
  - jre
alternate: ES/Java/20210801-galternatives-para-java-jre/update-alternatives
---
# update-alternatives with galternatives, example OpenJDK Java runtime (JRE) on Linux

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/08/update-alternatives-con-galternatives.html

---

I knew that to choose between several installations of a program there is a program called:

update-alternatives  

an example of use is the following:  

**How to manually install ORACLE Java JRE on Ubuntu 14.04, 16.04, 18.04**  
<https://facilitarelsoftwarelibre.blogspot.com/2016/01/como-instalar-manualmente-oracle-java.html>  

but I did not know that there is a user interface to use it, it is called galternatives, it is installed like this:

    sudo apt-get install galternatives

![](images/image_001.webp)

OpenJDK JRE usage example  
First I only have the following package installed on AV Linux (based on MX Linux 19):  

    sudo apt-get install openjdk-11-jre

and when opening galternatives it appears under Java like this:  

![](images/image_002.webp)

and when installing version 8 of the open Java for Linux:  

    sudo apt-get install openjdk-8-jre

now it appears like this (screenshot with Synaptic in the background for comparison):  

![](images/image_003.webp)

If I click on the other Java version 8 it will ask me for a password:  

![](images/image_004.webp)

and I will be using version 8, which in this case can be seen in LibreOffice:  

![](images/image_005.webp)

**What exactly does `update-alternatives` do?**  
<https://askubuntu.com/a/1229525>  
