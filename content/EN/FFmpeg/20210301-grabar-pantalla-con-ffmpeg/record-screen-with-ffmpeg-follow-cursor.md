---
description: "Tutorial on recording the screen with FFmpeg 4.2 inside a 480p rectangle that follows the cursor, with ALSA or JACK audio and the Tilda terminal."
tags:
  - ffmpeg
  - screen recording
  - screencast
  - jack
  - tilda
alternate: ES/FFmpeg/20210301-grabar-pantalla-con-ffmpeg/seguir-y-mostrar-cursor
---
# [Screencast] Record the screen with FFmpeg 4.2 + follow cursor + show cursor + record a 480p rectangle

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/03/screencast-ffmpeg-follow-mouse-linux.html

---

It is possible to use FFmpeg (from the terminal) from version 4.2 onward to record the screen inside a rectangle (of a size smaller than the screen) and also for the recording to move the rectangle wherever you want to go, even for the cursor to move inside the rectangle so you can explain whatever you wish in full detail; the only thing is that with FFmpeg you cannot pause, but you can stop the video with Ctrl + C and a video file will be created, and by repeating this process several videos will be created which you can later join with some program or with FFmpeg itself, and [I have had an idea](https://facilitarelsoftwarelibre.blogspot.com/2022/04/idea-de-crear-un-programa-grabador-de-escritorio-con-FFmpeg-con-pausa.html) about there being a program that can do that, and this idea that I have had I have made it a reality in a program (so to speak), already available at:

**ffmpeg-screencast**  
<https://github.com/wachin/ffmpeg-screencast>

![](images/image_001.webp)

and working like this:

![](images/image_002.webp)

Well, let's continue with the instructions to use it from the terminal:  

## Linux Operating Systems with FFmpeg 4.2  

The following already have 4.2 onward:  

**Ubuntu 20.04**  
Also for Linux operating systems based on it, such as Linux Mint like [Ulyana](https://linuxmint.com/download_all.php) onward. You can check the packages at:  

<https://packages.ubuntu.com/ffmpeg>

**Debian 11 Bulleye**  
And for Linux operating systems such as [MX Linux 21](https://mxlinux.org/) (as of this date 20210909 in [Beta 2](https://sourceforge.net/projects/mx-linux/files/Testing/)), [antiX 21](https://antixlinux.com/)(as of this date 20210909 in [Beta 2](https://sourceforge.net/projects/antix-linux/files/Testing/)) and for others based on Debian 11. You can check the packages at:  

<https://packages.debian.org/ffmpeg>  

**Note:** At the end I leave some instructions on how to compile FFmpeg 4.2.4 on MX Linux 19 (based on Debian 10 Buster), and another link to install on Ubuntu 18.04 and those based on it from a PPA.  

## What is 480p resolution?

A 480p resolution means:  

854x480 pixels

which will look good on YouTube when uploading the video there:

**Video resolutions and aspect ratios - Computer - YouTube Help**  
[https://support.google.com/youtube/answer/6375112?co=GENIE.Platform%3DDesktop&hl=es  

![](images/image_003.webp)

## REQUIREMENTS

For Ubuntu and its flavors, and Debian-based systems:   

    sudo apt install ffmpeg  

This feature only works correctly on Linux operating systems with **FFmpeg 4**, for example Ubuntu 20.04 Focal which has FFmpeg 4.2.4 (<https://packages.ubuntu.com/focal/ffmpeg>), or Debian 11 bullseye which has FFmpeg 4.3.2 (<https://packages.debian.org/bullseye/ffmpeg>), that or that you compile one of the FFmpeg 4 versions yourself from source; at the end I leave the instructions for that  

## RECORD A 480p RECTANGLE + FOLLOW THE MOUSE (FIXED IN THE CENTER)  

### Instructions to follow the cursor in the middle of the box  

Type in the terminal:   

    ffmpeg -follow_mouse centered -show_region 1 -video_size 854x480 -r 60 -f x11grab -i :0.0 \  
           -f alsa -ac 2 -i default \  
           -c:v libx264 -qp 0 -preset ultrafast \  
           "$HOME/Rec-$(date '+%Y-%m-%d_%H.%M.%S').mp4"   

**Note:** To record the screen in a rectangle with the cursor fixed in the middle you can use any version of FFmpeg

## RECORD A 480p RECTANGLE + FOLLOW THE MOUSE (MOVE EDGE AT 100px)

The following are instructions to record in an 854x480 pixel rectangle + follow the mouse to explain in more detail the places on the screen where we are moving, and the rectangle will only move following the mouse when the pointer gets within 100 pixels of the edge inside the box

Type in the terminal: 

    ffmpeg -follow_mouse 100 -show_region 1 -video_size 854x480 -r 60 -f x11grab -i :0.0 \  
           -f alsa -ac 2 -i default \  
           -c:v libx264 -qp 0 -preset ultrafast \  
           "$HOME/Rec-$(date '+%Y-%m-%d_%H.%M.%S').mp4"  

## RECORD A 480p RECTANGLE + FOLLOW THE MOUSE (MOVE EDGE AT 50px)

The following are instructions to record in an 854x480 pixel rectangle + follow the mouse, and the rectangle will only move following the mouse when the pointer gets within 100 pixels of the edge inside the box  

Type in the terminal: 

    ffmpeg -follow_mouse 50 -show_region 1 -video_size 854x480 -r 60 -f x11grab -i :0.0 \  
           -f alsa -ac 2 -i default \  
           -c:v libx264 -qp 0 -preset ultrafast \  
           "$HOME/Rec-$(date '+%Y-%m-%d_%H.%M.%S').mp4"  

I give this example so you can understand how to change that value and set the one you want.  

## RECORD A 480p RECTANGLE + FOLLOW THE MOUSE (MOVE EDGE AT 50px) for computers with low processor resources  

If you have a low-resource computer use the following command to record in an 854x480 pixel rectangle + follow the mouse, and the rectangle will only move following the mouse when the pointer gets within 50 pixels of the edge inside the box  

Type in the terminal:   

    ffmpeg -follow_mouse 50 -show_region 1 -video_size 854x480 -f 30 -f x11grab -i :0.0  \  
           -f alsa -ac 2 -i default  \  
           -c:v libx264rgb -crf 0 -preset ultrafast \  
           "$HOME/Rec-$(date '+%Y-%m-%d_%H.%M.%S').mp4" 

**Note:** The videos created with this last command I have only been able to join with MP4Joiner.  

**Codec consulted** at:

**Capture/Desktop – FFmpeg**  
Lossless Recording  
<https://trac.ffmpeg.org/wiki/Capture/Desktop>

Watch the **Video**:  

[Watch the video on YouTube](https://www.youtube.com/watch?v=RhD-qDKZcuI)

Here I explain that this feature works well on Ubuntu 20.04 which has FFmpeg 4.2.4, but it does not work well on antiX 19.3 which has FFmpeg 4.1.5 (the cursor escapes the box)  

## RECORD A 480p RECTANGLE + FOLLOW THE MOUSE (MOVE EDGE AT 100px) in JACK  

If you use JACK on UbuntuStudio or AV Linux this is the solution to be able to screencast with FFmpeg. The following are instructions to record in an 854x480 pixel rectangle + follow the mouse to explain in more detail the places on the screen where we are moving, and the rectangle will only move following the mouse when the pointer gets within 100 pixels of the edge inside the box

Type in the terminal (when you are using JACK): 

    ffmpeg -follow_mouse 100 -show_region 1 -video_size 854x480 -r 30 -f x11grab -i :0.0 \  
           -f jack -ac 2 -i ffmpeg \  
           -c:v libx264 -qp 0 -preset ultrafast \  
           "$HOME/Rec-$(date '+%Y-%m-%d_%H.%M.%S').mp4"

but I should explain that in the following images I will be using the old Connections (around 2020 QjackCtl comes with a new interface for making the connections); to enable the default one go to:  

"**Setup** "

![](images/image_004.webp)

and there click on "**Others** " and uncheck "**Replace connections with the Graph button** "

![](images/image_005.webp)

and Apply and Close

Now then, once the Connections button is open:

![](images/image_006.webp)

as seen in the following image, first expand to see properly, and you have to click on "**input _1** " and then on "**capture_1** ":  

![](images/image_007.webp)

and right-click on "**capture_1** " and click on "**Connect** ":

![](images/image_008.webp)

and the computer's microphone will send audio to FFmpeg on that input:  

![](images/image_009.webp)  

and you have to do the same steps for the other one and it should look like this:

![](images/image_010.webp)

#### Using Patchbay to remember the FFmpeg connection

I recommend, so you don't have to be connecting all the time (if you are going to make many pauses; and even then they can be forgotten and it would not record audio for you), to use patchbay:  

![](images/image_011.webp)

click the button to open it:

![](images/image_012.webp)

as you see in the image above, the ports must be connected and you click on "**New** " and give it "**Yes** ":  

![](images/image_013.webp)

and click on **Save**  

![](images/image_014.webp)

and give it a name and Save:

![](images/image_015.webp)

and click on Activate:

![](images/image_016.webp)

and you can close that window, and from then on as long as Patchbay is activated it will automatically connect the ports

in the following image, the blue arrow pointing at that parenthesis that says Active means that patchbay is activated:  

![](images/image_017.webp)

**Note:** Also, although it is more difficult, you can install JACK on another LINUX distribution such as MX Linux or antiX [here](https://facilitarelsoftwarelibre.blogspot.com/2020/10/instalar-realtime-kernel-en-mx-linux.html).  

## RECORD A 480p RECTANGLE + FOLLOW THE MOUSE (MOVE EDGE AT 100px) in JACK for computers with low processor resources  

If you use JACK on UbuntuStudio or AV Linux on a computer with low CPU resources, the following are instructions to record in an 854x480 pixel rectangle + follow the mouse to explain in more detail the places on the screen where we are moving, and the rectangle will only move following the mouse when the pointer gets within 100 pixels of the edge inside the box

Type in the terminal (when you are using JACK): 

    ffmpeg -follow_mouse 100 -show_region 1 -video_size 854x480 -f 30 -f x11grab -i :0.0  \  
           -f jack -ac 2 -i ffmpeg  \  
           -c:v libx264rgb -crf 0 -preset ultrafast \  
           "$HOME/Rec-$(date '+%Y-%m-%d_%H.%M.%S').mp4"

## Record using the Tilda terminal

I think using tilda is good for running the FFmpeg commands there

    sudo apt install tilda

once installed you can launch it from some terminal or from your distribution's application launcher 

![](images/image_018.webp)

I have configured it so that the window has a very small size:

![](images/image_019.webp)

to configure it like that in a small rectangle you must do this: right-click and go to preferences:

![](images/image_020.webp)

there I have set height 96 and width 203:  

![](images/image_021.webp)

so the window is very small and there I paste the ffmpeg command:  

[View embedded content](https://www.blogger.com/video.g?token=AD6v5dw5s-f6Z7MZqY4xyUgTZttVTN6LmYyGkdDNUZDXPoUA08ruDj7p2zgstCosmThRgbdKNoW7bjCENEKA740CO9nZyNuc-N1ia-Elj6ZgT04siyZvjKkQ7RMzTbmKaEdwvNKBpBM&origin=facilitarelsoftwarelibre.blogspot.com)

#### So that Tilda is not always Visible

Uncheck that option in:  

General / Always Visible  

and uncheck:

General / Show in taskbar  

![](images/image_022.webp)

and close (the button is at the bottom right)  

#### To move tilda from one side to another

it is necessary to do as in the following image:  

![](images/image_023.webp)

**Pause.-** And to pause you just press "Ctrl + C" while you are over tilda

**Resume.-** There in tilda press the Up arrow on the keyboard and the last command used will appear, which is the one to record  

**Join videos.-** You can do the following to join the videos:  

## JOIN VIDEOS

**With FFmpeg** you can join the videos with it. I recommend this method since you won't have to install anything else nor have other packages updated (which might remotely cause some instability in your System); you just have to get used to using the terminal and commands, the instructions at:  

**Join / Combine MP4 videos (or another format such as MOV, AVI, MPG, MKV, mp3) with ffmpeg on Linux without re-encoding them (from the terminal) - How**  
<https://facilitarelsoftwarelibre.blogspot.com/2021/09/unir-combinar-videos-mp4-u-otro-formato.html>

**With Avidemux**  

**Install the deb-multimedia.org repository on MX Linux 19 to install e.g.: Avidemux, mp4joiner, mp4splitter, mp4tools ** <https://facilitarelsoftwarelibre.blogspot.com/2020/07/como-instalar-el-repisitorio-de.html>

**How to install Avidemux 2.7 on Ubuntu 16.04, 18.04, 20.04**  
<https://facilitarelsoftwarelibre.blogspot.com/2017/11/como-instalar-avidemux-26-en-ubuntu.html>   

**How to join videos quickly with Avidemux without needing to process or re-render them**  
<https://facilitarelsoftwarelibre.blogspot.com/2018/12/como-unir-videos-rapidamente-con.html>

**With MP4Joiner

How to join video files without re-encoding them with MP4Joiner on MX Linux 19  
<https://facilitarelsoftwarelibre.blogspot.com/2021/06/unir-videos-con-mp4joiner-en-mxlinux.html>  

## HOW TO INSTALL FFMPEG 4.2.4?

Version 4.2.4 (where the rectangle recording feature works well) I was able to install on MX Linux 19 32-bit but by compiling from source; the instructions are the following:

**How to install FFmpeg 4.2.4 on MX Linux 19 (Based on Debian 10) ~ Proyecto Facilitar el Software Libre en el Ecuador**  
<https://facilitarelsoftwarelibre.blogspot.com/2021/06/como-instalar-ffmpeg-4.2.4-en-mx-linux-19.html>  

**How to Install FFmpeg 4.2 on Ubuntu | Linux Mint with PPA**  
<https://electronicssoftware.net/como-instalar-ffmpeg-en-ubuntu-linux-mint/>

**God bless you**  

**BASED ON:**

**x11grab**  
<http://underpop.online.fr/f/ffmpeg/help/x11grab.htm.gz>

**Screen capture tools to record online tutorials / 2.1.2. Screen recording with FFmpeg / 2.1.2.2. Record screen and audio from your computer**  
<https://twiki.cern.ch/twiki/pub/ELearning/WebHome/screen_capture_tools.pdf>

**wachin/FFMPEG-Jack: script to screencapture using ffmpeg and jack with an output-avi that contains the audio and video**  
<https://github.com/wachin/FFMPEG-Jack>  
