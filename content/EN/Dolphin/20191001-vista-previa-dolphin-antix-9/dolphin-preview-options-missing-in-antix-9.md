---
description: "Fix for when Dolphin preview options do not appear in Preferences on antiX 9: install kio-extras and restart Dolphin."
tags:
  - dolphin
  - antix 9
  - video preview
  - kio-extras
  - preferences
alternate: ES/Dolphin/20191001-vista-previa-dolphin-antix-9/opciones-no-aparecen
---
# Dolphin preview options do not appear in Preferences in antiX 9

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/10/en-preferencias-no-aparecen-las.html

---

I was going to enable video previews in the preview preferences and this option did not appear:  

![](images/image_001.webp)  

the solution is to install the following in the terminal:  

    sudo apt-get install kio-extras

and restart dolphin (close it and open it again) and it works  

**Seen in:**  

**Dolphin under Gnome doesn't display any thumbnail, how to fix?**  
<https://askubuntu.com/a/1170825/145772>  
