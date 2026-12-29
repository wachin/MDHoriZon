---
description: "Edit a .deb package with dpkg-deb and fakeroot to change or remove dependencies and modify, remove or add files."
tags:
  - deb
  - dpkg
  - fakeroot
  - dependencies
  - packages
alternate: ES/deb/20210201-editar-deb-con-dpkg/dependencias-y-archivos
---
# Edit a deb with dpkg, for example to change or remove dependencies, or modify, remove or add files

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/02/editar-deb-con-dpkg-para-ejemplo.html

---

You need to have fakeroot installed; this is so that when you rebuild the debs they are of good quality and no verification errors appear in gdebi   

    sudo apt install fakeroot 

and some text editor; I will use Gedit:  

    sudo apt install gedit 

Note: You can use another one

Put yourself in a terminal in the place where your .deb file is and enter them one by one, for example:

    dpkg-deb -x tuprograma.deb tmpdir  
    dpkg-deb --control tuprograma.deb tmpdir/DEBIAN  
    gedit tmpdir/DEBIAN/control  
    fakeroot dpkg -b tmpdir tuhackeadoprograma.deb

**Note**: there, when you get to the third command, you can change whichever dependency you want or delete it, but for that don't leave the comma at the end, save and close gedit  

example:  

wachin@Dell-Inspiron-1750:~/Apps-Linux-Instaladores/PhotoFilmStrip$   

    dpkg-deb -x photofilmstrip_3.5.1-1_all.deb tmpdir  
    dpkg-deb --control photofilmstrip_3.5.1-1_all.deb tmpdir/DEBIAN  
    gedit tmpdir/DEBIAN/control  
    fakeroot dpkg -b tmpdir photofilmstrip_3.5.1-1_all-wachin.deb 

**BASED ON:**

Howto change dependencies  
<https://ubuntuforums.org/showthread.php?t=110458>

Debian: The package is of bad quality: wrong-file-owner-uid-or-gid  
<https://www.askingbox.com/question/debian-the-package-is-of-bad-quality-wrong-file-owner-uid-or-gid>   
