---
description: "Fix the Dolphin failure on 32-bit Debian 12 that prevents mounting an Android phone over USB: the wrong kiod5 path in the kio service."
tags:
  - dolphin
  - debian 12
  - android
  - usb
  - kde
alternate: ES/Dolphin/20240628-dolphin-no-accede-android/conexion-usb-debian-12
---
# Dolphin File Manager on 32-bit Debian 12 (e.g. MX Linux 23, etc.) does not mount / has no access / cannot access / the phone / Android device via USB cable

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/07/dolphin-administrador-de-archivos-no-monta-el-telefono-android-en-debian-12-de-32-bit.html

---

As of July 22, 2024 I have installed the 32-bit [Debian 12 NetInstall CD](https://www.debian.org/CD/netinst/) and inside it I have installed the Dolphin file manager according to [my tutorial](https://facilitarelsoftwarelibre.blogspot.com/2019/11/instalar-correctamente-dolphin-en-entornos-no-kde.html) and I have a [Redmi Note 11](https://www.mi.com/global/product/redmi-note-11/) phone and when I connect it to the computer it does not mount, it appears like this:

![](images/image_001.webp)  

this is the solution for this case and other 32-bit Debian 12 Operating Systems in which you want to use Dolphin and cannot access the Phone through the USB Cable 

**Note**: They may later send an update with the fix and this tutorial may no longer be necessary.

I found the solution by searching in English and I found this post:

**KDE not mounting Android Phone**  
<https://forums.raspberrypi.com/viewtopic.php?t=359400>

and there it says that there is a file that points to the wrong place; in a terminal put this to open the file:

kate /usr/share/dbus-1/services/org.kde.kmtpd5.service

next I show you what the error is:

![](images/image_002.webp)

as I indicate to you, in Debian 12 that path is wrong:

/usr/lib/x86_64-linux-gnu/libexec/kf5/kiod5

since it does not exist in the 32-bit operating system

the correct path is:

/usr/lib/i386-linux-gnu/libexec/kf5/kiod5

which leads to the file:

kiod5

![](images/image_003.webp)

so we must fix that; let's use nano; from the terminal, put:

    sudo nano /usr/share/dbus-1/services/org.kde.kmtpd5.service

it will ask you:

![](images/image_004.webp)

and write:

s

and it appears like this:

![](images/image_005.webp)

with the keyboard arrows position yourself to the right of the text:

kiod5

and with the "Backspace" key delete that whole line to the left, it should look like this:

![](images/image_006.webp)  

and copy the line:  

i386-linux-gnu/libexec/kf5/kiod5

and paste it there with right click, it should look like this:

![](images/image_007.webp)

**SAVE CHANGES**.- Nano abbreviates CTRL with ^, so CTRL + O is equal to:

^O

and in nano it appears like this:

^O Save

to indicate that it is the command to write.

**Note:** It is important to point out that it is the letter "o", not "zero" or "0"

To save press:

CTRL + O

and a message appears saying:

![](images/image_008.webp)

press Enter:

![](images/image_009.webp)

to write to the file:

org.kde.kmtpd5.service

**How to exit nano.-** Press CTRL + X (Note: If you are writing something and have pressed CTRL + O, the CTRL + X option will not be available until you press ENTER)

and that's it. Restart the Operating System

and upon entering, now I can access my Redmi Note 11 Android phone from Dolphin:

![](images/image_010.webp)

God bless you  
