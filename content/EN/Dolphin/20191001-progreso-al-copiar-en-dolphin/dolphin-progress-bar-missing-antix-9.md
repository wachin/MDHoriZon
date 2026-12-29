---
description: "Fix for the file copy progress bar and dialog not appearing in Dolphin on antiX 9, by installing kuiserver with kde-runtime."
tags:
  - dolphin
  - antix 9
  - kuiserver
  - kde-runtime
  - progress bar
alternate: ES/Dolphin/20191001-progreso-al-copiar-en-dolphin/barra-ausente-antix-9
---
# The progress bar (little window) for files being copied does not appear in Dolphin on antiX 9

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/10/no-aparece-progreso-de-los-archivos.html

---

I found the solution to this here:  

<https://forum.mxlinux.org/viewtopic.php?t=48118>  

"The kuiserver daemon is required for KDE applications to be able to show progress dialogs"  

"The kuiserver daemon is required so that KDE applications can show progress dialogs"   

You have to put in the terminal:   

    sudo apt-get install kde-runtime

Close Dolphin if it was open and open it again and it will now work as usual:  

![](images/image_001.webp)
