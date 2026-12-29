---
description: "How to join or combine MP4, MOV, AVI, MPG, MKV and mp3 videos with ffmpeg on Linux without re-encoding them, using the concat demuxer."
tags:
  - ffmpeg
  - join videos
  - command line
  - multimedia
alternate: ES/FFmpeg/20210928-unir-videos-con-ffmpeg/sin-recodificar-en-terminal
---
# Join / Combine MP4 videos (or another format such as MOV, AVI, MPG, MKV, mp3) with ffmpeg on Linux without re-encoding them (from the terminal) - How to

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/09/unir-combinar-videos-mp4-u-otro-formato.html

---

I want to join some videos on Linux with ffmpeg without re-encoding them (and sometimes other multimedia too), these are the steps (it can also be done on [Windows](https://washingtonindacochea.blogspot.com/2021/09/unir-combinar-videos-con-ffmpeg-en.html)).  

## REQUIREMENTS

- They must have been created by the same device (for example Camcorder, Camera, WebCam) or software ([FFmpeg](https://facilitarelsoftwarelibre.blogspot.com/2021/03/screencast-ffmpeg-follow-mouse-linux.html), Kdenlive, Shotcut, etc)
- Since this is from the terminal you have to be careful with the extensions, the exact name, whether it is uppercase or lowercase
- Have FFmpeg installed  

## Create a list of your videos to join

The following are some videos that I want to convert:  

/home/wachin/Vídeos/unir videos/HDV_0099.MP4  
/home/wachin/Vídeos/unir videos/HDV_0100.MP4  
/home/wachin/Vídeos/unir videos/HDV_0101.MP4  

Note that in this case the extension is MP4 with uppercase, because that is how the SAMSUNG HMX-F90 camcorder recorded them  

![](images/image_001.webp)

from a terminal you have to open the location where the videos to convert are:  

![](images/image_002.webp)

and there put the following command modified for the uppercase extension:  

    for f in *.MP4; do echo "file '$f'" >> milista.txt; done  

For a lowercase name as normally found in mp4 videos it would be:  

    for f in *.mp4; do echo "file '$f'" >> milista.txt; done

and put in the terminal as shown in the following image:  

![](images/image_003.webp)

there we have obtained the file:  

milista.txt  

which contains the following:  

file 'HDV_0099.MP4'  
file 'HDV_0100.MP4'  
file 'HDV_0101.MP4'  

![](images/image_004.webp)

now you only have to put right there in the terminal:  

    ffmpeg -f concat -safe 0 -i milista.txt -c copy output.mp4  

like this:  

![](images/image_005.webp)

and job done:  

![](images/image_006.webp)

## SUMMARY

**Combine MP4**  

Create list of multimedia files:  

    for f in *.MP4; do echo "file '$f'" >> milista.txt; done

Join list of multimedia files:  

    ffmpeg -f concat -safe 0 -i milista.txt -c copy output.mp4

**Note:** In the output the extension is already lowercase.  

**Combine mp4**  

As I explained above, some devices put uppercase on the MP4 extension

Create list of multimedia files:  

    for f in *.mp4; do echo "file '$f'" >> milista.txt; done

Join list of multimedia files:  

    ffmpeg -f concat -safe 0 -i milista.txt -c copy output.mp4

**Combine MOV**  

Create list of multimedia files:  

    for f in *.mov; do echo "file '$f'" >> milista.txt; done

Join list of multimedia files:  

    ffmpeg -f concat -safe 0 -i milista.txt -c copy output.mov

**Note:** In the output you cannot change the format (if you wanted to change the format that is different, it would be a conversion). And if the extension name were uppercase you would have to change that in the commands.  

**Combine AVI**  

Create list of multimedia files:  

    for f in *.avi; do echo "file '$f'" >> milista.txt; done

Join list of multimedia files:  

    ffmpeg -f concat -safe 0 -i milista.txt -c copy output.avi

**Note:** If the extension name were uppercase you would have to change that in the commands.  

**Combine MPEG-2**  

Create list of multimedia files:  

    for f in *.mpg; do echo "file '$f'" >> milista.txt; done

Join list of multimedia files:  

    ffmpeg -f concat -safe 0 -i milista.txt -c copy output.mpg

**Note:** If the extension name were uppercase you would have to change that in the commands.  

**Combine MKV**  

Create list of multimedia files:  

    for f in *.mkv; do echo "file '$f'" >> milista.txt; done

Join list of multimedia files:  

    ffmpeg -f concat -safe 0 -i milista.txt -c copy output.mkv

**Note:** If the extension name were uppercase you would have to change that in the commands.  

**Combine mp3**  

Create list of multimedia files:  

    for f in *.mp3; do echo "file '$f'" >> milista.txt; done

Join list of multimedia files:  

    ffmpeg -f concat -safe 0 -i milista.txt -c copy output.mp3

## TIP

You can use a notes block like xfce4-notes to have the two commands at hand there, for example:  

![](images/image_007.webp)

This program lets you have several of them available as tabs (called groups) inside:  

![](images/image_008.webp)

so one can have several texts or commands at hand.  

God bless you  

**BASED ON:  

Concatenating media files  
**<https://trac.ffmpeg.org/wiki/Concatenate>  
