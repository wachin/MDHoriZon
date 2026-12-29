---
description: "Convert .av surveillance camera videos to .mp4 with FFmulticonverter on antiX, MX Linux, Debian or Ubuntu, copying the codecs without re-encoding."
tags:
  - ffmulticonverter
  - video conversion
  - mp4
  - av format
  - surveillance cameras
alternate: ES/FFmulticonverter/20210101-convertir-videos-av-a-mp4/rapido-con-ffmulticonverter
---
# Convert videos in .av format to .mp4 quickly with FFmulticonverter (antiX, MX Linux, Debian, Ubuntu, etc)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/01/convertir-av-a-mp4-con-ffmulticonverter.html

---

The following surveillance camera:

![](images/image_001.webp)

saves video files on an SD card as .av   

and part of the manual (which links to [www.yoosee.co](http://www.yoosee.co)):

![](images/image_002.webp)

and that .av format is a format I had never seen, and according to what I researched in the following post:  

**Opening .av ip camera video files in Linux - Newbie - Linux Tips**  
<https://linux-tips.com/t/opening-av-ip-camera-video-files-in-linux/777>

the ffmpeg program can convert them to .mp4 with the command:

    ffmpeg -i tuvideo.av -codec copy formatosalida.mp4

but to do this you must know how to use the terminal and you can only easily do one video at a time, but with FFmulticonverter you can convert a huge number of videos that you have (you save a great deal of time)

**CONVERT AV VIDEOS TO MP4 WITH FFMULTICONVERTER**

Install FFmulticonverter:

**How to install FFmulticonverter 1.8 on MX Linux 19, antiX 19 (based on Debian 10 Buster) - 32 and 64 bit**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/10/como-instalar-ffmulticonverter-18-en-mx.html>

**Install FFmulticonverter 1.7.2 on Ubuntu 16.04, 18.04, 19.04, Linux Mint, and Debian-based systems**  
<https://facilitarelsoftwarelibre.blogspot.com/2016/07/ffmulticonverter-172-en-ubuntu-1604.html>

**How to install FFmultconverter on Ubuntu 14.04 LTS**  
<https://facilitarelsoftwarelibre.blogspot.com/2014/11/como-instalar-ffmultconverter-en-ubuntu.html>

In the following image I show you a pendrive with many .av videos in the Nemo file manager:  

![](images/image_003.webp)

After you have installed FFmulticonverter, open the program and drag or load all the .av videos

![](images/image_004.webp)

Where:

  1. Add the videos
  2. Choose MP4 (or you can also choose some other video format)
  3. Set the video codec to "copy" (with copy the video will not be processed but only copied, and only the format will change, so it will not take long to convert them from .av to .mp4)  
  4. Set the audio codec to "copy"
  5. If you wish, look for a folder to save to (otherwise check "Save each file in the same folder as the original" on the left)

It should look like this:

![](images/image_005.webp)

and that's it, they will be converted in case you want to use them with VLC:

![](images/image_006.webp)

By the way, if you want to play .av videos without having to convert them, use MPV; see the following tutorial:  

**How to play .av videos on Linux with MPV (on Mint, Debian, Ubuntu, antiX, MX Linux, etc)**  
<https://facilitarelsoftwarelibre.blogspot.com/2021/01/reproducir-archivos-de-video-.av-en-linux.html>   

God bless you
