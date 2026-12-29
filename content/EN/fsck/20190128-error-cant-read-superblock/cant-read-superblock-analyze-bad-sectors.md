---
description: "How to check a flash drive or hard drive with bad sectors using fsck when mounting a partition fails with the can't read superblock error."
tags:
  - fsck
  - bad sectors
  - partitions
  - hard drive
  - can't read superblock
alternate: ES/fsck/20190128-error-cant-read-superblock/analizar-sectores-defectuosos
---
# I can't mount a partition: “can't read superblock” error message - How to analyze a flash drive or hard drive, bad sectors

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2018/11/no-puedo-montar-una-particion-cant-read.html

---

[Watch the video on YouTube](https://www.youtube.com/watch?v=RcXW3udj8Ew)

If at some point you can no longer install Windows or Linux on your computer, you cannot access a partition, it could be due to some error with the partitions, or it could be that sectors have been damaged  

This tutorial can also be useful for the error message:  

“can't read superblock” error message  

In addition, this tutorial can also be used to analyze a flash drive or external hard drive   

The following commands must be put on a flash drive to access them from a Live DVD:  

    **sudo -i
    fdisk -l

    To find the name of a partition as long as it has a label:

    cfdisk /dev/nnn

    To repair a partition:

    fsck -y /dev/nnnn**

in my case I used Xubuntu:  

<https://xubuntu.org/download/>  

**Note:** If from your Linux you can boot into your operating system, there is no need to use a Live DVD  

Greetings to Juan Salazar for helping to find this solution

**REFERENCES:**  

hard drive - Can't mount an IDE HDD - "can't read superblock" error message - Ask Ubuntu  
<https://askubuntu.com/questions/539880/cant-mount-an-ide-hdd-cant-read-superblock-error-message>  

9 commands to check hard disk partitions and disk space on Linux – BinaryTides  
<https://www.binarytides.com/linux-command-check-disk-partitions/>  

Check and repair file systems with fsck - ochobitshacenunbyte  
<https://www.ochobitshacenunbyte.com/2015/04/29/comprobar-reparar-sistemas-archivos-fsck/>
