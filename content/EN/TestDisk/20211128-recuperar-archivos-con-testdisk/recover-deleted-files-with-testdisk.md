---
description: "Recover deleted files from a micro SD, pendrive and external hard drive with testdisk and photorec on Linux, including a failed recovery case."
tags:
  - testdisk
  - photorec
  - data recovery
  - micro sd
alternate: ES/TestDisk/20211128-recuperar-archivos-con-testdisk/micro-sd-pendrive-disco
---
# How to recover deleted files (images, audio, videos, documents, etc.) from a micro SD, Pendrive, External Hard Drive (partitions) with testdisk on Linux

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/11/como-recuperar-datos-archivos-imagenes.html

---

I accidentally deleted everything I had on my micro SD where I had many files of my own; the steps to follow to recover the files are:

**Video**

[Watch video on YouTube](https://www.youtube.com/watch?v=KqOAwp_jbNA)

In case the audio is not synchronized with the video, click here: 

**How to recover deleted files from a micro SD, Pendrive, External Hard Drive with testdisk on Linux**  
<https://youtu.be/KqOAwp_jbNA>   

## TESTDISK

To recover the deleted files from the deleted partition we will install the following program (if it is already installed on your Linux skip this step):  

    sudo apt-get install testdisk

And to perform the recovery we will now put in the terminal:  

    sudo testdisk

after following the steps you have to put:  

    sudo photorec

I have made a video to better understand all this

and one of the most important parts is that, being in a terminal located where the created file is, you have to put it like this:

    sudo photorec image.dd

![](images/image_001.webp)

and follow the procedure  

**REFERENCE**  

**partitioning - Can I recover my data after deleting the partition? - Ask Ubuntu**  

<https://askubuntu.com/questions/236038/can-i-recover-my-data-after-deleting-the-partition>   
<https://askubuntu.com/a/236058/145772>

![](images/image_002.webp)

## ANOTHER RECOVERY ATTEMPT CASE THAT DID NOT WORK  

The following was something that happened accidentally, since it was not only the pendrive being formatted, but a Linux being installed and then updated, and at that point nothing could be done to recover the content, but even so these are the steps I followed to try to recover the files from the:

Pendrive SanDisk 16GB

First you have to put the pendrive that we accidentally erased into the computer and create a folder to recover everything; I created it like this:  

![](images/image_003.webp)

open a terminal there:

![](images/image_004.webp)

put the command:

    sudo testdisk

and there:

![](images/image_005.webp)

then

![](images/image_006.webp)

the available drives are shown:

![](images/image_007.webp)

choose the correct one:

![](images/image_008.webp)

then put the type:

![](images/image_009.webp)

press Enter, and then on the default option "Analize" press Enter

![](images/image_010.webp)

then

![](images/image_011.webp)

then:

![](images/image_012.webp)

then

![](images/image_013.webp)

and process started:

![](images/image_014.webp)

a message appears:

![](images/image_015.webp)

but the following appears, that the following partitions cannot be recovered:

![](images/image_016.webp)

I press Enter to continue:

![](images/image_017.webp)

and then:

![](images/image_018.webp)

but in this case, when checking the folder there was nothing created:

![](images/image_019.webp)

In this case it did not work  

God bless you  
