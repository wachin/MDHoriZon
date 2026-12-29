---
description: "How to install the Low Latency Kernel used by Ubuntu Studio on an Ubuntu-based distribution, with synaptic and the ubuntustudio packages."
tags:
  - low latency kernel
  - ubuntu
  - jack
  - synaptic
  - ubuntu studio
alternate: ES/Kernel/20240428-kernel-low-latency/instalar-en-ubuntu
---
# Installing the Low Latency Kernel on an Ubuntu-based Distro

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/05/instalando-el-kernel-low-latency-en-un-ubuntu-y-derivados.html

---

If you want to install JACK on an Ubuntu-based distribution other than UbuntuStudio (the reasons may be that you didn't like how UbuntuStudio is). For now I won't be able to put the following completely and I don't know if I'll be able to do it later, but I leave this information because in any of the Ubuntu-based distros the Low Latency Kernel is in the repositories, which is the same one Ubuntu Studio uses; for example I have chosen the focal one:

<https://packages.ubuntu.com/focal/linux-lowlatency>

![](images/image_001.webp)

you only have to search for those kernels in synaptic and install them; there are also some ubuntustudio packages with all the settings ready to install, they are called:

ubuntustudio-default-settings

ubuntustudio-lowlatency-settings

**Note:** Some may be missing from this list, but you can search on Google

you can search for them using the following search:

<https://packages.ubuntu.com/search?keywords=ubuntustudio>

### I would also like you to see the following post I made:

**How to install and use Jack Audio Connection Kit (JACK) + Ardour and its plugins with the Real-Time Kernels of Debian or AV Linux**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/10/instalar-realtime-kernel-en-mx-linux.html>

maybe something from there could help you understand what JACK is and how it works
