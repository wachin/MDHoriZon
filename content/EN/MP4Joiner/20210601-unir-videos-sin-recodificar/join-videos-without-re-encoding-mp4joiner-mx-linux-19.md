---
description: "Join video files without re-encoding them with MP4Joiner on MX Linux 19, after installing the deb-multimedia.org repository."
tags:
  - mp4joiner
  - join videos
  - mx linux 19
  - deb-multimedia
  - ffmpeg
alternate: ES/MP4Joiner/20210601-unir-videos-sin-recodificar/mp4joiner-en-mx-19
---
# How to join video files without re-encoding them with MP4Joiner on MX Linux 19

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/06/unir-videos-con-mp4joiner-en-mxlinux.html

---

**Update 20210909.-** I created this post because installing Avidemux or MP4Joiner lets you join videos without re-encoding them, but other dependencies get installed and libraries get updated, which in some very remote case could cause some instability in the system; however, I don't have to force myself to do this because I found the way to join videos with FFmpeg without having to re-encode them [here](https://facilitarelsoftwarelibre.blogspot.com/2021/09/unir-combinar-videos-mp4-u-otro-formato.html).

To install MP4Joiner on MX Linux

Follow these instructions:

**Install the deb-multimedia.org repository on MX Linux 19 to install e.g.: Avidemux, MP4Joiner, MP4Splitter, mp4tools**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/07/como-instalar-el-repisitorio-de.html>

**Note:** I don't know if it can be installed this way on antiX or on another operating system based on Debian 10 Buster.

**Note 2:** MP4Joiner is also available for Windows and MAC at: <https://www.mp4joiner.org/>   

## Joining the videos with MP4Joiner

Open MP4Joiner from the terminal by typing:

    mp4joiner

and in the window add with the + the videos that you are going to join, which must be of the same size:   

and select them with Shift:

[![](images/image_001.webp)  

now click on Join:

![](images/image_002.webp)

if you wish, give it a name:

![](images/image_003.webp)

To clear the added videos:  

![](images/image_004.webp)

God bless you  
