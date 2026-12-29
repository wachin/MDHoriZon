---
description: "Install VidCutter on UbuntuStudio 16.04 from its PPA, since common methods fail without gstreamer0.10-ffmpeg, and how to trim videos."
tags:
  - vidcutter
  - ubuntustudio
  - gstreamer
  - ppa
  - video editing
alternate: ES/VidCutter/20170101-instalar-vidcutter-en-ubuntustudio/ubuntustudio-1604
---
# How to install VidCutter on UbuntuStudio 16.04

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2017/01/como-instalar-vidcutter-en-ubuntustudio.html

---

![](images/image_001.webp)  

**SUMMARY:**  
I have seen several ways to install VidCutter on Ubuntu 16.04, but I use UbuntuStudio 16.04 and none of those ways works because it is missing gstreamer0.10-ffmpeg  

![](images/image_002.webp)  

So I looked for its PPA and there it does work. Everything at 100%  

**INSTRUCTIONS**  
Put these lines in the terminal one by one and run them. Follow the instructions  

    sudo add-apt-repository ppa:ozmartian/apps
    sudo add-apt-repository ppa:mc3man/gstffmpeg-keep
    sudo apt-get update
    sudo apt-get install vidcutter

**HOW IT WORKS**  
Just drag your video into the program, choose the start and end point with the controls  

**Note:** There is no conflict with the gstreamer0.10-ffmpeg PPA and other PPAs you may have because there is only that ffmpeg, there are no other packages in the [PPA](https://launchpad.net/~mc3man/+archive/ubuntu/gstffmpeg-keep/)  

**Note 2:** This program is cross-platform, there is also a version for Windows and MAC  

**Source:**  
<http://vidcutter.ozmartians.com/>  
