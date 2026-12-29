---
description: "Tutorial on how to block or hold an old version of a deb package on Ubuntu with Synaptic and apt-mark so it does not update."
tags:
  - deb package
  - apt
  - synaptic
  - ubuntu
  - package updates
alternate: ES/deb/20190801-bloquear-paquete-deb-antiguo/evitar-actualizacion-ubuntu
---
# How to block/hold an old version of a Ubuntu deb package so it does not update

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/08/como-bloquearretener-una-version.html

---

I am using Xubuntu 18.04 (bionic) but with the [window manager](https://es.wikipedia.org/wiki/Gestor_de_ventanas) called [fluxbox](https://es.wikipedia.org/wiki/Fluxbox) and I want to use an on-screen keyboard (virtual keyboard) and I was testing some versions because the version included in the repositories does not work well, so I installed an earlier version from Ubuntu 14.04 (trusty) that I downloaded from here:  

<https://pkgs.org/download/florence>  

![](images/image_001.webp)  

and I installed it with gdebi. 

## **Block the version in Synaptic**  

Now I must block the version in synaptic to prevent it from updating:  

![](images/image_002.webp)  

first select the package and then block the version:  

![](images/image_003.webp)  

## **Block the version in Apt**

Since I also use the terminal to install programs or to update the repositories:**

    sudo apt-get update
    sudo apt-get upgrade

the problem is that the program will also be updated.  

### Prevent a deb package from updating in the terminal using apt  

To prevent a package from updating, it is necessary to use the following command:

**sudo apt-mark hold nombre-del-paquete**  

where you must replace "nombre-del-paquete" with the name of the package you want to hold/block; for example, since I want to block florence I put it like this:  

    sudo apt-mark hold florence

`  
`

`  
`

### **Unblock the version in Apt**

To leave things as they were and let the program update, type this in the terminal:  

    sudo apt-mark hold florence

in my case it is the name florence, but in yours you must put the name of the package you installed.

### To see all the packages that are held/blocked

Type in the terminal:

    sudo apt-mark showhold

This is necessary in case we have held some packages and want to see which ones they are so we can leave them as they were.  

**Based on:  

** updates - How to prevent updating of a specific package? - Ask Ubuntu**  
**<https://askubuntu.com/a/18656/145772>  

How to Disable/Lock or Blacklist Package Updates using Apt Tool  
<https://www.tecmint.com/disable-lock-blacklist-package-updates-ubuntu-debian-apt/>  
