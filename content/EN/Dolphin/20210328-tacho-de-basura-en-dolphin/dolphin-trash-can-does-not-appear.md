---
description: "How to restore the trash can in the Dolphin file manager by dragging the Trash folder to the side panel."
tags:
  - dolphin
  - trash can
  - kde
  - av linux
  - file manager
alternate: ES/Dolphin/20210328-tacho-de-basura-en-dolphin/restaurar-papelera
---
# The Trash Can of the Dolphin File Manager Does Not Appear

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/08/tacho-de-basura-no-aparece-en-dolphin.html

---

This should never happen in Kubuntu, KDE Neon or another Linux Operating System where KDE comes preconfigured, but it has happened to me in AV Linux 2021 (based on MX Linux 19) when installing Dolphin:  

![](images/image_001.webp)

the solution is to navigate to where the trash folder is located:  

.local/share/Trash/  

To do this you must enable viewing hidden files with:  

Alt + .  

![](images/image_002.webp)

and get to that place:  

![](images/image_003.webp)

now you have to drag the folder to the left panel:  

Trash  

![](images/image_004.webp)

and like this:  

![](images/image_005.webp)

now right-click it:  

![](images/image_006.webp)

and then:  

![](images/image_007.webp)

#### HOW TO DELETE EVERYTHING

The option to delete everything does not appear when you right-click, but you can select everything manually and with:  

Shift + Del  

Delete everything, or whatever one wants (by selecting)  

God bless you  

**BASED ON**  

**[Solved] Deleted trash icon in dolphin, how to get it back?**  
<https://bbs.archlinux.org/viewtopic.php?pid=569313#p569313>  

**Where is the .Trash folder?**  
<https://askubuntu.com/questions/102099/where-is-the-trash-folder>  
