---
description: "How to join several videos quickly with Avidemux without processing or re-encoding them, and how to install Avidemux on Windows, Linux and Flatpak."
tags:
  - avidemux
  - join videos
  - video editing
  - flatpak
alternate: ES/Avidemux/20181201-unir-videos-con-avidemux/evitar-procesarlos
---
# How to join videos quickly with Avidemux without processing or re-rendering them

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2018/12/como-unir-videos-rapidamente-con.html

---

**Update 20210909.-** I created this post because installing Avidemux or MP4Joiner lets you join videos without re-encoding them, but other dependencies get installed and libraries get updated, which in some very remote case could cause some instability in the system; however, I don't have to force myself to do this because I found the way to join videos with FFmpeg without having to re-encode them [here](https://facilitarelsoftwarelibre.blogspot.com/2021/09/unir-combinar-videos-mp4-u-otro-formato.html).  

Avidemux is a lightweight video editor, which also has the ability to join videos quickly without having to process them first (this is important because processing large videos can take 8 or more hours, and on low-capacity computers (mine is a Dell Inspiron 1750 laptop with an Intel Pentium processor, so it is very low-powered) it takes even longer and the computer gets very slow)  

## **INSTALLING AVIDEMUX**

This program is cross-platform; it can be installed on Windows, Mac and Linux  

**For Windows XP, 7, 10, or Mac OS X**  
Go to the following address and there are the installers:  

<https://www.fosshub.com/Avidemux.html>  

![](images/image_001.webp)  

**For Windows XP, 7, 10, the portable version**  
To download the portable version for Windows, go to:  

<https://portableapps.com/apps/music_video/avidemux-portable>  

**For Linux**  
Few Linux distributions have it in their repositories. The following are the instructions for Ubuntu:  

**How to install Avidemux 2.7 on Ubuntu 16.04, 18.04, 20.04**  
<https://facilitarelsoftwarelibre.blogspot.com/2017/11/como-instalar-avidemux-26-en-ubuntu.html>  

and for Debian-based Linux operating systems:  

**Install the deb-multimedia.org repository on MX Linux 19 and antiX 19 to install, for example: Avidemux, MP4Joiner, MP4Splitter, mp4tools**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/07/como-instalar-el-repisitorio-de.html>  

**From Flatpak**  
Avidemux on Flatpak is available to install on many types of Linux:  
<https://flathub.org/apps/details/org.avidemux.Avidemux>  
Follow the following installation of a program called [video editing](https://facilitarelsoftwarelibre.blogspot.com/2018/09/como-instalar-kdenlive-18081-en-ubuntu.html) (only the installation part), and also watch the video:  

**Requirements for joining without processing**  
The videos must be identical; comparison examples:  

**SAMSUNG HMX-F90 CAMCORDER** = They are not identical  
<https://www.samsung.com/us/support/owners/product/camcorder-hmx-f90-series>  

**SAMSUNG GALAXY J5** = They are identical  
<https://www.samsung.com/es/smartphones/galaxy-j5-j500fn/SM-J500FZWAPHE/>  

**How to join videos from devices that create them identically**  
If your device is like my SAMSUNG GALAXY J5 and creates identical videos, open one of those videos in Avidemux  

![](images/image_002.webp)If you need to cut any part out, you can do so (edit it).  

Then click on "**File/Append** " (that option only appears after you have loaded a video)  

![](images/image_003.webp)  

There, in **Video Output**, leave it as it is on "**Copy** " and in **Audio Output** leave it as it is on "**Copy** ", and if you want, in **Output Format** so that the output is MP4  

![](images/image_004.webp)  
set **MP4 Muxer**  

![](images/image_005.webp)  
and then  

![](images/image_006.webp)  

Save it somewhere with whatever name you want to give it:  

![](images/image_007.webp)  

**And for devices that don't create identical videos**  
If your device is like my SAMSUNG HMX-F90 camcorder, which doesn't create (or save, or record) identical videos, I upload them to YouTube and then download them with [Jdownloader](https://facilitarelsoftwarelibre.blogspot.com/2016/07/como-instalar-jdownloader-en-linux.html), and there I follow the procedure above.  

**Videos needed to understand more:**  

**How to join videos quickly with Avidemux without processing or re-rendering them**  

[Watch the video on YouTube](https://www.youtube.com/watch?v=GTxqiTzeRP8)

**Joining several videos with Avidemux without processing them beforehand**  

[Watch the video on YouTube](https://www.youtube.com/watch?v=a9OhqesVYsE)

**Compression example**  
I filmed a 33-minute video on my phone:  

![](images/image_008.webp)  

and as you can see in the image, it is 2.8GB  

The same video, uploaded to YouTube from another phone (which I left at home for a day and a half) and then downloaded with Jdownloader, is:  

![](images/image_009.webp)  

it is 625.42MB, which is very little compared with the original. This video will be easy to upload to Facebook, since it only allows uploading videos under 1GB. That is, I save myself from processing the video on my poor laptop, which gets very hot and I'm afraid it might break from so much video (there are computers that were indeed made for such purposes, but mine was not).  

God bless you  
