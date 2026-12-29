---
description: "Fix the /var/lib/dpkg/lock lock error on Ubuntu: release the lock with fuser and reconfigure dpkg so you can install packages."
tags:
  - dpkg
  - apt
  - ubuntu 18.04
  - fuser
alternate: ES/deb/20180728-error-de-bloqueo-dpkg/recurso-no-disponible
---
# Could not get lock /var/lib/dpkg/lock - open (Resource temporarily unavailable)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2018/08/no-se-pudo-bloquear-varlibdpkglock-open.html

---

If anyone ever has this problem when installing something:  

![](images/image_001.webp)  

**wachin@VirtualBox:~$ sudo apt-get install default-jre**  
**E: Could not get lock /var/lib/dpkg/lock - open (11: Resource temporarily unavailable)**  
**E: Unable to lock the administration directory (/var/lib/dpkg/), is another process using it?**  

**SOLUTION:**  
The solution is the [following one](https://wylnux.wordpress.com/2016/11/10/como-solucionar-no-se-pudo-bloquear-varlibdpkglock/); type these four commands into your terminal one at a time, pressing Enter and following the instructions:  

    sudo fuser -vki  /var/lib/dpkg/lock
    sudo rm -f /var/lib/dpkg/lock
    sudo dpkg --configure -a
    sudo apt-get autoremove

**Note:** When you enter the first command, you may see this message:  

![](images/image_002.webp)  
type: y  

and continue with the other three commands.  

### **If it doesn't work**

I got this problem on Ubuntu 18.04 and it didn't work, but I saw one of the comments and the solution was there:  

![](images/image_003.webp)  

type these four commands into your terminal one at a time, pressing Enter:  

    sudo fuser -vki /var/lib/dpkg/lock-frontend
    sudo rm -f /var/lib/dpkg/lock
    sudo dpkg --configure -a
    sudo apt-get autoremove

and it works:  

![](images/image_004.webp)  

(Thanks to user mapachepunk)  
