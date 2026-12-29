---
description: "Fix for the Not authorized to perform operation (udisks-error-quark, 4) error from gnome-disk-utility when mounting an NTFS partition."
tags:
  - ntfs
  - gnome-disk-utility
  - udisks
  - policykit
  - antix
alternate: ES/Linux-junto-a-Windows/20200301-error-udisks-al-montar-ntfs/gnome-disk-utility
---
# Solution: I cannot access (mount the file system) an NTFS partition. gnome-disk-utility (Disks) says: "Not authorized to perform operation (udisks-error-quark, 4)"

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/03/no-puedo-acceder-a-una-particion-ntfs.html

---

If when trying to access a Disk or an NTFS partition by opening it with Disks  

Disks is installed like this:  

    sudo apt install gnome-disk-utility

you get in the terminal:  

![](images/image_001.webp)  

it is because you are using in antiX, MX Linux or some Ubuntu or Ubuntu flavour some x11 window manager such as fluxbox, openbox, iceWM and others. To solve this problem:  

**INSTRUCTIONS**  
Put in the terminal:  

    sudo apt install policykit-1-gnome

This package is in Debian-based Linux Operating Systems such as MX Linux, and also in Ubuntu; you can verify it at:

<https://packages.debian.org/policykit-1-gnome>

<https://packages.ubuntu.com/policykit-1-gnome>  

then put in the terminal:  

    /usr/lib/policykit-1-gnome/polkit-gnome-authentication-agent-1

here I put an image of how it looks:  

![](images/image_002.webp)  

and close Disks if you had it open and open it again and continue with what you were doing and you will see that at some point a window will appear asking you for your password:  

![](images/image_003.webp)  

enter it and it works

Then you must add this line:

/usr/lib/policykit-1-gnome/polkit-gnome-authentication-agent-1

to the programs that are launched at system startup, in each Window Manager or Desktop Manager it is different, for example: Fluxbox, JWM, OpenBox, iceWM, etc., so you should look up how to do it

I also recommend the following post:

**You cannot mount an NTFS or exFAT partition from Windows in antiX, or if you use iceWM, fluxbox, openbox and other x11 window managers on Ubuntu and based on it**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/09/no-se-puede-montar-particion-exfat-o-ntfs-en-ubuntu-debian-o-bsados.html>  
