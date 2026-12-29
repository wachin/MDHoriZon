---
description: "Tutorial on extracting or cutting part of a video with FFmpeg from the command line, with or without re-encoding, plus a practical example."
tags:
  - ffmpeg
  - video editing
  - command line
  - cut video
alternate: ES/FFmpeg/20160301-extraer-y-cortar-parte-de-un-video/linea-de-comandos
---
# Extract (cut) part of a video quickly using the command line

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2016/03/extraercortar-parte-de-un-video-usando.html

---

**SUMMARY:**  
If you need to cut a video without re-encoding (this cuts it quickly) or with re-encoding (this takes quite a while). Well, I made this tutorial because I needed to cut a video quickly; this is also very useful when the video is very large, for example one that weighs several megabytes. These are the steps:  

**YOU NEED:**

To know how to use the command line to navigate to where the video is.

**UNDERSTANDING:**

ffmpeg -i ["archivo de entrada.extension"] -ss [segundos de inicio] -t [segundos de fin] ["archivo de salida.extension"]

1.- Use FFmpeg to cut a video without re-encoding (in this example an mp4)

    ffmpeg -i "el nombre de su video.mp4" -ss 00:00:00 -t 00:00:00 -c copy "el nombre de su video salida.mp4"

2.- Use FFmpeg to cut a video with re-encoding

    ffmpeg -i "el nombre de su video.mp4" -ss 00:00:00 -t 00:00:00 -c copy "el nombre de su video salida.mp4"

**Note 1:** The quotes are so that you can copy the name of a video that, for example, you downloaded from YouTube and that has spaces in its name (if you do not use quotes, the command line will not recognise the video name) 

**Note 2:** You can use a video with a .mp4 extension as the input file and give the output file an .avi or another extension; ffmpeg will convert it

**EXAMPLE 1:**

I have a video file that I downloaded from YouTube with the name:

_Cómo eliminar ruido estático en grabaciones Audacity.mp4_  

I want to cut it quickly (without re-encoding) from time 2:01 until it ends.  

To see the duration of the video I use VLC; the video lasts 02:39 (this means minutes). I want to cut it so that it starts at 2:01 minutes and ends at 02:39. This is what I must type in the terminal (to be able to use it on the command line, I put it in quotes):

    ffmpeg -i "Cómo eliminar ruido estático en grabaciones Audacity.mp4" -ss 00:02:01 -t 00:02:39 -c copy "Cómo eliminar ruido estático en grabaciones Audacity OK.mp4"

**Note:** If the video has strange characters such as: #, $, &, delete them

Screenshot:

![](images/image_001.webp)

Adaptation of:

Extract part of a video with a one-line command - Ask Ubuntu

<https://askubuntu.com/questions/59383/extract-part-of-a-video-with-a-one-line-command/716634>
