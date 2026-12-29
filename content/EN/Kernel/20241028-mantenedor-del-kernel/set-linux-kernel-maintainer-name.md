---
description: "How to set the name of the Linux kernel maintainer by editing the control file in the debian folder so it appears in Synaptic."
tags:
  - linux kernel
  - maintainer
  - debian
  - synaptic
  - packages
alternate: ES/Kernel/20241028-mantenedor-del-kernel/como-poner-nombre
---
# One way to set the name of the Linux kernel maintainer

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/03/ponga-su-nombre-de-mantenedor-en-el-kernel.html

---

In some Linux kernels the debian folder is available and there you can edit the maintainer's name; to do so, go into the debian folder (but if the debian folder does not appear, skip this step)

![](images/image_001.webp)

there is a file called control, open it:

![](images/image_002.webp)

for me it looks like this:

![](images/image_003.webp)

this is so that in Synaptic, when you check one of the packages, your name and email will appear there. Save the file and close it. But if you do not want to put your name, you can put the developer's or the distribution's name  
