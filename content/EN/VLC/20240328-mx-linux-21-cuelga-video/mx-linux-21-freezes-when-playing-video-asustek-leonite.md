---
description: "Fix MX Linux 21 freezes when playing video on an ASUSTek LEONITE board by switching VLC's video output to X11 (XCB)."
tags:
  - mx linux 21
  - vlc
  - crashes
  - video output
  - x11
alternate: ES/VLC/20240328-mx-linux-21-cuelga-video/placa-asustek-leonite
---
# MX Linux 21 freezes (fails, crashes) when playing video on a computer with an ASUSTek Computer INC. LEONITE motherboard Version: 5.00 Serial Number: MS1C6CS29109829

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/04/mx-linux-21-se-cuelga-falla-hace-crash-al-reproducir-video.html

---

I am using MX Linux 21 on a desktop computer that I built with the motherboard my cousin Paco gave me. To see its information, which you can find by putting in a terminal:

    sudo dmidecode -t 2

and it gives me:

![](images/image_001.webp)

from which I know it is an:

ASUSTek Computer INC. LEONITE Version: 5.00 Serial Number: MS1C6CS29109829

**Note**: This computer is very old

Well, when I want to play a video the computer freezes, it crashes

I have tried the following players:

- VLC
- QMPlayer2
- Haruna
- Dragon Player

and the same thing happens with all of them, the computer freezes

And searching for the solution on Ask Ubuntu I found it:

![](images/image_002.webp)

**Videos app makes the system crash after trying to play a video - Ubuntu 22.04**  
<https://askubuntu.com/a/1458522/145772>

so what I have to do is this:

Go to Tools > Preferences > Video

![](images/image_003.webp)

and select in:

Output: X11 video output (XCB)

![](images/image_004.webp).png)

and Save

and now open a video with VLC and it no longer freezes but plays properly

**Note:** I have uninstalled the other video players

God bless you
