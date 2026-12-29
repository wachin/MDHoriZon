---
description: "A desktop card reader does not detect SD cards on Windows or Linux although it does read flash drives; dmesg output and a forum query are shown."
tags:
  - card reader
  - sd cards
  - dmesg
  - linux mint
alternate: ES/Varios/20240701-lector-tarjetas-sd/tarjeta-no-detectada
---
# SD Card Reader does not detect SD cards

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/07/lector-de-tarjetas-sd-card-reader-no.html

---

I bought a card reader for my desktop computer, but it does not work on this computer under either Windows or Linux; well, what it does read is a flash drive, at least:

![](images/image_001.webp)

I am looking for a solution. So far I have found the following:

Running this in a terminal:

sudo dmesg -T | tail -n15

I get the following:

![](images/image_002.webp)

maybe the problem is that it is not properly connected; I will have it checked

**Queries**

**SD Card Reader not detecting SD cards**  
<https://forums.linuxmint.com/viewtopic.php?t=384178>
