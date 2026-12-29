---
description: "Guide to install Java (OpenJDK) from the terminal or Synaptic on Ubuntu and other Linux distributions, and to run .jar files."
tags:
  - java
  - openjdk
  - synaptic
  - ubuntu
  - jar files
alternate: ES/Java/20180728-java-openjdk-en-linux/instalar-32-64-bits
---
# How to install Java (OpenJDK) on Linux Ubuntu, Linux Mint, Debian, MX Linux, etc (32 or 64 bits)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2018/08/como-instalar-java-openjdk-en-linux.html

---

_**Java for Ubuntu or other Linux distributions based on this one or on Debian**_  

**__1st Option from the Terminal.- _Install OpenJDK __ which is the Java that comes in the repositories  

Type in the terminal:  

    sudo apt install default-jre

This will install the latest version of OpenJDK:  

![](images/image_001.webp)  

**Note:** Java may already be installed on your Linux operating system if you have installed the "libreoffice" package in Ubuntu or another program that uses Java  

To find out whether Java is installed, type in the terminal:  

    java -version

if it appears like this, then it is not installed:  

![](images/image_002.webp)  

and if it appears like this, then it is installed:  

![](images/image_003.webp)  

**Note:** On a Linux version called [antiX](https://antixlinux.com/) the libreoffice package does not automatically install Java. But there is another program that does install it, for example a libreoffice application that uses Java called  

> libreoffice-report-builder 

and it is possible that some other application has installed Java.  

**2nd Option using Synaptic (graphical mode)**  
If you do not have synaptic installed, install it like this:  

    sudo apt install synaptic

open it, search for:  

default-jre  

![](images/image_004.webp)  

and install it.  

I already have it installed:  

![](images/image_005.webp)  

**Note:** As a matter of fact, applications cannot be installed at the same time in synaptic and in the terminal; it is in one or the other.

### Other versions of OpenJDK

There in Synaptic search for:

openjdk  

there may be other options, or there may not.

### Also see the following posts:

**How to integrate Java OpenJDK with right-click in file managers** <https://facilitarelsoftwarelibre.blogspot.com/2024/08/como-integrar-java-openjdk-con-clic-derecho-en-los-administradores-de-archivos.html>

![](images/image_006.webp)

**HOW TO USE**  
In both cases Java should have been integrated into your operating system and if you have any .jar program you can run it by right-clicking it, but make sure the .jar file is marked as executable so that you can run it  

Right-click on it as shown in the following figure:  

![](images/image_007.webp)  

If you like you can see the following tutorial for an example of the program [Yed](https://facilitarelsoftwarelibre.blogspot.com/2018/08/diagrama-de-flujo-de-computacion.html).  

Well, let us continue with the tutorial. after you have marked it as executable, do as in the image below, right-click it and open with Java:  

![](images/image_008.webp)  

**On my 32-bit Linux Xubuntu 18.04 operating system I have three versions of Java installed, two OpenJDK versions 8 and 11 and one from [ORACLE](https://facilitarelsoftwarelibre.blogspot.com/2016/01/como-instalar-manualmente-oracle-java.html) _(almost nobody will need to install this version, I think, but there are a very few programs that do need it)_, so I can open the .jar file with any of them  

But that is on Ubuntu in the stable versions which at this date are 16.04 and 18.04, but since on other Linux versions it is possible that when you right-click and open with Java it does not appear, it can also be done like this:  

**Run .jar programs from the terminal**  
For this, get in a terminal to the directory where the .jar application is. But if you do not know how to navigate in the terminal to a given directory, see this [tutorial](https://facilitarelsoftwarelibre.blogspot.com/2017/11/como-llegar-un-directorio-especifico.html).  

Once you are in the terminal in the place where the .jar file is, type, for example for the [yed](https://facilitarelsoftwarelibre.blogspot.com/2018/08/diagrama-de-flujo-de-computacion.html) application, like this:  

java -jar yed.jar  

![](images/image_009.webp)  

and it will open:  

![](images/image_010.webp)  

You can also see another example of how to launch a Java application from the terminal:  

**Correct and improve blurry photos or images with Unshake (free on Linux Ubuntu, Windows, MAC O.S.)**  
<https://facilitarelsoftwarelibre.blogspot.com/2018/08/corregir-fotos-borrosas-con-unshake.html>  

God bless you
