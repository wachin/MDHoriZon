---
description: "Idea for a desktop recorder with FFmpeg based on ffmpegui, with pause, x11grab commands, rectangle recording and joining videos."
tags:
  - ffmpeg
  - ffmpegui
  - screencast
  - screen recorder
  - linux
alternate: ES/FFmpeg/20221128-grabador-de-escritorio-ffmpeg/basado-en-ffmpegui
---
# Idea of creating a desktop recorder program with FFmpeg based on FFMPEGUI

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2022/04/idea-de-crear-un-programa-grabador-de-escritorio-con-FFmpeg-con-pausa.html

---

**Update**.- I have come up with an idea to make it work through a terminal using some scripts; see the progress at the following address: <https://github.com/wachin/ffmpeg-screencast>   

It is possible to record the desktop in a terminal with FFmpeg, but it is not possible to have the pause option; only with Ctrl + C is it possible to stop the video, but this creates a video (then several videos when repeating this) and to resume it is necessary to start the recording again and then use other commands to join the video files. Because of this, I have been tirelessly searching the Web on Github, Gitlab, fling.com, Google, looking for someone who has made a GUI program to use FFmpeg on Linux to do Screencast and be able to Pause, and I found a GUI written in Go (<https://golang.org/>) called **ffmpegui**:   

[https://github.com/raviraa/ffmpegui/](https://github.com/raviraa/ffmpegui/)

![](images/image_001.webp)

there is an explanation there:  

![](images/image_002.webp)

### THE PAUSE OPTION FOR FFMPEG

The main idea of this program is to join all the video files in the Stop option button:  

![](images/image_003.webp)

but the developer wrote it on a MAC OS X and I can't run it on Linux, but the developer said it has support for Linux, but I don't know how.  

#### **XvidCap abandoned**

I started looking for this idea because I know the xvidcap application, which can be configured to record a rectangle + follow the mouse, and it is possible to move inside the box and have **Pause**, but the application has been abandoned  

XvidCap is available at:

[https://sourceforge.net/projects/xvidcap/files/xvidcap/1.1.7/](https://sourceforge.net/projects/xvidcap/files/xvidcap/1.1.7/)  

I tested it on MX Linux 19.3 x386 with the following version:  

xvidcap 1.1.7jaunty i386.deb

and to launch it:

    padsp xvidcap --audio yes --audio_bits 128 --cap_geometry 854x480[+200+200] --fps 30 --quality 100 --file "Su video.mpg"

here is a video:

[Watch video on YouTube](https://www.youtube.com/watch?v=xdwDrO1IEGM)

but the program records very poor quality video, and the audio sounds very bad when you move around the little window, and it is not possible to use it to make great video tutorials (with FFmpeg it is possible)  

I know there are other applications such as: SimpleScreenRecorder, Vokoscreen-NG, etc. but none is like XvidCap (but FFmpeg is great — if only it had pause —)  

I am not a developer, but I tried to read the code and I discovered that the commands the developer used are for ffmpeg on MAC OS X, so I think the solution is to change those commands to the commands for ffmpeg on Linux  

#### **DEPENDENCES FOR FFMPEGUI**  

It is necessary to install some dependencies for Ubuntu or Debian:

    sudo apt-get install libgtk-3-dev golang ffmpeg

#### **INSTALL ui**

It is also necessary to install ui ([https://github.com/andlabs/ui](https://github.com/andlabs/ui)); enter in the terminal:

    go get github.com/andlabs/ui/...

![Installing ui.png](https://mail.google.com/mail/u/0?ui=2&ik=bfd6dbfda1&attid=0.2&permmsgid=msg-a:r6935709630283649505&th=178c907a379fbca3&view=fimg&fur=ip&sz=s0-l75-ft&attbid=ANGjdJ_CdFg8Nmv9GGz1q-GS4FGndqxDMJ8FSyPEf0P4f3nSItOSb5odXhkayGXAD_ve6XN6ny5nZ-GkqfJPcdKKIDn21aulru3YIv-pPM6HuaNnGZDmy85vOFHDNOM&disp=emb&realattid=ii_knfe87sq1)

then:  

#### **INSTALL ffmpegui**

Now enter:

    go get github.com/raviraa/ffmpegui/...

and it will be installed  

**RUN**  

To launch the program, enter there or in any terminal instance:

    $HOME/go/bin/ffmpegui

![ffmpegui windown that appear only one second.png](https://mail.google.com/mail/u/0?ui=2&ik=bfd6dbfda1&attid=0.3&permmsgid=msg-a:r6935709630283649505&th=178c907a379fbca3&view=fimg&fur=ip&sz=s0-l75-ft&attbid=ANGjdJ_NomB5DtqT2xdr3wo9u9N92-CXqdf99S218JpTbtWdgU1XwHAYT1qYU-FNVb1G0ZKQUNNlcIdu1qDqzYnzsWtkmhDwlLd_AhFLrkBcrAL6AFzCUSNS6JNCsH4&disp=emb&realattid=ii_knfeax2i2)

#### **ERROR MESSAGE**

An error appears that says:

> INFO: 20:02:45 mainui.go:83: Starting in GUI mode  
> panic: OS not supported

then the instructions should be changed for:  

MAC OS X ffmpeg option:

**FFmpeg Devices Documentation - avfoundation**  
[https://ffmpeg.org/ffmpeg-devices.html#avfoundation](https://ffmpeg.org/ffmpeg-devices.html#avfoundation)

for  

**FFmpeg Devices Documentation x11grab**  
[https://ffmpeg.org/ffmpeg-devices.html#x11grab](https://ffmpeg.org/ffmpeg-devices.html#x11grab)

but I don't know how to do that  

#### **To edit the program**  

This program is installed in:

/home/youruser/go/src/[github.com/raviraa/ffmpegui/](http://github.com/raviraa/ffmpegui/)

![go path where is installed ffmpegui.png](https://mail.google.com/mail/u/0?ui=2&ik=bfd6dbfda1&attid=0.4&permmsgid=msg-a:r6935709630283649505&th=178c907a379fbca3&view=fimg&fur=ip&sz=s0-l75-ft&attbid=ANGjdJ97y_mVeZUFRCTLcrVNRnF-LE7wu7TkMomYbSWm45OEbgvOibY-btzPicQUuJbgAoRiBNR9xf5y8JsRPcOZgGwP9nhLoR0NheFClI5i4fHHooh5XQWZyuKG-eU&disp=emb&realattid=ii_knfecc2t3)

there you can edit it  

#### Asking the developer for help  

I wrote to him but there is no contact information at:

<https://github.com/raviraa>

At this moment I am trying to use ffmpeg from the terminal to make a screencast, but without pause; I only stop with Ctrl + C and then I have to join the videos into one.  

A post on my blog with the FFmpeg terminal commands:

**[Screencast] Record the screen with FFmpeg + follow cursor + show cursor + record a 480p rectangle**  
[https://facilitarelsoftwarelibre.blogspot.com/2021/03/screencast-ffmpeg-follow-mouse-linux.html](https://facilitarelsoftwarelibre.blogspot.com/2021/03/screencast-ffmpeg-follow-mouse-linux.html)

Example:

## RECORD A 480p RECTANGLE + FOLLOW THE MOUSE (MOVE THE EDGE AT 50px) for computers with low processor resources  

If you have a computer with low resources, use the following command to record in an 854x480 pixel rectangle + follow the mouse; the rectangle will only move following the mouse when the pointer reaches within 50 pixels of the edge inside the box  

Enter in the terminal:   

    ffmpeg -follow_mouse 50 -show_region 1 -video_size 854x480 -f 30 -f x11grab -i :0.0  \  
           -f alsa -ac 2 -i default  \  
           -c:v libx264rgb -crf 0 -preset ultrafast \  
           "$HOME/Rec-$(date '+%Y-%m-%d_%H.%M.%S').mp4" 

This feature only works correctly on Linux Operating Systems with **FFmpeg 4**, for example Ubuntu 20.04 Focal which has FFmpeg version 4.2.4 (<https://packages.ubuntu.com/focal/ffmpeg>), or Debian 11 bullseye which has FFmpeg 4.3.2 (<https://packages.debian.org/bullseye/ffmpeg>), or you compile one of FFmpeg's version 4 releases from source code yourself; at the end I leave the instructions for that

I made a video:  

[Watch video on YouTube](https://www.youtube.com/watch?v=B-2KpkbMazY)

#### Commands to join the videos

For the moment it is possible to join the videos with this:  

First create a list of all the files to convert   

    for f in *.mp4; do echo "file '$f'" >> milista.txt; done

then join all the videos in the list into a single one:  

    ffmpeg -f concat -safe 0 -i milista.txt -c copy output.mp4

maybe you can help make this idea work  

or you create a GUI in some other way  

if you do, please write to me at: wachin.id@gmail.com  

God bless you

I made a version in English:

**Idea of creating a desktop recorded program using FFmpeg with Pause option**  
<https://facilitatingfreesoftware.blogspot.com/2022/04/idea-of-creating-desktop-recorded.html>  
