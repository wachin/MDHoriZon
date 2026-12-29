---
description: "Fix so Dolphin shows video previews in antiX and Debian 9 (Stretch): install the ffmpegthumbs package."
tags:
  - dolphin
  - antix
  - debian 9
  - ffmpegthumbs
  - video preview
alternate: ES/Dolphin/20190928-dolphin-sin-vista-previa-video/antix-debian-9-stretch
---
# Dolphin file manager has no video preview in antiX and Debian 9 (Stretch) - SOLUTION

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/08/dolphin-administrador-de-archivos-no.html

---

I am using [antiX](https://antixlinux.com/) 17.4.1, which is based on Debian 9, and I have this problem: there is no preview for videos in Dolphin, and the solution is as follows: install the following package:  

    sudo apt-get install ffmpegthumbs

And since it is based on Debian, I gave it that title.  

Now there is a preview:  

![](images/image_001.webp)  

This is indeed configured here:  

![](images/image_002.webp)  
and then:  

![](images/image_003.webp)  

See also:  

**[SOLVED] Debian 9 Stretch KDE: no video preview**  
<https://www.linuxquestions.org/questions/debian-26/debian-9-stretch-kde-no-video-preview-4175638588/>
