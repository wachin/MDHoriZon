---
description: "Fix the File type options in Properties in the Dolphin file manager by installing kde-cli-tools on antiX and Debian."
tags:
  - dolphin
  - antix
  - debian
  - kde-cli-tools
  - file manager
alternate: ES/Dolphin/20190901-dolphin-opciones-tipo-archivo/solucion-en-antix-debian
---
# The "File type options" in Properties do not work in the Dolphin file manager - Solution for antiX, Debian

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/09/no-funcionan-en-propiedades-opciones-de.html

---

In antiX 17.4.1 (based on Debian 9 Stretch), and antiX 9 (based on Debian 10 Buster), in Dolphin, when you right-click an audio file to choose another application to open it with, that option does not work:  

In a terminal, enter:  

    sudo apt install kde-cli-tools

and that's it. If you had Dolphin open, reopen it:  

![](images/image_001.webp)  

**Note:** Since antiX 17.4.1 is based on Debian 9 Stretch, the solution might work there if anyone has this problem  

**Source:**  

**file type options under properties on dolphin does not work. Ubuntu 16.04**  
<https://askubuntu.com/a/1090085/145772>
