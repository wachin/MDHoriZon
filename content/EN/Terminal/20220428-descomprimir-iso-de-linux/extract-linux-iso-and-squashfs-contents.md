---
description: "How to decompress a Linux ISO, mount its Squashfs file with mount and copy its contents from the terminal."
tags:
  - iso
  - squashfs
  - terminal
  - linux
alternate: ES/Terminal/20220428-descomprimir-iso-de-linux/extraer-contenido-squashfs
---
# How to decompress Linux Operating System ISOs and extract the content of the Squashfs file

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2022/04/como-descomprimir-iso-y-el-contenido-del-archivo-squashfs.html

---

When you have downloaded some ISO of some Linux Operating System, for example AV Linux, decompress the ISO with right click:

![](images/image_001.webp)

Then copy the entire path and the name of the squashfs file; in this example the path is:  

/media/wachin/homeMX/Dev/AVL-MXE-2021.05.22-xfce4-openbox-i386/antiX/

and the file name is:  

linuxfs  

here I put a screenshot for easy understanding (this entering the folders):

![](images/image_002.webp)

and joined together they are:  

/media/wachin/homeMX/Dev/AVL-MXE-2021.05.22-xfce4-openbox-i386/antiX/linuxfs  

Now you have to mount the squashfs file from the terminal with the following command:  

    sudo mount -t squashfs ruta-y-nombre/donde/esta/el-archivo-squashfs /mnt

where you have to replace it with the values we have, so in this example it will look like this:  

    sudo mount -t squashfs /media/wachin/homeMX/Dev/AVL-MXE-2021.05.22-xfce4-openbox-i386/antiX/linuxfs /mnt

![](images/image_003.webp)  

when pressing Enter you have to enter the password. 

Now enter the directory we have mounted, like this (that screenshot is in Thunar with the List View):

![](images/image_004.webp)

there is the whole structure of the Linux ISO (the following image is with the icon view):

![](images/image_005.webp)

if you want any file from there you can copy it or copy some folder. But there are folders that cannot be copied, the ones that are shortcuts.  

**BASED ON:**  

Extract A Squashfs To An Existing Directory  
<https://askubuntu.com/a/437883/145772>  

It is missing taking into account the option:  

Unmount the squashfs FILE.SQUASHFS :  

sudo umount /mnt  

that is to unmount, but to not get more tangled up simply restart the computer.  

God bless you  
